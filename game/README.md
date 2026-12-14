# Kyat Ywar: 2D game (Godot 4.8)

The first-release 2D game. The 3D track is separate and unchanged (see `../VERSIONS.md`).

## Run it

- **Play the test:** double-click `play.cmd`.
- **Open in the Godot editor:** double-click `edit.cmd`.
- Godot 4.8 was installed with `winget install GodotEngine.GodotEngine`. The scripts look for it in the winget folder, then on `PATH`.

## Milestone 10: objectives and clues

Night work for the travelers, and evidence for the day (`scripts/objectives.gd`, HUD art in `assets/ui/night_hud/`).

- **Objectives:** each night the host draws 3 of 6 and shows them in a "Tonight" panel with their progress. Each one has a marked spot. Stand there and hold **E**; you can't move while working. Several people working together add up. Letting go keeps the progress.

  | Objective | Where | Time | Faster for |
  |---|---|---|---|
  | Light the lamps | Tea Shop | 6 s | |
  | Copy the record page | Record Office (at the door) | 8 s | Daw Khin Mya (2×) |
  | Draw water for the elder | The Well | 7 s | |
  | Wake the loudspeaker | Village Square | 14 s | Su Lae Yee (1.6×) |
  | Check the van | Village Entrance | 7 s | Su Lae Yee (1.6×) |
  | Photograph the doorway | Old Building (at the door) | 5 s | |

  The ghost can "work" too, but makes no progress.
- **Lanterns:** everyone working on an objective when it is finished gets a lantern (at most 2). A lantern breaks one grab by itself, before the grab starts. In the dark places (River Path, Forest Edge) a lantern also widens your shrunken hand light (0.85 instead of 0.62).
- **Dark nights:** if fewer than 2 objectives are done, dawn says so, and the village lamps stay off the next night (the banner reads "The lanterns stay dark"). Without the lamps, nobody stands "under a lantern", so others are only seen by their own lights.
- **Traces:** grabs and transformations leave a trace where they happened. Hold **E** away from an objective for 2 s to search; you find any trace within about 3 tiles. The trace goes into your notes as night, place, what it is ("scuffed ground" or "wet marks") and roughly when (early, middle or late in the night). Daw Khin Mya reads the exact time. A marker shows the finder where it was. Each trace can only be found once.
- **Dawn report:** the morning announcement lists which objectives were done.
- **Bots** work on objectives (two in three of them) and sometimes search.

The host log has `MATCH objectives tonight`, `MATCH objective done`, `MATCH search` and `MATCH catch blocked by a lantern` lines.

## Milestone 9: itch.io release (prepared)

Decided 2026-12-14: free on itch.io; everything is prepared, and the page stays a private draft until the milestone 8 playtest fixes are in. Steps: `../docs/2d/release/RELEASE_CHECKLIST.md`; the page text (English and Burmese), tags and AI disclosure note: `../docs/2d/release/ITCH_PAGE.md`; cover image next to it.

- **Credits** (`scripts/credits_screen.gd`, text in `data/credits.txt`): scroll over the photo album with the memory photos and the credits music, Burmese first, then the group photo, "ဒီရွာကို မမေ့ကြပါနဲ့။ / Don't forget this village." and "thank you for playing". Hold click or Enter to speed up; Esc or Skip to leave. Placeholders stay visible until filled in.
- **Licences** (from the credits and from Settings): the font licences, Godot's licence and every third-party part inside Godot, taken from the engine itself so it always matches the exported version. The build also writes them to `licenses/THIRD_PARTY_LICENSES.txt`.
- **Menu:** Credits and Quit buttons; Settings has Licences and the screenshot folder. **F12** saves a screenshot (for bug reports and the itch.io page).
- **Release build and upload:** `bash tools/build_windows.sh --release` uses the release readme (`tools/release/READ_ME.txt`). `ITCH_TARGET=yourname/kyat-ywar bash tools/publish_itch.sh` builds and uploads with butler (channel `windows`); it refuses while the credits have placeholders (`--force` for a draft upload, `--dry-run` to build only).

Test option: `--credits` (play the credits at start).

## Milestone 8: playtest build

Everything needed to hand the game to friends and family. The other half of the milestone (fixes from what they find) comes after the first sessions; see `../docs/2d/PLAYTEST_GUIDE.md`.

