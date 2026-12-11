# Results screen UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). The sprites contain no text: names and numbers are Labels.

- Full-screen art comes as `_1920` (master) + `_1280`. Small pieces are 1x (1280 base) + `@2x`.
- Strips are horizontal.
- Sources: `src/` (`ui-results.js`).

## Backgrounds (layers + flattened preview)

**Travelers win: dawn by the river**

`results_dawn_layer_sky`, `_far_trees`, `_village` (festival lanterns, lamps off), `_river` (dawn reflection), `_fog` → `results_dawn_preview_{1280,1920}`.

**Ghost wins: the village flooded at night**

`results_flood_layer_sky`, `_far_trees`, `_village`, `_water` (water up over the stilts, ripple rings), `_fog`, `_rain` → `results_flood_preview_{..}`.

- The rain layer is a still. Scroll it diagonally (down-left, ~600 px/s) or use GPUParticles2D instead.

## Player cards and role reveal

| file | size | notes |
|---|---|---|
| result_card_frame_normal / hover | 168x232 | photo print. **Transparent window at (10,10), size 146x205**. Put `art/2d/portraits/portrait_<id>_dark` behind it |
| role_tag_traveler / role_tag_ghost | 56x56 | bottom-right of the card (x+104, y+154). The ghost tag is a faceless figure |
| ghost_reveal_overlay | 146x205 x **10 frames** | lay it over the ghost player's portrait window. Dark water rises and a faceless blot covers the face. Play once at about 12 fps and hold the last frame |
| ghost_reveal_example | 168x232 x 10 frames | the same, shown over Zaw's portrait (reference only) |
| stamp_survived / caught / banished / disconnected | 176x88 | rubber stamps with an icon (sunrise / grabbing hand / banish / unplugged). Use them at 0.6 scale over the lower half of the card, rotated slightly; animate scale 1.4 to 1 |
| corner_won / corner_lost | 72x72 | top-right corner flag (gold star / grey cross) |

## Summary, timeline, highlights

| file | size | 9-slice / notes |
|---|---|---|
| summary_panel | 520x300 | (14,14,14,14) |
| summary_icon_nights, objectives, clues, catches, rescues, votes, banished | 32x32 | |
| timeline_strip | 960x104 | film strip. 9-slice (24,0,24,0) or tile horizontally (24 px sprocket period) |
| timeline_cell_normal / hover | 88x60 | one frame per event, spaced 104 px |
| event_night, vote, catch, rescue, banish, clue, objective, dawn, flood | 32x32 | inside the cells |
| highlight_card_gold / red / cream | 280x180 | "moment of the match" cards (best rescue, decisive vote, ...). Badge circle at (40,40) for an icon |

## Buttons (4 states, 256x52, 9-slice 12,8,12,10)

`btn_play_again_*` (gold), `btn_lobby_*`, `btn_main_menu_*` (muted), `btn_story_fragment_*` (opens the unlocked story image).

## Banners

- `banner_large_travelers_win` / `banner_large_ghost_wins`: 720x144. The title is a Label on top.
- `banner_large_*_entrance`: **8 frames** (5760x144). The ribbon unrolls from the centre with a slight overshoot. Play once at 16-20 fps, then show the still banner.
- The smaller 480x96 vote banners are in `ui/vote`.

## Mockups

`results_mockup_travelers_win.png`, `results_mockup_ghost_wins.png` (1280x720). Zaw is the ghost in both examples.

## Not done / open

- The achievements unlocked in the match should appear here (design rule 1). Use `ui/achievements/ach_unlock_card` + glow + shine.
- The flood scene is dark by design. Check the contrast of white Labels over it on a TV.
