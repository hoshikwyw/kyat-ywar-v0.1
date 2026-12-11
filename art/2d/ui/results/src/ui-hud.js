"use strict";
// Night-phase HUD pieces (no text). Needs ui-lib.js, ui-vote.js helpers, tiles.js (TILES) and kyat-common + chars for mockups.
(() => {
const { COL } = UI, P = (window.PIECES = []);
const add = (name, w, h, draw, o = {}) => P.push(Object.assign({ name, w, h, draw: (g, i, n, k) => draw(g, i, n, k) }, o));
const SC = [["_1280", 1], ["_1920", 1.5]];
// ---- reusable village scene (ground tiles + props + characters), optionally at night with light circles ----
UI.villageScene = (g, w, h, o = {}) => {
  const T = window.TILES; const cv = document.createElement("canvas"); cv.width = cv.height = 64; const cg = cv.getContext("2d"); const cache = {};
  const tile = (key, fn) => { if (!cache[key]) { T.pix(cg, 1, 64, 64, fn); const c = document.createElement("canvas"); c.width = c.height = 64; c.getContext("2d").drawImage(cv, 0, 0); cache[key] = c; } return cache[key]; };
  const rows = Math.ceil(h / 64), cols = Math.ceil(w / 64), wr = o.waterRow ?? rows - 2, pc = o.pathCol ?? Math.floor(cols / 2);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { let t;
    if (r > wr) t = tile("w", T.G.water(61, 0)); else if (r === wr) t = tile("bw", T.trans(1, T.G.water(61, 0), T.G.bank(41), 3, "#c9d3c8")); else if (r === wr - 1) t = tile("gb", T.trans(1, T.G.bank(41), T.G.grass(21), 3, "#4a5f30")); else if (c === pc || c === pc + 1) t = tile("p" + ((r + c) % 3), T.G.path(11 + ((r + c) % 3))); else t = tile("g" + ((r * 7 + c) % 3), T.G.grass(21 + ((r * 7 + c) % 3)));
    g.drawImage(t, c * 64, r * 64); }
  const put = (name, x, y, s = 1) => { const p = T.props.find((q) => q.name === name); if (!p) return; g.save(); g.translate(x, y); g.scale(s, s); p.draw(g, 0, 1, 1); g.restore(); };
  for (const [n, x, y, s] of o.props || []) put(n, x, y, s);
  for (const [id, x, y, dir, anim, fr] of o.chars || []) if (window.KY) { const cfg = KY.cfg(id, o.variant || "day"); const an = anim || (cfg.ghost ? "idle_float" : "idle"); g.drawImage(KY.render(cfg, dir || "down", an, fr || 0, KY.ANIMS[an][0], "full", 1), x, y); }
  for (const [n, x, y, s] of o.top || []) put(n, x, y, s);
  if (o.night) { const d = document.createElement("canvas"); d.width = w; d.height = h; const dg = d.getContext("2d"); dg.fillStyle = `rgba(8,10,18,${o.night})`; dg.fillRect(0, 0, w, h); dg.globalCompositeOperation = "destination-out";
    for (const [x, y, r, a] of o.lights || []) { const gr = dg.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${a ?? 0.85})`); gr.addColorStop(1, "rgba(0,0,0,0)"); dg.fillStyle = gr; dg.fillRect(x - r, y - r, r * 2, r * 2); }
    g.drawImage(d, 0, 0); for (const [x, y, r] of o.lights || []) UI.glow(g, x, y, r * 0.8, "#f2b45a", 0.08); }
};
// 1 moon timer
add("moon_arc_track", 320, 96, (g) => { g.strokeStyle = UI.rgba(COL.cream, 0.3); g.lineWidth = 2; g.setLineDash([4, 6]); g.beginPath(); g.ellipse(160, 96, 150, 82, 0, Math.PI, 0); g.stroke(); g.setLineDash([]); for (let i = 0; i <= 4; i++) { const a = Math.PI + (i / 4) * Math.PI; g.fillStyle = UI.rgba(COL.cream, 0.5); g.beginPath(); g.arc(160 + Math.cos(a) * 150, 96 + Math.sin(a) * 82, 2.5, 0, 7); g.fill(); } });
add("moon", 40, 40, (g) => { UI.glow(g, 20, 20, 20, "#e9e2c8", 0.35); g.fillStyle = "#e9e2c8"; g.beginPath(); g.arc(20, 20, 11, 0, 7); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); g.fillStyle = "rgba(120,110,90,0.35)"; for (const [x, y, r] of [[16, 17, 3], [23, 23, 2.2], [22, 14, 1.6]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
add("night_pip_empty", 16, 16, (g) => { g.strokeStyle = UI.rgba(COL.cream, 0.7); g.lineWidth = 1.4; g.beginPath(); g.arc(8, 8, 5.5, 0, 7); g.stroke(); });
add("night_pip_used", 16, 16, (g) => { UI.icon(g, "moon", 0, 0, 16, "#e9e2c8", COL.line, 2.4); });
// 2 objectives
add("objectives_panel", 280, 160, (g) => UI.panel(g, 280, 160, "hud"));
add("checkbox_empty", 24, 24, (g) => { g.strokeStyle = COL.cream; g.lineWidth = 1.6; UI.rr(g, 3, 3, 18, 18, 3); g.stroke(); });
add("checkbox_done", 24, 24, (g) => { g.strokeStyle = COL.cream; g.lineWidth = 1.6; UI.rr(g, 3, 3, 18, 18, 3); g.stroke(); UI.icon(g, "check", 1, -1, 24, null, COL.gold, 3.6); });
add("checkbox_failed", 24, 24, (g) => { g.strokeStyle = UI.rgba(COL.cream, 0.6); g.lineWidth = 1.6; UI.rr(g, 3, 3, 18, 18, 3); g.stroke(); UI.icon(g, "cross", 2, 2, 20, null, COL.red, 3.6); });
// 3 abilities (round badge with icon), passives smaller; shared frame, cooldown mask, unavailable state
const AB = { htet: [["before_after", "photos2", "#c9b98f"], ["flash", "flash", "#f2d38a"], ["develop", "develop", "#c9b98f"], ["passive_field_notes", "notebook", "#cfc3aa"]],
  may_thu: [["steady_hands", "hands", "#d9b8a0"], ["calm", "calm", "#bcd3c8"], ["first_aid_kit", "kit", "#c9a99a"], ["passive_triage", "pulse", "#bcd3c8"]],
  zaw: [["second_wind", "boot", "#b8a58a"], ["shortcut", "shortcut", "#e9dfc8"], ["headlights", "headlights", "#3a3a3a"], ["passive_route_sense", "compass", "#e9dfc8"]],
  su_lae: [["restore", "bulb", "#f2d38a"], ["signal_sweep", "signal", "#7FD1A0"], ["jam", "jam", "#8b6a48"], ["passive_quick_fix", "wrench", "#b9b9b4"]],
  daw_khin_mya: [["listen", "ear", "#d9b8a0"], ["recall", "recall", "#e9dfc8"], ["calming_presence", "calm", "#d9b0b5"], ["passive_old_script", "scroll", "#e9dfc8"]],
  kaung: [["vault", "vault", "#F2C230"], ["duck", "hide", "#b8a58a"], ["ringtone", "phone", "#2D2D30"], ["passive_light_feet", "feet", "#e9dfc8"]] };
UI.ABILITIES = AB;
UI.abilityIcon = (g, S, ic, fill, state = "normal") => { UI.badge(g, S / 2, S / 2, S / 2 - 2, state); g.save(); if (state === "disabled") g.globalAlpha = 0.45; UI.icon(g, ic, S * 0.22, S * 0.2, S * 0.56, fill, COL.line, 2.2); g.restore(); };
for (const [ch, list] of Object.entries(AB)) for (const [nm, ic, fill] of list) { const pas = nm.startsWith("passive"); const S = pas ? 40 : 64; add(`ability_${ch}_${nm}`, S, S, (g) => UI.abilityIcon(g, S, ic, fill)); }
add("ability_frame", 72, 72, (g) => { g.strokeStyle = COL.gold; g.lineWidth = 3; g.beginPath(); g.arc(36, 36, 33, 0, 7); g.stroke(); g.strokeStyle = UI.rgba(COL.cream, 0.3); g.lineWidth = 1; g.beginPath(); g.arc(36, 36, 29, 0, 7); g.stroke(); });
add("ability_frame_hover", 72, 72, (g) => { UI.glow(g, 36, 36, 36, COL.gold, 0.35); g.strokeStyle = COL.gold; g.lineWidth = 3.5; g.beginPath(); g.arc(36, 36, 33, 0, 7); g.stroke(); });
add("ability_cooldown_mask", 72, 72, (g) => { g.fillStyle = "rgba(14,12,10,0.72)"; g.beginPath(); g.arc(36, 36, 31, 0, 7); g.fill(); });
add("ability_unavailable", 72, 72, (g) => { g.fillStyle = "rgba(14,12,10,0.6)"; g.beginPath(); g.arc(36, 36, 31, 0, 7); g.fill(); g.strokeStyle = UI.rgba(COL.red, 0.85); g.lineWidth = 3; g.beginPath(); g.moveTo(16, 56); g.lineTo(56, 16); g.stroke(); });
// 4 interact prompt + hold ring
add("interact_key_bubble", 48, 48, (g) => { g.fillStyle = "rgba(0,0,0,0.45)"; UI.rr(g, 5, 6, 40, 40, 8); g.fill(); UI.rr(g, 3, 3, 40, 40, 8); g.fillStyle = COL.cream; g.fill(); g.save(); g.clip(); UI.paper(g, 0, 0, 48, 48, COL.cream, 3); g.restore(); g.strokeStyle = COL.ink; g.lineWidth = 1.6; UI.rr(g, 3, 3, 40, 40, 8); g.stroke(); g.strokeStyle = UI.rgba(COL.ink, 0.3); g.lineWidth = 1; UI.rr(g, 7, 7, 32, 32, 5); g.stroke(); });
add("hold_ring_empty", 72, 72, (g) => UI.ring(g, 36, 36, 30, 6, 0, COL.cream, UI.rgba(COL.cream, 0.25)));
add("hold_ring_fill", 72, 72, (g) => UI.ring(g, 36, 36, 30, 6, 1, COL.gold, "rgba(0,0,0,0)"));
// 5 struggle meter
const sframe = (g, dx, danger) => { g.save(); g.translate(dx, 0); UI.rr(g, 2, 2, 236, 24, 12); g.fillStyle = UI.rgba(COL.dark, 0.7); g.fill(); g.strokeStyle = danger ? COL.red : UI.rgba(COL.cream, 0.7); g.lineWidth = danger ? 2.5 : 1.6; g.stroke(); for (let i = 1; i < 6; i++) { g.strokeStyle = UI.rgba(COL.cream, 0.2); g.lineWidth = 1; g.beginPath(); g.moveTo(2 + i * 39, 6); g.lineTo(2 + i * 39, 22); g.stroke(); } if (danger) { UI.glow(g, 120, 14, 120, COL.red, 0.12); } g.restore(); };
add("struggle_bar_frame", 240, 28, (g) => sframe(g, 0, false));
add("struggle_bar_fill", 240, 28, (g) => { UI.rr(g, 5, 5, 230, 18, 9); const gr = g.createLinearGradient(0, 0, 240, 0); gr.addColorStop(0, "#9C3B32"); gr.addColorStop(1, "#C9A24B"); g.fillStyle = gr; g.fill(); g.fillStyle = "rgba(255,240,220,0.25)"; g.fillRect(10, 7, 220, 4); });
add("struggle_bar_frame_danger", 248, 28, (g, i) => sframe(g, 4 + [0, -3, 3, -1][i], true), { frames: 4 });
// 6 item slots + items
add("item_slot", 56, 56, (g) => UI.panel(g, 56, 56, "hud"));
add("item_slot_selected", 56, 56, (g) => { UI.panel(g, 56, 56, "hud"); g.strokeStyle = COL.gold; g.lineWidth = 2.4; UI.rr(g, 2, 2, 52, 52, 6); g.stroke(); });
for (const [nm, ic, c] of [["lantern", "lantern", "#5a4632"], ["matches", "matches", "#d9cdb3"], ["water_bucket", "bucket", "#8b6a48"], ["record_page", "page", "#e9dfc8"], ["van_key", "key", "#C9A24B"], ["film_roll", "film", "#3a3a40"], ["first_aid_kit", "kit", "#c9a99a"]]) add(`item_${nm}`, 40, 40, (g) => UI.icon(g, ic, 2, 2, 36, c, COL.line, 2));
// 7 lantern (light) level: lantern token + small meter
add("lantern_token", 32, 32, (g) => { UI.badge(g, 16, 16, 15); UI.icon(g, "paperLantern", 5, 4, 22, "#d98f6a", COL.line, 2.2); });
add("light_meter_frame", 120, 20, (g) => { UI.rr(g, 1, 1, 118, 18, 9); g.fillStyle = UI.rgba(COL.dark, 0.7); g.fill(); g.strokeStyle = UI.rgba(COL.cream, 0.6); g.lineWidth = 1.4; g.stroke(); });
add("light_meter_fill", 120, 20, (g) => { UI.rr(g, 4, 4, 112, 12, 6); const gr = g.createLinearGradient(0, 0, 120, 0); gr.addColorStop(0, "#e08a3a"); gr.addColorStop(1, "#f2d38a"); g.fillStyle = gr; g.fill(); });
// 8 location banner + icons
add("location_banner", 360, 64, (g) => UI.ribbon(g, 360, 64, "#2a241e", true));
for (const [nm, ic, c] of [["entrance", "van", "#e9e4d6"], ["tea_shop", "teaCup", "#e9dfc8"], ["square", "loudspeaker", "#b9b9b4"], ["record_office", "page", "#e9dfc8"], ["old_building", "archDoor", "#a87458"], ["well", "well", "#a87458"], ["river_path", "river", "#5f8a90"], ["forest_edge", "tree", "#55703a"]]) add(`location_${nm}`, 32, 32, (g) => UI.icon(g, ic, 0, 0, 32, c, COL.line, 2));
// 9 world markers
for (const [nm, ic, c] of [["footprint", "feet", "rgba(60,80,90,0.9)"], ["wet_trace", "wet", "#5f8a90"], ["something_happened", "mark", "#C9A24B"], ["witness", "witness", "#e9e2c8"]]) add(`marker_${nm}`, 32, 32, (g) => { UI.glow(g, 16, 16, 16, "#000000", 0.35); UI.icon(g, ic, 2, 2, 28, c, UI.rgba(COL.cream, 0.85), 1.8); });
// 10 screen overlays
add("overlay_vignette_dark", 1280, 720, (g) => UI.vignette(g, 1280, 720, "#08060a", 0.92, 0.3), { scales: SC });
add("overlay_danger_heartbeat", 1280, 720, (g, i) => UI.vignette(g, 1280, 720, "#9C3B32", [0.25, 0.6, 0.35, 0.5][i], 0.38), { scales: SC, frames: 4 });
add("overlay_being_caught", 1280, 720, (g) => { UI.vignette(g, 1280, 720, "#4a0f0c", 0.85, 0.3); g.strokeStyle = UI.rgba(COL.red, 0.7); g.lineWidth = 10; g.strokeRect(5, 5, 1270, 710); g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${UI.h2(i, 2, 2)})`; g.fillRect(UI.h2(i, 3, 2) * 1280, UI.h2(i, 4, 2) < 0.5 ? UI.h2(i, 5, 2) * 14 : 706 + UI.h2(i, 5, 2) * 14, 6, 3); } }, { scales: SC });
add("overlay_you_are_lost", 1280, 720, (g) => { g.fillStyle = "rgba(170,150,115,0.35)"; g.fillRect(0, 0, 1280, 720); UI.vignette(g, 1280, 720, "#3a2e22", 0.75, 0.35); g.strokeStyle = "rgba(237,227,207,0.85)"; g.lineWidth = 28; g.strokeRect(14, 14, 1252, 692); UI.corners(g, 28, 28, 1224, 664, 40, COL.dark, 0.8); for (let i = 0; i < 5; i++) { g.strokeStyle = "rgba(120,90,50,0.15)"; g.lineWidth = 2; g.beginPath(); g.ellipse(200 + UI.h2(i, 1, 4) * 900, 100 + UI.h2(i, 2, 4) * 500, 80 + UI.h2(i, 3, 4) * 120, 50 + UI.h2(i, 4, 4) * 60, 0, 0, 7); g.stroke(); } }, { scales: SC });
// 11 teammate markers
add("teammate_arrow", 32, 32, (g) => { g.save(); g.translate(16, 16); g.fillStyle = COL.cream; g.strokeStyle = COL.line; g.lineWidth = 1.6; g.beginPath(); g.moveTo(12, 0); g.lineTo(-8, -10); g.lineTo(-4, 0); g.lineTo(-8, 10); g.closePath(); g.fill(); g.stroke(); g.restore(); });
add("teammate_arrow_help", 32, 32, (g, i) => { UI.glow(g, 16, 16, 16, COL.red, i ? 0.6 : 0.25); g.save(); g.translate(16, 16); g.fillStyle = COL.red; g.strokeStyle = COL.line; g.lineWidth = 1.6; g.beginPath(); g.moveTo(12, 0); g.lineTo(-8, -10); g.lineTo(-4, 0); g.lineTo(-8, 10); g.closePath(); g.fill(); g.stroke(); g.restore(); }, { frames: 2 });
// 12 ghost only
add("ghost_transform_button", 64, 64, (g) => UI.abilityIcon(g, 64, "transform", "#8c7a5b"));
add("ghost_catch_token_available", 48, 48, (g) => { UI.badge(g, 24, 24, 22); UI.glow(g, 24, 24, 20, COL.red, 0.3); UI.icon(g, "handCatch", 10, 9, 28, "#b8a98a", COL.line, 2); });
add("ghost_catch_token_used", 48, 48, (g) => { UI.badge(g, 24, 24, 22, "disabled"); g.globalAlpha = 0.4; UI.icon(g, "handCatch", 10, 9, 28, "#8f8573", COL.line, 2); g.globalAlpha = 1; g.strokeStyle = UI.rgba(COL.cream, 0.5); g.lineWidth = 2; g.beginPath(); g.moveTo(12, 36); g.lineTo(36, 12); g.stroke(); });
add("ghost_body_missing_warning", 32, 32, (g) => UI.icon(g, "bodyMissing", 0, 0, 32, COL.red, UI.rgba(COL.cream, 0.85), 2));
// 13 spectators
for (const s of ["normal", "hover"]) { add(`spectate_prev_${s}`, 48, 48, (g) => { UI.badge(g, 24, 24, 22, s); UI.icon(g, "arrowL", 10, 10, 28, COL.cream, COL.line, 2); }); add(`spectate_next_${s}`, 48, 48, (g) => { UI.badge(g, 24, 24, 22, s); UI.icon(g, "arrowR", 10, 10, 28, COL.cream, COL.line, 2); }); }
add("spectating_eye", 32, 32, (g) => UI.icon(g, "eye", 0, 0, 32, "#cfc3aa", COL.line, 2));
// ---- mockups ----
const dr = (g, name, x, y) => { const p = P.find((q) => q.name === name); g.save(); g.translate(x, y); p.draw(g, 0, p.frames || 1, 1); g.restore(); };
UI.nightScene = (g, who = "htet", ghost = false) => UI.villageScene(g, 1280, 720, { night: 0.9, waterRow: 9, pathCol: 11,
  props: [["house_body", 80, 40], ["well", 900, 260], ["tree_small_trunk_1", 1120, 200], ["lantern_post", 560, 140], ["lantern_lamp", 604, 170], ["reeds_1", 300, 560], ["rock_2", 760, 470]],
  chars: [[ghost ? "ghost" : who, 620, 300, "down"]], top: [["house_roof", 80, 40], ["tree_small_canopy_1", 1064, 90]], lights: [[700, 440, 150, 0.95], [628, 190, 110, 0.8]] });
const hudCommon = (g) => { dr(g, "moon_arc_track", 480, 8); dr(g, "moon", 560, 40); for (let i = 0; i < 4; i++) dr(g, i < 2 ? "night_pip_used" : "night_pip_empty", 600 + i * 22, 110); };
add("night_hud_mockup", 1280, 720, (g) => {
  UI.nightScene(g, "htet"); dr(g, "overlay_vignette_dark", 0, 0); hudCommon(g);
  dr(g, "objectives_panel", 20, 20); for (let i = 0; i < 3; i++) { dr(g, ["checkbox_done", "checkbox_empty", "checkbox_failed"][i], 36, 44 + i * 36); UI.bars(g, 70, 52 + i * 36, 170, 1, UI.rgba(COL.cream, 0.4)); }
  dr(g, "ability_htet_before_after", 1180, 610); dr(g, "ability_frame", 1176, 606); dr(g, "ability_htet_passive_field_notes", 1130, 640);
  dr(g, "interact_key_bubble", 716, 340); dr(g, "hold_ring_empty", 704, 328); g.save(); g.beginPath(); g.moveTo(740, 364); g.arc(740, 364, 40, -1.57, 1.2); g.closePath(); g.clip(); dr(g, "hold_ring_fill", 704, 328); g.restore();
  for (let i = 0; i < 3; i++) dr(g, i === 0 ? "item_slot_selected" : "item_slot", 520 + i * 64, 640); dr(g, "item_lantern", 528, 648); dr(g, "item_film_roll", 592, 648);
  dr(g, "lantern_token", 20, 190); dr(g, "light_meter_frame", 60, 196); g.save(); g.beginPath(); g.rect(60, 196, 80, 20); g.clip(); dr(g, "light_meter_fill", 60, 196); g.restore();
  dr(g, "teammate_arrow", 1240, 340); dr(g, "teammate_arrow_help", 20, 420);
}, { scales: [["", 1]] });
add("night_hud_mockup_ghost", 1280, 720, (g) => {
  UI.nightScene(g, "htet", true); dr(g, "overlay_vignette_dark", 0, 0); hudCommon(g);
  dr(g, "ghost_transform_button", 1184, 614); dr(g, "ability_frame", 1180, 610); g.save(); g.beginPath(); g.moveTo(1216, 646); g.arc(1216, 646, 40, -1.57, 0.5); g.closePath(); g.clip(); dr(g, "ability_cooldown_mask", 1180, 610); g.restore();
  dr(g, "ghost_catch_token_available", 1120, 626); dr(g, "ghost_body_missing_warning", 1130, 580);
  dr(g, "objectives_panel", 20, 20); for (let i = 0; i < 2; i++) { dr(g, "checkbox_empty", 36, 44 + i * 36); UI.bars(g, 70, 52 + i * 36, 170, 1, UI.rgba(COL.cream, 0.4)); }
}, { scales: [["", 1]] });
})();
