// Kyat Ywar sound effects generator.
// Usage:  node tools/sfx_gen/generate.mjs            (regenerate everything)
//         node tools/sfx_gen/generate.mjs fs_dirt ghost  (only names/categories containing these words)
import { footsteps, ambience } from "./sounds_world.mjs";
import { interact, abilities, ghost } from "./sounds_events.mjs";
import { phase, voteUi, nightUi, ui } from "./sounds_ui.mjs";
import { renderAll, buildPreview, HERE, PROJECT } from "./pipeline.mjs";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ORDER = ["footsteps", "ambience", "interact", "abilities", "ghost", "phase", "vote_ui", "night_ui", "ui"];
const defs = [...footsteps, ...ambience, ...interact, ...abilities, ...ghost, ...phase, ...voteUi, ...nightUi, ...ui];
const OUT = join(PROJECT, "audio", "sfx");
const only = process.argv.slice(2);

const t0 = Date.now();
const res = await renderAll(defs, OUT, { only: only.length ? only : null });

// merge into manifest (keeps entries not rendered this run)
const mf = join(HERE, "manifest.json");
const old = only.length && existsSync(mf) ? JSON.parse(readFileSync(mf, "utf8")) : [];
const keep = (r) => ({ cat: r.cat, name: r.name, desc: r.desc, ch: r.ch, loop: !!r.loop, pos: !!r.pos, vol: r.vol, bus: r.bus, file: r.file, dur: r.dur, peakDb: r.peakDb, rmsDb: r.rmsDb, oggPeakDb: r.oggPeakDb, bytes: r.bytes, wavBytes: r.wavBytes, seamJump: r.seamJump, seamDb: r.seamDb, issues: r.issues });
const byName = new Map(old.map((o) => [o.name, o])); for (const r of res) byName.set(r.name, keep(r));
const all = defs.map((d) => byName.get(d.name)).filter(Boolean);
writeFileSync(mf, JSON.stringify(all, null, 1));

// ---------- sfx_notes.md ----------
const fmtDur = (s) => (s < 10 ? s.toFixed(2) : s.toFixed(1)) + " s";
let md = `# Kyat Ywar: sound effects notes

All ${all.length} sounds are **synthesised from code** (noise, oscillators, filters, envelopes, layering) by \`tools/sfx_gen/\`. No samples, recordings or downloaded sounds are used, so there are no licence issues.

Regenerate everything (deterministic, same output every run):

\`\`\`
node tools/sfx_gen/generate.mjs
node tools/sfx_gen/generate.mjs ghost fs_mud      # only matching names / categories
\`\`\`

ffmpeg is taken from \`C:/Users/khain/Videos/video-kit/node_modules/ffmpeg-static/ffmpeg.exe\` (or set the \`FFMPEG\` environment variable).

- Game files: \`audio/sfx/<category>/*.ogg\` (OGG Vorbis, 44.1 kHz, quality 5).
- Masters: \`audio/sfx/_masters/<category>/*.wav\` (24-bit PCM, 44.1 kHz). Re-encode from these, never from the OGGs.
- Listen: open \`audio/sfx/preview.html\` in a browser.

## Levels

Peaks are baked so the files already have sensible relative loudness: stingers and world one-shots peak at about -1 dBFS, ambience loops at -4 to -5 dBFS (they are continuous), UI clicks at -9 to -14 dBFS. The "Godot dB" column is a starting \`volume_db\` for the player; tune by ear in game.

Suggested buses: **Master** -> **SFX** (world sounds, stingers), **Ambience** (loops), **UI** (menus, vote screen, HUD). Music goes on its own **Music** bus.

## Godot import notes

- **Loops** (Loop = yes in the table): select the .ogg in the FileSystem dock, Import tab, tick **Loop**, then Reimport. The files were built to loop seamlessly (crossfaded ends, or exactly periodic content); leave Loop Offset at 0.
- One-shots: leave Loop off.
- **Positional = yes**: play with \`AudioStreamPlayer2D\` (mono files). Suggested start: \`max_distance\` 600-900 px for footsteps and small handling sounds, 1200-1600 px for the ghost transform, catch and break-free (they must reach nearby players), \`attenuation\` 1.0-1.5. Footsteps in dark zones (River Path, Forest Edge): add +3 to +4 dB and a larger \`max_distance\`, as planned in the 2D plan §8.
- **Positional = no**: play with \`AudioStreamPlayer\` (stereo files).
- Variations (_01, _02 ...): pick at random each time, never the same twice in a row; add \`pitch_scale\` randf_range(0.94, 1.06) for footsteps, drips and ticks. Or put them in an \`AudioStreamRandomizer\`.
- Footstep timing: walking at normal speed, one step about every 0.4-0.45 s; running every 0.28-0.32 s (use the _run files). Zaw and Daw Khin Mya use \`fs_dirt_slipper_*\` on dirt.
- \`nui_hold_ring_loop\`: raise \`pitch_scale\` from 1.0 to about 1.3 as the hold fills.
- \`gh_hold_drone\`: start when the hold begins, stop (short fade) on release/break; play \`gh_break_free\` or \`gh_caught_lost_sting\` after.
- \`gh_danger_heartbeat_loop\`: local player only; fade \`volume_db\` from -30 to -6 as the ghost gets closer.
- \`amb_dark_zone_drone_loop\` is meant to be layered on top of \`amb_river_loop\` / \`amb_bamboo_wind_loop\` inside dark zones (crossfade over 2-3 s on entering).

## All files

| Category | File | What it is for | Length | Ch | Loop | Positional | Godot dB | Bus |
|---|---|---|---|---|---|---|---|---|
`;
for (const c of ORDER) for (const r of all.filter((x) => x.cat === c))
  md += `| ${r.cat} | \`${r.name}.ogg\` | ${r.desc} | ${fmtDur(r.dur)} | ${r.ch === 1 ? "mono" : "stereo"} | ${r.loop ? "yes" : "no"} | ${r.pos ? "yes" : "no"} | ${r.vol} | ${r.bus} |\n`;
