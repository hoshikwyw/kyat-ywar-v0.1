// Footsteps and ambience loops.
import * as D from "./dsp.mjs";
import * as E from "./elements.mjs";
const { SR, TAU, S, zeros, rr, ri, rnd, add, addAt, nrm, logr } = D;

// ======================= FOOTSTEPS =======================
function heelToe(o, t, w, heel, toe, gapLo, gapHi) { heel(o, t, w); const tt = t + rr(gapLo, gapHi); toe(o, tt, w); return tt; }

function dirtImpact(o, t, w, toe = false) {
  addAt(o, E.thump(0.14, rr(150, 200), rr(70, 90), rr(0.015, 0.025)), t, (toe ? 0.25 : 0.4) * w);
  addAt(o, nrm(D.lp(E.noiseHit(0.12, rr(0.012, 0.022), toe ? 0.006 : 0.001), rr(1100, 1800))), t, (toe ? 0.45 : 0.7) * w);
  addAt(o, nrm(D.bp(E.noiseHit(0.1, rr(0.015, 0.03), 0.004), rr(1500, 2600), 0.8)), t + 0.005, 0.35 * w);
  E.grit(o, t, t + (toe ? 0.08 : 0.05), ri(6, 12), 1800, 6000, 0.08 * w, 0.3 * w);
}
function stepDirt(o, t, w = 1) { heelToe(o, t, w, (o, t, w) => dirtImpact(o, t, w), (o, t, w) => dirtImpact(o, t, w * 0.8, true), 0.07, 0.11); }
function stepDirtRun(o, t, w = 1) {
  dirtImpact(o, t, w * 1.1); dirtImpact(o, t + rr(0.025, 0.04), w * 0.9, true);
  addAt(o, nrm(D.bp(E.noiseHit(0.12, rr(0.03, 0.05), 0.01), (tt) => 1200 + 2500 * tt, 0.9)), t + 0.03, 0.4 * w); // forward scuff
  E.grit(o, t + 0.02, t + 0.14, ri(10, 18), 2000, 7000, 0.06 * w, 0.25 * w);
}
function stepSlipper(o, t, w = 1) {
  stepDirt(o, t, w * 0.85);
  const flap = (tt, a) => { addAt(o, nrm(D.bp(E.noiseHit(0.03, rr(0.003, 0.005), 0.0003), rr(1100, 1700), 0.9)), tt, a); addAt(o, E.thump(0.04, 420, 260, 0.006), tt, a * 0.35); };
  flap(t + rr(0.005, 0.015), 0.45 * w);           // sole slaps ground
  flap(t + rr(0.17, 0.22), rr(0.55, 0.75) * w);  // slipper slaps heel as foot lifts
}
function grassImpact(o, t, w) {
  addAt(o, E.thump(0.1, 140, 80, 0.015), t, 0.15 * w);
  const sw = D.mul(D.bp(D.white(S(0.18)), rr(2600, 4000), 0.6), D.env(S(0.18), [[0, 0], [rr(0.01, 0.02), 1], [0.18, 0]]));
  addAt(o, nrm(D.mul(sw, (tt) => Math.exp(-tt * 18))), t, 0.45 * w);
  E.grit(o, t, t + 0.13, ri(18, 30), 2500, 8000, 0.05 * w, 0.22 * w);
}
function stepGrass(o, t, w = 1) { heelToe(o, t, w, grassImpact, (o, t, w) => grassImpact(o, t, w * 0.8), 0.08, 0.12); }
function woodImpact(o, t, w, f0) {
  addAt(o, E.knock(E.woodModes(f0 * rr(0.97, 1.03), rr(0.05, 0.08)), { exc: 0.002, lpF: 3500 }), t, 0.5 * w);
  addAt(o, E.knock([[f0 * rr(5.5, 6.5), 0.02, 1], [f0 * rr(9, 11), 0.012, 0.7], [f0 * rr(14, 17), 0.008, 0.4]], { exc: 0.0008 }), t, 0.35 * w);
  addAt(o, E.thump(0.12, rr(140, 170), rr(85, 100), 0.03), t, 0.2 * w);
  addAt(o, nrm(D.hp(E.noiseHit(0.015, 0.002), 2000)), t, 0.35 * w);
  E.grit(o, t, t + 0.03, ri(2, 4), 2500, 6000, 0.05 * w, 0.15 * w);
}
function stepWood(o, t, w = 1) {
  const f0 = rr(165, 215);
  heelToe(o, t, w, (o, t, w) => woodImpact(o, t, w, f0), (o, t, w) => woodImpact(o, t, w * 0.6, f0 * 1.04), 0.08, 0.1);
  if (rnd() < 0.5) addAt(o, nrm(E.creak(0.16, (tt) => 140 + 260 * tt, [[rr(500, 650), 0.01, 1], [rr(1100, 1400), 0.008, 0.6], [2300, 0.005, 0.3]])), t + rr(0.1, 0.14), 0.12 * w);
}
function mudImpact(o, t, w) {
  addAt(o, nrm(D.svf(E.noiseHit(0.2, 0.06, 0.008), "bp", (tt) => 250 + 650 * Math.min(1, tt / 0.08), 4)), t, 0.6 * w);
  addAt(o, E.thump(0.15, 120, 70, 0.03), t, 0.3 * w);
  E.bubbleCloud(o, t + 0.01, t + 0.16, ri(5, 9), 300, 1300, 0.12 * w, 0.35 * w, 0.1, 0.4, 0.7);
  addAt(o, nrm(D.hp(E.noiseHit(0.1, 0.025, 0.003), 2800)), t + 0.005, 0.22 * w);
}
function stepMud(o, t, w = 1) {
  mudImpact(o, t, w);
  const tt = t + rr(0.15, 0.2); // suction pull as the foot lifts
  addAt(o, nrm(D.svf(E.noiseHit(0.2, 0.05, 0.03), "bp", (x) => 900 - 600 * Math.min(1, x / 0.1), 6)), tt, 0.4 * w);
  E.bubbleCloud(o, tt, tt + 0.1, ri(2, 4), 500, 1500, 0.08 * w, 0.2 * w, 0.2, 0.5, 0.7);
}
function brickImpact(o, t, w) {
  addAt(o, nrm(D.hp(E.noiseHit(0.02, 0.003), 1800)), t, 0.5 * w);
  addAt(o, E.thump(0.08, rr(210, 260), rr(110, 130), 0.014), t, 0.4 * w);
  addAt(o, E.knock([[rr(900, 1150), 0.012, 0.5], [rr(2100, 2600), 0.008, 0.4], [rr(3800, 4500), 0.005, 0.25]], { exc: 0.0008 }), t, 0.3 * w);
  E.grit(o, t, t + 0.04, ri(3, 7), 3500, 9000, 0.05 * w, 0.18 * w);
}
function stepBrick(o, t, w = 1) {
  heelToe(o, t, w, brickImpact, (o, t, w) => brickImpact(o, t, w * 0.6), 0.06, 0.09);
  addAt(o, nrm(D.bp(E.noiseHit(0.08, 0.03, 0.008), rr(2500, 3500), 1)), t + 0.07, 0.15 * w);
}

