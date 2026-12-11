"use strict";
// Shared helpers for the later UI sets (lobby, settings, pause, results, credits, achievements). Needs ui-lib.js.
(() => {
const { COL } = UI, I = UI.ICONS, TAU = Math.PI * 2;
const st = (g, w = 2) => { g.lineWidth = w; g.lineJoin = "round"; g.lineCap = "round"; };
const path = (g, d, fill, stroke = true) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (stroke) g.stroke(p); };
// ---- extra icons (32 box) ----
I.pencil = (g, c) => { path(g, "M6 26 L8 19 L22 5 L27 10 L13 24 Z", c); path(g, "M8 19 L13 24 M19 8 L24 13", null); path(g, "M6 26 L8 19 L13 24 Z", "#e9dfc8"); };
I.magnifier = (g, c) => { path(g, "M13 13 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0", c); path(g, "M19 19 L27 27", null); g.save(); g.lineWidth = 4.5; path(g, "M20.5 20.5 L27 27", null); g.restore(); };
I.monitor = (g, c) => { path(g, "M4 6 L28 6 L28 22 L4 22 Z", c); path(g, "M16 22 L16 26 M10 27 L22 27", null); };
I.gamepad = (g, c) => { path(g, "M8 10 L24 10 Q30 10 30 20 Q30 26 26 26 Q23 26 21 22 L11 22 Q9 26 6 26 Q2 26 2 20 Q2 10 8 10 Z", c); path(g, "M9 14 L9 20 M6 17 L12 17", null); g.fillStyle = COL.line; for (const [x, y] of [[22, 15], [25, 18]]) { g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill(); } };
I.mouse = (g, c, btn) => { path(g, "M9 9 Q9 3 16 3 Q23 3 23 9 L23 21 Q23 29 16 29 Q9 29 9 21 Z", c); path(g, "M9 13 L23 13 M16 3 L16 13", null);
  if (btn === "left") path(g, "M9 13 L9 9 Q9 3 16 3 L16 13 Z", "#C9A24B"); if (btn === "right") path(g, "M23 13 L23 9 Q23 3 16 3 L16 13 Z", "#C9A24B");
  if (btn === "middle" || btn === "wheel") { path(g, "M14.5 5 L17.5 5 L17.5 11 L14.5 11 Z", "#C9A24B"); } if (btn === "wheel") path(g, "M27 6 L29 9 L25 9 Z M27 18 L29 15 L25 15 Z", COL.line, false); };
I.textSize = (g, c, n = 2) => { const hs = [6, 9, 12][n]; path(g, `M${16 - hs * 0.7} ${26} L16 ${26 - hs * 1.6} L${16 + hs * 0.7} ${26} M${16 - hs * 0.4} ${26 - hs * 0.55} L${16 + hs * 0.4} ${26 - hs * 0.55}`, null); };
I.subtitles = (g, c) => { path(g, "M3 6 L29 6 L29 26 L3 26 Z", c); path(g, "M7 18 L19 18 M21 18 L25 18 M7 22 L13 22 M15 22 L25 22", null); };
I.photoBack = (g, c) => { path(g, "M5 6 L27 6 L27 26 L5 26 Z", c); path(g, "M9 11 L23 11 M9 15 L20 15", null); };
I.door2 = (g, c) => { path(g, "M8 29 L8 4 L24 4 L24 29 Z", c); path(g, "M20 17 L20 18", null); };
I.hourglass = (g, c) => { path(g, "M8 4 L24 4 M8 28 L24 28 M10 4 Q10 12 16 16 Q22 12 22 4 M10 28 Q10 20 16 16 Q22 20 22 28", null); path(g, "M12 26 Q16 21 20 26 Z", c); };
I.crown = (g, c) => { path(g, "M5 24 L4 10 L11 16 L16 7 L21 16 L28 10 L27 24 Z", c); };
I.film2 = I.film;
for (const b of ["left", "right", "middle", "wheel"]) I["mouse_" + b] = (g, c) => I.mouse(g, c, b);
I.mouse_move = (g, c) => { I.mouse(g, c, ""); path(g, "M3 16 L7 13 L7 19 Z M29 16 L25 13 L25 19 Z", COL.line, false); };
[0, 1, 2].forEach((n) => (I["textSize" + n] = (g, c) => I.textSize(g, c, n)));
// gamepad glyphs drawn as shapes (no letters): face button = 4-dot diamond with one lit, shoulders/triggers, d-pad, sticks, menu buttons
UI.padGlyph = (g, name, x, y, S = 32) => { g.save(); g.translate(x, y); g.scale(S / 32, S / 32); g.strokeStyle = COL.line; st(g, 2);
  const disc = (cx, cy, r, f) => { g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fillStyle = f; g.fill(); g.stroke(); };
  const face = { south: [16, 24], east: [24, 16], west: [8, 16], north: [16, 8] };
  if (face[name]) { disc(16, 16, 14.5, "#2a241e"); for (const [k, [cx, cy]] of Object.entries(face)) disc(cx, cy, 4.2, k === name ? COL.gold : "#6b6257"); }
  else if (name === "lb" || name === "rb") { const p = name === "lb" ? "M4 22 L6 12 Q8 8 14 8 L28 8 L28 22 Z" : "M28 22 L26 12 Q24 8 18 8 L4 8 L4 22 Z"; path(g, p, COL.cream); }
  else if (name === "lt" || name === "rt") { path(g, "M8 28 L8 10 Q8 4 16 4 Q24 4 24 10 L24 28 Z", COL.cream); path(g, name === "lt" ? "M8 12 L16 12" : "M16 12 L24 12", null); }
  else if (name.startsWith("dpad")) { path(g, "M12 3 L20 3 L20 12 L29 12 L29 20 L20 20 L20 29 L12 29 L12 20 L3 20 L3 12 L12 12 Z", "#3a332b"); const d = name.split("_")[1]; const hl = { up: "M12 3 L20 3 L20 12 L12 12 Z", down: "M12 20 L20 20 L20 29 L12 29 Z", left: "M3 12 L12 12 L12 20 L3 20 Z", right: "M20 12 L29 12 L29 20 L20 20 Z" }[d]; if (hl) path(g, hl, COL.gold); }
  else if (name === "stick_l" || name === "stick_r") { disc(16, 16, 14, "#3a332b"); disc(16, 16, 8.5, COL.cream); g.fillStyle = COL.ink; g.beginPath(); g.arc(name === "stick_l" ? 13 : 19, 16, 2, 0, TAU); g.fill(); }
  else if (name === "start") { disc(16, 16, 12, "#3a332b"); path(g, "M10 12 L22 12 M10 16 L22 16 M10 20 L22 20", null); g.strokeStyle = COL.cream; path(g, "M10 12 L22 12 M10 16 L22 16 M10 20 L22 20", null); }
  else if (name === "select") { disc(16, 16, 12, "#3a332b"); g.strokeStyle = COL.cream; path(g, "M10 11 L19 11 L19 18 L10 18 Z M13 14 L22 14 L22 21 L13 21 Z", null); }
  g.restore(); };
// ---- characters and portraits ----
UI.charAt = (g, id, x, y, s = 1, o = {}) => { if (!window.KY || !KY.chars[id]) return; const m = Math.abs(g.getTransform().a) || 1, cfg = KY.cfg(id, o.variant || "day"), an = o.anim || (cfg.ghost ? "idle_float" : "idle");
  const c = KY.render(cfg, o.dir || "down", an, o.frame || 0, KY.ANIMS[an][0], o.layer || "full", s * m); g.save(); if (o.alpha != null) g.globalAlpha = o.alpha; if (o.filter) g.filter = o.filter; g.drawImage(c, x - 80 * s, y - 180 * s, 160 * s, 192 * s); g.restore(); };
UI.portraitIn = (g, id, x, y, w, h, o = {}) => { if (!window.KY || !KY.portrait) return; const pc = KY.portrait(id, 512, 640, o.dark !== false); const z = o.zoom || 1, sc = Math.max(w / 512, h / 640) * z;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); if (o.filter) g.filter = o.filter; g.drawImage(pc, x + w / 2 - 256 * sc, y + (o.oy || 0) * h + h / 2 - 320 * sc * (o.anchor ?? 1), 512 * sc, 640 * sc); g.restore(); };
UI.IDS = ["htet", "may_thu", "zaw", "su_lae", "daw_khin_mya", "kaung"];
// six player colours (lobby list, results), readable on dark and cream
UI.PLAYER_COLS = ["#C9A24B", "#7FA7B8", "#B8705F", "#8FA86A", "#A07AB0", "#D9CFB6"];
// ---- widgets ----
UI.tab = (g, w, h, state) => { g.save(); const base = state === "selected" ? COL.cream : state === "hover" ? "#ddd0b4" : state === "disabled" ? "#8f8573" : "#bfb299";
  g.beginPath(); g.moveTo(2, h); g.lineTo(6, 6); g.quadraticCurveTo(7, 2, 12, 2); g.lineTo(w - 12, 2); g.quadraticCurveTo(w - 7, 2, w - 6, 6); g.lineTo(w - 2, h); g.closePath();
  g.fillStyle = base; g.fill(); g.save(); g.clip(); UI.paper(g, 0, 0, w, h, base, w + 7, { edgeA: 0.1, blot: 0.04 }); if (state === "disabled") { g.fillStyle = "rgba(40,34,28,0.35)"; g.fillRect(0, 0, w, h); } g.restore();
  g.strokeStyle = state === "hover" ? COL.gold : COL.ink; g.lineWidth = state === "hover" ? 2 : 1.4; g.stroke(); if (state === "selected") { g.fillStyle = COL.red; g.fillRect(12, 4, w - 24, 3); } g.restore(); };
