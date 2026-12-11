// Synth instruments, song container, loudness (LUFS) and limiter for the music generator.
import * as D from "../sfx_gen/dsp.mjs";
import * as E from "../sfx_gen/elements.mjs";
const { SR, TAU, S, zeros, rr, rnd, add, nrm, mtof } = D;

// ---------- scales and the memory theme ----------
// D major pentatonic (D E F# A B). Theme = 2 phrases x 16 beats: [beats, midi|null]
export const THEME_A = [[1, 69], [0.5, 71], [0.5, 69], [1, 66], [1, 64], [1.5, 62], [0.5, 64], [2, 66], [1, 69], [1, 74], [0.5, 71], [0.5, 69], [1, 66], [3, 64], [1, null]];
export const THEME_B = [[1, 66], [1, 69], [1, 71], [1, 74], [1.5, 76], [0.5, 74], [1, 71], [1, 69], [0.5, 71], [0.5, 69], [1, 66], [1, 64], [0.5, 66], [0.5, 64], [4, 62]];
export const PENTA = [0, 2, 4, 7, 9]; // relative to D
export const minorize = (m) => { const pc = ((m - 62) % 12 + 12) % 12; return pc === 4 ? m - 1 : pc === 9 ? m - 1 : m; }; // F#->F, B->Bb (D minor-ish colour)
export const scaleNote = (deg, base = 62) => base + 12 * Math.floor(deg / 5) + PENTA[((deg % 5) + 5) % 5];
export const degOf = (m, base = 62) => { const r = m - base, o = Math.floor(r / 12), pc = ((r % 12) + 12) % 12; let k = PENTA.indexOf(pc); if (k < 0) k = PENTA.findIndex((p) => p > pc) - 1; return o * 5 + Math.max(0, k); };
export function notesOf(phrase, startBeat = 0, tr = 0, map = (m) => m) { const out = []; let b = startBeat; for (const [d, m] of phrase) { if (m != null) out.push({ beat: b, m: map(m) + tr, beats: d }); b += d; } return out; }

// ---------- song container (stereo; loops wrap note tails into the start) ----------
export class Song {
  constructor(sec, loop) { this.sec = sec; this.n = S(sec); this.L = zeros(this.n); this.R = zeros(this.n); this.loop = loop; }
  put(x, t, g = 1, pan = 0) {
    const [gl, gr] = D.panGains(pan), off = S(t);
    if (this.loop) { D.addWrap(this.L, x, off, g * gl); D.addWrap(this.R, x, off, g * gr); }
    else { D.add(this.L, x, off, g * gl); D.add(this.R, x, off, g * gr); }
  }
  putSt(s, t, g = 1) { const off = S(t); for (const ch of ["L", "R"]) (this.loop ? D.addWrap : D.add)(this[ch], s[ch], off, g); }
}