const FOOT = [
  ["dirt", stepDirt, "Walking on packed dirt (village lanes, Square)", 0.45],
  ["grass", stepGrass, "Walking on grass / weeds (Forest Edge, verges)", 0.45],
  ["wood", stepWood, "Walking on wooden planks (Tea Shop, Old Building floors, jetty)", 0.5],
  ["mud", stepMud, "Mud and shallow water splash (River Path)", 0.55],
  ["brick", stepBrick, "Brick / stone (Record Office, Well surround)", 0.4],
  ["dirt_slipper", stepSlipper, "Dirt with rubber slipper flap (Zaw, Daw Khin Mya)", 0.5],
  ["dirt_run", stepDirtRun, "Running on dirt", 0.35],
];
export const footsteps = [];
for (const [surf, fn, desc, len] of FOOT) for (let v = 1; v <= 4; v++) footsteps.push({
  cat: "footsteps", name: `fs_${surf}_0${v}`, desc: `${desc}, variation ${v}`, ch: 1, loop: false, pos: true, vol: surf === "dirt_run" ? -4 : -6, bus: "SFX", peak: -1,
  gen: () => { const o = zeros(S(len)); fn(o, 0.002, 1); return o; },
});

// ======================= AMBIENCE (stereo loops) =======================
// generate L+X seconds, crossfade-loop, then periodic reverb so the tail also wraps
function finishLoop(s, X, rv) {
  let o = { L: D.loopify(s.L, S(X)), R: D.loopify(s.R, S(X)) };
  if (rv) o = D.periodicSt(o, (x) => D.reverbSt(x, rv));
  return o;
}
function breezeBed(s, n, amp, base = 500, ph0 = 0) {
  for (const [ch, ph] of [["L", ph0], ["R", ph0 + 1.9]]) {
    const b = D.lp(D.pink(n), (t) => base + base * 0.5 * Math.sin(t * 0.21 + ph) + base * 0.3 * Math.sin(t * 0.077 + ph * 2), 0.6);
    add(s[ch], D.mul(b, (t) => amp * (0.7 + 0.3 * Math.sin(t * 0.13 + ph))));
  }
}
const gustFn = (ph = 0) => (t) => Math.pow(Math.max(0, Math.sin(t * 0.31 + ph) * 0.6 + Math.sin(t * 0.113 + ph * 1.7) * 0.5 + 0.15), 2);
function leaves(s, n, amp, gust, f = 3000) {
  for (const [ch, ph] of [["L", 0], ["R", 0.7]]) {
    const x = D.hp(D.white(n), f, 0.7), fl = D.lp(D.white(n), 14);
    add(s[ch], D.mul(x, (t, i) => amp * gust(t + ph * 0.3) * (0.5 + 4 * Math.abs(fl[i]))));
  }
}

