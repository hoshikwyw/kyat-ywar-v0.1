# Credits UI (test pass v0.1)

Made with the local sprite kit only (no AI, no online services). The sprites contain no text: names and roles are Labels.

- Full-screen art comes as `_1920` (master) + `_1280`. Small pieces are 1x + `@2x`.
- Sources: `src/` (`ui-credits.js`).

## Files

| file | size | notes |
|---|---|---|
| credits_album_bg_tile_{1280,1920} | full screen | dark album paper with water-stain rings. **Seamless vertically**: tile it and scroll it upwards with the credits. Left and right edges are darkened |
| text_column_backing | 560x720 | translucent dark column with gold rules. Tile/stretch vertically; centre it behind the text |
| memory_photo_1..10 | 320x240 | photo prints (no baked rotation; rotate each by -6 to 6 degrees in the engine). See the list below |
| credits_divider | 480x24 | gold rule with a diamond, between sections |
| credits_header_plate | 480x72 | dark ribbon for section titles. Stretch horizontally with margins (36,0,36,0) |
| credits_group_photo_{1280,1920} | full screen | the six travelers together at dawn by the river (the closing image) |
| credits_group_photo_faded_{..} | full screen | the same photo, faded to sepia with water stains: crossfade to it at the very end, or use it for a "Don't Forget This Village" ending |
| credits_group_photo_framed_{..} | full screen | the photo as a slightly tilted print on an album page |
| btn_skip_{normal,hover,pressed,disabled} | 200x48 | 9-slice (12,8,12,10), skip icon |
| skip_hold_ring_track / fill | 56x56 | hold-to-skip ring (TextureProgressBar radial) |
| thanks_plate | 640x160 | "thank you for playing" plate with paper lanterns at the ends. Text is a Label |
| role_icon_camera, note, speech, pencil, gear, magnifier | 48x48 | section icons: photography/art, writing, voice/dialogue, design, programming, testing |
| credits_mockup | 1280x720 | reference |

### Memory photos

1. the van on the road at dusk
2. the tea shop at night
3. the well at night
4. the old festival photo
5. the river at dusk
6. May Thu, Daw Khin Mya and Su Lae together
7. Htet and Kaung under the banyan
8. Zaw by the van
9. the boat at dawn
10. paper lanterns

## Not done / open

- The group photo uses the in-game sprites scaled up (2.05x of 1x, rendered natively at that size, so it is crisp). It is a lineup pose, not a staged painting: the characters stand in a row facing the camera.
- There is no special pose art (arms around each other, waving), because there are no such animations yet.
