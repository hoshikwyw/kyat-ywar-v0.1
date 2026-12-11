// One-off: FEST_02 "giving up his seat" pose (side view, near arm held out towards the girl and the seat in the shade).
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw "anchor: " + a.slice(0, 50); s = s.replace(a, b); };
rep('S.derive("htet", "htet_young_down",', 'S.derive("htet", "htet_young_offer", YGREP, Object.assign({}, YG, { face: { shape: "oval", mouth: "calm" }, armHook: (sd, an, q, al, be) => (sd === 1 ? [0.5, 0.75] : [al, be]) }));\nS.derive("htet", "htet_young_down",');
rep('fig(g, "htet_young", 590, 494, 2.1, { dir: "right" });', 'fig(g, "htet_young_offer", 600, 494, 2.35, { dir: "right" });');
fs.writeFileSync(p, s); console.log("ok");
