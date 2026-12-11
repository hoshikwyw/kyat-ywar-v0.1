// Interactions, character abilities and ghost sounds.
import * as D from "./dsp.mjs";
import * as E from "./elements.mjs";
const { SR, TAU, S, zeros, rr, ri, rnd, add, addAt, nrm, logr, mtof } = D;

const roomy = (x, wet = 0.08, room = 0.4) => D.reverbMono(D.pad(x, 0.4), { room, damp: 0.6, wet });
const toSt = (x, wet = 0.15, room = 0.6) => D.reverb(D.pad(x, 0.8), null, { room, damp: 0.5, wet, width: 1 });

// ======================= INTERACT =======================
function rummage(dur) {
  const o = zeros(S(dur + 0.2));
  for (let t = 0.01; t < dur; t += rr(0.08, 0.22)) {
    const r = rnd();
    if (r < 0.45) addAt(o, nrm(E.cloth(rr(0.08, 0.2), (tt) => Math.sin(Math.PI * Math.min(1, tt / 0.15)), rr(1200, 2600))), t, rr(0.3, 0.6));
    else if (r < 0.7) addAt(o, nrm(E.paper(rr(0.1, 0.2), { density: 300 })), t, rr(0.25, 0.5));
    else if (r < 0.9) addAt(o, E.knock(E.woodModes(rr(300, 700), rr(0.02, 0.04))), t, rr(0.25, 0.5));
    else addAt(o, E.knock(E.metalModes(rr(1800, 3000), 0.03)), t, rr(0.1, 0.2));
  }
  return roomy(o, 0.05);
}
function doorOpen() {
  const o = zeros(S(2.2));
  addAt(o, E.knock(E.metalModes(rr(1900, 2300), 0.025)), 0, 0.5); // latch
  addAt(o, E.knock(E.woodModes(260, 0.03)), 0.02, 0.4);
  const d = 1.6, f = 380;
  const cr = E.creak(d, (t) => 55 + 230 * Math.sin(Math.PI * Math.min(1, t / 1.1)) * (0.8 + 0.2 * Math.sin(t * 9)) + 30 * Math.sin(t * 23), [[f, 0.02, 1], [f * 2.3, 0.015, 0.7], [f * 4.2, 0.01, 0.45], [f * 7.1, 0.006, 0.25]], { amp: (t) => Math.min(1, t / 0.15) * Math.min(1, (d - t) / 0.3) });
  addAt(o, nrm(cr), 0.15, 0.6);
  addAt(o, D.mul(D.lp(D.white(S(1.5)), 500), (t) => 0.1 * Math.sin(Math.PI * t / 1.5)), 0.2);
  return roomy(o, 0.1, 0.5);
}
function doorClose() {
  const o = zeros(S(1.4)), f = 420;
  addAt(o, nrm(E.creak(0.4, (t) => 200 - 200 * t, [[f, 0.02, 1], [f * 2.3, 0.015, 0.6], [f * 4.2, 0.01, 0.4]], { amp: (t) => Math.sin(Math.PI * t / 0.4) })), 0, 0.35);
  addAt(o, E.thump(0.4, 110, 62, 0.08), 0.42, 0.7);
  addAt(o, E.knock(E.woodModes(120, 0.09), { lpF: 2000 }), 0.42, 0.6);
  addAt(o, nrm(D.lp(E.noiseHit(0.15, 0.03), 1500)), 0.42, 0.3);
  addAt(o, E.knock(E.metalModes(rr(2000, 2400), 0.02)), 0.47, 0.4);
  return roomy(o, 0.12, 0.5);
}
function paperRustle(dur) {
  const k1 = rr(0.2, 0.5) * dur, k2 = rr(0.55, 0.85) * dur;
  return roomy(E.paper(dur, { density: 220, amp: (t) => 0.4 + 0.6 * Math.exp(-Math.pow((t - k1) / 0.08, 2)) + 0.8 * Math.exp(-Math.pow((t - k2) / 0.1, 2)) - 0.4 * Math.max(0, (t - dur + 0.15) / 0.15) }), 0.05);
}
function wellRopeBucket() {
  const o = zeros(S(5.2)), pul = rr(700, 850);
  const squeak = (t, d, rate, a) => addAt(o, nrm(E.creak(d, rate, [[pul, 0.015, 1], [pul * 2.1, 0.01, 0.5], [pul * 3.3, 0.006, 0.3]], { amp: (x) => Math.sin(Math.PI * x / d) })), t, a);
  // rope runs out, pulley spinning faster
  for (let t = 0, k = 0; t < 1.0; k++) { squeak(t, 0.09, (x) => 300 + 300 * x / 0.09, 0.2); t += Math.max(0.06, 0.18 - k * 0.02); }
  addAt(o, D.mul(D.bp(D.white(S(1.05)), 1500, 0.8), (t) => 0.12 * Math.min(1, t / 0.2) * (0.6 + 0.4 * Math.sin(t * 90))), 0);
  // splash far below, with well echo
  const sp = zeros(S(1.2)); add(sp, nrm(D.lp(E.noiseHit(0.3, 0.05, 0.003), 1800)), 0, 0.6); E.bubbleCloud(sp, 0, 0.25, 16, 250, 1200, 0.2, 0.5, 0.1, 0.4, 0.6);
  addAt(o, D.echo(D.pad(D.lp(sp, 2200), 0.8), 0.07, 0.55, 0.8, 1800), 1.1, 0.7);
  // three pulls up
  for (let p = 0; p < 3; p++) {
    const t = 1.9 + p * 0.75;
    squeak(t, 0.45, (x) => 90 + 120 * Math.sin(Math.PI * x / 0.45), 0.35);
    addAt(o, nrm(E.cloth(0.4, (x) => Math.sin(Math.PI * x / 0.4), 900)), t, 0.15);
    E.bubbleCloud(o, t + 0.1, t + 0.6, ri(2, 4), 700, 1800, 0.03, 0.08, 0.2, 0.5, 0.4);
  }
  // bucket set on the stone rim, water sloshes
  addAt(o, E.knock([[310, 0.05, 1], [760, 0.03, 0.6], [1450, 0.02, 0.4]]), 4.25, 0.6);
  addAt(o, E.thump(0.2, 140, 80, 0.04), 4.25, 0.4);
  addAt(o, D.mul(D.lp(D.white(S(0.7)), (t) => 900 - 500 * t), (t) => 0.3 * Math.sin(Math.PI * Math.min(1, t / 0.7)) * (0.6 + 0.4 * Math.sin(t * 25))), 4.28);
  E.bubbleCloud(o, 4.28, 4.8, 8, 400, 1400, 0.05, 0.15, 0.1, 0.4, 0.6);
  return roomy(o, 0.06);
}
function lanternOn() {
  const o = zeros(S(1.8));
  addAt(o, E.knock([[2600, 0.04, 1], [5300, 0.03, 0.5], [7400, 0.02, 0.3]]), 0, 0.25); // glass chimney lifted
  const st = D.mul(D.bp(D.white(S(0.18)), (t) => 2500 + 4000 * t, 1.2), (t) => Math.sin(Math.PI * t / 0.18)); // match strike
  addAt(o, nrm(st), 0.3, 0.5); E.grit(o, 0.3, 0.47, 18, 3000, 8000, 0.1, 0.35);
  const fl = D.mul(D.lp(D.white(S(0.9)), (t) => 400 + 1800 * Math.exp(-t * 6)), (t) => Math.min(1, t / 0.04) * Math.exp(-t * 2.5)); // flare
  addAt(o, nrm(fl), 0.45, 0.7);
  addAt(o, E.thump(0.2, 90, 60, 0.05), 0.45, 0.25);
  addAt(o, E.knock([[2400, 0.04, 1], [5100, 0.03, 0.5], [7300, 0.02, 0.3]]), 1.2, 0.3); // chimney down
  return roomy(o, 0.05);
}
function lanternFlickerLoop() {
  const L = 6, X = 1, n = S(L + X), fl = D.lp(D.white(n), 7);
  const o = D.mul(D.lp(D.white(n), 500), (t, i) => 0.4 * (0.5 + 3 * Math.abs(fl[i])));
  add(o, D.mul(D.hp(D.white(n), 4000), 0.012));
  for (let t = rr(0.2, 0.6); t < L + X; t += rr(0.3, 1.2)) addAt(o, E.click(rr(2500, 6000), 2, 0.001), t, rr(0.05, 0.2));
  return D.loopify(o, S(X));
}
function lanternOff() {
  const o = zeros(S(1.0));
  for (let k = 0; k < 4; k++) addAt(o, E.knock(E.metalModes(rr(3000, 3500), 0.008)), k * 0.06, 0.25);
  addAt(o, nrm(D.mul(D.lp(D.white(S(0.4)), (t) => 1200 - 2500 * t), (t) => Math.min(1, t / 0.02) * Math.exp(-t * 9))), 0.28, 0.7);
  addAt(o, E.knock(E.metalModes(rr(2200, 2600), 0.02)), 0.6, 0.15);
  return roomy(o, 0.05);
}
function itemPickup() {
  const o = zeros(S(0.5));
  addAt(o, nrm(E.cloth(0.12, (t) => Math.sin(Math.PI * t / 0.12), 2000)), 0, 0.5);
  addAt(o, E.knock(E.woodModes(rr(500, 650), 0.03)), 0.08, 0.6);
  addAt(o, E.thump(0.08, 220, 140, 0.015), 0.08, 0.3);
  return roomy(o, 0.04);
}
function objectiveComplete() {
  const o = zeros(S(2.2));
  [[67, 0], [71, 0.07], [74, 0.14], [79, 0.24]].forEach(([m, t]) => addAt(o, E.mallet(mtof(m), 1.6, { tau: 0.6, hard: 0.2 }), t, 0.35));
  addAt(o, E.padChord(1.8, [mtof(55), mtof(62)], { att: 0.15, rel: 1.2, bright: 0.2 }), 0, 0.06);
  return toSt(D.lp(o, 5000), 0.2);
}
function objectiveFailed() {
  const o = zeros(S(1.6));
  addAt(o, E.pluck(mtof(64), 1.0, { tau: 0.35, bright: 0.3 }), 0, 0.5);
  addAt(o, E.pluck(mtof(63), 1.2, { tau: 0.45, bright: 0.25 }), 0.22, 0.5);
  addAt(o, E.pluck(mtof(51), 1.2, { tau: 0.5, bright: 0.2 }), 0.22, 0.35);
  addAt(o, E.thump(0.4, 90, 55, 0.1), 0.22, 0.3);
  return toSt(D.lp(o, 1800), 0.15);
}
function loudspeakerWake() {
  const o = zeros(S(2.6));
  addAt(o, E.knock(E.metalModes(900, 0.02)), 0, 0.5); // switch
  const n = S(2.4);
  const hum = D.mul(D.sat(D.add(D.osc(n, 100, "saw"), D.osc(n, 150, "sqr"), 0, 0.3), 2), (t) => 0.15 * Math.min(1, t / 0.6));
  addAt(o, E.smallSpeaker(D.add(hum, D.mul(E.crackle(n, 400, 8, 0.8), (t) => 0.6 * Math.exp(-t * 0.8)))), 0.1, 0.8);
  addAt(o, D.mul(D.osc(S(0.9), (t) => 1800 + 600 * Math.sin(t * 5)), (t) => 0.05 * Math.sin(Math.PI * t / 0.9)), 1.0); // brief feedback whistle
  return D.fadeOut(roomy(o, 0.2, 0.8), 0.3);
}

