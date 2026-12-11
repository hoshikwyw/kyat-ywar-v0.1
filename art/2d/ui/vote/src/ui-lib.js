"use strict";
// Kyat Ywar UI library: old photo album / festival keepsake look. No text is ever drawn.
// Every function draws in 1x pixel units into the current transform.
(() => {
const UI = (window.UI = {});
const PI = Math.PI, TAU = 2 * PI;
const COL = UI.COL = { dark: "#1A1714", cream: "#EDE3CF", ink: "#5A4632", red: "#9C3B32", gold: "#C9A24B", paper2: "#d9cdb3", line: "#1b1512", muted: "#8f8573", green: "#6f7f5e" };
function h2(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
UI.h2 = h2;
const rgba = (hex, a) => { const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return `rgba(${n[0]},${n[1]},${n[2]},${a})`; };
UI.rgba = rgba;
UI.rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
// paper texture inside the current path/rect
UI.paper = (g, x, y, w, h, base, seed = 1, o = {}) => {
  g.save(); g.fillStyle = base; g.fillRect(x, y, w, h);
  const n = Math.max(6, Math.round((w * h) / 2600));
  for (let i = 0; i < n; i++) { const cx = x + h2(i, seed, 1) * w, cy = y + h2(i, seed, 2) * h, r = 10 + h2(i, seed, 3) * Math.min(160, Math.max(w, h) * 0.3); const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); const dk = h2(i, seed, 4) < 0.5; gr.addColorStop(0, dk ? `rgba(60,40,20,${o.blot ?? 0.05})` : `rgba(255,250,235,${o.blot ?? 0.05})`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x, y, w, h); }
  if (o.stain) for (let i = 0; i < o.stain; i++) { const cx = x + h2(i, seed, 7) * w, cy = y + (h2(i, seed, 8) < 0.5 ? 0.05 : 0.9) * h + h2(i, seed, 9) * h * 0.1, r = 20 + h2(i, seed, 10) * 70; g.strokeStyle = "rgba(120,90,50,0.12)"; g.lineWidth = 1.5; g.beginPath(); g.ellipse(cx, cy, r, r * 0.7, h2(i, seed, 11), 0, TAU); g.stroke(); const gr = g.createRadialGradient(cx, cy, r * 0.6, cx, cy, r); gr.addColorStop(0, "rgba(120,90,50,0)"); gr.addColorStop(0.9, "rgba(120,90,50,0.08)"); gr.addColorStop(1, "rgba(120,90,50,0)"); g.fillStyle = gr; g.fillRect(cx - r, cy - r, r * 2, r * 2); }
  const gn = Math.min(30000, (w * h) / (o.grainDiv || 18));
  for (let i = 0; i < gn; i++) { const a = h2(i, seed, 5); g.fillStyle = a < 0.5 ? `rgba(40,25,10,${0.05 * (o.grain ?? 1)})` : `rgba(255,250,235,${0.05 * (o.grain ?? 1)})`; g.fillRect(x + h2(i, seed, 6) * w, y + h2(i, seed + 1, 6) * h, 1, 1); }
  if (o.edge !== false) { const e = Math.min(w, h) * 0.18; for (const [x0, y0, x1, y1] of [[x, y, x + e, y], [x + w, y, x + w - e, y], [x, y, x, y + e], [x, y + h, x, y + h - e]]) { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, `rgba(70,45,20,${o.edgeA ?? 0.16})`); gr.addColorStop(1, "rgba(70,45,20,0)"); g.fillStyle = gr; g.fillRect(x, y, w, h); } }
  g.restore();
};
// photo corners (album mounts) at the 4 corners of a rect
UI.corners = (g, x, y, w, h, s = 14, col = COL.dark, a = 0.9) => { g.save(); g.globalAlpha = a; g.fillStyle = col; for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { g.beginPath(); g.moveTo(cx - sx * 2, cy - sy * 2); g.lineTo(cx + sx * s, cy - sy * 2); g.lineTo(cx - sx * 2, cy + sy * s); g.closePath(); g.fill(); } g.restore(); };
// panels (9-slice friendly: decoration only in the corners and as straight edges)
UI.panel = (g, w, h, style = "album", seed = 3) => {
  const r = 6; g.save();
  if (style === "hud") { UI.rr(g, 1, 1, w - 2, h - 2, r); g.fillStyle = rgba(COL.dark, 0.6); g.fill(); g.strokeStyle = rgba(COL.cream, 0.35); g.lineWidth = 1.5; g.stroke(); g.restore(); return; }
  UI.rr(g, 2, 3, w - 3, h - 3, r); g.fillStyle = "rgba(0,0,0,0.35)"; g.fill();
  UI.rr(g, 0, 0, w - 2, h - 2, r); g.save(); g.clip();
  const base = { album: COL.cream, dark: "#2a241e", muted: "#b9ae98", red: "#8a3a31", inset: "#e2d6bd" }[style] || COL.cream;
  UI.paper(g, 0, 0, w - 2, h - 2, base, seed, { stain: style === "album" ? 2 : 0, edgeA: style === "dark" ? 0.3 : 0.16, grain: style === "dark" ? 1.5 : 1 });
  g.restore();
  UI.rr(g, 0.75, 0.75, w - 3.5, h - 3.5, r); g.strokeStyle = style === "dark" ? rgba(COL.gold, 0.55) : COL.ink; g.lineWidth = 1.5; g.stroke();
  if (style === "album" || style === "inset") { UI.rr(g, 7, 7, w - 16, h - 16, 3); g.strokeStyle = rgba(COL.ink, 0.35); g.lineWidth = 1; g.stroke(); }
  if (style === "dark") { UI.rr(g, 6, 6, w - 14, h - 14, 3); g.strokeStyle = rgba(COL.gold, 0.22); g.lineWidth = 1; g.stroke(); }
  g.restore();
};
// buttons: variant main | muted | danger | small | tab | ghost ; state normal | hover | pressed | disabled
UI.button = (g, w, h, variant = "main", state = "normal") => {
  const base = { main: COL.cream, muted: "#cfc3aa", danger: "#c9a99a", small: COL.cream, tab: "#d9cdb3", ghost: "#3a332b", gold: "#e3cf9a" }[variant] || COL.cream;
  const dy = state === "pressed" ? 1.5 : 0; g.save();
  if (state !== "pressed") { UI.rr(g, 1, 3, w - 2, h - 3, 5); g.fillStyle = "rgba(0,0,0,0.4)"; g.fill(); }
  if (state === "hover") { g.shadowColor = rgba(COL.gold, 0.85); g.shadowBlur = 8; }
  UI.rr(g, 1, 1 + dy, w - 2, h - 4, 5); g.fillStyle = base; g.fill(); g.shadowBlur = 0;
  g.save(); g.clip(); UI.paper(g, 0, dy, w, h, base, w + h, { edgeA: 0.12, blot: 0.04 }); if (state === "pressed") { g.fillStyle = "rgba(60,40,20,0.15)"; g.fillRect(0, 0, w, h); } g.restore();
  const edge = variant === "danger" ? COL.red : variant === "ghost" ? COL.gold : state === "hover" ? COL.gold : COL.ink;
  UI.rr(g, 1.75, 1.75 + dy, w - 3.5, h - 5.5, 4.5); g.strokeStyle = edge; g.lineWidth = state === "hover" ? 2 : 1.5; g.stroke();
  if (variant === "main" || variant === "gold") { UI.rr(g, 5, 5 + dy, w - 10, h - 12, 3); g.strokeStyle = rgba(variant === "gold" ? COL.red : COL.ink, 0.35); g.lineWidth = 1; g.stroke(); }
  if (variant === "danger") { g.fillStyle = rgba(COL.red, 0.18); UI.rr(g, 2, 2 + dy, w - 4, h - 6, 4); g.fill(); }
  if (state === "disabled") { UI.rr(g, 1, 1, w - 2, h - 4, 5); g.fillStyle = "rgba(40,34,28,0.5)"; g.fill(); }
  g.restore();
};
UI.ribbon = (g, w, h, col, dark = false) => { g.save(); const n = Math.min(24, h * 0.5);
  g.fillStyle = UI.shade(col, -0.35); for (const s of [1, -1]) { g.beginPath(); const x0 = s > 0 ? 0 : w; g.moveTo(x0, h * 0.25); g.lineTo(x0 + s * n * 1.6, h * 0.25); g.lineTo(x0 + s * n * 1.6, h); g.lineTo(x0, h); g.lineTo(x0 + s * n * 0.7, h * 0.62); g.closePath(); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); }
  g.beginPath(); g.moveTo(n, 2); g.lineTo(w - n, 2); g.lineTo(w - n * 0.4, h * 0.42); g.lineTo(w - n, h * 0.8); g.lineTo(n, h * 0.8); g.lineTo(n * 0.4, h * 0.42); g.closePath(); g.save(); g.clip(); UI.paper(g, 0, 0, w, h, col, w, { grain: dark ? 1.4 : 1, edgeA: 0.1 }); g.restore(); g.strokeStyle = COL.line; g.lineWidth = 1.4; g.stroke();
  g.beginPath(); g.moveTo(n + 4, 7); g.lineTo(w - n - 4, 7); g.moveTo(n + 4, h * 0.8 - 5); g.lineTo(w - n - 4, h * 0.8 - 5); g.strokeStyle = rgba(dark ? COL.gold : COL.cream, 0.5); g.lineWidth = 1; g.stroke(); g.restore(); };