function ambVillageNight() {
  const L = 48, X = 3, n = S(L + X), s = D.st(n);
  breezeBed(s, n, 0.15, 450);
  leaves(s, n, 0.03, gustFn(0.5));
  const cr = [[4200, 32, 3, 0.55, 0.05, -0.6], [4650, 28, 4, 0.9, 0.04, 0.5], [5100, 45, 2, 0.35, 0.025, 0.15], [3900, 24, 5, 1.3, 0.03, -0.2], [6100, 38, 3, 0.7, 0.018, 0.8]];
  for (const [f, pr, pu, gap, g, p] of cr) { let c = E.crickets(n, { f, pulseRate: pr, pulses: pu, gap }); if (f < 4000) c = D.lp(c, 3000); D.place(s, D.mul(c, (t) => 0.7 + 0.3 * Math.sin(t * 0.05 * f / 1000)), 0, g, p); }
  // soft continuous trill (far crickets)
  const tr = D.mul(D.osc(n, 4400), (t) => 0.5 + 0.5 * Math.sign(Math.sin(TAU * 55 * t)));
  D.place(s, D.mul(D.lp(tr, 5000), (t) => 0.009 * (0.6 + 0.4 * Math.sin(t * 0.2))), 0, 1, -0.3);
  // distant frogs
  for (let t = rr(0.2, 1); t < L + X - 1; t += rr(0.6, 2.4)) {
    const type = rnd(), p = rr(-0.9, 0.9);
    if (type < 0.45) { const c = D.lp(E.frogCroak({ f0: rr(180, 300), pulses: ri(5, 11), rate: rr(16, 26), formants: [rr(550, 800), rr(1200, 1600)] }), 2200); const k = ri(1, 3); for (let j = 0; j < k; j++) D.placeAt(s, c, t + j * rr(0.35, 0.5), rr(0.04, 0.09), p); }
    else if (type < 0.8) { const f = rr(2200, 3200), k = ri(2, 5); for (let j = 0; j < k; j++) D.placeAt(s, D.lp(E.frogPeep(f, rr(0.035, 0.05)), 3500), t + j * rr(0.16, 0.22), rr(0.02, 0.04), p); }
    else { const k = ri(1, 2); for (let j = 0; j < k; j++) D.placeAt(s, D.lp(E.bubble(rr(170, 240), 0.4, 0.08), 900), t + j * 0.4, rr(0.08, 0.14), p); }
  }
  return finishLoop(s, X, { room: 0.75, damp: 0.6, wet: 0.12 });
}

