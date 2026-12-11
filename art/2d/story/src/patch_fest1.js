// one-off edit helper used while building the festival scenes (kept here as requested; not needed to render)
const fs = require("fs"), D = "C:/Users/khain/Projects/kyat-ywar/art/2d/test_htet/src/";
let p, s; const r = (a, b) => { if (!s.includes(a)) throw new Error("miss " + a.slice(0, 90)); s = s.split(a).join(b); };
p = D + "story-fest.js"; s = fs.readFileSync(p, "utf8");
r(`for (let i = 0; i < 17; i++) { if (i === gap) { k++; continue; } villager(g, 130 + i * 64, 468, 136, k++, { blur: b }); }`, `for (let i = 0; i < 17; i++) { const x = 130 + i * 64; if (i === gap || Math.abs(x - 640) < 40) { k++; continue; } villager(g, x, 468, 136, k++, { blur: b }); }`);
r(`for (let i = 0; i < 16; i++) villager(g, 162 + i * 64, 500, 132, k++, { blur: b });`, `for (let i = 0; i < 16; i++) { const x = 162 + i * 64; if (Math.abs(x - 640) < 40) { k++; continue; } villager(g, x, 500, 132, k++, { blur: b }); }`);
r(`  ST.seated(g, 900, 560, 300, { side: -1, bow: -6,`, `  ST.seated(g, 880, 600, 430, { side: -1, bow: -6,`);
r(`  S.camera(g, 640, 500, 1.1, 0.08);
  person(g, 230, 900, 640, { shirt: "#d8d0c0", longyi: "#3a3a40", hair: "#1a1612", skin: "#9a6a4c" });
  S.hand(g, 820, 478, -0.15, 360, 3.2, "#9a6a4c", "#d8d0c0"); sh(g, "M800 452 L900 446 L904 500 L804 506 Z", "#e6d8b8", 1.6); line(g, "M806 460 L898 455", "rgba(120,100,70,0.4)", 1.2); g.fillStyle = "rgba(90,70,50,0.35)"; g.fillRect(812, 470, 70, 26);`,
`  S.camera(g, 560, 520, 1.1, 0.08);
  person(g, 330, 900, 600, { shirt: "#d8d0c0", longyi: "#3a3a40", hair: "#1a1612", skin: "#9a6a4c" });
  sh(g, "M650 454 L750 448 L754 502 L654 508 Z", "#e6d8b8", 1.6); line(g, "M656 462 L748 457", "rgba(120,100,70,0.4)", 1.2); g.fillStyle = "rgba(90,70,50,0.35)"; g.fillRect(662, 472, 70, 26);
  S.hand(g, 664, 486, 0.4, 260, 3.4, "#9a6a4c", "#d8d0c0");`);
fs.writeFileSync(p, s); console.log("ok");
