# Vote screen UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). The sprites contain **no text**: all labels, names and numbers are Godot Labels on top.

- Palette: dark `#1A1714`, cream `#EDE3CF`, ink `#5A4632`, red `#9C3B32`, gold `#C9A24B`.
- Style: old photo album. Paper grain, photo corner mounts, soft drop shadows baked in, and outlines in ink or dark brown.
- Every file `name.png` (1x, designed for a 1280x720 base) has a `name@2x.png` copy for 2560x1440 or a 1080p UI scale of 1.5 or more. Full-screen backgrounds come as `_1280` (1280x720) and `_1920` (1920x1080) instead.
- Sources: `src/` (`ui-lib.js` shared style, `ui-vote.js` pieces, `pieces.mjs` exporter).

## Files, sizes, 9-slice margins

The 9-slice margins are (left, top, right, bottom) in **1x px**. Double them for @2x. Use `NinePatchRect` with `axis_stretch = STRETCH` (or TILE_FIT for the long panels). The paper grain is faint enough that stretching does not show.

| file | size (1x) | 9-slice | notes |
|---|---|---|---|
| vote_bg_1280 / vote_bg_1920 | 1280x720 / 1920x1080 | none | dark album page, stains, gold inner rule |
| vote_bg_tile | 256x256 | tiles | seamless dark paper if you need other aspect ratios |
| portrait_frame_normal / hover / you / disabled | 176x216 | (18,18,18,24) if stretched | photo print with corner mounts. **Transparent window at (10,10) size 154x189**: put the portrait TextureRect behind the frame, clipped to the window. hover = gold glow + gold rule; you = gold corner flag with a star; disabled = darkened (use it for a lost/banished player) |
| name_plate | 160x36 | (10,8,10,8) | cream label under each portrait |
| status_alive / voted / speaking / typing / lost / banished / disconnected | 32x32 | none | top-right corner of the portrait (x+140,y+4 in the mockup) |
| vote_token | 28x28 | none | red wax vote token, stack 1 per vote on the voted portrait |
| vote_token_skip | 28x28 | none | grey token for skip votes |
| skip_pile_tray | 176x56 | (12,12,12,12) | inset tray where skip tokens collect |
| btn_vote_{normal,hover,pressed,disabled} | 192x56 | (10,8,10,10) | main cream button. pressed shifts 1.5 px down; disabled is darkened |
| btn_skip_{...} | 160x48 | (10,8,10,10) | muted button |
| btn_confirm_{...} | 112x40 | (10,8,10,10) | gold button |
| btn_cancel_{...} | 112x40 | (10,8,10,10) | muted button |
| btn_quickchat_{...} | 120x32 | (8,6,8,8) | small chip for quick-chat lines |
| timer_watch_face | 112x112 | none | pocket watch, no hand. Centre (56,56) |
| timer_watch_hand | 112x112 | none | hand only, pointing up (12 o'clock). **Pivot = (56,56)**, the canvas centre: set the Sprite2D/TextureRect pivot_offset to the centre and rotate it 0 to TAU over the vote time |
| timer_ring_track / timer_ring_fill | 112x112 | none | alternative ring timer: fill is a full gold ring, use TextureProgressBar (radial, fill_mode CLOCKWISE) with track as under texture |
| role_card_traveler | 192x272 | none | cream card, lantern emblem, empty text bars |
| role_card_ghost | 192x272 | none | dark card, smeared figure with **no face** |
| stamp_banished | 176x88 | none | red rubber-stamp rectangle, rotated, empty inside (label on top). Animate scale 1.4 to 1 + fade for the "thunk" |
| chat_panel | 320x400 | (14,14,14,14) | dark panel with a gold rule |
| chat_panel_lost | 320x400 | (14,14,14,14) | muted grey panel for the "lost" (dead) chat |
| chat_bubble | 200x64 | (12,10,12,20) | **tail at bottom-left** (x~18). The tail sits in the bottom margin, so don't stretch below y=50 |
| chat_bubble_mine | 200x64 | (12,10,12,20) | gold-tinted, tail bottom-right |
| chat_bubble_lost | 200x64 | (12,10,12,20) | faded grey bubble for the lost chat |
| chat_input | 300x40 | (8,8,8,8) | dark text field with a gold rim |
| banner_travelers_win / ghost_wins / failed_vote | 480x96 | (48,0,48,0), stretch horizontally only | ribbon banners, label on top |
| round_pip_empty / used | 20x20 | none | 3 pips for vote rounds |
| vote_screen_mockup | 1280x720 | | layout reference only, with the real portraits from `art/2d/portraits` |

## Layout in the mockup (1280x720)

- Portraits: a 3x2 grid at x=40+196*col, y=70+300*row. The name plate is 224 px below the frame top.
- Watch at (640,40) with 3 pips below it.
- Vote and skip buttons are centre-bottom; the skip tray is under the grid.
- Chat on the right (920,40), quick-chat chips under the input, and the lost chat below (shown only to lost players).

## Not done / open

- There are no hover/press animations beyond the static states. Do glow pulses with a tween.
- The portrait art is a separate set: `art/2d/portraits/portrait_<id>_256.png` fits these frames.
- There is no text in any sprite, so localisation and fonts are left to the engine.
