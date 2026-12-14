// One-off: tileset_notes.md rows for the van and loudspeaker_pole props.
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
if (s.includes("| van |")) { console.log("already"); process.exit(0); }
const a = "| paper_lanterns_faded | 256x128 | none | none | endpoints (0,14), (256,14) |";
if (!s.includes(a)) throw "anchor";
s = s.replace(a, a + `
| van | 448x256 | footprint rect (44,170,380,56); exact footprint polygon (60,222)(435,222)(395,156)(20,156) | footprint polygon (60,222)(435,222)(395,156)(20,156) | the old white minivan from the lobby/INTRO art, parked facing left, seen from the front-left so the cracked windscreen shows on the front face. Body 375 px long (~4.7 m). Unlit headlights: add a PointLight2D at about (30,150) and (52,186) for night. This is the only prop with a slightly oblique depth (drawn up-left) instead of straight up. |
| loudspeaker_pole | 128x500 | ellipse centre (64,488) rx 10 ry 5 | thin rect (57,30,15,460) | wooden pole ~480 px (~6 m), crossbar with two horn loudspeakers, cable down to a junction box at (70,296) and on to the ground. No text. |`);
fs.writeFileSync(p, s); console.log("ok");
