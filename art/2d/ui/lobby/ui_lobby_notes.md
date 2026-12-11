# Lobby UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services).

- The sprites contain no text: names, room code and counts are Labels.
- **Nothing in the lobby hints at roles.** There is no ghost imagery, and every character card and state looks the same for every player.
- Full-screen art comes as `_1920` (master) + `_1280`. Small pieces are 1x (1280 base) + `@2x`.
- Strips are horizontal (frame i at x = i * frame_w).
- Sources: `src/` (`ui-lobby.js`; shared `ui-lib.js`, `ui-extra.js`, `ui-scenes.js`, `tiles.js`, `kyat-common.js` + `chars/`, `portraits.js`).

## Background: the van has just arrived at the village entrance (dusk)

Parallax layers, back to front (suggested factor):

1. `lobby_layer_sky` (0)
2. `lobby_layer_far_trees` (0.1)
3. `lobby_layer_village` (0.2): distant stilt houses, banyan, festival lanterns lit
4. `lobby_layer_road` (0.35): dirt road, grass, broken village sign
5. `lobby_layer_van` (0.4): the white minivan with its headlights on
6. `lobby_layer_fog` (0.5, slow drift)

`lobby_bg_preview_{1280,1920}` is all of them flattened, with a vignette.

## Character cards (144x184)

- `char_card_<id>_<state>`: complete cards with the portrait inside (ids: htet, may_thu, zaw, su_lae, daw_khin_mya, kaung).
- `char_card_frame_<state>`: frame only, with a **transparent window at (9,9), size 124x160**, if you want to put your own portrait TextureRect behind it.

| state | look |
|---|---|
| available | clean print |
| hover | gold glow + gold rule |
| selected_you | gold rule + gold corner flag with a star (the local player) |
| taken | greyed portrait + a cream pin badge, bottom-right. Tint the pin with the taking player's colour (modulate) |
| locked | greyed + lock badge in the centre |

## Selected-character display

- `lobby_spotlight` (360x480): additive or normal, behind the character.
- `lobby_platform` (360x110): woven mat with a gold rim. The character's feet go at about (180, 58) of the platform.
- Character: use the existing sprite sheets (`art/2d/test_<id>/masters_2x/body/<id>_body_idle_2x-idle_down-strip.png` (plus the prop layers)) at 1x of the 2x master (320x384). That is what the mockup shows, at 2.1x of the 1x sprite.
- `lobby_info_panel` (440x176, 9-slice 14) with `ability_slot` (72x72, dashed ring) x3 and `passive_slot` (48x48). Put the ability icons from `ui/night_hud/ability_<id>_*.png` in the slots.

## Player list

| file | size | notes |
|---|---|---|
| player_list_panel | 380x380 | 9-slice (14,14,14,14) |
| player_row_normal / hover / you | 356x48 | 9-slice (8,8,8,8). `you` has a gold rim |
| player_row_empty | 356x48 | dashed empty slot |
| player_color_1..6 | 16x16 | gold, blue-grey, terracotta, sage, violet, cream (`UI.PLAYER_COLS` in ui-extra.js) |
| icon_host_lantern | 24x24 | host marker |
| icon_ready / icon_not_ready | 24x24 | |
| icon_picking | 24x24 x **3 frames** | "choosing a character" dots, about 4 fps |
| btn_kick_normal / hover | 28x28 | host only |

## Buttons and fields

| file | size | 9-slice |
|---|---|---|
| btn_ready_{normal,hover,pressed,disabled} | 240x56 | (12,8,12,10) |
| btn_ready_on_{normal,hover} | 240x56 | the "I'm ready" toggled state (gold with a tick) |
| btn_start_{4 states} | 240x56 | host only, gold |
| btn_leave_{4 states} | 160x48 | danger (red rim) |
| btn_copy_code_{4 states} | 44x44 | icon button next to the code field |
| room_code_field | 220x44 | (8,8,8,8), dark with a gold rim |

## Chat and host settings (reused)

- Chat: `ui/vote/chat_panel`, `chat_bubble`, `chat_bubble_mine`, `chat_input`, `btn_quickchat_*`.
- Host settings panel: `ui/main_menu/panel_settings` + `slider_*`, `checkbox_*`, `dropdown_*`, and the switches in `ui/settings`.

## Countdown and transition

- `countdown_ring_track` + `countdown_ring_fill` (160x160): TextureProgressBar radial; the number is a Label in the middle.
- `countdown_pip_empty / used` (20x20).
- `lobby_transition_photo`: **10 frames** of 640x360 (6400x360 strip, @2x is 1280x720 frames). A photo print snaps up from small and tilted until it covers the screen in dark.
  - Stretch it to the screen, play 0 to 9 at about 20 fps, change the scene, then play 9 to 0.

## Mockup

`lobby_mockup.png` (1280x720):

- character cards on the left: Htet = you, Zaw = taken, Daw Khin Mya = hover
- the selected Htet on the platform in the centre, with the info panel under it
- the room code and player list on the right, with Ready / Start (disabled) / Leave below

## Not done / open

- The van is a side-view illustration on a road seen in depth. It reads as a stylised poster, not true perspective.
- No idle animation for the selected character is included here; use the `idle` sheet.