export const interact = [
  ...[1, 2, 3].map((v) => ({ name: `int_search_rummage_0${v}`, desc: `Searching / rummaging a spot (cloth, paper, small objects), variation ${v}`, gen: () => rummage(rr(1.1, 1.6)) })),
  { name: "int_door_creak_open", desc: "Wooden door: latch then creak open", gen: doorOpen },
  { name: "int_door_close", desc: "Wooden door: short creak, thud, latch", gen: doorClose },
  ...[1, 2, 3].map((v) => ({ name: `int_paper_rustle_0${v}`, desc: `Paper / file rustle (Record Office, copying the record page), variation ${v}`, gen: () => paperRustle(rr(0.7, 1.1)) })),
  { name: "int_well_rope_bucket", desc: "Well: rope runs out, splash below, three pulls, bucket on rim (Draw water objective)", gen: wellRopeBucket },
  { name: "int_lantern_light_on", desc: "Lantern: chimney up, match strike, flame flare, chimney down", gen: lanternOn },
  { name: "int_lantern_flicker_loop", desc: "Lantern flame flutter (attach to a lit lantern)", loop: true, gen: lanternFlickerLoop, vol: -12 },
  { name: "int_lantern_off", desc: "Lantern: wick wound down, flame snuffed", gen: lanternOff },
  { name: "int_item_pickup", desc: "Picking up an item", gen: itemPickup },
  { name: "int_loudspeaker_wake", desc: "Old village loudspeaker switched on: hum, crackle, brief whistle (Wake the loudspeaker objective)", gen: loudspeakerWake },
  { name: "int_objective_complete", desc: "Objective complete: soft warm mallet chime (stereo, non-positional)", gen: objectiveComplete, ch: 2, pos: false, bus: "UI", vol: -4 },
  { name: "int_objective_failed", desc: "Objective failed / unfinished at dawn: muted falling plucks", gen: objectiveFailed, ch: 2, pos: false, bus: "UI", vol: -4 },
].map((d) => ({ cat: "interact", ch: 1, loop: false, pos: true, vol: -6, bus: "SFX", peak: -1, ...d }));

