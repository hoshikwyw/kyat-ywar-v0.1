// Kyat Ywar background music generator (fully synthesised).
// Usage: node tools/music_gen/generate.mjs [track-name-filter ...]
import * as D from "../sfx_gen/dsp.mjs";
import * as E from "../sfx_gen/elements.mjs";
import { encodeAndCheck, buildPreview, PROJECT, pool } from "../sfx_gen/pipeline.mjs";
import { THEME_A, THEME_B, minorize, scaleNote, degOf, notesOf, Song, harp, pattala, clapper, lowDrum, woodTick, reedLine, drone, bowed, warp, lufs, limit } from "./inst.mjs";
import { mkdirSync, writeFileSync, statSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const { SR, TAU, S, zeros, rr, ri, rnd, add, mtof, pick } = D;
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(PROJECT, "audio", "music");
const ROOTS = [50, 50, 47, 45, 50, 52, 45, 50]; // bass roots under the 8 theme bars

// ---------------- musical helpers ----------------
function harpTheme(s, t0, bpm, phrase, { tr = 0, g = 1, pan = 0, map = (m) => m, oct = 0, grace = true, ring = 2.6, bright = 0.5, detune = 0, notes = 99 } = {}) {
  const b = 60 / bpm; let k = 0;
  for (const nt of notesOf(phrase, 0, tr, map)) {
    if (k++ >= notes) break;
    const t = t0 + nt.beat * b, v = rr(0.8, 1), m = nt.m + (detune ? rr(-detune, detune) : 0);
    s.put(harp(m, Math.max(ring, nt.beats * b * 1.4), { vel: v, bright }), t, g, pan);
    if (oct) s.put(harp(m + oct, ring, { vel: v * 0.3, bright }), t + 0.012, g, -pan);
    if (grace && nt.beats >= 1.5 && rnd() < 0.6) s.put(harp(map(scaleNote(degOf(nt.m - tr) + 1)) + tr, 0.6, { vel: 0.3, bright }), Math.max(0, t - 0.075), g, pan);
  }
}
function reedTheme(s, t0, bpm, phrase, { tr = 0, g = 1, pan = 0, map = (m) => m, lpF = 2600, harmony = 0, notes = 99 } = {}) {
  const b = 60 / bpm, ns = notesOf(phrase, 0, tr, map).slice(0, notes).map((n) => ({ t: n.beat * b, m: harmony ? map(scaleNote(degOf(n.m - tr) + harmony)) + tr : n.m, dur: n.beats * b * 0.95, vel: rr(0.85, 1) }));
  s.put(reedLine(ns, { lpF }), t0, g, pan);
}
function ostinato(s, t0, bpm, bars, { pattern = [[0, 0], [2, 7]], g = 0.5, pan = 0.25, roots = ROOTS, map = (m) => m, tau = 1, startBar = 0 } = {}) {
  const b = 60 / bpm;
  for (let k = 0; k < bars; k++) { const r = roots[(startBar + k) % roots.length]; for (const [beat, iv] of pattern) s.put(harp(map(r + iv), 2.2 * tau, { vel: rr(0.75, 0.95), bright: 0.4, tauMul: tau, bend: 0.006 }), t0 + (k * 4 + beat) * b, g, pan); }
}
function droneBars(s, t0, bpm, bars, midis, g = 1, { chunk = 4, lpF = 1200 } = {}) {
  const bar = 240 / bpm;
  for (let k = 0; k < bars; k += chunk) s.put(drone(chunk * bar + 2.5, midis, { att: 2, rel: 2.5, lpF }), t0 + k * bar - 1, g, 0);
}
function clap(s, t0, bpm, bars, beats = [1, 3], g = 0.3) { const b = 60 / bpm; for (let k = 0; k < bars; k++) for (const bt of beats) s.put(clapper(rr(0.7, 1)), t0 + (k * 4 + bt) * b, g, -0.35); }
function pattalaRun(s, t, bpm, fromDeg, count, dir = -1, step = 0.25, g = 0.35, map = (m) => m) { const b = 60 / bpm; for (let i = 0; i < count; i++) s.put(pattala(map(scaleNote(fromDeg + dir * i)), { vel: rr(0.7, 1) }), t + i * step * b, g, 0.4); }
const mono = (s) => { const o = zeros(s.n); for (let i = 0; i < s.n; i++) o[i] = 0.5 * (s.L[i] + s.R[i]); return o; };
const rollChord = (s, t, midis, g = 0.5, gap = 0.06) => midis.forEach((m, i) => s.put(harp(m, 5, { vel: 0.8, bright: 0.45, tauMul: 1.4 }), t + i * gap, g, (i / midis.length - 0.5) * 0.8));

// ---------------- tracks ----------------
function mainMenu() {
  const bpm = 84, b = 60 / bpm, bar = 4 * b, s = new Song(40 * bar, true);
  droneBars(s, 0, bpm, 40, [38, 45, 50], 0.9);
  ostinato(s, 0, bpm, 4, { pattern: [[0, 0], [2, 7]], g: 0.4 });
  ostinato(s, 4 * bar, bpm, 8, { pattern: [[0, 0], [1.5, 7], [2, 12], [3, 7]], g: 0.35 });
  harpTheme(s, 4 * bar, bpm, THEME_A, { g: 0.9, pan: -0.1 }); harpTheme(s, 8 * bar, bpm, THEME_B, { g: 0.9, pan: -0.1 });
  for (let k = 4; k < 12; k++) s.put(pattala(scaleNote(ri(10, 13)), { vel: 0.6 }), (k * 4 + 2.5) * b, 0.25, 0.45);
  reedTheme(s, 12 * bar, bpm, THEME_A, { g: 0.8, pan: 0.05 }); reedTheme(s, 16 * bar, bpm, THEME_B, { g: 0.8, pan: 0.05 });
  ostinato(s, 12 * bar, bpm, 8, { pattern: [[0, 0], [0.5, 7], [1, 12], [1.5, 7], [2, 0], [2.5, 7], [3, 12], [3.5, 7]], g: 0.28, pan: -0.3 });
  for (let k = 12; k < 20; k++) for (const bt of [1.5, 3.5]) s.put(pattala(scaleNote(ri(9, 12)), { vel: 0.5 }), (k * 4 + bt) * b, 0.2, 0.5);
  clap(s, 12 * bar, bpm, 8, [1, 3], 0.22);
  for (let k = 20; k < 24; k++) pattalaRun(s, (k * 4) * b, bpm, 14 - (k % 2), 8, -1, 0.5, 0.28);
  ostinato(s, 20 * bar, bpm, 4, { pattern: [[0, 0], [2, 7], [3, 12]], g: 0.35 });
  harpTheme(s, 21 * bar, bpm, THEME_A, { g: 0.6, notes: 5, pan: 0.2 });
  harpTheme(s, 24 * bar, bpm, THEME_A, { g: 0.85, oct: 12, pan: -0.1 });
  ostinato(s, 24 * bar, bpm, 8, { pattern: [[0, 0], [1.5, 7], [2, 12], [3, 7]], g: 0.3 });
  // hint of decay: clean theme B fades while a warped copy rises
  const clean = new Song(5 * bar, false); harpTheme(clean, 0, bpm, THEME_B, { g: 1 });
  const cl = mono(clean); s.put(D.mul(cl, (t) => 0.9 * Math.max(0.25, 1 - t / (4.5 * bar))), 28 * bar, 1, -0.1);
  s.put(D.mul(warp(cl, { wow: 0.015, lpF: 1800, crackle: 0.25 }), (t) => 0.7 * Math.min(1, t / (3 * bar))), 28 * bar + 0.02, 1, 0.15);
  ostinato(s, 32 * bar, bpm, 8, { pattern: [[0, 0], [2, 7]], g: 0.35, startBar: 0 });
  const frag = new Song(3 * bar, false); harpTheme(frag, 0, bpm * 0.85, THEME_A, { notes: 6, g: 1 });
  s.put(warp(mono(frag), { wow: 0.02, lpF: 1300, crackle: 0.35 }), 34 * bar, 0.45, 0.3);
  s.put(D.mul(E.crackle(S(8 * bar), 120, 3, 0.5), (t) => 0.04 * Math.sin(Math.PI * t / (8 * bar))), 32 * bar, 1, 0);
  return { s, bpm, key: "D major pentatonic", desc: "Main menu: the memory theme played clearly (harp, then reedy wind with bamboo xylophone and clappers), then a hint of decay (warped copy, crackle)", loop: true, use: "Main menu" };
}
function lobby() {
  const bpm = 92, b = 60 / bpm, bar = 4 * b, s = new Song(32 * bar, true), roots = ROOTS.map((r) => r - 7);
  droneBars(s, 0, bpm, 32, [43, 50], 0.6);
  const pat = [0, 2, 4, 2, 3, 1, 4, 2];
  for (let k = 0; k < 32; k++) for (let e = 0; e < 8; e++) { if (k >= 24 && e % 2) continue; s.put(pattala(scaleNote(pat[e] + 5 + (k % 4 === 3 ? 1 : 0), 55 + 12), { vel: rr(0.55, 0.8) }), (k * 4 + e * 0.5) * b, 0.2, 0.35); }
  ostinato(s, 0, bpm, 32, { pattern: [[0, 0], [2, 7]], g: 0.35, roots, pan: -0.2 });
  clap(s, 4 * bar, bpm, 24, [1, 3], 0.15);
  harpTheme(s, 8 * bar, bpm, THEME_B, { tr: 5, g: 0.75, pan: -0.15 });
  reedTheme(s, 16 * bar, bpm, THEME_A, { tr: 5, g: 0.55, lpF: 2200 });
  harpTheme(s, 24 * bar, bpm, THEME_A, { tr: 5, g: 0.55, notes: 8, pan: 0.15 });
  return { s, bpm, key: "G major pentatonic", desc: "Lobby / character select: light bamboo-xylophone ostinato, soft clappers, theme fragments in G", loop: true, use: "Lobby, character select" };
}
function introStory() {
  const bpm = 70, b = 60 / bpm, bar = 4 * b, s = new Song(22 * bar + 5, false);
  s.put(drone(12 * bar + 3, [38, 45], { att: 5, rel: 3, lpF: 900 }), 0, 1);
  [[0, 62], [1.5, 69], [3, 66], [3.5, 64]].forEach(([k, m]) => s.put(harp(m, 4, { vel: 0.7 }), k * bar, 0.7, 0.2));
  reedTheme(s, 4 * bar, bpm, THEME_A, { g: 0.75 }); reedTheme(s, 8 * bar, bpm, THEME_B, { g: 0.75 });
  ostinato(s, 4 * bar, bpm, 8, { pattern: [[0, 0], [2, 7], [3, 12]], g: 0.35 });
  s.put(bowed(8 * bar + 2, [34, 41, 46], { att: 4, rel: 3, lpF: 700, vel: 0.9 }), 12 * bar - 1, 1);
  harpTheme(s, 12 * bar, bpm, THEME_A, { map: minorize, notes: 6, g: 0.6, pan: 0.2 });
  for (let k = 12; k < 16; k++) s.put(D.lp(pattala(minorize(scaleNote(ri(10, 13))), { vel: 0.5 }), 2500), (k * 4 + 1.5) * b, 0.25, -0.5);
  const fr = new Song(5 * bar, false); harpTheme(fr, 0, bpm * 0.9, THEME_B, { map: minorize, g: 1 });
  s.put(warp(mono(fr), { wow: 0.02, lpF: 1400, crackle: 0.4 }), 16 * bar, 0.5, 0);
  s.put(bowed(6 * bar + 3, [38, 39], { att: 3, rel: 4, lpF: 500, vel: 0.7 }), 16 * bar, 1);
  s.put(harp(62, 6, { vel: 0.6, tauMul: 1.5 }), 20 * bar, 0.6, 0); s.put(harp(57, 6, { vel: 0.4, tauMul: 1.5 }), 20 * bar + 0.5, 0.5, -0.2);
  return { s, bpm, key: "D major pentatonic, turning to D minor colour", desc: "Story intro (van arriving): drone, reed plays the memory theme, then it turns uneasy and warps; ends softly", loop: false, use: "Still-image story intro" };
}
// night: 3 additive stems, same tempo/key/length
const NIGHT_BPM = 76, NIGHT_BARS = 24;
function nightBase() {
  const bpm = NIGHT_BPM, b = 60 / bpm, bar = 4 * b, L = NIGHT_BARS * bar, s = new Song(L, true);
  for (let k = 0; k < NIGHT_BARS; k += 4) s.put(bowed(4 * bar + 2.5, [38, 45, 50], { att: 2.5, rel: 2.5, lpF: 600, vel: 0.9 }), k * bar - 1, 1);
  const n = S(L), lfo = D.fitF(1 / 12, L);
  const nz = D.loopify(D.lp(D.pink(n + S(2)), 400), S(2));
  s.put(D.mul(nz, (t) => 0.25 * (0.6 + 0.4 * Math.sin(TAU * lfo * t))), 0, 1);
  for (let k = 0; k < NIGHT_BARS; k++) { s.put(lowDrum(0.6, 62), k * bar, 0.6); if (k % 2) s.put(lowDrum(0.35, 62), k * bar + 0.6 * b, 0.6); }
  for (let k = 1; k < NIGHT_BARS; k += 2) s.put(D.echo(D.pad(D.lp(pattala(minorize(scaleNote(ri(10, 14))), { vel: 0.5 }), 2000), 1.5), 0.42, 0.45, 0.6, 1500), (k * 4 + rr(0.5, 2.5)) * b, 0.25, rr(-0.7, 0.7));
  return { s, bpm, key: "D minor (D E F A Bb)", desc: "Night stem 1 (base): low bowed drone, breath-like noise, soft heartbeat pulse, distant bamboo notes", loop: true, use: "Night, always on", stem: "base" };
}
function nightTension() {
  const bpm = NIGHT_BPM, b = 60 / bpm, bar = 4 * b, s = new Song(NIGHT_BARS * bar, true);
  for (let k = 0; k < NIGHT_BARS * 8; k++) s.put(harp(k % 2 ? 45 : 50, 0.5, { vel: k % 8 === 0 ? 0.9 : 0.6, tauMul: 0.12, bright: 0.35, bend: 0 }), k * b / 2, 0.45, 0.2);
  for (const [at, ph] of [[4, THEME_A], [14, THEME_B]]) {
    const fr = new Song(5.5 * bar, false); harpTheme(fr, 0, bpm * 0.9, ph, { map: minorize, g: 1 });
    s.put(warp(mono(fr), { wow: 0.022, wowRate: 0.45, lpF: 1500, crackle: 0.45, hiss: 0.02 }), at * bar, 0.6, -0.2);
  }
  for (const at of [8, 20]) s.put(bowed(4 * bar, [86, 87], { att: 3, rel: 3, lpF: 4000, vel: 0.15 }), at * bar, 1);
  return { s, bpm, key: "D minor (D E F A Bb)", desc: "Night stem 2 (tension, add on top of base): muted harp pulse, the memory theme warped like an old record, glassy high cluster", loop: true, use: "Night, fade in when the ghost is transformed / a catch happened", stem: "tension" };
}
function nightChase() {
  const bpm = NIGHT_BPM, b = 60 / bpm, bar = 4 * b, s = new Song(NIGHT_BARS * bar, true);
  const pat = [[0, 1, 62], [0.75, 0.6, 70], [1.5, 0.8, 62], [2, 0.9, 58], [2.75, 0.6, 70], [3.25, 0.5, 74], [3.5, 0.8, 62]];
  for (let k = 0; k < NIGHT_BARS; k++) for (const [bt, v, f] of pat) s.put(lowDrum(v * rr(0.9, 1), f), (k * 4 + bt) * b, 0.75, rr(-0.15, 0.15));
  clap(s, 0, bpm, NIGHT_BARS, [1, 3, 3.75], 0.2);
  const bass = (m, dur) => D.mul(D.lp(D.osc(S(dur), mtof(m), "saw"), 420, 1.2), (t) => Math.min(1, t / 0.01) * Math.exp(-t * 5));
  for (let k = 0; k < NIGHT_BARS * 8; k++) s.put(bass(k % 4 < 2 ? 38 : 39, b * 0.5), k * b / 2, 0.5, 0);
  for (let k = 0; k < NIGHT_BARS; k += 4) s.put(bowed(4 * bar + 1, [50, 51, 56, 57], { att: 3, rel: 1.5, lpF: 1500, vel: 0.5 }), k * bar, 1);
  return { s, bpm, key: "D minor (D E F A Bb), b2 dissonance", desc: "Night stem 3 (chase, add on top): driving low drums and clappers, D/Eb bass, dissonant bowed cluster", loop: true, use: "Night, fade in when the ghost is near / catching", stem: "chase" };
}
function dayDiscussion() {
  const bpm = 60, b = 1, bar = 4, s = new Song(26 * bar, true);
  droneBars(s, 0, bpm, 26, [38, 45], 0.5, { chunk: 2, lpF: 800 });
  for (let k = 0; k < 26 * 4; k++) s.put(woodTick(k % 2 ? 1900 : 2300, 0.55), k * b, 0.5, k % 2 ? 0.25 : -0.25);
  for (let k = 0; k < 26 * 4; k++) if (rnd() < 0.2) { const m = rnd() < 0.12 ? 72 : scaleNote(ri(5, 12)); s.put(harp(m, 3, { vel: rr(0.5, 0.8), bright: 0.4 }), (k + pick([0, 0.5])) * b, 0.5, rr(-0.5, 0.5)); }
  for (let k = 0; k < 26; k += 4) harpTheme(s, (k + 2) * bar, bpm * 1.3, THEME_A, { notes: 3, g: 0.45, pan: 0.1 });
  for (let k = 1; k < 26; k += 3) s.put(pattala(scaleNote(ri(0, 4)), { vel: 0.5 }), (k * 4 + 2.5) * b, 0.2, -0.4);
  return { s, bpm, key: "D major pentatonic with an uneasy C natural", desc: "Day discussion: clock-like tick-tock, sparse harp plucks, very soft drone; sits under text chat", loop: true, use: "Day discussion", lufs: -20 };
}
function voteBuild(s, bars, bpm, t0, rising) {
  const b = 60 / bpm, bar = 4 * b;
  for (let k = 0; k < bars; k++) {
    const I = rising ? k / bars : 0.85;
    for (let e = 0; e < 4; e++) s.put(woodTick(e % 2 ? 2000 : 2400, 0.4 + 0.4 * I), t0 + (k * 4 + e) * b, 0.55, e % 2 ? 0.3 : -0.3);
    if (I > 0.6) for (let e = 0; e < 4; e++) s.put(woodTick(2800, 0.25), t0 + (k * 4 + e + 0.5) * b, 0.4, 0.4);
    if (k >= 2 || !rising) for (const bt of I > 0.5 ? [0, 1, 2, 3, 3.5] : [0, 2]) s.put(lowDrum(0.5 + 0.5 * I, 60), t0 + (k * 4 + bt) * b, 0.6);
    if (I > 0.75) for (let e = 0; e < 16; e++) s.put(harp(e % 2 ? 57 : 62, 0.3, { vel: 0.5, tauMul: 0.08, bend: 0 }), t0 + (k * 4 + e * 0.25) * b, 0.3, 0.2);
  }
  const chunks = rising ? [[0, [50, 57], 500, 0.4], [4, [50, 57, 51], 800, 0.5], [8, [50, 51, 56, 57], 1300, 0.6], [12, [50, 51, 56, 57, 62], 2200, 0.75]] : [[0, [50, 51, 56, 57, 62], 2000, 0.65]];
  for (const [at, ms, lpF, v] of chunks) s.put(bowed((rising ? Math.min(4, bars - at) : bars) * bar + (rising ? 0.4 : 1.5), ms, { att: rising ? 1 : 1.5, rel: rising ? 0.3 : 1.5, lpF, vel: v }), t0 + at * bar - (rising ? 0 : 0.75), 1);
}
function voteCountdown() {
  const bpm = 120, b = 0.5, bar = 2, s = new Song(30 + 3, false);
  voteBuild(s, 15, bpm, 0, true);
  harpTheme(s, 4 * bar, bpm, THEME_A, { map: minorize, notes: 7, g: 0.5, pan: -0.2 });
  s.put(D.mul(D.bp(D.white(S(4)), (t) => 400 + 3000 * t / 4, 1), (t) => 0.12 * Math.pow(t / 4, 2)), 26, 1);
  s.put(lowDrum(1, 50), 30, 1); s.put(D.mul(D.lp(E.noiseHit(1.5, 0.4), 600), 0.3), 30, 1);
  return { s, bpm, key: "D minor, cluster rising", desc: "Vote countdown, exactly 30 s: ticks, pulse and cluster build to a final low hit at 0:30", loop: false, use: "Vote (start with the 30 s vote timer)" };
}
function voteOvertime() { const bpm = 120, s = new Song(8, true); voteBuild(s, 4, bpm, 0, false); return { s, bpm, key: "D minor cluster", desc: "Vote overtime loop (4 bars): the top intensity of the countdown, without the final hit", loop: true, use: "Vote, if time runs over" }; }
function lostSpectator() {
  const bpm = 64, b = 60 / bpm, bar = 4 * b, L = 20 * bar, s = new Song(L, true);
  harpTheme(s, 2 * bar, bpm, THEME_A, { g: 0.8, detune: 0.15, grace: false }); harpTheme(s, 6 * bar, bpm, THEME_B, { g: 0.8, detune: 0.15, grace: false });
  reedTheme(s, 12 * bar, bpm, THEME_A, { g: 0.5, lpF: 1500 });
  harpTheme(s, 16 * bar, bpm, THEME_B, { g: 0.6, detune: 0.2, notes: 7, grace: false });
  const lf = D.fitF(0.13, L);
  let u = D.periodicSt(s, (x) => D.stMap(x, (c) => D.lp(c, (t) => 650 + 250 * Math.sin(TAU * lf * t), 1.2)));
  const out = new Song(L, true); out.putSt(u, 0, 1.6);
  droneBars(out, 0, bpm, 20, [38, 45], 0.7, { lpF: 500 });
  for (let t = rr(0.5, 2); t < L; t += rr(0.3, 1.8)) out.put(D.lp(E.bubble(D.logr(200, 900), rr(0.1, 0.4), 0.35), 1200), t, rr(0.03, 0.08), rr(-0.8, 0.8));
  return { s: out, bpm, key: "D major pentatonic (muffled)", desc: "Lost / spectator: the memory theme far away and underwater, bubbles, low drone", loop: true, use: "After being caught or banished", rv: { room: 0.92, damp: 0.7, wet: 0.35 } };
}
function endingTravelers() {
  const bpm = 72, b = 60 / bpm, bar = 4 * b, s = new Song(10 * bar + 4, false);
  [[0, [47, 54, 59]], [2, [45, 52, 57]], [4, [50, 57, 62]], [6, [45, 52, 57]], [7, [47, 54, 59]]].forEach(([k, ch], i, arr) => s.put(drone(((arr[i + 1]?.[0] ?? 8) - k) * bar + 2, ch, { att: 1.5, rel: 2, lpF: 1400 }), k * bar, 0.8));
  harpTheme(s, 0, bpm, THEME_A, { g: 0.85, pan: -0.1 }); reedTheme(s, 4 * bar, bpm, THEME_B, { g: 0.6 }); harpTheme(s, 4 * bar, bpm, THEME_B, { g: 0.7, oct: 12, pan: 0.1 });
  ostinato(s, 0, bpm, 8, { pattern: [[0, 0], [2, 7], [3, 12]], g: 0.3 });
  s.put(drone(2 * bar + 4, [38, 45, 50, 54, 57], { att: 0.8, rel: 3.5, lpF: 1800 }), 8 * bar, 0.9);
  rollChord(s, 8 * bar, [38, 45, 50, 54, 57, 62, 66, 69], 0.5);
  return { s, bpm, key: "D major pentatonic (B minor to D)", desc: "Travelers win: the memory theme resolving warmly onto a rolled D chord (relief, grief, peace)", loop: false, use: "End screen, travelers win" };
}
function endingGhost() {
  const bpm = 76, b = 60 / bpm, bar = 4 * b, clean = new Song(9 * bar, false);
  harpTheme(clean, 0, bpm, THEME_A, { g: 1 }); harpTheme(clean, 4 * bar, bpm, THEME_B, { g: 1 });
  ostinato(clean, 0, bpm, 8, { pattern: [[0, 0], [2, 7]], g: 0.4 });
  droneBars(clean, 0, bpm, 8, [38, 45], 1);
  const total = 38, w = warp(mono(clean), { wow: 0.01, speed: (t) => (t < 5 ? 1 : Math.max(0.45, 1 - 0.55 * (t - 5) / 24)), lpF: 6000, crackle: 0, hiss: 0, outSec: total });
  const muf = D.lp(D.mul(w, (t) => Math.min(1, Math.max(0, (total - t) / 6))), (t) => 5000 * Math.pow(0.06, Math.min(1, Math.max(0, (t - 4) / 28))), 0.8);
  const s = new Song(total + 3, false); s.put(muf, 0, 1);
  const n = S(total), ramp = (t) => Math.min(1, Math.max(0, (t - 4) / 26)), fadeEnd = (t) => Math.min(1, Math.max(0, (total - t) / 5));
  s.put(D.mul(E.crackle(n, 400, 8, 0.6), (t) => 0.2 * (0.2 + ramp(t)) * fadeEnd(t)), 0, 1);
  for (let t = 10; t < total - 2; t += rr(0.05, 0.6) * (1.3 - ramp(t))) s.put(D.lp(E.bubble(D.logr(150, 700), rr(0.1, 0.4), 0.3), 1000), t, rr(0.05, 0.15) * ramp(t) * fadeEnd(t), rr(-0.8, 0.8));
  s.put(D.mul(D.lp(D.brown(n), 150), (t) => 0.6 * ramp(t) * fadeEnd(t)), 0, 1);
  return { s, bpm, key: "D major pentatonic, collapsing", desc: "Ghost wins: the memory theme slows like a dying record player, muffles and is swallowed by water and crackle", loop: false, use: "End screen, ghost wins" };
}
function credits() {
  const bpm = 84, b = 60 / bpm, bar = 4 * b, s = new Song(42 * bar + 5, false);
  droneBars(s, 0, bpm, 40, [38, 45, 50], 0.8);
  ostinato(s, 0, bpm, 2, { pattern: [[0, 0], [2, 7], [3, 12]], g: 0.4 });
  ostinato(s, 2 * bar, bpm, 8, { pattern: [[0, 0], [1.5, 7], [2, 12], [3, 7]], g: 0.33 });
  harpTheme(s, 2 * bar, bpm, THEME_A, { g: 0.85 }); harpTheme(s, 6 * bar, bpm, THEME_B, { g: 0.85 });
  reedTheme(s, 10 * bar, bpm, THEME_A, { g: 0.75 }); reedTheme(s, 14 * bar, bpm, THEME_B, { g: 0.75 });
  ostinato(s, 10 * bar, bpm, 8, { pattern: [[0, 0], [0.5, 7], [1, 12], [1.5, 7], [2, 0], [2.5, 7], [3, 12], [3.5, 7]], g: 0.26, pan: -0.3 });
  for (let k = 10; k < 18; k++) for (const bt of [1.5, 3.5]) s.put(pattala(scaleNote(ri(9, 12)), { vel: 0.5 }), (k * 4 + bt) * b, 0.2, 0.5);
  clap(s, 10 * bar, bpm, 8, [1, 3], 0.2);
  for (let k = 18; k < 22; k++) pattalaRun(s, k * bar, bpm, 14 - (k % 2), 8, -1, 0.5, 0.28);
  ostinato(s, 18 * bar, bpm, 4, { pattern: [[0, 0], [2, 7], [3, 12]], g: 0.35 });
  harpTheme(s, 22 * bar, bpm, THEME_A, { g: 0.85, oct: 12 }); harpTheme(s, 26 * bar, bpm, THEME_B, { g: 0.85, oct: 12 });
  reedTheme(s, 22 * bar, bpm, THEME_A, { g: 0.45, harmony: -2, pan: 0.2 }); reedTheme(s, 26 * bar, bpm, THEME_B, { g: 0.45, harmony: -2, pan: 0.2 });
  ostinato(s, 22 * bar, bpm, 8, { pattern: [[0, 0], [1, 7], [2, 12], [3, 7]], g: 0.3 });
  clap(s, 22 * bar, bpm, 8, [1, 3], 0.18);
  s.put(drone(8 * bar + 2, [50, 54, 57, 62], { att: 3, rel: 3, lpF: 2000 }), 22 * bar, 0.6);
  harpTheme(s, 30 * bar, bpm, THEME_A, { g: 0.75 }); ostinato(s, 30 * bar, bpm, 4, { pattern: [[0, 0], [2, 7]], g: 0.3 });
  reedTheme(s, 34 * bar, bpm, THEME_B, { g: 0.6 }); harpTheme(s, 34 * bar, bpm, THEME_B, { g: 0.6 });
  ostinato(s, 34 * bar, bpm, 4, { pattern: [[0, 0], [2, 7], [3, 12]], g: 0.3, startBar: 4 });
  harpTheme(s, 38 * bar, bpm * 0.8, THEME_A, { g: 0.6, notes: 6 });
  rollChord(s, 40.5 * bar, [38, 45, 50, 54, 57, 62, 66], 0.45, 0.08);
  return { s, bpm, key: "D major pentatonic", desc: "Credits: calm, full version of the memory theme (harp, reed, bamboo xylophone, clappers, pad)", loop: false, use: "Credits" };
}

const TRACKS = [
  ["main_menu", mainMenu], ["lobby", lobby], ["intro_story", introStory],
  ["night_base", nightBase], ["night_tension", nightTension], ["night_chase", nightChase],
  ["day_discussion", dayDiscussion], ["vote_countdown_30s", voteCountdown], ["vote_overtime_loop", voteOvertime],
  ["lost_spectator", lostSpectator], ["ending_travelers_win", endingTravelers], ["ending_ghost_wins", endingGhost], ["credits", credits],
];

// ---------------- render ----------------
const TARGET = -16;
const only = process.argv.slice(2);
const periodicChs = (chs, fn) => { const L = chs[0].length; return fn(chs.map((x) => D.concat(x, x))).map((y) => y.slice(L, 2 * L)); };
function master(t, gain) {
  let chs = t.chs.map((x) => D.mul(x, gain));
  t.preLimitDb = 20 * Math.log10(Math.max(...chs.map(D.peak)));
  chs = t.loop ? periodicChs(chs, (c) => limit(c, -1.5)) : limit(chs, -1.5);
  if (!t.loop) chs.forEach((x) => D.fadeOut(x, 0.5));
  return chs;
}
const t0 = Date.now(), rendered = [];
const want = (name) => !only.length || only.some((o) => name.includes(o));
const needNight = TRACKS.some(([n]) => n.startsWith("night_") && want(n));
for (const [name, fn] of TRACKS) {
  if (!want(name) && !(needNight && name.startsWith("night_"))) continue;
  const ts = Date.now(); D.seed(D.hashSeed("music_" + name));
  const r = fn(); r.name = name;
  const rv = r.rv || { room: 0.8, damp: 0.55, wet: 0.2 };
  const wetSt = r.loop ? D.periodicSt({ L: r.s.L, R: r.s.R }, (x) => D.reverbSt(x, rv)) : D.reverbSt({ L: r.s.L, R: r.s.R }, rv);
  r.chs = [wetSt.L, wetSt.R].map((x) => (r.loop ? D.periodic(x, (y) => D.hp1(y, 25)) : D.hp1(x, 25)));
  if (!r.loop) { // trim trailing silence
    const thr = 1e-4; let end = r.chs[0].length - 1; while (end > 0 && Math.abs(r.chs[0][end]) < thr && Math.abs(r.chs[1][end]) < thr) end--;
    r.chs = r.chs.map((x) => x.slice(0, Math.min(x.length, end + S(0.2))));
  }
  r.rawLufs = lufs(r.chs);
  rendered.push(r);
  console.log(`rendered ${name} ${(r.chs[0].length / SR).toFixed(1)}s raw ${r.rawLufs.toFixed(1)} LUFS (${Date.now() - ts} ms)`);
}
// gains: night stems share one gain, set from base+tension+chase together
const night = rendered.filter((r) => r.stem);
if (night.length === 3) {
  const sum = [0, 1].map((c) => { const o = zeros(night[0].chs[c].length); night.forEach((r) => add(o, r.chs[c])); return o; });
  const g = D.db(TARGET - lufs(sum)), pk = Math.max(D.peak(D.mul(sum[0], g)), D.peak(D.mul(sum[1], g)));
  const gg = pk > D.db(-1.5) ? g * D.db(-1.5) / pk : g; // keep the full sum under -1.5 dBFS without limiting
  night.forEach((r) => (r.gain = gg));
}
const meta = [];
mkdirSync(join(OUT, "_masters"), { recursive: true });
for (const r of rendered) {
  if (!want(r.name)) continue;
  const gain = r.gain ?? D.db((r.lufs ?? TARGET) - r.rawLufs);
  const chs = master(r, gain);
  const L = lufs(chs), pk = Math.max(...chs.map(D.peak));
  const wav = join(OUT, "_masters", r.name + ".wav"), ogg = join(OUT, r.name + ".ogg");
  D.writeWav24(wav, chs);
  const n = chs[0].length; let jump = 0, avgd = 0; for (const x of chs) { jump = Math.max(jump, Math.abs(x[n - 1] - x[0])); let s2 = 0; for (let i = 1; i < n; i++) s2 += Math.abs(x[i] - x[i - 1]); avgd = Math.max(avgd, s2 / n); }
  meta.push({ cat: r.stem ? "night stems" : r.loop ? "loops" : "one-shot tracks", name: r.name, desc: r.desc, use: r.use, ch: 2, loop: r.loop, bpm: r.bpm, key: r.key, stem: r.stem || "", file: r.name + ".ogg", dur: n / SR, samples: n, lufs: L, peakDb: 20 * Math.log10(pk), seam: r.loop ? jump / (avgd + 1e-9) : null, preLimitDb: r.preLimitDb, wav, ogg, wavBytes: statSync(wav).size, extra: `${r.bpm} BPM, ${r.key}` });
}
await pool(meta, 6, async (m) => { Object.assign(m, await encodeAndCheck(m.wav, m.ogg, 2, m.samples, 5)); });
for (const m of meta) { m.issues = []; if (m.oggPeakDb > -1.0) m.issues.push(`OGG peak ${m.oggPeakDb.toFixed(2)}`); if (m.loop && Math.abs(m.lenDiff) > 2) m.issues.push(`OGG length off by ${m.lenDiff}`); if (m.loop && m.seam > 6) m.issues.push(`seam ${m.seam.toFixed(1)}`); }
if (night.length === 3) { const sum = [0, 1].map((c) => { const o = zeros(night[0].chs[c].length); night.forEach((r) => add(o, D.mul(r.chs[c], r.gain))); return o; }); console.log(`night stems summed: ${lufs(sum).toFixed(1)} LUFS, peak ${(20 * Math.log10(Math.max(D.peak(sum[0]), D.peak(sum[1])))).toFixed(1)} dBFS`); }

// manifest (merge) + notes + preview
const mf = join(HERE, "manifest.json"), old = only.length && existsSync(mf) ? JSON.parse(readFileSync(mf, "utf8")) : [];
const by = new Map(old.map((o) => [o.name, o])); for (const m of meta) { const { wav, ogg, samples, ...k } = m; by.set(m.name, k); }
const all = TRACKS.map(([n]) => by.get(n)).filter(Boolean);
writeFileSync(mf, JSON.stringify(all, null, 1));
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
let md = `# Kyat Ywar: music notes

All tracks are **synthesised from code** by \`tools/music_gen/\` (instruments built from oscillators, additive partials, noise and filters; shared DSP with \`tools/sfx_gen/\`). Nothing is sampled, downloaded or copied.

\`\`\`
node tools/music_gen/generate.mjs              # all tracks (about 1-2 minutes)
node tools/music_gen/generate.mjs night lobby  # only matching tracks (night stems are always rendered together)
\`\`\`

- Game files: \`audio/music/*.ogg\` (OGG Vorbis, stereo, 44.1 kHz). Masters: \`audio/music/_masters/*.wav\` (24-bit).
- Listen: \`audio/sfx/preview.html\` (Music section).
- Loudness: about **-16 LUFS integrated** per track (day_discussion is -20 LUFS on purpose, it sits under chat). Peaks are limited to -1.5 dBFS. The three night stems share one gain so that **base + tension + chase together** are about -16 LUFS; each stem alone is quieter.
- Bus: put every music player on a **Music** bus (Master -> Music). Suggested Music bus volume: -6 dB to start, with a player option.

## Musical idea

A gentle **festival melody (the "memory theme")** in D major pentatonic runs through everything. It is played clearly in the menu, lobby, endings and credits. In the scary tracks it comes back warped like an old record (pitch wobble, crackle, muffled, slowed) or underwater. Instruments are synthesised approximations: a plucked harp that settles from slightly sharp (saung-like), a bamboo xylophone (pattala-like), soft wooden clappers, and a reedy wind melody. No bells, gongs, chanting or ceremonial music, and no vocals.

## Tracks

| File | Use | Length | Loop | BPM | Key | Stems | Godot volume_db |
|---|---|---|---|---|---|---|---|
`;
for (const m of all) md += `| \`${m.file}\` | ${m.use}. ${m.desc} | ${mmss(m.dur)} | ${m.loop ? "yes" : "no"} | ${m.bpm} | ${m.key} | ${m.stem ? "night " + m.stem : "-"} | ${m.stem ? (m.stem === "base" ? "0 (always)" : "-80 to 0 (fade)") : "0"} |\n`;
md += `\n**Measured:** ` + all.map((m) => `${m.name} ${m.lufs.toFixed(1)} LUFS / ${m.peakDb.toFixed(1)} dBFS`).join("; ") + `.\n`;
md += `
## Godot import notes

- Loop = yes: in the Import tab tick **Loop** and reimport. Loops are built so that note and reverb tails wrap around into the start, so they are seamless; leave Loop Offset at 0.
- One-shot tracks (intro_story, vote_countdown_30s, endings, credits): Loop off. They end with a short fade.
- Crossfade between tracks over 1.5-3 s (two \`AudioStreamPlayer\`s and a Tween on \`volume_db\`).

## Syncing the three night stems

\`night_base\`, \`night_tension\` and \`night_chase\` have exactly the same length (${night.length ? mmss(all.find((m) => m.stem === "base")?.dur || 0) : "-"}, ${NIGHT_BARS} bars at ${NIGHT_BPM} BPM), tempo and key. They are **additive layers**: tension and chase contain only the extra parts.

Simplest way (Godot 4.3+): make an \`AudioStreamSynchronized\` resource with the three OGGs as its streams, play it on one \`AudioStreamPlayer\` (bus Music), and set each stream's volume with \`set_sync_stream_volume(index, db)\`:

\`\`\`gdscript
var night := AudioStreamSynchronized.new()
night.stream_count = 3
night.set_sync_stream(0, preload("res://audio/music/night_base.ogg"))
night.set_sync_stream(1, preload("res://audio/music/night_tension.ogg"))
night.set_sync_stream(2, preload("res://audio/music/night_chase.ogg"))
night.set_sync_stream_volume(1, -80.0)
night.set_sync_stream_volume(2, -80.0)
$Music.stream = night
$Music.play()
# later: tween stream 1 or 2 from -80 to 0 dB over ~2 s (tension when the ghost hunts, chase when it is close or catching)
\`\`\`

Older Godot: three \`AudioStreamPlayer\`s started in the same frame (\`play()\` on all three, same loop length keeps them together), then fade \`volume_db\` of tension/chase.

## Honest quality notes

Not yet listened to by a person; checked technically (length, LUFS, peaks, loop seams, OGG decode). Synthesised instruments are thinner than real ones:
- **Works best:** night stems and the vote countdown (drones, pulses and clusters suit synthesis), lost_spectator (muffling hides the synthesis), ending_ghost_wins (the slowing record effect).
- **Decent:** main_menu, credits, ending_travelers_win, lobby: the harp and bamboo xylophone are pleasant but clearly synthetic, a bit "music box".
- **Roughest:** the reedy wind melody (a filtered saw with vibrato and breath noise; reads more like a soft synth oboe than a real reed), day_discussion (intentionally very sparse).
- **Cultural check:** the Myanmar flavour is a respectful, generic approximation (pentatonic scales, saung-like and pattala-like timbres). **A Myanmar listener should review it before release.**
`;
writeFileSync(join(OUT, "music_notes.md"), md);
buildPreview();
console.log(meta.map((m) => `${m.name.padEnd(22)} ${mmss(m.dur)} ${m.lufs.toFixed(1)} LUFS peak ${m.peakDb.toFixed(1)} ogg ${m.oggPeakDb.toFixed(1)}${m.loop ? ` seam ${m.seam.toFixed(2)}` : ""} preLimit ${m.preLimitDb.toFixed(1)}${m.issues.length ? " !! " + m.issues.join("; ") : ""}`).join("\n"));
console.log(`done in ${((Date.now() - t0) / 1000).toFixed(0)} s; OGG ${(all.reduce((a, m) => a + (m.bytes || 0), 0) / 1048576).toFixed(1)} MB, WAV ${(all.reduce((a, m) => a + (m.wavBytes || 0), 0) / 1048576).toFixed(1)} MB`);