const counts = ORDER.map((c) => `${c}: ${all.filter((x) => x.cat === c).length}`).join(", ");
const oggBytes = all.reduce((a, r) => a + (r.bytes || 0), 0), wavBytes = all.reduce((a, r) => a + (r.wavBytes || 0), 0);
md += `\n**Totals:** ${all.length} sounds (${counts}). OGG ${(oggBytes / 1048576).toFixed(1)} MB, WAV masters ${(wavBytes / 1048576).toFixed(1)} MB.\n`;
md += `\n## Honest quality notes\n\nThese were checked technically (length, peak, clipping, silence, loop seams) but were not listened to by a person yet. Expected quality:\n
- **Likely convincing:** footsteps on dirt, brick, wood and mud; river and rain loops; wind through bamboo; door creak and close; paper, page turns, envelope, stamp; camera shutter and film advance; ratchet; torch clicks; beeps (watch, recorder, signal meter); heartbeat; ghost drips, transform, catch and hold sounds; UI clicks.
- **Usable but stylised:** crickets (clean synthetic pulses), grass footsteps, the well rope sequence, lantern strike/flare, loudspeaker, gimbal whirr, slipper flap.
- **Rough placeholders:** frogs (formant-filtered pulses, read as "distant frogs" at best), daytime birds and the dove (simple whistles; fine at low volume in the background), the ghost's breath-like hiss. Replace these first if real recordings become available.
- **Bass-heavy by design:** \`amb_dark_zone_drone_loop\` and \`gh_danger_heartbeat_loop\` keep most of their energy below 200 Hz. A thin mid layer (airy band, knock) is added so they still read on laptop speakers, but they are best on headphones. Check them on the target hardware.
- Technical note: when the one-shot OGGs are decoded by ffmpeg, a few come back up to ~1000 samples (about 20 ms of silence) longer or 128 samples shorter than the WAV master. This is an encoder/decoder padding quirk at the very end of the file, inaudible; loop files were checked to decode at exactly the master length.
`;
writeFileSync(join(OUT, "sfx_notes.md"), md);
buildPreview();

const issues = all.filter((r) => r.issues && r.issues.length);
console.log(`\n${res.length} rendered in ${((Date.now() - t0) / 1000).toFixed(1)} s. ${counts}`);
console.log(`OGG ${(oggBytes / 1048576).toFixed(2)} MB, WAV ${(wavBytes / 1048576).toFixed(2)} MB`);
console.log(issues.length ? "ISSUES:\n" + issues.map((r) => `  ${r.name}: ${r.issues.join("; ")}`).join("\n") : "No technical issues found.");