function ambRiver() {
  const L = 42, X = 3, n = S(L + X), s = D.st(n);
  for (const [ch, ph] of [["L", 0], ["R", 2.1]]) {
    add(s[ch], D.mul(D.lp(D.brown(n), 350), (t) => 0.1 * (0.8 + 0.2 * Math.sin(t * 0.17 + ph))));
    add(s[ch], D.mul(D.bp(D.pink(n), (t) => 900 + 350 * Math.sin(t * 0.23 + ph) + 200 * Math.sin(t * 1.3 + ph), 0.8), (t) => 0.4 * (0.75 + 0.25 * Math.sin(t * 0.41 + ph))));
    const fl = D.lp(D.white(n), 6);
    add(s[ch], D.mul(D.hp(D.white(n), 3500), (t, i) => 0.03 * (0.4 + 5 * Math.abs(fl[i]))));
  }
  // babble: many small bubbles, density breathing
  const dens = (t) => 120 * (0.6 + 0.4 * Math.sin(t * 0.29) * Math.sin(t * 0.07 + 1));
  for (let t = 0; t < L + X;) {
    t += -Math.log(1 - rnd()) / Math.max(20, dens(t));
    const f = logr(350, 2400), b = E.bubble(f, rr(0.05, 0.35), rr(0.6, 1.2));
    D.placeAt(s, b, t, rr(0.025, 0.12) * (f < 700 ? 1.4 : 1), rr(-0.8, 0.8));
  }
  // occasional deeper gulps where water hits a bank
  for (let t = rr(1, 3); t < L + X; t += rr(1.5, 4.5)) { const k = ri(1, 3); for (let j = 0; j < k; j++) D.placeAt(s, D.lp(E.bubble(rr(180, 320), 0.3, 0.25), 1200), t + j * rr(0.06, 0.15), rr(0.12, 0.22), rr(-0.7, 0.7)); }
  return finishLoop(s, X, { room: 0.5, damp: 0.6, wet: 0.1 });
}

function ambBamboo() {
  const L = 45, X = 3, n = S(L + X), s = D.st(n), g = gustFn(1.3);
  for (const [ch, ph] of [["L", 0], ["R", 1.4]]) {
    const w = D.lp(D.pink(n), (t) => 300 + 700 * g(t + ph * 0.2), 0.7);
    add(s[ch], D.mul(w, (t) => 0.35 * (0.25 + g(t + ph * 0.2))));
    // hollow whistle across stalks
    const wh = D.bp(D.white(n), (t) => 520 + 260 * Math.sin(t * 0.37 + ph) + 160 * g(t), 9);
    add(s[ch], D.mul(wh, (t) => 0.06 * Math.pow(g(t + ph * 0.2), 1.5)));
  }
  leaves(s, n, 0.07, g, 2200);
  // bamboo knocks during gusts
  for (let t = rr(0.5, 2); t < L + X - 1; t += rr(0.4, 2.2)) {
    if (g(t) < 0.35 && rnd() < 0.7) continue;
    const f = rr(380, 750), p = rr(-0.8, 0.8), k = ri(1, 4);
    const kn = E.knock([[f, 0.06, 1], [f * 2.71, 0.03, 0.4], [f * 4.3, 0.015, 0.2]], { exc: 0.0015, lpF: 4000 });
    for (let j = 0; j < k; j++) D.placeAt(s, kn, t + j * rr(0.1, 0.25), rr(0.05, 0.12) * (1 - j * 0.15), p);
  }
  // slow creaks of bending stalks
  for (let t = rr(3, 6); t < L + X - 2; t += rr(5, 11)) {
    const d = rr(0.6, 1.3), f = rr(350, 600);
    const c = E.creak(d, (tt) => 45 + 40 * Math.sin(tt * 4) + 25 * tt, [[f, 0.02, 1], [f * 2.2, 0.012, 0.5], [f * 3.9, 0.008, 0.3]], { amp: (tt) => Math.sin(Math.PI * tt / d) });
    D.placeAt(s, nrm(c), t, rr(0.03, 0.05), rr(-0.6, 0.6));
  }
  return finishLoop(s, X, { room: 0.6, damp: 0.5, wet: 0.12 });
}

