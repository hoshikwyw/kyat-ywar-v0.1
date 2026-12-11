# Settings UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). The sprites contain no text, so key names, labels and values are Labels.

- Pieces are 1x (1280 base) + `@2x`. Full-screen pieces come as `_1280` / `_1920`.
- Strips are horizontal.
- Sources: `src/` (`ui-settings.js`; shared widgets in `ui-extra.js`).

## Tabs

| file | size | 9-slice / notes |
|---|---|---|
| tab_normal / hover / selected / disabled | 168x48 | (16,10,16,4). `selected` is the cream page colour with a red top rule, so it joins the panel below |
| tab_icon_audio (speaker), video (monitor), controls (gamepad), general (gear), language (speech bubbles), accessibility | 32x32 | icon at (16,10) inside the tab |
| settings_panel | 960x600 | (14,14,14,14) album paper |

## Rows

| file | size | notes |
|---|---|---|
| row_bg_normal / hover / focus | 880x52 | 9-slice (8,8,8,8). `focus` is for gamepad navigation |
| row_divider | 880x4 | stretch horizontally |
| icon_volume_on / icon_volume_muted | 32x32 | mute toggle per audio row |
| level_meter_bg / level_meter_fill | 120x16 | 12 segments: green, then gold, then red. Clip the fill width to the live audio level (TextureProgressBar, horizontal) |

For sliders use `ui/main_menu/slider_track`, `slider_fill` and `slider_knob_*`.

## Video

| file | size | notes |
|---|---|---|
| dropdown_list_bg | 260x220 | PopupMenu panel, 9-slice (10,10,10,10) |
| dropdown_item_hover / dropdown_item_selected | 248x32 | `selected` has a red tick at the right |
| scrollbar_track | 12x200 | VScrollBar scroll, 9-slice (0,6,0,6) |
| scrollbar_grabber_normal / hover | 12x48 | 9-slice (0,8,0,8) |
| switch_{off,on}_{normal,hover,disabled} | 60x30 | CheckButton on/off icons |

The dropdown box and arrow are in `ui/main_menu`.

### Brightness calibration

- `brightness_calibration_1280x360.png` and `brightness_calibration_1920x540.png`: three lantern marks on pure black, at 2%, 5% and 12% grey. The usual instruction is: adjust until the left one is barely visible, the middle one is visible, and the right one is clear. The instruction text is a Label.
- `gamma_slider_track` (320x20): a black-to-paper gradient with 7 ticks.
- `gamma_slider_knob_normal / hover` (24x28).

## Controls

| file | size | notes |
|---|---|---|
| keycap_normal / hover / conflict | 96x40 | blank keycap; the key name is a Label. Conflict = red rim + warning mark |
| keycap_waiting | 96x40 x **4 frames** | "press a key..." pulse with 3 dots; loop at 6 fps while waiting for input |
| keycap_blank_small / wide / space | 40x40 / 72x40 / 160x40 | for a keyboard diagram or prompts |
| rebind_row_normal / hover / waiting / conflict | 880x52 | 9-slice (8,8,8,8). The conflict row has a warning icon at the left (leave a 44 px indent for the label) |
| mouse_left / right / middle / wheel / move | 32x32 | highlighted button in gold |
| pad_south / east / west / north | 32x32 | face buttons drawn as a 4-dot diamond with the pressed one lit. **No letters**, so they work for both Xbox and PlayStation layouts |
| pad_lb / rb / lt / rt, pad_dpad (+ _up/_down/_left/_right), pad_stick_l / stick_r, pad_start / select | 32x32 | |
| icon_reset | 32x32 | per-row "reset to default" |

## Subtitles and text size

- `subtitle_preview_box` (640x140): a tiny night scene with a subtitle band. Put 1-2 Labels on the band at the chosen size and background opacity.
- `text_size_small / medium / large` (32x32), `icon_subtitles` (32x32).

## Bottom buttons (4 states, 176x48, 9-slice 12,8,12,10)

- `btn_apply_*`: gold, tick.
- `btn_back_*`: muted, arrow.
- `btn_reset_*`: danger, reset arrow.

## Confirm video change

- `confirm_video_dialog` (480x240, 9-slice 14).
- `confirm_countdown_track` + `confirm_countdown_fill` (64x64): TextureProgressBar radial for the "keep these settings?" timer (15 s).

## Backdrop

`backdrop_dim_{1280,1920}`: the dark wash at 70% + a vignette. Use it behind settings when opened in game, and behind the pause menu.

## Mockups

`settings_mockup_audio.png` and `settings_mockup_controls.png` (1280x720, over the main-menu background).

## Not done / open

- There is no keyboard layout picture. The keycaps are blank, so the engine draws the key text.
- The gamepad glyphs are generic shapes. If you want brand-exact glyphs (Xbox letters, PlayStation symbols), use a licensed glyph pack (for example the CC0 Kenney input prompts).
