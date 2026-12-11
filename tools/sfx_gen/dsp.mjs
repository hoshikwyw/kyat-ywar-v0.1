// Small DSP toolkit for offline sound synthesis (mono Float32Array, stereo {L,R}).
// Everything is deterministic: call seed() before generating a sound.
import { writeFileSync } from "node:fs";

export const SR = 44100;
export const TAU = Math.PI * 2;

// ---------- random ----------
let _s = 1;
export function seed(n) { _s = (n >>> 0) || 1; }
export function hashSeed(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export function rnd() { _s |= 0; _s = (_s + 0x6D2B79F5) | 0; let t = Math.imul(_s ^ (_s >>> 15), 1 | _s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
export const rr = (a, b) => a + (b - a) * rnd();
export const ri = (a, b) => Math.floor(a + (b - a + 1) * rnd());
export const pick = (a) => a[Math.floor(rnd() * a.length)];
export const logr = (a, b) => Math.exp(rr(Math.log(a), Math.log(b)));

// ---------- basics ----------
export const S = (s) => Math.max(0, Math.round(s * SR));
export const zeros = (n) => new Float32Array(Math.max(0, Math.round(n)));
export const buf = (s) => new Float32Array(S(s));
export const db = (d) => Math.pow(10, d / 20);
export const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
// parameter: number, function(tSec, i) or array
export const P = (p, i) => (typeof p === "number" ? p : typeof p === "function" ? p(i / SR, i) : p[Math.min(i, p.length - 1)]);

// ---------- noise ----------
export function white(n) { const o = zeros(n); for (let i = 0; i < o.length; i++) o[i] = rnd() * 2 - 1; return o; }
export function pink(n) {
  const o = zeros(n); let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < o.length; i++) {
    const w = rnd() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
    o[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
  }
  return o;
}
export function brown(n) { const o = zeros(n); let y = 0; for (let i = 0; i < o.length; i++) { y += (rnd() * 2 - 1) * 0.02; y *= 0.997; o[i] = y * 4; } return o; }

// ---------- filters ----------
export function lp1(x, f) {
  const n = x.length, o = zeros(n), c = typeof f === "number"; let a = 1 - Math.exp(-TAU * (c ? f : P(f, 0)) / SR), y = 0;
  for (let i = 0; i < n; i++) { if (!c && (i & 15) === 0) a = 1 - Math.exp(-TAU * Math.max(1, P(f, i)) / SR); y += a * (x[i] - y); o[i] = y; }
  return o;
}
export function hp1(x, f) { const l = lp1(x, f), o = zeros(x.length); for (let i = 0; i < o.length; i++) o[i] = x[i] - l[i]; return o; }
// Simper TPT state-variable filter. mode: lp | hp | bp (peak gain = Q) | bpn (unity peak) | notch
export function svf(x, mode, f, q = 0.707) {
  const n = x.length, o = zeros(n), fc = typeof f === "number", qc = typeof q === "number";
  let ic1 = 0, ic2 = 0, k, a1, a2, a3;
  const coef = (ff, qq) => { ff = Math.min(Math.max(ff, 8), SR * 0.49); const g = Math.tan(Math.PI * ff / SR); k = 1 / Math.max(0.05, qq); a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2; };
  coef(P(f, 0), P(q, 0));
  const m = mode === "lp" ? 0 : mode === "hp" ? 1 : mode === "bp" ? 2 : mode === "bpn" ? 3 : 4;
  for (let i = 0; i < n; i++) {
    if ((!fc || !qc) && (i & 15) === 0) coef(P(f, i), P(q, i));
    const v0 = x[i], v3 = v0 - ic2, v1 = a1 * ic1 + a2 * v3, v2 = ic2 + a2 * ic1 + a3 * v3;
    ic1 = 2 * v1 - ic1; ic2 = 2 * v2 - ic2;
    o[i] = m === 0 ? v2 : m === 1 ? v0 - k * v1 - v2 : m === 2 ? v1 : m === 3 ? v1 * k : v0 - k * v1;
  }
  return o;
}
export const lp = (x, f, q = 0.707) => svf(x, "lp", f, q);
export const hp = (x, f, q = 0.707) => svf(x, "hp", f, q);
export const bp = (x, f, q = 1) => svf(x, "bpn", f, q);
// bank of two-pole resonators: modes [[freq, tauSec, gain]] ; an impulse of 1 rings with amplitude = gain
export function reson(x, modes) {
  const n = x.length, o = zeros(n);
  for (const [f, tau, g] of modes) {
    if (f >= SR * 0.48) continue;
    const r = Math.exp(-1 / (tau * SR)), w = TAU * f / SR, c1 = 2 * r * Math.cos(w), c2 = -r * r, b0 = g * Math.sin(w);
    let y1 = 0, y2 = 0;
    for (let i = 0; i < n; i++) { const y = b0 * x[i] + c1 * y1 + c2 * y2; y2 = y1; y1 = y; o[i] += y; }
  }
  return o;
}

// ---------- oscillators / envelopes ----------
function blep(t, dt) { if (t < dt) { t /= dt; return t + t - t * t - 1; } if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; } return 0; }
export function osc(n, f, type = "sin", ph = 0) {
  const o = zeros(n), c = typeof f === "number"; let inc = c ? f / SR : 0;
  for (let i = 0; i < o.length; i++) {
    if (!c) inc = P(f, i) / SR;
    let v;
    if (type === "sin") v = Math.sin(TAU * ph);
    else if (type === "tri") v = 4 * Math.abs(ph - 0.5) - 1;
    else if (type === "saw") v = 2 * ph - 1 - blep(ph, inc);
    else v = (ph < 0.5 ? 1 : -1) + blep(ph, inc) - blep((ph + 0.5) % 1, inc);
    o[i] = v; ph += inc; ph -= Math.floor(ph);
  }
  return o;
}
// piecewise-linear envelope, pts = [[tSec, value], ...]
export function env(n, pts) {
  const o = zeros(n); let k = 0;
  for (let i = 0; i < o.length; i++) {
    const t = i / SR; while (k < pts.length - 2 && t > pts[k + 1][0]) k++;
    const [t0, v0] = pts[k], [t1, v1] = pts[k + 1] || pts[k];
    const u = t1 > t0 ? Math.min(1, Math.max(0, (t - t0) / (t1 - t0))) : 1;
    o[i] = v0 + (v1 - v0) * u;
  }
  return o;
}
export function decay(n, tau, att = 0.0005) { const o = zeros(n); for (let i = 0; i < o.length; i++) { const t = i / SR; o[i] = (att > 0 ? Math.min(1, t / att) : 1) * Math.exp(-Math.max(0, t - att) / tau); } return o; }

// ---------- array ops ----------
export function mul(x, e) { const o = zeros(x.length); for (let i = 0; i < o.length; i++) o[i] = x[i] * (typeof e === "number" ? e : P(e, i)); return o; }
export function add(dst, src, off = 0, g = 1) { off = Math.round(off); const a = Math.max(0, -off), b = Math.min(src.length, dst.length - off); for (let i = a; i < b; i++) dst[i + off] += src[i] * g; return dst; }
export const addAt = (dst, src, t, g = 1) => add(dst, src, S(t), g);
export function addWrap(dst, src, off, g = 1) { const L = dst.length; off = Math.round(off); for (let i = 0; i < src.length; i++) dst[(((i + off) % L) + L) % L] += src[i] * g; return dst; }
export function mix(n, ...parts) { const o = zeros(n); for (const p of parts) if (p) add(o, p[0], S(p[1] || 0), p[2] ?? 1); return o; }
export function reverse(x) { const o = zeros(x.length); for (let i = 0; i < o.length; i++) o[i] = x[x.length - 1 - i]; return o; }
export function resample(x, ratio) { const n = Math.floor(x.length / ratio), o = zeros(n); for (let i = 0; i < n; i++) { const p = i * ratio, j = Math.floor(p), u = p - j; o[i] = (x[j] || 0) * (1 - u) + (x[j + 1] || 0) * u; } return o; }
// variable speed read (rate function of output time) – tape wow / slow-down
export function varispeed(x, rate, nOut) { const o = zeros(nOut); let p = 0; for (let i = 0; i < nOut; i++) { const j = Math.floor(p), u = p - j; if (j + 1 >= x.length) break; o[i] = x[j] * (1 - u) + x[j + 1] * u; p += P(rate, i); } return o; }
export function sat(x, drive = 2) { const o = zeros(x.length), d = Math.tanh(drive); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(x[i] * drive) / d; return o; }
export function pad(x, sec) { const o = zeros(x.length + S(sec)); o.set(x); return o; }
export function concat(...xs) { const o = zeros(xs.reduce((a, x) => a + x.length, 0)); let p = 0; for (const x of xs) { o.set(x, p); p += x.length; } return o; }
export function fadeIn(x, sec) { const n = Math.min(x.length, S(sec)); for (let i = 0; i < n; i++) x[i] *= i / n; return x; }
export function fadeOut(x, sec) { const n = Math.min(x.length, S(sec)); for (let i = 0; i < n; i++) x[x.length - 1 - i] *= i / n; return x; }
export function peak(x) { let p = 0; for (let i = 0; i < x.length; i++) { const a = Math.abs(x[i]); if (a > p) p = a; } return p; }
export function rms(x) { let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, x.length)); }
export function nrm(x, p = 1) { const k = peak(x); return k > 0 ? mul(x, p / k) : x; }
export function echo(x, sec, fb, wet, lpF = 4000) { const d = S(sec), o = Float32Array.from(x), line = zeros(x.length); let y = 0; const a = 1 - Math.exp(-TAU * lpF / SR); for (let i = 0; i < x.length; i++) { const v = (i >= d ? line[i - d] : 0); y += a * (v - y); line[i] = x[i] + y * fb; o[i] += y * wet; } return o; }