// ======================= ABILITIES =======================
const htetShutter = () => {
  const o = zeros(S(0.35));
  addAt(o, E.knock(E.metalModes(rr(3800, 4200), 0.012), { exc: 0.0005 }), 0, 0.6);
  addAt(o, nrm(D.hp(E.noiseHit(0.02, 0.002), 3000)), 0, 0.5);
  addAt(o, E.thump(0.06, 380, 220, 0.01), 0.004, 0.5); // mirror slap
  addAt(o, E.knock([[600, 0.015, 1], [1500, 0.01, 0.5]]), 0.004, 0.3);
  addAt(o, E.knock(E.metalModes(rr(3300, 3600), 0.01), { exc: 0.0005 }), 0.045, 0.5); // second curtain
  addAt(o, E.thump(0.05, 320, 200, 0.008), 0.05, 0.35);
  return roomy(o, 0.03);
};
const htetAdvance = () => {
  const o = zeros(S(0.55)), N = 11;
  for (let k = 0; k < N; k++) { const t = 0.02 + 0.3 * Math.pow(k / N, 0.85); addAt(o, E.knock(E.metalModes(rr(4200, 5000), 0.004), { exc: 0.0003 }), t, rr(0.25, 0.4)); }
  addAt(o, D.mul(D.bp(D.white(S(0.33)), 2500, 1.5), (t) => 0.06 * Math.sin(Math.PI * t / 0.33)), 0.02);
  addAt(o, E.knock(E.metalModes(2600, 0.015)), 0.36, 0.7); addAt(o, E.thump(0.05, 300, 200, 0.01), 0.36, 0.3); // lever stop
  addAt(o, E.knock(E.metalModes(3100, 0.01)), 0.45, 0.35); // lever returns
  return roomy(o, 0.03);
};
const htetFlash = () => {
  const o = zeros(S(1.1));
  addAt(o, D.mul(D.osc(S(0.4), (t) => 1800 + 7000 * Math.pow(t / 0.4, 0.7)), (t) => 0.06 * Math.min(1, t / 0.05)), 0);
  addAt(o, nrm(D.hp(E.noiseHit(0.15, 0.018), 900)), 0.4, 0.9);
  addAt(o, E.thump(0.1, 200, 90, 0.02), 0.4, 0.4);
  addAt(o, E.click(5000, 3, 0.002), 0.4, 0.4);
  addAt(o, D.mul(D.osc(S(0.5), (t) => 3000 + 4000 * t), (t) => 0.02 * Math.exp(-t * 6)), 0.45);
  return roomy(o, 0.05);
};
const watchBeep = (two) => { const o = zeros(S(0.3)); addAt(o, E.beep(4096, 0.05, "sqr", 9000), 0, 0.5); if (two) addAt(o, E.beep(4096, 0.05, "sqr", 9000), 0.1, 0.5); return D.hp(o, 1200); };
const steadyHands = () => {
  const o = zeros(S(4.6));
  let t = 0; const bpms = [112, 104, 95, 86, 78, 70, 64];
  bpms.forEach((b, k) => { addAt(o, E.heartbeat(0.9 - k * 0.07, 50, 0.25 + k * 0.012), t); t += 60 / b; });
  addAt(o, E.padChord(3.6, [mtof(57), mtof(64), mtof(69), mtof(73)], { att: 1.4, rel: 1.6, bright: 0.25 }), 0.8, 0.05);
  addAt(o, D.mul(D.lp(D.pink(S(4)), 800), (t) => 0.1 * Math.sin(Math.PI * t / 4)), 0.2);
  return roomy(o, 0.08, 0.6);
};
const steadyBlock = () => {
  const o = zeros(S(1.3));
  addAt(o, E.thump(0.4, 120, 60, 0.09), 0, 0.8);
  addAt(o, nrm(D.lp(E.noiseHit(0.2, 0.04), 700)), 0, 0.4);
  addAt(o, E.padChord(1.1, [mtof(64), mtof(71)], { att: 0.05, rel: 0.9, bright: 0.3 }), 0.02, 0.12);
  return roomy(o, 0.1, 0.5);
};
const torchClick = (on) => {
  const o = zeros(S(0.2));
  addAt(o, D.lp(E.knock([[on ? 1700 : 1950, 0.008, 1], [on ? 2900 : 3300, 0.006, 0.5], [4800, 0.004, 0.25]], { exc: 0.0006 }), 4000), 0, 0.7);
  addAt(o, E.thump(0.05, 240, 150, 0.008), 0, 0.4);
  addAt(o, D.lp(E.knock([[on ? 1500 : 1700, 0.006, 1], [2700, 0.004, 0.4]], { exc: 0.0006 }), 3500), on ? 0.05 : 0.04, 0.35);
  return o;
};
const torchHumLoop = () => {
  const L = 3, n = S(L), F = (f) => D.fitF(f, L);
  const o = zeros(n);
  add(o, D.mul(D.osc(n, F(100)), 0.25)); add(o, D.mul(D.osc(n, F(200)), 0.12)); add(o, D.mul(D.osc(n, F(300)), 0.05));
  add(o, D.mul(D.bp(D.osc(n, F(100), "saw"), 2800, 2), (t) => 0.04 * (0.7 + 0.3 * Math.sin(TAU * F(3) * t))));
  const nz = D.loopify(D.mul(D.bp(D.white(n + S(0.5)), 5000, 0.8), 0.02), S(0.5));
  add(o, nz);
  return o;
};
const knuckleTaps = () => {
  const o = zeros(S(0.45));
  for (const [t, a] of [[0, 1], [rr(0.14, 0.17), 0.85]]) {
    addAt(o, E.thump(0.08, rr(170, 200), rr(110, 130), 0.018), t, 0.6 * a);
    addAt(o, nrm(D.lp(E.noiseHit(0.05, 0.008), 1400)), t, 0.5 * a);
    addAt(o, nrm(D.bp(E.noiseHit(0.05, 0.01), 2200, 1)), t + 0.003, 0.15 * a);
  }
  return o;
};
const zawHeadlights = () => {
  const o = zeros(S(1.4));
  add(o, torchClick(true));
  const n = S(1.2);
  addAt(o, D.mul(D.add(D.osc(n, 100), D.osc(n, 200), 0, 0.5), (t) => 0.12 * Math.min(1, t / 0.15) * Math.exp(-t * 1.5)), 0.08);
  addAt(o, D.mul(D.bp(D.white(n), (t) => 800 + 3000 * t, 1), (t) => 0.25 * Math.sin(Math.PI * Math.min(1, t / 1.2)) * Math.exp(-t)), 0.08);
  return roomy(o, 0.06);
};
const meterSpeaker = (x) => E.smallSpeaker(x, 500, 5000, 1.4);
const signalSweep = () => {
  const dur = 3.6, n = S(dur), o = zeros(n);
  const q = (t) => Math.min(1, t / dur); // signal quality rises
  const st = D.mul(D.bp(D.white(n), (t) => 1500 + 1500 * Math.sin(t * 13), 0.8), (t) => 0.35 * (1 - 0.75 * q(t)) * (0.6 + 0.4 * Math.sin(t * 31)));
  add(o, st); add(o, D.mul(E.crackle(n, 300, 6, 0.6), (t) => 0.5 * (1 - 0.8 * q(t))));
  for (let t = 0.15; t < dur - 0.1;) { const k = q(t); addAt(o, E.beep(700 + 1100 * k, 0.05 + 0.03 * k, "sqr", 5000), t, 0.2 + 0.25 * k); t += 0.5 - 0.38 * k; }
  return meterSpeaker(o);
};
const meterBeep = (f, staticAmt) => { const o = zeros(S(0.35)); add(o, D.mul(D.bp(D.white(S(0.35)), 1800, 0.8), (t) => staticAmt * Math.exp(-t * 6))); addAt(o, E.beep(f, 0.09, "sqr", 5000), 0.01, 0.5); return meterSpeaker(o); };
const meterStaticLoop = () => { const L = 4, X = 0.5, n = S(L + X); const o = D.mul(D.bp(D.white(n), (t) => 1800 + 900 * Math.sin(t * 7), 0.7), (t) => 0.3 * (0.7 + 0.3 * Math.sin(t * 23))); add(o, E.crackle(n, 120, 3, 0.5)); return meterSpeaker(D.loopify(o, S(X))); };
const ratchet = () => {
  const o = zeros(S(1.7));
  for (let s = 0; s < 3; s++) {
    const t0 = s * 0.5;
    for (let k = 0; k < 12; k++) addAt(o, E.knock(E.metalModes(rr(3400, 3900), 0.006), { exc: 0.0003 }), t0 + k * 0.022 * rr(0.9, 1.1), rr(0.3, 0.45));
    addAt(o, E.knock(E.metalModes(rr(1500, 1700), 0.03)), t0 + 0.3, 0.2); // return stroke tick
  }
  return roomy(o, 0.04);
};
const repairClicks = () => {
  const o = zeros(S(1.5));
  for (let t = 0.02; t < 1.1; t += rr(0.08, 0.2)) addAt(o, E.knock(E.metalModes(rr(2000, 4500), rr(0.006, 0.02)), { exc: 0.0004 }), t, rr(0.25, 0.6));
  addAt(o, E.knock([[1200, 0.01, 1], [2600, 0.008, 0.5]], { exc: 0.0005 }), 1.2, 0.9); addAt(o, E.thump(0.05, 300, 200, 0.008), 1.2, 0.4); // snap-fit
  return roomy(o, 0.04);
};
const restorePower = () => {
  const o = zeros(S(1.8)), n = S(1.5);
  addAt(o, E.knock(E.metalModes(700, 0.03)), 0, 0.6); addAt(o, E.thump(0.1, 160, 90, 0.02), 0, 0.5); // relay clunk
  const hum = D.mul(D.add(D.osc(n, (t) => 100 * Math.min(1, 0.4 + t * 1.5), "saw"), D.osc(n, 50), 0, 1), (t) => 0.2 * Math.min(1, t / 0.3));
  addAt(o, D.lp(hum, 1200), 0.05);
  addAt(o, E.buzz(0.5, 100, { stutter: 0.55 }), 0.1, 0.3);
  return roomy(o, 0.06);
};
const jamWedge = () => { const o = zeros(S(0.9)); for (const [t, a] of [[0, 0.8], [0.32, 1]]) { addAt(o, E.knock(E.woodModes(rr(380, 430), 0.05)), t, a); addAt(o, E.thump(0.1, 180, 100, 0.02), t, 0.4 * a); } addAt(o, nrm(E.creak(0.15, 300, [[900, 0.01, 1], [2000, 0.006, 0.4]])), 0.4, 0.15); return roomy(o, 0.06); };
const glasses = (fold) => {
  const o = zeros(S(0.45)); const f = fold ? [5200, 4700] : [4800, 5400];
  addAt(o, E.knock([[f[0], 0.006, 1], [f[0] * 1.6, 0.004, 0.4]], { exc: 0.0002 }), 0, 0.5);
  addAt(o, E.knock([[f[1], 0.006, 1], [f[1] * 1.6, 0.004, 0.4]], { exc: 0.0002 }), rr(0.12, 0.18), 0.45);
  addAt(o, nrm(E.cloth(0.25, (t) => Math.sin(Math.PI * t / 0.25), 3000)), 0.02, 0.08);
  if (fold) addAt(o, E.knock([[3000, 0.005, 1], [6100, 0.003, 0.3]], { exc: 0.0003 }), 0.3, 0.3); // tap against cord
  return o;
};
const listenSwell = () => {
  const dur = 2.6, n = S(dur), o = zeros(n);
  const ev = (t) => Math.pow(Math.sin(Math.PI * Math.min(1, t / dur)), 1.5);
  add(o, D.mul(D.bp(D.pink(n), (t) => 400 + 1400 * ev(t), 2), (t) => 0.5 * ev(t)));
  for (const [f, a] of [[mtof(69), 0.1], [mtof(76), 0.06], [mtof(81), 0.03]]) add(o, D.mul(D.osc(n, f), (t) => a * ev(t) * (0.8 + 0.2 * Math.sin(TAU * 3 * t))));
  return roomy(o, 0.15, 0.7);
};
const recallShimmer = () => { const p = E.paper(1.2, { density: 160, amp: (t) => Math.exp(-t * 3) }); const r = D.reverse(D.reverbMono(D.pad(p, 0.5), { room: 0.8, wet: 0.5 })); add(r, D.mul(D.osc(r.length, mtof(76)), (t) => 0.05 * Math.sin(Math.PI * Math.min(1, t / (r.length / SR))))); return r; };
const recBeep = (start) => { const o = zeros(S(0.3)); const [a, b] = start ? [1318, 1760] : [1760, 1175]; addAt(o, E.beep(a, 0.07, "sin"), 0, 0.5); addAt(o, E.beep(b, start ? 0.07 : 0.12, "sin"), 0.09, 0.5); return E.smallSpeaker(o, 700, 7000, 1.2); };
const gimbal = () => {
  const dur = 1.1, n = S(dur), mv = (t) => Math.sin(Math.PI * Math.min(1, t / dur));
  const o = D.mul(D.lp(D.osc(n, (t) => 220 + 260 * mv(t) + 30 * Math.sin(t * 17), "saw"), 1800), (t) => 0.2 * mv(t));
  add(o, D.mul(D.osc(n, (t) => 2600 + 900 * mv(t)), (t) => 0.06 * mv(t)));
  add(o, D.mul(D.bp(D.white(n), 3000, 1), (t) => 0.06 * mv(t)));
  return o;
};
const vault = () => {
  const o = zeros(S(1.0));
  addAt(o, E.thump(0.1, 160, 110, 0.02), 0, 0.5); addAt(o, nrm(E.cloth(0.12, (t) => Math.exp(-t * 20), 1800)), 0, 0.4); // hand plant
  addAt(o, nrm(E.whoosh(0.38, 300, 1500, 1.0, 1.2)), 0.08, 0.7);
  addAt(o, nrm(E.cloth(0.3, (t) => Math.sin(Math.PI * t / 0.3), 2400)), 0.1, 0.2);
  addAt(o, E.thump(0.15, 150, 70, 0.03), 0.5, 0.8); addAt(o, nrm(D.lp(E.noiseHit(0.12, 0.02), 1500)), 0.5, 0.6); E.grit(o, 0.5, 0.58, 12, 2000, 6000, 0.08, 0.3);
  return o;
};
const duck = () => { const o = zeros(S(0.6)); addAt(o, nrm(E.cloth(0.35, (t) => Math.sin(Math.PI * t / 0.35), 1500)), 0, 0.6); addAt(o, E.thump(0.1, 130, 80, 0.025), 0.28, 0.4); addAt(o, nrm(E.cloth(0.15, (t) => Math.exp(-t * 15), 2500)), 0.3, 0.3); return o; };
const ringtone = () => {
  const notes = [76, 79, 83, 81, 79, 76, 74, 76, 0, 79, 83, 86, 83, 81], step = 0.12, o = zeros(S(3.4));
  for (let rep = 0; rep < 2; rep++) notes.forEach((m, k) => { if (m) addAt(o, E.mallet(mtof(m), 0.3, { tau: 0.12, hard: 0.3, partials: [[1, 1, 1], [4, 0.3, 0.3], [10, 0.1, 0.1]] }), rep * 1.75 + k * step, 0.4); });
  return D.fadeOut(E.smallSpeaker(o, 700, 4500, 2), 0.05);
};

