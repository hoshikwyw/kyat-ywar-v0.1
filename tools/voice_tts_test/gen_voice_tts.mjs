// TEST voice generator for ကျတ်ရွာ (Kyat Ywar).
// Reads IDs + Burmese lines from docs/voice/voice_lines_v0.1.md and makes placeholder
// voices with Microsoft's online Edge text-to-speech (msedge-tts). TEST ONLY, not for release.
//
// Only the Burmese line text is sent to the service.
//
// Usage (from anywhere):
//   node tools/voice_tts_test/gen_voice_tts.mjs            # make missing files, then check + write README/preview
//   node tools/voice_tts_test/gen_voice_tts.mjs --force    # remake every file
//   node tools/voice_tts_test/gen_voice_tts.mjs --only HTET_REACT_SCARED_01,ZAW_INTRO_01
//   node tools/voice_tts_test/gen_voice_tts.mjs --check    # no network: only check files + rewrite README/preview
//   options: --limit N (make at most N new files), --pause MS (between requests, default 1500)
//
// Packages (msedge-tts, ffmpeg-static) are loaded from the video kit's node_modules (read only);
// set VIDEO_KIT_MODULES to use another node_modules folder.

import { createRequire } from "node:module";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, statSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..", "..");
const SCRIPT = join(ROOT, "docs", "voice", "voice_lines_v0.1.md");
const OUT = join(ROOT, "audio", "voice", "_test_tts");
const TMP = join(HERE, ".tmp");
const MODULES = process.env.VIDEO_KIT_MODULES || "C:/Users/khain/Videos/video-kit/node_modules";
const require = createRequire(join(MODULES, "_resolver.js"));
const { MsEdgeTTS, OUTPUT_FORMAT } = require("msedge-tts");
const ffmpegPath = require("ffmpeg-static");

// ---------- args ----------
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(n);
const opt = (n, d) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const FORCE = flag("--force");
const CHECK_ONLY = flag("--check");
const ONLY = opt("--only", "") ? new Set(opt("--only", "").split(",").map((s) => s.trim())) : null;
const LIMIT = Number(opt("--limit", "0")) || Infinity;
const PAUSE = Number(opt("--pause", "1500"));

// ---------- voices ----------
const MALE = "my-MM-ThihaNeural", FEMALE = "my-MM-NilarNeural";
export const CHARS = {
  HTET:    { dir: "htet",    name: "Htet Aung",    voice: MALE,   pitch: 0,   rate: -5 },
  ZAW:     { dir: "zaw",     name: "Zaw Min Htike", voice: MALE,  pitch: -12, rate: -10 },
  KAUNG:   { dir: "kaung",   name: "Kaung Khant",  voice: MALE,   pitch: 10,  rate: 10 },
  MAY:     { dir: "maythu",  name: "May Thu Kyaw", voice: FEMALE, pitch: -3,  rate: -5 },
  SULAE:   { dir: "sulae",   name: "Su Lae Yee",   voice: FEMALE, pitch: 5,   rate: 8 },
  KHINMYA: { dir: "khinmya", name: "Daw Khin Mya", voice: FEMALE, pitch: -10, rate: -15 },
};
const pct = (n) => (n >= 0 ? "+" : "") + n + "%";

// Loose delivery tweaks: whispered/hushed lines slower and quieter; shouted lines a touch faster.
function prosodyFor(c, delivery) {
  const d = delivery.toLowerCase();
  let rate = c.rate, volume = 0, pitch = c.pitch;
  if (/whisper|fading|almost no voice/.test(d)) { rate -= 10; volume = -40; pitch -= 2; }
  else if (/hushed|quiet|muttered|murmur|low\b/.test(d)) { rate -= 5; volume = -20; }
  else if (/shout|loud|yell/.test(d)) { rate += 5; }
  return { pitch: pct(pitch), rate: pct(rate), volume: pct(volume) };
}

