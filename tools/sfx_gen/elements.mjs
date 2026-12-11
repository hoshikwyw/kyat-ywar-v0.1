// Reusable sound "building blocks" built on dsp.mjs.
import * as D from "./dsp.mjs";
const { SR, TAU, S, zeros, rr, ri, rnd, add, addAt, nrm } = D;

// white-noise burst with attack and exponential decay
export function noiseHit(dur, tau, att = 0.0005) { return D.mul(D.white(S(dur)), D.decay(S(dur), tau, att)); }
// short filtered click
export function click(f = 3000, q = 2, tau = 0.003, dur = 0) { return D.bp(noiseHit(dur || tau * 7, tau, 0.0002), f, q); }
// pitch-dropping sine thump
export function thump(dur, f0, f1, tau, drop = 0.015) {
  const n = S(dur), o = zeros(n); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, f = f1 + (f0 - f1) * Math.exp(-t / drop); ph += TAU * f / SR; o[i] = Math.sin(ph) * Math.exp(-t / tau) * Math.min(1, t / 0.0008); }
  return o;
}
// struck object: excitation -> modal resonators
export function knock(modes, { exc = 0.0015, lpF = 6000, dur = 0 } = {}) {
  const len = dur || Math.max(...modes.map((m) => m[1])) * 6 + 0.01;
  const e = D.lp(noiseHit(len, exc, 0.0001), lpF);
  return nrm(D.reson(e, modes));
}
export const woodModes = (f, tau = 0.05) => [[f, tau, 1], [f * 2.32, tau * 0.6, 0.55], [f * 4.1, tau * 0.4, 0.3], [f * 6.6, tau * 0.25, 0.15]];
export const metalModes = (f, tau = 0.08) => [[f, tau, 1], [f * 2.76, tau * 0.8, 0.6], [f * 5.4, tau * 0.6, 0.35], [f * 8.9, tau * 0.4, 0.2]];