UI.switch = (g, w, h, on, state = "normal") => { g.save(); UI.rr(g, 1, 1, w - 2, h - 2, h / 2); g.fillStyle = on ? "#7a6a3a" : "#2a241e"; g.fill(); g.strokeStyle = state === "hover" ? COL.gold : COL.ink; g.lineWidth = state === "hover" ? 2 : 1.4; g.stroke();
  if (on) { UI.rr(g, 4, 4, w - 8, h - 8, (h - 8) / 2); g.fillStyle = UI.rgba(COL.gold, 0.5); g.fill(); } const cx = on ? w - h / 2 : h / 2; g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.arc(cx + 1, h / 2 + 2, h / 2 - 4, 0, TAU); g.fill();
  g.fillStyle = state === "disabled" ? "#8f8573" : COL.cream; g.beginPath(); g.arc(cx, h / 2, h / 2 - 4, 0, TAU); g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1.2; g.stroke(); g.restore(); };
UI.keycap = (g, w, h, state = "normal", f = 0) => { g.save(); const base = state === "conflict" ? "#e6c3b8" : state === "waiting" ? "#efe2bd" : COL.cream;
  if (state === "waiting") UI.glow(g, w / 2, h / 2, w * 0.7, COL.gold, [0.15, 0.35, 0.5, 0.3][f % 4]);
  UI.rr(g, 1, 3, w - 2, h - 4, 6); g.fillStyle = "#3a322a"; g.fill(); UI.rr(g, 1, 1, w - 2, h - 6, 6); g.fillStyle = base; g.fill(); g.save(); g.clip(); UI.paper(g, 0, 0, w, h, base, w + h, { edgeA: 0.12, blot: 0.03 }); g.restore();
  g.strokeStyle = state === "conflict" ? COL.red : state === "hover" || state === "waiting" ? COL.gold : COL.ink; g.lineWidth = state === "normal" ? 1.4 : 2.2; UI.rr(g, 1, 1, w - 2, h - 6, 6); g.stroke();
  if (state === "waiting") { g.fillStyle = COL.ink; for (let i = 0; i < 3; i++) { g.globalAlpha = i <= f % 4 - 1 || f % 4 === 3 ? 0.9 : 0.25; g.beginPath(); g.arc(w / 2 - 10 + i * 10, h / 2 - 2, 2.4, 0, TAU); g.fill(); } g.globalAlpha = 1; }
  if (state === "conflict") { UI.icon(g, "warn", w - 18, -4, 18, "#e8c25a", COL.line, 2); } g.restore(); };
