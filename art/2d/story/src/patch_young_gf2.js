// One-off: FEST_02 / FEST_07 redrawn with the young grandfather as a designed character ("htet_young", owner decision 2026-12-11).
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const rep = (a, b) => { const i = s.indexOf(a); if (i < 0) throw "anchor: " + a.slice(0, 60); s = s.slice(0, i) + b + s.slice(i + a.length); };
const cut = (startMark, endMark, b) => { const i = s.indexOf(startMark), j = s.indexOf(endMark, i); if (i < 0 || j < 0) throw "cut " + startMark; s = s.slice(0, i) + b + s.slice(j); };
rep("// Past-era villagers, the young grandfather, young Daw Aye Kyi,", "// The young grandfather (FEST_02, FEST_07) is \"htet_young\": Htet's own head and face code (owner decision 2026-12-11) in his era's\n// clothes (plain white shirt, checked longyi, slippers), with no camera, bag or jacket.\n// Past-era villagers, young Daw Aye Kyi,");
rep("const DIR = \"festival\";", `const DIR = "festival";
// the young grandfather: Htet's design, jacket recoloured into a plain white shirt, camera layer removed, checked longyi
const SAD_BROW = "M42.6 25.4 L47.6 24 M52.4 24 L57.4 25.4";
const YG = { cm: 170, shW: 0.94, layers: [], props: [], lower: { type: "longyi", col: "#4c5368", bands: [0.12, 0.3, 0.48, 0.66, 0.84], bandCol: "#737b96", checks: 6, knot: true }, feet: { type: "slipper", col: "#3B3A35", strap: "#2a2926" } };
const YGREP = [['J = "#5E6B3A", JD = "#4F5B30"', 'J = "#EEE9DC", JD = "#D6CEBB"'], ['NOTE = "#2F4A35"', 'NOTE = "#D6CEBB"']];
S.derive("htet", "htet_young", YGREP, Object.assign({}, YG, { face: { shape: "oval", mouth: "warm" } }));
S.derive("htet", "htet_young_down", YGREP, Object.assign({}, YG, { face: { shape: "oval", mouth: "gruff", lowered: true, browShape: SAD_BROW } }));`);
cut("// ---------- FEST_02: the morning boat ----------", "// ---------- FEST_03:", `// ---------- FEST_02: the morning boat ----------
S.add("FEST_02", DIR, (g) => {
  vfill(g, 0, 0, W, 380, ["#c8c4b8", "#e8e0d0"]); S.treeLine(g, 330, "#9a9a88", 3, 0.6); vfill(g, 0, 330, W, H - 330, ["#a8b0b0", "#7a8488"]);
  for (let i = 0; i < 30; i++) line(g, \`M\${h2(i, 1, 2) * W} \${350 + h2(i, 2, 2) * 200} l\${30 + h2(i, 3, 2) * 60} 0\`, "rgba(255,255,255,0.3)", 2);
  UI.fog(g, W, H, 4, 0.4, 0.4, 0.6);
  // the long boat, closer now, pulling away to the right, with a cloth shade
  for (const x of [700, 920]) sh(g, R(x, 300, 7, 190, 2), "#5a4030", 1.4); sh(g, "M684 298 L936 298 L948 316 L672 316 Z", "#d8ccb0", 1.6);
  // under the shade: the feverish girl wrapped in a cloth (young Khin Mya), as before
  g.save(); g.translate(-124, -33.6); g.scale(1.2, 1.2); g.save(); g.filter = "blur(0.8px)"; bust(g, "khin_young", 770, 328, 110); g.restore(); sh(g, "M736 394 Q770 352 806 394 L812 430 L730 430 Z", "#cfc0a0", 1.6); line(g, "M748 400 Q770 386 794 404", "rgba(100,80,60,0.4)", 1.4); g.restore();
  // a young woman with a basket (young Daw Aye Kyi) waving back, and other passengers: faceless profiles, soft
  person(g, 1010, 500, 150, { side: -1, pose: "wave", shirt: "#d8c8b8", longyi: "#7a5a6a", bun: true, basket: "#a07a4a", filter: "blur(1.2px)" });
  for (let i = 0; i < 3; i++) person(g, 1090 + i * 44, 498, 130, { side: -1, shirt: FEST[i + 2], longyi: LON[i], bun: i === 1, filter: "blur(1.6px)" });
  // the young grandfather (Htet's face), standing: he has given up his seat in the shade
  fig(g, "htet_young", 590, 512, 1.9, { dir: "down" });
  longBoat(g, 380, 470, 880, 1.15);
  g.fillStyle = lin(g, 1000, 0, 1280, 0, ["rgba(240,236,228,0)", "rgba(240,236,228,0.45)"]); g.fillRect(1000, 0, 280, 560);
  // the jetty, and Mi Mi (from behind, ribbon in her braid) waving goodbye
  for (let i = 0; i < 5; i++) sh(g, R(-20 + i * 72, 566 - i * 3, 70, 40, 2), i % 2 ? "#8a7458" : "#7a6448", 1.6); for (const px of [30, 250]) sh(g, R(px, 600, 14, 120, 2), "#5a4a38", 1.6);
  person(g, 170, 584, 220, { pose: "wave", shirt: "#f0e8d8", longyi: "#3f6a8a", longyiStripe: "rgba(240,230,210,0.35)", hair: "#1c1612", skin: "#b88466", ribbon: "#d24a5a" }); line(g, "M170 380 Q174 414 170 440", "#1c1612", 7);
  S.fin.old(g, { amt: 0.84, haze: 0.2, stains: 3, seed: 402 });
});
`);
rep(`  // the young man, seated, head bowed, unable to look (faceless profile, soft)
  ST.seated(g, 880, 600, 430, { side: -1, bow: -6, shirt: "#e8e0d0", longyi: "#4a4a50", hair: "#1e1a17", skin: "#a87458", filter: "blur(1.4px)" });`,
`  // the young grandfather (Htet's face), very still, eyes lowered, hands in his lap below the table, not looking at the print
  sh(g, R(800, 250, 200, 230, 6), "#5a3e28", 2); g.save(); g.translate(905, 470); g.rotate(0.05); g.translate(-905, -470); bust(g, "htet_young_down", 905, 230, 300); g.restore();`);
fs.writeFileSync(p, s); console.log("ok");
