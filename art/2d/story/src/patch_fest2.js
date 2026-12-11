// one-off edit helper used while building the festival/epilogue scenes (kept as requested; not needed to render)
const fs = require("fs"), D = "C:/Users/khain/Projects/kyat-ywar/art/2d/test_htet/src/";
let p, s; const r = (a, b) => { if (!s.includes(a)) throw new Error("miss " + a.slice(0, 90)); s = s.split(a).join(b); };
p = D + "story-fest.js"; s = fs.readFileSync(p, "utf8");
r(`S.hand(g, 720, 380, -1.9, 160, 3.0, "#a06a50", "#a06a50", {}); S.hand(g, 990, 360, -1.2, 230, 3.0, "#a06a50", "#a06a50", {});`,
  `S.hand(g, 722, 384, -0.3, 150, 3.0, "#a06a50", "#c8a090", {}); S.hand(g, 986, 372, -0.25, 290, 3.0, "#a06a50", "#c8a090", {});`);
fs.writeFileSync(p, s);
p = D + "story-epi.js"; s = fs.readFileSync(p, "utf8");
r(`  person(g, 900, 640, 520, { front: true, shirt: "#d8d0c4", longyi: "#3a3a40", hair: "#1e1a17", skin: "#a87458" });
  sh(g, E(440, 470, 150, 40), null, 16, "#1a1816");
  S.hand(g, 520, 440, Math.PI + 0.5, 300, 3.0, "#a87458", "#d8d0c4");`,
`  person(g, 880, 700, 520, { front: true, shirt: "#d8d0c4", longyi: "#3a3a40", hair: "#1e1a17", skin: "#a87458" });
  sh(g, E(440, 470, 150, 40), null, 16, "#1a1816");
  S.hand(g, 586, 438, Math.PI - 0.55, 300, 3.2, "#a87458", "#d8d0c4");
  for (const dx of [-24, 24]) line(g, \`M\${380 + dx} 360 Q\${383 + dx} 376 \${380 + dx} 392\`, "rgba(220,235,245,0.7)", 2);`);
r(`g.fillStyle = lin(g, 700, 90, 1100, 470, ["rgba(255,250,235,0)", "rgba(255,250,235,0.95)", "rgba(255,250,235,0.3)"]); g.beginPath(); g.moveTo(760, 90); g.lineTo(1000, 90); g.lineTo(1190, 470); g.lineTo(940, 470);`,
  `g.fillStyle = lin(g, 760, 90, 1100, 300, ["rgba(255,250,235,0)", "rgba(255,250,235,0.8)", "rgba(255,250,235,0.15)"]); g.beginPath(); g.moveTo(780, 90); g.lineTo(1020, 90); g.lineTo(1100, 300); g.lineTo(860, 300);`);
r(`sh(g, "M420 560 L960 560 L970 640 L410 640 Z", "#7a6a58", 2); for (let i = 0; i < 9; i++) line(g, \`M\${420 + i * 60} 560 L\${416 + i * 60} 640\`, "rgba(40,30,20,0.35)", 1.4); line(g, "M420 600 L966 600", "rgba(40,30,20,0.35)", 1.4);`,
  `sh(g, "M420 560 L960 560 L980 740 L400 740 Z", "#7a6a58", 2); for (let i = 0; i < 9; i++) line(g, \`M\${420 + i * 60} 560 L\${412 + i * 60} 740\`, "rgba(40,30,20,0.35)", 1.4); for (const y of [600, 640, 680]) line(g, \`M412 \${y} L972 \${y}\`, "rgba(40,30,20,0.35)", 1.4);`);
fs.writeFileSync(p, s); console.log("ok");
