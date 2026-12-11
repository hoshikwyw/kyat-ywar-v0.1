// One-off: story_notes.md updates for the HTET_05 redraw (2026-12-11).
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw "anchor: " + a.slice(0, 50); s = s.replace(a, b); };
rep("| Grandfather (young man in the gathering photo) | HTET_05 | Tiny blurred faceless figure in a faded photo on a phone, marked only by screen glare. |\n", "");
rep("| htet/htet_05.png | HTET_05 | Lantern room. Htet holds his phone showing the faded gathering photo, with one tiny young man caught in the glare. Daw Khin Mya beside him in profile, hand at her mouth. | 3; gate FEST_02 + FEST_03 | Her glasses hang on their cord (off her face). |",
"| htet/htet_05.png | HTET_05 | Lantern room. Htet, facing us, holds out his phone. The screen shows the same faded gathering photograph as FEST_03 (rows, old building, doorway), and its glare falls on the empty place in the back row. Daw Khin Mya, lower beside him, has looked up from the phone to his face: her profile is turned to him with her chin lifted, and her hand is at her mouth. | 3; gate FEST_02 + FEST_03 | Redrawn 2026-12-11 after the storyboard fix: the grandfather is no longer in the photo. Her look up is done by tilting her profile bust, since portraits have no separate head turn. Her glasses are off her face. |");
rep("In HTET_05 he stays a tiny blurred figure in a photo, as before.", "He does not appear in HTET_05: the photo there shows his empty place, as in FEST_03.");
fs.writeFileSync(p, s); console.log("ok");