// ---------- instruments ----------
// saung-like harp: additive pluck that settles from slightly sharp (a soft "twang")
export function harp(m, dur = 2.5, { vel = 1, bright = 0.5, bend = 0.012, tauMul = 1 } = {}) {
  const f0 = mtof(m), n = S(dur), o = zeros(n), H = 9, tau = 1.5 * tauMul * Math.pow(220 / f0, 0.35);
  const amps = [], dec = [], env = [];
  for (let k = 1; k <= H; k++) { amps[k] = f0 * k > SR * 0.4 ? 0 : (k === 1 ? 1 : Math.pow(bright, k - 1) / Math.pow(k, 0.5)) * (1 + 0.35 * Math.sin(k * 2.1)); dec[k] = Math.exp(-1 / ((tau / (1 + (k - 1) * 0.55)) * SR)); env[k] = 1; }
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR; ph += f0 * (1 + bend * Math.exp(-t / 0.06)) / SR; if (ph > 1e6) ph -= 1e6;
    let v = 0; for (let k = 1; k <= H; k++) { if (amps[k]) v += Math.sin(TAU * ph * k) * amps[k] * env[k]; env[k] *= dec[k]; }
    o[i] = v * (i < 80 ? i / 80 : 1);
  }
  add(o, D.mul(D.bp(E.noiseHit(0.02, 0.003), f0 * 4, 1.5), 0.08));
  return D.mul(o, vel * 0.5);
}
// pattala-like bamboo xylophone
export function pattala(m, { vel = 1, tau = 0.25 } = {}) {
  const f = mtof(m), o = E.mallet(f, 0.9, { tau, hard: 0.6, partials: [[1, 1, 1], [2.92, 0.22, 0.3], [5.8, 0.08, 0.12]] });
  add(o, D.mul(D.bp(E.noiseHit(0.03, 0.004), 1800, 1.2), 0.15));
  return D.mul(D.lp(o, 6000), vel * 0.6);
}
// soft wooden clapper (two slats, tiny flam)
export function clapper(vel = 1) {
  const k = () => E.knock([[rr(1050, 1150), 0.018, 1], [rr(2400, 2600), 0.01, 0.5], [4100, 0.005, 0.25]], { exc: 0.0006 });
  const o = zeros(S(0.15)); add(o, k(), 0, 1); add(o, k(), S(rr(0.006, 0.012)), 0.7);
  return D.mul(o, vel * 0.5);
}
// low soft drum (frame-drum / muffled tom)
export function lowDrum(vel = 1, f = 70) { const o = E.thump(0.7, f * 2, f, 0.18, 0.02); add(o, nrm(D.lp(E.noiseHit(0.2, 0.03, 0.002), 400)), 0, 0.3); return D.mul(D.sat(o, 1.5), vel * 0.7); }
export function woodTick(f = 2200, vel = 1) { const o = E.knock([[f, 0.012, 1], [f * 1.55, 0.008, 0.6], [f * 2.3, 0.005, 0.35]], { exc: 0.0004 }); add(o, E.thump(0.04, f / 6, f / 10, 0.006), 0, 0.3); return D.mul(o, vel * 0.4); }
// reedy wind melody line: notes [{t, m, dur}] (seconds) -> one legato buffer
export function reedLine(notes, { vib = 0.007, lpF = 2600, breath = 0.06, att = 0.07 } = {}) {
  const end = Math.max(...notes.map((n) => n.t + n.dur)) + 0.4, n = S(end), freq = new Float32Array(n), amp = new Float32Array(n);
  let prev = mtof(notes[0].m);
  for (const nt of notes) {
    const f = mtof(nt.m), a = S(nt.t), b = Math.min(n, S(nt.t + nt.dur)), g = S(0.05), rel = S(Math.min(0.12, nt.dur * 0.3));
    for (let i = a; i < b + rel && i < n; i++) { const j = i - a; freq[i] = j < g ? prev + (f - prev) * (j / g) : f; const e = Math.min(1, j / S(att)) * (i < b ? 1 : 1 - (i - b) / rel); amp[i] = Math.max(amp[i], e * (nt.vel ?? 1)); }
    prev = f;
  }
  for (let i = 1; i < n; i++) if (!freq[i]) freq[i] = freq[i - 1];
  const fv = (t, i) => (freq[i] || prev) * (1 + vib * Math.sin(TAU * 5.2 * t) * Math.min(1, amp[i] * 1.5));
  const saw = D.osc(n, fv, "saw"), sq = D.osc(n, fv, "sqr");
  let x = zeros(n); add(x, saw, 0, 0.6); add(x, sq, 0, 0.25);
  x = D.lp(x, lpF, 0.8); add(x, D.bp(x, 1250, 3), 0, 0.8); add(x, D.bp(x, 2700, 4), 0, 0.3);
  add(x, D.mul(D.bp(D.white(n), fv, 6), 0.5 * breath / 0.06));
  return D.mul(x, (t, i) => amp[i] * 0.35);
}
// sustained pad / drone (notes as midi)
export function drone(sec, midis, { att = 2, rel = 2, bright = 0.3, lpF = 1500, vel = 1 } = {}) { return D.mul(D.lp(E.padChord(sec, midis.map(mtof), { att, rel, bright, harm: 4, detune: 0.0025 }), lpF), vel * 0.15); }
// bowed dissonant cluster (saw pad)
export function bowed(sec, midis, { att = 1.5, rel = 1.5, lpF = 1200, vel = 1 } = {}) {
  const n = S(sec), o = zeros(n);
  for (const m of midis) for (const dt of [-0.004, 0.004]) add(o, D.osc(n, (t) => mtof(m) * (1 + dt) * (1 + 0.003 * Math.sin(TAU * 5 * t + m))), 0, 0.12);
  return D.mul(D.lp(o, lpF), (t) => vel * Math.min(1, t / att) * Math.min(1, Math.max(0, (sec - t) / rel)));
}
// warped-record effect for a mono layer: wow/flutter, speed curve, muffling, crackle
export function warp(x, { wow = 0.012, wowRate = 0.55, flutter = 0.003, speed = () => 1, lpF = 2200, crackle = 0.25, hiss = 0.01, outSec = 0 } = {}) {
  const nOut = outSec ? S(outSec) : x.length;
  let y = D.varispeed(x, (t) => speed(t) * (1 + wow * Math.sin(TAU * wowRate * t) + flutter * Math.sin(TAU * 7.3 * t)), nOut);
  y = D.lp(y, lpF, 0.6);
  const pk = D.peak(y) || 1;
  if (crackle) add(y, D.mul(E.crackle(nOut, 220, 6, 0.6), crackle * pk));
  if (hiss) add(y, D.mul(D.hp(D.white(nOut), 3000), hiss * pk));
  return y;
}

