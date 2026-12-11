# Kyat Ywar: music notes

All tracks are **synthesised from code** by `tools/music_gen/` (instruments built from oscillators, additive partials, noise and filters; shared DSP with `tools/sfx_gen/`). Nothing is sampled, downloaded or copied.

```
node tools/music_gen/generate.mjs              # all tracks (about 1-2 minutes)
node tools/music_gen/generate.mjs night lobby  # only matching tracks (night stems are always rendered together)
```

- Game files: `audio/music/*.ogg` (OGG Vorbis, stereo, 44.1 kHz). Masters: `audio/music/_masters/*.wav` (24-bit).
- Listen: `audio/sfx/preview.html` (Music section).
- Loudness: about **-16 LUFS integrated** per track (day_discussion is -20 LUFS on purpose, it sits under chat). Peaks are limited to -1.5 dBFS. The three night stems share one gain so that **base + tension + chase together** are about -16 LUFS; each stem alone is quieter.
- Bus: put every music player on a **Music** bus (Master -> Music). Suggested Music bus volume: -6 dB to start, with a player option.

## Musical idea

A gentle **festival melody (the "memory theme")** in D major pentatonic runs through everything. It is played clearly in the menu, lobby, endings and credits. In the scary tracks it comes back warped like an old record (pitch wobble, crackle, muffled, slowed) or underwater. Instruments are synthesised approximations: a plucked harp that settles from slightly sharp (saung-like), a bamboo xylophone (pattala-like), soft wooden clappers, and a reedy wind melody. No bells, gongs, chanting or ceremonial music, and no vocals.

## Tracks

| File | Use | Length | Loop | BPM | Key | Stems | Godot volume_db |
|---|---|---|---|---|---|---|---|
| `main_menu.ogg` | Main menu. Main menu: the memory theme played clearly (harp, then reedy wind with bamboo xylophone and clappers), then a hint of decay (warped copy, crackle) | 1:54 | yes | 84 | D major pentatonic | - | 0 |
| `lobby.ogg` | Lobby, character select. Lobby / character select: light bamboo-xylophone ostinato, soft clappers, theme fragments in G | 1:23 | yes | 92 | G major pentatonic | - | 0 |
| `intro_story.ogg` | Still-image story intro. Story intro (van arriving): drone, reed plays the memory theme, then it turns uneasy and warps; ends softly | 1:20 | no | 70 | D major pentatonic, turning to D minor colour | - | 0 |
| `night_base.ogg` | Night, always on. Night stem 1 (base): low bowed drone, breath-like noise, soft heartbeat pulse, distant bamboo notes | 1:16 | yes | 76 | D minor (D E F A Bb) | night base | 0 (always) |
| `night_tension.ogg` | Night, fade in when the ghost is transformed / a catch happened. Night stem 2 (tension, add on top of base): muted harp pulse, the memory theme warped like an old record, glassy high cluster | 1:16 | yes | 76 | D minor (D E F A Bb) | night tension | -80 to 0 (fade) |
| `night_chase.ogg` | Night, fade in when the ghost is near / catching. Night stem 3 (chase, add on top): driving low drums and clappers, D/Eb bass, dissonant bowed cluster | 1:16 | yes | 76 | D minor (D E F A Bb), b2 dissonance | night chase | -80 to 0 (fade) |
| `day_discussion.ogg` | Day discussion. Day discussion: clock-like tick-tock, sparse harp plucks, very soft drone; sits under text chat | 1:44 | yes | 60 | D major pentatonic with an uneasy C natural | - | 0 |
| `vote_countdown_30s.ogg` | Vote (start with the 30 s vote timer). Vote countdown, exactly 30 s: ticks, pulse and cluster build to a final low hit at 0:30 | 0:33 | no | 120 | D minor, cluster rising | - | 0 |
| `vote_overtime_loop.ogg` | Vote, if time runs over. Vote overtime loop (4 bars): the top intensity of the countdown, without the final hit | 0:08 | yes | 120 | D minor cluster | - | 0 |
| `lost_spectator.ogg` | After being caught or banished. Lost / spectator: the memory theme far away and underwater, bubbles, low drone | 1:15 | yes | 64 | D major pentatonic (muffled) | - | 0 |
| `ending_travelers_win.ogg` | End screen, travelers win. Travelers win: the memory theme resolving warmly onto a rolled D chord (relief, grief, peace) | 0:37 | no | 72 | D major pentatonic (B minor to D) | - | 0 |
| `ending_ghost_wins.ogg` | End screen, ghost wins. Ghost wins: the memory theme slows like a dying record player, muffles and is swallowed by water and crackle | 0:41 | no | 76 | D major pentatonic, collapsing | - | 0 |
| `credits.ogg` | Credits. Credits: calm, full version of the memory theme (harp, reed, bamboo xylophone, clappers, pad) | 2:04 | no | 84 | D major pentatonic | - | 0 |

**Measured:** main_menu -16.0 LUFS / -1.5 dBFS; lobby -16.0 LUFS / -1.5 dBFS; intro_story -16.0 LUFS / -1.5 dBFS; night_base -21.3 LUFS / -9.2 dBFS; night_tension -22.2 LUFS / -4.4 dBFS; night_chase -19.2 LUFS / -6.1 dBFS; day_discussion -20.0 LUFS / -5.4 dBFS; vote_countdown_30s -16.0 LUFS / -1.9 dBFS; vote_overtime_loop -16.0 LUFS / -5.1 dBFS; lost_spectator -16.0 LUFS / -2.5 dBFS; ending_travelers_win -16.0 LUFS / -2.1 dBFS; ending_ghost_wins -16.0 LUFS / -2.3 dBFS; credits -16.0 LUFS / -1.5 dBFS.

## Godot import notes

- Loop = yes: in the Import tab tick **Loop** and reimport. Loops are built so that note and reverb tails wrap around into the start, so they are seamless; leave Loop Offset at 0.
- One-shot tracks (intro_story, vote_countdown_30s, endings, credits): Loop off. They end with a short fade.
- Crossfade between tracks over 1.5-3 s (two `AudioStreamPlayer`s and a Tween on `volume_db`).

## Syncing the three night stems

`night_base`, `night_tension` and `night_chase` have exactly the same length (1:16, 24 bars at 76 BPM), tempo and key. They are **additive layers**: tension and chase contain only the extra parts.

Simplest way (Godot 4.3+): make an `AudioStreamSynchronized` resource with the three OGGs as its streams, play it on one `AudioStreamPlayer` (bus Music), and set each stream's volume with `set_sync_stream_volume(index, db)`:

```gdscript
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
```

Older Godot: three `AudioStreamPlayer`s started in the same frame (`play()` on all three, same loop length keeps them together), then fade `volume_db` of tension/chase.

## Honest quality notes

Not yet listened to by a person; checked technically (length, LUFS, peaks, loop seams, OGG decode). Synthesised instruments are thinner than real ones:
- **Works best:** night stems and the vote countdown (drones, pulses and clusters suit synthesis), lost_spectator (muffling hides the synthesis), ending_ghost_wins (the slowing record effect).
- **Decent:** main_menu, credits, ending_travelers_win, lobby: the harp and bamboo xylophone are pleasant but clearly synthetic, a bit "music box".
- **Roughest:** the reedy wind melody (a filtered saw with vibrato and breath noise; reads more like a soft synth oboe than a real reed), day_discussion (intentionally very sparse).
- **Cultural check:** the Myanmar flavour is a respectful, generic approximation (pentatonic scales, saung-like and pattala-like timbres). **A Myanmar listener should review it before release.**
