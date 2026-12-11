"use strict";
// Lobby UI (no text, no role hints). Needs ui-lib, ui-vote, tiles, ui-hud, ui-scenes, ui-extra, kyat-common + chars + portraits.
(() => {
const { COL } = UI, P = (window.PIECES = []), add = UI.adder(P, ""), W = 1280, H = 720, SC = UI.screenSC, TAU = Math.PI * 2;
const dr = (g, n, x, y, f) => UI.drawPiece(P, g, n, x, y, f);
// ---- 1 van-arrival background (layers, back to front) ----
const roadLayer = (g) => { const y0 = H * 0.6; let gr = g.createLinearGradient(0, y0, 0, H); gr.addColorStop(0, "#3d4030"); gr.addColorStop(1, "#23251c"); g.fillStyle = gr; g.fillRect(0, y0, W, H - y0);
  g.beginPath(); g.moveTo(W * 0.46, y0); g.lineTo(W * 0.56, y0); g.quadraticCurveTo(W * 0.62, H * 0.8, W * 0.98, H); g.lineTo(W * 0.18, H); g.quadraticCurveTo(W * 0.42, H * 0.8, W * 0.46, y0); g.closePath();
  gr = g.createLinearGradient(0, y0, 0, H); gr.addColorStop(0, "#6e5d48"); gr.addColorStop(1, "#4a3d2f"); g.fillStyle = gr; g.fill();
  for (let i = 0; i < 240; i++) { const t = UI.h2(i, 1, 4), y = y0 + Math.pow(t, 1.3) * (H - y0), x = W * 0.2 + UI.h2(i, 2, 4) * W * 0.75; g.fillStyle = UI.rgba(UI.h2(i, 3, 4) < 0.5 ? "#2a2018" : "#8b7a60", 0.35); g.fillRect(x, y, 2 + t * 4, 1 + t * 2); }
  g.strokeStyle = "rgba(40,30,22,0.35)"; g.lineWidth = 6; for (const dx of [-60, 60]) { g.beginPath(); g.moveTo(W * 0.51 + dx * 0.1, y0); g.quadraticCurveTo(W * 0.52 + dx * 0.6, H * 0.8, W * 0.58 + dx * 2.4, H); g.stroke(); }
  for (let i = 0; i < 160; i++) { const x = UI.h2(i, 5, 4) * W, t = UI.h2(i, 6, 4), y = y0 + t * (H - y0); if (x > W * 0.2 && x < W * 0.9 && y > y0 + (H - y0) * 0.1) continue; g.strokeStyle = UI.rgba("#55703a", 0.6); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (UI.h2(i, 7, 4) - 0.5) * 6, y - 6 - t * 12); g.stroke(); }
  const sign = window.TILES.props.find((p) => p.name === "village_sign_broken"); g.save(); g.translate(W * 0.33, y0 - 30); g.scale(0.55, 0.55); sign.draw(g, 0, 1, 1); g.restore(); };
const vanLayer = (g) => { UI.glow(g, 560, 545, 200, "#f2d38a", 0.18); UI.van(g, 520, 470, 0.85); g.save(); g.globalCompositeOperation = "lighter"; for (const [x, y] of [[530, 562]]) { UI.glow(g, x, y, 90, "#f2e0a0", 0.45); } g.restore(); };
const vcache = {};
const villageFar = (g) => { const m = Math.abs(g.getTransform().a) || 1; const c = vcache[m] || (vcache[m] = (() => { const c = document.createElement("canvas"); c.width = W * m; c.height = H * m; const x = c.getContext("2d"); x.scale(m, m); UI.village(x, W, H, "dusk", { ground: 0.6, scale: 0.38, festival: true, lit: true }); return c; })()); g.drawImage(c, 0, 0, W, H); };
UI.lobbyLayers = { sky: (g) => UI.sky(g, W, H, "dusk", 0.58), far_trees: (g) => UI.farTrees(g, W, H, "dusk", 0.56), village: villageFar, road: roadLayer, van: vanLayer, fog: (g) => UI.fog(g, W, H, 7, 0.18, 0.56, 0.75) };
for (const [nm, fn] of Object.entries(UI.lobbyLayers)) add(`lobby_layer_${nm}`, W, H, fn, { scales: SC });
add("lobby_bg_preview", W, H, (g) => { for (const fn of Object.values(UI.lobbyLayers)) fn(g); UI.vignette(g, W, H, "#0c0a08", 0.5, 0.45); }, { scales: SC });
// ---- 2 character cards (photo prints): frame only + per-character composites ----
const CW = 144, CH = 184, CST = { available: "normal", hover: "hover", selected_you: "you", taken: "disabled", locked: "disabled" };
const cardDeco = (g, s) => { if (s === "selected_you") { g.strokeStyle = COL.gold; g.lineWidth = 3; g.strokeRect(1.5, 1.5, CW - 6, CH - 6); }
  if (s === "taken") { UI.badge(g, CW - 26, CH - 34, 14); UI.icon(g, "pin", CW - 37, CH - 46, 22, COL.cream, COL.line, 2); }
  if (s === "locked") { UI.badge(g, CW / 2 - 3, CH / 2 - 8, 22); UI.icon(g, "lock", CW / 2 - 17, CH / 2 - 22, 28, "#8f8573", COL.line, 2); } };
for (const s of Object.keys(CST)) add(`char_card_frame_${s}`, CW, CH, (g) => { UI.photoFrame(g, CW, CH, CST[s], null, 7); cardDeco(g, s); });
for (const id of UI.IDS) for (const s of Object.keys(CST)) add(`char_card_${id}_${s}`, CW, CH, (g) => {
  UI.photoFrame(g, CW, CH, "normal", (gg, ix, iy, iw, ih) => UI.portraitIn(gg, id, ix, iy, iw, ih, { zoom: 1.2, oy: 0.1, filter: s === "locked" || s === "taken" ? "grayscale(0.7) brightness(0.7)" : "none" }), 7);
  if (CST[s] !== "normal") { g.save(); UI.photoFrame(g, CW, CH, CST[s], (gg) => {}, 7); g.restore(); UI.photoFrame(g, CW, CH, "normal", (gg, ix, iy, iw, ih) => UI.portraitIn(gg, id, ix, iy, iw, ih, { zoom: 1.2, oy: 0.1, filter: s === "locked" || s === "taken" ? "grayscale(0.7) brightness(0.7)" : "none" }), 7);
    if (s === "hover") { g.strokeStyle = COL.gold; g.lineWidth = 2; g.strokeRect(1, 1, CW - 4, CH - 4); } if (s === "selected_you") { g.fillStyle = COL.gold; g.beginPath(); g.moveTo(CW - 4, 2); g.lineTo(CW - 4, 34); g.lineTo(CW - 36, 2); g.closePath(); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); UI.icon(g, "star", CW - 24, 4, 16, COL.dark); }
    if (s === "taken" || s === "locked") { g.fillStyle = "rgba(26,23,20,0.45)"; g.fillRect(2, 2, CW - 6, CH - 6); } }
  cardDeco(g, s); });
