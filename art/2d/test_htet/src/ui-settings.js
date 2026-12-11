"use strict";
// Settings UI (no text). Needs ui-lib, ui-vote, ui-extra (+ ui-menu for the mockup backdrop).
(() => {
const { COL } = UI, P = (window.PIECES = []), add = UI.adder(P, ""), W = 1280, H = 720, SC = UI.screenSC, TAU = Math.PI * 2;
const dr = (g, n, x, y, f) => UI.drawPiece(P, g, n, x, y, f);
// 1 tabs + tab icons
for (const s of ["normal", "hover", "selected", "disabled"]) add(`tab_${s}`, 168, 48, (g) => UI.tab(g, 168, 48, s));
for (const [nm, ic] of [["audio", "speaker"], ["video", "monitor"], ["controls", "gamepad"], ["general", "gear"], ["language", "language"], ["accessibility", "accessibility"]]) add(`tab_icon_${nm}`, 32, 32, (g) => UI.icon(g, ic, 0, 0, 32, COL.cream, COL.line, 2));
add("settings_panel", 960, 600, (g) => UI.panel(g, 960, 600, "album", 71));
// 2 rows
for (const s of ["normal", "hover", "focus"]) add(`row_bg_${s}`, 880, 52, (g) => { UI.rr(g, 1, 1, 878, 49, 4); g.fillStyle = s === "normal" ? "rgba(90,70,50,0.06)" : s === "hover" ? "rgba(201,162,75,0.16)" : "rgba(201,162,75,0.22)"; g.fill(); if (s !== "normal") { g.strokeStyle = s === "focus" ? COL.gold : UI.rgba(COL.gold, 0.6); g.lineWidth = s === "focus" ? 2.4 : 1.4; g.stroke(); } });
add("row_divider", 880, 4, (g) => { const gr = g.createLinearGradient(0, 0, 880, 0); gr.addColorStop(0, UI.rgba(COL.ink, 0)); gr.addColorStop(0.15, UI.rgba(COL.ink, 0.45)); gr.addColorStop(0.85, UI.rgba(COL.ink, 0.45)); gr.addColorStop(1, UI.rgba(COL.ink, 0)); g.fillStyle = gr; g.fillRect(0, 1, 880, 1.5); });
// 3 audio
add("icon_volume_on", 32, 32, (g) => UI.icon(g, "speaker", 0, 0, 32, COL.cream));
add("icon_volume_muted", 32, 32, (g) => UI.icon(g, "speakerOff", 0, 0, 32, "#b9ae98"));
add("level_meter_bg", 120, 16, (g) => { for (let i = 0; i < 12; i++) { UI.rr(g, 2 + i * 9.8, 3, 7.4, 10, 1.5); g.fillStyle = "rgba(26,23,20,0.55)"; g.fill(); } });
add("level_meter_fill", 120, 16, (g) => { for (let i = 0; i < 12; i++) { UI.rr(g, 2 + i * 9.8, 3, 7.4, 10, 1.5); g.fillStyle = i < 8 ? "#8FA86A" : i < 10 ? COL.gold : COL.red; g.fill(); } });
// 4 video: dropdown list pieces, scrollbar, switch
add("dropdown_list_bg", 260, 220, (g) => { UI.rr(g, 2, 4, 257, 215, 5); g.fillStyle = "rgba(0,0,0,0.4)"; g.fill(); UI.rr(g, 0, 0, 258, 216, 5); g.fillStyle = "#efe6d2"; g.fill(); g.save(); g.clip(); UI.paper(g, 0, 0, 258, 216, "#efe6d2", 73, { edgeA: 0.1 }); g.restore(); g.strokeStyle = COL.ink; g.lineWidth = 1.5; g.stroke(); });
add("dropdown_item_hover", 248, 32, (g) => { UI.rr(g, 0, 0, 248, 32, 3); g.fillStyle = UI.rgba(COL.gold, 0.28); g.fill(); });
add("dropdown_item_selected", 248, 32, (g) => { UI.rr(g, 0, 0, 248, 32, 3); g.fillStyle = UI.rgba(COL.ink, 0.12); g.fill(); UI.icon(g, "check", 220, 5, 22, null, COL.red, 3.2); });
add("scrollbar_track", 12, 200, (g) => { UI.rr(g, 3, 1, 6, 198, 3); g.fillStyle = UI.rgba(COL.ink, 0.25); g.fill(); });
for (const s of ["normal", "hover"]) add(`scrollbar_grabber_${s}`, 12, 48, (g) => { UI.rr(g, 1, 1, 10, 46, 5); g.fillStyle = s === "hover" ? COL.gold : "#9a8a6e"; g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1; g.stroke(); });
for (const on of [false, true]) for (const s of ["normal", "hover", "disabled"]) add(`switch_${on ? "on" : "off"}_${s}`, 60, 30, (g) => UI.switch(g, 60, 30, on, s));
// 5 brightness calibration: three lantern marks at 2%, 5%, 12% above black (barely / just / clearly visible)
const calib = (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1280, 360);
  [[0.02, 320], [0.05, 640], [0.12, 960]].forEach(([v, x]) => { const c = Math.round(v * 255), col = `rgb(${c},${c},${c})`; g.save(); g.translate(x - 64, 116); g.scale(4, 4); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2; g.lineJoin = "round";
    g.fill(new Path2D("M10 10 L22 10 Q24 18 22 25 L10 25 Q8 18 10 10 Z")); g.fill(new Path2D("M12 8 L20 8 L20 10 L12 10 Z")); g.stroke(new Path2D("M16 3 L16 8 M13 4 Q16 1 19 4")); g.fill(new Path2D("M12 25 L20 25 L20 28 L12 28 Z")); g.restore(); }); };
add("brightness_calibration", 1280, 360, calib, { scales: [["_1280x360", 1], ["_1920x540", 1.5]] });
add("gamma_slider_track", 320, 20, (g) => { UI.rr(g, 2, 4, 316, 12, 6); const gr = g.createLinearGradient(2, 0, 318, 0); gr.addColorStop(0, "#000"); gr.addColorStop(1, "#d8cfbd"); g.fillStyle = gr; g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1.4; g.stroke(); for (let i = 1; i < 8; i++) { g.fillStyle = UI.rgba(COL.gold, 0.7); g.fillRect(2 + i * 39.5, 1, 1.2, 3); } });
for (const s of ["normal", "hover"]) add(`gamma_slider_knob_${s}`, 24, 28, (g) => { if (s === "hover") UI.glow(g, 12, 14, 14, COL.gold, 0.5); g.beginPath(); g.moveTo(4, 4); g.lineTo(20, 4); g.lineTo(20, 18); g.lineTo(12, 26); g.lineTo(4, 18); g.closePath(); g.fillStyle = COL.cream; g.fill(); g.strokeStyle = s === "hover" ? COL.gold : COL.ink; g.lineWidth = 1.8; g.stroke(); });
// 6 controls: keycaps, rebind rows, mouse, gamepad, reset
for (const s of ["normal", "hover", "conflict"]) add(`keycap_${s}`, 96, 40, (g) => UI.keycap(g, 96, 40, s));
add("keycap_waiting", 96, 40, (g, i) => UI.keycap(g, 96, 40, "waiting", i), { frames: 4 });
add("keycap_blank_small", 40, 40, (g) => UI.keycap(g, 40, 40));
add("keycap_blank_wide", 72, 40, (g) => UI.keycap(g, 72, 40));
add("keycap_blank_space", 160, 40, (g) => UI.keycap(g, 160, 40));
for (const s of ["normal", "hover", "waiting", "conflict"]) add(`rebind_row_${s}`, 880, 52, (g) => { UI.rr(g, 1, 1, 878, 49, 4); g.fillStyle = { normal: "rgba(90,70,50,0.06)", hover: "rgba(201,162,75,0.16)", waiting: "rgba(201,162,75,0.26)", conflict: "rgba(156,59,50,0.16)" }[s]; g.fill(); if (s !== "normal") { g.strokeStyle = s === "conflict" ? COL.red : COL.gold; g.lineWidth = s === "hover" ? 1.4 : 2.2; g.stroke(); } if (s === "conflict") UI.icon(g, "warn", 10, 13, 26, "#e8c25a", COL.line, 2); });
for (const b of ["left", "right", "middle", "wheel", "move"]) add(`mouse_${b}`, 32, 32, (g) => UI.icon(g, "mouse_" + b, 0, 0, 32, COL.cream));
for (const n of ["south", "east", "west", "north", "lb", "rb", "lt", "rt", "dpad_up", "dpad_down", "dpad_left", "dpad_right", "dpad", "stick_l", "stick_r", "start", "select"]) add(`pad_${n}`, 32, 32, (g) => UI.padGlyph(g, n, 0, 0, 32));
add("icon_reset", 32, 32, (g) => UI.icon(g, "reset", 0, 0, 32, COL.cream));
// 7 subtitles + text size
add("subtitle_preview_box", 640, 140, (g) => { UI.rr(g, 0, 0, 640, 140, 6); g.save(); g.clip(); UI.sky(g, 640, 140, "night", 0.9); UI.farTrees(g, 640, 140, "night", 0.85); UI.glow(g, 420, 80, 80, "#f2b45a", 0.25); g.fillStyle = "rgba(10,8,6,0.72)"; UI.rr(g, 120, 84, 400, 44, 6); g.fill(); UI.bar(g, 150, 94, 340, 9, UI.rgba(COL.cream, 0.85)); UI.bar(g, 200, 110, 240, 9, UI.rgba(COL.cream, 0.85)); g.restore(); UI.rr(g, 0.75, 0.75, 638.5, 138.5, 6); g.strokeStyle = COL.ink; g.lineWidth = 1.5; g.stroke(); });
["small", "medium", "large"].forEach((nm, j) => add(`text_size_${nm}`, 32, 32, (g) => UI.icon(g, "textSize" + j, 0, 0, 32, null, COL.ink, 2.6)));
add("icon_subtitles", 32, 32, (g) => UI.icon(g, "subtitles", 0, 0, 32, "#3a332b", COL.cream, 2));
// 8 bottom buttons
for (const s of UI.STATES) { add(`btn_apply_${s}`, 176, 48, (g) => UI.iconButton(g, 176, 48, "gold", s, "check", null)); add(`btn_back_${s}`, 176, 48, (g) => UI.iconButton(g, 176, 48, "muted", s, "back", COL.cream)); add(`btn_reset_${s}`, 176, 48, (g) => UI.iconButton(g, 176, 48, "danger", s, "reset", "#c9a99a")); }
// 9 confirm-video dialog + countdown ring
add("confirm_video_dialog", 480, 240, (g) => UI.panel(g, 480, 240, "dark", 74));
add("confirm_countdown_track", 64, 64, (g) => UI.ring(g, 32, 32, 26, 6, 0, COL.gold, UI.rgba(COL.cream, 0.2)));
add("confirm_countdown_fill", 64, 64, (g) => UI.ring(g, 32, 32, 26, 6, 1, COL.gold, "rgba(0,0,0,0)"));
// 10 pause/settings backdrop
add("backdrop_dim", W, H, (g) => { g.fillStyle = "rgba(26,23,20,0.7)"; g.fillRect(0, 0, W, H); UI.vignette(g, W, H, "#0a0806", 0.7, 0.35); }, { scales: SC });
// mockups
const back = (g) => { if (UI.menuLayers) for (const fn of Object.values(UI.menuLayers)) fn(g); dr(g, "backdrop_dim", 0, 0); dr(g, "settings_panel", 160, 70);
  ["audio", "video", "controls", "general", "language", "accessibility"].forEach((t, j) => { const x = 170 + j * 156; return [x, t]; }); };
const tabs = (g, sel) => { ["audio", "video", "controls", "general", "language", "accessibility"].forEach((t, j) => { const x = 176 + j * 154; dr(g, `tab_${t === sel ? "selected" : j === 4 ? "hover" : "normal"}`, x, 26); dr(g, `tab_icon_${t}`, x + 16, 36); UI.bars(g, x + 56, 46, 80, 1, UI.rgba(COL.ink, 0.45)); }); };
const bottom = (g) => { dr(g, "btn_reset_normal", 200, 600); dr(g, "btn_back_normal", 720, 600); dr(g, "btn_apply_hover", 912, 600); for (const x of [250, 770, 962]) UI.bars(g, x, 618, 90, 1, UI.rgba(COL.ink, 0.5)); };
add("settings_mockup_audio", W, H, (g) => { back(g); tabs(g, "audio");
  for (let j = 0; j < 6; j++) { const y = 100 + j * 64; dr(g, j === 1 ? "row_bg_hover" : "row_bg_normal", 200, y); if (j) dr(g, "row_divider", 200, y - 6); UI.bars(g, 230, y + 22, 180, 1, UI.rgba(COL.ink, 0.5));
    if (j < 5) { dr(g, j === 3 ? "icon_volume_muted" : "icon_volume_on", 470, y + 10); g.save(); g.translate(520, y + 18); UI.rr(g, 2, 5, 296, 6, 3); g.fillStyle = "#3a322a"; g.fill(); UI.rr(g, 2, 5, 296 * [0.8, 0.6, 0.7, 0, 0.5][j], 6, 3); g.fillStyle = COL.gold; g.fill(); g.fillStyle = COL.cream; g.strokeStyle = COL.ink; g.lineWidth = 1.6; g.beginPath(); g.arc(2 + 296 * [0.8, 0.6, 0.7, 0, 0.5][j], 8, 10, 0, TAU); g.fill(); g.stroke(); g.restore(); dr(g, "level_meter_bg", 860, y + 18); if (j === 0) { g.save(); g.beginPath(); g.rect(860, y + 18, 80, 16); g.clip(); dr(g, "level_meter_fill", 860, y + 18); g.restore(); } }
    else { dr(g, "switch_on_normal", 470, y + 11); } }
  g.save(); g.translate(416, 490); g.scale(0.7, 0.7); dr(g, "subtitle_preview_box", 0, 0); g.restore(); bottom(g); }, { scales: [["", 1]] });
add("settings_mockup_controls", W, H, (g) => { back(g); tabs(g, "controls");
  const icons = [["keycap_normal", "pad_south"], ["keycap_waiting", "pad_west"], ["keycap_conflict", "pad_east"], ["keycap_normal", "pad_rt"], ["keycap_normal", "pad_lb"], ["keycap_normal", "pad_dpad_up"], ["keycap_normal", "pad_start"]];
  icons.forEach(([kc, pad], j) => { const y = 100 + j * 64; const row = j === 1 ? "rebind_row_waiting" : j === 2 ? "rebind_row_conflict" : j === 4 ? "rebind_row_hover" : "rebind_row_normal"; dr(g, row, 200, y); UI.bars(g, j === 2 ? 250 : 230, y + 22, 200, 1, UI.rgba(COL.ink, 0.5)); dr(g, kc, 620, y + 6, j === 1 ? 2 : 0); if (j === 3) dr(g, "mouse_left", 652, y + 10); else if (kc === "keycap_normal") UI.bars(g, 650, y + 20, 36, 1, UI.rgba(COL.ink, 0.6)); dr(g, pad, 760, y + 10); dr(g, "icon_reset", 1060, y + 10); });
  bottom(g); }, { scales: [["", 1]] });
})();
