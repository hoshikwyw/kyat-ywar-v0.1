# Kyat Ywar: sound effects notes

All 123 sounds are **synthesised from code** (noise, oscillators, filters, envelopes, layering) by `tools/sfx_gen/`. No samples, recordings or downloaded sounds are used, so there are no licence issues.

Regenerate everything (deterministic, same output every run):

```
node tools/sfx_gen/generate.mjs
node tools/sfx_gen/generate.mjs ghost fs_mud      # only matching names / categories
```

ffmpeg is taken from `C:/Users/khain/Videos/video-kit/node_modules/ffmpeg-static/ffmpeg.exe` (or set the `FFMPEG` environment variable).

- Game files: `audio/sfx/<category>/*.ogg` (OGG Vorbis, 44.1 kHz, quality 5).
- Masters: `audio/sfx/_masters/<category>/*.wav` (24-bit PCM, 44.1 kHz). Re-encode from these, never from the OGGs.
- Listen: open `audio/sfx/preview.html` in a browser.

## Levels

Peaks are baked so the files already have sensible relative loudness: stingers and world one-shots peak at about -1 dBFS, ambience loops at -4 to -5 dBFS (they are continuous), UI clicks at -9 to -14 dBFS. The "Godot dB" column is a starting `volume_db` for the player; tune by ear in game.

Suggested buses: **Master** -> **SFX** (world sounds, stingers), **Ambience** (loops), **UI** (menus, vote screen, HUD). Music goes on its own **Music** bus.

## Godot import notes

- **Loops** (Loop = yes in the table): select the .ogg in the FileSystem dock, Import tab, tick **Loop**, then Reimport. The files were built to loop seamlessly (crossfaded ends, or exactly periodic content); leave Loop Offset at 0.
- One-shots: leave Loop off.
- **Positional = yes**: play with `AudioStreamPlayer2D` (mono files). Suggested start: `max_distance` 600-900 px for footsteps and small handling sounds, 1200-1600 px for the ghost transform, catch and break-free (they must reach nearby players), `attenuation` 1.0-1.5. Footsteps in dark zones (River Path, Forest Edge): add +3 to +4 dB and a larger `max_distance`, as planned in the 2D plan §8.
- **Positional = no**: play with `AudioStreamPlayer` (stereo files).
- Variations (_01, _02 ...): pick at random each time, never the same twice in a row; add `pitch_scale` randf_range(0.94, 1.06) for footsteps, drips and ticks. Or put them in an `AudioStreamRandomizer`.
- Footstep timing: walking at normal speed, one step about every 0.4-0.45 s; running every 0.28-0.32 s (use the _run files). Zaw and Daw Khin Mya use `fs_dirt_slipper_*` on dirt.
- `nui_hold_ring_loop`: raise `pitch_scale` from 1.0 to about 1.3 as the hold fills.
- `gh_hold_drone`: start when the hold begins, stop (short fade) on release/break; play `gh_break_free` or `gh_caught_lost_sting` after.
- `gh_danger_heartbeat_loop`: local player only; fade `volume_db` from -30 to -6 as the ghost gets closer.
- `amb_dark_zone_drone_loop` is meant to be layered on top of `amb_river_loop` / `amb_bamboo_wind_loop` inside dark zones (crossfade over 2-3 s on entering).

## All files

