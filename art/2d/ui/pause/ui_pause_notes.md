# Pause menu UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). The sprites contain no text.

- This is an online game, so the match keeps running behind the pause menu.
- Pieces are 1x (1280 base) + `@2x`. Strips are horizontal.
- Sources: `src/` (`ui-pause.js`).
- Backdrop: `ui/settings/backdrop_dim_*`.

## Files

| file | size | 9-slice / frames | notes |
|---|---|---|---|
| pause_side_panel | 400x720 | stretch vertically, or 9-slice (0,20,12,20) | dark album paper with a gold edge on the right; slide it in from the left |
| pause_btn_{normal,hover,pressed,disabled} | 320x52 | (12,8,12,10) | |
| pause_btn_leave_{...} | 320x52 | (12,8,12,10) | red-rimmed danger button |
| pause_icon_resume, settings, rules, players, leave | 32x32 | — | icon at (16,10) inside the button |
| match_running | 48x48 x **6 frames** | — | "the match is still running" watch with a turning hand + red pulse. Loop at 6 fps, top-left of the panel |
| role_card_covered | 192x272 | — | face-down card (gold lattice + eye badge) |
| hold_reveal_ring_track / fill | 72x72 | — | TextureProgressBar radial; fill while the reveal key is held (about 0.6 s) |
| role_reveal_traveler / role_reveal_ghost | 192x272 x **6 frames** | — | the card flips from covered to the role card (the same art as `ui/vote/role_card_*`). Play at 12-15 fps once the hold completes, and play it backwards on release |
| character_strip | 360x96 | (14,14,14,14) | your character: a photo slot at (5,5) 70x78 (put `portraits/portrait_<id>_256` in it) + name/ability Labels |
| pause_objectives_panel | 360x220 | (14,14,14,14) | use `ui/night_hud/checkbox_*` for the items |
| players_panel | 420x300 | (14,14,14,14) | |
| pause_player_row_normal / hover | 396x48 | (8,8,8,8) | colour dot = `ui/lobby/player_color_N` |
| mute_toggle_on / off _{normal,hover} | 32x32 | — | per-player voice/chat mute |
| report_flag_normal / hover | 32x32 | — | |
| report_dialog | 480x340 | (14,14,14,14) | |
| report_reason_row | 432x40 | (6,6,6,6) | one per reason, with a checkbox from `ui/main_menu` |
| rules_page | 1040x600 | (14,14,14,14) | how-to-play page |
| rule_card_1..4 | 220x300 | — | illustrated rule cards, the number shown as dots top-left. The lower part is blank cream for a caption Label (y 196-280). See the list below |
| leave_confirm_dialog | 440x240 | (14,14,14,14) | |
| icon_warning | 48x48 | — | for the leave confirm ("you will leave the match") |
| focus_frame | 64x64 x **2 frames** | 9-slice (16,16,16,16) | controller focus highlight with gold corner ticks; alternate the 2 frames at 2-3 fps for a pulse |

### Rule cards

1. Night: travelers do tasks by lantern light.
2. One of you is not who they seem: Zaw twice, one of them overlaid by the faceless figure.
3. Morning: vote with tokens on photos.
4. Survive to dawn.

## Mockup

`pause_mockup.png` (1280x720): the night HUD scene dimmed, with the side panel and the focus frame on Settings. Also shown: the character strip, objectives, the covered role card with the hold ring at 40%, and the players panel.

## Not done / open

- The rule cards are illustrations only and have no captions (text is the engine's job). Card 2 shows the ghost concept on purpose; this is the rules page, not a role hint.