UI.shade = (hex, k) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), t = k > 0 ? 255 : 0, a = Math.abs(k); return "#" + c.map((v) => Math.round(v + (t - v) * a).toString(16).padStart(2, "0")).join(""); };
// photo print frame: white border with corners; state normal | hover | you | disabled | selected
UI.photoFrame = (g, w, h, state = "normal", inner = null, border = 10, tint = "#f1ebde") => {
  g.save(); if (state === "hover" || state === "selected") { g.shadowColor = rgba(COL.gold, 0.9); g.shadowBlur = 14; }
  g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(4, 5, w - 6, h - 6); g.shadowBlur = 0;
  g.fillStyle = tint; g.fillRect(2, 2, w - 6, h - 6); UI.paper(g, 2, 2, w - 6, h - 6, tint, w * 3 + h, { blot: 0.035, edgeA: 0.1 });
  const ix = 2 + border, iy = 2 + border, iw = w - 6 - border * 2, ih = h - 6 - border * 2.6;
  if (inner) inner(g, ix, iy, iw, ih); else { g.clearRect(ix, iy, iw, ih); }
  g.strokeStyle = rgba(COL.ink, 0.5); g.lineWidth = 1; g.strokeRect(ix + 0.5, iy + 0.5, iw - 1, ih - 1);
  UI.corners(g, 2, 2, w - 6, h - 6, Math.min(18, w * 0.1), COL.dark, 0.92);
  if (state === "hover" || state === "selected") { g.strokeStyle = COL.gold; g.lineWidth = state === "selected" ? 3 : 2; g.strokeRect(1, 1, w - 4, h - 4); }
  if (state === "you") { g.fillStyle = COL.gold; g.beginPath(); g.moveTo(w - 4, 2); g.lineTo(w - 4, 34); g.lineTo(w - 36, 2); g.closePath(); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); UI.icon(g, "star", w - 24, 4, 16, COL.dark); }
  if (state === "disabled") { g.fillStyle = "rgba(26,23,20,0.55)"; g.fillRect(2, 2, w - 6, h - 6); }
  g.restore(); return { ix, iy, iw, ih };
};
UI.ring = (g, cx, cy, r, w, frac, col, track = "rgba(237,227,207,0.18)") => { g.save(); g.lineCap = "round"; g.lineWidth = w; g.strokeStyle = track; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); if (frac > 0) { g.strokeStyle = col; g.beginPath(); g.arc(cx, cy, r, -PI / 2, -PI / 2 + TAU * frac); g.stroke(); } g.restore(); };
UI.glow = (g, cx, cy, r, col, a) => { const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(cx - r, cy - r, r * 2, r * 2); };
UI.vignette = (g, w, h, col, a, inner = 0.45) => { const gr = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * inner, w / 2, h / 2, Math.hypot(w, h) * 0.55); gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(1, rgba(col, a)); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
UI.bar = (g, x, y, w, h, col) => { UI.rr(g, x, y, w, h, h / 2); g.fillStyle = col; g.fill(); };

