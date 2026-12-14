// One-off: adds the "van" and "loudspeaker_pole" map props to tiles.js (inserted before the tileset preview; other props untouched).
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
if (s.includes('prop("van",')) { console.log("already"); process.exit(0); }
const anchor = 'P.push({ name: "tileset_preview"'; if (!s.includes(anchor)) throw "anchor";
const add = String.raw`// the old white minivan (same van as the lobby/INTRO art), parked facing left, seen 3/4 from the front-left so the cracked windscreen shows.
// Body box: near side 375 px long (~4.7 m), 140 px tall; depth (width ~1.9 m) drawn up-right by (40,-66).
prop("van", 448, 256, (g) => {
  const x0 = 20, x1 = 395, yb = 222, yt = 82, dx = 40, dy = -66, F = (u, v) => [x0 + dx * u, yt + dy * u + (yb - yt) * v], PT = (a) => a.map((q) => q.join(" ")).join(" L");
  shadow(g, 228, 232, 214, 20, 0.3);
  // top (roof), lightest
  sh(g, new Path2D("M" + PT([[x0, yt], [x1, yt], [x1 + dx, yt + dy], [x0 + dx, yt + dy]]) + " Z"), "#e6e2d6", { bb: [x0, yt + dy, x1 + dx, yt], hi: 0.18, lo: 0.08 });
  for (let i = 1; i < 6; i++) L(g, "M" + (x0 + 8 + dx * 0.12 + i * 62) + " " + (yt + dy * 0.12) + " L" + (x0 + 8 + dx * 0.88 + i * 62) + " " + (yt + dy * 0.88), "rgba(120,110,95,0.35)", 1.4);
  g.fillStyle = "rgba(120,100,70,0.25)"; g.beginPath(); g.ellipse(300, 52, 26, 9, -0.2, 0, TAU); g.ellipse(150, 40, 18, 6, -0.2, 0, TAU); g.fill();
  // front face (faces left, towards the light)
  const fr = new Path2D("M" + PT([F(0, 0), F(1, 0), F(1, 1), F(0, 1)]) + " Z"); sh(g, fr, "#dedad0", { bb: [x0, yt + dy, x0 + dx, yb], hi: 0.16 });
  const ws = new Path2D("M" + PT([F(0.08, 0.06), F(0.92, 0.06), F(0.92, 0.44), F(0.08, 0.44)]) + " Z"); sh(g, ws, "#5d6d72", { lw: 1.4 });
  clip(g, ws, () => { g.fillStyle = "rgba(220,235,240,0.18)"; g.fill(new Path2D("M" + PT([F(0.08, 0.06), F(0.4, 0.06), F(0.08, 0.3)]) + " Z")); const c = F(0.38, 0.22); for (const [u, v] of [[0.1, 0.12], [0.75, 0.1], [0.62, 0.4], [0.2, 0.42], [0.9, 0.3]]) { const e = F(u, v); L(g, "M" + c.join(" ") + " L" + ((c[0] + e[0]) / 2 + 2) + " " + ((c[1] + e[1]) / 2 - 2) + " L" + e.join(" "), "rgba(245,245,245,0.9)", 1.2); } L(g, "M" + PT([F(0.3, 0.18), F(0.46, 0.2), F(0.42, 0.3), F(0.3, 0.27), F(0.3, 0.18)]), "rgba(245,245,245,0.7)", 1); });
  for (const u of [0.18, 0.82]) sh(g, new Path2D("M" + PT([F(u - 0.1, 0.58), F(u + 0.1, 0.58), F(u + 0.1, 0.68), F(u - 0.1, 0.68)]) + " Z"), "#e9e2b8", { lw: 1.2 });
  sh(g, new Path2D("M" + PT([F(0.33, 0.58), F(0.67, 0.58), F(0.67, 0.7), F(0.33, 0.7)]) + " Z"), "#4a4842", { lw: 1.2 });
  for (let i = 1; i < 4; i++) { const a = F(0.33, 0.58 + i * 0.03), b = F(0.67, 0.58 + i * 0.03); L(g, "M" + a.join(" ") + " L" + b.join(" "), "#8a8a84", 0.8); }
  sh(g, new Path2D("M" + PT([F(-0.02, 0.84), F(1.0, 0.84), F(1.0, 0.95), F(-0.02, 0.95)]) + " Z"), "#6a6862", { lw: 1.4 });
  // near side
  sh(g, R(x0, yt, x1 - x0, yb - yt, 3), "#d0ccc0", { bb: [x0, yt, x1, yb], lo: 0.26 });
  sh(g, R(x0 + 8, yt + 12, 82, 48, 3), "#5d6d72", { lw: 1.4 }); L(g, "M" + (x0 + 14) + " " + (yt + 16) + " L" + (x0 + 40) + " " + (yt + 40), "rgba(220,235,240,0.35)", 3);
  for (const [a, b] of [[112, 182], [190, 260], [268, 338], [346, 386]]) sh(g, R(a, yt + 12, b - a, 48, 3), "#4d5a5e", { lw: 1.4 });
  g.fillStyle = "rgba(156,59,50,0.55)"; g.fillRect(x0 + 2, yt + 86, x1 - x0 - 4, 7);
  for (const x of [106, 188]) L(g, "M" + x + " " + (yt + 6) + " L" + x + " " + (yb - 8), "rgba(43,33,26,0.55)", 1.4); L(g, "M268 " + (yt + 64) + " L338 " + (yt + 64), "rgba(43,33,26,0.4)", 1.2);
  sh(g, R(x0 - 8, yt + 22, 10, 18, 2), "#3a3a36", { lw: 1.2 }); sh(g, R(x1 - 6, yt + 76, 8, 14, 1), "#9C3B32", { lw: 1.2 });
  g.fillStyle = "rgba(120,100,70,0.3)"; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(40 + i * 54, yb - 12, 16, 6, 0, 0, TAU); g.fill(); }
  for (const wx of [86, 328]) { sh(g, E(wx, yb - 6, 34, 30), "#3a3632", { lw: 0 }); sh(g, E(wx, yb, 25, 25), "#232323"); sh(g, E(wx, yb, 10, 10), "#8a8a84", { lw: 1.2 }); }
  sh(g, R(x0 - 4, yb - 18, 16, 10, 2), "#6a6862", { lw: 1.2 });
});
// tall wooden village pole with two old horn loudspeakers on a crossbar and a cable down to a junction box (~6 m)
prop("loudspeaker_pole", 128, 500, (g) => {
  shadow(g, 64, 490, 22, 6, 0.3);
  sh(g, new Path2D("M58 30 L70 30 L72 490 L56 490 Z"), "#5a4330", { bb: [56, 30, 72, 490] }); for (let y = 80; y < 480; y += 70) L(g, "M60 " + y + " Q63 " + (y + 14) + " 61 " + (y + 30), "rgba(30,20,12,0.35)", 1);
  sh(g, R(26, 50, 76, 8, 2), "#4f3a28", { bb: [26, 50, 102, 58] }); sh(g, new Path2D("M40 58 L60 84 L58 88 L36 60 Z"), "#4f3a28", { lw: 1.2 });
  for (const [x, d] of [[38, -1], [90, 1]]) { sh(g, new Path2D("M" + x + " 52 L" + (x + d * 30) + " 26 L" + (x + d * 36) + " 52 L" + (x + d * 8) + " 60 Z"), "#8a8a80", { bb: [Math.min(x, x + d * 36), 26, Math.max(x, x + d * 36), 60], hi: 0.2 }); sh(g, E(x + d * 33, 39, 5, 14), "#3a3a36", { lw: 1.2 }); g.save(); g.translate(x + d * 33, 39); g.rotate(d * -0.45); g.restore(); sh(g, R(x - 4, 44, 8, 12, 2), "#6a6a62", { lw: 1 }); }
  L(g, "M38 58 Q50 70 70 72 L71 300", "#1e1a16", 2.4); L(g, "M90 58 Q80 66 71 74", "#1e1a16", 2.4);
  sh(g, R(70, 296, 18, 24, 2), "#6a6a62", { bb: [70, 296, 88, 320] }); L(g, "M79 320 Q84 400 74 486", "#1e1a16", 2.4);
  g.fillStyle = "rgba(156,100,50,0.35)"; g.beginPath(); g.ellipse(64, 40, 0.1, 0.1, 0, 0, TAU); g.fill();
});
`;
s = s.replace(anchor, add + anchor); fs.writeFileSync(p, s); console.log("ok");
