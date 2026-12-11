# Kyat Ywar story images: notes

Source: `docs/story/cutscene_storyboard_v0.1.md`, sections 4, 5 and 6 (49 images). Sections 7 and 8 (festival, epilogue) and any reveal content were not made.

## Files

- Each image has a 1920x1080 master (`<id>.png`) and a 1280x720 copy (`<id>_1280.png`). File names are the storyboard IDs in lower case.
- First release (22): `art/2d/story/`. Character stories (27): `art/2d/story/characters/<char>/`, where `<char>` is `htet`, `may_thu`, `zaw`, `su_lae`, `daw_khin_mya` or `kaung`.
- `story_preview.png` shows the 22 first-release images in order. `characters/characters_preview.png` shows the 27 character images, one row per character.
- `story_subtitles.csv` holds every subtitle line, copied as written. It is UTF-8 with every field quoted, columns `keys,my,en`, keys `story.<ID>.l1` and `story.<ID>.l2`. `{NAME}` and `{ROLE}` are left in for Godot.
- `src/` is a copy of the drawing sources used for the last render.

## Rules followed

- **No text** in any image. Screens, pages, ledgers, letters and labels use wavy, unreadable strokes or blurred colour blocks. Signboards are blank. There are no logos, real places or sacred symbols, and nothing gory.
- **Subtitle band.** The bottom fifth of every image is darkened and kept simple. Some figures' legs run into it, and it is darkened there too.
- **Photo styles** are finishes applied over the normal drawings:
  - modern: grain, vignette, warm or cool grade
  - old print: faded, sepia, tide-mark stains, scratches
  - phone video still: grain and a flat grade, with no on-screen UI
  - viewfinder: frame lines and a focus circle, with no numbers or letters
- **Characters** are drawn with the same sprite and portrait code as the game art, so their faces, hair, outfits and props match. Night scenes use the night variants: May Thu's cardigan, Zaw's work jacket, Su Lae's headlamp on her head, Kaung's hood up. The van is the lobby's old white minivan with the cracked windscreen.
- **Young Daw Khin Mya (KHIN_03)** is built from her own character code. She keeps the same face, round shape, thanaka, bun and gold comb, and her blouse and longyi colours. Her hair is black, she is smaller, and she has no shawl, bag, glasses or age lines.

## Undesigned people (kept unrecognisable)

| Person | Image | How |
|---|---|---|
| Thazin | HTET_01, HTET_05 | Never shown: only an unreadable glowing phone screen, or the photo she sent. |
| Grandfather (young man in the gathering photo) | HTET_05 | Tiny blurred faceless figure in a faded photo on a phone, marked only by screen glare. |
| Photographer | none | Not shown. |
| Villagers / festival-era figures | INTRO_10, INTRO_11, LOST_VIEW, TRAVELERS_WIN_A, GHOST_WINS_B, ZAW_04, KHIN_05, KAUNG_02, KAUNG_04 | Small, or seen from behind, in faceless profile, as dark silhouettes, or blurred faded figures. |
| Bus-stand passengers | INTRO_05 | Small, faceless, side or back views under the awning. |
| Daw Aye Kyi | MAY_01 | Only her hands, hospital sleeves and blanket. Her head is off the pillow edge, in shadow. |
| Ma Yin | MAY_02, MAY_04 | MAY_02: heavily out of focus in a doorway. MAY_04: from behind. |
| Ko Thura | ZAW_01, ZAW_04 | ZAW_01: small, from behind. ZAW_04: faceless seated profile, blurred, faded into the old print. |
| Mi Mi | KHIN_02, KHIN_03 | From behind only (ribbon in her hair). |
| Kaung's sister | KAUNG_01 | Only an out-of-focus pointing hand, a sleeve and the edge of her hair. |
| Supervisor | SU_01 | Heavily blurred figure in a lit doorway. |
| Figure that "wasn't there" | KAUNG_02 | Small, blurred, faceless, in a back doorway. |
| Ghost (TRAVELERS_WIN_A) | TRAVELERS_WIN_A | The ghost sprite, small inside the old print, washing out. |
| Ghost (INTRO_12) | INTRO_12 | The ghost sprite, as a faint reflection only. |