| Category | File | What it is for | Length | Ch | Loop | Positional | Godot dB | Bus |
|---|---|---|---|---|---|---|---|---|
| footsteps | `fs_dirt_01.ogg` | Walking on packed dirt (village lanes, Square), variation 1 | 0.27 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_dirt_02.ogg` | Walking on packed dirt (village lanes, Square), variation 2 | 0.22 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_dirt_03.ogg` | Walking on packed dirt (village lanes, Square), variation 3 | 0.25 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_dirt_04.ogg` | Walking on packed dirt (village lanes, Square), variation 4 | 0.25 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_grass_01.ogg` | Walking on grass / weeds (Forest Edge, verges), variation 1 | 0.32 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_grass_02.ogg` | Walking on grass / weeds (Forest Edge, verges), variation 2 | 0.30 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_grass_03.ogg` | Walking on grass / weeds (Forest Edge, verges), variation 3 | 0.31 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_grass_04.ogg` | Walking on grass / weeds (Forest Edge, verges), variation 4 | 0.30 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_wood_01.ogg` | Walking on wooden planks (Tea Shop, Old Building floors, jetty), variation 1 | 0.50 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_wood_02.ogg` | Walking on wooden planks (Tea Shop, Old Building floors, jetty), variation 2 | 0.50 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_wood_03.ogg` | Walking on wooden planks (Tea Shop, Old Building floors, jetty), variation 3 | 0.49 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_wood_04.ogg` | Walking on wooden planks (Tea Shop, Old Building floors, jetty), variation 4 | 0.49 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_mud_01.ogg` | Mud and shallow water splash (River Path), variation 1 | 0.41 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_mud_02.ogg` | Mud and shallow water splash (River Path), variation 2 | 0.40 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_mud_03.ogg` | Mud and shallow water splash (River Path), variation 3 | 0.41 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_mud_04.ogg` | Mud and shallow water splash (River Path), variation 4 | 0.42 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_brick_01.ogg` | Brick / stone (Record Office, Well surround), variation 1 | 0.18 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_brick_02.ogg` | Brick / stone (Record Office, Well surround), variation 2 | 0.19 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_brick_03.ogg` | Brick / stone (Record Office, Well surround), variation 3 | 0.20 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_brick_04.ogg` | Brick / stone (Record Office, Well surround), variation 4 | 0.18 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_dirt_slipper_01.ogg` | Dirt with rubber slipper flap (Zaw, Daw Khin Mya), variation 1 | 0.25 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_dirt_slipper_02.ogg` | Dirt with rubber slipper flap (Zaw, Daw Khin Mya), variation 2 | 0.27 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_dirt_slipper_03.ogg` | Dirt with rubber slipper flap (Zaw, Daw Khin Mya), variation 3 | 0.24 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_dirt_slipper_04.ogg` | Dirt with rubber slipper flap (Zaw, Daw Khin Mya), variation 4 | 0.25 s | mono | no | yes | -6 | SFX |
| footsteps | `fs_dirt_run_01.ogg` | Running on dirt, variation 1 | 0.18 s | mono | no | yes | -4 | SFX |
| footsteps | `fs_dirt_run_02.ogg` | Running on dirt, variation 2 | 0.18 s | mono | no | yes | -4 | SFX |
| footsteps | `fs_dirt_run_03.ogg` | Running on dirt, variation 3 | 0.19 s | mono | no | yes | -4 | SFX |
| footsteps | `fs_dirt_run_04.ogg` | Running on dirt, variation 4 | 0.18 s | mono | no | yes | -4 | SFX |
| ambience | `amb_village_night_loop.ogg` | Village at night: crickets, distant frogs, light breeze | 48.0 s | stereo | yes | no | -6 | Ambience |
| ambience | `amb_river_loop.ogg` | River flowing (River Path, play positional near the water too) | 42.0 s | stereo | yes | no | -6 | Ambience |
| ambience | `amb_bamboo_wind_loop.ogg` | Wind through bamboo: gusts, leaf rustle, stalk knocks, creaks (Forest Edge) | 45.0 s | stereo | yes | no | -6 | Ambience |
| ambience | `amb_dark_zone_drone_loop.ogg` | Low uneasy drone for dark zones (River Path, Forest Edge); layer over river/bamboo | 48.0 s | stereo | yes | no | -8 | Ambience |
| ambience | `amb_rain_light_loop.ogg` | Light rain on leaves and ground, roof drips | 40.0 s | stereo | yes | no | -8 | Ambience |
| ambience | `amb_village_day_loop.ogg` | Day village: soft synthetic birds, dove, breeze, far wood chopping | 45.0 s | stereo | yes | no | -8 | Ambience |
| interact | `int_search_rummage_01.ogg` | Searching / rummaging a spot (cloth, paper, small objects), variation 1 | 2.04 s | mono | no | yes | -6 | SFX |
| interact | `int_search_rummage_02.ogg` | Searching / rummaging a spot (cloth, paper, small objects), variation 2 | 2.17 s | mono | no | yes | -6 | SFX |
| interact | `int_search_rummage_03.ogg` | Searching / rummaging a spot (cloth, paper, small objects), variation 3 | 1.80 s | mono | no | yes | -6 | SFX |
| interact | `int_door_creak_open.ogg` | Wooden door: latch then creak open | 2.54 s | mono | no | yes | -6 | SFX |
| interact | `int_door_close.ogg` | Wooden door: short creak, thud, latch | 1.63 s | mono | no | yes | -6 | SFX |
| interact | `int_paper_rustle_01.ogg` | Paper / file rustle (Record Office, copying the record page), variation 1 | 1.25 s | mono | no | yes | -6 | SFX |
| interact | `int_paper_rustle_02.ogg` | Paper / file rustle (Record Office, copying the record page), variation 2 | 1.32 s | mono | no | yes | -6 | SFX |
| interact | `int_paper_rustle_03.ogg` | Paper / file rustle (Record Office, copying the record page), variation 3 | 1.37 s | mono | no | yes | -6 | SFX |
| interact | `int_well_rope_bucket.ogg` | Well: rope runs out, splash below, three pulls, bucket on rim (Draw water objective) | 5.36 s | mono | no | yes | -6 | SFX |
| interact | `int_lantern_light_on.ogg` | Lantern: chimney up, match strike, flame flare, chimney down | 1.82 s | mono | no | yes | -6 | SFX |
| interact | `int_lantern_flicker_loop.ogg` | Lantern flame flutter (attach to a lit lantern) | 6.00 s | mono | yes | yes | -12 | SFX |
| interact | `int_lantern_off.ogg` | Lantern: wick wound down, flame snuffed | 1.16 s | mono | no | yes | -6 | SFX |
| interact | `int_item_pickup.ogg` | Picking up an item | 0.78 s | mono | no | yes | -6 | SFX |
| interact | `int_loudspeaker_wake.ogg` | Old village loudspeaker switched on: hum, crackle, brief whistle (Wake the loudspeaker objective) | 3.00 s | mono | no | yes | -6 | SFX |
| interact | `int_objective_complete.ogg` | Objective complete: soft warm mallet chime (stereo, non-positional) | 2.75 s | stereo | no | no | -4 | UI |
| interact | `int_objective_failed.ogg` | Objective failed / unfinished at dawn: muted falling plucks | 2.40 s | stereo | no | no | -4 | UI |
| abilities | `ab_htet_camera_shutter.ogg` | Htet: 35mm film camera shutter (Before & After photo) | 0.62 s | mono | no | yes | -6 | SFX |
| abilities | `ab_htet_film_advance.ogg` | Htet: film-advance lever ratchet (his tell: plays after every photo) | 0.90 s | mono | no | yes | -6 | SFX |
| abilities | `ab_htet_flash_burst.ogg` | Htet: Flash, charge whine then burst | 1.07 s | mono | no | yes | -3 | SFX |
| abilities | `ab_maythu_watch_beep_01.ogg` | May Thu: digital watch double beep (checking the time) | 0.18 s | mono | no | yes | -10 | SFX |
| abilities | `ab_maythu_watch_beep_02.ogg` | May Thu: digital watch single beep | 0.08 s | mono | no | yes | -10 | SFX |
| abilities | `ab_maythu_steady_hands_revive.ogg` | May Thu: Steady Hands / calm revive, heartbeat settling with warm swell | 5.00 s | mono | no | yes | -6 | SFX |
| abilities | `ab_maythu_steady_hands_block.ogg` | May Thu: Steady Hands protection triggers (catch attempt fails) | 1.69 s | mono | no | yes | -6 | SFX |
| abilities | `ab_zaw_torch_click_on.ogg` | Zaw: heavy rubber torch click on | 0.12 s | mono | no | yes | -6 | SFX |
| abilities | `ab_zaw_torch_click_off.ogg` | Zaw: rubber torch click off | 0.11 s | mono | no | yes | -6 | SFX |
| abilities | `ab_zaw_torch_hum_loop.ogg` | Zaw: faint torch hum while on | 3.00 s | mono | yes | yes | -16 | SFX |
| abilities | `ab_zaw_knuckle_tap_double.ogg` | Zaw: two knuckle taps on his thigh before Second Wind (his tell) | 0.25 s | mono | no | yes | -6 | SFX |
| abilities | `ab_zaw_headlights_burst.ogg` | Zaw: Headlights, torch beam surges bright | 1.60 s | mono | no | yes | -6 | SFX |
| abilities | `ab_sulae_signal_sweep.ogg` | Su Lae: Signal Sweep, static clearing while beeps rise in pitch and speed | 3.60 s | mono | no | yes | -6 | SFX |
| abilities | `ab_sulae_meter_beep_low.ogg` | Su Lae: meter beep, weak signal (low pitch, more static) | 0.35 s | mono | no | yes | -8 | SFX |
| abilities | `ab_sulae_meter_beep_mid.ogg` | Su Lae: meter beep, medium signal | 0.35 s | mono | no | yes | -8 | SFX |
| abilities | `ab_sulae_meter_beep_high.ogg` | Su Lae: meter beep, strong signal (high pitch, clean) | 0.35 s | mono | no | yes | -8 | SFX |
| abilities | `ab_sulae_meter_static_loop.ogg` | Su Lae: signal meter idle static (her tell: a ghost copy has none) | 4.00 s | mono | yes | yes | -18 | SFX |
| abilities | `ab_sulae_repair_ratchet.ogg` | Su Lae: Quick Fix, ratchet wrench strokes | 1.87 s | mono | no | yes | -6 | SFX |
| abilities | `ab_sulae_repair_clicks.ogg` | Su Lae: Quick Fix, small metal clicks and a snap-fit | 1.88 s | mono | no | yes | -6 | SFX |
| abilities | `ab_sulae_restore_power.ogg` | Su Lae: Restore, relay clunk and hum rising | 2.20 s | mono | no | yes | -6 | SFX |
| abilities | `ab_sulae_jam_wedge.ogg` | Su Lae: Jam, wedge knocked under a door | 1.13 s | mono | no | yes | -6 | SFX |
| abilities | `ab_dkm_glasses_fold.ogg` | Daw Khin Mya: reading glasses folded (taken off) | 0.36 s | mono | no | yes | -8 | SFX |
| abilities | `ab_dkm_glasses_unfold.ogg` | Daw Khin Mya: reading glasses unfolded (put on) | 0.30 s | mono | no | yes | -8 | SFX |
| abilities | `ab_dkm_listen_swell.ogg` | Daw Khin Mya: Listen, a soft airy swell | 2.99 s | mono | no | yes | -6 | SFX |
| abilities | `ab_dkm_recall_shimmer.ogg` | Daw Khin Mya: Recall, reversed paper shimmer | 1.70 s | mono | no | yes | -6 | SFX |
| abilities | `ab_kaung_rec_start.ogg` | Kaung: recording start beep | 0.19 s | mono | no | yes | -10 | SFX |
| abilities | `ab_kaung_rec_stop.ogg` | Kaung: recording stop beep | 0.24 s | mono | no | yes | -10 | SFX |
| abilities | `ab_kaung_gimbal_whirr.ogg` | Kaung: phone gimbal motor whirr | 1.10 s | mono | no | yes | -10 | SFX |
| abilities | `ab_kaung_vault_whoosh.ogg` | Kaung: Vault, hand plant, whoosh, landing | 0.68 s | mono | no | yes | -6 | SFX |
| abilities | `ab_kaung_duck_hide.ogg` | Kaung: Duck into a hiding spot | 0.48 s | mono | no | yes | -6 | SFX |
| abilities | `ab_kaung_ringtone_lure.ogg` | Kaung: Ringtone lure, original phone melody from a small speaker | 3.40 s | mono | no | yes | -4 | SFX |
| ghost | `gh_transform_in.ogg` | Ghost transforms: film crackle, reversed water, light buzz, low hit (~2.3 s, loud enough for nearby players) | 2.66 s | mono | no | yes | -2 | SFX |
| ghost | `gh_transform_out.ogg` | Ghost returns to the traveler body | 2.06 s | mono | no | yes | -6 | SFX |
| ghost | `gh_presence_loop.ogg` | Ghost presence: faint breath-like hiss plus trickling water (attach to ghost form) | 10.0 s | mono | yes | yes | -10 | SFX |
| ghost | `gh_drip_up_01.ogg` | Upward drip (ghost-form drips falling the wrong way), variation 1 | 1.00 s | mono | no | yes | -10 | SFX |
| ghost | `gh_drip_up_02.ogg` | Upward drip (ghost-form drips falling the wrong way), variation 2 | 1.00 s | mono | no | yes | -10 | SFX |
| ghost | `gh_drip_up_03.ogg` | Upward drip (ghost-form drips falling the wrong way), variation 3 | 1.00 s | mono | no | yes | -10 | SFX |
| ghost | `gh_catch_grab.ogg` | Ghost grabs a traveler: wet, sudden slap with a cold dissonant stab | 1.16 s | mono | no | yes | -2 | SFX |
| ghost | `gh_hold_drone.ogg` | Hold-to-catch tension drone (~2.2 s, rises; stop it on release) | 2.20 s | mono | no | yes | -4 | SFX |
| ghost | `gh_break_free.ogg` | Traveler breaks free: burst release, spray, whoosh away | 1.23 s | mono | no | yes | -2 | SFX |
| ghost | `gh_caught_lost_sting.ogg` | Caught / becomes one of the lost: paper, a chord fading and muffling like an old photograph (stereo stinger) | 5.50 s | stereo | no | no | -2 | SFX |
| ghost | `gh_danger_heartbeat_loop.ogg` | Danger nearby: heartbeat loop at 84 bpm (stereo, local player only; fade volume by distance) | 5.71 s | stereo | yes | no | -6 | SFX |
| phase | `ph_night_falls.ogg` | Night falls stinger: low swell, dusk air, crickets rising | 6.60 s | stereo | no | no | -3 | SFX |
| phase | `ph_morning_arrives.ogg` | Morning arrives: night drone and crickets fade into soft birds and warm pad | 8.00 s | stereo | no | no | -3 | SFX |
| phase | `ph_discussion_start.ogg` | Discussion starts: album page turn plus a low soft tone | 3.69 s | stereo | no | no | -3 | SFX |
| phase | `ph_last10_tick_01.ogg` | Last 10 seconds of a phase: wooden clock tick, variation 1 (alternate them) | 0.33 s | stereo | no | no | -4 | UI |
| phase | `ph_last10_tick_02.ogg` | Last 10 seconds of a phase: wooden clock tick, variation 2 (alternate them) | 0.33 s | stereo | no | no | -4 | UI |
| phase | `ph_last10_tick_03.ogg` | Last 10 seconds of a phase: wooden clock tick, variation 3 (alternate them) | 0.33 s | stereo | no | no | -4 | UI |
| vote_ui | `vote_hover_tick.ogg` | Hovering a portrait | 0.23 s | stereo | no | no | -6 | UI |
| vote_ui | `vote_select.ogg` | Selecting a portrait to vote for | 0.80 s | stereo | no | no | -4 | UI |
| vote_ui | `vote_cast.ogg` | Vote cast: paper slid into an envelope and sealed | 1.37 s | stereo | no | no | -3 | UI |
| vote_ui | `vote_reveal_flip_01.ogg` | Vote reveal: one paper flip per vote, variation 1 | 0.70 s | stereo | no | no | -3 | UI |
| vote_ui | `vote_reveal_flip_02.ogg` | Vote reveal: one paper flip per vote, variation 2 | 0.70 s | stereo | no | no | -3 | UI |
| vote_ui | `vote_reveal_flip_03.ogg` | Vote reveal: one paper flip per vote, variation 3 | 0.70 s | stereo | no | no | -3 | UI |
| vote_ui | `vote_banished_stamp.ogg` | Player banished: heavy rubber stamp on paper | 1.65 s | stereo | no | no | -2 | SFX |
| vote_ui | `vote_role_reveal_traveler.ogg` | Banished player was a traveler: warm, hopeful plucks | 4.31 s | stereo | no | no | -3 | SFX |
| vote_ui | `vote_role_reveal_ghost.ogg` | Banished player was the ghost: reversed water swell into a dark low cluster | 4.60 s | stereo | no | no | -2 | SFX |
| vote_ui | `vote_failed.ogg` | Tie / skip / failed vote: muted falling plucks | 2.77 s | stereo | no | no | -3 | SFX |
| vote_ui | `vote_travelers_win.ogg` | Travelers win stinger (~5 s): pentatonic harp run into a warm chord | 6.47 s | stereo | no | no | -2 | SFX |
| vote_ui | `vote_ghost_wins.ogg` | Ghost wins stinger (~5 s): chord sinking and muffling into water and crackle | 5.80 s | stereo | no | no | -2 | SFX |
| vote_ui | `vote_timer_tick.ogg` | Vote timer tick (once per second) | 0.28 s | stereo | no | no | -6 | UI |
| night_ui | `nui_hold_ring_loop.ogg` | Hold-to-interact ring progress (loop; raise pitch_scale 1.0 to 1.3 with progress) | 2.00 s | stereo | yes | no | -8 | UI |
| night_ui | `nui_ability_ready.ogg` | Ability ready again | 1.50 s | stereo | no | no | -4 | UI |
| night_ui | `nui_ability_cooldown_denied.ogg` | Ability on cooldown / action denied | 0.70 s | stereo | no | no | -4 | UI |
| night_ui | `nui_item_slot_select.ogg` | Item slot selected | 0.50 s | stereo | no | no | -4 | UI |
| night_ui | `nui_teammate_help_alert.ogg` | Teammate needs help (being caught nearby) | 1.47 s | stereo | no | no | -2 | UI |
| night_ui | `nui_clue_found.ogg` | Clue / trace found | 2.20 s | stereo | no | no | -4 | UI |
| ui | `ui_button_click.ogg` | Menu button click | 0.28 s | stereo | no | no | -6 | UI |
| ui | `ui_hover.ogg` | Menu hover (very soft) | 0.18 s | stereo | no | no | -6 | UI |
| ui | `ui_back_cancel.ogg` | Back / cancel | 0.55 s | stereo | no | no | -6 | UI |
| ui | `ui_error.ogg` | Error / not allowed | 0.65 s | stereo | no | no | -6 | UI |
| ui | `ui_chat_message_pop.ogg` | Incoming chat message | 0.37 s | stereo | no | no | -6 | UI |
| ui | `ui_quickchat_send.ogg` | Quick-chat phrase sent | 0.70 s | stereo | no | no | -6 | UI |

**Totals:** 123 sounds (footsteps: 28, ambience: 6, interact: 16, abilities: 31, ghost: 11, phase: 6, vote_ui: 13, night_ui: 6, ui: 6). OGG 7.5 MB, WAV masters 100.3 MB.

## Honest quality notes

These were checked technically (length, peak, clipping, silence, loop seams) but were not listened to by a person yet. Expected quality:

- **Likely convincing:** footsteps on dirt, brick, wood and mud; river and rain loops; wind through bamboo; door creak and close; paper, page turns, envelope, stamp; camera shutter and film advance; ratchet; torch clicks; beeps (watch, recorder, signal meter); heartbeat; ghost drips, transform, catch and hold sounds; UI clicks.
- **Usable but stylised:** crickets (clean synthetic pulses), grass footsteps, the well rope sequence, lantern strike/flare, loudspeaker, gimbal whirr, slipper flap.
- **Rough placeholders:** frogs (formant-filtered pulses, read as "distant frogs" at best), daytime birds and the dove (simple whistles; fine at low volume in the background), the ghost's breath-like hiss. Replace these first if real recordings become available.
- **Bass-heavy by design:** `amb_dark_zone_drone_loop` and `gh_danger_heartbeat_loop` keep most of their energy below 200 Hz. A thin mid layer (airy band, knock) is added so they still read on laptop speakers, but they are best on headphones. Check them on the target hardware.
- Technical note: when the one-shot OGGs are decoded by ffmpeg, a few come back up to ~1000 samples (about 20 ms of silence) longer or 128 samples shorter than the WAV master. This is an encoder/decoder padding quirk at the very end of the file, inaudible; loop files were checked to decode at exactly the master length.