// Minnaert bubble (rising-pitch decaying sine)
export function bubble(f0, xi = 0.1, dmul = 1) {
  const d = (0.13 * f0 + 0.0072 * Math.pow(f0, 1.5)) * dmul, n = S(Math.min(0.6, 6 / d)), o = zeros(n); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += TAU * f0 * (1 + xi * d * t) / SR; o[i] = Math.sin(ph) * Math.exp(-d * t) * Math.min(1, t / 0.0004); }
  return o;
}
export function bubbleCloud(dst, t0, t1, count, fLo, fHi, aLo, aHi, xiLo = 0.05, xiHi = 0.3, dmul = 1) {
  for (let k = 0; k < count; k++) addAt(dst, bubble(D.logr(fLo, fHi), rr(xiLo, xiHi), dmul), rr(t0, t1), rr(aLo, aHi));
  return dst;
}
// tiny grit / crackle grains
export function grit(dst, t0, t1, count, fLo, fHi, aLo, aHi) {
  for (let k = 0; k < count; k++) addAt(dst, click(rr(fLo, fHi), rr(1.2, 4), rr(0.0006, 0.0025)), rr(t0, t1), rr(aLo, aHi) * (rnd() < 0.5 ? -1 : 1));
  return dst;
}
// band-passed noise swept between frequencies with a sine-shaped envelope
export function whoosh(dur, f0, f1, q = 1.2, shape = 1) {
  const n = S(dur), x = D.white(n);
  const y = D.bp(x, (t) => f0 * Math.pow(f1 / f0, Math.min(1, t / dur)), q);
  return D.mul(y, (t) => Math.pow(Math.sin(Math.PI * Math.min(1, t / dur)), shape));
}
// stick-slip friction (creaks, squeaks): an impulse train at `rate` Hz through resonators
export function creak(dur, rate, modes, { jitter = 0.08, amp = () => 1 } = {}) {
  const n = S(dur), e = zeros(n); let next = 0;
  for (let i = 0; i < n; i++) if (i >= next) { const t = i / SR; e[i] = amp(t) * (0.7 + 0.3 * rnd()); next = i + SR / Math.max(4, D.P(rate, i)) * (1 + (rnd() * 2 - 1) * jitter); }
  return D.reson(e, modes);
}
// paper: crinkle grains + a smooth slide component
export function paper(dur, { density = 140, amp = () => 1, slide = 0.35, lo = 1800, hi = 7000 } = {}) {
  const n = S(dur), o = zeros(n), c = Math.floor(density * dur);
  for (let k = 0; k < c; k++) { const t = rr(0, dur); const a = amp(t); if (a <= 0.01) continue; addAt(o, D.bp(noiseHit(0.008, rr(0.0005, 0.003), 0.0002), rr(lo, hi), rr(0.8, 3)), t, a * rr(0.2, 1) * (rnd() < 0.5 ? -1 : 1)); }
  const s = D.mul(D.bp(D.white(n), 3500, 0.6), (t) => amp(t) * slide * 0.5);
  return add(o, s);
}
// cloth rustle
export function cloth(dur, amp = (t) => 1, f = 1600) { const n = S(dur); return D.mul(D.bp(D.white(n), (t) => f * (1 + 0.3 * Math.sin(t * 37)), 0.9), (t) => amp(t) * (0.6 + 0.4 * Math.abs(Math.sin(t * 53 + rnd() * 0.2)))); }
// film / record crackle
export function crackle(n, rate = 60, popRate = 3, popAmp = 0.6) {
  const o = zeros(n);
  for (let i = 0; i < n; i++) {
    if (rnd() < rate / SR) o[i] += Math.pow(rnd(), 3) * (rnd() < 0.5 ? -1 : 1);
    if (rnd() < popRate / SR) { const p = D.lp(noiseHit(0.01, 0.0015), rr(1500, 4000)); add(o, nrm(p), i, popAmp * rr(0.3, 1)); }
  }
  return D.hp(o, 900);
}
// additive pluck (harp / saung-like). f in Hz
export function pluck(f, dur, { tau = 0.9, bright = 0.6, harm = 8, att = 0.002, body = 0.0 } = {}) {
  const n = S(dur), o = zeros(n);
  for (let k = 1; k <= harm; k++) {
    const fk = f * k * (1 + 0.0004 * k * k); if (fk > SR * 0.45) break;
    const a = (k === 1 ? 1 : Math.pow(bright, k - 1) / Math.pow(k, 0.8)), tk = tau / (1 + (k - 1) * 0.7), w = TAU * fk / SR;
    const ph = rnd() * 0.3;
    for (let i = 0; i < n; i++) o[i] += Math.sin(w * i + ph) * a * Math.exp(-i / SR / tk);
  }
  for (let i = 0; i < Math.min(n, S(att)); i++) o[i] *= i / S(att);
  if (body > 0) add(o, D.mul(D.lp(noiseHit(0.03, 0.004), 2500), body));
  return o;
}
// soft mallet (bamboo xylophone / marimba-like) – harmonic partials 1, 3(ish) and 4 with fast decay
export function mallet(f, dur = 0.8, { tau = 0.35, hard = 0.5, partials = [[1, 1, 1], [3.0, 0.25, 0.35], [4.0, 0.35, 0.25]] } = {}) {
  const n = S(dur), o = zeros(n);
  for (const [r, a, td] of partials) { const w = TAU * f * r / SR; if (f * r > SR * 0.45) continue; for (let i = 0; i < n; i++) o[i] += Math.sin(w * i) * a * Math.exp(-i / SR / (tau * td)); }
  for (let i = 0; i < Math.min(n, S(0.003)); i++) o[i] *= i / S(0.003);
  add(o, D.mul(D.bp(noiseHit(0.02, 0.002), f * 3, 1.5), hard * 0.3));
  return o;
}
// slow pad chord (sum of detuned soft partials)
export function padChord(dur, freqs, { att = 0.6, rel = 1.0, detune = 0.003, harm = 3, bright = 0.35, trem = 0 } = {}) {
  const n = S(dur), o = zeros(n);
  for (const f of freqs) for (const dt of [-detune, detune]) for (let k = 1; k <= harm; k++) {
    const w = TAU * f * k * (1 + dt) / SR, a = Math.pow(bright, k - 1) / k, ph = rnd() * TAU;
    for (let i = 0; i < n; i++) o[i] += Math.sin(w * i + ph) * a;
  }
  return D.mul(o, (t) => Math.min(1, t / att) * Math.min(1, Math.max(0, (dur - t) / rel)) * (1 - trem + trem * (0.5 + 0.5 * Math.sin(TAU * 4 * t))));
}
// soft tone with attack and decay
export function tone(f, dur, { type = "sin", att = 0.005, tau = 0.2, lpF = 0 } = {}) {
  let x = D.mul(D.osc(S(dur), f, type), D.decay(S(dur), tau, att));
  if (lpF) x = D.lp(x, lpF);
  return x;
}
// heartbeat "lub-dub"
export function heartbeat(amp = 1, f = 52, gap = 0.27) {
  const o = zeros(S(gap + 0.45));
  add(o, thump(0.35, f * 1.7, f, 0.075, 0.02), 0, 1);
  add(o, D.mul(D.lp(noiseHit(0.12, 0.03, 0.004), 180), 1), 0, 0.5);
  add(o, thump(0.3, f * 2, f * 1.15, 0.055, 0.015), S(gap), 0.7);
  add(o, D.mul(D.lp(noiseHit(0.1, 0.02, 0.003), 220), 1), S(gap), 0.35);
  add(o, D.mul(D.bp(noiseHit(0.08, 0.015, 0.002), 500, 1.2), 1), 0, 0.25);
  add(o, D.mul(D.bp(noiseHit(0.08, 0.012, 0.002), 650, 1.2), 1), S(gap), 0.18);
  return D.mul(D.sat(o, 3), amp);
}
// crickets: pulse-train chirps on a sine carrier
export function crickets(n, { f = 4500, pulseRate = 30, pulses = 3, gap = 0.6, jitter = 0.25, slide = 0.03 } = {}) {
  const o = zeros(n); let t = rr(0, gap);
  while (t < n / SR) {
    for (let p = 0; p < pulses; p++) {
      const s0 = S(t + p / pulseRate), pn = S(0.6 / pulseRate);
      for (let j = 0; j < pn && s0 + j < n; j++) { const w = 0.5 - 0.5 * Math.cos(TAU * j / pn), ff = f * (1 - slide * j / pn); o[s0 + j] += (Math.sin(TAU * ff * (s0 + j) / SR) + 0.12 * Math.sin(TAU * 2 * ff * (s0 + j) / SR)) * w; }
    }
    t += pulses / pulseRate + gap * (1 + (rnd() * 2 - 1) * jitter);
  }
  return o;
}
// frog croak: buzzy pulse train through formants
export function frogCroak({ f0 = 230, pulses = 8, rate = 22, formants = [650, 1400], q = 5 } = {}) {
  const n = S(pulses / rate + 0.06), src = zeros(n);
  for (let p = 0; p < pulses; p++) {
    const s0 = S(p / rate), pn = S(0.75 / rate), ff = f0 * rr(0.97, 1.03), a = 0.6 + 0.4 * Math.sin(Math.PI * (p + 0.5) / pulses);
    const sw = D.osc(pn, ff, "saw");
    for (let j = 0; j < pn; j++) src[s0 + j] += sw[j] * Math.sin(Math.PI * j / pn) * a;
  }
  const o = zeros(n); formants.forEach((fm, i) => add(o, D.bp(src, fm, q), 0, i === 0 ? 1 : 0.6));
  return nrm(o);
}
// tree-frog peep (short upward chirp)
export function frogPeep(f = 2600, dur = 0.045) { const n = S(dur); return D.mul(D.osc(n, (t) => f * (0.85 + 0.25 * t / dur)), (t) => Math.sin(Math.PI * t / dur)); }
// bird "chip": fast downward FM sweep
export function birdChip(f0 = 6000, f1 = 3800, dur = 0.05) { const n = S(dur); return D.mul(D.osc(n, (t) => f0 + (f1 - f0) * Math.pow(t / dur, 0.6)), (t) => Math.pow(Math.sin(Math.PI * t / dur), 1.5)); }
// bird whistle phrase: list of [freqStart, freqEnd, dur]
export function birdWhistle(notes, { vib = 0.01, gapMs = 30 } = {}) {
  const tot = notes.reduce((a, n) => a + n[2] + gapMs / 1000, 0), o = zeros(S(tot)); let t0 = 0;
  for (const [fa, fb, d] of notes) {
    const n = S(d);
    const x = D.mul(D.osc(n, (t) => (fa + (fb - fa) * (t / d)) * (1 + vib * Math.sin(TAU * 28 * t))), (t) => Math.pow(Math.sin(Math.PI * t / d), 0.8));
    add(o, x, S(t0)); add(o, D.mul(D.osc(n, (t) => 2 * (fa + (fb - fa) * (t / d))), (t) => 0.08 * Math.sin(Math.PI * t / d)), S(t0));
    t0 += d + gapMs / 1000;
  }
  return o;
}
// dove coo
export function coo(f = 480, dur = 0.35) { const n = S(dur); const x = D.mul(D.osc(n, (t) => f * (1 + 0.06 * Math.sin(Math.PI * t / dur))), (t) => Math.pow(Math.sin(Math.PI * t / dur), 2)); return D.lp(D.add(x, D.mul(D.osc(n, (t) => f * 2), (t) => 0.15 * Math.pow(Math.sin(Math.PI * t / dur), 2))), 1500); }
// electrical buzz with stutter gating
export function buzz(dur, f = 100, { stutter = 0.5, bpF = 2200 } = {}) {
  const n = S(dur), x = D.sat(D.add(D.osc(n, f, "saw"), D.osc(n, f * 2.01, "sqr"), 0, 0.4), 3);
  const g = zeros(n); let on = 1, next = 0;
  for (let i = 0; i < n; i++) { if (i >= next) { on = rnd() < stutter ? 1 : 0.1; next = i + S(rr(0.015, 0.06)); } g[i] = on; }
  return D.mul(D.bp(x, bpF, 0.7), D.lp1(g, 300));
}
// phone / small speaker colouring
export function smallSpeaker(x, lo = 600, hi = 4500, drive = 1.6) { return D.sat(D.lp(D.hp(x, lo, 0.9), hi, 0.9), drive); }
// simple beep (square/sine) with soft edges
export function beep(f, dur, type = "sqr", lpF = 6000) { const n = S(dur); return D.lp(D.mul(D.osc(n, f, type), (t) => Math.min(1, t / 0.003) * Math.min(1, (dur - t) / 0.004)), lpF); }