// ---------- stereo ----------
export const st = (n) => ({ L: zeros(n), R: zeros(n) });
export function panGains(p) { const a = (p + 1) * Math.PI / 4; return [Math.cos(a) * Math.SQRT2, Math.sin(a) * Math.SQRT2]; }
export function place(s, x, off, g = 1, p = 0) { const [gl, gr] = panGains(p); add(s.L, x, off, g * gl); add(s.R, x, off, g * gr); return s; }
export const placeAt = (s, x, t, g = 1, p = 0) => place(s, x, S(t), g, p);
export function stMap(s, fn) { return { L: fn(s.L), R: fn(s.R) }; }
export function stPeak(s) { return Math.max(peak(s.L), peak(s.R)); }

// ---------- reverb (Freeverb style) ----------
export function reverb(inL, inR, { room = 0.7, damp = 0.5, wet = 0.25, dry = 1, width = 1 } = {}) {
  const combT = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617], apT = [556, 441, 341, 225], sp = 23;
  const fb = room * 0.28 + 0.7, d = damp * 0.4;
  const mk = (len) => ({ b: new Float32Array(len), i: 0, f: 0 });
  const cl = combT.map((t) => mk(t)), cr = combT.map((t) => mk(t + sp)), al = apT.map((t) => mk(t)), ar = apT.map((t) => mk(t + sp));
  const n = inL.length, oL = zeros(n), oR = zeros(n), w1 = wet * 3 * (width / 2 + 0.5), w2 = wet * 3 * ((1 - width) / 2);
  for (let i = 0; i < n; i++) {
    const xr = inR ? inR[i] : inL[i], inp = (inL[i] + xr) * 0.015; let sl = 0, sr = 0;
    for (let c = 0; c < 8; c++) {
      let q = cl[c]; let o = q.b[q.i]; q.f = o * (1 - d) + q.f * d; q.b[q.i] = inp + q.f * fb; if (++q.i >= q.b.length) q.i = 0; sl += o;
      q = cr[c]; o = q.b[q.i]; q.f = o * (1 - d) + q.f * d; q.b[q.i] = inp + q.f * fb; if (++q.i >= q.b.length) q.i = 0; sr += o;
    }
    for (let c = 0; c < 4; c++) {
      let q = al[c]; let bo = q.b[q.i]; let o = -sl + bo; q.b[q.i] = sl + bo * 0.5; if (++q.i >= q.b.length) q.i = 0; sl = o;
      q = ar[c]; bo = q.b[q.i]; o = -sr + bo; q.b[q.i] = sr + bo * 0.5; if (++q.i >= q.b.length) q.i = 0; sr = o;
    }
    oL[i] = sl * w1 + sr * w2 + inL[i] * dry; oR[i] = sr * w1 + sl * w2 + xr * dry;
  }
  return { L: oL, R: oR };
}
export const reverbMono = (x, o = {}) => reverb(x, null, { ...o, width: 1 }).L;
export const reverbSt = (s, o = {}) => reverb(s.L, s.R, o);

