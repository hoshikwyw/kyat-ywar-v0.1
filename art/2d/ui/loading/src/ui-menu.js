"use strict";
// Main menu (dir "main_menu") and loading screen (dir "loading") pieces. Needs ui-lib, ui-vote, ui-scenes, tiles.
(() => {
const { COL } = UI, P = (window.PIECES = []);
const add = (name, w, h, draw, o = {}) => P.push(Object.assign({ name, w, h, draw: (g, i, n, k) => draw(g, i, n, k) }, o));
const SC = [["_1280", 1], ["_1920", 1.5]], W = 1280, H = 720, STATES = ["normal", "hover", "pressed", "disabled"];
const M = { dir: "main_menu" }, LD = { dir: "loading" };
// ---------- 1 parallax layers (draw order = list order) ----------
const villageCache = {};
const villageLayer = (mode, m = 1) => villageCache[mode + m] || (villageCache[mode + m] = (() => { const c = document.createElement("canvas"); c.width = Math.round(W * m); c.height = Math.round(H * m); const x = c.getContext("2d"); x.scale(m, m); UI.village(x, W, H, mode, { ground: 0.63 }); return c; })());
const vl = (g, mode) => villageLayer(mode, Math.abs(g.getTransform().a) || 1);
UI.menuLayers = { sky: (g) => UI.sky(g, W, H, "dusk", 0.6), far_trees: (g) => UI.farTrees(g, W, H, "dusk", 0.6), village: (g) => g.drawImage(vl(g, "dusk"), 0, 0, W, H),
  river: (g) => UI.river(g, W, H, "dusk", 0.64, 0, villageLayer("dusk")), reeds: (g) => UI.reeds(g, W, H, "dusk"), fog: (g) => UI.fog(g, W, H, 3, 0.2, 0.55, 0.8) };
for (const [nm, fn] of Object.entries(UI.menuLayers)) add(`menu_layer_${nm}`, W, H, fn, { scales: SC, ...M });
add("menu_bg_preview", W, H, (g) => { for (const fn of Object.values(UI.menuLayers)) fn(g); }, { scales: SC, ...M });
add("menu_lantern_flame", 32, 48, (g, i) => { const f = [1, 0.85, 1.1, 0.95, 1.05, 0.9][i]; UI.glow(g, 16, 30, 16 * f, "#f2b45a", 0.5); g.fillStyle = "#f6c56a"; g.beginPath(); g.moveTo(16 + [0, 1, -1, 0.5, -0.5, 1][i], 30 - 16 * f); g.quadraticCurveTo(24, 30, 16, 38); g.quadraticCurveTo(8, 30, 16 + [0, 1, -1, 0.5, -0.5, 1][i], 30 - 16 * f); g.fill(); g.fillStyle = "#fff0c8"; g.beginPath(); g.ellipse(16, 33, 2.5, 4 * f, 0, 0, 7); g.fill(); }, { frames: 6, ...M });
add("menu_water_shimmer", W, 260, (g, i) => { g.save(); g.translate(0, -0.64 * H + 0); for (let j = 0; j < 90; j++) { const y = 0.64 * H + Math.pow(UI.h2(j, 1, 17), 1.4) * 0.36 * H, x = ((UI.h2(j, 2, 17) * W + i * 30 * (1 + UI.h2(j, 3, 17))) % (W + 200)) - 100, l = 15 + UI.h2(j, 4, 17) * 70; g.strokeStyle = `rgba(230,200,150,${0.1 + 0.15 * UI.h2(j + i, 5, 17)})`; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke(); } g.restore(); }, { frames: 4, scales: SC, ...M });
add("menu_fog_strip_tile", 512, 128, (g) => { for (let j = 0; j < 12; j++) { const x = UI.h2(j, 1, 21) * 512, y = 40 + UI.h2(j, 2, 21) * 50, r = 60 + UI.h2(j, 3, 21) * 80; for (const dx of [-512, 0, 512]) { const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, r); gr.addColorStop(0, "rgba(210,212,206,0.18)"); gr.addColorStop(1, "rgba(210,212,206,0)"); g.save(); g.translate(x + dx, y); g.scale(1, 0.35); g.translate(-x - dx, -y); g.fillStyle = gr; g.fillRect(x + dx - r, y - r, 2 * r, 2 * r); g.restore(); } } }, M);
// ---------- 2 logo (PLACEHOLDER font: Microsoft "Myanmar Text"; replace with an OFL font or hand lettering) ----------
UI.drawLogo = (g, w, h, small = false) => {
  const c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2; const x = c.getContext("2d"); x.scale(2, 2);
  x.textAlign = "center"; x.textBaseline = "alphabetic";
  const TXT = small ? "ကျ" : "ကျတ်ရွာ"; let big = small ? h * 0.62 : h * 0.5; x.font = `bold ${big}px 'Myanmar Text'`;
  let gy = small ? h * 0.72 : h * 0.6;
  if (small) { let m = x.measureText(TXT); const fit = Math.min((w * 0.74) / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight), (h * 0.74) / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)); big *= fit; x.font = `bold ${big}px 'Myanmar Text'`; m = x.measureText(TXT); gy = h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2; }
  x.lineJoin = "round"; x.strokeStyle = "#2a1d14"; x.lineWidth = big * 0.08; x.strokeText(TXT, w / 2, gy);
  const gr = x.createLinearGradient(0, gy - big, 0, gy); gr.addColorStop(0, "#f0e2bd"); gr.addColorStop(0.55, "#d8b86a"); gr.addColorStop(1, "#a9853f"); x.fillStyle = gr; x.fillText(TXT, w / 2, gy);
  if (!small) { x.font = `${h * 0.13}px Georgia, 'Times New Roman', serif`; x.fillStyle = "#e3d6b4"; x.strokeStyle = "#2a1d14"; x.lineWidth = 3; const t = "K Y A T   Y W A R"; x.strokeText(t, w / 2, h * 0.86); x.fillText(t, w / 2, h * 0.86); x.strokeStyle = UI.rgba(COL.gold, 0.6); x.lineWidth = 1.2; x.beginPath(); x.moveTo(w * 0.18, h * 0.72); x.lineTo(w * 0.82, h * 0.72); x.stroke(); }
  // wear: water stains and speckle erasing
  x.globalCompositeOperation = "destination-out"; for (let i = 0; i < (small ? 40 : 900); i++) { x.fillStyle = `rgba(0,0,0,${0.25 + 0.6 * UI.h2(i, 1, 31)})`; x.fillRect(UI.h2(i, 2, 31) * w, UI.h2(i, 3, 31) * h, 1 + UI.h2(i, 4, 31) * 2, 1 + UI.h2(i, 5, 31) * 1.5); }
  for (let i = 0; i < (small ? 0 : 3); i++) { const cx = w * (0.2 + 0.3 * i), cy = h * (0.3 + 0.2 * (i % 2)), r = h * 0.25; const gg = x.createRadialGradient(cx, cy, r * 0.7, cx, cy, r); gg.addColorStop(0, "rgba(0,0,0,0)"); gg.addColorStop(0.9, "rgba(0,0,0,0.35)"); gg.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = gg; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  x.globalCompositeOperation = "source-atop"; x.fillStyle = "rgba(120,90,50,0.12)"; x.fillRect(0, 0, w, h);
  g.drawImage(c, 0, 0, w, h);
};
add("logo_kyat_ywar", 960, 360, (g) => UI.drawLogo(g, 960, 360), { scales: [["", 1], ["@2x", 2]], ...M });
for (const s of [256, 64, 32, 16]) add(`icon_${s}`, s, s, (g) => { UI.rr(g, 0, 0, s, s, s * 0.18); g.fillStyle = COL.dark; g.fill(); g.save(); g.clip(); UI.paper(g, 0, 0, s, s, "#241f1a", 2, { edgeA: 0.4 }); g.restore(); if (s >= 64) UI.drawLogo(g, s, s, true); else { g.font = `bold ${s * 0.8}px 'Myanmar Text'`; g.textAlign = "center"; g.fillStyle = "#d8b86a"; g.fillText("ကျ", s / 2, s * 0.82); } }, { scales: [["", 1]], ...M });
// ---------- 3 menu buttons (album tab labels) + hover marker ----------
for (const s of STATES) add(`menu_btn_${s}`, 320, 56, (g) => { UI.button(g, 320, 56, "main", s); g.fillStyle = s === "hover" ? COL.gold : UI.rgba(COL.ink, 0.6); g.beginPath(); g.moveTo(0, 8); g.lineTo(12, 8); g.lineTo(12, 46); g.lineTo(0, 46); g.lineTo(6, 27); g.closePath(); g.fill(); }, M);
add("menu_hover_marker", 32, 40, (g) => { UI.glow(g, 16, 22, 16, "#f2b45a", 0.4); UI.icon(g, "lantern", 2, 4, 28, "#5a4632", COL.line, 2); }, M);
// ---------- 4 panels + controls ----------
add("panel_settings", 640, 480, (g) => UI.panel(g, 640, 480, "album", 31), M);
add("panel_host_join", 480, 320, (g) => UI.panel(g, 480, 320, "album", 32), M);
add("panel_confirm", 400, 220, (g) => UI.panel(g, 400, 220, "dark", 33), M);
add("text_field", 320, 44, (g) => { UI.rr(g, 1, 1, 318, 41, 4); g.fillStyle = "#f6f0e2"; g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1.4; g.stroke(); g.fillStyle = "rgba(90,70,50,0.08)"; g.fillRect(3, 3, 314, 6); }, M);
add("text_field_focus", 320, 44, (g) => { UI.rr(g, 1, 1, 318, 41, 4); g.fillStyle = "#f6f0e2"; g.fill(); g.strokeStyle = COL.gold; g.lineWidth = 2.4; g.stroke(); }, M);
add("slider_track", 240, 16, (g) => { UI.rr(g, 2, 5, 236, 6, 3); g.fillStyle = "#3a322a"; g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1; g.stroke(); }, M);
add("slider_fill", 240, 16, (g) => { UI.rr(g, 2, 5, 236, 6, 3); g.fillStyle = COL.gold; g.fill(); }, M);
for (const s of ["normal", "hover", "pressed"]) add(`slider_knob_${s}`, 24, 24, (g) => { if (s === "hover") UI.glow(g, 12, 12, 12, COL.gold, 0.5); g.fillStyle = s === "pressed" ? "#d8c48f" : COL.cream; g.beginPath(); g.arc(12, 12, 8, 0, 7); g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1.6; g.stroke(); g.fillStyle = COL.red; g.beginPath(); g.arc(12, 12, 2.5, 0, 7); g.fill(); }, M);
add("checkbox_off", 28, 28, (g) => { UI.rr(g, 3, 3, 22, 22, 3); g.fillStyle = "#f6f0e2"; g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1.6; g.stroke(); }, M);
add("checkbox_on", 28, 28, (g) => { UI.rr(g, 3, 3, 22, 22, 3); g.fillStyle = "#f6f0e2"; g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1.6; g.stroke(); UI.icon(g, "check", 2, 0, 26, null, COL.red, 3.6); }, M);
add("dropdown_arrow", 20, 20, (g) => { g.fillStyle = COL.ink; g.beginPath(); g.moveTo(4, 7); g.lineTo(16, 7); g.lineTo(10, 14); g.closePath(); g.fill(); }, M);
add("dropdown_box", 240, 40, (g) => { UI.button(g, 240, 40, "small", "normal"); }, M);
// ---------- 5 icons ----------
for (const [nm, ic, c] of [["play", "play", COL.red], ["host", "lantern", "#5a4632"], ["join", "join", COL.cream], ["characters", "users", "#cfc3aa"], ["album", "book", "#cfc3aa"], ["settings", "gear", "#b9b9b4"], ["quit", "door_exit", "#8b6a48"], ["language", "language", "#cfc3aa"], ["audio", "speaker", "#cfc3aa"], ["video", "video", "#5d6d72"], ["controls", "controls", "#cfc3aa"], ["back", "back", COL.cream]]) add(`icon_${nm}`, 32, 32, (g) => UI.icon(g, ic, 0, 0, 32, c, COL.line, 2), M);
// menu mockup
const dr = (g, name, x, y) => { const p = P.find((q) => q.name === name); g.save(); g.translate(x, y); p.draw(g, 0, p.frames || 1, 1); g.restore(); };
add("main_menu_mockup", W, H, (g) => { for (const fn of Object.values(UI.menuLayers)) fn(g); g.fillStyle = "rgba(20,16,12,0.35)"; g.fillRect(0, 0, 420, H);
  g.save(); g.translate(40, 40); g.scale(0.4, 0.4); UI.drawLogo(g, 960, 360); g.restore();
  for (let i = 0; i < 5; i++) { dr(g, i === 1 ? "menu_btn_hover" : "menu_btn_normal", 50, 240 + i * 70); dr(g, ["icon_play", "icon_host", "icon_join", "icon_settings", "icon_quit"][i], 76, 252 + i * 70); UI.bars(g, 124, 262 + i * 70, 150, 1, UI.rgba(COL.ink, 0.5)); }
  dr(g, "menu_hover_marker", 14, 304); dr(g, "menu_lantern_flame", 1028, 400 - 22); }, { scales: [["", 1]], ...M });
