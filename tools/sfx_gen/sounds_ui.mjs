// Phase stingers, vote screen, night HUD and general UI (all stereo, non-positional).
import * as D from "./dsp.mjs";
import * as E from "./elements.mjs";
const { SR, TAU, S, zeros, rr, ri, rnd, add, addAt, nrm, mtof } = D;

const stw = (x, wet = 0.15, room = 0.6, tail = 0.8) => D.reverb(D.pad(x, tail), null, { room, damp: 0.5, wet, width: 1 });
const woodTick = (f = 2200, a = 1) => { const o = E.knock([[f, 0.012, 1], [f * 1.55, 0.008, 0.6], [f * 2.3, 0.005, 0.35]], { exc: 0.0004 }); add(o, E.thump(0.04, f / 6, f / 10, 0.006), 0, 0.3); return D.mul(o, a); };
const pageTurn = (dur = 0.55, heavy = 1) => {
  const o = zeros(S(dur + 0.1));
  add(o, D.mul(D.bp(D.white(S(dur)), (t) => 1200 + 2500 * t / dur, 0.7), (t) => 0.35 * Math.pow(Math.sin(Math.PI * t / dur), 1.5)));
  add(o, D.mul(E.paper(dur, { density: 90, amp: (t) => Math.sin(Math.PI * t / dur) }), 0.5));
  addAt(o, nrm(D.lp(E.noiseHit(0.05, 0.008), 2500)), dur * 0.85, 0.5 * heavy); // page lands
  return o;
};

// ======================= PHASE =======================
const nightFalls = () => {
  const dur = 6, n = S(dur), s = D.st(n), sw = (t) => Math.sin(Math.PI * Math.min(1, t / 4.5)) * Math.min(1, (dur - t) / 1.5);
  for (const [f, a, p] of [[49, 0.3, -0.2], [73.5, 0.15, 0.2], [98.3, 0.08, 0], [146.8, 0.03, 0.3]]) D.place(s, D.mul(D.osc(n, f), (t) => a * sw(t)), 0, 1, p);
  for (const [ch, ph] of [["L", 0], ["R", 1]]) add(s[ch], D.mul(D.lp(D.pink(n), (t) => 200 + 900 * sw(t)), (t) => 0.25 * sw(t) * (0.8 + 0.2 * Math.sin(t * 3 + ph))));
  add(s.L, D.mul(E.whoosh(2.5, 2500, 400, 0.8), 0.1)); add(s.R, D.mul(E.whoosh(2.5, 2200, 350, 0.8), 0.1));
  const rise = (t) => Math.min(1, Math.max(0, (t - 1.5) / 3)) * Math.min(1, (dur - t) / 1.2);
  for (const [f, pr, pu, gap, p] of [[4300, 30, 3, 0.5, -0.6], [4800, 26, 4, 0.7, 0.5], [5300, 42, 2, 0.35, 0.1]]) D.place(s, D.mul(E.crickets(n, { f, pulseRate: pr, pulses: pu, gap }), (t) => 0.06 * rise(t)), 0, 1, p);
  return D.reverbSt(D.stMap(s, (x) => D.pad(x, 1)), { room: 0.85, wet: 0.2 });
};
const morning = () => {
  const dur = 7, n = S(dur), s = D.st(n), out = (t) => Math.max(0, 1 - t / 3.5), inn = (t) => Math.min(1, Math.max(0, (t - 1.5) / 2.5)) * Math.min(1, (dur - t) / 1.2);
  for (const [f, a] of [[55, 0.2], [55.6, 0.2], [82.4, 0.08]]) { const x = D.mul(D.osc(n, f), (t) => a * out(t)); add(s.L, x); add(s.R, x); }
  for (const [f, p] of [[4300, -0.6], [4800, 0.5]]) D.place(s, D.mul(E.crickets(n, { f, pulseRate: 30, pulses: 3, gap: 0.6 }), (t) => 0.05 * out(t)), 0, 1, p);
  D.place(s, D.mul(E.padChord(dur, [mtof(62), mtof(66), mtof(69), mtof(74)], { att: 0.1, rel: 0.1, bright: 0.3 }), (t) => 0.03 * inn(t)), 0, 1, 0);
  for (const [ch, ph] of [["L", 0], ["R", 2]]) add(s[ch], D.mul(D.lp(D.pink(n), 700), (t) => 0.12 * (0.4 + 0.6 * inn(t)) * (0.8 + 0.2 * Math.sin(t + ph))));
  for (let t = 2.2; t < dur - 1.2; t += rr(0.5, 1.2)) { const p = rr(-0.8, 0.8), k = ri(2, 5), f0 = rr(5200, 7000); for (let j = 0; j < k; j++) D.placeAt(s, E.birdChip(f0, f0 * 0.62, 0.045), t + j * 0.11, 0.05, p); }
  D.placeAt(s, E.birdWhistle([[1800, 2300, 0.1], [2300, 2100, 0.12], [2600, 1900, 0.18]]), 3.6, 0.05, -0.5);
  return D.reverbSt(D.stMap(s, (x) => D.pad(x, 1)), { room: 0.75, wet: 0.15 });
};
const discussionStart = () => {
  const o = zeros(S(2.8));
  add(o, pageTurn(0.6, 1.2), 0, 0.9);
  addAt(o, E.padChord(2.2, [110, 164.8], { att: 0.08, rel: 1.8, bright: 0.4 }), 0.45, 0.12);
  addAt(o, E.thump(0.5, 90, 55, 0.12), 0.48, 0.4);
  return stw(o, 0.15, 0.7, 1.0);
};
const lastTick = (v) => { const fs = [2300, 1900, 2600]; return stw(woodTick(fs[v - 1] * rr(0.98, 1.02)), 0.06, 0.3, 0.25); };