UI.dialog = (g, w, h, style = "dark", seed = 5) => UI.panel(g, w, h, style, seed);
UI.screenSC = [["_1280", 1], ["_1920", 1.5]];
UI.adder = (P, dir) => (name, w, h, draw, o = {}) => P.push(Object.assign({ name, w, h, dir, draw: (g, i, n, k) => draw(g, i, n, k) }, o));
UI.drawPiece = (P, g, name, x, y, f = 0) => { const p = P.find((q) => q.name === name); if (!p) throw new Error("no piece " + name); g.save(); g.translate(x, y); p.draw(g, f, p.frames || 1, 1); g.restore(); };
// 4-state button set helper
UI.STATES = ["normal", "hover", "pressed", "disabled"];
UI.iconButton = (g, w, h, variant, state, icon, iconCol) => { UI.button(g, w, h, variant, state); if (icon) { g.save(); if (state === "disabled") g.globalAlpha = 0.45; const s = Math.min(28, h - 18); UI.icon(g, icon, 14, (h - 4 - s) / 2 + (state === "pressed" ? 1.5 : 0), s, iconCol || COL.cream, COL.line, 2); g.restore(); } };
// faded/old-photo filter on a region (for locked / faded variants)
UI.fadeRegion = (g, w, h, amt = 0.6) => { g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = `rgba(128,128,128,${amt})`; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "source-atop"; g.fillStyle = `rgba(170,150,115,${amt * 0.45})`; g.fillRect(0, 0, w, h); g.restore(); };
UI.waterStain = (g, w, h, seed = 1, n = 3) => { g.save(); g.globalCompositeOperation = "source-atop"; for (let i = 0; i < n; i++) { const cx = UI.h2(i, seed, 1) * w, cy = UI.h2(i, seed, 2) * h, r = (0.18 + UI.h2(i, seed, 3) * 0.25) * Math.min(w, h);
  const gr = g.createRadialGradient(cx, cy, r * 0.6, cx, cy, r); gr.addColorStop(0, "rgba(150,120,80,0.10)"); gr.addColorStop(0.85, "rgba(110,80,45,0.32)"); gr.addColorStop(1, "rgba(110,80,45,0)"); g.fillStyle = gr; g.fillRect(cx - r, cy - r, 2 * r, 2 * r); } g.restore(); };
})();