export const abilities = [
  { name: "ab_htet_camera_shutter", desc: "Htet: 35mm film camera shutter (Before & After photo)", gen: htetShutter },
  { name: "ab_htet_film_advance", desc: "Htet: film-advance lever ratchet (his tell: plays after every photo)", gen: htetAdvance },
  { name: "ab_htet_flash_burst", desc: "Htet: Flash, charge whine then burst", gen: htetFlash, vol: -3 },
  { name: "ab_maythu_watch_beep_01", desc: "May Thu: digital watch double beep (checking the time)", gen: () => watchBeep(true), vol: -10 },
  { name: "ab_maythu_watch_beep_02", desc: "May Thu: digital watch single beep", gen: () => watchBeep(false), vol: -10 },
  { name: "ab_maythu_steady_hands_revive", desc: "May Thu: Steady Hands / calm revive, heartbeat settling with warm swell", gen: steadyHands },
  { name: "ab_maythu_steady_hands_block", desc: "May Thu: Steady Hands protection triggers (catch attempt fails)", gen: steadyBlock },
  { name: "ab_zaw_torch_click_on", desc: "Zaw: heavy rubber torch click on", gen: () => torchClick(true) },
  { name: "ab_zaw_torch_click_off", desc: "Zaw: rubber torch click off", gen: () => torchClick(false) },
  { name: "ab_zaw_torch_hum_loop", desc: "Zaw: faint torch hum while on", gen: torchHumLoop, loop: true, vol: -16 },
  { name: "ab_zaw_knuckle_tap_double", desc: "Zaw: two knuckle taps on his thigh before Second Wind (his tell)", gen: knuckleTaps },
  { name: "ab_zaw_headlights_burst", desc: "Zaw: Headlights, torch beam surges bright", gen: zawHeadlights },
  { name: "ab_sulae_signal_sweep", desc: "Su Lae: Signal Sweep, static clearing while beeps rise in pitch and speed", gen: signalSweep },
  { name: "ab_sulae_meter_beep_low", desc: "Su Lae: meter beep, weak signal (low pitch, more static)", gen: () => meterBeep(700, 0.4), vol: -8 },
  { name: "ab_sulae_meter_beep_mid", desc: "Su Lae: meter beep, medium signal", gen: () => meterBeep(1100, 0.2), vol: -8 },
  { name: "ab_sulae_meter_beep_high", desc: "Su Lae: meter beep, strong signal (high pitch, clean)", gen: () => meterBeep(1750, 0.05), vol: -8 },
  { name: "ab_sulae_meter_static_loop", desc: "Su Lae: signal meter idle static (her tell: a ghost copy has none)", gen: meterStaticLoop, loop: true, vol: -18 },
  { name: "ab_sulae_repair_ratchet", desc: "Su Lae: Quick Fix, ratchet wrench strokes", gen: ratchet },
  { name: "ab_sulae_repair_clicks", desc: "Su Lae: Quick Fix, small metal clicks and a snap-fit", gen: repairClicks },
  { name: "ab_sulae_restore_power", desc: "Su Lae: Restore, relay clunk and hum rising", gen: restorePower },
  { name: "ab_sulae_jam_wedge", desc: "Su Lae: Jam, wedge knocked under a door", gen: jamWedge },
  { name: "ab_dkm_glasses_fold", desc: "Daw Khin Mya: reading glasses folded (taken off)", gen: () => glasses(true), vol: -8 },
  { name: "ab_dkm_glasses_unfold", desc: "Daw Khin Mya: reading glasses unfolded (put on)", gen: () => glasses(false), vol: -8 },
  { name: "ab_dkm_listen_swell", desc: "Daw Khin Mya: Listen, a soft airy swell", gen: listenSwell },
  { name: "ab_dkm_recall_shimmer", desc: "Daw Khin Mya: Recall, reversed paper shimmer", gen: recallShimmer },
  { name: "ab_kaung_rec_start", desc: "Kaung: recording start beep", gen: () => recBeep(true), vol: -10 },
  { name: "ab_kaung_rec_stop", desc: "Kaung: recording stop beep", gen: () => recBeep(false), vol: -10 },
  { name: "ab_kaung_gimbal_whirr", desc: "Kaung: phone gimbal motor whirr", gen: gimbal, vol: -10 },
  { name: "ab_kaung_vault_whoosh", desc: "Kaung: Vault, hand plant, whoosh, landing", gen: vault },
  { name: "ab_kaung_duck_hide", desc: "Kaung: Duck into a hiding spot", gen: duck },
  { name: "ab_kaung_ringtone_lure", desc: "Kaung: Ringtone lure, original phone melody from a small speaker", gen: ringtone, vol: -4 },
].map((d) => ({ cat: "abilities", ch: 1, loop: false, pos: true, vol: -6, bus: "SFX", peak: -1, ...d }));