export const phase = [
  { name: "ph_night_falls", desc: "Night falls stinger: low swell, dusk air, crickets rising", gen: nightFalls, vol: -3 },
  { name: "ph_morning_arrives", desc: "Morning arrives: night drone and crickets fade into soft birds and warm pad", gen: morning, vol: -3 },
  { name: "ph_discussion_start", desc: "Discussion starts: album page turn plus a low soft tone", gen: discussionStart, vol: -3 },
  ...[1, 2, 3].map((v) => ({ name: `ph_last10_tick_0${v}`, desc: `Last 10 seconds of a phase: wooden clock tick, variation ${v} (alternate them)`, gen: () => lastTick(v), peak: -4, vol: -4, bus: "UI" })),
].map((d) => ({ cat: "phase", ch: 2, loop: false, pos: false, vol: -3, bus: "SFX", peak: -1, ...d }));

// ======================= VOTE UI =======================
const hover = () => stw(woodTick(rr(3200, 3400), 1), 0.04, 0.3, 0.15);
const select = () => { const o = zeros(S(0.5)); add(o, woodTick(1800)); addAt(o, E.mallet(mtof(76), 0.4, { tau: 0.15, hard: 0.2 }), 0.005, 0.25); return stw(o, 0.08, 0.4, 0.3); };
const voteCast = () => {
  const o = zeros(S(1.0));
  add(o, D.mul(D.bp(D.white(S(0.3)), (t) => 2000 + 3000 * t, 0.8), (t) => 0.3 * Math.sin(Math.PI * t / 0.3))); // slide into envelope
  add(o, D.mul(E.paper(0.3, { density: 120 }), 0.4));
  addAt(o, nrm(D.mul(D.bp(D.white(S(0.12)), 3500, 1), (t) => Math.exp(-t * 25))), 0.32, 0.4); // flap folds
  addAt(o, E.thump(0.2, 140, 80, 0.035), 0.45, 0.7); addAt(o, nrm(D.lp(E.noiseHit(0.08, 0.012), 1500)), 0.45, 0.5); // pressed shut
  addAt(o, nrm(D.mul(D.bp(D.white(S(0.25)), 2500, 0.7), (t) => Math.sin(Math.PI * t / 0.25))), 0.55, 0.15); // thumb rubs seal
  return stw(o, 0.08, 0.4, 0.4);
};
const flip = () => { const o = zeros(S(0.4)); const d = rr(0.14, 0.2); add(o, D.mul(D.bp(D.white(S(d)), (t) => 1500 + 4000 * t / d, 0.8), (t) => 0.4 * Math.pow(t / d, 1.5))); addAt(o, nrm(D.add(D.hp(E.noiseHit(0.03, 0.004), 1500), E.thump(0.04, 300, 180, 0.008), 0, 0.5)), d, 0.8); return stw(o, 0.06, 0.4, 0.3); };
const stamp = () => {
  const o = zeros(S(1.2));
  add(o, nrm(E.whoosh(0.08, 500, 1500, 1)), 0, 0.15);
  addAt(o, E.thump(0.5, 120, 52, 0.1), 0.08, 1); addAt(o, nrm(D.lp(E.noiseHit(0.15, 0.02), 2000)), 0.08, 0.6);
  addAt(o, E.knock(E.woodModes(150, 0.12), { lpF: 2500 }), 0.08, 0.6); addAt(o, nrm(D.hp(E.noiseHit(0.05, 0.006), 2500)), 0.08, 0.3);
  return stw(o, 0.15, 0.6, 1.0);
};
const roleTraveler = () => {
  const o = zeros(S(3.2));
  [[60, 0], [64, 0.12], [67, 0.24], [74, 0.36], [76, 0.5]].forEach(([m, t]) => addAt(o, E.pluck(mtof(m), 2.4, { tau: 1.1, bright: 0.5 }), t, 0.3));
  addAt(o, E.padChord(3, [mtof(48), mtof(55), mtof(64)], { att: 0.6, rel: 1.6, bright: 0.3 }), 0, 0.05);
  return stw(D.lp(o, 6000), 0.22, 0.75, 1.2);
};
const roleGhost = () => {
  const dur = 3.4, n = S(dur), o = zeros(n);
  const sw = D.reverse(D.reverbMono(D.pad(D.add(D.lp(E.noiseHit(0.4, 0.06), 1500), E.bubble(300, 0.4, 0.15), 0, 0.5), 1.6), { room: 0.9, wet: 0.8 }));
  add(o, nrm(sw), 0, 0.5); const at = sw.length / SR;
  const cl = zeros(n); for (const m of [40, 41, 47, 52]) add(cl, D.mul(D.osc(n, (t) => mtof(m) * (1 - 0.01 * t), "saw"), 0.15));
  addAt(o, D.mul(D.lp(cl, (t) => 300 + 900 * Math.exp(-t * 1.5)), (t) => Math.min(1, t / 0.02) * Math.exp(-t * 0.9)), at, 0.9);
  addAt(o, E.thump(0.8, 90, 38, 0.2), at, 0.8);
  add(o, D.mul(E.crackle(n, 300, 6, 0.5), (t) => 0.3 * Math.min(1, t / 1)));
  return stw(D.fadeOut(o, 0.4), 0.2, 0.85, 1.2);
};
const voteFailed = () => {
  const o = zeros(S(1.8));
  addAt(o, E.pluck(mtof(57), 1.2, { tau: 0.5, bright: 0.25 }), 0, 0.4); addAt(o, E.pluck(mtof(56), 1.4, { tau: 0.6, bright: 0.2 }), 0.25, 0.4);
  addAt(o, E.pluck(mtof(50), 1.4, { tau: 0.6, bright: 0.2 }), 0.5, 0.4); addAt(o, E.thump(0.5, 80, 45, 0.12), 0.5, 0.35);
  return stw(D.lp(o, 2000), 0.15, 0.6, 1.0);
};
const travelersWin = () => {
  const o = zeros(S(5.0)), seq = [62, 64, 66, 69, 71, 74, 76, 78]; // D major pentatonic run
  seq.forEach((m, k) => addAt(o, E.pluck(mtof(m), 2.2, { tau: 1.0, bright: 0.55, body: 0.1 }), k * 0.13, 0.25));
  [[50, 0], [57, 0.02], [66, 0.04], [69, 0.06], [74, 0.08]].forEach(([m, d]) => addAt(o, E.pluck(mtof(m), 3.5, { tau: 1.6, bright: 0.45 }), 1.15 + d, 0.22));
  addAt(o, E.padChord(4.2, [mtof(50), mtof(57), mtof(62), mtof(66)], { att: 1.0, rel: 1.8, bright: 0.3 }), 0.6, 0.05);
  return stw(D.lp(o, 7000), 0.22, 0.8, 1.5);
};
const ghostWins = () => {
  const dur = 4.6, n = S(dur), o = zeros(n), u = (t) => Math.min(1, t / dur);
  const ch = zeros(n); for (const m of [57, 60, 64, 65]) for (const dt of [-0.004, 0.004]) add(ch, D.mul(D.osc(n, (t) => mtof(m) * (1 + dt) * Math.pow(0.5, u(t) * 0.7), "tri"), 0.12));
  add(o, D.mul(D.lp(ch, (t) => 3000 * Math.pow(0.1, u(t))), (t) => Math.min(1, t / 0.3) * Math.pow(1 - u(t), 0.8)));
  add(o, D.mul(D.osc(n, (t) => 55 * Math.pow(0.7, u(t))), (t) => 0.3 * Math.min(1, t / 0.5) * (1 - u(t))));
  add(o, D.mul(E.crackle(n, 600, 12, 0.6), (t) => 0.35 * u(t)));
  const ws = D.reverbMono(D.pad(D.add(D.lp(E.noiseHit(0.5, 0.12, 0.05), 1200), D.zeros(10)), 1.5), { room: 0.9, wet: 0.6 });
  E.bubbleCloud(ws, 0, 1.2, 25, 200, 900, 0.1, 0.3, 0.1, 0.4, 0.4);
  addAt(o, nrm(ws), 1.6, 0.4);
  return stw(D.fadeOut(o, 0.6), 0.22, 0.85, 1.2);
};
const timerTick = () => stw(woodTick(rr(2700, 2900), 1), 0.04, 0.3, 0.2);

