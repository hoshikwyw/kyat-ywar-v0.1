"use strict";
// Large illustration helpers (side view across the river), built from the tileset props + painted sky/water/fog.
// Needs ui-lib.js and tiles.js (window.TILES). Modes: dusk | night | dawn | flood.
(() => {
const { COL } = UI;
const mk = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const SKY = { dusk: ["#1f2440", "#4a3f5c", "#a8705a", "#d9a074"], night: ["#0b0e1a", "#161b2e", "#283048", "#3a3f52"], dawn: ["#3c4a66", "#8a8aa0", "#e3b892", "#f2d3a8"], flood: ["#0e1418", "#1d2a2e", "#3a4a48", "#5a6458"], day: ["#6f9cc8", "#9fc0dc", "#d6e2e4", "#eae8dc"] };
const TINT = { dusk: ["#2a2440", 0.55], night: ["#0c1020", 0.72], dawn: ["#6a6a86", 0.35], flood: ["#14201f", 0.6], day: ["#ffffff", 0] };
UI.sky = (g, w, h, mode = "dusk", horizon = 0.55) => { const s = SKY[mode], gr = g.createLinearGradient(0, 0, 0, h * horizon); gr.addColorStop(0, s[0]); gr.addColorStop(0.45, s[1]); gr.addColorStop(0.85, s[2]); gr.addColorStop(1, s[3]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (mode === "night" || mode === "dusk" || mode === "flood") for (let i = 0; i < (mode === "dusk" ? 40 : 120); i++) { g.fillStyle = `rgba(240,235,220,${0.2 + UI.h2(i, 1, 1) * 0.5})`; g.fillRect(UI.h2(i, 2, 1) * w, UI.h2(i, 3, 1) * h * horizon * 0.7, 1.4, 1.4); }
  const mx = mode === "dawn" ? w * 0.7 : w * 0.78, my = mode === "dawn" ? h * horizon * 0.95 : h * 0.16; UI.glow(g, mx, my, h * 0.22, mode === "dawn" ? "#f6d9a8" : "#e9e2c8", mode === "dawn" ? 0.6 : 0.25);
  g.fillStyle = mode === "dawn" ? "#f6dcae" : "#e9e2c8"; g.beginPath(); g.arc(mx, my, h * 0.035, 0, 7); g.fill();
  for (let i = 0; i < 6; i++) { const y = h * (0.1 + UI.h2(i, 5, 2) * horizon * 0.7), x = UI.h2(i, 6, 2) * w; g.fillStyle = UI.rgba(s[2], 0.18); g.beginPath(); g.ellipse(x, y, w * 0.18, h * 0.018, 0, 0, 7); g.fill(); } };
UI.tinted = (w, h, fn, col, a, m = 1) => { const c = mk(w * m, h * m), x = c.getContext("2d"); x.scale(m, m); fn(x); x.setTransform(1, 0, 0, 1, 0, 0); if (a > 0) { x.globalCompositeOperation = "source-atop"; x.fillStyle = UI.rgba(col, a); x.fillRect(0, 0, w * m, h * m); } return c; };
UI.farTrees = (g, w, h, mode = "dusk", y0 = 0.5) => { const [col, a] = TINT[mode]; const base = UI.shade(col, 0.1);
  g.fillStyle = base; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 6) g.lineTo(x, h * y0 - 18 - 30 * (0.5 * Math.sin(x * 0.013) + 0.5 * UI.h2(Math.floor(x / 18), 3, 3)) * (h / 720)); g.lineTo(w, h); g.fill();
  for (let i = 0; i < 7; i++) { const x = UI.h2(i, 9, 9) * w, y = h * y0 - 40 * (h / 720), s = h / 720; g.strokeStyle = base; g.lineWidth = 4 * s; g.beginPath(); g.moveTo(x, y + 20 * s); g.lineTo(x + 6 * s, y - 90 * s); g.stroke(); for (let j = 0; j < 9; j++) { const a2 = -Math.PI + (j / 8) * Math.PI; g.beginPath(); g.moveTo(x + 6 * s, y - 90 * s); g.lineTo(x + 6 * s + Math.cos(a2) * 34 * s, y - 90 * s + Math.sin(a2) * 18 * s); g.stroke(); } } };
UI.village = (g, w, h, mode = "dusk", o = {}) => { const T = window.TILES, s = (h / 720) * (o.scale || 0.5), [col, a] = TINT[mode];
  const put = (name, x, y, sc = 1) => { const p = T.props.find((q) => q.name === name); g.save(); g.translate(x, y); g.scale(s * sc, s * sc); p.draw(g, 0, 1, 1); g.restore(); };
  const yb = h * (o.ground || 0.62);
  const mS = Math.abs(g.getTransform().a) || 1; const c = UI.tinted(w, h, (x) => { const gg = g; g = x;
    put("banyan_trunk", w * 0.56, yb - 320 * s * 1.3, 1.3); put("old_building_body", w * 0.66, yb - 576 * s); put("old_building_roof", w * 0.66, yb - 576 * s);
    put("house_body", w * 0.08, yb - 512 * s); put("house_roof", w * 0.08, yb - 512 * s); put("house_body", w * 0.34, yb - 512 * s * 0.9, 0.9); put("house_roof", w * 0.34, yb - 512 * s * 0.9, 0.9);
    put("banyan_canopy", w * 0.5, yb - 320 * s * 1.3 - 330 * s, 1.35); put("toddy_palm_trunk", w * 0.92, yb - 400 * s); put("toddy_palm_crown", w * 0.92 - 72 * s, yb - 400 * s - 120 * s);
    put("tree_small_trunk_2", w * 0.28, yb - 176 * s); put("tree_small_canopy_2", w * 0.28 - 56 * s, yb - 176 * s - 130 * s); put("bamboo_clump", w * 0.0, yb - 336 * s);
    if (o.festival !== false) { for (let i = 0; i < 4; i++) put(i % 2 ? "bunting_faded_2" : "bunting_faded_1", w * (0.16 + i * 0.17), yb - 300 * s, 1.1); put("paper_lanterns_faded", w * 0.45, yb - 260 * s, 1.1); }
    put("lantern_post", w * 0.6, yb - 240 * s); put("lantern_lamp", w * 0.6 + 44 * s, yb - 210 * s);
    x.fillStyle = "#2f3526"; x.fillRect(0, yb - 4 * s, w, h * 0.04); g = gg; }, col, a, mS);
  g.drawImage(c, 0, 0, w, h);
  if (o.lamp !== false) { const lx = w * 0.6 + 68 * s, ly = yb - 178 * s; UI.glow(g, lx, ly, 90 * s * 2, "#f2b45a", mode === "dawn" ? 0.15 : 0.45); UI.glow(g, lx, ly, 16 * s * 2, "#ffe2a0", 0.8); }
  if (o.lit) for (let i = 0; i < 4; i++) { const lx = w * (0.45 + 0.065 * i) + 34 * s, ly = yb - 260 * s + 50 * s + Math.sin(i) * 8 * s; UI.glow(g, lx, ly, 60 * s, "#f2a45a", 0.5); }
};
UI.river = (g, w, h, mode = "dusk", y0 = 0.64, phase = 0, src = null) => { const s = SKY[mode]; const gr = g.createLinearGradient(0, h * y0, 0, h); gr.addColorStop(0, UI.shade(s[2], -0.35)); gr.addColorStop(1, UI.shade(s[0], -0.3)); g.fillStyle = gr; g.fillRect(0, h * y0, w, h * (1 - y0));
  if (src) { g.save(); g.globalAlpha = 0.28; g.translate(0, h * y0 * 2); g.scale(1, -1); g.filter = `blur(${2 * h / 720}px)`; g.drawImage(src, 0, 0); g.restore(); }
  for (let i = 0; i < 70; i++) { const y = h * y0 + Math.pow(UI.h2(i, 1, 7), 1.5) * h * (1 - y0), x = ((UI.h2(i, 2, 7) * w + phase * 40 * (1 + UI.h2(i, 3, 7))) % (w + 200)) - 100, l = 20 + UI.h2(i, 4, 7) * 90 * (y / h); g.strokeStyle = UI.rgba(mode === "dawn" ? "#f2d3a8" : "#c9c4b0", 0.08 + 0.12 * UI.h2(i, 5, 7)); g.lineWidth = 1.2 * h / 720; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke(); } };
UI.reeds = (g, w, h, mode = "dusk") => { const [col] = TINT[mode]; const base = UI.shade(col, -0.2); for (let i = 0; i < 90; i++) { const x = UI.h2(i, 1, 8) * w, edge = x < w * 0.3 || x > w * 0.72; if (!edge && UI.h2(i, 9, 8) > 0.25) continue; const top = h * (0.7 + UI.h2(i, 2, 8) * 0.2), lean = (UI.h2(i, 3, 8) - 0.5) * 60 * h / 720; g.strokeStyle = base; g.lineWidth = (2 + UI.h2(i, 4, 8) * 3) * h / 720; g.beginPath(); g.moveTo(x, h + 4); g.quadraticCurveTo(x + lean * 0.3, (h + top) / 2, x + lean, top); g.stroke(); if (i % 4 === 0) { g.fillStyle = base; g.beginPath(); g.ellipse(x + lean, top + 8, 3 * h / 720, 12 * h / 720, lean * 0.01, 0, 7); g.fill(); } } };
UI.fog = (g, w, h, seed = 1, a = 0.22, y0 = 0.5, y1 = 0.85) => { for (let i = 0; i < 18; i++) { const x = UI.h2(i, seed, 1) * w, y = h * (y0 + UI.h2(i, seed, 2) * (y1 - y0)), rx = w * (0.12 + UI.h2(i, seed, 3) * 0.2), ry = h * (0.03 + UI.h2(i, seed, 4) * 0.05); const gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, `rgba(210,212,206,${a})`); gr.addColorStop(1, "rgba(210,212,206,0)"); g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.fillStyle = gr; g.fillRect(x - rx, y - rx, rx * 2, rx * 2); g.restore(); } };
// the old white minivan, side view, facing left; s = scale (1 = 360 px long)
UI.van = (g, x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); const L = COL.line, sh = (d, c, lw = 2) => { const p = new Path2D(d); g.fillStyle = c; g.fill(p); g.strokeStyle = L; g.lineWidth = lw; g.stroke(p); };
  UI.glow(g, 180, 150, 190, "#000000", 0.35);
  sh("M10 120 L14 70 Q20 40 60 30 L300 26 Q340 26 346 60 L350 128 Q350 140 338 140 L22 140 Q10 140 10 120 Z", "#d8d4c8");
  sh("M24 72 Q30 46 62 40 L92 38 L90 80 L24 82 Z", "#5d6d72"); g.strokeStyle = "rgba(240,240,240,0.8)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(40, 50); g.lineTo(56, 66); g.lineTo(52, 76); g.moveTo(56, 66); g.lineTo(72, 60); g.moveTo(56, 66); g.lineTo(62, 80); g.stroke();
  for (const [x0, x1] of [[100, 160], [168, 228], [236, 300]]) sh(`M${x0} 40 L${x1} 38 L${x1} 80 L${x0} 80 Z`, "#4d5a5e", 1.6); sh("M300 38 L336 40 Q342 44 342 80 L300 80 Z", "#4d5a5e", 1.6);
  g.fillStyle = "rgba(156,59,50,0.5)"; g.fillRect(12, 96, 336, 6); sh("M166 82 L166 136", "rgba(0,0,0,0)", 1.4); sh("M98 82 L98 136", "rgba(0,0,0,0)", 1.4);
  g.fillStyle = "rgba(120,100,70,0.35)"; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(40 + i * 55, 128, 18, 8, 0, 0, 7); g.fill(); }
  for (const wx of [70, 290]) { sh(`M${wx} 140 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0`, "#232323"); sh(`M${wx} 140 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0`, "#8a8a84", 1.4); }
  sh("M8 104 L20 104 L20 116 L8 116 Z", "#e9e2b8", 1.4); sh("M342 100 L352 100 L352 112 L342 112 Z", "#9C3B32", 1.4); g.restore(); };
// a photo-print presentation of any scene
UI.photoPrint = (g, x, y, w, h, rot, fn, faded = 0) => { g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.translate(-w / 2, -h / 2); UI.photoFrame(g, w, h, "normal", (gg, ix, iy, iw, ih) => { gg.save(); gg.beginPath(); gg.rect(ix, iy, iw, ih); gg.clip(); gg.translate(ix, iy); fn(gg, iw, ih); if (faded) { gg.fillStyle = `rgba(190,165,120,${0.35 * faded})`; gg.fillRect(0, 0, iw, ih); UI.vignette(gg, iw, ih, "#5a4632", 0.5 * faded, 0.3); } gg.restore(); }, Math.max(6, w * 0.05)); g.restore(); };
// sepia "old print" grade for a whole canvas region
UI.oldPrint = (g, w, h, a = 0.25) => { g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = `rgba(170,140,95,${a})`; g.fillRect(0, 0, w, h); g.restore(); UI.vignette(g, w, h, "#2a2018", 0.55, 0.35); };
})();
