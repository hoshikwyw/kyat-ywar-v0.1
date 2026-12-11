// Export a list of image "pieces" (tiles, props, portraits, UI sprites) with the local sprite kit.
//   node pieces.mjs <outDir> <lib.js ...> <pieces.js>
// The last file sets window.PIECES = [{ name, w, h, frames = 1, dir = "", scales, draw(g, i, n, k) }].
// Earlier files are helper libraries loaded first. Pieces with the same size and scale are grouped into one kit
// project (C:/Users/khain/Videos/sprite-kit/export.mjs); each piece becomes one horizontal strip PNG:
//   <outDir>/<dir>/<name><suffix>.png   (frames > 1: a strip of n frames, left to right)
// scales default: [["", 1], ["@2x", 2]]. draw() always works in 1x units; k is the scale (for per-pixel work).
import { mkdirSync, writeFileSync, rmSync, readFileSync, renameSync, copyFileSync, existsSync } from "node:fs";
import { join, resolve, basename, dirname } from "node:path";
import { execFile } from "node:child_process";
import vm from "node:vm";

const EXPORT = "C:/Users/khain/Videos/sprite-kit/export.mjs";
const [outArg, ...files] = process.argv.slice(2);
const OUT = resolve(outArg), SRC = join(OUT, "src");
mkdirSync(SRC, { recursive: true });
const local = files.map((f) => { const d = join(SRC, basename(f)); if (resolve(f) !== d) copyFileSync(f, d); return basename(f); });
copyFileSync(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1"), join(SRC, "pieces.mjs"));

// read piece sizes without a browser: run the scripts with a stub window
const stub = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : stub), apply: () => stub, construct: () => stub });
const sandbox = { console, Math, JSON, Object, Array, Number, String, Map, Set, Promise, DOMMatrix: stub, Path2D: stub, document: stub, Image: stub };
sandbox.window = sandbox; vm.createContext(sandbox);
for (const f of local) vm.runInContext(readFileSync(join(SRC, f), "utf8"), sandbox, { filename: f });
const pieces = sandbox.PIECES;
const only = process.env.ONLY ? new RegExp(process.env.ONLY) : null;
const groups = new Map();
pieces.forEach((p, idx) => {
  if (only && !only.test(p.name)) return;
  for (const [suffix, k] of p.scales || [["", 1], ["@2x", 2]]) {
    let c = 0, key;
    for (;;) { key = `${p.w}x${p.h}_k${k}_${c}`; const G = groups.get(key); if (!G || (G.list.length + 1) * p.h * k <= 9000) break; c++; }
    if (!groups.has(key)) groups.set(key, { w: p.w, h: p.h, k, list: [] });
    groups.get(key).list.push({ idx, name: p.name, dir: p.dir || "", suffix });
  }
});
const KIT = join(SRC, "kit");
const run = (dir) => new Promise((res, rej) => execFile("node", [EXPORT, dir], { maxBuffer: 1 << 26 }, (e, so, se) => (e ? rej(new Error(se || e.message)) : res(so))));
let gi = 0;
async function one([key, G]) {
  const name = "g" + gi++, dir = join(KIT, name); mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "character.js"), local.map((f) => `// @require ../../${f}\n`).join("") + `{
const G = ${JSON.stringify(G)}, anims = {};
G.list.forEach((e, j) => { const p = window.PIECES[e.idx]; anims["p" + j] = { frames: p.frames || 1, loop: true, draw: (g, i, n) => {
  const m = g.getTransform().a, k = G.k * m; g.save(); g.setTransform(k, 0, 0, k, 0, 0); p.draw(g, i, n, k); g.restore(); } }; });
window.CHAR = { name: "${name}", frame: { w: Math.round(G.w * G.k), h: Math.round(G.h * G.k) }, pixelated: false, fps: 6, animations: anims };
}\n`);
  await run(dir);
  G.list.forEach((e, j) => {
    const d = join(OUT, e.dir); mkdirSync(d, { recursive: true });
    renameSync(join(dir, "out", `${name}-p${j}-strip.png`), join(d, e.name + e.suffix + ".png"));
  });
  rmSync(dir, { recursive: true, force: true }); process.stdout.write(".");
}
const entries = [...groups.entries()]; let next = 0;
await Promise.all(Array.from({ length: 4 }, async () => { while (next < entries.length) { const e = entries[next++]; try { await one(e); } catch (err) { console.error("\nFAILED", e[0], err.message.slice(0, 400)); } } }));
rmSync(KIT, { recursive: true, force: true });
console.log("\n" + OUT, pieces.length, "pieces,", entries.length, "kit exports");