export const voteUi = [
  { name: "vote_hover_tick", desc: "Hovering a portrait", gen: hover, peak: -12, vol: -6, bus: "UI" },
  { name: "vote_select", desc: "Selecting a portrait to vote for", gen: select, peak: -8, vol: -4, bus: "UI" },
  { name: "vote_cast", desc: "Vote cast: paper slid into an envelope and sealed", gen: voteCast, peak: -5, vol: -3, bus: "UI" },
  ...[1, 2, 3].map((v) => ({ name: `vote_reveal_flip_0${v}`, desc: `Vote reveal: one paper flip per vote, variation ${v}`, gen: flip, peak: -5, vol: -3, bus: "UI" })),
  { name: "vote_banished_stamp", desc: "Player banished: heavy rubber stamp on paper", gen: stamp, vol: -2 },
  { name: "vote_role_reveal_traveler", desc: "Banished player was a traveler: warm, hopeful plucks", gen: roleTraveler, vol: -3 },
  { name: "vote_role_reveal_ghost", desc: "Banished player was the ghost: reversed water swell into a dark low cluster", gen: roleGhost, vol: -2 },
  { name: "vote_failed", desc: "Tie / skip / failed vote: muted falling plucks", gen: voteFailed, vol: -3 },
  { name: "vote_travelers_win", desc: "Travelers win stinger (~5 s): pentatonic harp run into a warm chord", gen: travelersWin, vol: -2 },
  { name: "vote_ghost_wins", desc: "Ghost wins stinger (~5 s): chord sinking and muffling into water and crackle", gen: ghostWins, vol: -2 },
  { name: "vote_timer_tick", desc: "Vote timer tick (once per second)", gen: timerTick, peak: -10, vol: -6, bus: "UI" },
].map((d) => ({ cat: "vote_ui", ch: 2, loop: false, pos: false, vol: -3, bus: "SFX", peak: -1, ...d }));