// ---------- loops ----------
// crossfade the X-sample tail into the head; result has length x.length - X and loops seamlessly
export function loopify(x, X, mode = "power") {
  const L = x.length - X, o = x.slice(0, L);
  for (let i = 0; i < X; i++) { const u = i / X; const wi = mode === "power" ? Math.sin(u * Math.PI / 2) : u, wo = mode === "power" ? Math.cos(u * Math.PI / 2) : 1 - u; o[i] = x[i] * wi + x[L + i] * wo; }
  return o;
}
// run a (time-invariant) process on a periodic signal so that its output is periodic too (e.g. reverb on a loop)
export function periodic(x, fn) { const L = x.length, y = fn(concat(x, x)); return y.slice(L, 2 * L); }
export function periodicSt(s, fn) { const L = s.L.length, y = fn({ L: concat(s.L, s.L), R: concat(s.R, s.R) }); return { L: y.L.slice(L, 2 * L), R: y.R.slice(L, 2 * L) }; }
export const fitF = (f, L) => Math.max(1, Math.round(f * L)) / L; // frequency with whole cycles in L seconds

// ---------- WAV ----------
export function writeWav24(path, chs) {
  const n = chs[0].length, nc = chs.length, ba = nc * 3, data = Buffer.alloc(n * ba); let p = 0;
  for (let i = 0; i < n; i++) for (let c = 0; c < nc; c++) { const v = Math.max(-1, Math.min(1, chs[c][i])); let s = Math.round(v * 8388607); if (s < 0) s += 16777216; data[p++] = s & 255; data[p++] = (s >> 8) & 255; data[p++] = (s >> 16) & 255; }
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8); h.write("fmt ", 12); h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20); h.writeUInt16LE(nc, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * ba, 28); h.writeUInt16LE(ba, 32); h.writeUInt16LE(24, 34);
  h.write("data", 36); h.writeUInt32LE(data.length, 40);
  writeFileSync(path, Buffer.concat([h, data]));
}