function ambDarkZone() {
  const L = 48, X = 4, n = S(L + X), s = D.st(n), Lf = (f) => D.fitF(f, L);
  // tonal part: exactly periodic in L (no crossfade needed)
  const nL = S(L), tonal = D.st(nL);
  const tones = [[55, 0.3, -0.3], [55.7, 0.3, 0.3], [82.4, 0.1, 0], [77.8, 0.06, 0.2], [110.3, 0.05, -0.2]];
  for (const [f, a, p] of tones) { const ff = Lf(f), lfo = Lf(0.03 + rnd() * 0.05); D.place(tonal, D.mul(D.osc(nL, ff), (t) => a * (0.6 + 0.4 * Math.sin(TAU * lfo * t + rnd()))), 0, 1, p); }
  const hi = Lf(1244), hl = Lf(1 / 16);
  D.place(tonal, D.mul(D.osc(nL, hi), (t) => 0.012 * Math.pow(Math.max(0, Math.sin(TAU * hl * t)), 4)), 0, 1, 0.5);
  const hi2 = Lf(1318), hl2 = Lf(1 / 12);
  D.place(tonal, D.mul(D.osc(nL, hi2), (t) => 0.008 * Math.pow(Math.max(0, Math.sin(TAU * hl2 * t + 2)), 4)), 0, 1, -0.5);
  // noisy part
  for (const [ch, ph] of [["L", 0], ["R", 1.1]]) {
    add(s[ch], D.mul(D.lp(D.brown(n), 120), 0.5));
    add(s[ch], D.mul(D.bp(D.pink(n), (t) => 300 + 120 * Math.sin(t * 0.11 + ph), 3), (t) => 0.3 * (0.5 + 0.5 * Math.sin(t * 0.09 + ph))));
    add(s[ch], D.mul(D.lp(D.pink(n), 700), 0.08));
    add(s[ch], D.mul(D.bp(D.pink(n), (t) => 900 + 300 * Math.sin(t * 0.07 + ph * 2), 2), (t) => 0.12 * (0.4 + 0.6 * Math.pow(Math.sin(t * 0.13 + ph), 2))));
  }
  // distant drips and a far reversed swell now and then
  for (let t = rr(2, 4); t < L + X - 1; t += rr(4, 9)) D.placeAt(s, D.lp(E.bubble(rr(900, 1600), 0.5, 0.25), 3000), t, rr(0.04, 0.08), rr(-0.9, 0.9));
  for (let t = rr(8, 12); t < L + X - 4; t += rr(14, 20)) { const sw = D.reverse(D.reverbMono(D.pad(D.lp(E.noiseHit(0.3, 0.08), 1200), 2.5), { room: 0.9, wet: 0.8, dry: 0 })); D.placeAt(s, nrm(sw), t, 0.05, rr(-0.5, 0.5)); }
  const nz = { L: D.loopify(s.L, S(X)), R: D.loopify(s.R, S(X)) };
  add(nz.L, D.sat(tonal.L, 2.5)); add(nz.R, D.sat(tonal.R, 2.5));
  return D.periodicSt(nz, (x) => D.reverbSt(x, { room: 0.85, damp: 0.5, wet: 0.18 }));
}

function ambRain() {
  const L = 40, X = 3, n = S(L + X), s = D.st(n);
  for (const [ch] of [["L"], ["R"]]) {
    add(s[ch], D.mul(D.lp(D.hp(D.pink(n), 400), 7000), 0.18));
    add(s[ch], D.mul(D.bp(D.white(n), 2500, 0.5), 0.04));
  }
  // drops on leaves / ground
  for (let t = 0; t < L + X;) {
    t += -Math.log(1 - rnd()) / 90;
    const p = rr(-1, 1), r = rnd();
    if (r < 0.55) D.placeAt(s, E.click(rr(2500, 7000), rr(1, 3), rr(0.0008, 0.002)), t, rr(0.05, 0.18), p);
    else if (r < 0.85) D.placeAt(s, D.bp(E.noiseHit(0.03, rr(0.004, 0.01), 0.0005), rr(900, 2500), 1.5), t, rr(0.08, 0.2), p);
    else D.placeAt(s, E.bubble(logr(1200, 4000), rr(0.1, 0.5), rr(0.5, 1)), t, rr(0.03, 0.08), p);
  }
  // roof-edge drips, near-regular
  for (const [p, per] of [[-0.6, 0.83], [0.55, 1.27]]) for (let t = rr(0, 1); t < L + X; t += per * rr(0.85, 1.15)) D.placeAt(s, D.add(E.bubble(rr(550, 900), 0.3, 0.35), D.hp(E.noiseHit(0.02, 0.004), 2000), 0, 0.3), t, rr(0.08, 0.14), p);
  return finishLoop(s, X, { room: 0.6, damp: 0.6, wet: 0.1 });
}