// ======================= NIGHT UI =======================
const holdRingLoop = () => {
  const L = 2, n = S(L), F = (f) => D.fitF(f, L), s = D.st(n);
  for (const [f, a, p] of [[440, 0.3, -0.3], [442, 0.3, 0.3], [660, 0.12, 0], [880, 0.05, 0]]) D.place(s, D.mul(D.osc(n, F(f)), (t) => a * (0.75 + 0.25 * Math.sin(TAU * F(8) * t))), 0, 1, p);
  const nz = D.loopify(D.mul(D.bp(D.white(n + S(0.4)), 2500, 1), 0.08), S(0.4)); add(s.L, nz); add(s.R, nz);
  return D.periodicSt(s, (x) => D.reverbSt(x, { room: 0.4, wet: 0.08 }));
};
const abilityReady = () => { const o = zeros(S(1.0)); addAt(o, E.mallet(mtof(76), 0.8, { tau: 0.35, hard: 0.3 }), 0, 0.4); addAt(o, E.mallet(mtof(83), 0.8, { tau: 0.4, hard: 0.3 }), 0.09, 0.4); return stw(o, 0.15, 0.5, 0.5); };
const denied = () => { const o = zeros(S(0.5)); for (const t of [0, 0.11]) { addAt(o, D.lp(E.tone(150, 0.12, { type: "sqr", att: 0.002, tau: 0.04 }), 700), t, 0.6); addAt(o, nrm(D.lp(E.noiseHit(0.05, 0.01), 600)), t, 0.2); } return stw(o, 0.05, 0.3, 0.2); };
const slotSelect = () => { const o = zeros(S(0.3)); add(o, woodTick(2500)); addAt(o, E.mallet(mtof(81), 0.25, { tau: 0.08, hard: 0.1 }), 0.01, 0.15); return stw(o, 0.05, 0.3, 0.2); };
const helpAlert = () => { const o = zeros(S(1.0)); for (let k = 0; k < 3; k++) { const x = D.mul(D.lp(D.osc(S(0.13), 740, "sqr"), 2200), (t) => Math.min(1, t / 0.005) * Math.exp(-t * 12) * (0.7 + 0.3 * Math.sin(TAU * 30 * t))); addAt(o, x, k * 0.16, 0.5); addAt(o, D.mul(D.osc(S(0.13), 1110), (t) => 0.15 * Math.exp(-t * 15)), k * 0.16); } return stw(o, 0.12, 0.5, 0.5); };
const clueFound = () => { const o = zeros(S(1.4)); [[72, 0], [79, 0.08], [84, 0.16]].forEach(([m, t]) => addAt(o, E.pluck(mtof(m), 1.1, { tau: 0.5, bright: 0.5 }), t, 0.3)); add(o, D.mul(E.paper(0.3, { density: 120 }), 0.25)); return stw(o, 0.2, 0.6, 0.8); };