- **Sound** (`scripts/sound.gd`, autoload "Sound"; `scripts/sound_director.gd`): the synthesised music and sound effects from `audio/` (copied by `tools/sync_art.sh`). Buses Music, SFX, Ambience and UI.
  - Music follows the moment: menu, lobby, intro, the three night stems (tension when the ghost is out in its own form, chase when it is near you or a catch happens near you), day, the 30 s vote countdown, the lost, both endings.
  - Ambience by place and time: village night or day, the river, bamboo wind at the Forest Edge, a drone in dark zones; lanterns flicker close by.
  - Positional sounds: footsteps on dirt, grass, mud and brick (slippers for Zaw and Daw Khin Mya, quieter for Kaung, louder in dark zones), the ghost transforming, its presence and drips, the grab, hold, break-free and caught stings, the abilities (others nearby hear them too).
  - A heartbeat when the ghost (in its own form) comes close; ticks in the last 10 s of night and day; vote screen sounds; button clicks.
- **Vision mask** (2D plan §3): at night you only see other travelers inside your light, or further off (up to about 17 tiles) when their light is on or they stand under a lantern, and only with nothing in the way. **L** (light off) is how you hide. The ghost in its own form sees further in the dark. The lost see everyone.
- **Menu:** the logo, **Settings** (volumes, fullscreen, open the log folder, the version) and **How to play** (rules and keys, English and Burmese). The window, exe icon and boot splash use the menu art.
- **Windows build:** `export_presets.cfg` (one exe with the game inside) and `bash tools/build_windows.sh`, which writes `../builds/KyatYwar-<version>-windows.zip` with `tools/playtest/READ_ME_FIRST.txt` (testers' instructions, Burmese and English) and the font licences. Needs the Godot 4.8 export templates once: in the editor, **Editor > Manage Export Templates > Download and Install**.
- **Logs:** the first log line is the build version (`config/version` in `project.godot`; raise it for each build you send).

Test options: `--mute` (no sound), `--menu-page=settings|help`, `--nolight` (start with the light off; for testing the vision mask).

## Milestone 7: story and UI

- **Burmese and English:** the menu has a **Language** switch (English / မြန်မာ), saved in `user://settings.cfg`. First launch picks Burmese if Windows is set to Myanmar. All text goes through `locale/ui.csv` (keys are the English text; the `my` column is the Burmese) and `locale/story.csv` (copied from `art/2d/story/story_subtitles.csv` by `tools/sync_art.sh`). Messages sent over the network are keys plus arguments, so each player reads them in their own language. **The Burmese UI text is a first draft: it needs a native speaker review.**
- **Fonts:** Noto Sans with Noto Sans Myanmar as fallback (`assets/fonts/`, SIL Open Font License, licence files next to them). Microsoft "Myanmar Text" is not shipped.
- **Story images:** the 12-image intro plays on first launch (and from the menu: **Story**). In a match: night start, morning (with the caught player's portrait in the puddle), a banished innocent's photo, the lost view, and the two endings. Click or Enter moves on, Esc skips.
- **Role card** during the roles phase: your role, face, goal, ability and passive.
- **Vote screen:** painted portraits in a 3×2 grid, a pocket-watch timer, three round pips. Click a portrait, then **Vote**, or **Skip**. Votes stay hidden until the result; then tokens land on the portraits (skips in the tray), the banished get the stamp, and a list shows who voted for whom. Lost players' portraits are faded like old photos (`shaders/photo_fade.gdshader`).
- **Quick chat:** chips appear when the chat is open and on the vote screen; keys **1–9** pick a phrase, then a place or player for the blank. Every message shows as a speech bubble over the speaker's head for 5 s (the lost only to the lost).
- **Ability icon** with a cooldown mask, and the end banners.

Options: `--lang=en|my`, `--intro` (play the intro even with session options), `--no-story` (host: no story images, for fast tests).

## Milestone 6: character abilities

Every face has one active ability (**Q**) and one passive, from `docs/ABILITIES_COMPARISON_v0.1.md` (decided 2026-12-11). The design gives three active options per character (one chosen per match); this milestone builds the option that works with what the game has now. The bottom-right line shows your ability and its cooldown.

| Face | Q (active) | Limit | Passive |
|---|---|---|---|
| Htet Aung | **Flash**: frees anyone being held near him (himself too) and blinds a ghost close by for 3 s (can't move or grab) | once per match | **Field notes**: catches, grabs and escapes he sees are logged with night, time and place (shown as a panel in the day) |
| May Thu Kyaw | **First-aid kit**: the nearest traveler (or herself) is protected; the next catch attempt on them fails | once per match, day or night | **Triage awareness**: her player list shows ok / shaken / BEING TAKEN / lost |
| Zaw Min Htike | **Second wind**: 4 s sprint at 1.6× running speed | once per night | **Route sense**: the HUD shows which way the connected locations are |
| Su Lae Yee | **Signal sweep**: direction and strength of the latest interference (a transformation, a grab or a ringtone) within the last 60 s | 45 s cooldown | **Quick fix**: repairs (the van, the loudspeaker) go 1.6× faster (milestone 10) |
| Daw Khin Mya | **Listen**: direction of the nearest footsteps (walking or running) or a ghost's whisper | 30 s cooldown | **Old script**: copies the record page 2× faster and reads the exact time of a trace (milestone 10) |
| Kaung Khant | **Ringtone**: his phone rings 260 px ahead of him for 8 s; everyone nearby gets the direction, and anyone can see the glow | 40 s cooldown | **Light feet**: Listen can't hear him walking (running, yes) |

**Shaken** (from `docs/GAMEPLAY_RULES.md`): 20 s after breaking free, or after seeing a catch within about 9 tiles. Struggling is 30% weaker, a rescue needs two presses of **E**, and the light flickers (everyone can see it; it never shows a team).

**The ghost wears a face** (overview §6): the ghost uses its face's ability, but only in its face, never in ghost form. Info abilities (sweep, listen) give the ghost real results; it lies about them. The fake: a **ghost-May Thu's kit protects no one**, but the messages look the same. Small habits (the subtle tells) are off for a ghost until it presses **G**:
- Kaung's action-camera light blinks for a real Kaung; for a ghost-Kaung it stays steady;
- a real Zaw taps twice ("tap tap") before Second wind; a ghost-Zaw doesn't.

The other four tells (Htet's film advance, May Thu's watch, Su Lae's meter, Daw Khin Mya's glasses) need new animation frames; they come with the art pass.

Test option `--log-toasts` (host) prints every private message, ability results included. **It shows secrets**: testing only. Bots now use their abilities too.

## Milestone 5: the core game loop

A full match, following `docs/GAMEPLAY_RULES.md`. The host presses **F5** when 3–6 players are in.

1. **Roles (secret):** one ghost, the rest travelers. The ghost wears its own traveler's face. Each player sees only their own role.
2. **Night** (3 min): lanterns, darkness, fog. The ghost presses **T** to transform (2 s, can't move): its traveler body leaves the map and the ghost appears. In ghost form, **E** next to a traveler starts a **2-second hold**:
   - the held traveler mashes **SPACE** to struggle (about 9–10 presses a second breaks free; slower needs help, with a little luck);
   - any other traveler close by presses **E** to pull them free;
   - a completed hold makes the traveler one of **the lost**; at most **one catch per night**; 8 s cooldown after a failed grab.
3. **Dawn:** everyone back to the Square in their own faces; who didn't come back is announced.
4. **Day** (90 s): talk. **Enter** opens the chat (no talking at night).
5. **Vote** (30 s): buttons for each living player and **Skip**; no self-vote; hidden until everyone has voted, then shown with names. Plurality wins; a tie or skip means no one is sent away (a failed vote). A banished innocent's role is shown.
6. **Win checks (host only):** travelers win when the ghost is voted out (or leaves); the ghost wins when ghosts ≥ travelers, or when the **third vote** fails. The end screen shows who was who; **F5** plays again.

**The lost** (caught or banished) vanish from the map, watch living players (**Tab** to switch), and chat only with each other: the living never see their messages. New players can't join while a match runs.

**Test options:** `--night=SEC --talk=SEC --vote=SEC` (host) shorten phases. `--bot` makes a copy play by itself (the ghost transforms and hunts, travelers wander and struggle, everyone votes at random). `--autostart=N` makes the host start when N players are in. A full bot match on one PC:
```
Godot_v4.8-stable_win64_console.exe --headless --path . -- --host --bind=127.0.0.1 --name=Aye --bot --autostart=4 --night=25 --talk=6 --vote=8
Godot_v4.8-stable_win64_console.exe --headless --path . -- --join=127.0.0.1 --name=Bo --bot
(two more joins)
```
The host prints every step as `MATCH ...` lines.

Not in yet: the other two ability options per face. Objectives and lanterns came in milestone 10, the vision mask in milestone 8. Quick chat, Burmese text and story images came in milestone 7.

## Multiplayer (milestone 4)

The game opens with a menu over the village: **Host a game**, **Join** (type the host's address), or **Walk around alone**. Pick a name and a traveler (or "any free traveler").

- **One player hosts**, up to 5 more join: over the same Wi-Fi/LAN, or from anywhere through a free VPN (Tailscale or ZeroTier) as the release plan says. The game uses **UDP port 7777**.
- **First time hosting:** Windows Firewall asks whether Godot may use the network. Allow it on **private networks**, or friends can't connect.
- After hosting, the menu lists this computer's addresses for friends to type (a Tailscale address starts with 100.). Press **Esc** to close or reopen the menu; it also has **Leave the game**.
- **The host keeps the session:** the player list, who plays which traveler (each traveler only once), and day/night (only the host's **N** works; late joiners get the current time).
- **Each player moves their own traveler**, and the others see it smoothed (about 30 updates a second). Travelers can walk through each other.
- **Name tags** are only readable in light, and sit under roofs and canopies, so they never reveal a hidden player.
- **Top-right:** the player list (▶ marks you).

**Test several copies on one computer** (console exe, each in its own terminal):
```
Godot_v4.8-stable_win64_console.exe --path . -- --host --bind=127.0.0.1 --name=Aye --char=htet
Godot_v4.8-stable_win64_console.exe --path . -- --join=127.0.0.1 --name=Bo --char=su_lae --autowalk
```
Options: `--host` `--bind=IP` `--join=ADDRESS` `--solo` `--name=NAME` `--char=ID` (htet, may_thu, zaw, su_lae, daw_khin_mya, kaung).


## The village map (milestone 3)

`scenes/village.tscn` (the main scene) is the whole village: one compact map (56×60 tiles) with all 8 locations, laid out like the paper prototype map.

| # | Location | In the map |
|---|---|---|
| 1 | Village Entrance | the van, the broken sign, the old road (closed by rocks) |
| 2 | Tea Shop | open front, walk in among the tables; the roof fades |
| 3 | Village Square | start point; loudspeaker pole, lanterns, banyan |
| 4 | Record Office | solid for now (closed door) |
| 5 | Old Building | solid for now; no lantern |
| 6 | The Well | well, lantern, a house |
| 7 | River Path (dark) | the wet bank along the river, reeds, a boat, fog |
| 8 | Forest Edge (dark) | dense trees and the forest trail down to the river |

- **Connections match the paper map** (1-2, 1-8, 2-3, 3-4, 3-5, 3-6, 4-8, 5-7, 6-7, 7-8). Rows of houses, fences, bamboo, a low wall and tree lines (each with a continuous collision line) block every other route.
- **Map check:** `Godot_v4.8-stable_win64_console.exe --headless --path . -- --checkmap` walks the whole map with a player-sized circle and prints which locations connect on foot. It must print `MAPCHECK RESULT: PASS`. Run it after any map change.
- **Dark locations** (River Path, Forest Edge) shrink the hand light to about 60% and have more fog. Lanterns light the other locations at night.
- The HUD shows which location you're in. `zone_at()` in `village.gd` gives the location for any position (for traces, abilities and witnesses later).
- `scenes/test_village.tscn` (milestone 2) is kept as a small test scene.

| Control | Keyboard | Gamepad |
|---|---|---|
| Move (8 directions) | WASD or arrow keys | left stick |
| Run | Shift | A |
| Day / night | N | |
| Hand light on/off | L | |
| Whole-map view | M | |
| Fullscreen | F11 | |

Test options (after `--`): `--at=N` start at location N, `--overview` whole-map view, `--day`, `--autowalk`, `--checkmap`.
Screenshot run: `Godot_v4.8-stable_win64_console.exe --path . --write-movie out/f.png --fixed-fps 10 --quit-after 12 -- --at=5`

## Layout

| Path | What |
|---|---|
| `scripts/player.gd` | Traveler: builds animations from the sprite strips, 8-direction movement, hand light, day/night sprite sets |
| `scripts/props.gd` | Village props with collision and light occluders, numbers from `art/2d/tileset/tileset_notes.md` |
| `scripts/lighting.gd` | Night ambient colours and the light pairs (see below) |
| `scripts/village.gd` | The village map: locations, zones, paths, river, barriers, dressing, fog, HUD, map check |
| `scripts/controls.gd` | Input actions shared by all scenes |
| `scripts/net.gd` | Autoload "Net": host/join, player list, traveler assignment |
| `scripts/lobby_menu.gd` | Start menu: name, traveler, host, join, solo, leave |
| `scripts/match.gd` | The core loop on the host: roles, phases, catching, votes, win checks |
| `scripts/abilities.gd` | Milestone 6: each face's ability and passive, shaken, the ghost's fakes |
| `scripts/objectives.gd` | Milestone 10: night objectives, lanterns, traces and searching, with their HUD |
| `scripts/match_ui.gd` | Phase and timer, announcements, catch meter, hints, role card, end banner, ability icon, field notes |
| `scripts/chat.gd` | Text chat and quick-chat phrases; the lost have their own channel |
| `scripts/lang.gd` | Autoload "Lang": language setting, fonts, translating network messages |
| `scripts/story_player.gd` | Full-screen story images with subtitles and the photo prints |
| `scripts/vote_screen.gd` | The painted vote screen |
| `scripts/sound.gd` | Autoload "Sound": buses, volumes, music, ambience, one-shot and positional sounds |
| `scripts/sound_director.gd` | Picks music and ambience, plays match event sounds |
| `export_presets.cfg`, `tools/build_windows.sh` | The Windows playtest build |
| `tools/playtest/`, `tools/release/` | The readmes that go into the build zip (playtest, release) |
| `scripts/credits_screen.gd`, `data/credits.txt` | Credits and the Licences page |
| `tools/publish_itch.sh`, `tools/print_licences.gd` | Upload to itch.io with butler; licence text for the build |
| `shaders/` | Photo fade for lost portraits |
| `locale/` | UI and story translations (CSV; Godot builds the .translation files) |
| `scripts/test_village.gd` | Milestone 2 test map |
| `assets/` | Copies of the art the game uses. **Don't edit here**: edit in `art/2d`, then run `bash tools/sync_art.sh` |

## Notes

- **Light pairs:** each light is two `PointLight2D` nodes. One casts shadows on layer 1 (ground and characters), the other lights layer 2 (prop sprites) without shadows. Godot filters 2D shadows by occluder, not by receiver, so without this a house would be darkened by the shadow of its own footprint.
- **Sprite origin:** the player's feet (lowest opaque pixel of the idle frame) sit on the node origin; props use their PNG bottom-centre. Y-sort uses these points.
- **Renderer:** Compatibility (OpenGL), for low-end PCs and later Android.
- Burmese text uses Noto Sans Myanmar (OFL), the fallback of Noto Sans in the theme set by `lang.gd`.

## Not done yet

- **Interiors:** the Record Office (rooms, shelves) and the Old Building (two floors linked by stairs) are solid buildings for now. Their interiors will be separate rooms reached through the doors.
- **Vision mask** (other players only drawn inside your light and line of sight): comes with multiplayer.
- **Diagonal paths** have stepped edges (tile-based transitions). Fine for now; smooth them with extra transition tiles or decals later.
- The van's headlights aren't lit (light points are in the tileset notes if wanted).

## Next (plan milestones)

- 6: done (above). Later: the other ability options and four tells, once clues, objectives and the art exist.
- 7: done (above). Later: a native review of the Burmese UI text.
- 8: playtest build done (above); next, the playtest sessions and the fixes they turn up.
- 9: prepared (above). Publish when the release checklist is done.
- 10: objectives and clues done (above). Later: real interiors for the Record Office and Old Building objectives, and tuning the times after the playtests.