// ---------- parse the markdown tables ----------
const ID_RE = /^[A-Z]+(?:_[A-Z0-9]+)+$/;
const STRIP_TOKENS = ["အင့်", "ဟင့်", "ဟွန့်", "ဟူး"]; // vocalisation tokens dropped from lines that also have words
const NONVERBAL_TAG = /\[(?:[^\]]*\b(?:struggle|grunt|gasp|breath|effort|yelp|exhale|panting|sigh)\b[^\]]*)\]/i;
const INTERJ = new Set(["ah", "aah", "oh", "hah", "hk", "hmph", "hup", "nngh", "huh", "hey"]);

export function parseScript(md) {
  const lines = [];
  let inTable = false, section = "";
  for (const raw of md.split(/\r?\n/)) {
    if (raw.startsWith("## ")) section = raw.slice(3).trim();
    if (!raw.startsWith("|")) { inTable = false; continue; }
    const cells = raw.split("|").slice(1, -1).map((s) => s.trim());
    if (cells[0] === "ID" && cells.some((c) => /^Burmese/.test(c)) && /Max s/.test(cells[cells.length - 1])) { inTable = true; continue; }
    if (!inTable || !ID_RE.test(cells[0])) continue;
    const [id, situation, mm, en, delivery, max] = cells;
    lines.push({ id, situation, mm, en, delivery, max: parseFloat(max) || null, section });
  }
  return lines;
}

function prefixOf(id) { return Object.keys(CHARS).find((p) => id.startsWith(p + "_")) || null; }

// Returns a reason string if the line should not go to TTS.
function skipReason(l) {
  if (l.id.startsWith("GHOST_FORM")) return "ghost-form non-verbal set";
  if (/\(no words\)/i.test(l.mm)) return "no words";
  if (!prefixOf(l.id)) return "unknown character prefix";
  const enWords = l.en.replace(/\[[^\]]*\]/g, " ").toLowerCase().match(/[a-z]+/g) || [];
  const realWords = enWords.filter((w) => !INTERJ.has(w));
  if (realWords.length === 0 && (NONVERBAL_TAG.test(l.en) || /no words/i.test(l.delivery)))
    return "non-verbal vocalisation (" + (l.en.match(/\[([^\]]*)\]/) || [, "sound"])[1] + ")";
  return null;
}