export const nightUi = [
  { name: "nui_hold_ring_loop", desc: "Hold-to-interact ring progress (loop; raise pitch_scale 1.0 to 1.3 with progress)", gen: holdRingLoop, loop: true, peak: -10, vol: -8 },
  { name: "nui_ability_ready", desc: "Ability ready again", gen: abilityReady, peak: -6 },
  { name: "nui_ability_cooldown_denied", desc: "Ability on cooldown / action denied", gen: denied, peak: -8 },
  { name: "nui_item_slot_select", desc: "Item slot selected", gen: slotSelect, peak: -10 },
  { name: "nui_teammate_help_alert", desc: "Teammate needs help (being caught nearby)", gen: helpAlert, peak: -3, vol: -2 },
  { name: "nui_clue_found", desc: "Clue / trace found", gen: clueFound, peak: -5 },
].map((d) => ({ cat: "night_ui", ch: 2, loop: false, pos: false, vol: -4, bus: "UI", peak: -6, ...d }));

// ======================= UI =======================
const btn = () => stw(woodTick(2000), 0.05, 0.3, 0.2);
const back = () => { const o = zeros(S(0.35)); add(o, woodTick(1700)); addAt(o, D.mul(D.osc(S(0.12), (t) => 660 - 1800 * t), (t) => 0.2 * Math.exp(-t * 25)), 0.02); return stw(o, 0.05, 0.3, 0.2); };
const err = () => { const o = zeros(S(0.45)); for (const t of [0, 0.13]) addAt(o, D.lp(E.tone(185, 0.1, { type: "sqr", att: 0.003, tau: 0.05 }), 900), t, 0.6); return stw(o, 0.05, 0.3, 0.2); };
const chatPop = () => { const n = S(0.12); const x = D.mul(D.osc(n, (t) => 500 + 800 * Math.min(1, t / 0.07)), (t) => Math.sin(Math.PI * Math.min(1, t / 0.09)) * Math.exp(-t * 10)); return stw(x, 0.06, 0.3, 0.25); };
const qcSend = () => { const o = zeros(S(0.45)); add(o, nrm(E.whoosh(0.18, 800, 3000, 1)), 0, 0.25); addAt(o, D.mul(D.osc(S(0.1), (t) => 700 + 900 * t / 0.1), (t) => Math.sin(Math.PI * t / 0.1) * 0.5), 0.12); return stw(o, 0.06, 0.3, 0.25); };
const uiHover = () => stw(woodTick(3600, 1), 0.03, 0.3, 0.1);

export const ui = [
  { name: "ui_button_click", desc: "Menu button click", gen: btn },
  { name: "ui_hover", desc: "Menu hover (very soft)", gen: uiHover, peak: -14 },
  { name: "ui_back_cancel", desc: "Back / cancel", gen: back },
  { name: "ui_error", desc: "Error / not allowed", gen: err },
  { name: "ui_chat_message_pop", desc: "Incoming chat message", gen: chatPop },
  { name: "ui_quickchat_send", desc: "Quick-chat phrase sent", gen: qcSend },
].map((d) => ({ cat: "ui", ch: 2, loop: false, pos: false, vol: -6, bus: "UI", peak: -9, ...d }));