// ---------- loudness (ITU-R BS.1770 / EBU R128 integrated) ----------
function biquad(x, b0, b1, b2, a1, a2) { const o = zeros(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < x.length; i++) { const y = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = y; o[i] = y; } return o; }
function kWeight(x) {
  let f0 = 1681.974450955533, G = 3.999843853973347, Q = 0.7071752369554196, K = Math.tan(Math.PI * f0 / SR), Vh = Math.pow(10, G / 20), Vb = Math.pow(Vh, 0.4996667741545416);
  let a0 = 1 + K / Q + K * K;
  const y = biquad(x, (Vh + Vb * K / Q + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q + K * K) / a0, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0);
  f0 = 38.13547087602444; Q = 0.5003270373238773; K = Math.tan(Math.PI * f0 / SR); a0 = 1 + K / Q + K * K;
  return biquad(y, 1, -2, 1, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0);
}
export function lufs(chs) {
  const kw = chs.map(kWeight), n = kw[0].length, bl = S(0.4), hop = S(0.1), z = [];
  for (let s = 0; s + bl <= n; s += hop) { let sum = 0; for (const c of kw) { let a = 0; for (let i = s; i < s + bl; i++) a += c[i] * c[i]; sum += a / bl; } z.push(sum); }
  const L = (v) => -0.691 + 10 * Math.log10(v);
  const g1 = z.filter((v) => L(v) > -70); if (!g1.length) return -100;
  const rel = L(g1.reduce((a, b) => a + b, 0) / g1.length) - 10, g2 = g1.filter((v) => L(v) > rel);
  return L(g2.reduce((a, b) => a + b, 0) / g2.length);
}
// look-ahead peak limiter (stereo-linked)
export function limit(chs, ceilDb = -1.5, laSec = 0.005, relSec = 0.08) {
  const c = D.db(ceilDb), n = chs[0].length, la = S(laSec), req = new Float32Array(n);
  for (let i = 0; i < n; i++) { let p = 0; for (const x of chs) p = Math.max(p, Math.abs(x[i])); req[i] = p > c ? c / p : 1; }
  // sliding min of req over [i, i+2la] (monotonic deque)
  const W = la * 2, mn = new Float32Array(n), dq = new Int32Array(n); let h = 0, t = 0, j = 0;
  for (let i = 0; i < n; i++) {
    while (j < n && j <= i + W) { while (t > h && req[dq[t - 1]] >= req[j]) t--; dq[t++] = j; j++; }
    while (dq[h] < i) h++;
    mn[i] = req[dq[h]];
  }
  // moving average over the last la samples (stays <= req), then release smoothing
  const g = new Float32Array(n), r = Math.exp(-1 / (relSec * SR)); let cur = 1, acc = 0;
  for (let i = 0; i < n; i++) { acc += mn[i] - (i >= la ? mn[i - la] : 1); const avg = acc / la + 1; const a2 = avg; cur = a2 < cur ? a2 : a2 + (cur - a2) * r; g[i] = cur; }
  return chs.map((x) => { const o = zeros(n); for (let i = 0; i < n; i++) o[i] = x[i] * g[i]; return o; });
}
