# Main menu UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). Apart from the **title logo**, the sprites contain no text.

- Full-screen art comes as `_1920` (1920x1080 master) and `_1280` (1280x720). Both are rendered natively from the same vector code; neither is an upscale.
- Small pieces are `name.png` (1x for a 1280x720 base) plus `name@2x.png`.
- Strips are horizontal: frame i is at x = i * frame_w.
- Sources: `src/` (`ui-menu.js` plus the shared `ui-lib.js`, `ui-scenes.js`, `tiles.js`).

## Background (parallax), back to front

| file | parallax factor (suggested) | notes |
|---|---|---|
| menu_layer_sky_{1920,1280} | 0.0 | dusk-to-night sky, moon, faint stars. Opaque |
| menu_layer_far_trees_{..} | 0.1 | distant tree line + toddy palms, transparent above |
| menu_layer_village_{..} | 0.25 | stilt houses, banyan, old building, bunting and paper lanterns, built from the tileset props |
| menu_layer_river_{..} | 0.35 | river with soft reflections |
| menu_layer_reeds_{..} | 0.6 | dark foreground reeds |
| menu_layer_fog_{..} | 0.45 + slow drift | fog band, transparent |
| menu_bg_preview_{..} | — | all layers flattened (use it for a static menu or a low-spec fallback) |

Animated extras:

- `menu_lantern_flame`: 32x48 per frame, **6 frames** (192x48), loop at 8-10 fps. In the 1280 mock it sits on the lantern by the banyan at (1028,378). Scale it by 1.5 for 1920.
- `menu_water_shimmer_{1280,1920}`: **4 frames** of 1280x260 / 1920x390 (strip 5120x260 / 7680x390), loop at 4-6 fps, additive or normal. Place it at y = 0.64 * screen height (river surface).
- `menu_fog_strip_tile`: 512x128, **tiles horizontally**. Scroll it slowly (5-15 px/s) at 30-60% alpha, and use two copies at different speeds.

## Logo and icon

- `logo_kyat_ywar.png` 960x360 (+@2x): ကျတ်ရွာ in gold with a dark outline, with "K Y A T   Y W A R" underneath.
- **PLACEHOLDER FONT.** The Burmese is set in Microsoft "Myanmar Text" because no OFL Myanmar font (Padauk, Noto Sans Myanmar) is installed on this machine. Myanmar Text is not licensed for redistribution in a game logo. **Before release, replace the logo** with an OFL font or hand lettering, then re-run the build (`UI.drawLogo` in `src/ui-menu.js` is the single place to change it).
- The Latin line uses Georgia, which is also a placeholder for the same reason.
- `icon_256/64/32/16.png`: app icon (dark paper square with a gold ကျ mark). The 32 and 16 sizes are simplified. It has the same placeholder font caveat.

## Buttons and controls

| file | size | 9-slice (L,T,R,B) | notes |
|---|---|---|---|
| menu_btn_{normal,hover,pressed,disabled} | 320x56 | (14,8,14,10) | cream paper button. Icon at (24,12); the label starts at x=72 |
| menu_hover_marker | 32x40 | — | small lantern that sits left of the hovered button, vertically centred |
| panel_settings | 640x480 | (14,14,14,14) | album paper panel |
| panel_host_join | 480x320 | (14,14,14,14) | |
| panel_confirm | 400x220 | (14,14,14,14) | dark panel |
| text_field / text_field_focus | 320x44 | (8,8,8,8) | room-code / name entry; focus has a gold rim |
| slider_track / slider_fill | 240x16 | (6,0,6,0) | HSlider: track = grabber_area bg, fill = grabber_area_highlight |
| slider_knob_{normal,hover,pressed} | 24x24 | — | HSlider grabber icons |
| checkbox_off / on | 28x28 | — | CheckBox unchecked/checked icons |
| dropdown_box | 240x40 | (10,8,30,10) | OptionButton normal style |
| dropdown_arrow | 20x20 | — | OptionButton arrow icon |

Fuller settings widgets (tabs, switches, dropdown lists, keycaps) are in `ui/settings`.

## Icons (32x32)

icon_play, icon_host (lantern), icon_join, icon_characters, icon_album, icon_settings, icon_audio, icon_video, icon_controls, icon_language, icon_back, icon_quit.

## Mockup

`main_menu_mockup.png` (1280x720): the logo at 0.4 scale top-left, 5 buttons in a dark left column, and the hover marker on button 2.

## Not done / open

- The logo font is a placeholder (see above).
- There is no animated title intro. Use a tween on the logo (fade + slight scale).