// ======================= GHOST =======================
function wetSplash(dur = 1.2) {
  const o = zeros(S(dur));
  add(o, nrm(D.lp(E.noiseHit(0.4, 0.08, 0.004), 2200)), 0, 0.6);
  E.bubbleCloud(o, 0, 0.4, 30, 250, 2000, 0.15, 0.45, 0.1, 0.4, 0.6);
  return D.reverbMono(o, { room: 0.8, wet: 0.4 });
}
const transformIn = () => {
  const dur = 2.3, n = S(dur), o = zeros(n), rise = (t) => Math.pow(Math.min(1, t / 1.9), 1.6);
  add(o, D.mul(E.crackle(n, 900, 25, 0.8), (t) => 0.6 * rise(t)));
  add(o, D.mul(D.bp(D.white(n), 2000, 1), (t) => 0.12 * rise(t) * (0.5 + 0.5 * Math.sign(Math.sin(TAU * 18 * t))))); // projector flutter
  const rw = nrm(D.reverse(wetSplash(1.8)));
  addAt(o, rw, 1.95 - rw.length / SR, 0.7);
  addAt(o, E.buzz(0.45, 100, { stutter: 0.6, bpF: 1800 }), 1.5, 0.45);
  addAt(o, D.mul(D.osc(S(dur), (t) => 62 - 15 * t / dur), (t) => 0.3 * rise(t)), 0);
  addAt(o, E.thump(0.4, 110, 45, 0.1), 1.95, 0.8); addAt(o, nrm(D.lp(E.noiseHit(0.3, 0.05), 1200)), 1.95, 0.5);
  return roomy(o, 0.1, 0.6);
};
const transformOut = () => {
  const o = zeros(S(1.8));
  addAt(o, E.buzz(0.3, 100, { stutter: 0.5, bpF: 1800 }), 0, 0.4);
  addAt(o, D.mul(E.crackle(S(1.4), 600, 15, 0.7), (t) => 0.5 * Math.exp(-t * 2.5)), 0);
  addAt(o, nrm(wetSplash(1.4)), 0.15, 0.6);
  addAt(o, E.thump(0.3, 90, 50, 0.06), 0.15, 0.4);
  return roomy(o, 0.08);
};
const presenceLoop = () => {
  const L = 10, X = 1.5, n = S(L + X), breath = (t) => { const u = (t % 5) / 5; return u < 0.5 ? Math.sin(Math.PI * u) : 0.3 + 0.7 * Math.sin(Math.PI * u); };
  const o = D.mul(D.bp(D.white(n), (t) => 900 + 700 * breath(t), 0.9), (t) => 0.35 * Math.pow(breath(t), 1.5));
  add(o, D.mul(D.lp(D.brown(n), 250), 0.07));
  for (let t = rr(0.3, 1); t < L + X; t += rr(0.15, 0.6)) addAt(o, E.bubble(logr(400, 1600), rr(0.1, 0.4), 0.7), t, rr(0.03, 0.08));
  for (let t = rr(1, 2); t < L + X; t += rr(2, 4)) addAt(o, D.lp(E.bubble(rr(1000, 1600), 0.6, 0.25), 3000), t, 0.12);
  return D.periodic(D.loopify(o, S(X)), (x) => D.reverbMono(x, { room: 0.8, wet: 0.2 }));
};
const dripUp = () => {
  const o = zeros(S(1.0)), f = rr(800, 1300);
  const tail = D.reverse(D.reverbMono(D.pad(E.bubble(f, 0.6, 0.3), 0.6), { room: 0.85, wet: 0.6, dry: 0 }));
  add(o, nrm(tail), 0, 0.45);
  const at = tail.length / SR;
  addAt(o, E.bubble(f, rr(0.9, 1.4), 0.25), at - 0.01, 0.9);
  addAt(o, D.mul(D.osc(S(0.12), (t) => f * 1.5 * (1 + 4 * t)), (t) => 0.15 * Math.exp(-t * 30)), at + 0.02);
  return D.echo(o, 0.11, 0.3, 0.25, 3000);
};
const catchGrab = () => {
  const o = zeros(S(1.4));
  addAt(o, D.mul(D.bp(D.white(S(0.16)), (t) => 400 * Math.pow(5, t / 0.16), 1.2), (t) => Math.pow(t / 0.16, 2) * 0.5), 0);
  const t0 = 0.15;
  addAt(o, nrm(D.lp(E.noiseHit(0.15, 0.025, 0.001), 1800)), t0, 0.8);
  addAt(o, nrm(D.svf(E.noiseHit(0.3, 0.07, 0.003), "bp", (t) => 650 - 400 * Math.min(1, t / 0.15), 5)), t0, 0.6);
  addAt(o, E.thump(0.35, 100, 48, 0.08), t0, 0.8);
  E.bubbleCloud(o, t0, t0 + 0.12, 12, 300, 1300, 0.15, 0.4, 0.1, 0.4, 0.6);
  addAt(o, nrm(E.cloth(0.15, (t) => Math.exp(-t * 15), 2200)), t0, 0.35);
  const n = S(0.9); addAt(o, D.mul(D.add(D.osc(n, 311), D.osc(n, 329.6)), (t) => 0.08 * Math.exp(-t * 3) * (0.7 + 0.3 * Math.sin(TAU * 9 * t))), t0);
  return roomy(o, 0.08);
};
const holdDrone = () => {
  const dur = 2.2, n = S(dur), o = zeros(n), u = (t) => Math.min(1, t / dur);
  add(o, D.mul(D.svf(D.osc(n, 55, "saw"), "lp", (t) => 200 + 1500 * u(t), 2), 0.3));
  for (const d of [-0.006, 0, 0.007]) add(o, D.mul(D.osc(n, (t) => (220 + 110 * u(t)) * (1 + d), "tri"), (t) => 0.12 * (0.3 + 0.7 * u(t))));
  let ph = 0; const trem = zeros(n); for (let i = 0; i < n; i++) { ph += (4 + 12 * u(i / SR)) / SR; trem[i] = 0.6 + 0.4 * Math.sin(TAU * ph); }
  const r = D.mul(o, trem);
  add(r, D.mul(D.lp(D.white(n), (t) => 300 + 2500 * u(t)), (t) => 0.2 * u(t)));
  return D.fadeIn(D.fadeOut(r, 0.03), 0.05);
};
const breakFree = () => {
  const o = zeros(S(1.4));
  addAt(o, nrm(D.hp(E.noiseHit(0.05, 0.006), 1500)), 0, 0.7);
  addAt(o, D.mul(D.osc(S(0.4), (t) => 420 * Math.pow(0.2, t / 0.4)), (t) => 0.4 * Math.exp(-t * 5)), 0);
  addAt(o, nrm(E.whoosh(0.5, 2200, 300, 1, 0.6)), 0.01, 0.7);
  E.bubbleCloud(o, 0.03, 0.4, 18, 1200, 4000, 0.08, 0.25, 0.2, 0.5, 0.8);
  addAt(o, E.thump(0.25, 120, 50, 0.05), 0, 0.6);
  addAt(o, nrm(E.cloth(0.2, (t) => Math.exp(-t * 12), 2600)), 0.02, 0.35);
  return roomy(o, 0.1);
};
const caughtLost = () => {
  const dur = 4.5, n = S(dur), o = zeros(n), u = (t) => Math.min(1, t / dur);
  add(o, E.paper(1.0, { density: 160, amp: (t) => Math.exp(-t * 3) }), 0, 0.5);
  const wow = (t) => (1 - 0.03 * u(t)) * (1 + 0.004 * Math.sin(TAU * 0.7 * t));
  const ch = zeros(n); for (const m of [57, 60, 64, 69]) add(ch, D.mul(D.osc(n, (t) => mtof(m) * wow(t), "tri"), 0.2));
  add(o, D.mul(D.lp(ch, (t) => 5000 * Math.pow(0.06, u(t))), (t) => Math.min(1, t / 0.08) * Math.pow(1 - u(t), 1.4)), S(0.05), 0.8);
  add(o, D.mul(E.crackle(n, 500, 10, 0.6), (t) => 0.4 * (1 - u(t))));
  return D.reverb(D.pad(o, 1.0), null, { room: 0.8, wet: 0.25, width: 1 });
};
const dangerHeartbeat = () => {
  const per = 60 / 84, L = per * 8, nL = S(L), s = D.st(nL);
  for (let k = 0; k < 8; k++) { const hb = E.heartbeat(k % 2 ? 0.85 : 1, 48, 0.26); D.addWrap(s.L, hb, S(k * per)); D.addWrap(s.R, hb, S(k * per)); }
  const F = D.fitF(41, L), dr = D.mul(D.osc(nL, F), 0.05);
  add(s.L, dr); add(s.R, dr);
  return D.periodicSt(s, (x) => D.reverbSt(x, { room: 0.4, wet: 0.06 }));
};

