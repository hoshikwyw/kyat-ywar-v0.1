// Shared render pipeline: finalize -> WAV master -> OGG -> technical checks. Also builds the preview page.
import * as D from "./dsp.mjs";
import { spawn } from "node:child_process";
import { mkdirSync, existsSync, statSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const { SR } = D;
export const HERE = dirname(fileURLToPath(import.meta.url));
export const PROJECT = join(HERE, "..", "..");
const FF_CANDIDATES = [process.env.FFMPEG, "C:/Users/khain/Videos/video-kit/node_modules/ffmpeg-static/ffmpeg.exe", "ffmpeg"].filter(Boolean);
export const FFMPEG = FF_CANDIDATES.find((p) => p === "ffmpeg" || existsSync(p));

const toDb = (x) => (x > 0 ? 20 * Math.log10(x) : -200);

// mono/stereo normalisation, DC removal, trimming, peak normalisation
export function finalize(def, out) {
  let chs = out instanceof Float32Array ? [out] : [out.L, out.R];
  if (def.ch === 1 && chs.length !== 1) throw new Error(`${def.name}: expected mono`);
  if (def.ch === 2 && chs.length === 1) chs = [chs[0], Float32Array.from(chs[0])];
  chs = chs.map((x) => (def.loop ? D.periodic(x, (y) => D.hp1(y, 18)) : D.hp1(x, 18)));
  if (!def.loop) {
    const pk = Math.max(...chs.map(D.peak)), thr = pk * D.db(-62);
    let end = 0, start = chs[0].length;
    for (const x of chs) { for (let i = x.length - 1; i >= 0; i--) if (Math.abs(x[i]) > thr) { end = Math.max(end, i); break; } for (let i = 0; i < x.length; i++) if (Math.abs(x[i]) > thr) { start = Math.min(start, i); break; } }
    start = Math.max(0, start - D.S(0.002)); end = Math.min(chs[0].length, end + D.S(0.03));
    chs = chs.map((x) => { const y = x.slice(start, end); D.fadeOut(y, Math.min(0.012, y.length / SR / 4)); for (let i = 0; i < Math.min(y.length, 24); i++) y[i] *= i / 24; return y; });
  }
  const pk = Math.max(...chs.map(D.peak)), g = D.db(def.peak ?? -1) / pk;
  return chs.map((x) => D.mul(x, g));
}

export function analyse(def, chs) {
  const n = chs[0].length, pk = Math.max(...chs.map(D.peak));
  const rmsAll = Math.sqrt(chs.reduce((a, x) => a + D.rms(x) ** 2, 0) / chs.length);
  let clipped = 0; for (const x of chs) for (let i = 0; i < n; i++) if (Math.abs(x[i]) >= 0.999) clipped++;
  const r = { dur: n / SR, peakDb: toDb(pk), rmsDb: toDb(rmsAll), clipped, issues: [] };
  if (clipped) r.issues.push(`${clipped} clipped samples`);
  if (r.rmsDb < -55) r.issues.push("very quiet / near silent");
  let lead = 0; const thr = pk * D.db(-40); outer: for (let i = 0; i < n; i++) for (const x of chs) if (Math.abs(x[i]) > thr) { lead = i; break outer; }
  r.leadMs = lead / SR * 1000;
  if (def.loop) {
    let jump = 0, avgd = 0;
    for (const x of chs) { jump = Math.max(jump, Math.abs(x[n - 1] - x[0])); let s = 0; for (let i = 1; i < n; i++) s += Math.abs(x[i] - x[i - 1]); avgd = Math.max(avgd, s / n); }
    const w = D.S(Math.min(0.25, r.dur / 8)), head = Math.sqrt(chs.reduce((a, x) => a + D.rms(x.subarray(0, w)) ** 2, 0)), tail = Math.sqrt(chs.reduce((a, x) => a + D.rms(x.subarray(n - w)) ** 2, 0));
    r.seamJump = jump / (avgd + 1e-9); r.seamDb = toDb(head) - toDb(tail);
    if (r.seamJump > 6) r.issues.push(`loop seam jump ${r.seamJump.toFixed(1)}x avg step`);
    if (!def.rhythmic && Math.abs(r.seamDb) > 3) r.issues.push(`loop head/tail level differs ${r.seamDb.toFixed(1)} dB`);
  }
  return r;
}

function run(cmd, args) {
  return new Promise((res, rej) => {
    const p = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"] }); const out = []; let err = "";
    p.stdout.on("data", (d) => out.push(d)); p.stderr.on("data", (d) => (err += d));
    p.on("close", (c) => (c === 0 ? res(Buffer.concat(out)) : rej(new Error(`${cmd} failed: ${err.slice(-400)}`))));
  });
}
export async function encodeAndCheck(wavPath, oggPath, ch, nSamples, q = 5) {
  await run(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", wavPath, "-c:a", "libvorbis", "-q:a", String(q), "-ar", "44100", oggPath]);
  const raw = await run(FFMPEG, ["-hide_banner", "-loglevel", "error", "-i", oggPath, "-f", "f32le", "-ac", String(ch), "pipe:1"]);
  const f = new Float32Array(raw.buffer, raw.byteOffset, Math.floor(raw.length / 4));
  return { oggPeakDb: toDb(D.peak(f)), oggSamples: f.length / ch, lenDiff: f.length / ch - nSamples, bytes: statSync(oggPath).size };
}
export async function pool(items, k, fn) { let i = 0; const ws = Array.from({ length: k }, async () => { while (i < items.length) { const j = i++; await fn(items[j], j); } }); await Promise.all(ws); }

// render a list of defs into baseDir/<cat>/name.ogg and baseDir/_masters/<cat>/name.wav
export async function renderAll(defs, baseDir, { only = null, q = 5, log = true } = {}) {
  const results = [];
  const todo = only ? defs.filter((d) => only.some((o) => d.name.includes(o) || d.cat === o)) : defs;
  const encQueue = [];
  for (const def of todo) {
    const t0 = Date.now();
    D.seed(D.hashSeed(def.name));
    const chs = finalize(def, def.gen());
    const a = analyse(def, chs);
    mkdirSync(join(baseDir, "_masters", def.cat), { recursive: true }); mkdirSync(join(baseDir, def.cat), { recursive: true });
    const wav = join(baseDir, "_masters", def.cat, def.name + ".wav"), ogg = join(baseDir, def.cat, def.name + ".ogg");
    D.writeWav24(wav, chs);
    const rec = { ...def, gen: undefined, ...a, wav, ogg, file: `${def.cat}/${def.name}.ogg`, samples: chs[0].length, wavBytes: statSync(wav).size };
    results.push(rec); encQueue.push(rec);
    if (log) console.log(`${def.cat}/${def.name}  ${a.dur.toFixed(2)}s  peak ${a.peakDb.toFixed(1)}  rms ${a.rmsDb.toFixed(1)}${def.loop ? `  seam ${a.seamJump.toFixed(2)}x ${a.seamDb.toFixed(2)}dB` : ""}  (${Date.now() - t0} ms)${a.issues.length ? "  !! " + a.issues.join("; ") : ""}`);
  }
  await pool(encQueue, 6, async (rec) => {
    const r = await encodeAndCheck(rec.wav, rec.ogg, rec.ch, rec.samples, q);
    Object.assign(rec, r);
    if (r.oggPeakDb > -0.1) rec.issues.push(`OGG peak ${r.oggPeakDb.toFixed(2)} dBFS`);
    if (rec.loop && Math.abs(r.lenDiff) > 2) rec.issues.push(`OGG length differs by ${r.lenDiff} samples`);
  });
  return results;
}

// ---------------- preview page (SFX + music, reads both manifests) ----------------
export function buildPreview() {
  const load = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : []);
  const sfx = load(join(HERE, "manifest.json")), mus = load(join(PROJECT, "tools", "music_gen", "manifest.json"));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const section = (title, items, prefix) => {
    const cats = [...new Set(items.map((i) => i.cat))];
    return `<h2>${title}</h2>` + cats.map((c) => `<h3>${esc(c)}</h3><table>` + items.filter((i) => i.cat === c).map((i) =>
      `<tr><td class="n">${esc(i.name)}${i.loop ? ' <span class="tag">loop</span>' : ""}${i.ch === 1 ? ' <span class="tag m">mono</span>' : ""}<div class="d">${esc(i.desc)}</div></td><td class="l">${i.dur.toFixed(1)} s${i.extra ? "<br>" + esc(i.extra) : ""}</td><td><audio controls preload="none"${i.loop ? " loop" : ""} src="${prefix}${i.file}"></audio></td></tr>`).join("") + "</table>").join("");
  };
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Kyat Ywar - sound preview</title>
<style>body{font:14px/1.45 system-ui,sans-serif;background:#16181c;color:#ddd;margin:0;padding:24px 32px;max-width:1100px}h1{font-weight:600}h2{margin-top:40px;border-bottom:1px solid #444;padding-bottom:4px}h3{color:#9ab;margin:24px 0 6px;text-transform:uppercase;font-size:13px;letter-spacing:1px}
table{border-collapse:collapse;width:100%}td{padding:6px 8px;border-bottom:1px solid #2a2d33;vertical-align:middle}td.n{font-family:ui-monospace,Consolas,monospace;width:52%}td.l{width:12%;color:#999;font-size:12px}.d{font-family:system-ui;color:#999;font-size:12px}.tag{font-size:10px;background:#355;color:#cee;padding:1px 5px;border-radius:3px}.tag.m{background:#443}audio{height:32px;width:100%}p{color:#aaa}</style></head><body>
<h1>ကျတ်ရွာ (Kyat Ywar): sound preview</h1><p>Every sound here is synthesised from code (tools/sfx_gen, tools/music_gen). Loop files play looped. Open this file from disk in Chrome, Edge or Firefox.</p>
${section(`Sound effects (${sfx.length} files)`, sfx, "")}${mus.length ? section(`Music (${mus.length} files)`, mus, "../music/") : ""}</body></html>`;
  writeFileSync(join(PROJECT, "audio", "sfx", "preview.html"), html);
}