## Sequence 1: INTRO (`art/2d/story/`)

| File | ID | What it shows | Simplified / notes |
|---|---|---|---|
| intro_01.png | INTRO_01 | Night: Htet behind his desk. Laptop glowing (unreadable), green notebook, sleeve of old prints, album open with one empty corner set, desk lamp, blue city window. | The bust holds no camera in his hands; the camera is on his chest, as in the portrait. |
| intro_02.png | INTRO_02 | Hospital staff exit, rain, early morning. May Thu holds the cloth bundle; lit corridor door, empty bench. | Standing sprite. Her watch is small at this size. |
| intro_03.png | INTRO_03 | Phone selfie still on a long-distance bus. Kaung grins close to the lens, arm out. Su Lae by the window with her meter (spike) and tool bag on her lap. Fields blur past. | Su Lae's face uses the portrait's calm expression, not a frown. |
| intro_04.png | INTRO_04 | Before dawn, kitchen. Daw Khin Mya with glasses on, behind the table: note and pen, silent old radio, folded note against a teacup, dark hallway door, single bulb. | Shown as a bust behind the table, not visibly standing. |
| intro_05.png | INTRO_05 | Dusty bus stand at midday. Stranded passengers under a tin awning. Zaw by the white van facing Daw Khin Mya. Htet, May Thu, Su Lae and Kaung (holding his gimbal) watch. Landslide scar on the far hill. | Sprites cannot cross arms or shake heads, so the scene is staged by position. |
| intro_06.png | INTRO_06 | Phone video still from the back seat. Zaw drives (from behind). Daw Khin Mya looks out of the window. May Thu and Su Lae from behind in the middle row. Htet turns round with a raised, blurred hand. Cracked windscreen. | |
| intro_07.png | INTRO_07 | Viewfinder. Golden hillside with the old building half hidden in trees; the van's white roof edge blurred in a bottom corner. | The building shows its whole front, not only the roof and upper wall. |
| intro_08.png | INTRO_08 | Dusk, towards the dashboard. Amber radio, Zaw's hand reaching to switch it off, his eyes in the mirror, plain tassel charm, meter by the gear stick with a green spike, cracked windscreen, narrowing road and a dark turnoff. | |
| intro_09.png | INTRO_09 | Blue twilight. Van stopped with bonnet up and steam; Zaw with his torch. The other five walk away along the road (Su Lae's headlamp, Kaung's yellow hood). Lantern lights ahead through trees. | |
| intro_10.png | INTRO_10 | Night at the village entrance. Blank leaning signboard, stilt houses, streamers and paper lanterns, three small dark villager silhouettes in doorways (one waving). The six travelers from behind. | Villagers are silhouettes; there are no "soft faces". |
| intro_11.png | INTRO_11 | Bright morning in the square. Villagers sweep, carry water, hang streamers; every one is turned away. Open tea shop. May Thu at a table with tea. Htet from behind, looking towards the old building's arched doorways. | May Thu cannot glance at her watch: standing sprite only. |
| intro_12.png | INTRO_12 | Flash photo at night. The six in a row before the van's dark window. The reflections show five travelers and, between two of them, the ghost figure with a dark-blot face and a drop running upward. | Expressions are the sprites' own, not squinting or laughing. |

## Sequence 2: MATCH FRAMING (`art/2d/story/`), no fixed traveler as the subject

