# Kyat Ywar: 2D game (Godot 4.8)

The first-release 2D game. The 3D track is separate and unchanged (see `../VERSIONS.md`).

## Run it

- **Play the test:** double-click `play.cmd`.
- **Open in the Godot editor:** double-click `edit.cmd`.
- Godot 4.8 was installed with `winget install GodotEngine.GodotEngine`. The scripts look for it in the winget folder, then on `PATH`.

## Current state: milestone 2 (one-character sprite test)

`scenes/test_village.tscn` is a small corner of the village at night: Htet walks with a hand light, props block movement and cast shadows, and roofs and tree canopies fade when he's under them.

| Control | Keyboard | Gamepad |
|---|---|---|
| Move (8 directions) | WASD or arrow keys | left stick |
| Run | Shift | A |
| Day / night | N | |
| Hand light on/off | L | |
| Fullscreen | F11 | |

Test options (after `--` on the command line): `--autowalk` walks Htet in a loop, `--day` starts in daytime.
Example screenshot run: `Godot_v4.8-stable_win64_console.exe --path . --write-movie out/f.png --fixed-fps 30 --quit-after 300 -- --autowalk`

## Layout

| Path | What |
|---|---|
| `scripts/player.gd` | Traveler: builds animations from the sprite strips, 8-direction movement, hand light, day/night sprite sets |
| `scripts/props.gd` | Village props with collision and light occluders, numbers from `art/2d/tileset/tileset_notes.md` |
| `scripts/lighting.gd` | Night ambient colours and the light pairs (see below) |
| `scripts/test_village.gd` | The test map: ground tiles with grass/path corner transitions, prop layout, fog, HUD, input |
| `assets/` | Copies of the art the game uses. **Don't edit here**: edit in `art/2d`, then run `bash tools/sync_art.sh` |

## Notes

- **Light pairs:** each light is two `PointLight2D` nodes. One casts shadows on layer 1 (ground and characters), the other lights layer 2 (prop sprites) without shadows. Godot filters 2D shadows by occluder, not by receiver, so without this a house would be darkened by the shadow of its own footprint.
- **Sprite origin:** the player's feet (lowest opaque pixel of the idle frame) sit on the node origin; props use their PNG bottom-centre. Y-sort uses these points.
- **Renderer:** Compatibility (OpenGL), for low-end PCs and later Android.
- Burmese text in the game needs a Myanmar font; not added yet (open question in the plan).

## Next (plan milestones)

- 3: grey-box map with all 8 locations, collision, occluders, night light.
- 4: local multiplayer (host + clients, 2–6 players).
- 5: core loop (night, day, vote, catching, win checks).
