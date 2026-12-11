// One-off: story_notes.md HTET_05 entry, sad Htet (2026-12-11).
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const a = "| htet/htet_05.png | HTET_05 | Lantern room. Htet, facing us, holds out his phone.", b = "| htet/htet_05.png | HTET_05 | Lantern room. Htet, facing us with a quietly sad face (inner brows drawn up, heavy lids, a faint wet shine, a flat mouth), holds out his phone.";
if (!s.includes(a)) throw "anchor"; s = s.replace(a, b);
const c = "Her glasses are off her face. |"; if (!s.includes(c)) throw "anchor2"; s = s.replace(c, "Her glasses are off her face. His sad face is `htet_sad` (story-chars.js), using two guarded portrait options added to kyat-common.js, `face.heavy` and `face.wet`; only HTET_05 uses them. |");
fs.writeFileSync(p, s); console.log("ok");