| File | ID | What it shows | Portrait area / notes |
|---|---|---|---|
| match_start.png | MATCH_START | Dusk turning to night over the square: last orange line on the hills, lanterns lit in some places (two still dark), loudspeaker pole silhouette, mist. No people. | |
| match_morning_a.png | MATCH_MORNING_A | Grey dawn square. Burned-out smoking lanterns, crossing muddy footprints (some to the river side and back), tea table set with steaming cups, lifting mist. No people. | |
| match_morning_b.png | MATCH_MORNING_B | Close-up of the tea table. Used cups, one full cold cup in front of an empty red stool, and a water drop whose trail runs below it (moving upward). Blurred misty square behind. | |
| match_banish.png | MATCH_BANISH | Late afternoon at the village entrance. Blank signboard on a tall post (left-centre), road running into a wall of white fog (right), long shadows. | **Portrait area:** the print hangs on the post above the signboard, pinned at (330,116) in 1280 space. Clear space is centred at (330,215), about 176x216 px (30% of the height), i.e. x 242–418, y 107–323. In the 1920 master multiply by 1.5. The background there is plain warm sky. |
| match_caught.png | MATCH_CAUGHT | Night river path. Lantern on its side still burning, its beam along the path into the fog, rising drops in the beam, reeds, river on the right. | **Portrait area:** the empty puddle in the lower centre, centred at (640,500), about 376x164 px (outline x 452–828, y 412–588). The portrait should sit at about 180 px tall (25%) with the ripple shader. The puddle's bottom edge reaches just into the subtitle band. |
| lost_view.png | LOST_VIEW | The square as a faded, water-stained old print with festival streamers and still, blurred festival-era figures. Three small warm lantern lights stay in colour and leave soft trails. | |
| travelers_win_a.png | TRAVELERS_WIN_A | Old water-damaged gathering print on a sunlit table with dust and beams. Among the blurred villagers, the tall dark-faced figure is washing out to pale paper. | Optional composite space for the exposed player's portrait: the open table on the right, x 1000–1240, y 120–420. |
| travelers_win_b.png | TRAVELERS_WIN_B | Sunrise on the road out. Four tiny backlit silhouettes walk away into parting fog; dew and long shadows. | The silhouettes are generic and cannot be identified. |
| ghost_wins_a.png | GHOST_WINS_A | Night lane to the square. The last lantern is lit on the left; to the right of a wavy boundary the image is already a faded sepia print with stains and scratches, all lanterns dark. Mist. No people. | |
| ghost_wins_b.png | GHOST_WINS_B | Candlelit album. On the left page, the faded gathering photo (villagers outside the old building, faces blurred). On the right page, five new small prints in fresh corners, starting to fade. A drop of water on the page. | Optional composite slots for faded player prints: the five right-page prints, 120x140 px each at (690,150), (850,150), (690,330), (850,330) and (1000,240). |

## Sequence 3: CHARACTER STORIES (`art/2d/story/characters/<char>/`)

Spoiler check: each image shows only what its own storyboard shot describes, at the section 9 level listed. Nothing extra was added: no flood, no names, no festival-night events, and no reveal of who the grandfather is.