// ---- 3 selected-character display ----
add("lobby_platform", 360, 110, (g) => { UI.glow(g, 180, 50, 180, "#f2b45a", 0.22); g.save(); g.translate(180, 58); g.scale(1, 0.3); g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.arc(4, 18, 150, 0, TAU); g.fill();
  g.fillStyle = "#8b6a48"; g.beginPath(); g.arc(0, 0, 150, 0, TAU); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 6; g.stroke(); g.clip(); for (let r = 20; r < 150; r += 14) { g.strokeStyle = "rgba(60,40,24,0.35)"; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); } for (let a = 0; a < 24; a++) { g.strokeStyle = "rgba(220,190,140,0.18)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a / 24 * TAU) * 150, Math.sin(a / 24 * TAU) * 150); g.stroke(); }
  g.restore(); g.save(); g.translate(180, 58); g.scale(1, 0.3); g.strokeStyle = UI.rgba(COL.gold, 0.6); g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 138, 0, TAU); g.stroke(); g.restore(); });
add("lobby_spotlight", 360, 480, (g) => { const gr = g.createRadialGradient(180, 420, 10, 180, 300, 300); gr.addColorStop(0, "rgba(242,196,120,0.30)"); gr.addColorStop(1, "rgba(242,196,120,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(120, 0); g.lineTo(240, 0); g.lineTo(350, 470); g.lineTo(10, 470); g.closePath(); g.fill(); });
add("lobby_info_panel", 440, 176, (g) => UI.panel(g, 440, 176, "album", 61));
add("ability_slot", 72, 72, (g) => { g.fillStyle = UI.rgba(COL.dark, 0.25); g.beginPath(); g.arc(36, 36, 31, 0, TAU); g.fill(); g.strokeStyle = COL.ink; g.setLineDash([5, 4]); g.lineWidth = 2; g.beginPath(); g.arc(36, 36, 31, 0, TAU); g.stroke(); g.setLineDash([]); });
add("passive_slot", 48, 48, (g) => { g.fillStyle = UI.rgba(COL.dark, 0.2); g.beginPath(); g.arc(24, 24, 20, 0, TAU); g.fill(); g.strokeStyle = COL.ink; g.setLineDash([4, 3]); g.lineWidth = 1.6; g.beginPath(); g.arc(24, 24, 20, 0, TAU); g.stroke(); g.setLineDash([]); });
// ---- 4 player list ----
add("player_list_panel", 380, 380, (g) => UI.panel(g, 380, 380, "dark", 62));
for (const s of ["normal", "hover", "you"]) add(`player_row_${s}`, 356, 48, (g) => { UI.rr(g, 1, 1, 354, 45, 5); g.fillStyle = s === "you" ? "rgba(201,162,75,0.18)" : s === "hover" ? "rgba(237,227,207,0.12)" : "rgba(237,227,207,0.05)"; g.fill(); g.strokeStyle = s === "you" ? COL.gold : UI.rgba(COL.cream, s === "hover" ? 0.45 : 0.18); g.lineWidth = s === "normal" ? 1 : 1.6; g.stroke(); });
add("player_row_empty", 356, 48, (g) => { UI.rr(g, 1.5, 1.5, 353, 44, 5); g.setLineDash([6, 5]); g.strokeStyle = UI.rgba(COL.cream, 0.25); g.lineWidth = 1.2; g.stroke(); g.setLineDash([]); });
UI.PLAYER_COLS.forEach((c, j) => add(`player_color_${j + 1}`, 16, 16, (g) => { g.fillStyle = c; g.beginPath(); g.arc(8, 8, 6, 0, TAU); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.4; g.stroke(); }));
add("icon_host_lantern", 24, 24, (g) => UI.icon(g, "lantern", 0, 0, 24, "#C9A24B", COL.line, 2));
add("icon_ready", 24, 24, (g) => { g.fillStyle = "#6f7f5e"; g.beginPath(); g.arc(12, 12, 10, 0, TAU); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.4; g.stroke(); UI.icon(g, "check", 3, 3, 18, null, COL.cream, 3.4); });
add("icon_not_ready", 24, 24, (g) => { g.strokeStyle = UI.rgba(COL.cream, 0.6); g.lineWidth = 1.8; g.beginPath(); g.arc(12, 12, 9, 0, TAU); g.stroke(); });
add("icon_picking", 24, 24, (g, i) => { for (let j = 0; j < 3; j++) { g.fillStyle = UI.rgba(COL.cream, j === i ? 0.95 : 0.3); g.beginPath(); g.arc(5 + j * 7, 12, 2.6, 0, TAU); g.fill(); } }, { frames: 3 });
for (const s of ["normal", "hover"]) add(`btn_kick_${s}`, 28, 28, (g) => { UI.badge(g, 14, 14, 12, s); UI.icon(g, "cross", 6, 6, 16, null, s === "hover" ? "#e07a6a" : UI.rgba(COL.cream, 0.8), 3); });
// ---- 5 buttons ----
for (const s of UI.STATES) {
  add(`btn_ready_${s}`, 240, 56, (g) => UI.iconButton(g, 240, 56, "main", s, "check", "#6f7f5e"));
  add(`btn_start_${s}`, 240, 56, (g) => UI.iconButton(g, 240, 56, "gold", s, "play", COL.red));
  add(`btn_leave_${s}`, 160, 48, (g) => UI.iconButton(g, 160, 48, "danger", s, "door_exit", "#c9a99a"));
  add(`btn_copy_code_${s}`, 44, 44, (g) => { UI.button(g, 44, 44, "small", s); g.save(); if (s === "disabled") g.globalAlpha = 0.45; UI.icon(g, "page", 13, 9, 20, "#d9cdb3", COL.line, 1.8); UI.icon(g, "page", 9, 5, 20, COL.cream, COL.line, 1.8); g.restore(); });
}
for (const s of ["normal", "hover"]) add(`btn_ready_on_${s}`, 240, 56, (g) => { UI.button(g, 240, 56, "gold", s); UI.icon(g, "check", 14, 12, 28, null, "#4f5f3e", 4); });
add("room_code_field", 220, 44, (g) => { UI.rr(g, 1, 1, 218, 41, 5); g.fillStyle = "#151210"; g.fill(); g.strokeStyle = UI.rgba(COL.gold, 0.7); g.lineWidth = 1.6; g.stroke(); UI.rr(g, 5, 5, 210, 33, 3); g.strokeStyle = UI.rgba(COL.gold, 0.2); g.lineWidth = 1; g.stroke(); });
// ---- 6 countdown ----
add("countdown_ring_track", 160, 160, (g) => { g.fillStyle = UI.rgba(COL.dark, 0.6); g.beginPath(); g.arc(80, 80, 70, 0, TAU); g.fill(); UI.ring(g, 80, 80, 62, 10, 0, COL.gold, UI.rgba(COL.cream, 0.18)); });
add("countdown_ring_fill", 160, 160, (g) => UI.ring(g, 80, 80, 62, 10, 1, COL.gold, "rgba(0,0,0,0)"));
add("countdown_pip_empty", 20, 20, (g) => { g.strokeStyle = UI.rgba(COL.cream, 0.8); g.lineWidth = 1.6; g.beginPath(); g.arc(10, 10, 7, 0, TAU); g.stroke(); });
add("countdown_pip_used", 20, 20, (g) => { g.fillStyle = COL.gold; g.beginPath(); g.arc(10, 10, 7.5, 0, TAU); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); });
// ---- 7 transition: a photo print snaps up to fill the screen (10 frames, 640x360 per frame; scale up to the screen) ----
add("lobby_transition_photo", 640, 360, (g, i) => { const t = i / 9, e = 1 - Math.pow(1 - t, 3), sc = 0.08 + e * 1.22, rot = (1 - e) * -0.35, w = 640 * sc, h = 360 * sc;
  g.fillStyle = `rgba(12,10,8,${0.15 + 0.85 * e})`; g.fillRect(0, 0, 640, 360); g.save(); g.translate(320, 180 + (1 - e) * 90); g.rotate(rot);
  g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(-w / 2 + 6, -h / 2 + 8, w, h); g.fillStyle = "#f1ebde"; g.fillRect(-w / 2, -h / 2, w, h); const b = Math.max(4, w * 0.05); g.fillStyle = "#1A1714"; g.fillRect(-w / 2 + b, -h / 2 + b, w - 2 * b, h - 2.6 * b);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, w * 0.5); gr.addColorStop(0, `rgba(242,196,120,${0.25 * (1 - t)})`); gr.addColorStop(1, "rgba(242,196,120,0)"); g.fillStyle = gr; g.fillRect(-w / 2, -h / 2, w, h); g.restore(); }, { frames: 10 });
// ---- mockup ----
add("lobby_mockup", W, H, (g) => {
  for (const fn of Object.values(UI.lobbyLayers)) fn(g); UI.vignette(g, W, H, "#0c0a08", 0.5, 0.45); g.fillStyle = "rgba(20,16,12,0.45)"; g.fillRect(0, 0, W, H);
  UI.IDS.forEach((id, j) => dr(g, `char_card_${id}_${j === 0 ? "selected_you" : j === 2 ? "taken" : j === 4 ? "hover" : "available"}`, 28 + (j % 2) * 156, 70 + Math.floor(j / 2) * 196));
  dr(g, "lobby_spotlight", 440, 40); dr(g, "lobby_platform", 440, 430); UI.charAt(g, "htet", 620, 482, 2.1);
  dr(g, "lobby_info_panel", 400, 532); for (let j = 0; j < 3; j++) { UI.drawPiece(P, g, "ability_slot", 420 + j * 84, 546); } dr(g, "passive_slot", 676, 558); UI.bars(g, 424, 636, 380, 3, UI.rgba(COL.ink, 0.4));
  dr(g, "room_code_field", 900, 20); dr(g, "btn_copy_code_normal", 1126, 20);
  dr(g, "player_list_panel", 880, 80); for (let j = 0; j < 6; j++) { const y = 96 + j * 56; dr(g, j < 4 ? (j === 1 ? "player_row_you" : "player_row_normal") : "player_row_empty", 892, y); if (j < 4) { dr(g, `player_color_${j + 1}`, 906, y + 16); UI.bars(g, 960, y + 20, 140, 1, UI.rgba(COL.cream, 0.4)); dr(g, j === 3 ? "icon_picking" : j === 2 ? "icon_not_ready" : "icon_ready", 1200, y + 12, 1); if (j === 0) dr(g, "icon_host_lantern", 930, y + 12); if (j > 0) dr(g, "btn_kick_normal", 1166, y + 10); } }
  dr(g, "btn_ready_normal", 900, 470); dr(g, "btn_start_disabled", 900, 540); dr(g, "btn_leave_normal", 900, 640); UI.bars(g, 960, 492, 120, 1, UI.rgba(COL.ink, 0.5)); UI.bars(g, 960, 562, 120, 1, UI.rgba(COL.ink, 0.5)); UI.bars(g, 952, 660, 80, 1, UI.rgba(COL.ink, 0.5));
}, { scales: [["", 1]] });
})();
