"use strict";
// Pause menu UI (no text). Needs ui-lib, ui-vote (role cards), ui-hud (night scene), ui-extra, ui-settings pieces not required.
(() => {
const { COL } = UI, P = (window.PIECES = []), add = UI.adder(P, ""), W = 1280, H = 720, TAU = Math.PI * 2;
const dr = (g, n, x, y, f) => UI.drawPiece(P, g, n, x, y, f);
// 1 side panel (slides in from the left)
add("pause_side_panel", 400, 720, (g) => { g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(0, 0, 408, 720); UI.paper(g, 0, 0, 400, 720, "#241f1a", 81, { stain: 3, grain: 1.6, edgeA: 0.35 }); g.fillStyle = UI.rgba(COL.gold, 0.6); g.fillRect(396, 0, 2, 720); g.fillStyle = UI.rgba(COL.gold, 0.2); g.fillRect(388, 0, 1, 720); });
// 2 buttons with icons
for (const s of UI.STATES) { add(`pause_btn_${s}`, 320, 52, (g) => UI.button(g, 320, 52, "main", s)); add(`pause_btn_leave_${s}`, 320, 52, (g) => UI.button(g, 320, 52, "danger", s)); }
for (const [nm, ic, c] of [["resume", "play", COL.red], ["settings", "gear", COL.cream], ["rules", "book", "#d9cdb3"], ["players", "users", "#cfc3aa"], ["leave", "door_exit", "#c9a99a"]]) add(`pause_icon_${nm}`, 32, 32, (g) => UI.icon(g, ic, 0, 0, 32, c, COL.line, 2));
// 3 "match still running" indicator: a pocket-watch tick + pulsing dot (6 frames)
add("match_running", 48, 48, (g, i) => { UI.glow(g, 24, 24, 24, COL.red, [0.15, 0.3, 0.45, 0.3, 0.2, 0.1][i]); g.fillStyle = "#2a241e"; g.beginPath(); g.arc(24, 24, 17, 0, TAU); g.fill(); g.strokeStyle = COL.gold; g.lineWidth = 2.2; g.stroke();
  g.save(); g.translate(24, 24); g.rotate((i / 6) * TAU); g.strokeStyle = COL.cream; g.lineWidth = 2.2; g.lineCap = "round"; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -12); g.stroke(); g.restore(); g.fillStyle = COL.red; g.beginPath(); g.arc(24, 24, 3, 0, TAU); g.fill(); }, { frames: 6 });
// 4 covered role card + hold-to-reveal + 6-frame reveal (card flips)
const back = (g, w, h) => { g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(5, 6, w - 6, h - 6); UI.rr(g, 1, 1, w - 6, h - 6, 8); g.fillStyle = "#3a2e26"; g.fill(); g.save(); g.clip(); UI.paper(g, 0, 0, w, h, "#3a2e26", 83, { grain: 1.4, edgeA: 0.3 });
  g.strokeStyle = UI.rgba(COL.gold, 0.35); g.lineWidth = 1.2; for (let d = -h; d < w + h; d += 14) { g.beginPath(); g.moveTo(d, 0); g.lineTo(d + h, h); g.moveTo(d + h, 0); g.lineTo(d, h); g.stroke(); } g.restore();
  UI.rr(g, 10, 10, w - 26, h - 26, 5); g.strokeStyle = COL.gold; g.lineWidth = 2; g.stroke(); UI.badge(g, (w - 6) / 2, (h - 6) / 2, 30); UI.icon(g, "eye", (w - 6) / 2 - 18, (h - 6) / 2 - 18, 36, "#cfc3aa", COL.line, 2); };
add("role_card_covered", 192, 272, (g) => back(g, 192, 272));
add("hold_reveal_ring_track", 72, 72, (g) => UI.ring(g, 36, 36, 30, 6, 0, COL.gold, UI.rgba(COL.cream, 0.25)));
add("hold_reveal_ring_fill", 72, 72, (g) => UI.ring(g, 36, 36, 30, 6, 1, COL.gold, "rgba(0,0,0,0)"));
for (const ghost of [false, true]) add(`role_reveal_${ghost ? "ghost" : "traveler"}`, 192, 272, (g, i) => { const t = i / 5, sx = Math.abs(Math.cos(t * Math.PI)); g.save(); g.translate(96, 0); g.scale(Math.max(0.04, sx), 1); g.translate(-96, 0);
  if (t < 0.5) back(g, 192, 272); else UI.drawRoleCard(g, 192, 272, ghost); g.restore(); if (i === 2 || i === 3) UI.glow(g, 96, 136, 120, COL.gold, 0.25); }, { frames: 6 });
// 5 character strip + objectives
add("character_strip", 360, 96, (g) => { UI.panel(g, 360, 96, "album", 84); UI.photoFrame(g, 80, 92, "normal", null, 5); });
add("pause_objectives_panel", 360, 220, (g) => UI.panel(g, 360, 220, "dark", 85));
// 6 players panel + report
add("players_panel", 420, 300, (g) => UI.panel(g, 420, 300, "dark", 86));
for (const s of ["normal", "hover"]) add(`pause_player_row_${s}`, 396, 48, (g) => { UI.rr(g, 1, 1, 394, 45, 5); g.fillStyle = s === "hover" ? "rgba(237,227,207,0.12)" : "rgba(237,227,207,0.05)"; g.fill(); g.strokeStyle = UI.rgba(COL.cream, s === "hover" ? 0.45 : 0.18); g.lineWidth = 1.2; g.stroke(); });
for (const s of ["normal", "hover"]) { add(`mute_toggle_on_${s}`, 32, 32, (g) => { UI.badge(g, 16, 16, 14, s); UI.icon(g, "speaker", 6, 6, 20, COL.cream, COL.line, 1.8); }); add(`mute_toggle_off_${s}`, 32, 32, (g) => { UI.badge(g, 16, 16, 14, s); UI.icon(g, "speakerOff", 6, 6, 20, "#b9ae98", COL.line, 1.8); }); add(`report_flag_${s}`, 32, 32, (g) => { UI.badge(g, 16, 16, 14, s); UI.icon(g, "flag", 6, 6, 20, s === "hover" ? "#d06a5a" : COL.red, COL.line, 1.8); }); }
add("report_dialog", 480, 340, (g) => UI.panel(g, 480, 340, "album", 87));
add("report_reason_row", 432, 40, (g) => { UI.rr(g, 1, 1, 430, 37, 4); g.fillStyle = "rgba(90,70,50,0.08)"; g.fill(); g.strokeStyle = UI.rgba(COL.ink, 0.3); g.lineWidth = 1; g.stroke(); });
// 7 how-to-play: page + 4 illustrated rule cards (no text; captions are Labels below each card)
add("rules_page", 1040, 600, (g) => UI.panel(g, 1040, 600, "album", 88));
const ruleArt = { 1: (g, w, h) => { UI.sky(g, w, h, "night", 0.7); g.fillStyle = "#2a3020"; g.fillRect(0, h * 0.62, w, h); UI.glow(g, w * 0.5, h * 0.55, 80, "#f2b45a", 0.5); UI.charAt(g, "htet", w * 0.36, h * 0.86, 0.75, { variant: "night" }); UI.charAt(g, "may_thu", w * 0.66, h * 0.86, 0.75, { variant: "night", dir: "left" }); UI.icon(g, "lantern", w * 0.5 - 16, h * 0.18, 32, COL.gold); },
  2: (g, w, h) => { UI.sky(g, w, h, "dusk", 0.7); g.fillStyle = "#3a3528"; g.fillRect(0, h * 0.62, w, h); UI.charAt(g, "zaw", w * 0.3, h * 0.86, 0.72); UI.charAt(g, "zaw", w * 0.7, h * 0.86, 0.72, { dir: "left" }); g.save(); g.globalAlpha = 0.55; UI.charAt(g, "ghost", w * 0.7, h * 0.88, 0.62, { dir: "left" }); g.restore(); UI.icon(g, "mask", w * 0.5 - 16, h * 0.1, 32, "#d8cdb4"); },
  3: (g, w, h) => { UI.paper(g, 0, 0, w, h, "#241f1a", 9, { grain: 1.4 }); const ids = ["su_lae", "kaung", "daw_khin_mya"]; ids.forEach((id, j) => { UI.photoFrame(g, 58, 72, j === 1 ? "hover" : "normal", (gg, ix, iy, iw, ih) => UI.portraitIn(gg, id, ix, iy, iw, ih, { zoom: 1.2, oy: 0.1 }), 4); g.translate(66, 0); }); g.setTransform(g.getTransform().translate(-198, 0)); for (let j = 0; j < 3; j++) { g.fillStyle = COL.red; g.beginPath(); g.arc(80 + j * 12, 96, 7, 0, TAU); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); } UI.icon(g, "vote", w / 2 - 16, h - 44, 32, COL.cream); },
  4: (g, w, h) => { UI.sky(g, w, h, "dawn", 0.62); g.fillStyle = "#4a4a3a"; g.fillRect(0, h * 0.62, w, h); UI.charAt(g, "kaung", w * 0.32, h * 0.88, 0.7, { dir: "right" }); UI.charAt(g, "su_lae", w * 0.62, h * 0.88, 0.7, { dir: "left" }); UI.icon(g, "sunrise", w * 0.5 - 18, h * 0.08, 36, "#f2d3a8"); } };
