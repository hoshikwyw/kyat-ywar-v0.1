# Achievement icons and album UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services).

- Built from `docs/achievements/ACHIEVEMENTS_v0.1.md` (37 achievements).
- The sprites contain no text, so names and descriptions are Labels.
- Sources: `src/` (`ui-ach.js`; the icon list with each achievement's scene is `LIST` at the top).

## Icons

Every achievement has 6 files (`<id>` = the doc ID in lower case, for example `ach_first_night`):

| file | size |
|---|---|
| `<id>.png` | 256x256 master (unlocked) |
| `<id>_128.png`, `<id>_64.png` | 128 and 64 copies |
| `<id>_locked.png` (+ `_locked_128`, `_locked_64`) | locked: desaturated sepia, darker, water-stained, with a small lock badge bottom-right |

- **Hidden:** `ach_hidden.png` (+ `_128`, `_64`) is the back of a face-down print: blank paper, two pencil lines and a faded red ring stamp. Show it for hidden achievements that are not yet unlocked (the 8 story ones).
- **Look:** each icon is a small photo print with a white border and photo corners, showing one object or scene. Group = **border tint**:

| group | border | ids |
|---|---|---|
| getting started | cream `#efe6d2` | first_night, welcome, host, full_van, full_album |
| travelers | cream `#efe6d2` | lantern, detective, not_today, hold_on, dawn, right_face, clear_eyes, two_left, lost |
| ghost | dark `#3a322b` (+ thin gold inner rule) | borrowed_face, perfect_copy, third_vote, equal, unseen, fake |
| characters | gold `#d9b866` | htet, may_thu, zaw, su_lae, daw_khin_mya, kaung |
| story | faded red `#c49a8e` | story_htet, story_may_thu, story_zaw, story_su_lae, story_daw_khin_mya, story_kaung, last_festival, dont_forget |
| long play | brown `#9a7a58` | ten_nights, fifty_nights, regular |

### Content rules followed

- **Ghost icons show no traveler face.** They use a cracked blank face, a mask, tokens, an equals sign, a hidden figure and a faceless blot. `ach_right_face` (a traveler achievement) shows the faceless ghost blot on a print with a red vote token. No real character appears.
- **Character icons** show the character's ability object (flash, steady hands, headlights, bulb + wrench, old script, quiet feet), not their face. The abilities are still proposals, so these may change.
- **Story icons are symbolic:** a torn photo, a sealed letter, an old road, a signal tower, a tied ribbon, a phone, a paper lantern, and the village tree with a pin.

## Album and unlock UI

| file | size | notes |
|---|---|---|
| ach_unlock_card | 400x96 | 9-slice (16,16,16,16). Icon slot at (12,12) 72x72 (use the `_64` icon scaled up, or the 256 icon scaled down). Name/description Labels to the right |
| ach_unlock_glow | 440x136 | soft gold glow, placed 20 px up-left of the card. Fade in/out |
| ach_unlock_shine | 400x96 x **6 frames** | light band sweeping across the card, additive. Play once at 15 fps |
| ach_grid_cell_normal / hover / selected | 160x184 | album slot with photo corners. Icon area (14,14) 132x132; name Label strip at y 154 |
| achievements_preview | 1280x720 | all 37 icons, plus locked and hidden examples, grid cells and the unlock card |

On-screen use follows design rule 1 in the doc: unlock cards appear only on the results screen, never during a match.

## Not done / open

- At 64 px the photo border takes about 12% of the icon, so a few busy scenes (full_album, perfect_copy, detective) get small. If needed, make 64 px versions with a thinner border.
- The ACH_FIFTY_NIGHTS icon is the "ten nights" moons in gold (a "more of the same" variant), not a distinct image.
- Steam needs square 256 JPG/PNG without transparency outside the print: export the 256 files over a solid background if the game goes to Steam.
