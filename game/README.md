# Kyat Ywar: 2D game (Godot 4.8)

The first-release 2D game. The 3D track is separate and unchanged (see `../VERSIONS.md`).

## Run it

- **Play the test:** double-click `play.cmd`.
- **Open in the Godot editor:** double-click `edit.cmd`.
- Godot 4.8 was installed with `winget install GodotEngine.GodotEngine`. The scripts look for it in the winget folder, then on `PATH`.

## Current state: milestone 3 (the full village map)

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
| `scripts/test_village.gd` | Milestone 2 test map |
| `assets/` | Copies of the art the game uses. **Don't edit here**: edit in `art/2d`, then run `bash tools/sync_art.sh` |

## Notes

- **Light pairs:** each light is two `PointLight2D` nodes. One casts shadows on layer 1 (ground and characters), the other lights layer 2 (prop sprites) without shadows. Godot filters 2D shadows by occluder, not by receiver, so without this a house would be darkened by the shadow of its own footprint.
- **Sprite origin:** the player's feet (lowest opaque pixel of the idle frame) sit on the node origin; props use their PNG bottom-centre. Y-sort uses these points.
- **Renderer:** Compatibility (OpenGL), for low-end PCs and later Android.
- Burmese text in the game needs a Myanmar font; not added yet (open question in the plan).

## Not done yet

- **Interiors:** the Record Office (rooms, shelves) and the Old Building (two floors linked by stairs) are solid buildings for now. Their interiors will be separate rooms reached through the doors.
- **Vision mask** (other players only drawn inside your light and line of sight): comes with multiplayer.
- **Diagonal paths** have stepped edges (tile-based transitions). Fine for now; smooth them with extra transition tiles or decals later.
- The van's headlights aren't lit (light points are in the tileset notes if wanted).

## Next (plan milestones)

- 4: local multiplayer (host + clients, 2–6 players).
- 5: core loop (night, day, vote, catching, win checks).