[1, 2, 3, 4].forEach((n) => add(`rule_card_${n}`, 220, 300, (g) => { UI.photoFrame(g, 220, 300, "normal", (gg, ix, iy, iw, ih) => { gg.save(); gg.beginPath(); gg.rect(ix, iy, iw, ih); gg.clip(); gg.translate(ix, iy); ruleArt[n](gg, iw, ih * 0.62); gg.fillStyle = "#e9e2d2"; gg.fillRect(0, ih * 0.62, iw, ih); gg.restore(); }, 10); g.fillStyle = COL.ink; g.beginPath(); g.arc(30, 30, 13, 0, TAU); g.fill(); for (let j = 0; j < n; j++) { g.fillStyle = COL.cream; g.beginPath(); g.arc(30 + (j - (n - 1) / 2) * 5, 30, 1.8, 0, TAU); g.fill(); } }));
// 8 leave confirm + warning icon
add("leave_confirm_dialog", 440, 240, (g) => UI.panel(g, 440, 240, "dark", 89));
add("icon_warning", 48, 48, (g) => UI.icon(g, "warn", 0, 0, 48, "#e8c25a", COL.line, 2.4));
// 9 controller focus frame (9-slice) + pulse
UI.focusFrame = (g, w, h, a = 0.9) => { g.save(); g.strokeStyle = UI.rgba(COL.gold, a); g.lineWidth = 3; UI.rr(g, 2.5, 2.5, w - 5, h - 5, 7); g.stroke(); g.strokeStyle = UI.rgba("#fff1c8", a * 0.8); g.lineWidth = 3.5; g.lineCap = "round"; for (const [x, y, dx, dy] of [[3, 3, 1, 1], [w - 3, 3, -1, 1], [3, h - 3, 1, -1], [w - 3, h - 3, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * 14); g.lineTo(x, y); g.lineTo(x + dx * 14, y); g.stroke(); } g.restore(); };
add("focus_frame", 64, 64, (g, i) => UI.focusFrame(g, 64, 64, [0.9, 0.55][i]), { frames: 2 });
// mockup
add("pause_mockup", W, H, (g) => {
  if (UI.nightScene) UI.nightScene(g, "htet"); g.fillStyle = "rgba(26,23,20,0.6)"; g.fillRect(0, 0, W, H);
  dr(g, "pause_side_panel", 0, 0); dr(g, "match_running", 24, 20, 2); UI.bars(g, 84, 40, 120, 1, UI.rgba(COL.cream, 0.4));
  [["resume", 0], ["settings", 1], ["rules", 0], ["players", 0]].forEach(([nm, hv], j) => { const y = 100 + j * 64; dr(g, hv ? "pause_btn_hover" : "pause_btn_normal", 40, y); dr(g, `pause_icon_${nm}`, 56, y + 9); UI.bars(g, 104, y + 20, 140, 1, UI.rgba(COL.ink, 0.5)); });
  dr(g, "pause_btn_leave_normal", 40, 640); dr(g, "pause_icon_leave", 56, 649); UI.bars(g, 104, 660, 120, 1, UI.rgba(COL.ink, 0.5)); g.save(); g.translate(34, 158); UI.focusFrame(g, 332, 64); g.restore();
  dr(g, "character_strip", 470, 40); UI.portraitIn(g, "htet", 475, 45, 70, 78, { zoom: 1.25, oy: 0.1 }); UI.bars(g, 570, 62, 200, 2, UI.rgba(COL.ink, 0.45));
  dr(g, "pause_objectives_panel", 470, 160); for (let j = 0; j < 3; j++) { if (j) { g.strokeStyle = COL.cream; g.lineWidth = 1.6; UI.rr(g, 495, 189 + j * 44, 18, 18, 3); g.stroke(); } else UI.icon(g, "check", 492, 186, 24, null, COL.gold, 3); UI.bars(g, 530, 194 + j * 44, 260, 1, UI.rgba(COL.cream, 0.35)); }
  dr(g, "role_card_covered", 900, 60); dr(g, "hold_reveal_ring_track", 960, 350); g.save(); g.beginPath(); g.moveTo(996, 386); g.arc(996, 386, 40, -Math.PI / 2, -Math.PI / 2 + TAU * 0.4); g.closePath(); g.clip(); dr(g, "hold_reveal_ring_fill", 960, 350); g.restore();
  dr(g, "players_panel", 470, 420 - 20); for (let j = 0; j < 4; j++) { const y = 416 + j * 54; dr(g, j === 1 ? "pause_player_row_hover" : "pause_player_row_normal", 482, y); g.fillStyle = UI.PLAYER_COLS[j]; g.beginPath(); g.arc(504, y + 24, 6, 0, TAU); g.fill(); UI.bars(g, 524, y + 20, 180, 1, UI.rgba(COL.cream, 0.4)); dr(g, j === 2 ? "mute_toggle_off_normal" : "mute_toggle_on_normal", 800, y + 8); dr(g, j === 1 ? "report_flag_hover" : "report_flag_normal", 840, y + 8); }
}, { scales: [["", 1]] });
})();
