// One-off: story_notes.md HTET_05 entry, teary Daw Khin Mya (2026-12-11).
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw "anchor: " + a.slice(0, 50); s = s.replace(a, b); };
rep("her profile is turned to him with her chin lifted, and her hand is at her mouth.", "her profile is turned to him with her chin lifted, her hand is at her mouth, and her eye is wet with recognition (softened lid, inner brow drawn up, a glint and a light line on the lower lid, one small tear on her cheek).");
rep("only HTET_05 uses them. |", "only HTET_05 uses them. Her teary face is `khin_teary` (story-chars.js), using two guarded profile options added to kyat-common.js, `face.sideTeary` and `face.sideBrow`; only HTET_05 uses them. |");
fs.writeFileSync(p, s); console.log("ok");
