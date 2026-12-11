"use strict";
// Results screen UI (no text). Needs ui-lib, ui-vote, tiles, ui-scenes, ui-extra, kyat-common + chars + portraits.
(() => {
const { COL } = UI, P = (window.PIECES = []), add = UI.adder(P, ""), W = 1280, H = 720, SC = UI.screenSC, TAU = Math.PI * 2;
const dr = (g, n, x, y, f) => UI.drawPiece(P, g, n, x, y, f);
const vcache = {};
const vill = (g, mode, o) => { const m = Math.abs(g.getTransform().a) || 1, key = mode + m; const c = vcache[key] || (vcache[key] = (() => { const c = document.createElement("canvas"); c.width = W * m; c.height = H * m; const x = c.getContext("2d"); x.scale(m, m); UI.village(x, W, H, mode, o); return c; })()); g.drawImage(c, 0, 0, W, H); return c; };
// 1a travelers win: dawn by the river
UI.dawnLayers = { sky: (g) => UI.sky(g, W, H, "dawn", 0.62), far_trees: (g) => UI.farTrees(g, W, H, "dawn", 0.6), village: (g) => vill(g, "dawn", { ground: 0.63, festival: true, lamp: false }),
  river: (g) => { const c = vcache["dawn1"] || (vcache["dawn1"] = (() => { const t = document.createElement("canvas"); t.width = W; t.height = H; UI.village(t.getContext("2d"), W, H, "dawn", { ground: 0.63, festival: true, lamp: false }); return t; })()); UI.river(g, W, H, "dawn", 0.64, 0, c); }, fog: (g) => UI.fog(g, W, H, 5, 0.16, 0.58, 0.8) };
for (const [nm, fn] of Object.entries(UI.dawnLayers)) add(`results_dawn_layer_${nm}`, W, H, fn, { scales: SC });
add("results_dawn_preview", W, H, (g) => { for (const fn of Object.values(UI.dawnLayers)) fn(g); }, { scales: SC });
// 1b ghost wins: the village flooded at night (water over the stilts), rain
const rain = (g, seed = 3) => { g.strokeStyle = "rgba(190,200,200,0.16)"; g.lineWidth = 1.2; for (let i = 0; i < 420; i++) { const x = UI.h2(i, seed, 1) * W * 1.1, y = UI.h2(i, seed, 2) * H, l = 12 + UI.h2(i, seed, 3) * 22; g.beginPath(); g.moveTo(x, y); g.lineTo(x - l * 0.25, y + l); g.stroke(); } };
UI.floodLayers = { sky: (g) => UI.sky(g, W, H, "flood", 0.6), far_trees: (g) => UI.farTrees(g, W, H, "flood", 0.58), village: (g) => vill(g, "flood", { ground: 0.66, festival: true, lamp: false }),
  water: (g) => { UI.river(g, W, H, "flood", 0.56, 0, null); g.fillStyle = "rgba(20,30,30,0.35)"; g.fillRect(0, H * 0.56, W, H * 0.44); g.strokeStyle = "rgba(200,210,200,0.25)"; g.lineWidth = 1.4; for (let i = 0; i < 30; i++) { const x = UI.h2(i, 4, 4) * W, y = H * 0.56 + UI.h2(i, 5, 4) * 6; g.beginPath(); g.ellipse(x, y, 30 + UI.h2(i, 6, 4) * 60, 2, 0, 0, TAU); g.stroke(); } },
  fog: (g) => UI.fog(g, W, H, 8, 0.24, 0.45, 0.75), rain: (g) => rain(g) };
for (const [nm, fn] of Object.entries(UI.floodLayers)) add(`results_flood_layer_${nm}`, W, H, fn, { scales: SC });
add("results_flood_preview", W, H, (g) => { for (const fn of Object.values(UI.floodLayers)) fn(g); UI.vignette(g, W, H, "#050808", 0.6, 0.4); }, { scales: SC });
// 2 cards + role tags
const CW = 168, CH = 232;
for (const s of ["normal", "hover"]) add(`result_card_frame_${s}`, CW, CH, (g) => UI.photoFrame(g, CW, CH, s, null, 8));
add("role_tag_traveler", 56, 56, (g) => { UI.badge(g, 28, 28, 25); UI.icon(g, "lantern", 12, 11, 32, COL.gold, COL.line, 2); });
add("role_tag_ghost", 56, 56, (g) => { UI.badge(g, 28, 28, 25); UI.glow(g, 28, 28, 22, COL.red, 0.35); UI.icon(g, "ghostFigure", 12, 11, 32, "#d8cdb4", COL.line, 2); });
// ghost reveal: ink/water wash rises over the portrait and a dark faceless blot appears (10 frames). Overlay goes over the portrait window.
const revealOverlay = (g, i, w, h) => { const t = i / 9; g.save(); const lvl = h * (1.05 - t * 1.15);
  g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 6) g.lineTo(x, lvl + Math.sin(x * 0.09 + i) * 5 + Math.sin(x * 0.031 + i * 2) * 7); g.lineTo(w, h); g.closePath(); const gr = g.createLinearGradient(0, lvl - 10, 0, h); gr.addColorStop(0, "rgba(36,30,23,0.55)"); gr.addColorStop(1, "rgba(20,16,12,0.92)"); g.fillStyle = gr; g.fill();
  if (t > 0.35) { const a = Math.min(1, (t - 0.35) / 0.5); g.globalAlpha = a; g.fillStyle = "#241E17"; g.beginPath(); g.ellipse(w * 0.5, h * 0.36, w * 0.2, h * 0.17, 0, 0, TAU); g.fill(); g.filter = "blur(3px)"; g.beginPath(); g.ellipse(w * 0.5, h * 0.4, w * 0.24, h * 0.22, 0, 0, TAU); g.fill(); g.filter = "none";
    g.strokeStyle = "rgba(36,30,23,0.8)"; g.lineWidth = 3; for (let j = 0; j < 9; j++) { const x = w * (0.3 + j * 0.05); g.beginPath(); g.moveTo(x, h * 0.2); g.bezierCurveTo(x - 4, h * 0.5, x + 6, h * 0.7, x - 2, h * (0.75 + 0.2 * a)); g.stroke(); } }
  g.restore(); };
add("ghost_reveal_overlay", 146, 205, (g, i) => revealOverlay(g, i, 146, 205), { frames: 10 });
add("ghost_reveal_example", CW, CH, (g, i) => { UI.photoFrame(g, CW, CH, "normal", (gg, ix, iy, iw, ih) => { UI.portraitIn(gg, "zaw", ix, iy, iw, ih, { zoom: 1.15, oy: 0.08 }); gg.save(); gg.translate(ix, iy); gg.beginPath(); gg.rect(0, 0, iw, ih); gg.clip(); revealOverlay(gg, i, iw, ih); gg.restore(); }, 8); if (i >= 8) dr(g, "role_tag_ghost", CW - 62, CH - 74); }, { frames: 10 });
// 3 stamps (with an icon so they read without text) + won/lost corners
const stamp = (g, w, h, col, icon, rot = -0.1) => { g.save(); g.translate(w / 2, h / 2); g.rotate(rot); g.strokeStyle = UI.rgba(col, 0.9); g.lineWidth = 4; UI.rr(g, -w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 6); g.stroke(); g.lineWidth = 1.6; UI.rr(g, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 4); g.stroke();
  UI.icon(g, icon, -16, -16, 32, UI.rgba(col, 0.25), UI.rgba(col, 0.95), 2.4); g.globalCompositeOperation = "destination-out"; for (let k = 0; k < 140; k++) { g.fillStyle = `rgba(0,0,0,${0.3 + UI.h2(k, 1, w) * 0.6})`; g.fillRect(-w / 2 + UI.h2(k, 2, w) * w, -h / 2 + UI.h2(k, 3, w) * h, 1 + UI.h2(k, 4, w) * 3, 1 + UI.h2(k, 5, w) * 2); } g.restore(); };
for (const [nm, col, ic] of [["survived", "#5f7a4a", "sunrise"], ["caught", COL.red, "handCatch"], ["banished", COL.red, "banish"], ["disconnected", "#7a7468", "unplug"]]) add(`stamp_${nm}`, 176, 88, (g) => stamp(g, 176, 88, col, ic));
add("corner_won", 72, 72, (g) => { g.beginPath(); g.moveTo(72, 0); g.lineTo(72, 60); g.lineTo(12, 0); g.closePath(); g.fillStyle = COL.gold; g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.4; g.stroke(); UI.icon(g, "star", 44, 4, 22, COL.cream, COL.line, 1.6); });
add("corner_lost", 72, 72, (g) => { g.beginPath(); g.moveTo(72, 0); g.lineTo(72, 60); g.lineTo(12, 0); g.closePath(); g.fillStyle = "#6b6257"; g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.4; g.stroke(); UI.icon(g, "cross", 46, 6, 18, null, "#cfc3aa", 2.6); });
// 4 summary panel + icons
add("summary_panel", 520, 300, (g) => UI.panel(g, 520, 300, "dark", 91));
for (const [nm, ic, c] of [["nights", "moon", "#e9e2c8"], ["objectives", "objective", COL.cream], ["clues", "clue", COL.gold], ["catches", "handCatch", "#b8a98a"], ["rescues", "rescue", "#bcd3c8"], ["votes", "vote", COL.red], ["banished", "banish", "#c9a99a"]]) add(`summary_icon_${nm}`, 32, 32, (g) => UI.icon(g, ic, 0, 0, 32, c, COL.line, 2));
// 5 timeline film strip + event icons
add("timeline_strip", 960, 104, (g) => { UI.rr(g, 0, 0, 960, 104, 4); g.fillStyle = "#16120f"; g.fill(); g.fillStyle = "#3a322a"; for (let x = 10; x < 960; x += 24) { UI.rr(g, x, 7, 12, 9, 2); g.fill(); UI.rr(g, x, 88, 12, 9, 2); g.fill(); } g.strokeStyle = UI.rgba(COL.gold, 0.3); g.lineWidth = 1; g.strokeRect(0.5, 22.5, 959, 59); });
for (const s of ["normal", "hover"]) add(`timeline_cell_${s}`, 88, 60, (g) => { g.fillStyle = s === "hover" ? "#5a4a36" : "#3b3128"; g.fillRect(1, 1, 86, 58); const gr = g.createLinearGradient(0, 0, 0, 60); gr.addColorStop(0, "rgba(255,230,190,0.12)"); gr.addColorStop(1, "rgba(0,0,0,0.25)"); g.fillStyle = gr; g.fillRect(1, 1, 86, 58); g.strokeStyle = s === "hover" ? COL.gold : "rgba(0,0,0,0.6)"; g.lineWidth = s === "hover" ? 2 : 1; g.strokeRect(1, 1, 86, 58); });
for (const [nm, ic, c] of [["night", "moon", "#e9e2c8"], ["vote", "vote", COL.red], ["catch", "handCatch", "#b8a98a"], ["rescue", "rescue", "#bcd3c8"], ["banish", "banish", "#c9a99a"], ["clue", "clue", COL.gold], ["objective", "objective", COL.cream], ["dawn", "sunrise", "#f2d3a8"], ["flood", "wet", "#5f8a90"]]) add(`event_${nm}`, 32, 32, (g) => UI.icon(g, ic, 0, 0, 32, c, COL.line, 2));
// 6 highlight cards
for (const [nm, tint, st] of [["gold", "#efe2bd", COL.gold], ["red", "#ecd2c8", COL.red], ["cream", "#f1ebde", COL.ink]]) add(`highlight_card_${nm}`, 280, 180, (g) => { UI.photoFrame(g, 280, 180, "normal", (gg, ix, iy, iw, ih) => { gg.fillStyle = tint; gg.fillRect(ix, iy, iw, ih); }, 8, tint); g.strokeStyle = st; g.lineWidth = 2.4; g.strokeRect(10, 10, 254, 146); UI.badge(g, 40, 40, 22); });
// 7 buttons
for (const s of UI.STATES) { add(`btn_play_again_${s}`, 256, 52, (g) => UI.iconButton(g, 256, 52, "gold", s, "refresh", COL.red)); add(`btn_lobby_${s}`, 256, 52, (g) => UI.iconButton(g, 256, 52, "main", s, "users", "#cfc3aa")); add(`btn_main_menu_${s}`, 256, 52, (g) => UI.iconButton(g, 256, 52, "muted", s, "back", COL.cream)); add(`btn_story_fragment_${s}`, 256, 52, (g) => UI.iconButton(g, 256, 52, "main", s, "tornPhoto", "#b8ad98")); }
// 8 large banners + entrance animation (ribbon unrolls from the centre, slight overshoot)
const BAN = { travelers_win: ["#e8d9b0", false], ghost_wins: ["#6d2f2a", true] };
for (const [nm, [col, dark]] of Object.entries(BAN)) { add(`banner_large_${nm}`, 720, 144, (g) => UI.ribbon(g, 720, 144, col, dark));
  add(`banner_large_${nm}_entrance`, 720, 144, (g, i) => { const t = (i + 1) / 8, e = t < 0.75 ? (t / 0.75) * 1.06 : 1.06 - 0.06 * ((t - 0.75) / 0.25), vis = Math.min(1, e) * 720; g.save(); g.beginPath(); g.rect(360 - vis / 2, 0, vis, 144); g.clip(); g.translate(360, 72); g.scale(e, e); g.translate(-360, -72); g.globalAlpha = Math.min(1, t * 2); UI.ribbon(g, 720, 144, col, dark); g.restore(); }, { frames: 8 }); }
// mockups
const cardsRow = (g, ghostId, wonSide) => { UI.IDS.forEach((id, j) => { const x = 56 + j * 198, y = 196; const ghost = id === ghostId; dr(g, "result_card_frame_normal", x, y);
  g.save(); g.beginPath(); g.rect(x + 10, y + 10, 146, 205); g.clip(); UI.portraitIn(g, id, x + 10, y + 10, 146, 205, { zoom: 1.15, oy: 0.08 }); if (ghost) { g.translate(x + 10, y + 10); revealOverlay(g, 9, 146, 205); } g.restore();
  dr(g, ghost ? "role_tag_ghost" : "role_tag_traveler", x + CW - 64, y + CH - 78); const won = ghost ? wonSide === "ghost" : wonSide === "travelers"; dr(g, won ? "corner_won" : "corner_lost", x + CW - 78, y + 2);
  const stp = ghost ? (wonSide === "ghost" ? "survived" : "banished") : j === 2 ? "caught" : j === 4 && wonSide === "ghost" ? "caught" : j === 5 ? "disconnected" : "survived"; g.save(); g.translate(x + 66, y + 186); g.scale(0.62, 0.62); dr(g, `stamp_${stp}`, -88, -44); g.restore(); }); };
const lower = (g) => { dr(g, "timeline_strip", 160, 450); const ev = ["night", "clue", "catch", "vote", "night", "rescue", "vote", "banish", "dawn"]; ev.forEach((e, j) => { dr(g, j === 3 ? "timeline_cell_hover" : "timeline_cell_normal", 172 + j * 104, 472); dr(g, `event_${e}`, 200 + j * 104, 486); });
  const btn = ["btn_play_again_hover", "btn_lobby_normal", "btn_main_menu_normal", "btn_story_fragment_normal"]; btn.forEach((b, j) => { dr(g, b, 92 + j * 280, 610); UI.bars(g, 150 + j * 280, 630, 120, 1, UI.rgba(COL.ink, 0.5)); }); };
add("results_mockup_travelers_win", W, H, (g) => { for (const fn of Object.values(UI.dawnLayers)) fn(g); g.fillStyle = "rgba(26,23,20,0.35)"; g.fillRect(0, 0, W, H); dr(g, "banner_large_travelers_win", 280, 30); cardsRow(g, "zaw", "travelers"); lower(g); }, { scales: [["", 1]] });
add("results_mockup_ghost_wins", W, H, (g) => { for (const fn of Object.values(UI.floodLayers)) fn(g); UI.vignette(g, W, H, "#050808", 0.6, 0.4); g.fillStyle = "rgba(26,23,20,0.35)"; g.fillRect(0, 0, W, H); dr(g, "banner_large_ghost_wins", 280, 30); cardsRow(g, "zaw", "ghost"); lower(g); }, { scales: [["", 1]] });
})();