function speakable(mm) {
  let t = mm.replace(/\s*\([^)]*\)/g, "").replace(/["“”'‘’]/g, "");
  const tokens = t.split(/\s+/);
  const kept = tokens.filter((tok) => !STRIP_TOKENS.includes(tok.replace(/[…!၊။—.\s]/g, "")));
  if (kept.join("").replace(/[…!၊။—.\s]/g, "").length > 0) t = kept.join(" ");
  t = t.replace(/—/g, "… ").replace(/^[…\s]+/, "").trim();
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ---------- audio helpers ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout " + ms + "ms")), ms))]);

async function synth(text, voice, prosody, tmpDir) {
  const tts = new MsEdgeTTS();
  try {
    await withTimeout(tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3), 20000);
    rmSync(tmpDir, { recursive: true, force: true }); mkdirSync(tmpDir, { recursive: true });
    const { audioFilePath } = await withTimeout(tts.toFile(tmpDir, text, prosody), 45000);
    if (!existsSync(audioFilePath) || statSync(audioFilePath).size < 500) throw new Error("empty audio from service");
    return audioFilePath;
  } finally { try { tts.close(); } catch {} }
}

function encodeOgg(src, dst) {
  mkdirSync(dirname(dst), { recursive: true });
  // trim leading/trailing silence, leave 60 ms of air, mono 44.1 kHz Vorbis
  const af = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03," +
    "areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,areverse";
  execFileSync(ffmpegPath, ["-y", "-loglevel", "error", "-i", src, "-af", af, "-ac", "1", "-ar", "44100",
    "-c:a", "libvorbis", "-q:a", "4", dst]);
}

function analyse(file) {
  const r = spawnSync(ffmpegPath, ["-hide_banner", "-nostats", "-i", file, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" });
  const err = r.stderr || "";
  const n = Math.max(0, ...[...err.matchAll(/n_samples:\s*(\d+)/g)].map((m) => +m[1]));
  const maxDb = parseFloat((err.match(/max_volume:\s*(-?[\d.]+|-inf)/) || [, "-inf"])[1]);
  const meanDb = parseFloat((err.match(/mean_volume:\s*(-?[\d.]+|-inf)/) || [, "-inf"])[1]);
  const sr = +(err.match(/(\d+) Hz/) || [, 44100])[1];
  const ch = /stereo/.test(err) ? 2 : 1;
  return { dur: n / sr / ch, maxDb: isNaN(maxDb) ? -Infinity : maxDb, meanDb: isNaN(meanDb) ? -Infinity : meanDb, sr, ch,
    vorbis: /Audio: vorbis/.test(err) };
}

// ---------- main ----------
const all = parseScript(readFileSync(SCRIPT, "utf8"));
const work = [], skipped = [];
for (const l of all) {
  const why = skipReason(l);
  if (why) skipped.push({ ...l, why }); else work.push({ ...l, prefix: prefixOf(l.id) });
}
console.log(`script: ${all.length} lines, ${work.length} to voice, ${skipped.length} skipped`);

const outPath = (l) => join(OUT, CHARS[l.prefix].dir, l.id + ".ogg");
const failures = [];
let made = 0, stoppedEarly = null;

if (!CHECK_ONLY) {
  let consecutiveFails = 0;
  for (const l of work) {
    if (ONLY && !ONLY.has(l.id)) continue;
    const dst = outPath(l);
    if (existsSync(dst) && statSync(dst).size > 0 && !FORCE) continue;
    if (made >= LIMIT) break;
    const c = CHARS[l.prefix], text = speakable(l.mm), prosody = prosodyFor(c, l.delivery);
    let ok = false, lastErr = null;
    for (let attempt = 0; attempt < 4 && !ok; attempt++) {
      if (attempt) { const wait = [0, 5000, 15000, 40000][attempt]; console.log(`  retry ${attempt} in ${wait / 1000}s`); await sleep(wait); }
      try {
        const mp3 = await synth(text, c.voice, prosody, join(TMP, l.id));
        encodeOgg(mp3, dst);
        ok = true;
      } catch (e) { lastErr = e; console.log(`  ${l.id}: ${e && e.message || e}`); }
      finally { rmSync(join(TMP, l.id), { recursive: true, force: true }); }
    }
    if (ok) { made++; consecutiveFails = 0; console.log(`${made} ${l.id}  ${c.voice} p${prosody.pitch} r${prosody.rate} v${prosody.volume}`); }
    else {
      failures.push({ id: l.id, error: String(lastErr && lastErr.message || lastErr) });
      if (++consecutiveFails >= 3) { stoppedEarly = "3 lines in a row failed after retries; service may be refusing or rate-limiting. Stopped."; console.log(stoppedEarly); break; }
    }
    await sleep(PAUSE);
  }
  rmSync(TMP, { recursive: true, force: true });
}

// ---------- checks ----------
const checks = [];
for (const l of work) {
  const f = outPath(l);
  if (!existsSync(f)) { checks.push({ ...l, status: "missing" }); continue; }
  const size = statSync(f).size;
  const a = analyse(f);
  const problems = [];
  if (size === 0) problems.push("empty file");
  if (a.dur < 0.15) problems.push("too short");
  if (a.maxDb < -35) problems.push("silent / very quiet");
  if (!a.vorbis || a.sr !== 44100 || a.ch !== 1) problems.push("format");
  const over = l.max ? a.dur / l.max - 1 : 0;
  checks.push({ ...l, status: problems.length ? "bad" : "ok", problems, size, ...a, over });
}
const present = checks.filter((c) => c.status !== "missing");
const bad = checks.filter((c) => c.status === "bad");
const missing = checks.filter((c) => c.status === "missing");
const overLong = present.filter((c) => c.max && c.over > 0.5).sort((a, b) => b.over - a.over);
const totalBytes = present.reduce((s, c) => s + c.size, 0);

// ---------- README ----------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const perChar = Object.entries(CHARS).map(([p, c]) => {
  const n = present.filter((x) => x.prefix === p).length;
  const total = work.filter((x) => x.prefix === p).length;
  return { p, c, n, total };
});
const readme = `# TEST VOICES ONLY

**TEST VOICES ONLY. Made with Microsoft online text-to-speech. Not for release: replace with real recordings (same file names) before publishing.**

These are placeholder barks for ကျတ်ရွာ (Kyat Ywar), generated from \`docs/voice/voice_lines_v0.1.md\` with Microsoft's online Edge text-to-speech (the \`msedge-tts\` Node package). Only the Burmese line text was sent to the service. Real actors will record the release versions later; keep the same file names so the game picks them up.

Format: \`<character>/<ID>.ogg\`, mono, 44.1 kHz, OGG Vorbis (q4), leading/trailing silence trimmed. Open \`preview.html\` in a browser to listen.

## Voices and prosody

| Character | Prefix | Folder | Voice | Pitch | Rate | Files |
|---|---|---|---|---|---|---|
${perChar.map(({ p, c, n, total }) => `| ${c.name} | \`${p}\` | \`${c.dir}/\` | ${c.voice} | ${pct(c.pitch)} | ${pct(c.rate)} | ${n} / ${total} |`).join("\n")}

