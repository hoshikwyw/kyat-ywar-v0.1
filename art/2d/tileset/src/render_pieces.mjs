// Export tileset pieces without the sprite kit (milestone 12): runs the same piece files
// (window.PIECES = [{ name, w, h, frames, dir, scales, draw(g, i, n, k) }]) in a local
// headless Chromium through playwright-core, and writes <outDir>/<dir>/<name><suffix>.png
// (frames > 1: a horizontal strip). Everything runs offline.
//   ONLY="<regex>" node render_pieces.mjs <outDir> <lib.js ...> <pieces.js>
// Needs playwright-core (the video kit has it) and a Playwright Chromium in
// %LOCALAPPDATA%/ms-playwright, or Chrome / Edge (set BROWSER=<path to the exe>).
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT || "C:/Users/khain/Videos/video-kit/node_modules/playwright-core";
const { chromium } = require(PW);

function findBrowser() {
  if (process.env.BROWSER) return process.env.BROWSER;
  const base = join(process.env.LOCALAPPDATA || "", "ms-playwright");
  if (existsSync(base)) {
    for (const d of readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell")).sort().reverse()) {
      for (const sub of ["chrome-headless-shell-win64/chrome-headless-shell.exe", "chrome-win/headless_shell.exe"]) {
        const p = join(base, d, sub); if (existsSync(p)) return p; } }
  }
  for (const p of ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"]) if (existsSync(p)) return p;
  throw new Error("No browser found; set BROWSER");
}

const [outArg, ...files] = process.argv.slice(2);
const OUT = resolve(outArg);
const code = files.map((f) => readFileSync(f, "utf8")).join("\n;\n");
const only = process.env.ONLY || "";
const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
const page = await browser.newPage();
await page.setContent("<html><body></body></html>");
await page.addScriptTag({ content: code });
const list = await page.evaluate((only) => {
  const re = only ? new RegExp(only) : null;
  return window.PIECES.map((p, idx) => ({ idx, name: p.name, dir: p.dir || "", w: p.w, h: p.h, frames: p.frames || 1, scales: p.scales || [["", 1], ["@2x", 2]] }))
    .filter((p) => !re || re.test(p.name));
}, only);
let n = 0;
for (const p of list) {
  for (const [suffix, k] of p.scales) {
    const url = await page.evaluate(({ idx, k }) => {
      const p = window.PIECES[idx], f = p.frames || 1, W = Math.round(p.w * k), H = Math.round(p.h * k);
      const strip = document.createElement("canvas"); strip.width = W * f; strip.height = H;
      const sg = strip.getContext("2d");
      for (let i = 0; i < f; i++) {
        const c = document.createElement("canvas"); c.width = W; c.height = H;
        const g = c.getContext("2d"); g.setTransform(k, 0, 0, k, 0, 0); p.draw(g, i, f, k);
        sg.drawImage(c, i * W, 0);
      }
      return strip.toDataURL("image/png");
    }, { idx: p.idx, k });
    const dir = join(OUT, p.dir); mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, p.name + suffix + ".png"), Buffer.from(url.split(",")[1], "base64"));
    n++;
  }
}
await browser.close();
console.log(`${OUT}: ${list.length} pieces, ${n} files`);