function ambDay() {
  const L = 45, X = 3, n = S(L + X), s = D.st(n);
  breezeBed(s, n, 0.18, 600, 0.6);
  leaves(s, n, 0.035, gustFn(2.1), 2600);
  // sparrow-like chips in groups
  for (let t = rr(0.3, 1); t < L + X - 2; t += rr(1.2, 4.5)) {
    const p = rr(-0.9, 0.9), k = ri(2, 7), f0 = rr(5200, 7200), a = rr(0.03, 0.07);
    for (let j = 0; j < k; j++) D.placeAt(s, E.birdChip(f0 * rr(0.92, 1.08), f0 * rr(0.55, 0.7), rr(0.035, 0.06)), t + j * rr(0.08, 0.16), a, p);
  }
  // a whistling songbird (two phrases it alternates)
  const phrases = [[[1700, 2300, 0.09], [2300, 2100, 0.12], [2600, 1900, 0.16]], [[2000, 2000, 0.07], [2500, 2700, 0.08], [2200, 1800, 0.2]]];
  for (let t = rr(2, 4), k = 0; t < L + X - 2; t += rr(5, 9), k++) D.placeAt(s, E.birdWhistle(phrases[k % 2].map(([a, b, d]) => [a * rr(0.97, 1.03), b * rr(0.97, 1.03), d])), t, 0.04, -0.55);
  // distant dove: "cru-croo-cru"
  for (let t = rr(6, 9); t < L + X - 3; t += rr(11, 16)) { let tt = t; for (const [f, d] of [[470, 0.22], [520, 0.38], [470, 0.22], [450, 0.3]]) { D.placeAt(s, E.coo(f, d), tt, 0.05, 0.6); tt += d + 0.07; } }
  // far-off wood chopping (village life)
  for (let t = rr(10, 14); t < L + X - 5; t += rr(18, 24)) for (let j = 0; j < ri(3, 5); j++) D.placeAt(s, D.lp(E.knock(E.woodModes(rr(260, 300), 0.04)), 1500), t + j * rr(1.0, 1.3), 0.03, -0.8);
  return finishLoop(s, X, { room: 0.7, damp: 0.5, wet: 0.13 });
}

export const ambience = [
  { name: "amb_village_night_loop", desc: "Village at night: crickets, distant frogs, light breeze", fn: ambVillageNight, peak: -4, vol: -6 },
  { name: "amb_river_loop", desc: "River flowing (River Path, play positional near the water too)", fn: ambRiver, peak: -4, vol: -6 },
  { name: "amb_bamboo_wind_loop", desc: "Wind through bamboo: gusts, leaf rustle, stalk knocks, creaks (Forest Edge)", fn: ambBamboo, peak: -4, vol: -6 },
  { name: "amb_dark_zone_drone_loop", desc: "Low uneasy drone for dark zones (River Path, Forest Edge); layer over river/bamboo", fn: ambDarkZone, peak: -5, vol: -8 },
  { name: "amb_rain_light_loop", desc: "Light rain on leaves and ground, roof drips", fn: ambRain, peak: -5, vol: -8 },
  { name: "amb_village_day_loop", desc: "Day village: soft synthetic birds, dove, breeze, far wood chopping", fn: ambDay, peak: -5, vol: -8 },
].map((a) => ({ cat: "ambience", ch: 2, loop: true, pos: false, bus: "Ambience", gen: a.fn, ...a }));