Delivery notes are used loosely: lines marked whispered / fading are 10% slower, 2% lower and quieter (volume -40%); hushed / quiet / muttered / low lines are 5% slower and quieter (volume -20%); shouted / loud lines are 5% faster. Standalone grunt tokens (အင့်, ဟင့်, ဟွန့်, ဟူး) are dropped from lines that also contain words.

## How to regenerate

From the project folder (\`kyat-ywar\`):

\`\`\`
node tools/voice_tts_test/gen_voice_tts.mjs              # make only missing files (re-reads the script)
node tools/voice_tts_test/gen_voice_tts.mjs --force      # remake everything
node tools/voice_tts_test/gen_voice_tts.mjs --only HTET_REACT_SCARED_01,ZAW_INTRO_01 --force
node tools/voice_tts_test/gen_voice_tts.mjs --check      # no network: re-check files, rewrite this README and preview.html
\`\`\`

To remake one line after editing the script, delete its .ogg (or use \`--only ID --force\`). The script goes one request at a time with a ${PAUSE / 1000} s pause and retries with backoff; it stops after 3 lines in a row fail. It loads \`msedge-tts\` and \`ffmpeg-static\` from the video kit's node_modules (set \`VIDEO_KIT_MODULES\` to point elsewhere).

## Skipped lines (${skipped.length}), to be recorded by people or made as sound effects

| ID | Burmese | English | Reason |
|---|---|---|---|
${skipped.map((s) => `| ${s.id} | ${s.mm} | ${s.en} | ${s.why} |`).join("\n")}

## Lines more than 50% over their max seconds (${overLong.length})

TTS is slower than a real actor on short barks; these need a tighter read (or a script check) when recorded. The script was not changed.

${overLong.length ? `| ID | Burmese | Max s | TTS s | Over |
|---|---|---|---|---|
${overLong.map((o) => `| ${o.id} | ${o.mm} | ${o.max} | ${o.dur.toFixed(2)} | +${Math.round(o.over * 100)}% |`).join("\n")}` : "None."}

## Status of last run

- Files present: ${present.length} of ${work.length} (total ${(totalBytes / 1024 / 1024).toFixed(2)} MB)
- Missing: ${missing.length ? missing.map((m) => m.id).join(", ") : "none"}
- Failed checks: ${bad.length ? bad.map((b) => `${b.id} (${b.problems.join(", ")})`).join("; ") : "none"}
${stoppedEarly ? `- Run stopped early: ${stoppedEarly}\n` : ""}`;
writeFileSync(join(OUT, "README.md"), readme, "utf8");

// ---------- preview.html ----------
const groups = Object.entries(CHARS).map(([p, c]) => {
  const rows = checks.filter((x) => x.prefix === p).map((x) => {
    const rel = `${c.dir}/${x.id}.ogg`;
    const player = x.status === "missing" ? `<span class="miss">missing</span>` : `<audio controls preload="none" src="${rel}"></audio>`;
    const len = x.dur ? `${x.dur.toFixed(2)} s / max ${x.max}` : `max ${x.max}`;
    return `<tr${x.over > 0.5 ? ' class="over"' : ""}><td class="id">${esc(x.id)}<div class="sit">${esc(x.situation)}</div></td><td>${player}<div class="len">${len}</div></td><td><div class="mm" lang="my">${esc(x.mm)}</div><div class="en">${esc(x.en)}</div><div class="del">${esc(x.delivery)}</div></td></tr>`;
  }).join("\n");
  const sk = skipped.filter((s) => s.id.startsWith(p + "_"));
  return `<section id="${c.dir}"><h2>${esc(c.name)} <small>${c.voice} · pitch ${pct(c.pitch)} · rate ${pct(c.rate)}</small></h2>
<table>${rows}</table>${sk.length ? `<p class="skip">Skipped (record later): ${sk.map((s) => esc(s.id)).join(", ")}</p>` : ""}</section>`;
}).join("\n");
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Kyat Ywar: TEST TTS voice preview</title>
<style>
body{font-family:system-ui,"Segoe UI",sans-serif;margin:0 auto;max-width:1100px;padding:1rem 1.5rem;background:#16161a;color:#e8e6e1}
.warn{background:#6b1d1d;color:#fff;padding:.8rem 1rem;border-radius:6px;font-weight:600}
nav a{color:#f2c46d;margin-right:1rem}
h2{border-bottom:1px solid #444;padding-bottom:.3rem;margin-top:2.5rem}h2 small{font-weight:400;color:#aaa;font-size:.8rem}
table{border-collapse:collapse;width:100%}td{border-bottom:1px solid #2c2c33;padding:.45rem .5rem;vertical-align:top}
.id{font-family:Consolas,monospace;font-size:.8rem;width:15rem;word-break:break-all}.sit{font-family:system-ui;color:#999;font-size:.75rem}
.mm{font-family:"Myanmar Text","Noto Sans Myanmar",Padauk,sans-serif;font-size:1.1rem;line-height:1.9}.en{color:#cfcfcf}.del{color:#888;font-size:.8rem;font-style:italic}
.len{color:#888;font-size:.75rem}.over .len{color:#f28b6d}audio{width:230px;height:32px}.miss{color:#f28b6d}.skip{color:#aaa;font-size:.85rem}
</style></head><body>
<p class="warn">TEST VOICES ONLY. Made with Microsoft online text-to-speech. Not for release: replace with real recordings (same file names) before publishing.</p>
<h1>ကျတ်ရွာ (Kyat Ywar): test voice preview</h1>
<nav>${Object.values(CHARS).map((c) => `<a href="#${c.dir}">${esc(c.name)}</a>`).join("")}</nav>
<p>${present.length} files · ${skipped.length} lines skipped (non-verbal, see README) · lengths shown in orange run more than 50% over the script's max seconds.</p>
${groups}
</body></html>`;
writeFileSync(join(OUT, "preview.html"), html, "utf8");

// ---------- summary ----------
console.log("\n=== summary ===");
for (const { c, n, total } of perChar) console.log(`${c.dir.padEnd(8)} ${n}/${total}`);
console.log(`made this run: ${made}; failures: ${failures.length}${failures.length ? " " + JSON.stringify(failures) : ""}`);
console.log(`skipped: ${skipped.length}; missing: ${missing.length}; bad: ${bad.length}${bad.length ? " " + bad.map((b) => b.id + ":" + b.problems).join(" ") : ""}`);
console.log(`over 50%: ${overLong.length}; total size ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
if (stoppedEarly) console.log(stoppedEarly);
