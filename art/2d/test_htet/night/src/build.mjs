// Build one character's test sprite set with the local sprite kit.
//   node build.mjs <outFolder> <id> [variant=day] [anims=idle,walk,run]
// e.g. node build.mjs C:/Users/khain/Projects/kyat-ywar/art/2d/test_htet htet day idle,walk,run
// For every layer (body + the character's prop layers), animation and scale (1x, 2x) it writes a kit project
// (character.js with @require lines), runs C:/Users/khain/Videos/sprite-kit/export.mjs on it, then moves the
// results into <outFolder>/sheets_1x, masters_2x and previews, and deletes the temporary kit projects.
import { mkdirSync, writeFileSync, rmSync, existsSync, readdirSync, renameSync, copyFileSync, readFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const EXPORT = "C:/Users/khain/Videos/sprite-kit/export.mjs";
const [outArg, id, variant = "day", animArg = "idle,walk,run"] = process.argv.slice(2);
const OUT = resolve(outArg), anims = animArg.split(",");
const SRC = join(OUT, "src");
mkdirSync(join(SRC, "chars"), { recursive: true });
// self-contained copy of the renderer + character file next to the output
if (resolve(SRC) !== resolve(HERE)) {
  copyFileSync(join(HERE, "kyat-common.js"), join(SRC, "kyat-common.js"));
  copyFileSync(join(HERE, "build.mjs"), join(SRC, "build.mjs"));
}
if (resolve(join(SRC, "chars")) !== resolve(join(HERE, "chars"))) copyFileSync(join(HERE, "chars", id + ".js"), join(SRC, "chars", id + ".js"));
// prop layer names: read from the character file (layers: [...])
const layersMatch = readFileSync(join(SRC, "chars", id + ".js"), "utf8").match(/layers:\s*\[([^\]]*)\]/);
const propLayers = layersMatch ? [...layersMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]) : [];
const tag = id + (variant === "day" ? "" : "_" + variant);

const jobs = [];
for (const anim of anims) {
  for (const layer of ["body", ...propLayers]) for (const k of [1, 2]) jobs.push({ anim, layer, k });
  jobs.push({ anim, layer: "full", k: 1 }, { anim, layer: "full", k: 2 });
}
const KIT = join(SRC, "kit");
const run = (dir) => new Promise((res, rej) => execFile("node", [EXPORT, dir], (e, so, se) => (e ? rej(new Error(se || e.message)) : res(so))));
async function one(j) {
  const name = `${tag}_${j.layer}_${j.anim}${j.k === 2 ? "_2x" : ""}`, dir = join(KIT, name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "character.js"), `// @require ../../kyat-common.js\n// @require ../../chars/${id}.js\nwindow.CHAR = KY.makeChar(${JSON.stringify({ id, variant, anim: j.anim, layer: j.layer, k: j.k, name })});\n`);
  await run(dir);
  const o = join(dir, "out");
  const dest = j.layer === "full" ? join(OUT, "previews") : join(OUT, j.k === 1 ? "sheets_1x" : "masters_2x", j.layer);
  mkdirSync(dest, { recursive: true });
  for (const f of readdirSync(o)) {
    if (j.layer === "full") {
      if (j.k === 1 && f.endsWith("-sheet.png")) renameSync(join(o, f), join(dest, `${tag}_full_${j.anim}_1x-sheet.png`));
      if (j.k === 2 && f.endsWith(".gif")) renameSync(join(o, f), join(dest, f.replace(`${name}-`, `${tag}_`).replace(".gif", ".gif")));
      if (j.k === 2 && j.anim === anims[0] && f.endsWith("-autosprite-input.png")) renameSync(join(o, f), join(dest, `${tag}_still_down.png`));
      continue;
    }
    if (f.endsWith(".gif") || f.endsWith("-autosprite-input.png")) continue;
    renameSync(join(o, f), join(dest, f));
  }
  rmSync(dir, { recursive: true, force: true });
  process.stdout.write(".");
}
const N = 4; let next = 0;
await Promise.all(Array.from({ length: N }, async () => { while (next < jobs.length) { const j = jobs[next++]; try { await one(j); } catch (e) { console.error("\nFAILED", j, e.message); } } }));
rmSync(KIT, { recursive: true, force: true });
console.log("\ndone", OUT, jobs.length, "exports");
