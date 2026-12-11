# Night HUD (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). The sprites contain **no text**, so labels, key names and numbers are Godot Labels.

- Palette: dark `#1A1714` (HUD backing at ~60% alpha), cream `#EDE3CF`, ink `#5A4632`, red `#9C3B32`, gold `#C9A24B`.
- Every `name.png` is 1x for a 1280x720 base, with `name@2x.png` alongside. Full-screen overlays come as `_1280` and `_1920`.
- **Strips:** a file with N frames is a horizontal strip, frame i at x = i * frame_w. Use AtlasTexture/AnimatedSprite2D or a hframes Sprite2D.
- Sources: `src/` (`ui-hud.js` holds the pieces; `ui-lib.js`, `ui-vote.js` and `tiles.js` are shared).

## Files

| group | file | size (1x) | frames / 9-slice | use |
|---|---|---|---|---|
| moon timer | moon_arc_track | 320x96 | — | dotted half-ellipse from (10,96) to (310,96), centre (160,96), radii 150x82, with 5 ticks. Move `moon` along it: x = 160 - 150cos(t*PI), y = 96 - 82sin(t*PI) |
| | moon | 40x40 | — | moon with a glow, centre (20,20) |
| | night_pip_empty / used | 16x16 | — | 4 pips = 4 nights |
| objectives | objectives_panel | 280x160 | 9-slice (10,10,10,10) | dark 60% backing, cream rule |
| | checkbox_empty / done / failed | 24x24 | — | |
| abilities | ability_<char>_<ability> | 64x64 actives, 40x40 passives | — | round badge + icon. See the list below |
| | ability_frame / ability_frame_hover | 72x72 | — | shared gold ring; centre the 64 icon in it (offset 4,4) |
| | ability_cooldown_mask | 72x72 | — | use as TextureProgressBar `progress` texture, radial clockwise, value = remaining cooldown |
| | ability_unavailable | 72x72 | — | darkened + red slash, laid over the icon |
| interact | interact_key_bubble | 48x48 | — | blank cream keycap; key letter as a Label |
| | hold_ring_empty / hold_ring_fill | 72x72 | — | TextureProgressBar radial (under = empty, progress = fill) |
| struggle | struggle_bar_frame / struggle_bar_fill | 240x28 | 9-slice (14,6,14,6) | fill: horizontal TextureProgressBar, red to gold |
| | struggle_bar_frame_danger | 248x28 per frame, **4 frames** (992x28) | — | red frame shaking ±3 px, about 16-20 fps loop. Use it instead of the normal frame when losing |
| items | item_slot / item_slot_selected | 56x56 | 9-slice (8,8,8,8) | |
| | item_lantern, item_matches, item_water_bucket, item_record_page, item_van_key, item_film_roll, item_first_aid_kit | 40x40 | — | centre in the slot (offset 8,8) |
| light | lantern_token | 32x32 | — | paper-lantern icon for the light level |
| | light_meter_frame / light_meter_fill | 120x20 | 9-slice (10,4,10,4) | fill: TextureProgressBar |
| location | location_banner | 360x64 | stretch horizontally, margins (40,0,40,0) | dark ribbon; place name as a Label, icon at the left |
| | location_entrance, tea_shop, square, record_office, old_building, well, river_path, forest_edge | 32x32 | — | |
| clue markers | marker_footprint, marker_wet_trace, marker_something_happened, marker_witness | 32x32 | — | world-space Sprite2D or screen-edge marker |
| overlays | overlay_vignette_dark_1280 / _1920 | 1280x720 / 1920x1080 | — | permanent night vignette (centre clear) |
| | overlay_danger_heartbeat_1280 / _1920 | **4 frames** (5120x720 / 7680x1080) | — | red pulsing edge; play at the heartbeat rate (about 2-3 fps, or drive the frame from the ghost distance) |
| | overlay_being_caught_1280 / _1920 | full screen | — | deep red edges + red border |
| | overlay_you_are_lost_1280 / _1920 | full screen | — | sepia faded "old photo" wash for lost players |
| teammates | teammate_arrow | 32x32 | — | points **right** (0 rad); rotate it to the teammate direction. Pivot = centre |
| | teammate_arrow_help | 32x32 per frame, **2 frames** (64x32) | — | red, pulsing glow ("needs help"), about 3 fps |
| ghost only | ghost_transform_button | 64x64 | — | use with ability_frame / cooldown mask |
| | ghost_catch_token_available / used | 48x48 | — | |
| | ghost_body_missing_warning | 32x32 | — | "your human body is unattended/missing" warning |
| spectator | spectate_prev_normal/hover, spectate_next_normal/hover | 48x48 | — | |
| | spectating_eye | 32x32 | — | |
| mockups | night_hud_mockup, night_hud_mockup_ghost | 1280x720 | — | reference only (tiles + the real Htet / ghost sprites) |

### Ability icons (64 = active, 40 = passive)

| character | actives | passive |
|---|---|---|
| Htet | before_after, flash, develop | passive_field_notes |
| May Thu | steady_hands, calm, first_aid_kit | passive_triage |
| Zaw | second_wind, shortcut, headlights | passive_route_sense |
| Su Lae | restore, signal_sweep, jam | passive_quick_fix |
| Daw Khin Mya | listen, recall, calming_presence | passive_old_script |
| Kaung | vault, duck, ringtone | passive_light_feet |

The ids follow the ability names in the project docs. If an ability is renamed there, rename the file. The icons are symbolic and contain no text.

## Layout used in the mockup (1280x720)

- Objectives panel at the top-left (20,20).
- Lantern/light meter under it.
- Moon arc at the top centre (480,10) with 4 pips under it.
- Item slots at the bottom centre.
- Abilities at the bottom right: the main active in a 72 frame, the others smaller.
- Interact bubble + hold ring next to the player.
- Teammate arrows at the screen edges.
- The ghost mockup swaps the abilities for the transform button + catch token and shows the body-missing warning above them.

## Not done / open

- No key glyph text in the keycap (it is a Label by design). Gamepad glyphs are in `ui/settings`.
- The heartbeat overlay is 4 baked frames. A shader would be smoother and cheaper on memory: the 1920 strip is 7680x1080. Consider using only the 1280 strip scaled up.
- The ability icon art is a first pass. Some metaphors (develop, recall, old_script) are abstract and may need tuning after playtests.
