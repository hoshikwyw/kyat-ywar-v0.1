# Loading screen UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). The sprites contain no text, so tips are Labels.

- Full-screen backgrounds come as `_1920` (master) and `_1280`.
- Small pieces are 1x (1280 base) + `@2x`.
- Sources: `src/` (`ui-menu.js` holds the loading section).

## Files

| file | size (1x) | frames / 9-slice | notes |
|---|---|---|---|
| loading_bg_van_road_{1920,1280} | full screen | — | old photo print, slightly rotated, on a dark album page: the van on the road at dusk with toddy palms |
| loading_bg_tea_shop_night_{..} | full screen | — | photo: the tea shop at night, lit by one lantern |
| loading_bg_well_night_{..} | full screen | — | photo: the well in a pool of light |
| loading_bg_old_festival_photo_{..} | full screen | — | sepia, faded festival photo of the village (lanterns, bunting) |
| loading_bg_river_dusk_{..} | full screen | — | photo of the river at dusk (the same scene as the menu) |
| loading_reel | 64x64 per frame, **8 frames** (512x64) | — | film reel turning, loop at 10-12 fps (seamless: the 5-spoke reel turns 1/5 per loop). Bottom-right corner |
| loading_bar_track | 480x32 | (12,0,12,0) | film-strip track with sprocket holes |
| loading_bar_fill | 480x32 | (12,0,12,0) | exposed film; TextureProgressBar (horizontal) over the track |
| tips_panel | 720x72 | (14,14,14,14) | dark panel for a 1-2 line tip |
| loading_mockup | 1280x720 | — | reference only |

Pick a background at random per load. The photo already has its white border, so draw nothing over the edges.

Layout in the mockup: bar centred at y=572, tips panel at (280,620), reel at (1192,640).

## Not done / open

- There is no "developing photo" variant (the reel was chosen). The photo backgrounds could be faded in from white with a shader for a developing effect.
- The night photos are deliberately dark and low-contrast (old print). Brighten them in the engine if they read too murky on TVs.