// ---------- LOADING ----------
const scene = (id) => (g, w, h) => {
  const s = w / 1280; g.save(); g.scale(s, s);
  if (id === "van_road") { UI.sky(g, 1280, 720, "dusk", 0.58); UI.farTrees(g, 1280, 720, "dusk", 0.58); g.fillStyle = "#3b3226"; g.beginPath(); g.moveTo(0, 470); g.lineTo(1280, 430); g.lineTo(1280, 720); g.lineTo(0, 720); g.fill(); g.fillStyle = "#6e5c46"; g.beginPath(); g.moveTo(300, 720); g.lineTo(620, 450); g.lineTo(700, 450); g.lineTo(1100, 720); g.fill(); UI.van(g, 560, 360, 0.9); g.fillStyle = "rgba(42,36,64,0.35)"; g.fillRect(0, 0, 1280, 720); UI.glow(g, 568, 460, 70, "#f2e2a0", 0.35); UI.fog(g, 1280, 720, 4, 0.18, 0.55, 0.75); }
  if (id === "tea_shop_night") UI.villageScene(g, 1280, 720, { night: 0.88, waterRow: 99, pathCol: 2, props: [["teashop_body", 380, 140], ["lantern_post", 920, 200], ["lantern_lamp", 964, 230]], top: [], lights: [[620, 300, 260, 0.75], [988, 262, 120, 0.9]] });
  if (id === "well_night") UI.villageScene(g, 1280, 720, { night: 0.9, waterRow: 99, pathCol: 14, props: [["well", 560, 240, 1.4], ["tree_small_trunk_2", 300, 120], ["rock_large", 800, 430], ["fog_patch_large", 420, 380]], top: [["tree_small_canopy_2", 244, 0]], lights: [[700, 400, 200, 0.7]] });
  if (id === "old_festival_photo") { UI.sky(g, 1280, 720, "dusk", 0.7); UI.village(g, 1280, 720, "dusk", { ground: 0.75, scale: 0.62, lit: true }); g.fillStyle = "#3a3226"; g.fillRect(0, 540, 1280, 180); for (let i = 0; i < 14; i++) { const x = 80 + i * 86 + UI.h2(i, 1, 5) * 30, hh = 70 + UI.h2(i, 2, 5) * 30; g.fillStyle = "rgba(40,30,24,0.7)"; g.beginPath(); g.ellipse(x, 560 - hh, 9, 11, 0, 0, 7); g.fill(); g.fillRect(x - 12, 568 - hh, 24, hh); } }
  if (id === "river_dusk") { for (const fn of Object.values(UI.menuLayers)) fn(g); }
  g.restore();
};
UI.loadingScene = scene;
const LOADS = ["van_road", "tea_shop_night", "well_night", "old_festival_photo", "river_dusk"];
for (const id of LOADS) add(`loading_bg_${id}`, W, H, (g) => { g.fillStyle = COL.dark; g.fillRect(0, 0, W, H); UI.photoPrint(g, 150, 40, 980, 560, id === "old_festival_photo" ? -0.012 : 0.008, (gg, iw, ih) => { scene(id)(gg, iw, ih); if (id === "old_festival_photo") { gg.save(); gg.globalCompositeOperation = "saturation"; gg.fillStyle = "#808080"; gg.globalAlpha = 0.8; gg.fillRect(0, 0, iw, ih); gg.restore(); } gg.fillStyle = "rgba(20,16,12,0.25)"; gg.fillRect(0, 0, iw, ih); }, id === "old_festival_photo" ? 1 : 0.45); UI.vignette(g, W, H, "#000000", 0.6, 0.4); }, { scales: SC, ...LD });
add("loading_reel", 64, 64, (g, i) => { g.save(); g.translate(32, 32); g.rotate((i / 8) * (Math.PI * 2) / 5); g.fillStyle = "#b9b9b4"; g.strokeStyle = COL.line; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, 27, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#2a241e"; for (let j = 0; j < 5; j++) { const a = (j / 5) * Math.PI * 2; g.beginPath(); g.arc(Math.cos(a) * 15, Math.sin(a) * 15, 7, 0, 7); g.fill(); } g.fillStyle = "#6d6a62"; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); g.stroke(); g.restore(); }, { frames: 8, ...LD });
add("loading_bar_track", 480, 32, (g) => { g.fillStyle = "#1b1714"; UI.rr(g, 1, 1, 478, 30, 3); g.fill(); g.strokeStyle = UI.rgba(COL.gold, 0.5); g.lineWidth = 1.2; g.stroke(); g.fillStyle = UI.rgba(COL.cream, 0.25); for (let x = 8; x < 474; x += 14) { g.fillRect(x, 4, 7, 4); g.fillRect(x, 24, 7, 4); } }, LD);
add("loading_bar_fill", 480, 32, (g) => { g.fillStyle = "#8a7340"; g.fillRect(3, 10, 474, 12); g.fillStyle = "rgba(255,240,200,0.2)"; for (let x = 6; x < 474; x += 40) g.fillRect(x, 11, 34, 10); }, LD);
add("tips_panel", 720, 72, (g) => UI.panel(g, 720, 72, "dark", 41), LD);
add("loading_mockup", W, H, (g) => { const p = P.find((q) => q.name === "loading_bg_tea_shop_night"); p.draw(g, 0, 1, 1); dr(g, "tips_panel", 280, 620); UI.bars(g, 320, 646, 640, 2, UI.rgba(COL.cream, 0.35), 8, 14); dr(g, "loading_bar_track", 400, 572); g.save(); g.beginPath(); g.rect(400, 572, 300, 32); g.clip(); dr(g, "loading_bar_fill", 400, 572); g.restore(); dr(g, "loading_reel", 1190, 640); }, { scales: [["", 1]], ...LD });
})();