export const ghost = [
  { name: "gh_transform_in", desc: "Ghost transforms: film crackle, reversed water, light buzz, low hit (~2.3 s, loud enough for nearby players)", gen: transformIn, vol: -2 },
  { name: "gh_transform_out", desc: "Ghost returns to the traveler body", gen: transformOut },
  { name: "gh_presence_loop", desc: "Ghost presence: faint breath-like hiss plus trickling water (attach to ghost form)", gen: presenceLoop, loop: true, vol: -10 },
  ...[1, 2, 3].map((v) => ({ name: `gh_drip_up_0${v}`, desc: `Upward drip (ghost-form drips falling the wrong way), variation ${v}`, gen: dripUp, vol: -10 })),
  { name: "gh_catch_grab", desc: "Ghost grabs a traveler: wet, sudden slap with a cold dissonant stab", gen: catchGrab, vol: -2 },
  { name: "gh_hold_drone", desc: "Hold-to-catch tension drone (~2.2 s, rises; stop it on release)", gen: holdDrone, vol: -4 },
  { name: "gh_break_free", desc: "Traveler breaks free: burst release, spray, whoosh away", gen: breakFree, vol: -2 },
  { name: "gh_caught_lost_sting", desc: "Caught / becomes one of the lost: paper, a chord fading and muffling like an old photograph (stereo stinger)", gen: caughtLost, ch: 2, pos: false, bus: "SFX", vol: -2 },
  { name: "gh_danger_heartbeat_loop", desc: "Danger nearby: heartbeat loop at 84 bpm (stereo, local player only; fade volume by distance)", gen: dangerHeartbeat, ch: 2, pos: false, loop: true, rhythmic: true, vol: -6 },
].map((d) => ({ cat: "ghost", ch: 1, loop: false, pos: true, vol: -6, bus: "SFX", peak: -1, ...d }));