| File | ID | What it shows | Spoiler (sec. 9) | Simplified / notes |
|---|---|---|---|---|
| htet/htet_01.png | HTET_01 | Night desk close-up. Album open with an empty slot (bare corners) and a blank paper label, camera on the album, Htet's hand beside it, phone face-up glowing (unreadable). | 1; only the gap | The slot number is not drawn (no text). |
| htet/htet_02.png | HTET_02 | Lantern-lit borrowed room. Htet in profile looks at his phone photo of a record page: unreadable lines with one blank corner. Notebook open on the floor, ledger stack. | 1 | Shown seated behind the notebook, from the side. |
| htet/htet_03.png | HTET_03 | Top-down on the open notebook. Two prints of the old building: by day with arched doorways, by night with squared doorways. Htet's fingers hold the edges. | 1 | Shown as film prints, as the storyboard says (the "develops film" detail is OPEN there). |
| htet/htet_04.png | HTET_04 | Viewfinder, night square, low mist. Su Lae from behind beside the well, headlamp on her head but off, meter screen dead. Her shadow falls towards the lantern (the wrong way); the well's shadow falls the right way. | 1 | "No breath" cannot be drawn. |
| htet/htet_05.png | HTET_05 | Lantern room. Htet holds his phone showing the faded gathering photo, with one tiny young man caught in the glare. Daw Khin Mya beside him in profile, hand at her mouth. | 3; gate FEST_02 + FEST_03 | Her glasses hang on their cord (off her face). |
| may_thu/may_01.png | MAY_01 | Night ward, bedside lamp, rain on the window. Daw Aye Kyi's hands (from the bed) press the bundle into May Thu's hands; her watch is visible. | 2 | Daw Aye Kyi: hands only. |
| may_thu/may_02.png | MAY_02 | Late-afternoon veranda. May Thu with the bundle open on her knees: a tortoiseshell comb and a folded letter (unreadable lines). Ma Yin, blurred, in the doorway with a basket of flowers. | 2 | May Thu faces us rather than looking up at Ma Yin. Ma Yin's age is not readable (blurred). |
| may_thu/may_03.png | MAY_03 | Night tea shop, one lantern. Zaw (work jacket) with his big hands clasped tight. May Thu (cardigan) beside him, turned to him, her hand resting by his. | 2 | Busts cannot show hunching or a breaking face; Zaw's expression is his portrait one. |
| may_thu/may_04.png | MAY_04 | Dusk by the river path, where the river should be. Ma Yin from behind with the comb, May Thu a step behind. The edges fade into sepia old print with stains. | 3; gate FEST_02 | |
| zaw/zaw_01.png | ZAW_01 | Grainy, slightly faded night photo through the cracked windscreen. Headlights on the turnoff; Ko Thura from behind walking into the trees with a torch beam on a pale blurred figure far off; Zaw's hands grip the wheel. | 2 | |
| zaw/zaw_02.png | ZAW_02 | Midday forest fork. Zaw with his torch and towel and a few sweat drops. Both paths curve away to the same village roofs; the white van far off with its bonnet up. | 2 | |
| zaw/zaw_03.png | ZAW_03 | Night forest edge. Zaw from behind, his torch beam cutting into fog. Two hands hold him back: one in a navy sleeve with an orange band, one in a cream cardigan sleeve with a watch. A faint torch-shaped glint at the end of the beam. | 2 | He stands rather than strains forward. His own torch beam is drawn as a light shape. |
| zaw/zaw_04.png | ZAW_04 | Faded festival lane (old print), still figures. Ko Thura sits on a step with a torch like Zaw's, faceless profile, blurred. Zaw in full colour, down before him (legs hidden by the lane edge), gripping his shoulder. | 3 | The kneel is implied by cropping. Thura's age and "confused" look cannot be read: he must stay unrecognisable. |
| su_lae/su_01.png | SU_01 | Night field office. Su Lae in profile at her laptop and rugged phone, both showing the same graph with sharp repeating spikes (no numbers). Blurred supervisor waving it off from a lit doorway. | 1 | |
| su_lae/su_02.png | SU_02 | Day: loudspeakers on the pole against a bright sky, wire to the small office. Su Lae at the base with her meter glowing; Kaung behind her with his gimbal. | 1–2 | Only a slightly low angle. Her meter is held at hand height, not raised. |
| su_lae/su_03.png | SU_03 | Night square, mist, the pole looming. Kaung's phone lies on its gimbal on the ground, still recording (red dot). Su Lae stands over it in her own headlamp beam, her own phone glowing in her hand. | 2 | She cannot be shown calling with her mouth open. |
| su_lae/su_04.png | SU_04 | Night, Su Lae from behind looking up; her meter is dead. At the top of the pole, a small copy of her (bob, navy jacket, orange bands, headlamp) works on the speakers in headlamp light. | 1 | |
| daw_khin_mya/khin_01.png | KHIN_01 | Afternoon in the van. Daw Khin Mya in profile by the window: hills and a wide river bend outside, a small unmarked envelope held tightly in both hands. | 2 | Her eyes are not drawn wet. |
| daw_khin_mya/khin_02.png | KHIN_02 | Sunny morning lane. Mi Mi (from behind, ribbon) runs up with her arms open; Daw Khin Mya stands still facing her. | 2 | She cannot raise a hand to her shawl. Her glasses hang on their cord, as on her sprite. |
| daw_khin_mya/khin_03.png | KHIN_03 | Faded old print, riverbank fifty years ago, boats behind. Young Khin Mya ties a ribbon in Mi Mi's hair; Mi Mi from behind. | 2 | Only Khin Mya ties a ribbon here; the swap is implied. |
| daw_khin_mya/khin_04.png | KHIN_04 | Night record office, lantern and ledger shelves. Daw Khin Mya (glasses on) traces a ledger line with her finger. Htet in profile compares it with his notebook and phone. May Thu, Su Lae, Zaw and Kaung stand dimmed behind. | 2 | Htet's nod cannot be drawn. |
| daw_khin_mya/khin_05.png | KHIN_05 | Faded jetty at early morning, a boat with blurred passengers. Daw Khin Mya, drained of colour, stands turned away from the boat. A hand in full colour (cream cardigan, black watch) reaches in from the right towards hers. | 3; gate FEST_02 | |
| kaung/kaung_01.png | KAUNG_01 | Selfie video still in his bedroom. Kaung grins close to the lens. Blurred colour-block posters, a desk-lamp ring. His sister is just an out-of-focus pointing hand and the edge of her hair. | 1 | |
| kaung/kaung_02.png | KAUNG_02 | Phone still filmed while walking (tilted) in the tea shop. Every villager is turned away, one with a raised hand. In the back doorway, a blurred faded figure facing the lens. | 1 | |
| kaung/kaung_03.png | KAUNG_03 | Phone still from a rooftop, late afternoon. Houses laid out in a long curve with wooden steps down to a broad dry grassy hollow. Kaung's sneaker (red heel tab) and the tin roof edge in the corner. | 1 | |
| kaung/kaung_04.png | KAUNG_04 | Night replay: faded sepia festival lane with still figures. Kaung in full colour, hood up, in the middle. A headlamp beam and two lanterns (in colour) pass by in the distance. | 2 | Sprite pose only: he cannot cup his hands to shout. |
| kaung/kaung_05.png | KAUNG_05 | Night phone footage of the square: Htet, May Thu, Daw Khin Mya, Zaw (torch) and Su Lae (headlamp) in their lights, the well and the pole. The foreground is only ground and one faint wet footprint. | 2 | |

## Known limits

- The figures come from the game's standing sprites (4 directions, standing or walking) and front or side busts. Sitting, kneeling, gripping and pointing are shown with busts behind tables, cropping, and drawn hands and forearms. Those hands are flatter than the faces.
- Facial expressions are the sprites' and portraits' own (calm or smiling). Frowns, tears, open mouths and shouting are not drawn.
- The old building used in the present-day scenes has its damaged roof, as in the game art. In the fifty-year-old photographs, the hole in the roof is patched over.

## Regenerate

From `art/2d/test_htet/src`, run:

```
node pieces.mjs <out> kyat-common.js chars/htet.js chars/may_thu.js chars/zaw.js chars/su_lae.js chars/daw_khin_mya.js chars/kaung.js chars/ghost.js portraits.js ui-lib.js ui-vote.js tiles.js ui-hud.js ui-scenes.js ui-extra.js ui-menu.js story-lib.js story-intro.js story-match.js story-chars.js story.js
```

- Set `ONLY="^(intro_01|khin_03)$"` (a regex) to render only some images.
- The contact sheets are the pieces `story_preview` and `characters_preview`.
- Scene code is in `story-intro.js`, `story-match.js` and `story-chars.js`. Shared helpers and photo finishes are in `story-lib.js`.