// ---------- icon glyphs: drawn in a 32x32 box, ink outline + one fill colour ----------
const I = {};
function st(g, w = 2) { g.lineWidth = w; g.lineJoin = "round"; g.lineCap = "round"; }
const path = (g, d, fill, stroke = true) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (stroke) g.stroke(p); };
I.lantern = (g, c) => { path(g, "M12 8 L20 8 L20 10 L12 10 Z", c); path(g, "M16 3 L16 8 M13 4 Q16 1 19 4", null); path(g, "M10 10 L22 10 Q24 18 22 25 L10 25 Q8 18 10 10 Z", "#f2d38a"); path(g, "M12 25 L20 25 L20 28 L12 28 Z", c); path(g, "M16 13 Q18.5 17 16 21 Q13.5 17 16 13 Z", "#e08a3a", false); };
I.paperLantern = (g, c) => { path(g, "M16 2 L16 6", null); path(g, "M16 6 Q27 9 26 17 Q27 25 16 28 Q5 25 6 17 Q5 9 16 6 Z", c); path(g, "M16 6 Q11 17 16 28 M16 6 Q21 17 16 28", null); path(g, "M13 28 L19 28 L19 30 L13 30 Z", "#5a4632"); };
I.envelope = (g, c) => { path(g, "M4 9 L28 9 L28 25 L4 25 Z", c); path(g, "M4 9 L16 18 L28 9", null); path(g, "M16 18 m-3.5 0 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0", "#9C3B32"); };
I.speech = (g, c) => { path(g, "M5 7 Q5 5 7 5 L25 5 Q27 5 27 7 L27 19 Q27 21 25 21 L13 21 L8 26 L9 21 L7 21 Q5 21 5 19 Z", c); };
I.typing = (g, c) => { I.speech(g, c); g.fillStyle = "#5a4632"; for (const x of [11, 16, 21]) { g.beginPath(); g.arc(x, 13, 1.8, 0, TAU); g.fill(); } };
I.fadedPhoto = (g, c) => { path(g, "M5 6 L27 6 L27 26 L5 26 Z", "#e9e2d2"); path(g, "M8 9 L24 9 L24 21 L8 21 Z", "#b8ad98"); g.fillStyle = "rgba(90,70,50,0.35)"; g.beginPath(); g.arc(16, 14, 3, 0, TAU); g.fill(); g.fillRect(12, 17, 8, 4); };
I.tornPhoto = (g, c) => { path(g, "M5 6 L27 6 L27 16 L22 18 L24 21 L19 23 L20 26 L5 26 Z", "#e9e2d2"); path(g, "M8 9 L24 9 L24 15 L20 17 L21 20 L8 21 Z", c); };
I.unplug = (g, c) => { path(g, "M6 20 L12 14 M10 24 L16 18", null); path(g, "M12 11 L19 18 L15 22 Q12 22 10 20 L9 18 Q9 15 12 11 Z", c); path(g, "M20 14 L26 8 M22 18 L28 12", null); path(g, "M17 9 L23 15", null); };
I.person = (g, c) => { path(g, "M16 5 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0", c); path(g, "M6 28 Q6 15 16 15 Q26 15 26 28 Z", c); };
I.pin = (g, c) => { path(g, "M16 3 Q24 3 24 11 Q24 17 16 28 Q8 17 8 11 Q8 3 16 3 Z", c); path(g, "M16 11 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0", "#EDE3CF"); };
I.token = (g, c) => { path(g, "M16 4 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0".replace("M16 4", "M16 16"), c); path(g, "M16 16 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0", null); };
I.star = (g, c) => { let d = ""; for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 13, a = -PI / 2 + (i * PI) / 5; d += (i ? "L" : "M") + (16 + Math.cos(a) * r).toFixed(1) + " " + (17 + Math.sin(a) * r).toFixed(1) + " "; } path(g, d + "Z", c); };
I.check = (g, c) => { path(g, "M6 17 L13 24 L26 8", null); };
I.cross = (g, c) => { path(g, "M8 8 L24 24 M24 8 L8 24", null); };
I.lock = (g, c) => { path(g, "M10 14 L10 10 Q10 4 16 4 Q22 4 22 10 L22 14", null); path(g, "M7 14 L25 14 L25 28 L7 28 Z", c); path(g, "M16 19 L16 23", null); };
I.eye = (g, c) => { path(g, "M3 16 Q16 4 29 16 Q16 28 3 16 Z", c); path(g, "M16 16 m-4.5 0 a4.5 4.5 0 1 0 9 0 a4.5 4.5 0 1 0 -9 0", "#1A1714"); };
I.moon = (g, c) => { path(g, "M20 4 Q8 6 8 17 Q9 28 21 28 Q12 24 12 16 Q12 8 20 4 Z", c); };
I.sun = (g, c) => { path(g, "M16 16 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0", c); for (let i = 0; i < 8; i++) { const a = (i * PI) / 4; path(g, `M${16 + Math.cos(a) * 9} ${16 + Math.sin(a) * 9} L${16 + Math.cos(a) * 13} ${16 + Math.sin(a) * 13}`, null); } };
I.camera = (g, c) => { path(g, "M4 11 L28 11 L28 26 L4 26 Z", c); path(g, "M10 11 L12 7 L20 7 L22 11", "#B9B9B4"); path(g, "M16 18.5 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0", "#3a3a40"); path(g, "M4 11 L28 11 L28 14 L4 14 Z", "#B9B9B4"); };
I.flash = (g, c) => { path(g, "M18 2 L8 18 L15 18 L12 30 L24 12 L17 12 L20 2 Z", c); };
I.photos2 = (g, c) => { g.save(); g.translate(16, 16); g.rotate(-0.25); path(g, "M-12 -9 L4 -9 L4 9 L-12 9 Z", "#e9e2d2"); path(g, "M-10 -7 L2 -7 L2 4 L-10 4 Z", "#9a8f7a"); g.rotate(0.45); path(g, "M-3 -10 L13 -10 L13 8 L-3 8 Z", "#e9e2d2"); path(g, "M-1 -8 L11 -8 L11 3 L-1 3 Z", c); g.restore(); };
I.develop = (g, c) => { path(g, "M4 14 L28 14 L26 26 L6 26 Z", "#5a4632"); path(g, "M9 6 L23 6 L23 20 L9 20 Z", "#e9e2d2"); path(g, "M11 8 L21 8 L21 17 L11 17 Z", c); path(g, "M4 14 L28 14", null); };
I.notebook = (g, c) => { path(g, "M8 4 L25 4 L25 28 L8 28 Z", c); path(g, "M8 4 L8 28 M12 10 L22 10 M12 15 L22 15 M12 20 L19 20", null); };
I.heart = null;
I.cross_med = (g, c) => { path(g, "M12 4 L20 4 L20 12 L28 12 L28 20 L20 20 L20 28 L12 28 L12 20 L4 20 L4 12 L12 12 Z", c); };
I.hands = (g, c) => { path(g, "M4 22 Q8 14 14 14 L22 14 Q24 14 24 16 Q24 18 22 18 L16 18 M10 26 L26 26 Q28 26 28 24 L28 18 Q28 16 26 16", c); path(g, "M15 10 Q16 6 19 8 Q22 6 23 10 Q23 13 19 16 Q15 13 15 10 Z", "#EDE3CF"); };
I.kit = (g, c) => { path(g, "M5 11 L27 11 L27 27 L5 27 Z", c); path(g, "M12 11 L12 7 L20 7 L20 11", null); path(g, "M14 15 L18 15 L18 18 L21 18 L21 22 L18 22 L18 25 L14 25 L14 22 L11 22 L11 18 L14 18 Z", "#EDE3CF"); };
I.pulse = (g, c) => { path(g, "M3 17 L10 17 L13 10 L17 25 L20 14 L22 17 L29 17", null); };
I.compass = (g, c) => { path(g, "M16 16 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0", c); path(g, "M16 6 L19 16 L16 26 L13 16 Z", "#9C3B32"); path(g, "M16 16 L13 16 L16 26 Z", "#EDE3CF"); };
I.boot = (g, c) => { path(g, "M9 4 L17 4 L17 18 L27 22 Q28 27 25 28 L7 28 Q6 20 9 4 Z", c); path(g, "M3 10 L7 10 M2 15 L6 15 M3 20 L6 20", null); };
I.shortcut = (g, c) => { path(g, "M5 26 Q5 12 16 12 L22 12", null); path(g, "M20 6 L27 12 L20 18 Z", c); path(g, "M5 26 L9 26", null); g.setLineDash([2, 3]); path(g, "M16 12 Q26 22 27 28", null); g.setLineDash([]); };
I.headlights = (g, c) => { path(g, "M4 13 L11 13 L11 21 L4 21 Z", c); path(g, "M11 13 L28 7 L28 27 L11 21 Z", "#f2d38a"); };
I.torch = (g, c) => { path(g, "M3 13 L18 13 L18 19 L3 19 Z", c); path(g, "M18 11 L23 11 L23 21 L18 21 Z", c); path(g, "M14 13 L16 13 L16 19 L14 19 Z", "#E3B341", false); path(g, "M23 12 L30 8 M23 16 L31 16 M23 20 L30 24", null); };
I.wrench = (g, c) => { path(g, "M6 26 L18 14 Q16 8 21 5 L24 8 L22 11 L24 13 L27 11 L28 14 Q25 19 19 17 L8 28 Q6 28 6 26 Z", c); };
I.bulb = (g, c) => { path(g, "M16 4 Q24 4 24 12 Q24 17 20 20 L20 24 L12 24 L12 20 Q8 17 8 12 Q8 4 16 4 Z", "#f2d38a"); path(g, "M12 26 L20 26 M13 29 L19 29", null); };
I.signal = (g, c) => { path(g, "M16 18 L16 29 M11 29 L21 29", null); path(g, "M16 15 m-2.5 0 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0", c); path(g, "M10 9 Q7 15 10 21 M22 9 Q25 15 22 21 M6 5 Q1 15 6 25 M26 5 Q31 15 26 25", null); };
I.door = (g, c) => { path(g, "M8 3 L24 3 L24 29 L8 29 Z", c); path(g, "M20 16 m-1.5 0 a1.5 1.5 0 1 0 3 0 a1.5 1.5 0 1 0 -3 0", "#C9A24B"); };
I.jam = (g, c) => { I.door(g, c); path(g, "M4 26 L28 20 L28 24 L4 29 Z", "#8b6a48"); };
I.scroll = (g, c) => { path(g, "M7 6 L25 6 L25 26 L7 26 Z", c); path(g, "M5 6 Q5 3 8 3 L26 3 Q28 3 28 6 L25 6 M7 26 Q4 26 4 29 L22 29 Q25 29 25 26", null); g.save(); g.lineWidth = 1.2; path(g, "M11 11 Q13 9 15 11 Q17 13 19 11 M11 16 Q14 14 16 16 Q19 18 21 16 M11 21 Q13 19 15 21", null); g.restore(); };
I.ear = (g, c) => { path(g, "M12 26 Q8 25 9 20 Q10 16 8 12 Q7 4 15 4 Q23 4 23 12 Q23 17 18 19 Q16 20 16 23 Q16 27 12 26 Z", c); path(g, "M12 12 Q13 8 16 9 Q19 10 18 13", null); path(g, "M26 9 Q29 13 26 18 M28 6 Q33 13 28 21", null); };
I.recall = (g, c) => { path(g, "M16 16 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0", c); path(g, "M16 9 L16 16 L21 19", null); path(g, "M3 8 L5 12 L9 10", null); };
I.calm = (g, c) => { path(g, "M6 22 Q16 10 26 22", null); path(g, "M9 27 Q16 19 23 27", null); path(g, "M16 6 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0", c); };
I.vault = (g, c) => { path(g, "M3 28 L29 28 M10 28 L10 20 L22 20 L22 28", null); path(g, "M6 16 Q16 2 26 14", null); path(g, "M23 10 L27 15 L21 16 Z", c); };
I.hide = (g, c) => { path(g, "M4 28 L4 12 L16 4 L28 12 L28 28 Z", c); path(g, "M12 28 L12 18 L20 18 L20 28", "#1A1714"); path(g, "M15 22 m-1 0 a1 1 0 1 0 2 0 a1 1 0 1 0 -2 0", "#EDE3CF", false); };
I.phone = (g, c) => { path(g, "M10 3 L22 3 L22 29 L10 29 Z", c); path(g, "M12 6 L20 6 L20 24 L12 24 Z", "#2b3d52"); path(g, "M25 8 Q28 12 25 16 M27 5 Q32 12 27 19", null); };
I.feet = (g, c) => { path(g, "M8 6 Q12 5 12 11 Q12 16 9 16 Q6 16 6 11 Q6 6 8 6 Z", c); path(g, "M20 14 Q24 13 24 19 Q24 24 21 24 Q18 24 18 19 Q18 14 20 14 Z", c); };
I.footprint = I.feet;
I.wet = (g, c) => { path(g, "M16 4 Q24 15 24 20 Q24 27 16 27 Q8 27 8 20 Q8 15 16 4 Z", c); path(g, "M12 21 Q12 24 15 24", null); };
I.mark = (g, c) => { path(g, "M16 3 L19 12 L28 12 L21 18 L24 28 L16 22 L8 28 L11 18 L4 12 L13 12 Z", null); path(g, "M16 13 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0", c); };
I.witness = (g, c) => { I.eye(g, c); path(g, "M24 4 L28 4 L28 10", null); };
I.key = (g, c) => { path(g, "M10 16 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0", c); path(g, "M16 16 L29 16 M24 16 L24 21 M28 16 L28 20", null); };
I.matches = (g, c) => { path(g, "M5 12 L27 12 L27 24 L5 24 Z", c); path(g, "M5 16 L27 16", null); path(g, "M20 6 L14 20 M19 4 m-2 0 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0", "#9C3B32"); };
I.bucket = (g, c) => { path(g, "M7 12 L25 12 L22 28 L10 28 Z", c); path(g, "M7 12 Q16 0 25 12", null); };
I.page = (g, c) => { path(g, "M7 3 L21 3 L26 8 L26 29 L7 29 Z", c); path(g, "M21 3 L21 8 L26 8 M11 13 L22 13 M11 18 L22 18 M11 23 L18 23", null); };
I.film = (g, c) => { path(g, "M4 9 L28 9 L28 23 L4 23 Z", c); g.fillStyle = "#EDE3CF"; for (let x = 6; x < 27; x += 5) { g.fillRect(x, 10.5, 2.5, 2); g.fillRect(x, 19.5, 2.5, 2); } path(g, "M9 14 L15 14 L15 18 L9 18 Z M17 14 L23 14 L23 18 L17 18 Z", "#b8ad98"); };
I.speaker = (g, c) => { path(g, "M4 12 L10 12 L17 6 L17 26 L10 20 L4 20 Z", c); path(g, "M21 11 Q24 16 21 21 M24 8 Q29 16 24 24", null); };
I.speakerOff = (g, c) => { path(g, "M4 12 L10 12 L17 6 L17 26 L10 20 L4 20 Z", c); path(g, "M21 12 L28 20 M28 12 L21 20", null); };
I.ghostFigure = (g, c) => { path(g, "M16 4 Q22 4 22 11 L24 28 Q16 30 8 28 L10 11 Q10 4 16 4 Z", c); g.fillStyle = "#241E17"; g.beginPath(); g.ellipse(16, 10, 4, 4.5, 0, 0, TAU); g.fill(); };
I.mask = (g, c) => { path(g, "M7 6 Q16 2 25 6 Q27 18 16 28 Q5 18 7 6 Z", c); path(g, "M16 4 L14 12 L18 16 L15 22", null); g.fillStyle = "#1A1714"; g.beginPath(); g.ellipse(11.5, 13, 2.4, 1.6, 0, 0, TAU); g.ellipse(20.5, 13, 2.4, 1.6, 0, 0, TAU); g.fill(); };
I.handBreak = (g, c) => { path(g, "M5 20 Q4 12 10 12 L14 12 M10 12 L10 8 Q10 6 12 6 Q14 6 14 8 L14 14", c); path(g, "M18 20 L22 16 M20 22 L25 21 M19 25 L22 28", null); path(g, "M5 20 Q8 26 15 25 Q18 24 16 18 L14 14", c); };
I.door_exit = (g, c) => { path(g, "M6 3 L20 3 L20 29 L6 29 Z", c); path(g, "M20 16 L30 16 M26 12 L30 16 L26 20", null); };
I.book = (g, c) => { path(g, "M4 7 Q10 4 16 8 Q22 4 28 7 L28 26 Q22 23 16 27 Q10 23 4 26 Z", c); path(g, "M16 8 L16 27", null); };
I.flag = (g, c) => { path(g, "M8 29 L8 4", null); path(g, "M8 5 L25 5 L21 11 L25 17 L8 17 Z", c); };
I.gear = (g, c) => { let d = ""; for (let i = 0; i < 16; i++) { const r = i % 2 ? 9 : 13, a = (i * PI) / 8; d += (i ? "L" : "M") + (16 + Math.cos(a) * r).toFixed(1) + " " + (16 + Math.sin(a) * r).toFixed(1) + " "; } path(g, d + "Z", c); path(g, "M16 16 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0", "#EDE3CF"); };
I.play = (g, c) => { path(g, "M10 5 L26 16 L10 27 Z", c); };
I.host = (g, c) => { I.lantern(g, c); };
I.join = (g, c) => { path(g, "M13 5 L26 5 L26 27 L13 27", null); path(g, "M4 16 L19 16 M14 11 L19 16 L14 21", null); };
I.users = (g, c) => { path(g, "M11 9 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M3 25 Q3 15 11 15 Q19 15 19 25 Z", c); path(g, "M22 10 m-3.5 0 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0 M20 15 Q29 14 29 24 L21 24", c); };
I.album = I.book;
I.quit = I.door_exit;
I.language = (g, c) => { path(g, "M3 6 L18 6 L18 17 L9 17 L5 21 L6 17 L3 17 Z", c); path(g, "M14 12 L29 12 L29 23 L26 23 L27 27 L22 23 L14 23 Z", "#EDE3CF"); path(g, "M8 11 Q10 9 12 11 Q14 13 12 14 M19 16 L24 16 M21.5 16 L21.5 20", null); };
I.audio = I.speaker;
I.video = (g, c) => { path(g, "M3 6 L29 6 L29 22 L3 22 Z", c); path(g, "M12 27 L20 27 M16 22 L16 27", null); };
I.controls = (g, c) => { path(g, "M5 12 Q5 8 9 8 L23 8 Q27 8 27 12 L28 22 Q28 26 24 25 L20 21 L12 21 L8 25 Q4 26 4 22 Z", c); path(g, "M10 13 L10 17 M8 15 L12 15", null); g.fillStyle = "#1A1714"; g.beginPath(); g.arc(21, 13, 1.5, 0, TAU); g.arc(24, 16, 1.5, 0, TAU); g.fill(); };
I.back = (g, c) => { path(g, "M27 16 L6 16 M13 8 L5 16 L13 24", null); };
I.accessibility = (g, c) => { path(g, "M16 6 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0", c); path(g, "M6 12 L26 12 M16 12 L16 20 L11 28 M16 20 L21 28", null); };
I.reset = (g, c) => { path(g, "M8 10 Q12 5 17 5 Q26 5 26 16 Q26 27 16 27 Q8 27 6 20", null); path(g, "M4 5 L8 11 L13 7", null); };
I.report = I.flag;
I.resume = I.play;
I.trophy = (g, c) => { path(g, "M9 5 L23 5 L22 14 Q20 19 16 19 Q12 19 10 14 Z", c); path(g, "M9 7 Q4 7 5 11 Q6 14 10 14 M23 7 Q28 7 27 11 Q26 14 22 14 M16 19 L16 24 M11 27 L21 27 L20 24 L12 24 Z", null); };
I.skip = (g, c) => { path(g, "M5 6 L17 16 L5 26 Z", c); path(g, "M16 6 L28 16 L16 26 Z", c); };
I.arrowL = (g, c) => { path(g, "M21 5 L9 16 L21 27 Z", c); };
I.arrowR = (g, c) => { path(g, "M11 5 L23 16 L11 27 Z", c); };
I.transform = (g, c) => { path(g, "M5 8 Q11 4 16 8 L16 24 Q11 20 5 24 Z", "#EDE3CF"); path(g, "M16 8 Q21 4 27 8 L27 24 Q21 20 16 24 Z", c); path(g, "M10 13 L10 13.5 M22 12 Q22 16 22 17", null); };
I.bodyMissing = (g, c) => { g.setLineDash([2.5, 2.5]); path(g, "M16 6 m-4.5 0 a4.5 4.5 0 1 0 9 0 a4.5 4.5 0 1 0 -9 0 M7 28 Q7 15 16 15 Q25 15 25 28 Z", null); g.setLineDash([]); path(g, "M22 22 L30 22 L26 15 Z", c); path(g, "M26 18 L26 19.5", null); };
I.warn = (g, c) => { path(g, "M16 3 L30 28 L2 28 Z", c); path(g, "M16 12 L16 20 M16 24 L16 24.5", null); };
I.refresh = I.reset;
I.clue = (g, c) => { path(g, "M13 13 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0", c); path(g, "M19 19 L28 28", null); };
I.objective = (g, c) => { path(g, "M5 5 L27 5 L27 27 L5 27 Z", c); path(g, "M9 16 L14 21 L23 10", null); };
I.vote = (g, c) => { path(g, "M6 14 L26 14 L26 28 L6 28 Z", c); path(g, "M11 14 L13 4 L22 6 L20 14", "#EDE3CF"); };
I.handCatch = (g, c) => { path(g, "M5 26 L9 14 Q10 11 12 12 L13 18 L14 7 Q15 5 17 7 L17 17 L19 6 Q20 4 22 6 L21 17 L24 10 Q26 9 26 12 L22 26 Z", c); };
I.rescue = (g, c) => { path(g, "M4 18 Q10 10 16 16 Q22 10 28 18", null); path(g, "M10 22 L16 28 L22 22", c); };
I.banish = (g, c) => { path(g, "M5 6 L27 6 L27 26 L5 26 Z", "#e9e2d2"); path(g, "M8 9 L24 9 L24 23 L8 23 Z", c); path(g, "M4 26 L28 6", null); };
I.ghostSeen = (g, c) => { I.ghostFigure(g, c); path(g, "M26 4 L30 8 M28 2 L28 6", null); };
I.road = (g, c) => { path(g, "M12 4 L20 4 L28 28 L4 28 Z", c); g.setLineDash([3, 3]); path(g, "M16 6 L16 27", null); g.setLineDash([]); };
I.tower = (g, c) => { path(g, "M16 4 L22 28 M16 4 L10 28 M12 20 L20 20 M13.5 13 L18.5 13", null); path(g, "M16 5 m-2 0 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0", c); path(g, "M24 6 Q27 9 24 12 M8 6 Q5 9 8 12", null); };
I.ribbon = (g, c) => { path(g, "M16 14 Q10 4 6 8 Q4 12 16 14 Q28 12 26 8 Q22 4 16 14 Z", c); path(g, "M16 14 L11 27 M16 14 L21 27", null); };
I.letter = I.envelope;
I.teaCup = (g, c) => { path(g, "M6 13 L24 13 Q24 25 15 25 Q6 25 6 13 Z", c); path(g, "M24 15 Q29 15 28 19 Q27 22 23 21 M4 28 L26 28", null); path(g, "M12 4 Q14 7 12 10 M17 4 Q19 7 17 10", null); };
I.van = (g, c) => { path(g, "M3 10 L22 10 L28 16 L28 24 L3 24 Z", c); path(g, "M22 10 L22 16 L28 16 M6 13 L19 13 L19 16 L6 16 Z", null); g.fillStyle = "#1A1714"; g.beginPath(); g.arc(9, 25, 3, 0, TAU); g.arc(23, 25, 3, 0, TAU); g.fill(); };
I.river = (g, c) => { path(g, "M2 12 Q9 8 16 12 Q23 16 30 12 L30 22 Q23 26 16 22 Q9 18 2 22 Z", c); };
I.mirrorFace = (g, c) => { path(g, "M16 3 Q26 3 26 15 Q26 28 16 28 Q6 28 6 15 Q6 3 16 3 Z", c); path(g, "M16 3 L13 11 L18 15 L14 22 L16 28", null); };
I.sunrise = (g, c) => { path(g, "M4 22 Q4 10 16 10 Q28 10 28 22 Z", c); path(g, "M2 24 L30 24 M6 28 L26 28", null); };
I.equal = (g, c) => { path(g, "M6 11 L26 11 M6 21 L26 21", null); path(g, "M9 4 m-2 0 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M23 4 m-2 0 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0", c); };
I.three = (g, c) => { for (const x of [8, 16, 24]) path(g, `M${x} 16 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0`, x === 24 ? "#9C3B32" : c); path(g, "M20 12 L28 20", null); };
I.two = (g, c) => { I.person(g, c); };
I.twoPeople = (g, c) => { path(g, "M10 8 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M3 26 Q3 15 10 15 Q17 15 17 26 Z", c); path(g, "M22 8 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M15 26 Q15 15 22 15 Q29 15 29 26 Z", c); };
I.tenNights = (g, c) => { for (let i = 0; i < 5; i++) path(g, `M${5 + i * 5.5} 7 Q${2 + i * 5.5} 11 ${5 + i * 5.5} 15 Q${3.5 + i * 5.5} 11 ${5 + i * 5.5} 7 Z`, c); for (let i = 0; i < 5; i++) path(g, `M${5 + i * 5.5} 18 Q${2 + i * 5.5} 22 ${5 + i * 5.5} 26 Q${3.5 + i * 5.5} 22 ${5 + i * 5.5} 18 Z`, c); };
I.tree = (g, c) => { path(g, "M14 18 L18 18 L19 29 L13 29 Z", "#6b4a30"); path(g, "M16 3 Q26 4 26 12 Q28 19 20 20 L12 20 Q4 19 6 12 Q6 4 16 3 Z", c); };
I.loudspeaker = (g, c) => { path(g, "M14 14 L14 29 M10 29 L18 29", null); path(g, "M6 6 L12 8 L12 14 L6 16 Z", c); path(g, "M12 8 L24 3 L24 19 L12 14 Z", c); path(g, "M27 7 Q30 11 27 15", null); };
I.well = (g, c) => { path(g, "M7 3 L7 18 M25 3 L25 18 M5 4 L27 4 M16 4 L16 12", null); path(g, "M6 16 L26 16 L26 27 Q16 31 6 27 Z", c); path(g, "M6 16 Q16 21 26 16", null); };
I.archDoor = (g, c) => { path(g, "M7 29 L7 13 Q16 2 25 13 L25 29 Z", c); path(g, "M11 29 L11 15 Q16 8 21 15 L21 29", "#1A1714"); };
UI.ICONS = I;
// draw an icon: name, top-left x, y, size, fill colour, ink colour
UI.icon = (g, name, x, y, size, fill = COL.cream, ink = COL.line, lw = 2) => { const f = I[name]; if (!f) throw new Error("no icon " + name); g.save(); g.translate(x, y); g.scale(size / 32, size / 32); g.strokeStyle = ink; st(g, lw); f(g, fill); g.restore(); };
// a round "keepsake" icon badge (dark disc with gold ring) used for HUD buttons
UI.badge = (g, cx, cy, r, state = "normal") => { g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fillStyle = state === "disabled" ? "#2a2622" : "#2a241e"; g.fill(); const gr = g.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx, cy, r); gr.addColorStop(0, "rgba(255,240,210,0.15)"); gr.addColorStop(1, "rgba(0,0,0,0.2)"); g.fillStyle = gr; g.fill(); g.lineWidth = Math.max(2, r * 0.08); g.strokeStyle = state === "hover" ? COL.gold : state === "disabled" ? "#5a5048" : UI.rgba(COL.gold, 0.75); g.stroke(); g.beginPath(); g.arc(cx, cy, r * 0.86, 0, TAU); g.lineWidth = 1; g.strokeStyle = UI.rgba(COL.cream, 0.25); g.stroke(); g.restore(); };
})();
