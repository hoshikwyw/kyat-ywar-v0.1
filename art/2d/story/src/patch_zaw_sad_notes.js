// One-off: story_notes.md MAY_03 entry, sad Zaw (2026-12-11).
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const a = "Zaw (work jacket) with his big hands clasped tight. May Thu (cardigan) beside him, turned to him, her hand resting by his. | 2 | Busts cannot show hunching or a breaking face; Zaw's expression is his portrait one. |";
if (!s.includes(a)) throw "anchor";
s = s.replace(a, "Zaw (work jacket), face breaking (inner brows drawn up hard, heavy lids, a wet shine in his eyes, a tight flat mouth), sits slightly lower with his big hands clasped tight. May Thu (cardigan) beside him, turned to him, her hand resting by his. | 2 | Hunching is only suggested by setting his bust a little lower. His face is `zaw_sad` (story-chars.js): Zaw's own face settings plus the guarded `face.heavy` and `face.wet` portrait options (wet shine 0.85). Only MAY_03 uses it. No tears. |");
fs.writeFileSync(p, s); console.log("ok");
