# ကျတ်ရွာ (Kyat Ywar): story image storyboard v0.1

**Date:** 2026-12-11
**Status:** PROPOSAL for owner review. Text only: no images exist yet.
**Decided 2026-12-11 (the owner accepted the recommendations):** the first release ships the **minimum set of 28 images**: the 6 vote screen portraits, the 12 intro images and the 10 match framing images. The character stories, The Last Festival Night and the epilogue come in later updates, made in the production order suggested in this file. The story itself (open questions, inconsistencies) is NOT decided by this; those still need the owner.
**Scope:** the still-image "cutscenes" of the 2D first release (`docs/2d/2D_FIRST_RELEASE_PLAN_v0.1.md` §7: "still images with text, in the photograph style, between matches and in a short intro. No cutscene animation for the first release").

**Sources (read these before changing anything here):**
- `docs/characters/00_ENSEMBLE_OVERVIEW.md`: cast, central mystery (§4, CONFIRMED), relationship web (§5), shared van arrival (CONFIRMED), "ghost takes a face" (§6, CONFIRMED), story delivery plan (§7, proposal).
- `docs/characters/01_htet_aung_dossier_v0.1.md` (CONFIRMED to Q235) and `01_htet_aung_story_draft.md` (proposal, with confirmed grandfather Option A, the morning boat, the festival photographer and the camera's origin).
- `docs/characters/02`–`06` (cast place CONFIRMED; stories are PROPOSALS).
- `docs/GAMEPLAY_RULES.md` (match rules, CONFIRMED core).
- `art/2d/sprite_spec_v0.1.md` §7 (character looks and the vote screen portrait prompt style) and `art/character_designs_v0.2.html` (colours and outfits).

**How confirmed vs proposed story is handled here**
- Images that show CONFIRMED canon (the van, the festival night, the flood, the morning boat, the photographer, the canon ending) follow the docs exactly.
- Images in the character stories follow each character's **proposal** draft. They are marked **[ON PROPOSAL]** and must be re-checked if the owner changes that character's story.
- Anything the docs leave open is shown as a placeholder (for example `[VILLAGE NAME]`) or kept out of frame (for example the last frame of Htet's roll), and listed in §11 "Open questions".

---

## 1. Presentation rules

1. **Every story image looks like a photograph.** This is the game's visual theme: the village's dead are remembered the way old photographs fade.
   - **Modern colour photo:** the present day (the journey, the village by day, the travelers).
   - **Faded, water-damaged old print:** the festival fifty years ago, memories, the replay seen by "the lost".
   - **Phone video still:** Kaung's footage (and other phone captures).
   - **Camera viewfinder:** Htet looking through his grandfather's 35 mm camera.
2. **Size:** shown full screen at **1920×1080 (16:9)**, or as a **print on an album page** (the in-game Album, §2.3). Album prints are the same 16:9 image, scaled down, with a white or cream border drawn by Godot.
3. **Subtitles:** one or two short lines in **Burmese and English** under each image, **drawn by Godot**. There is **no text inside the images**: no captions, letters, numbers, signs, logos or watermarks. Keep the **bottom fifth** of every image calm and fairly dark so the subtitles read clearly.
4. **Same painted style and looks as the sprites and vote screen portraits** (`art/2d/sprite_spec_v0.1.md` §7): soft painterly realism, gentle film grain, believable contemporary Myanmar people, slightly simplified, expressive faces. Outfits and colours exactly as in `art/character_designs_v0.2.html`.
5. **Respectful and non-graphic.** No blood, injuries, bodies or drowning shown. The flood is shown through water, rain, mud, empty places and objects, never through suffering people.
6. **No real places, real people, brands or sacred symbols.** No pagodas, monks, Buddha images, shrines, nat images or religious objects as props. No real company colours or logos. No readable signs, maps, screens or documents: handwriting and screens are shown as unreadable texture only.
7. **No animation.** A sequence is a series of stills with a slow cross-fade (about 0.6 s) and, at most, a very slow pan or zoom (Ken Burns) done by Godot. Each image holds for about 4–7 s or until the player presses a key. Every sequence is skippable.
8. **The ghost's face is never shown.** Where a ghost or one of the dead appears up close, the face is a dark blot, like an underexposed print (as in the ghost form design).

### 1.1 Music and ambience cues

Planned tracks: `main_menu`, `lobby`, `intro_story`, night stems, `day_discussion`, `vote_countdown`, `lost_spectator`, `ending_travelers_win`, `ending_ghost_wins`, `credits`.
The night stems are written here as `night` with a layer: `night:calm`, `night:tension`, `night:hunt`. These layer names are placeholders until the audio plan names the stems.
Ambience notes (rain, river, radio, shutter) are suggestions for one-shot sound effects under the music.

---

## 2. How the story is delivered

### 2.1 Sequences

| # | Sequence | Images | When |
|---|---|---|---|
| 1 | Intro | 12 | First launch; replay from the Album |
| 2 | Match framing | 10 | Every match, at fixed moments |
| 3 | Character stories | 27 | Unlocked by playing each character |
| 4 | The Last Festival Night | 9 | Unlocked by collecting lore fragments at night |
| 5 | Epilogue | 6 | After the whole mystery is unlocked |

### 2.2 Unlock rules [PROPOSAL]

The ensemble overview §7 lists "lore fragments at night: photographs, record pages, letters, radio announcements … collected across matches". This storyboard uses those as the key.

| What | Unlock |
|---|---|
| Intro | Plays once on first launch. Always replayable from the Album. |
| Character chapter 1–5 | Matches **finished** (any result, any role) wearing that character's face: chapter 1 after 1 match, 2 after 3, 3 after 5, 4 after 8, 5 after 12. Matches as a ghost count, because the ghost wears that face. |
| Festival fragments | Total **lore fragments** collected across all matches: FEST_01 at 3, FEST_02 at 6, FEST_03 at 10, FEST_04 at 15, FEST_05 at 20, FEST_06 at 26, FEST_07 at 32, FEST_08 at 38, FEST_09 at 45. Numbers to tune in playtests. |
| Spoiler gates | A few character chapters also need a festival fragment first (listed per image and in §8). Fragments never need a character chapter, so nobody is blocked by not liking a character. |
| Epilogue | All 9 festival fragments **and** at least chapter 4 of every character. |

### 2.3 The Album [PROPOSAL]

All unlocked story images live in an in-game **photo album**. Locked images appear as **empty numbered slots**, like the gaps in Htet's grandfather's album: missing pages are missing people. Unlocking an image "develops" it into its slot (a photo-fade shader in reverse). This needs no extra art beyond an album page background and the images themselves.

### 2.4 Subtitle keys

Each subtitle line has a translation key `story.<ID>.l1` / `story.<ID>.l2` (for example `story.INTRO_03.l1`). Placeholders in curly brackets (`{NAME}`, `{ROLE}`) are filled by Godot at runtime.
**All Burmese lines need native review** for naturalness, register (narration vs speech) and spelling.

---

## 3. Prompt kit (read once; every prompt below already includes what it needs)

Every image prompt in this file is **complete and self-contained**: paste it as-is into a free AI image generator. If the generator has an aspect-ratio setting, choose **16:9**; if it takes parameters, `--ar 16:9` can be added. Generate at the largest 16:9 size offered and upscale to 1920×1080.

**For consistent faces:** make the six vote screen portraits first (`art/2d/sprite_spec_v0.1.md` §7). If the generator supports a character or image reference, attach the matching portrait when generating any image with that character.

### 3.1 Style openings used in the prompts

| Style | Opening sentence used |
|---|---|
| Modern photo | "Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, believable contemporary Myanmar people with simple expressive faces, natural camera perspective, 16:9 widescreen." |
| Faded old print | "Hand-painted digital illustration made to look like a faded, water-damaged photographic print from about fifty years ago: washed-out sepia and cream tones, low contrast, soft focus, brown water stains and tide marks, faint vertical scratches, slightly stained edges, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen." |
| Phone video still | "Hand-painted digital illustration made to look like a single frame from a smartphone video: wide phone-lens perspective, slight motion blur, digital noise in the shadows, glare on lights, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen, no on-screen interface or icons." |
| Viewfinder | "Hand-painted digital illustration made to look like the view through the viewfinder of an old 35mm film camera: soft dark vignette at the edges, a faint round focusing circle in the centre, slightly dim and grainy, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen, no numbers or markings." |

Every prompt ends with: "Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark." and an **Avoid:** line.

### 3.2 Character looks (copied from the sprite spec and design sheet; used word-for-word in the prompts)

| Character | Look text used in prompts |
|---|---|
| Htet Aung | a 28-year-old Myanmar man, slim, oval face, attentive dark eyes, warm medium-brown skin, short black hair with the fringe falling forward, open olive-green cotton field jacket with sleeves pushed up, off-white T-shirt, charcoal-grey trousers, worn brown leather shoes, a vintage 35mm film camera with worn leather covering on a repaired brown leather strap on his chest |
| May Thu Kyaw | a 34-year-old Myanmar woman, compact build, round calm face, warm brown skin, black hair in a low bun with a teal hair tie, fitted teal blouse, long narrow navy-blue htamein longyi with subtle horizontal bands, flat brown sandals, a black digital watch on her right wrist, a small khaki canvas first-aid pouch on a cross-body strap at her right hip (night: a cream cardigan) |
| Zaw Min Htike | a 46-year-old Myanmar man, broad and thick-set with a slight belly, square face, heavy brows, light stubble, sun-darkened deep brown skin, short untidy black hair grey at the temples, faded red-brown checked shirt over a white vest with sleeves rolled up, khaki longyi tied high with a knot at the front, dark rubber slippers, a cream towel over his right shoulder, a heavy black rubber torch with a yellow band in his left hand (night: a worn olive-brown work jacket) |
| Su Lae Yee | a 26-year-old Myanmar woman, athletic and upright, heart-shaped face, sharp eyes, medium-brown skin, black chin-length bob with a straight fringe, navy work jacket with orange hi-vis bands across the chest and sleeves and no logo, dark grey cargo trousers, brown safety boots, a brown canvas tool bag on her left hip, a handheld signal meter with a small glowing green screen in her right hand, a headlamp around her neck (night: the headlamp on her head) |
| Daw Khin Mya | a 64-year-old Myanmar woman, small and slight but very upright, soft round face with laugh lines, light brown skin with pale yellow thanaka on both cheeks, grey hair in a neat bun on top with a gold-coloured comb, cream long-sleeved eingyi blouse, long maroon htamein longyi with a simple gold wavy line near the hem, dark velvet slippers, a dusty-rose shawl over both shoulders, reading glasses on a cord, a woven green striped shoulder bag at her right hip |
| Kaung Khant | a 19-year-old Myanmar man, tall, lanky and long-limbed, youthful face with big expressive eyes, medium-brown skin, black hair with a messy spiky fringe, oversized bright yellow hoodie with white drawstrings (hood down; hood up when scared), slim black joggers, white running shoes with red heel tabs, a smartphone on a black handheld gimbal in his left hand, a small black action camera with a tiny red light clipped to his black crossbody bag strap |
| Ghost / the dead up close | a very tall, thin figure in faded festival clothes from fifty years ago (pale cream blouse, thin sash, long longyi dissolving towards the ground), head tilted forward, the face a featureless dark blot like an underexposed print, thin wet strands of dark hair, small drops of water rising upward off the shoulders |

**Note:** May Thu's pouch side differs between the docs (see §12). The prompts follow the sprite spec (right hip).

### 3.3 Shared settings

| Setting | Description used in prompts |
|---|---|
| The village | a small remote rural Myanmar village in a hilly river valley: wooden houses on low stilts with weathered thatch and timber roofs, bamboo fences, packed-earth lanes, a central square with a well, a tea shop with low tables and stools, tall trees and forest at the edges |
| The old building | an old two-storey timber-and-brick building with a tall, distinctive doorway (shape is an [OPEN] design detail; prompts say "tall arched doorway" for the day state and "squared doorway" for the night state) |
| The loudspeaker | old horn loudspeakers on a tall wooden pole in the square, with a wire running to a small wooden village office |
| Villagers | simple, timeless, slightly old-fashioned village clothes: plain blouses and collarless shirts, checked and striped longyi, some faces with thanaka (era of clothing is an [OPEN] question) |
| The van | an old white minivan with a cracked windscreen and a small plain hanging charm (generic tassel, not religious) |

---

## 4. Sequence 1: INTRO (12 images)

**Shown:** first launch, before the main menu. Replayable from the Album. Skippable.
**Music:** `intro_story` throughout (one continuous track), with the ambience notes per image.
**Spoilers:** none. Every reason for travelling is shown only at the level of each character's **public profile**. The ghost rule is taught in INTRO_12.

---

### INTRO_01: The photographer

- **Sequence:** Intro, 1/12. **Shown:** first launch. **Style:** modern photo.
- **Shot:** Night, Htet's small rented apartment in Yangon. Medium shot from slightly above. Htet sits at a cluttered desk packing for a trip: his grandfather's film camera in his hands, a few printed old photographs in a plastic sleeve, a worn dark-green notebook, a laptop glowing (screen unreadable). Beside him, an old family photo album lies open; one photo corner holds nothing. Warm desk-lamp light, blue city light through the window. Mood: quiet, curious, a little lonely.
- **Subtitles:**
  - MY: ထက်အောင် — ဓာတ်ပုံဆရာ။ / လူသိနည်းတဲ့ ရွာတစ်ရွာကို မှတ်တမ်းတင်ဖို့ အလုပ်တစ်ခု ရလာတယ်။
  - EN: Htet Aung, photographer. / An assignment: a village few outsiders have ever seen.
- **Audio:** `intro_story` starts. Ambience: distant city traffic, a film advance lever clicking.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, believable contemporary Myanmar people with simple expressive faces, natural camera perspective, 16:9 widescreen. Night in a small modest rented apartment in a big Myanmar city, medium shot from slightly above. A 28-year-old Myanmar man, slim, oval face, attentive dark eyes, warm medium-brown skin, short black hair with the fringe falling forward, open olive-green cotton field jacket with sleeves pushed up, off-white T-shirt, charcoal-grey trousers, sits at a cluttered wooden desk holding a vintage 35mm film camera with worn leather covering and a repaired brown leather strap, checking it carefully. On the desk: a few old black-and-white family photographs in a clear plastic sleeve, a worn dark-green notebook with rounded corners, a laptop with a soft glowing screen showing only blurred shapes, an old family photo album lying open with one empty photo corner. Warm desk-lamp light, cool blue city light through the window. Quiet, curious mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable screen, brand logos, photorealism, 3D render look, anime, chibi, big head, extra fingers, distorted hands.
```

---

### INTRO_02: The nurse

- **Sequence:** Intro, 2/12. **Shown:** first launch. **Style:** modern photo.
- **Shot:** Early morning at a hospital staff exit. May Thu, off duty, stands under a concrete awning in soft rain-washed light, holding a small cloth bundle tied with string in both hands, looking at it. Her watch is visible. Behind her, a blurred corridor light and an empty bench. Mood: tired, gentle, decided. (Spoiler-free: we see the bundle, not who gave it or why.)
- **Subtitles:**
  - MY: မေသူကျော် — သူနာပြု။ / လူနာတစ်ယောက်ကို ကတိပေးခဲ့မိတယ်။
  - EN: May Thu Kyaw, nurse. / She made a promise to a patient.
- **Audio:** `intro_story`. Ambience: light rain, a distant ward bell.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, believable contemporary Myanmar people with simple expressive faces, natural camera perspective, 16:9 widescreen. Early morning after rain, outside the plain staff exit of a city hospital, a concrete awning, a wet pavement, an empty bench, blurred corridor light behind. A 34-year-old Myanmar woman, compact build, round calm face, warm brown skin, black hair in a low bun with a teal hair tie, fitted teal blouse, a cream cardigan, long narrow navy-blue htamein longyi with subtle horizontal bands, flat brown sandals, a black digital watch on her right wrist, a small khaki canvas first-aid pouch on a cross-body strap at her right hip, stands holding a small faded cloth bundle tied with string in both hands, looking down at it thoughtfully. Soft grey-blue morning light, a tired but gentle and determined mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: hospital signs, red cross symbols, medical gore, photorealism, 3D render look, anime, chibi, big head, extra fingers, distorted hands.
```

---

### INTRO_03: The technician and her cousin

- **Sequence:** Intro, 3/12. **Shown:** first launch. **Style:** phone video still (Kaung's selfie video).
- **Shot:** Inside a long-distance bus by day. Kaung holds his gimbal phone at arm's length for a selfie video, grinning at the lens; beside him by the window, Su Lae frowns at her signal meter, tool bag on her lap, clearly ignoring him. Fields and hills blur past outside. Mood: comic, bickering, energetic.
- **Subtitles:**
  - MY: စုလဲ့ရည် — တာဝါတိုင် စက်ပြင်ဆရာမ။ မုန်တိုင်းဒဏ်ခံရတဲ့ တိုင်ကို သွားပြင်ရမယ်။ / ဝမ်းကွဲမောင် ကောင်းခန့်လည်း "တကယ့်အလုပ်ကို မြင်ဖို့" လိုက်လာရတယ်။
  - EN: Su Lae Yee, tower technician, sent to fix a storm-damaged tower. / Her cousin Kaung Khant is sent along "to see real work".
- **Audio:** `intro_story`. Ambience: bus engine, Kaung's muffled "Guys, guys…".
- **Prompt:**
```text
Hand-painted digital illustration made to look like a single frame from a smartphone selfie video: wide phone-lens perspective, slight motion blur, digital noise in the shadows, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen, no on-screen interface or icons. Daytime inside a long-distance bus, worn seats, green fields and hills blurred through the window. In the foreground, a 19-year-old Myanmar man, tall and lanky, youthful face with big expressive eyes, medium-brown skin, black hair with a messy spiky fringe, oversized bright yellow hoodie with white drawstrings and the hood down, grins excitedly at the camera, filming himself. Beside him at the window, a 26-year-old Myanmar woman, heart-shaped face, sharp eyes, medium-brown skin, black chin-length bob with a straight fringe, navy work jacket with orange hi-vis bands across the chest and sleeves and no logo, a headlamp around her neck, a brown canvas tool bag on her lap, frowns at a handheld signal meter with a small glowing green screen, ignoring him. Comic, bickering cousins. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: recording icons, interface overlays, company logos, photorealism, 3D render look, anime, chibi, big head, extra fingers, distorted hands.
```

---

### INTRO_04: The teacher

- **Sequence:** Intro, 4/12. **Shown:** first launch. **Style:** modern photo.
- **Shot:** Before dawn in a family kitchen in a regional town. Daw Khin Mya, dressed for travel with her shawl and shoulder bag, stands at the table writing a short note with care; her glasses are on. A small old radio sits on the table, silent. A folded note is propped against a teacup. Through the door, a dark hallway. Single warm bulb. Mood: secret, determined, slightly nervous. (Spoiler-free: no hint that she knows the village.)
- **Subtitles:**
  - MY: ဒေါ်ခင်မြ — အငြိမ်းစား ကျောင်းဆရာမ။ / "မိတ်ဆွေဟောင်းတစ်ယောက်ဆီ သွားလည်မယ်" လို့ စာတစ်စောင် ချန်ခဲ့တယ်။
  - EN: Daw Khin Mya, retired teacher. / She leaves a note: "I am visiting an old friend."
- **Audio:** `intro_story`. Ambience: a clock ticking, roosters far off.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, believable contemporary Myanmar people with simple expressive faces, natural camera perspective, 16:9 widescreen. Before dawn in a simple family kitchen in a small Myanmar town, one warm hanging bulb, a dark hallway behind. A 64-year-old Myanmar woman, small and slight but very upright, soft round face with laugh lines, light brown skin with pale yellow thanaka on both cheeks, grey hair in a neat bun on top with a gold-coloured comb, cream long-sleeved eingyi blouse, long maroon htamein longyi with a simple gold wavy line near the hem, a dusty-rose shawl over both shoulders, reading glasses on a cord worn on her nose, a woven green striped shoulder bag at her right hip, stands at a wooden table carefully writing a short note with a pen. On the table: a small old transistor radio, a teacup, a folded note propped against it, the writing unreadable. Quiet, secret, determined mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable handwriting, religious objects, altar, photorealism, 3D render look, anime, chibi, big head, extra fingers, distorted hands.
```

---

### INTRO_05: The closed road

- **Sequence:** Intro, 5/12. **Shown:** first launch. **Style:** modern photo.
- **Shot:** Midday at a dusty bus stand in a regional town [REGIONAL TOWN]. Stranded passengers with bags wait under a tin awning. In the centre, Zaw stands by his old white van, arms crossed, shaking his head; Daw Khin Mya stands before him, small and upright, speaking politely and firmly. Htet, May Thu, Su Lae and Kaung watch from the side with their bags (Kaung filming). In the far background, hills and a muddy scar of a landslide across a road. Hot, hazy light. Mood: tense, practical.
- **Subtitles:**
  - MY: မြေပြိုလို့ လမ်းမကြီး ပိတ်သွားတယ်။ ကားဆရာ ဇော်မင်းထိုက်ရဲ့ ဗင်ကားတစ်စီးပဲ ကျန်တယ်။ / သွားလို့ရတာ လမ်းဟောင်းတစ်လမ်းပဲ။ သူ မမောင်းချင်ဘူး။
  - EN: A landslide closes the main road. One van is left: Zaw Min Htike's. / The only way is the old road. He doesn't want to take it.
- **Audio:** `intro_story`. Ambience: bus stand crowd, a horn, cicadas.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, believable contemporary Myanmar people with simple expressive faces, natural camera perspective, 16:9 widescreen. Hot hazy midday at a dusty small-town bus stand in rural Myanmar, a rusty tin awning, stranded passengers with bags, distant green hills with a brown muddy landslide scar across a road. In the centre, beside an old white minivan with a cracked windscreen, a 46-year-old Myanmar man, broad and thick-set with a slight belly, square face, heavy brows, light stubble, sun-darkened deep brown skin, short untidy black hair grey at the temples, faded red-brown checked shirt over a white vest with sleeves rolled up, khaki longyi tied high with a front knot, a cream towel over his right shoulder, stands with arms crossed, shaking his head. Facing him, a small upright 64-year-old Myanmar woman with thanaka on her cheeks, grey hair in a bun with a gold-coloured comb, cream eingyi blouse, maroon htamein longyi, a dusty-rose shawl and a woven green striped shoulder bag, speaks to him politely and firmly. To the side with their bags watch: a slim young man in an open olive-green field jacket with a film camera on his chest; a woman in a teal blouse and navy longyi with a canvas pouch; a young woman with a black bob in a navy work jacket with orange hi-vis bands; a lanky teenager in a bright yellow hoodie filming with a phone on a gimbal. Tense, practical mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable bus signs, licence plates, brand logos, photorealism, 3D render look, anime, chibi, big heads, extra fingers, distorted hands.
```

---

### INTRO_06: Six travelers, one van

- **Sequence:** Intro, 6/12. **Shown:** first launch. **Style:** phone video still (Kaung's phone, filming without asking).
- **Shot:** Inside the moving van, afternoon. Wide phone view from the back seat towards the front: Zaw driving, both hands on the wheel; Daw Khin Mya in the front passenger seat looking out of the window; May Thu and Su Lae in the middle row; Htet turning round, one hand raised towards the lens, telling Kaung to stop filming. Dusty sunlight, hills outside. Mood: cramped, funny, a first friction.
- **Subtitles:**
  - MY: ခရီးသည် ခြောက်ယောက်၊ ဗင်ကား တစ်စီး။ / ကောင်းခန့်ကတော့ အကုန်လုံးကို ရိုက်နေတယ်။ ခွင့်လည်း မတောင်းဘူး။
  - EN: Six travelers. One van. / Kaung films everyone. He doesn't ask.
- **Audio:** `intro_story`. Ambience: van engine, gravel, Htet's muffled "Stop."
- **Prompt:**
```text
Hand-painted digital illustration made to look like a single frame from a smartphone video: wide phone-lens perspective, slight motion blur, digital noise in the shadows, glare from the windows, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen, no on-screen interface or icons. Afternoon inside an old cramped white minivan driving on a rural hill road, filmed from the back seat towards the front, dusty sunlight, green hills outside. At the wheel, a broad 46-year-old Myanmar man with greying temples in a faded red-brown checked shirt with a cream towel on his right shoulder, both hands on the wheel. In the front passenger seat, a small 64-year-old Myanmar woman with a grey bun and a gold-coloured comb and a dusty-rose shawl looks out of the window. In the middle row, a 34-year-old Myanmar woman with a low bun in a teal blouse, and a 26-year-old Myanmar woman with a black chin-length bob in a navy work jacket with orange hi-vis bands. In front of them, a 28-year-old Myanmar man with a fringe, in an open olive-green field jacket with a film camera on a leather strap on his chest, has turned round and raises one open hand towards the lens, telling the camera operator to stop filming, half annoyed. Cramped, funny, first-friction mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: recording icons, dashboard text, brand logos, photorealism, 3D render look, anime, chibi, big heads, extra fingers, distorted hands.
```

---

### INTRO_07: Something familiar

- **Sequence:** Intro, 7/12. **Shown:** first launch. **Style:** viewfinder (Htet's film camera).
- **Shot:** Late afternoon. Through Htet's viewfinder: a wooded hillside across a valley; among the trees, the roof and upper wall of an old timber-and-brick building, half hidden. The van's white roof edge is just visible at the bottom corner (the van has stopped on the road verge). Golden, slightly hazy light. Mood: uncanny recognition, very quiet.
- **Subtitles:**
  - MY: ထက်အောင်က ကားခဏရပ်ခိုင်းတယ်။ / တောင်ကြားထဲက တစ်ခုခုက မြင်ဖူးသလို ဖြစ်နေတယ်။
  - EN: Htet asks Zaw to stop. / Something in the hills looks familiar.
- **Audio:** `intro_story`. Ambience: shutter click, wind in grass, the van idling.
- **Prompt:**
```text
Hand-painted digital illustration made to look like the view through the viewfinder of an old 35mm film camera: soft dark vignette at the edges, a faint round focusing circle in the centre, slightly dim and grainy, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen, no numbers or markings. Late afternoon, golden hazy light. Across a green valley, a wooded hillside, and half hidden among the trees, the weathered roof and upper wall of an old two-storey timber-and-brick building. At the very bottom corner, the edge of a white van roof parked on a rural road verge. No people. Quiet, uncanny feeling of recognition. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: camera interface numbers, temples, pagodas, people, photorealism, 3D render look, anime.
```

---

### INTRO_08: The radio

- **Sequence:** Intro, 8/12. **Shown:** first launch. **Style:** modern photo.
- **Shot:** Dusk inside the van, seen from the middle row towards the dashboard. The old dashboard radio glows amber. Zaw's hand reaches to switch it off, his face hard in the mirror. Beside the gear stick, Su Lae's signal meter screen glows green with a sharp spike (abstract bars, no numbers). Through the cracked windscreen: headlights on a narrowing, overgrown road and a dark turnoff into trees. Mood: the first chill.
- **Subtitles:**
  - MY: နေဝင်ချိန်မှာ ရေဒီယိုက သူ့ဘာသာ လှိုင်းပြောင်းသွားတယ်။ / ပွဲတော်သီချင်း အဟောင်းတစ်ပုဒ် ထွက်လာတယ်။
  - EN: At dusk, the radio changes station by itself. / An old festival song.
- **Audio:** `intro_story` dips; a crackling old festival song plays from the radio (diegetic), cut off sharply as he switches it off.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. Dusk inside an old minivan, viewed from the middle row towards the dashboard. An old dashboard radio glows warm amber. A broad man's sun-darkened hand, with the sleeve of a faded red-brown checked shirt, reaches to switch the radio off; in the rear-view mirror, part of his stern square face with heavy brows and greying temples. Near the gear stick, a handheld signal meter held in a hand with a navy work-jacket sleeve with an orange hi-vis band, its small green screen showing a sharp abstract spike. Through a cracked windscreen, the headlights light a narrowing overgrown road and a dark turnoff disappearing into trees. Deep blue dusk outside, amber and green glow inside. Uneasy first-chill mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable dials or screens, brand logos, religious charms, photorealism, 3D render look, anime, extra fingers, distorted hands.
```

---

### INTRO_09: Lights ahead

- **Sequence:** Intro, 9/12. **Shown:** first launch. **Style:** modern photo.
- **Shot:** Blue twilight on the old road. The van has stopped with its bonnet open and a little steam rising; Zaw stands at the bonnet with his torch. The other five walk away from the camera along the road with their bags, small figures: Su Lae's headlamp on, Kaung's yellow hoodie bright, Daw Khin Mya walking with May Thu. Far ahead, through trees, a few warm lantern lights. Mood: tired, hopeful, wrong.
- **Subtitles:**
  - MY: လမ်းခွဲနားမှာ စက်သေသွားတယ်။ / ရှေ့မှာ မီးရောင်တွေ မြင်နေရတယ်။
  - EN: Near the turnoff, the engine dies. / There are lights ahead.
- **Audio:** `intro_story`. Ambience: engine ticking as it cools, insects, distant water.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. Blue twilight on a narrow overgrown rural road in the hills of Myanmar. An old white minivan with a cracked windscreen has stopped with its bonnet open and a little steam rising; a broad man in a checked shirt with a towel on his shoulder stands at the bonnet shining a heavy black rubber torch with a yellow band. Five small figures walk away from the camera along the road carrying bags: a young woman in a navy work jacket with orange hi-vis bands and a headlamp lit on her head, a lanky teenager in a bright yellow hoodie, a woman in a cream cardigan walking beside a small elderly woman in a dusty-rose shawl, and a slim young man in an olive-green jacket with a camera. Far ahead, through tall dark trees, a few warm lantern lights glow. Tired, hopeful, quietly wrong mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: licence plates, brand logos, photorealism, 3D render look, anime, chibi, big heads.
```

---

### INTRO_10: A village not on any map

- **Sequence:** Intro, 10/12. **Shown:** first launch. **Style:** modern photo.
- **Shot:** Night at the village entrance. A weathered wooden signboard leans by the path, its paint worn to nothing (unreadable). Beyond it, a lane of stilt houses with lanterns; paper and cloth festival streamers hang between posts (plain colours, no symbols). A few villagers stand in doorways watching the newcomers, faces soft in the lantern light, one woman raising a hand in welcome. The six travelers are seen from behind at the edge of frame. Mood: welcoming on the surface, strange underneath.
- **Subtitles:**
  - MY: မြေပုံထဲမှာ မရှိတဲ့ ရွာတစ်ရွာ။ / ရွာသားတွေက ပွဲတော်အတွက် ပြင်ဆင်နေကြတယ်။
  - EN: A village that isn't on any map. / The villagers are getting ready for the festival.
- **Audio:** `intro_story`. Ambience: dogs far off, wooden wind chimes, low voices.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph taken at night, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. The entrance of a small remote rural Myanmar village at night: a weathered wooden signboard leaning by a dirt path, its paint completely worn away and blank; beyond it a packed-earth lane of wooden houses on low stilts with weathered thatch and timber roofs, bamboo fences, warm oil lanterns, plain coloured paper and cloth festival streamers strung between posts. A few villagers in simple, slightly old-fashioned village clothes, plain blouses and checked longyi, stand in doorways watching, faces soft in lantern light; one woman raises a hand in welcome. At the edge of the frame, seen from behind, six travelers with bags: a lanky teenager in a bright yellow hoodie, a woman in a navy work jacket with orange hi-vis bands, a broad man with a towel on his shoulder holding a torch, a small elderly woman in a dusty-rose shawl, a woman in a cream cardigan, a young man in an olive-green jacket. Welcoming on the surface, strange underneath. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable sign, pagodas, temples, religious symbols, flags, photorealism, 3D render look, anime, chibi, big heads.
```

---

### INTRO_11: Almost too ordinary

- **Sequence:** Intro, 11/12. **Shown:** first launch. **Style:** modern photo (Htet's morning snapshot).
- **Shot:** Bright morning in the village square. Villagers sweep, carry water from the well, hang festival streamers; a tea shop is open with low tables. Htet stands in the mid-ground, camera lowered, looking at the old building's tall arched doorway across the square. May Thu, at a tea shop table, glances at her watch with a small frown. Every villager is busy, and none of them looks at the camera. Clean, sunny, slightly too still. Mood: calm with a thread of unease.
- **Subtitles:**
  - MY: နေ့ခင်းမှာတော့ ရွာက ပုံမှန်ပါပဲ။ / ပုံမှန်လွန်းနေတယ်။
  - EN: By day, the village is ordinary. / Almost too ordinary.
- **Audio:** `intro_story`. Ambience: broom sweeping, a well pulley, birds.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, believable Myanmar people with simple expressive faces, 16:9 widescreen. Bright clear morning in the central square of a small remote rural Myanmar village: wooden houses on low stilts, a stone well with a wooden pulley, a small open tea shop with low tables and stools, plain coloured festival streamers being hung between posts. Villagers in simple, slightly old-fashioned village clothes sweep, carry water and hang decorations, all busy, none looking at the camera. Across the square stands an old two-storey timber-and-brick building with a tall arched doorway. In the mid-ground, a 28-year-old Myanmar man with a fringe, in an open olive-green field jacket and off-white T-shirt, a vintage film camera lowered on its leather strap, gazes at the doorway. At a tea shop table, a 34-year-old Myanmar woman with a low bun in a teal blouse checks the black digital watch on her right wrist with a small frown. Calm, sunny, slightly too still. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: pagodas, religious symbols, readable signs, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

---

### INTRO_12: A face you know

- **Sequence:** Intro, 12/12. **Shown:** first launch, then the main menu. **Style:** modern photo (a flash photograph at night).
- **Shot:** Night. A harsh flash photograph of the six travelers standing in a row in front of the van's dark side window, squinting, half laughing, exhausted. In the dark glass behind them, their **reflections**: six figures, but one reflection (which one is unclear: it sits between two travelers) has a face that is a dark blot, like an underexposed print, and a drop of water running *upward* on the glass. The travelers have not noticed. Mood: the first real shiver. Teaches the confirmed rule: a ghost can wear a traveler's face.
- **Subtitles:**
  - MY: ညရောက်ရင် ရွာက ပြောင်းလဲသွားတယ်။ / ပြီးတော့ တစ်ခုခုက မင်းသိတဲ့ မျက်နှာကို ဝတ်ထားနိုင်တယ်။
  - EN: At night, the village changes. / And something here can wear a face you know.
- **Audio:** a flash pop, then `intro_story` ends on a low held note. Main menu fades in with `main_menu`.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour flash photograph taken at night, harsh direct flash, dark background, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. Six tired travelers stand in a row in front of the dark side window of an old white minivan, squinting and half smiling at the flash: a lanky teenager in a bright yellow hoodie; a young woman with a black bob in a navy work jacket with orange hi-vis bands and a headlamp at her neck; a slim young man with a fringe in an olive-green field jacket with a film camera on his chest; a 34-year-old woman with a low bun in a teal blouse and cream cardigan; a small upright elderly woman with thanaka, a grey bun with a gold-coloured comb and a dusty-rose shawl; a broad middle-aged man in a red-brown checked shirt with a cream towel on his shoulder. In the dark glass behind them are their reflections, but one reflected figure, standing between two of them, has a face that is only a featureless dark blot like an underexposed photograph, and a single drop of water runs upward on the glass. Nobody has noticed. Subtle, quiet horror, not gory. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: gore, blood, glowing eyes, monster, visible ghost face features, licence plates, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

---

## 5. Sequence 2: MATCH FRAMING (10 images, reusable)

**Rule for this sequence:** no fixed character appears in these images, because any traveler's face may be worn by the ghost in any match (`00_ENSEMBLE_OVERVIEW.md` §6). Where a specific player matters (banished, caught), Godot **composites that player's vote screen portrait** onto a background plate and runs the photo-fade shader (`2D_FIRST_RELEASE_PLAN_v0.1.md` §7: "the portrait fades like a water-damaged photo"). So no per-character versions need to be painted.
Each framing image shows for about 3–4 s (short, so matches keep moving). All are skippable by every player; the host's timer continues.

---

### MATCH_START: Night falls

- **Sequence:** Match framing. **Shown:** at the start of every match, after role assignment, and again (shorter, 2 s) at the start of each later night. **Style:** modern photo (a long-exposure dusk photograph).
- **Shot:** Wide view over the village square at the moment of dusk turning to night. The sky deep blue with the last orange line over the hills; lanterns being lit one by one in doorways; the loudspeaker pole a dark silhouette; mist starting along the river path and forest edge. No people visible, only lit doorways. Mood: beautiful, then threatening.
- **Subtitles:**
  - MY: ညရောက်ပြီ။ / ရွာက ပွဲတော်မတိုင်ခင် ညကို နောက်တစ်ကြိမ် ပြန်မှတ်မိနေပြန်ပြီ။
  - EN: Night falls. / The village remembers the night before the festival, again.
- **Audio:** `night:calm` fades in. Ambience: insects rising, a single dog bark, wind.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph of dusk turning to night, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. A wide view over the central square of a small remote rural Myanmar village in a hilly river valley: wooden houses on low stilts with weathered thatch and timber roofs, bamboo fences, a stone well in the middle, old horn loudspeakers on a tall wooden pole as a dark silhouette, plain festival streamers hanging still. The sky is deep blue with the last thin orange line over the hills. Warm oil lanterns glow in a few doorways. Pale mist creeps in from the trees at the edges and along a path towards the river. No people visible. Beautiful but threatening mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: people, pagodas, temples, religious symbols, moon face, photorealism, 3D render look, anime.
```

---

### MATCH_MORNING_A: Everyone is still here

- **Sequence:** Match framing. **Shown:** start of the day phase when **nobody** was caught during the night. **Style:** modern photo.
- **Shot:** Grey dawn in the square. Lanterns burned out and smoking slightly. Mud in the lanes with many crossing footprints, some leading towards the river path and back. The tea shop's low table is set with cups for a group, steam rising. Mist lifting. No people. Mood: relief mixed with suspicion.
- **Subtitles:**
  - MY: မိုးလင်းပြီ။ အားလုံး ရှိနေသေးတယ်။ / စကားပြောကြ။ ကိုယ့်ကြားထဲမှာ ထင်သလို မဟုတ်တဲ့သူ တစ်ယောက် ရှိတယ်။
  - EN: Morning. Everyone is still here. / Talk. One of you is not who they seem.
- **Audio:** `day_discussion` starts. Ambience: roosters, dripping eaves.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at grey dawn, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. The central square of a small remote rural Myanmar village just after dawn: wooden stilt houses, a stone well, burned-out oil lanterns with thin smoke, wet packed-earth lanes with many crossing muddy footprints, some leading off towards a misty path to the river and back again. A small open tea shop with a low table set with several small tea cups, steam rising. Mist lifting slowly. No people. Relief mixed with suspicion. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: people, blood, gore, pagodas, religious symbols, photorealism, 3D render look, anime.
```

---

### MATCH_MORNING_B: One cup too many

- **Sequence:** Match framing. **Shown:** start of the day phase when **someone was caught** during the night. Godot fills `{NAME}`. **Style:** modern photo.
- **Shot:** Close-up of the tea shop's low table at dawn. Several cups, all used except one: one full cup of tea, untouched, cold, no steam, in front of an empty stool. A drop of water on the table runs the wrong way. Behind, the blurred square in mist. Mood: absence, grief, unease.
- **Subtitles:**
  - MY: မိုးလင်းပြီ။ လက်ဖက်ရည်ခွက် တစ်ခွက် ပိုနေတယ်။ / {NAME} ပြန်မလာတော့ဘူး။
  - EN: Morning. One cup of tea too many. / {NAME} did not come back.
- **Audio:** `day_discussion` starts, softer intro. Ambience: a spoon set down, silence.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at dawn, shallow depth of field, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. Close-up of a low wooden table in a small rural Myanmar village tea shop: several small used tea cups, and one full cup of tea, untouched and cold with no steam, in front of an empty low stool. A single drop of water on the table surface slides upward. Behind, a blurred village square in morning mist. Quiet feeling of absence and unease. No people. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: people, blood, gore, brand logos, photorealism, 3D render look, anime.
```

---

### MATCH_BANISH: Sent away (plate + portrait)

- **Sequence:** Match framing. **Shown:** after a vote banishes a traveler (innocent). Godot fills `{NAME}` and `{ROLE}` (role is shown to everyone, `GAMEPLAY_RULES.md` rule 1). If the banished player was the ghost, show TRAVELERS_WIN_A instead. **Style:** modern photo plate, with the banished player's **vote portrait** composited in the empty space as a printed photo that fades like water damage.
- **Shot (plate):** Late afternoon at the village entrance. The blank, worn signboard; the road leading out into a wall of white fog where it simply ends. In the left-centre, empty space at eye level where Godot places the portrait print (as if pinned to the signboard post). Long shadows. Mood: exile, cold.
- **Subtitles:**
  - MY: {NAME} ကို ရွာက နှင်ထုတ်လိုက်ကြတယ်။ / {NAME} ဟာ {ROLE} ဖြစ်ခဲ့တယ်။
  - EN: {NAME} is sent away. / {NAME} was {ROLE}.
- **Audio:** last bars of `vote_countdown` cut to silence, then a low drone; ambience: wind, a paper flutter.
- **Composite:** portrait at about 30% of screen height, slight tilt, cream border; photo-fade shader over ~3 s (colour drains to sepia, water stain grows from one corner).
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph in late afternoon, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. The entrance of a remote rural Myanmar village: a weathered wooden signboard on a post with its paint completely worn away and blank, a dirt road leading out between tall trees into a wall of thick white fog where the road disappears. Long cold shadows, low golden light fading. Leave clear empty space at eye level on the left-centre of the image, beside the signboard post. No people. Lonely, exiled mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: people, readable sign, religious symbols, photorealism, 3D render look, anime.
```

---

### MATCH_CAUGHT: Taken by the night (plate + portrait)

- **Sequence:** Match framing. **Shown:** to everyone at the start of the day after a catch (before MATCH_MORNING_B), and immediately to the caught player. Godot fills `{NAME}`. **Style:** modern night photo plate, with the caught player's **vote portrait** composited as a print floating face-up in a shallow puddle, fading.
- **Shot (plate):** Night on the river path. A dropped light (a plain lantern on its side, still burning) shines along wet ground into fog. Reeds and dark trees. Water drops rise upward in the lantern beam. A shallow puddle in the lower-centre, empty, where Godot places the portrait. Mood: sudden loss, eerie stillness.
- **Subtitles:**
  - MY: {NAME} ကို ညက ခေါ်သွားတယ်။ / အခု သူဟာ ပျောက်ဆုံးသူတွေထဲက တစ်ယောက်ပါ။
  - EN: The night took {NAME}. / Now they are one of the lost.
- **Audio:** `night:hunt` stinger ending in silence; ambience: running water, a slowed camera shutter (the ghost transform sound).
- **Composite:** portrait at about 25% of screen height in the puddle, slightly distorted by a ripple shader, fading to sepia.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. A narrow muddy path beside a river at night in rural Myanmar, reeds and tall dark trees, thick fog. A simple oil lantern lies on its side on the wet ground, still burning, its warm beam stretching along the path into the fog. In the beam, small drops of water float slowly upward. In the lower centre, a shallow still puddle reflecting the light, with empty space on its surface. No people. Eerie, still, sudden loss. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: people, bodies, blood, gore, monster, glowing eyes, religious symbols, photorealism, 3D render look, anime.
```

---

### LOST_VIEW: One of the lost

- **Sequence:** Match framing. **Shown:** only to a player who has just become one of "the lost" (caught or banished), before they enter spectator mode. **Style:** faded old print.
- **Shot:** The same village square, but as the replay: faded sepia, water-stained, the festival preparations of fifty years ago half visible, faint figures in festival clothes standing still with blurred faces. In the middle distance, small and in normal colour, the living travelers' lantern lights moving through it like warm dots. Mood: cut off, watching from inside a memory.
- **Subtitles:**
  - MY: မင်း ပျောက်ဆုံးသူတွေထဲ ရောက်နေပြီ။ / မင်းကို ဘယ်သူမှ မကြားရဘူး။ ဒါပေမဲ့ မင်း မြင်နေရတုန်းပဲ။
  - EN: You are one of the lost. / No one can hear you. But you can still watch.
- **Audio:** `lost_spectator` starts.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged photographic print from about fifty years ago: washed-out sepia and cream tones, low contrast, soft focus, brown water stains and tide marks, faint vertical scratches, the same stylized painted look as a 2D game's art, 16:9 widescreen. The central square of a small rural Myanmar village with wooden stilt houses, a stone well and loudspeakers on a wooden pole, decorated for a village festival with paper streamers. Faint, still figures of villagers in festival clothes from fifty years ago stand scattered and motionless, their faces blurred and unreadable. Through the faded scene, in the middle distance, a few small warm lantern lights in normal full colour move like living points of light. Cut-off, dreamlike, melancholy mood, not gory. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: clear faces, gore, blood, monsters, pagodas, religious symbols, photorealism, 3D render look, anime.
```

---

### TRAVELERS_WIN_A: The borrowed face

- **Sequence:** Match framing. **Shown:** when the travelers vote out the ghost. Then TRAVELERS_WIN_B. Godot may composite the exposed ghost player's portrait (see note). **Style:** faded old print on a table.
- **Shot:** Close-up of an old water-damaged group photograph lying on a weathered wooden table in morning sunlight. In the photo, among faded villagers, one tall figure with a dark blot for a face is dissolving into blank, light paper, as if washed out. Sun beams, dust. Mood: release.
- **Note:** optional composite: the ghost player's vote portrait placed beside the old print, then its colour drains into the old print (reveals which face the ghost wore).
- **Subtitles:**
  - MY: မျက်နှာငှားထားသူ ပေါ်သွားပြီ။ / ဓာတ်ပုံဟောင်းထဲက ပုံရိပ်တစ်ခု မှိန်ပျောက်သွားတယ်။
  - EN: The borrowed face is exposed. / A figure fades from an old photograph.
- **Audio:** `ending_travelers_win` starts.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. Close-up of a weathered wooden table in warm morning sunlight with floating dust. On it lies an old faded, water-damaged sepia group photograph of villagers in festival clothes from fifty years ago with blurred faces. Among them, one too-tall thin figure whose face is a dark blot is dissolving into pale blank paper, as if the image is washing away. Soft sun beams, feeling of release. No living people. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: gore, blood, glowing eyes, monsters, readable writing, photorealism, 3D render look, anime.
```

---

### TRAVELERS_WIN_B: The road is open

- **Sequence:** Match framing. **Shown:** after TRAVELERS_WIN_A, before the results screen. **Style:** modern photo.
- **Shot:** Dawn from behind a small group of travelers walking out along the road from the village entrance, the fog parting, sunrise ahead. The figures are backlit silhouettes, too small and dark to tell who they are (so it works for any surviving team). Dew, long light. Mood: hope, exhaustion.
- **Subtitles:**
  - MY: အရုဏ်တက်ပြီ။ လမ်းပွင့်နေပြီ။ / ဒီတစ်ခါတော့ ရွာက မင်းတို့ကို မထိန်းထားနိုင်ခဲ့ဘူး။
  - EN: Dawn. The road is open. / This time, the village couldn't keep you.
- **Audio:** `ending_travelers_win` continues.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at sunrise, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. Seen from behind, a small group of four or five travelers walks away along a dirt road leading out of a remote rural Myanmar village into hills, as a thick fog parts and the sun rises ahead. The figures are small, backlit dark silhouettes with bags, impossible to identify. Dew on the grass, long golden light, tall trees on both sides. Hopeful, exhausted mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: recognisable faces, bright clothing colours, pagodas, religious symbols, photorealism, 3D render look, anime.
```

---

### GHOST_WINS_A: The lanterns go out

- **Sequence:** Match framing. **Shown:** when the ghost wins (ghosts ≥ travelers, or the third vote fails). Then GHOST_WINS_B. **Style:** modern photo turning into old print (the right side of the image is already faded).
- **Shot:** Night, the square seen down a lane. Lanterns along the lane go out one after another from right to left; the right half of the image has already turned to faded sepia with water stains, the left half still in colour with the last lantern. Mist rising. Mood: being swallowed by memory.
- **Subtitles:**
  - MY: မီးအိမ်တွေ တစ်လုံးပြီးတစ်လုံး ငြိမ်းသွားတယ်။ / ရွာက ညကို ပြီးဆုံးခွင့် မပေးတော့ဘူး။
  - EN: The lanterns go out, one by one. / The village will not let the night end.
- **Audio:** `ending_ghost_wins` starts.
- **Prompt:**
```text
Hand-painted digital illustration, a night scene down a packed-earth lane of wooden stilt houses towards the central square of a remote rural Myanmar village, a row of oil lanterns along the lane. The image changes from left to right: the left half looks like a modern colour night photograph with the last warm lantern still lit; the right half has already become a faded, water-damaged sepia print from fifty years ago, lanterns dark, brown water stains and vertical scratches spreading. Thin mist rising. No people. Soft painterly style with film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. Dread, being swallowed by memory. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: people, gore, blood, monsters, pagodas, religious symbols, photorealism, 3D render look, anime.
```

---

### GHOST_WINS_B: New faces

- **Sequence:** Match framing. **Shown:** after GHOST_WINS_A, before the results screen. Godot may composite the caught/banished players' portraits as small faded prints tucked into the album page (optional). **Style:** faded old print on an album page.
- **Shot:** An old photo album lies open on a dark wooden surface by candlelight. On the page, the festival gathering photograph (faded villagers outside the old building, faces blurred), and around it several **new** small photo corners now holding prints that are just beginning to fade. Mood: the village has kept them.
- **Subtitles:**
  - MY: ပွဲတော်ဓာတ်ပုံထဲမှာ မျက်နှာအသစ်တွေ ရောက်လာတယ်။ / အခုဆို ရွာက မင်းတို့ကို မှတ်ထားလိုက်ပြီ။
  - EN: There are new faces in the festival photograph. / Now the village will remember you.
- **Audio:** `ending_ghost_wins` continues.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph by candlelight, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. An old cloth-bound photo album lies open on a dark wooden surface. On the page, a large faded, water-damaged sepia photograph of a whole rural Myanmar village gathered outside an old two-storey timber-and-brick building with a tall doorway, faces blurred. Around it, several small fresh photo corners hold small blank-looking prints that are just beginning to turn sepia. Warm candlelight, deep shadows, a single drop of water on the page. No people in the room. Quiet, creeping horror. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable writing, clear faces, gore, blood, religious objects, photorealism, 3D render look, anime.
```

---

## 6. Sequence 3: CHARACTER STORIES (27 images)

**Shown:** from the Album, per character, as chapters 1–5 (or 1–4). Unlock: matches finished wearing that character's face (§2.2). Each chapter is one image; a character's chapters can be viewed in order as a short sequence.
**Music:** the character story viewer plays `intro_story` at low volume by default; night images switch to the `night:calm` layer, and images of the lost use `lost_spectator`. [OPEN] whether to add a dedicated "memory" track (§11).
**All images here are [ON PROPOSAL]:** they follow the character drafts, which the owner has not yet confirmed beyond the cast table.

### 6.1 Htet Aung (5)

#### HTET_01: A camera, an album, and a gap
- **Unlock:** Htet chapter 1. **Style:** modern photo.
- **Shot:** Close-up, night, Htet's desk in Yangon. The grandfather's album open; on one page, an empty slot with a small blank paper label below it and old photo corners holding nothing. Htet's hand rests beside it; the camera lies on the album. His phone lies face-up with a soft glow (a message from Thazin, unreadable). Mood: intimate, unresolved. (Dossier §5, §7, §11.8: the missing photograph number.)
- **Subtitles:**
  - MY: အဘိုးက ကင်မရာတစ်လုံး၊ ဓာတ်ပုံအယ်လ်ဘမ်တစ်အုပ်နဲ့ ကွက်လပ်တစ်ခု ချန်ထားခဲ့တယ်။ / နံပါတ်တပ်ထားတဲ့ နေရာတစ်ခုမှာ ဓာတ်ပုံ မရှိဘူး။
  - EN: Grandfather left a camera, an album, and a gap. / One numbered slot holds no photograph.
- **Audio:** `intro_story` (low). Ambience: a page turning.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, close-up, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. Night, a wooden desk under a warm lamp. An old cloth-bound family photo album lies open: small old black-and-white family photographs in photo corners, and one empty slot with empty photo corners and a small blank paper label beneath it. Resting on the album is a vintage 35mm film camera with worn leather covering and a repaired brown leather strap. A young man's hand, warm medium-brown skin, with the cuff of an olive-green jacket, rests beside the empty slot. A smartphone lies face-up nearby with a soft blurred glowing screen. Intimate, unresolved mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable labels, readable screen, clear faces in the old photos, brand logos, photorealism, 3D render look, anime, extra fingers.
```

#### HTET_02: The blank corner
- **Unlock:** Htet chapter 2. **Style:** modern photo (his phone photo of a record page, inside the scene).
- **Shot:** Night, by lantern light in a borrowed room. Htet sits holding his phone, looking at a photo he took of an old handwritten record page; on the phone screen, one corner of the page is blank where writing should be. On the floor beside him, his notebook open with columns of notes (unreadable), and the dusty record office ledgers in a stack. Mood: first doubt; ordinary explanation still possible. (Story draft Scene 2.1.)
- **Subtitles:**
  - MY: မှတ်တမ်းစာမျက်နှာတိုင်းကို ဓာတ်ပုံရိုက်ထားခဲ့တယ်။ / ညကျ ပြန်ကြည့်တော့ စာမျက်နှာတစ်ခုရဲ့ ထောင့်က ဗလာဖြစ်နေတယ်။
  - EN: He photographed every record page. / At night, one corner of a page has gone blank.
- **Audio:** `night:calm`. Ambience: lantern hiss, insects.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night by lantern light, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. In a simple wooden room in a rural Myanmar village, a 28-year-old Myanmar man, slim, oval face, attentive dark eyes, warm medium-brown skin, short black hair with the fringe falling forward, open olive-green cotton field jacket, off-white T-shirt, a vintage 35mm film camera on a brown leather strap on his chest, sits on a woven mat frowning at his smartphone. On the phone screen is a photo of an old yellowed handwritten ledger page, the handwriting unreadable texture, and one corner of the page is strangely empty and white. Beside him, a worn dark-green notebook lies open with unreadable notes, and a small stack of old dusty ledgers. Warm lantern light, deep shadows. First doubt. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable handwriting, readable screen, photorealism, 3D render look, anime, chibi, big head, extra fingers, distorted hands.
```

#### HTET_03: One building, two doorways
- **Unlock:** Htet chapter 3. **Style:** modern photo of two film prints.
- **Shot:** Top-down close-up on the dark-green notebook under lantern light. Two freshly developed small prints of the same old building lie side by side: in the left (day) the doorway is tall and arched; in the right (night) the same doorway is squared. Htet's fingers hold the edges. (Scenes 2.4 and 3.1.)
- **Subtitles:**
  - MY: နေ့ခင်းက တံခါးပေါက်နဲ့ ညက တံခါးပေါက်။ / အဆောက်အဦ တစ်ခုတည်း။ ပုံစံ နှစ်မျိုး။
  - EN: The doorway by day. The doorway by night. / One building. Two shapes.
- **Audio:** `night:calm` → `night:tension` layer.
- **Note:** Htet develops film in the village only if the owner wants it; otherwise these are Htet's phone photos shown on two phones/screens. [OPEN]
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, top-down close-up, soft painterly realism with gentle film grain, 16:9 widescreen. On a worn dark-green notebook with rounded corners, lit by a warm lantern, lie two small photographic prints side by side of the same old two-storey timber-and-brick building in a rural village, taken from exactly the same angle. In the left print, taken by day, the building's doorway is tall and arched. In the right print, taken at night with flash, the same doorway is squared. A young man's fingers, warm medium-brown skin, hold the edges of the prints. Shadows at the edges. Unsettling, precise mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable writing, people in the prints, religious buildings, photorealism, 3D render look, anime, extra fingers.
```

#### HTET_04: The copy at the well
- **Unlock:** Htet chapter 4. **Style:** viewfinder.
- **Shot:** Night. Through the viewfinder: the stone well in the square, mist low. Standing beside the well, perfectly still and facing slightly away, is Su Lae: headlamp on her head but **switched off**, signal meter hanging in her hand with a dead dark screen. Something is subtly wrong: no breath, her shadow falls the wrong way. Mood: the "ghost takes a face" rule as a horror beat (ensemble §6, Scene 3.2).
- **Subtitles:**
  - MY: စုလဲ့ရည်က ရေတွင်းနားမှာ ရပ်နေတယ်။ / ဒါပေမဲ့ စုလဲ့ရည်က တစ်နာရီလုံး ကားနားမှာပဲ ရှိနေခဲ့တာ။
  - EN: Su Lae was standing at the well. / But Su Lae had been at the van for the past hour.
- **Audio:** `night:tension`. Ambience: the well rope creaks; no footsteps.
- **Prompt:**
```text
Hand-painted digital illustration made to look like the view through the viewfinder of an old 35mm film camera at night: soft dark vignette at the edges, a faint round focusing circle in the centre, dim and grainy, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen, no numbers or markings. A stone well in the dark square of a rural Myanmar village, low mist, a single distant lantern. Standing perfectly still beside the well, turned slightly away, is a 26-year-old Myanmar woman, athletic, heart-shaped face partly in shadow, black chin-length bob with a straight fringe, navy work jacket with orange hi-vis bands across the chest and sleeves and no logo, dark grey cargo trousers, brown safety boots, a brown canvas tool bag on her left hip, a headlamp on her head switched off, a handheld signal meter hanging from her right hand with a dead black screen. Her shadow falls towards the lantern, the wrong way. Subtle, quiet horror, not gory. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: gore, blood, glowing eyes, monster features, photorealism, 3D render look, anime, chibi, big head.
```

#### HTET_05: Someone has to remember them
- **Unlock:** Htet chapter 5 **and** FEST_02 + FEST_03 unlocked (spoiler gates: the morning boat and the gathering photograph). **Style:** modern photo.
- **Shot:** Night, a lantern-lit room. Htet holds his phone; on the screen, Thazin's image: a faded group photograph of villagers outside the old building, the screen's glare falling on one empty place in the back row (the grandfather was in town; see FEST_03 and FEST_07). Daw Khin Mya, beside him, has looked up from the screen to Htet's face, her glasses off, her hand at her mouth: she recognizes the young man from the boat in him (the family resemblance, decided at FEST_02). Mood: the emotional turn. (Scenes 3.4–3.5. Thazin is not shown; she is only the message.) Fixed 2026-12-11: an earlier draft put the young man inside the photo, which contradicted FEST_03.
- **Subtitles:**
  - MY: "ဒါ နောက်ဆုံး အားလုံးစုံခဲ့တဲ့ အချိန်ပဲ။ တစ်ယောက်ယောက်က သူတို့ကို မှတ်ထားပေးရမယ်။" / ဒေါ်ခင်မြ: "သူ ကျွန်မကို လှေပေါ်မှာ ထိုင်ခုံ ပေးခဲ့တယ်။"
  - EN: "This is the last time everyone was together. Someone has to remember them." / Daw Khin Mya: "He gave me his seat on the boat."
- **Audio:** `intro_story` (low), no night layer.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night by lantern light, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. In a simple wooden room in a rural Myanmar village, a 28-year-old Myanmar man, slim, oval face, warm medium-brown skin, short black hair with the fringe falling forward, open olive-green field jacket, off-white T-shirt, a vintage film camera on a leather strap on his chest, holds out his smartphone. On the screen is a faded sepia group photograph of villagers gathered outside an old building, faces small and soft, the screen's glare falling on one empty gap in the back row. Leaning in beside him, a 64-year-old Myanmar woman, small and upright, soft round face with laugh lines, light brown skin with pale yellow thanaka on both cheeks, grey hair in a neat bun with a gold-coloured comb, cream eingyi blouse, dusty-rose shawl, reading glasses taken off and held in one hand, the other hand at her mouth, looking up from the phone at the young man's face, eyes wet with recognition. Tender, emotional mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable screen interface, photorealism, 3D render look, anime, chibi, big heads, extra fingers, distorted hands.
```

### 6.2 May Thu Kyaw (4)

#### MAY_01: The last night on the ward
- **Unlock:** May Thu chapter 1. **Style:** modern photo.
- **Shot:** Night on a quiet hospital ward, a single bedside lamp. An elderly woman (Daw Aye Kyi) lies in bed, face soft and partly in shadow, peaceful, pressing a small cloth bundle tied with string into May Thu's hands. May Thu sits close, in uniform-like plain clothes with her watch visible, listening. Respectful and gentle; no medical equipment in focus. (May Thu §5, Act 1.1.)
- **Subtitles:**
  - MY: ဒေါ်အေးကြည်ရဲ့ နောက်ဆုံးည။ / "ဒါကို အိမ်ကို ယူသွားပေးပါ။ ညီမလေး မယဉ် ပွဲတော်မှာ စောင့်နေတယ်။"
  - EN: Daw Aye Kyi's last night. / "Take this home, to my sister Ma Yin. She's waiting at the festival."
- **Audio:** `intro_story` (low). Ambience: soft ward hum, rain on glass.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. A quiet hospital ward at night lit by one warm bedside lamp, the rest in soft blue shadow. A very old Myanmar woman with thin white hair lies peacefully in bed, her face gentle and partly in shadow, pressing a small faded cloth bundle tied with string into the hands of a 34-year-old Myanmar woman, compact build, round calm face, warm brown skin, black hair in a low bun with a teal hair tie, fitted teal blouse, a black digital watch on her right wrist, who sits close beside the bed listening with kind attention. Respectful, tender, quiet. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: medical gore, tubes in focus, death imagery, red cross symbols, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

#### MAY_02: Ma Yin, and the letter
- **Unlock:** May Thu chapter 2. **Style:** modern photo.
- **Shot:** Late afternoon on a village house veranda. May Thu sits with the bundle open on her knees: a tortoiseshell hair comb and an old folded letter, its handwriting a faded unreadable list. In the doorway behind her stands Ma Yin, a young village woman of about twenty in simple old-fashioned clothes, smiling politely, holding a basket of festival flowers. May Thu looks up at her, puzzled. (Act 2.2, 2.4.)
- **Subtitles:**
  - MY: မယဉ်က အသက် နှစ်ဆယ်လောက်ပဲ ရှိသေးတယ်။ / စာထဲမှာ နာမည်တွေ၊ အသက်တွေ၊ မှိန်နေတဲ့ မင်စာလုံးတွေ။
  - EN: Ma Yin is barely twenty. / The letter is a list: names, ages, and fading ink.
- **Audio:** `intro_story` (low). Ambience: village afternoon, distant drum practice for the festival.
- **Note:** [OPEN] whether Ma Yin appears young (as drafted) or at today's age (May Thu Q4).
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph in late afternoon, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. On the wooden veranda of a village stilt house in rural Myanmar, a 34-year-old Myanmar woman, compact build, round calm face, warm brown skin, black hair in a low bun with a teal hair tie, fitted teal blouse, long narrow navy-blue htamein longyi with subtle horizontal bands, a black digital watch on her right wrist, a khaki canvas pouch on a cross-body strap at her right hip, sits with an opened faded cloth bundle on her knees: a tortoiseshell hair comb and an old yellowed folded letter with faded unreadable handwriting. She looks up, puzzled. In the doorway behind her stands a young village woman of about twenty with a gentle face, hair in a simple bun, wearing a plain cream blouse and a checked longyi in slightly old-fashioned style, smiling politely and holding a woven basket of flowers. Warm low sunlight. Gentle but strange mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable handwriting, religious offerings, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

#### MAY_03: I believed you
- **Unlock:** May Thu chapter 3. **Style:** modern photo.
- **Shot:** Night, the tea shop lit by one lantern. Zaw sits hunched on a low stool, his big hands clasped tightly together in a frightened grip. May Thu sits beside him, as she once did in a hospital, her hand resting near his. Zaw's face is breaking. In the background, the dark square. (Act 3.2; Zaw Act 3.2.)
- **Subtitles:**
  - MY: ကိုးနှစ်အရင်က ဆေးရုံမှာ သူ့ဘေးမှာ ထိုင်ပေးခဲ့ဖူးတယ်။ / "ကျွန်မ မှတ်မိတယ်။ ကျွန်မ ယုံခဲ့တယ်။"
  - EN: Nine years ago, she sat beside him in a hospital. / "I remember you. I believed you."
- **Audio:** `night:calm` (low). Ambience: lantern hiss.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night by a single lantern, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. Inside a small open village tea shop in rural Myanmar with low tables and stools. A 46-year-old Myanmar man, broad and thick-set, square face, heavy brows, light stubble, sun-darkened deep brown skin, short untidy black hair grey at the temples, worn olive-brown work jacket over a faded red-brown checked shirt, a cream towel over his right shoulder, sits hunched on a low stool, his big hands clasped tightly together, his face on the edge of tears. Beside him sits a 34-year-old Myanmar woman, round calm face, warm brown skin, black hair in a low bun, a cream cardigan over a teal blouse, a black digital watch on her right wrist, her hand resting gently near his, speaking softly. Dark square behind. Tender, healing mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: alcohol bottles, photorealism, 3D render look, anime, chibi, big heads, extra fingers, distorted hands.
```

#### MAY_04: She promised to come back
- **Unlock:** May Thu chapter 4 **and** FEST_02 unlocked (spoiler gate: the morning boat). **Style:** modern photo with a faded edge.
- **Shot:** Dusk by the river path. Ma Yin stands looking towards where the river should be, holding the comb May Thu has shown her. May Thu stands a step behind her, understanding. The edges of the image have begun to fade to sepia and water stain, as if the memory is showing through. (Act 3.4.)
- **Subtitles:**
  - MY: "အစ်မက မနက်က မြို့ကို သွားတယ်။ ပွဲတော်ကို ပြန်လာမယ်လို့ ကတိပေးခဲ့တယ်။" / မယဉ်ဟာ နှစ်ငါးဆယ်လုံး စောင့်နေခဲ့တာ။
  - EN: "My sister went to town that morning. She promised she'd come back for the festival." / Ma Yin has been waiting for fifty years.
- **Audio:** `intro_story` (low). Ambience: river water, evening insects.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at dusk whose outer edges are fading into a water-damaged sepia old print with brown stains, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. On a misty path at the edge of a rural Myanmar village, a young village woman of about twenty with a gentle face, hair in a simple bun, plain cream blouse and checked longyi in slightly old-fashioned style, stands looking out towards the misty valley, holding a tortoiseshell hair comb against her chest. One step behind her stands a 34-year-old Myanmar woman, compact build, round calm face, warm brown skin, black hair in a low bun, a cream cardigan over a teal blouse, navy longyi, a black digital watch on her right wrist, watching her with sad understanding. Blue dusk, quiet grief. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: ghostly glowing effects, gore, religious symbols, photorealism, 3D render look, anime, chibi, big heads.
```

### 6.3 Zaw Min Htike (4)

#### ZAW_01: Nine years ago
- **Unlock:** Zaw chapter 1. **Style:** a grainy, slightly faded night photo (a memory nine years old: less faded than the festival prints).
- **Shot:** Night on the old road, from inside the van through the cracked windscreen. Headlights on the overgrown turnoff. A young man (Ko Thura), seen only from behind, walks into the trees holding a heavy torch, its beam aimed at a pale figure standing far off between the trunks (the figure is a blur). Zaw's hands grip the wheel in the foreground. (Zaw §3.)
- **Subtitles:**
  - MY: ကိုးနှစ်အရင်က လမ်းဟောင်းပေါ်မှာ။ / ကိုသူရ ဓာတ်မီးကိုင်ပြီး သစ်ပင်တွေကြားထဲ ဝင်သွားတယ်။ ပြန်မလာတော့ဘူး။
  - EN: Nine years ago, on the old road. / Ko Thura walked into the trees with the torch. He never came back.
- **Audio:** `night:tension` (low). Ambience: idling engine, crickets suddenly stopping.
- **Note:** Thura's look is not designed; he is shown from behind only. [OPEN]
- **Prompt:**
```text
Hand-painted digital illustration made to look like a grainy night photograph, slightly faded and soft like a memory from years ago, soft painterly realism, the same stylized look as a 2D game's painted art, 16:9 widescreen. Night on a narrow overgrown rural road in the hills, seen from inside an old van through a cracked windscreen. The headlights light a dark turnoff into tall trees. A young man seen only from behind, slim, in a plain shirt and longyi, walks into the trees holding a heavy black rubber torch with a yellow band, its beam pointing at a pale, blurred figure standing far away between the tree trunks. In the foreground, a broad man's sun-darkened hands grip the steering wheel tightly. Dread, loss. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: visible faces, gore, blood, monster, glowing eyes, dashboard text, photorealism, 3D render look, anime, extra fingers.
```

#### ZAW_02: Every path leads back
- **Unlock:** Zaw chapter 2. **Style:** modern photo.
- **Shot:** Midday. Zaw stands at a fork in a forest path, torch hanging from his hand, towel on his shoulder, sweat on his face. Both paths ahead curve, and through the trees at the end of **each** path the same village roofs are visible. Behind him, far off, the white van sits by the village entrance with its bonnet open. Mood: the navigator is lost. (Act 2.1, 2.3.)
- **Subtitles:**
  - MY: ကားက ဘာမှ မဖြစ်ဘူး။ ဒါပေမဲ့ စက်မနိုးဘူး။ / ဘယ်လမ်းကို လျှောက်လျှောက် ရွာထဲကိုပဲ ပြန်ရောက်တယ်။
  - EN: Nothing is wrong with the van. It still won't start. / Every path leads back to the village.
- **Audio:** `intro_story` (low). Ambience: cicadas, heat.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at hot midday, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. A 46-year-old Myanmar man, broad and thick-set with a slight belly, square face, heavy brows, light stubble, sun-darkened deep brown skin, short untidy black hair grey at the temples, faded red-brown checked shirt over a white vest with sleeves rolled up, khaki longyi tied high with a knot at the front, dark rubber slippers, a cream towel over his right shoulder, a heavy black rubber torch with a yellow band hanging from his left hand, stands sweating at a fork in a forest path. Both paths curve ahead, and at the end of each one, through the trees, the same wooden stilt-house roofs of the same village are visible. Confused, frightened expression. Dappled harsh sunlight. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: signposts, photorealism, 3D render look, anime, chibi, big head, extra fingers, comic stereotype.
```

#### ZAW_03: "Ko Zaw!"
- **Unlock:** Zaw chapter 3. **Style:** modern photo (night).
- **Shot:** Night at the forest edge. Zaw strains forward towards the dark trees, his torch beam cutting into fog. Two pairs of hands hold him back by the jacket and arm (one with an orange hi-vis sleeve, one with a cream cardigan sleeve). In the fog, just at the end of the beam, nothing, or almost nothing: a suggestion of a torch-shaped glint. (Act 3.1.)
- **Subtitles:**
  - MY: သစ်ပင်တွေကြားထဲက "ကိုဇော်!" လို့ ခေါ်သံ။ / ကိုသူရရဲ့ အသံ။
  - EN: From the trees: "Ko Zaw!" / Thura's voice.
- **Audio:** `night:hunt` layer briefly, then back to `night:tension`. Ambience: a far-off call (voice-over line, if recorded).
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. At the dark edge of a forest beside a rural Myanmar village, a 46-year-old Myanmar man, broad and thick-set, square face, heavy brows, light stubble, sun-darkened skin, short black hair grey at the temples, a worn olive-brown work jacket over a red-brown checked shirt, a cream towel over his right shoulder, strains forward towards the trees, shouting, his heavy black rubber torch with a yellow band cutting a bright beam into thick fog. Two pairs of hands hold him back by the jacket and arm: one hand in a navy sleeve with an orange hi-vis band, one in a cream cardigan sleeve. At the far end of the beam in the fog, only a faint small glint, as of another torch. Desperate, frightening mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: monster, gore, blood, visible ghost, photorealism, 3D render look, anime, chibi, big head, extra fingers.
```

#### ZAW_04: Among the lost
- **Unlock:** Zaw chapter 4. **Style:** faded old print with Zaw in colour.
- **Shot:** The replay: a faded sepia lane of festival decorations, faint still figures. Ko Thura (young, late twenties, seen in three-quarter profile with a soft face, unchanged from nine years ago, holding a torch identical to Zaw's) sits on a step, confused, as if he has been waiting one night. Zaw, in full colour, kneels before him, gripping his shoulder. (Act 3.4.)
- **Subtitles:**
  - MY: ပျောက်ဆုံးသူတွေကြားထဲမှာ ကိုသူရ။ / သူ့အတွက်တော့ တစ်ညပဲ ကြာသေးတယ်။
  - EN: Thura, among the lost. / To him, only one night has passed.
- **Audio:** `lost_spectator`.
- **Prompt:**
```text
Hand-painted digital illustration in which most of the image looks like a faded, water-damaged sepia photographic print with brown water stains and faint vertical scratches, but one man is painted in normal full colour, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen. A faded lane of a rural Myanmar village decorated with paper festival streamers, faint still villagers in the background with blurred faces. On a wooden step sits a slim young Myanmar man in his late twenties, plain shirt and longyi, in faded sepia tones, a heavy rubber torch in his lap, his expression confused and gentle, as if he has only waited one night. Kneeling in front of him in full colour, a 46-year-old Myanmar man, broad and thick-set, square face, heavy brows, light stubble, sun-darkened skin, short black hair grey at the temples, a worn olive-brown work jacket over a faded red-brown checked shirt, a cream towel over his right shoulder, grips the young man's shoulder, tears in his eyes. Reunion, grief and hope. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: gore, blood, glowing effects, monsters, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### 6.4 Su Lae Yee (4)

#### SU_01: 2:13 a.m.
- **Unlock:** Su Lae chapter 1. **Style:** modern photo.
- **Shot:** Night in a small field office. Su Lae leans close to a laptop and her rugged phone side by side; both show the same graph with a sharp repeating spike (abstract lines, no numbers). Behind her, a blurred supervisor waves a hand dismissively from a doorway. Mood: stubborn curiosity. (Su Lae §5, Act 1.1.)
- **Subtitles:**
  - MY: ညတိုင်း ၂ နာရီ ၁၃ မိနစ်မှာ အနှောင့်အယှက် လှိုင်းတစ်ခု ဝင်လာတယ်။ / "မှတ်ထားပြီး လျစ်လျူရှုလိုက်" တဲ့။ သူမ လျစ်လျူ မရှုဘူး။
  - EN: Every night at 2:13 a.m., the same interference. / "Log it and ignore it." She doesn't.
- **Audio:** `intro_story` (low). Ambience: computer fan, a faint radio hiss.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. A small cluttered technical field office at night, cables, spare parts and a fan. A 26-year-old Myanmar woman, athletic and upright, heart-shaped face, sharp eyes, medium-brown skin, black chin-length bob with a straight fringe, navy work jacket with orange hi-vis bands across the chest and sleeves and no logo, a headlamp around her neck, leans close to a laptop and a rugged phone with a cracked screen protector placed side by side; both screens show the same abstract glowing graph line with one sharp repeating spike. In the blurred doorway behind her, a middle-aged man waves a hand dismissively. Cool screen light on her determined face. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable screens, numbers, company logos, real telecom brand colours, photorealism, 3D render look, anime, chibi, big head, extra fingers.
```

#### SU_02: A loudspeaker with no power
- **Unlock:** Su Lae chapter 2. **Style:** modern photo (low angle).
- **Shot:** Day, low angle looking up at the old horn loudspeakers on the wooden pole in the square, against a bright sky. Su Lae stands at the base holding her signal meter up towards them, the meter's green screen spiking. A wire droops from the pole to the small village office. Kaung, behind her, films the pole with his gimbal. (Act 2.3–2.4.)
- **Subtitles:**
  - MY: အသံချဲ့စက်ဟောင်း။ ရွာမှာ လျှပ်စစ်မီး မရှိဘူး။ / ဒါပေမဲ့ သူမရဲ့ မီတာက လှိုင်းထွက်နေတယ်လို့ ပြနေတယ်။
  - EN: An old loudspeaker. There's no power in the village. / Yet her meter says it is transmitting.
- **Audio:** `intro_story` (low). Ambience: a faint electrical hum that shouldn't be there.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph in daylight, low angle looking up, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. In the square of a rural Myanmar village, old rusty horn loudspeakers are mounted on top of a tall weathered wooden pole against a bright pale sky, a sagging wire running from the pole to a small wooden office building. At the base of the pole, a 26-year-old Myanmar woman, athletic and upright, heart-shaped face, sharp eyes, medium-brown skin, black chin-length bob with a straight fringe, navy work jacket with orange hi-vis bands across the chest and sleeves and no logo, dark grey cargo trousers, brown safety boots, a brown canvas tool bag on her left hip, a headlamp around her neck, holds up a handheld signal meter whose small green screen shows a strong spike, frowning upward. Behind her, a lanky teenager in a bright yellow hoodie films the pole with a phone on a black gimbal. Puzzled, technical mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable screen, company logos, flags, religious symbols, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

#### SU_03: Nobody answers
- **Unlock:** Su Lae chapter 3. **Style:** modern photo (night).
- **Shot:** Night in the square, 2:13 a.m. The loudspeaker pole looms. On the ground at the base lies Kaung's phone on its gimbal, screen still glowing, recording, pointing up at the speakers. Su Lae stands over it in her headlamp beam, her own phone held up with no signal, mouth open, calling his name. Mist. (Act 3.1–3.2.)
- **Subtitles:**
  - MY: ၂ နာရီ ၁၃ မိနစ်။ အသံချဲ့စက်က နာမည်တွေ ဖတ်နေတယ်။ / ကောင်းခန့်ကို လှမ်းခေါ်တယ်။ ဘယ်သူမှ မထူးဘူး။
  - EN: 2:13 a.m. The loudspeaker reads out names. / She calls for Kaung. Nobody answers.
- **Audio:** `night:tension`. Diegetic: a crackling old announcer's voice reading names (unintelligible), stopping abruptly.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. The dark square of a rural Myanmar village in mist, the tall wooden pole with old horn loudspeakers looming above. On the muddy ground at the base lies a smartphone on a black handheld gimbal, its screen still glowing, pointing up at the loudspeakers. Standing over it, a 26-year-old Myanmar woman, heart-shaped face, medium-brown skin, black chin-length bob with a straight fringe, navy work jacket with orange hi-vis bands and no logo, a brown canvas tool bag on her left hip, a lit headlamp on her head casting a beam, holds up a rugged phone searching for signal and calls out in panic. Fear, loneliness. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable screens, people other than her, gore, monster, photorealism, 3D render look, anime, chibi, big head, extra fingers.
```

#### SU_04: Herself, up the pole
- **Unlock:** Su Lae chapter 4. **Style:** modern photo (night, low angle).
- **Shot:** Night, from behind Su Lae standing in the square looking up. At the top of the loudspeaker pole, a figure identical to her (bob, navy jacket with orange bands, headlamp) works on the speakers by headlamp light, calm, precise. Su Lae below holds her meter, whose screen is dead. (Act 3.3.)
- **Subtitles:**
  - MY: တိုင်ထိပ်မှာ ခေါင်းမီးနဲ့ အလုပ်လုပ်နေတဲ့ မိန်းကလေး။ / သူမကိုယ်တိုင်ပဲ။ သူမက အောက်မှာ ရပ်နေတုန်း။
  - EN: Someone at the top of the pole, working by headlamp. / Herself. While she stands below.
- **Audio:** `night:tension`.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night, low angle from behind a woman looking up, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. In the foreground, seen from behind, a 26-year-old Myanmar woman with a black chin-length bob, navy work jacket with orange hi-vis bands across the back and sleeves and no logo, a brown canvas tool bag on her left hip, a handheld signal meter with a dead black screen in her right hand, stares upward. At the top of a tall wooden pole with old horn loudspeakers, an identical woman with the same bob, the same navy jacket with orange bands and a lit headlamp on her head calmly repairs the speakers, her face hidden in the glare. Dark sky, mist below. Uncanny, quiet horror, not gory. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: gore, blood, glowing eyes, monster features, photorealism, 3D render look, anime, chibi, big heads.
```

### 6.5 Daw Khin Mya (5)

#### KHIN_01: The river bend
- **Unlock:** Daw Khin Mya chapter 1. **Style:** modern photo.
- **Shot:** Afternoon in the van, close on Daw Khin Mya at the front passenger window. Outside, the hills and a wide bend of the river valley. In her lap, both hands hold a small paper envelope (unmarked) very tightly. Her face is calm and her eyes are full. (Act 1.4.)
- **Subtitles:**
  - MY: ဒီတောင်တွေကို သူမ မှတ်မိတယ်။ ဒီမြစ်ကွေ့ကိုလည်း မှတ်မိတယ်။ / မှားမှာ ကြောက်လို့ ဘာမှ မပြောဘူး။
  - EN: She knows these hills. She knows this river bend. / She says nothing, afraid of being wrong.
- **Audio:** `intro_story` (low). Ambience: van engine, wind through a gap in the window.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph in warm afternoon light, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. Close shot inside an old van at the front passenger window. A 64-year-old Myanmar woman, small and slight but very upright, soft round face with laugh lines, light brown skin with pale yellow thanaka on both cheeks, grey hair in a neat bun on top with a gold-coloured comb, cream long-sleeved eingyi blouse, a dusty-rose shawl over both shoulders, reading glasses hanging on a cord, looks out of the window with a calm face and eyes full of tears. In her lap she holds a small plain paper envelope tightly in both hands. Outside the window, green hills and a wide bend of a river valley in golden light. Quiet, held-back emotion. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: writing on the envelope, pagodas on the hills, photorealism, 3D render look, anime, chibi, big head, extra fingers.
```

#### KHIN_02: "You came back for the festival!"
- **Unlock:** Daw Khin Mya chapter 2. **Style:** modern photo.
- **Shot:** Morning in a village lane. A 14-year-old girl (Mi Mi) with a ribbon in her hair runs up laughing, arms open, in simple old-fashioned village clothes. Daw Khin Mya stands frozen, one hand on her shawl, glasses fallen against her chest. Sunlight. Mood: joy and impossibility. (Act 2.2.)
- **Subtitles:**
  - MY: "ခင်မြ! ပွဲတော်ကို ပြန်လာတယ်နော်!" / မိမိ။ အသက် ဆယ့်လေးနှစ်။ နှစ်ငါးဆယ် အရင်ကအတိုင်း။
  - EN: "Khin Mya! You came back for the festival!" / Mi Mi. Fourteen. Exactly as she was fifty years ago.
- **Audio:** `intro_story` (low). Ambience: children's voices, a festival drum far off.
- **Note:** [OPEN] Mi Mi as 14 or as an old woman (Daw Khin Mya Q2). Drafted as 14.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph in bright morning light, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. A packed-earth lane between wooden stilt houses in a rural Myanmar village. A 14-year-old village girl with a round happy face, thanaka on her cheeks, black hair in a simple braid tied with a bright faded red ribbon, wearing a plain white blouse and a simple checked longyi in slightly old-fashioned style, runs towards the camera laughing with her arms open. Facing her, a 64-year-old Myanmar woman, small and very upright, soft round face with laugh lines, light brown skin with pale yellow thanaka, grey hair in a neat bun with a gold-coloured comb, cream eingyi blouse, long maroon htamein longyi with a gold wavy line near the hem, a dusty-rose shawl over both shoulders, reading glasses dropped on their cord against her chest, stands frozen in shock, one hand clutching her shawl. Joyful and impossible. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: ghostly glow, gore, religious symbols, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

#### KHIN_03: Two ribbons
- **Unlock:** Daw Khin Mya chapter 3. **Style:** faded old print.
- **Shot:** Fifty years ago, a riverbank in afternoon light. Two 14-year-old girls sit on the bank, tying ribbons in each other's hair, laughing. One is young Khin Mya (round face, already upright); the other is Mi Mi. Boats on the river behind. Faded and water-stained. (§3 background.)
- **Subtitles:**
  - MY: နှစ်ငါးဆယ်အရင်၊ ကျောင်းပိတ်ရက်။ / ပွဲတော်ကို အတူသွားမယ်လို့ ကတိပေးပြီး ဖဲကြိုးချင်း လဲခဲ့ကြတယ်။
  - EN: Fifty years ago, a school holiday. / Two friends swap ribbons and promise to go to the festival together.
- **Audio:** `intro_story` (low). Ambience: river, girls' laughter (faint, distant).
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged photographic print from about fifty years ago: washed-out sepia and cream tones, low contrast, soft focus, brown water stains and tide marks, faint vertical scratches, slightly stained edges, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen. Afternoon on a grassy riverbank in rural Myanmar, wooden boats on the river behind. Two 14-year-old village girls sit side by side laughing, tying ribbons into each other's hair. One has a soft round face and sits very upright; the other has a round happy face and a braid. Both wear plain blouses and simple longyi of fifty years ago, with thanaka on their cheeks. Warm, nostalgic, innocent mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: modern clothes, gore, religious symbols, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

#### KHIN_04: Someone checks, and believes
- **Unlock:** Daw Khin Mya chapter 4. **Style:** modern photo (night).
- **Shot:** Night in the record office by lantern light. Daw Khin Mya, glasses on, traces a line of old handwriting in a ledger with one finger. Beside her, Htet compares it with the notebook and his phone, nodding. The others (May Thu, Su Lae, Zaw, Kaung) stand around in shadow, listening. (Act 3.2.)
- **Subtitles:**
  - MY: နောက်ဆုံးတော့ သူမ အကုန်လုံး ပြောပြလိုက်တယ်။ / ထက်အောင်က မှတ်တမ်းတွေနဲ့ တိုက်စစ်ကြည့်တယ်။ ကိုက်ညီနေတယ်။
  - EN: She finally tells them everything. / Htet checks it against the records. It matches.
- **Audio:** `night:calm`.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night by warm lantern light, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. A small dusty village record office with wooden shelves of old ledgers. At a table, a 64-year-old Myanmar woman, small and upright, soft round face with laugh lines, pale yellow thanaka on both cheeks, grey hair in a neat bun with a gold-coloured comb, cream eingyi blouse, dusty-rose shawl, reading glasses on, traces a line of faded unreadable handwriting in an old open ledger with one finger. Beside her, a 28-year-old Myanmar man with a fringe, in an open olive-green field jacket and off-white T-shirt, a vintage film camera on his chest, compares it with a worn dark-green notebook, nodding seriously. Around them in the shadows listen a woman in a cream cardigan, a young woman in a navy work jacket with orange hi-vis bands, a broad man with a towel on his shoulder, and a lanky teenager in a bright yellow hoodie. Warm, serious, trusting mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable handwriting, religious objects, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

#### KHIN_05: This time she won't board
- **Unlock:** Daw Khin Mya chapter 5 **and** FEST_02 unlocked (spoiler gate: the morning boat). **Style:** faded old print with one hand in colour.
- **Shot:** The replay: a faded sepia jetty at early morning; a wooden boat waits with passengers (blurred). Daw Khin Mya, as she is now but drained of colour, stands on the jetty, turned away from the boat. Into the frame from the right reaches a hand in full colour with a cream cardigan sleeve and a black digital watch, taking hers. (Act 3.3; May Thu Act 3.5.)
- **Subtitles:**
  - MY: ပျောက်ဆုံးသူတွေကြားထဲမှာ ပွဲတော်နေ့ မနက်ကို ပြန်ရောက်နေတယ်။ ဒီတစ်ခါ လှေပေါ် မတက်ချင်တော့ဘူး။ / မေသူက သူမကို ပြန်လာခေါ်တယ်။
  - EN: Among the lost, it is festival morning again. This time she won't board the boat. / May Thu comes back for her.
- **Audio:** `lost_spectator`.
- **Prompt:**
```text
Hand-painted digital illustration in which most of the image looks like a faded, water-damaged sepia photographic print from about fifty years ago, with brown water stains and faint vertical scratches, but one reaching hand is painted in full natural colour, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen. Early morning at a small wooden jetty on a misty river in rural Myanmar; a long wooden boat waits with blurred passengers aboard. On the jetty stands a small upright 64-year-old Myanmar woman with a grey bun and a comb, an eingyi blouse, a longyi and a shawl, all in faded sepia, turned away from the boat. From the right edge of the frame reaches a woman's hand in full colour, warm brown skin, a cream cardigan sleeve and a black digital watch on the right wrist, taking the old woman's hand firmly. Rescue, tenderness. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: drowning, gore, blood, monsters, religious symbols, photorealism, 3D render look, anime, extra fingers, distorted hands.
```

### 6.6 Kaung Khant (5)

#### KAUNG_01: A real ghost video
- **Unlock:** Kaung chapter 1. **Style:** phone video still (selfie).
- **Shot:** Night in his bedroom in a Yangon apartment, a selfie video. Kaung grins into the camera; leaning into the frame next to him, his 12-year-old sister points at the lens, saying something bossy and excited. Posters on the wall are blurred colour shapes. Ring of a desk lamp. (Act 1.1.)
- **Subtitles:**
  - MY: "အစ်ကို၊ တကယ့် တစ္ဆေဗီဒီယို ယူခဲ့နော်။" / သူ့ဗီဒီယိုတွေကို အမြဲကြည့်တာ ညီမလေး တစ်ယောက်တည်းပဲ။
  - EN: "Bring back a real ghost video." / His little sister is the only one who always watches.
- **Audio:** `intro_story` (low). Ambience: city night, a TV next door.
- **Note:** his sister's name and look are [OPEN].
- **Prompt:**
```text
Hand-painted digital illustration made to look like a single frame from a smartphone selfie video at night: wide phone-lens perspective, slight motion blur, digital noise, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen, no on-screen interface or icons. A small bedroom in a city apartment, desk lamp light, wall posters as blurred colour shapes. A 19-year-old Myanmar man, lanky, youthful face with big expressive eyes and a big grin, medium-brown skin, black hair with a messy spiky fringe, oversized bright yellow hoodie with white drawstrings and the hood down, films himself. Leaning into the frame beside him, his 12-year-old sister with a round face, a ponytail and a school-style white blouse points excitedly at the lens. Playful, warm family mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable posters, brand logos, recording icons, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

#### KAUNG_02: Faces turned away
- **Unlock:** Kaung chapter 2. **Style:** phone video still.
- **Shot:** Day, the tea shop, filmed on Kaung's phone while walking. Every villager in the frame has turned their face away from the lens: shoulders, backs of heads, a raised hand. Only in the far background, slightly blurred, stands someone facing the camera who was not there when he filmed (a faint figure in faded clothes, face unclear). (Act 2.1–2.2.)
- **Subtitles:**
  - MY: ရွာသားတချို့က ကင်မရာကို မျက်နှာလွှဲကြတယ်။ / ညကျ ပြန်ကြည့်တော့ နောက်ခံမှာ အဲဒီတုန်းက မရှိခဲ့တဲ့ လူတွေ ပါနေတယ်။
  - EN: Some villagers turn their faces from the lens. / That night, his footage shows people in the background who weren't there.
- **Audio:** `intro_story` (low). Ambience: tea shop chatter that goes quiet.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a single frame from a smartphone video filmed while walking in daylight: wide phone-lens perspective, slight motion blur, digital noise, the same stylized painted look as a 2D game's art, 16:9 widescreen, no on-screen interface or icons. A small open village tea shop in rural Myanmar with low tables and stools. Every villager in the frame, in simple slightly old-fashioned village clothes, has turned their face away from the camera: backs of heads, turned shoulders, one raised hand blocking the lens. In the far background, slightly blurred, one faint figure in faded old-fashioned clothes stands facing the camera, face unclear and pale. Uneasy, intrusive mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: clear faces, gore, monster, recording icons, brand logos, photorealism, 3D render look, anime.
```

#### KAUNG_03: Where the river should be
- **Unlock:** Kaung chapter 3. **Style:** phone video still (high, wide).
- **Shot:** Late afternoon from a rooftop, phone held out wide. The whole village below: houses laid out in a long curve, jetty-like wooden steps leading down to a broad, dry, grassy hollow where a river would run. Kaung's sneaker and the roof edge in the corner. (Act 2.4.)
- **Subtitles:**
  - MY: အမိုးပေါ်က ကြည့်တော့ ရွာက မြစ်ကမ်းရွာ ပုံစံ။ / ဒါပေမဲ့ မြစ်ရှိရမယ့်နေရာမှာ ဘာမှ မရှိဘူး။
  - EN: From the roof, it's laid out like a river village. / But where the river should be, there's nothing.
- **Audio:** `intro_story` (low). Ambience: wind on the roof.
- **Note:** see §12: this conflicts with the map's River Path. Keep or cut after the owner decides.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a single frame from a smartphone video held out from a rooftop in late afternoon: wide phone-lens perspective, slight distortion at the edges, the same stylized painted look as a 2D game's art, 16:9 widescreen, no on-screen interface or icons. A high wide view over a small rural Myanmar village of wooden stilt houses with weathered thatch and timber roofs, laid out in a long curve, with old wooden steps and posts leading down to a broad, dry, grassy hollow where a river should flow but there is no water. Forested hills beyond, warm low light. In the bottom corner, the edge of the roof and a white running shoe with a red heel tab. Quiet, puzzling mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: pagodas, temples, religious symbols, brand logos, photorealism, 3D render look, anime.
```

#### KAUNG_04: Nobody can hear him
- **Unlock:** Kaung chapter 4. **Style:** faded old print with Kaung in colour.
- **Shot:** The replay at night. Kaung, in full colour, hood up, stands in a faded sepia lane, shouting, hands cupped. In the distance, also in colour but small, Su Lae's headlamp beam and other lantern lights search past him without turning. Faint festival figures stand still around him. (Act 3.1–3.2.)
- **Subtitles:**
  - MY: ပျောက်ဆုံးသူတွေကြားထဲကနေ သူ့ကို လိုက်ရှာနေကြတာကို မြင်နေရတယ်။ / အော်ခေါ်တယ်။ ဘယ်သူမှ မကြားဘူး။
  - EN: From among the lost, he watches them search for him. / He shouts. No one hears.
- **Audio:** `lost_spectator`.
- **Prompt:**
```text
Hand-painted digital illustration in which most of the image looks like a faded, water-damaged sepia photographic print from about fifty years ago at night, with brown water stains and faint vertical scratches, but some figures are painted in full colour, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen. A faded lane of a rural Myanmar village with paper festival streamers and faint, still villagers with blurred faces. In the centre, in full colour, a 19-year-old Myanmar man, tall and lanky, youthful face, medium-brown skin, an oversized bright yellow hoodie with the hood up and white drawstrings, black joggers, white running shoes with red heel tabs, cups his hands and shouts desperately. In the distance, small and in colour, a headlamp beam and a few lantern lights search through the lane, passing him by. Loneliness, fear of being forgotten. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: gore, blood, monsters, glowing eyes, brand logos, photorealism, 3D render look, anime, chibi, big head.
```

#### KAUNG_05: Not in his own footage
- **Unlock:** Kaung chapter 5. **Style:** phone video still (night footage).
- **Shot:** Night footage of the square from where Kaung stood: the travelers in their lights, the well, the pole. In the foreground, where the action camera should show his own arm, bag strap and feet, there is only ground and a faint wet footprint. Nothing of him at all. (Act 3.3–3.4.)
- **Subtitles:**
  - MY: အဲဒီညက ဗီဒီယိုထဲမှာ အားလုံး ပါတယ်။ သူတစ်ယောက်ပဲ မပါဘူး။ / ဒေါ်ခင်မြ: "အရင်ဆုံး သူတို့နာမည်ကို မေးပါ။"
  - EN: His footage from that night shows everyone. Except him. / Daw Khin Mya: "Ask their names first."
- **Audio:** `night:calm` → silence.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a single frame of night footage from a small chest-mounted action camera: very wide fisheye-like perspective, heavy digital noise, glare on lights, the same stylized painted look as a 2D game's art, 16:9 widescreen, no on-screen interface or icons. The dark square of a rural Myanmar village at night: a stone well, a tall pole with old horn loudspeakers, mist. In the middle distance, small figures stand in pools of light: a woman with a lit headlamp, a woman in a cream cardigan, a broad man with a torch, a small elderly woman in a shawl, a young man with a camera. In the foreground, where the camera wearer's own arms, bag strap and feet should be visible, there is only empty muddy ground with a single faint wet footprint. Unsettling absence. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: the camera wearer's body, hands, recording icons, timestamps, gore, photorealism, 3D render look, anime.
```

---

## 7. Sequence 4: THE LAST FESTIVAL NIGHT (9 fragments)

**What it is:** the CONFIRMED central mystery (`00_ENSEMBLE_OVERVIEW.md` §4.1–4.2) and the CONFIRMED grandfather beats (story draft §2), told as nine old photographs. All are **faded, water-damaged old prints** except FEST_09, which is the present.
**Shown:** in the Album, each as its own "fragment". When a new fragment unlocks after a match, it is shown once full screen on the results screen ("A fragment of the festival has surfaced"). Viewable in order as one sequence once several are unlocked.
**Unlock:** lore fragments collected across matches (thresholds in §2.2).
**Music:** `intro_story` for FEST_01–03 and 06–08; `lost_spectator` for FEST_04–05 and 09.
**Placeholders:** `[VILLAGE NAME]` (the village's original name is [OPEN]). The flood's year is [OPEN]: the text says only "about fifty years ago". Clothing era is described as "fifty years ago", without a decade.

---

### FEST_01: The river village
- **Unlock:** 3 lore fragments. **Style:** faded old print.
- **Shot:** Wide view of the village fifty years ago, by day, from across the river: stilt houses along a curving bank, wooden boats, people washing and carrying baskets, festival streamers being strung. The old building visible above the roofs. Full, lively, ordinary.
- **Subtitles:**
  - MY: လွန်ခဲ့တဲ့ နှစ်ငါးဆယ်လောက်က [VILLAGE NAME]။ / မြစ်ကမ်းပေါ်က ရွာလေး။ ပွဲတော်အတွက် ပြင်ဆင်နေကြတယ်။
  - EN: [VILLAGE NAME], about fifty years ago. / A river village, getting ready for its festival.
- **Audio:** `intro_story`. Ambience: river, oars, distant voices.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged photographic print from about fifty years ago: washed-out sepia and cream tones, low contrast, soft focus, brown water stains and tide marks, faint vertical scratches, slightly stained edges, the same stylized painted look as a 2D game's art, 16:9 widescreen. A wide daytime view across a river towards a lively small rural Myanmar village: wooden houses on stilts along a curving riverbank, long wooden boats pulled up on the bank, villagers in simple clothes of fifty years ago washing, carrying baskets on their heads and stringing paper festival streamers between posts. Above the roofs rises an old two-storey timber-and-brick building with a tall arched doorway. Forested hills behind. Peaceful, ordinary, full of life. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: pagodas, temples, monks, religious symbols, modern objects, photorealism, 3D render look, anime.
```

### FEST_02: The morning boat
- **Unlock:** 6 lore fragments. **Style:** faded old print. **Spoiler level:** high (the morning boat link, CONFIRMED).
- **Shot:** Festival morning at the jetty. A long wooden boat pulls away into mist. On board: a kind young man of about twenty who has stood up to give his seat in the shade to a feverish 14-year-old girl wrapped in a cloth; a young woman a few years older (Daw Aye Kyi) sitting with a basket, waving back. On the jetty, a 14-year-old girl with a ribbon in her braid (Mi Mi) waves goodbye. Gentle, ordinary; nobody knows.
- **Subtitles:**
  - MY: ပွဲတော်နေ့ မနက်၊ မြို့သွားလှေ။ / အဲဒီလှေပေါ်က ဘယ်သူမှ ရွာကို ပြန်မလာနိုင်ခဲ့ကြဘူး။
  - EN: Festival morning. The boat to town. / No one on that boat ever came back to the village.
- **Audio:** `intro_story`. Ambience: an oar, birds, a girl calling goodbye.
- **Note:** DECIDED (owner, 2026-12-11): the young grandfather has Htet's oval face and falling fringe, so players can recognize the family resemblance. He wears his own era's clothes (plain white shirt, checked longyi) and none of Htet's modern items.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged photographic print from about fifty years ago: washed-out sepia and cream tones, low contrast, soft focus, brown water stains and tide marks, faint vertical scratches, slightly stained edges, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen. Early morning mist on a river in rural Myanmar. A long wooden passenger boat pulls away from a small wooden jetty. On board, a kind slim young man of about twenty with an oval face and black hair with the fringe falling forward, in a plain white shirt and checked longyi, has stood up to give his seat in the shade of the boat's awning to a feverish 14-year-old girl wrapped in a cloth, who looks up at him gratefully. Near them, a young woman in her twenties with a basket on her lap waves back towards the village. On the jetty, a 14-year-old village girl with a ribbon in her braid waves goodbye. Gentle, ordinary, quietly heartbreaking. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: modern objects, religious symbols, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### FEST_03: The gathering photograph
- **Unlock:** 10 lore fragments. **Style:** faded old print (this is the missing photograph itself). **Spoiler level:** medium.
- **Shot:** Evening light. The whole village gathered in rows outside the old building, front row seated on mats and stools, children cross-legged in front, everyone in their best festival clothes, some smiling, some stiff. The tall arched doorway in the centre behind them. Faces are small and softened by water damage; one young man's place in the back row is noticeably empty (the grandfather went to town). Formal, proud, the last time everyone was together.
- **Subtitles:**
  - MY: ညနေစောင်းမှာ ရွာလုံးကျွတ် အဆောက်အဦဟောင်းရှေ့မှာ စုရုံးပြီး ဓာတ်ပုံရိုက်ကြတယ်။ / ဒါ နောက်ဆုံး အားလုံးစုံခဲ့တဲ့ ဓာတ်ပုံပဲ။
  - EN: That evening, the whole village gathers outside the old building for a photograph. / The last time everyone was together.
- **Audio:** `intro_story`. Ambience: a large-format shutter, a crowd murmur cut short.
- **Note:** the "unusual background detail" of the missing photograph (dossier §11.8) is [OPEN]. This prompt only shows the doorway.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged formal group photograph from about fifty years ago: washed-out sepia and cream tones, low contrast, soft focus, brown water stains and tide marks, faint vertical scratches, slightly stained and curled edges, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen. The whole population of a small rural Myanmar village, about forty people of all ages, gathered in rows in front of an old two-storey timber-and-brick building with a tall arched doorway in the centre. Elders seated on stools in the front row, adults standing behind, children sitting cross-legged on mats in front, everyone in their best simple festival clothes of fifty years ago, blouses, shirts, longyi and sashes, some smiling, some stiff and formal. Faces are small and softened by the damage. In the back row there is one noticeable empty gap. Proud, formal, tender, the last time everyone was together. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: monks, religious buildings, religious symbols, modern objects, clear detailed faces, photorealism, 3D render look, anime, chibi, big heads.
```

### FEST_04: Festival night
- **Unlock:** 15 lore fragments. **Style:** faded old print (night, with lantern bloom).
- **Shot:** Night. The square full of festival life: a simple bamboo stage with cloth curtains and lanterns, families on mats, children running, food stalls. In the small village office window, an announcer at an old microphone reads from a paper list; the loudspeakers on the pole above. The first drops of rain streak the image. Joyful, with a shadow coming.
- **Subtitles:**
  - MY: ပွဲတော်ည။ အသံချဲ့စက်က နာမည်တွေကို တစ်ယောက်ချင်း ဖတ်နေတယ်။ / မိုးစရွာလာတယ်။
  - EN: Festival night. The loudspeaker reads out names, one by one. / It starts to rain.
- **Audio:** `lost_spectator` (low) with a distant, warped festival song; ambience: crowd, rain beginning.
- **Note:** why the announcer reads names (prizes, donors, greetings) is [OPEN]. Keep the pwe stage generic, with no religious decoration ([CULTURAL REVIEW]).
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged night photograph from about fifty years ago: washed-out sepia and cream tones with soft glowing lantern bloom, low contrast, brown water stains, faint vertical scratches and streaks of rain, the same stylized painted look as a 2D game's art, 16:9 widescreen. Festival night in the square of a rural Myanmar village: a simple bamboo stage with cloth curtains and hanging lanterns, families sitting on woven mats, children running, small food stalls. Through the lit window of a small wooden office, a man at an old-fashioned microphone reads from a sheet of paper, and old horn loudspeakers stand on a tall wooden pole above. The first rain streaks across the scene. Joyful, with a coming shadow. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: religious decorations, pagodas, monks, readable paper, gore, photorealism, 3D render look, anime.
```

### FEST_05: The flood (non-graphic)
- **Unlock:** 20 lore fragments. **Style:** faded old print, heavily water-damaged. **Spoiler level:** medium. [CULTURAL REVIEW]: test with Burmese players; floods are real trauma (ensemble §4.1).
- **Shot:** No people. Night and rain. The empty festival stage, curtains soaked; mats and a dropped lantern on the ground; the river risen dark and fast at the edge of the square; the loudspeaker pole leaning. On the office table, the microphone and the announcer's paper list, the list unfinished, rain blowing in. The print itself is badly damaged: tide marks, a torn corner.
- **Subtitles:**
  - MY: ညသန်းခေါင်မှာ မြစ်ချိုင့်တစ်လျှောက် ရေနဲ့ မြေတွေ ပြိုဆင်းလာတယ်။ / ကြေညာသံက စာရင်း တစ်ဝက်မှာ ရပ်သွားတယ်။
  - EN: That night, water and earth came down the valley. / The announcement stopped halfway through the list.
- **Audio:** `lost_spectator`. Ambience: heavy rain, a deep rumble, then silence (no screams).
- **Prompt:**
```text
Hand-painted digital illustration made to look like a badly water-damaged night photograph from about fifty years ago: washed-out sepia and grey tones, heavy brown tide marks, blurred streaks, faint vertical scratches, one torn corner, the same stylized painted look as a 2D game's art, 16:9 widescreen. An empty village festival square at night in heavy rain, no people anywhere: a deserted bamboo stage with soaked cloth curtains, abandoned woven mats, a fallen lantern on the mud, a tall wooden pole with old horn loudspeakers leaning to one side, and at the edge of the square a dark swollen river risen high and fast. Through an open office window, an old microphone on a table beside a sheet of paper blowing in the rain. Sombre, respectful, quiet devastation, no suffering shown. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: people, bodies, drowning, injuries, gore, blood, readable paper, religious symbols, photorealism, 3D render look, anime.
```

### FEST_06: Almost no one to give it to
- **Unlock:** 26 lore fragments. **Style:** faded old print (red darkroom light turned sepia).
- **Shot:** A small town darkroom, weeks later. The travelling photographer, a man in his thirties with rolled sleeves, stands under a dim safelight holding a wet print of the gathering photograph, looking at it in grief. Prints hang drying on a line behind him. (CONFIRMED: the photographer developed the film and found almost no one to give it to.)
- **Subtitles:**
  - MY: မြို့က ဓာတ်ပုံဆရာက ဖလင်ကို ကူးတယ်။ / ဓာတ်ပုံပေးစရာ လူ မကျန်သလောက်ပဲ။
  - EN: In town, the photographer develops the film. / There is almost no one left to give it to.
- **Audio:** `intro_story`. Ambience: dripping water in trays.
- **Note:** the photographer's look is not designed. [OPEN]
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged photographic print from about fifty years ago: washed-out sepia tones with a faint reddish darkroom tint, low contrast, brown water stains, faint vertical scratches, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen. A small cramped photographic darkroom in a town, a dim safelight, developing trays, prints hanging on a line to dry. A Myanmar man in his thirties with short hair and a plain shirt with rolled sleeves stands holding a wet print of a large village group photograph in both hands, looking at it with quiet grief. Sombre, tender mood. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: clear faces in the prints, gore, religious objects, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### FEST_07: The young man who was in town
- **Unlock:** 32 lore fragments. **Style:** faded old print. **Spoiler level:** high (the Htet family link, CONFIRMED).
- **Shot:** A town tea shop by day, a little later. The photographer hands the print in a paper sleeve to the young man from the morning boat (about twenty, oval face, fringe falling forward), who sits very still, unable to look at it. On the table between them lies a 35 mm film camera (worn leather covering, leather strap). (CONFIRMED: the photographer tracked down the grandfather, they became friends, and he later gave him the camera.)
- **Subtitles:**
  - MY: သူ ရှာတွေ့တာက အဲဒီမနက် မြို့ကို ရောက်နေခဲ့တဲ့ လူငယ်တစ်ယောက်။ / ဓာတ်ပုံကို ပေးခဲ့တယ်။ နောက်ပိုင်းမှာ ကင်မရာကိုပါ ပေးခဲ့တယ်။
  - EN: He finds a young man who was in town that morning. / He gives him the photograph. Later, the camera.
- **Audio:** `intro_story`.
- **Note:** the camera's make and model are [OPEN]; keep it generic and identical to Htet's.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged photographic print from about fifty years ago: washed-out sepia and cream tones, low contrast, soft focus, brown water stains, faint vertical scratches, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen. A simple town tea shop by day, low tables. A Myanmar man in his thirties with short hair and a plain shirt with rolled sleeves holds out a photograph in a paper sleeve to a slim young man of about twenty with an oval face and black hair with the fringe falling forward, in a plain white shirt and checked longyi, who sits very still with his hands in his lap, unable to look at it, grief on his face. On the table between them lies a vintage 35mm film camera with worn leather covering and a brown leather strap. Quiet, sorrowful, the beginning of a friendship. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: brand names on the camera, readable signs, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### FEST_08: Missing pages
- **Unlock:** 38 lore fragments. **Style:** faded old print.
- **Shot:** A table in a temporary office in another town. An old village ledger lies open, its pages swollen with water, ink run, several pages torn out, loose sheets drying on a string. A clerk's hand holds a pen above a page, hesitating. Through the window, survivors with bundles waiting in a line (small, backs turned).
- **Subtitles:**
  - MY: မှတ်တမ်းတွေ ပျောက်တယ်။ နာမည်တွေ မှားရေးမိတယ်။ မိသားစုတွေက ပြောမပြကြတော့ဘူး။ / ပျောက်နေတဲ့ စာမျက်နှာတွေက ပျောက်နေတဲ့ လူတွေပဲ။
  - EN: Records were lost. Names were written down wrong. Families stopped talking. / Missing pages are missing people.
- **Audio:** `intro_story`. Ambience: paper turning, a clock.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a faded, water-damaged photographic print from about fifty years ago: washed-out sepia and cream tones, low contrast, soft focus, brown water stains, faint vertical scratches, the same stylized painted look as a 2D game's art, 16:9 widescreen. A plain wooden table in a temporary town office. An old handwritten village ledger lies open, its pages warped and swollen with water, the ink run into unreadable blurs, several pages torn out, loose sheets hanging to dry on a string. A clerk's hand holds a pen above a blank line, hesitating. Through the window behind, a line of small figures with cloth bundles waits with their backs turned. Sad, bureaucratic, quiet. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable handwriting, clear faces, gore, flags, official emblems, religious symbols, photorealism, 3D render look, anime.
```

### FEST_09: What Kyat Ywar is now
- **Unlock:** 45 lore fragments. **Style:** modern night photo where the subject is a faded print (the replay shown in the present). **Spoiler level:** high (what ကျတ် are).
- **Shot:** Present day, night. The overgrown valley with the ruined foundation and the lone doorway among trees. Over it, like a double exposure, the village stands again, faded sepia, lanterns lit, festival streamers, and the villagers gathered in rows as in FEST_03, waiting, their faces softened to blurs. Mist. Mood: sorrow more than terror.
- **Subtitles:**
  - MY: မှတ်မိပေးမယ့်သူ မရှိတဲ့ သူတွေက ဒီမှာ ကျန်ရစ်နေကြတယ်။ / ကျတ်ရွာက ပွဲတော်မတိုင်ခင်နေ့ကို အကြိမ်ကြိမ် ပြန်ရှင်သန်နေတယ်။
  - EN: Those whom no one remembers stay here. / Kyat Ywar lives the day before the festival, over and over.
- **Audio:** `lost_spectator`.
- **Prompt:**
```text
Hand-painted digital illustration like a double-exposed photograph at night, soft painterly realism with film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. Present day: an overgrown forest valley in the hills of Myanmar at night, a ruined stone foundation covered in roots and ferns, and a single old doorway still standing alone among the trees. Over it, as a faint double exposure in faded sepia with water stains and vertical scratches, the old village stands again: wooden stilt houses, lit lanterns, paper festival streamers, and rows of villagers in clothes of fifty years ago gathered in front of the doorway as if for a photograph, waiting, their faces softened to blurs. Mist between the trees. Sorrowful more than frightening. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: gore, blood, monsters, glowing eyes, skulls, religious symbols, photorealism, 3D render look, anime.
```

---

## 8. Sequence 5: EPILOGUE (6 images)

**What it is:** the CONFIRMED canon ending (`00_ENSEMBLE_OVERVIEW.md` §4.4) plus each character's **proposal** epilogue (Act 5 in each file).
**Unlock:** all 9 festival fragments and at least chapter 4 of every character (§2.2). Plays once automatically on the next visit to the main menu; then replayable from the Album.
**Music:** `ending_travelers_win` for EPI_01–EPI_04, then `credits` for EPI_05–EPI_06 and the credits roll.
**Kept open on purpose:** what is on the **last frame of Htet's roll** ([OPEN] in the ensemble §4.5 and story draft Q4). No image shows it.

### EPI_01: One frame left
- **Style:** viewfinder. **Canon:** CONFIRMED (Htet re-takes the gathering photograph; Daw Khin Mya keeps her promise; May Thu delivers the bundle; Kaung witnesses).
- **Shot:** Festival night, rain stopped. Through Htet's viewfinder: the villagers gathered in rows outside the old building, lanterns lit, as in FEST_03, faces soft but calm. In the front: Daw Khin Mya tying a faded ribbon into Mi Mi's braid; May Thu standing beside Ma Yin, who holds the tortoiseshell comb; at the edge, Kaung holding his phone down, recording audio only, listening. Everyone is looking towards the lens, waiting.
- **Subtitles:**
  - MY: ဓာတ်ပုံမရိုက်ခင် တစ်ယောက်ချင်းစီကို နာမည်မေးတယ်။ / ဖလင်မှာ တစ်ပုံပဲ ကျန်တော့တယ်။
  - EN: Before the shot, he asks each of them their name. / One frame left on the roll.
- **Audio:** `ending_travelers_win` begins softly. Ambience: names murmured, one by one (voice).
- **Prompt:**
```text
Hand-painted digital illustration made to look like the view through the viewfinder of an old 35mm film camera at night: soft dark vignette at the edges, a faint round focusing circle in the centre, warm lantern light, gentle grain, the same stylized painted look as a 2D game's character portraits, 16:9 widescreen, no numbers or markings. In front of an old two-storey timber-and-brick building with a tall doorway, villagers in festival clothes of fifty years ago stand gathered in rows under lanterns, faces soft and calm, waiting for a photograph. In the front: a 64-year-old Myanmar woman, small and upright, grey bun with a gold-coloured comb, thanaka on her cheeks, cream eingyi blouse, maroon htamein, dusty-rose shawl, gently ties a faded red ribbon into the braid of a 14-year-old village girl in a plain white blouse; beside them, a 34-year-old Myanmar woman with a low bun, a cream cardigan over a teal blouse and a black digital watch on her right wrist stands next to a young village woman of about twenty holding a tortoiseshell hair comb. At the edge, a lanky 19-year-old in a bright yellow hoodie holds his phone lowered, listening respectfully. Everyone looks towards the camera. Peaceful, solemn, hopeful. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: glowing ghosts, gore, religious symbols, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### EPI_02: The names, read aloud
- **Style:** modern photo (night, low angle). **Canon:** CONFIRMED (Su Lae brings the loudspeaker back to life so the names can be read). Who reads is [OPEN] (Su Lae Q4): the image shows Su Lae at the pole and the old microphone, with no one speaking in close-up.
- **Shot:** Low angle up the loudspeaker pole. Su Lae is clipped near the top, headlamp on, holding a cable connection together with both hands. From the van parked at the edge of the square, a cable runs to the pole (the van battery). Kaung stands guard at the base. Above, the old horns, and in the lantern light the rain-wet air seems to shimmer with sound. On the office windowsill, the old microphone, and May Thu's unfolded letter of names beside it (unreadable).
- **Subtitles:**
  - MY: နာမည်တွေကို ရွာတစ်ရွာလုံး ကြားအောင် ကျယ်ကျယ် ဖတ်တယ်။ / နှစ်ငါးဆယ်ကြာမှ ကြေညာချက် ပြီးဆုံးသွားတယ်။
  - EN: The names are read aloud, across the whole village. / After fifty years, the announcement is finished.
- **Audio:** `ending_travelers_win`. Diegetic: the old loudspeaker voice, clear for the first time.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at night, low angle looking up, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. A tall wet wooden pole with old horn loudspeakers in a rural Myanmar village square. Near the top, a 26-year-old Myanmar woman with a black chin-length bob, navy work jacket with orange hi-vis bands across the chest and sleeves and no logo, dark grey cargo trousers, brown safety boots, a brown canvas tool bag on her left hip and a lit headlamp on her head, braces against the pole holding a cable connection together with both hands, determined. A cable runs down the pole and across the mud to an old white minivan with its bonnet open at the edge of the square. At the base of the pole, a lanky teenager in a bright yellow hoodie with the hood down stands guard. On a nearby wooden windowsill rest an old-fashioned microphone and an unfolded old letter. Lantern light, rain-wet air shimmering. Triumphant, solemn. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable letter, company logos, lightning, gore, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### EPI_03: Dawn among the ruins
- **Style:** modern photo. **Canon:** CONFIRMED (at dawn the travelers stand among ruins; the dead are remembered; the village is quiet). Daw Khin Mya with the ribbon is from her proposal draft.
- **Shot:** Sunrise in the forest valley. The village is gone: foundations, roots, ferns. Only the old building's doorway stands. The travelers stand and sit among the ruins, exhausted, quiet: Htet with the camera lowered; Daw Khin Mya sitting on a stone holding a faded ribbon, calm; May Thu beside her; Su Lae sitting with her tool bag, Kaung leaning on her shoulder. Mist burning off in gold light.
- **Subtitles:**
  - MY: အရုဏ်တက်တော့ အပျက်အစီးတွေနဲ့ သစ်ပင်တွေပဲ ကျန်တော့တယ်။ / တံခါးပေါက် တစ်ခုပဲ မတ်တတ် ရပ်နေတယ်။
  - EN: At dawn there are only ruins and trees. / Only the doorway still stands.
- **Audio:** `ending_travelers_win`. Ambience: birdsong, very quiet.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph at sunrise, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. A forest valley in the hills of Myanmar where a village used to be: overgrown stone foundations, roots and ferns, tall trees, and one old doorway still standing alone. Golden mist burning off. Among the ruins, exhausted and quiet: a 28-year-old Myanmar man with a fringe in an open olive-green field jacket and off-white T-shirt, a vintage film camera lowered on its leather strap; a 64-year-old Myanmar woman with thanaka, a grey bun with a gold-coloured comb, cream eingyi blouse, maroon htamein and dusty-rose shawl, sitting on a stone holding a faded red ribbon, calm; a 34-year-old Myanmar woman with a low bun in a cream cardigan and teal blouse sitting beside her; a 26-year-old woman with a black bob in a navy work jacket with orange hi-vis bands sitting with a canvas tool bag, and a lanky 19-year-old in a bright yellow hoodie leaning his head on her shoulder. Peaceful, exhausted, healed. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: ghosts, gore, religious ruins, pagodas, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### EPI_04: The van starts
- **Style:** modern photo. **Canon:** CONFIRMED (Zaw finds his co-driver among the lost and drives him out before dawn; the old road is open). Thura in the passenger seat is from Zaw's draft.
- **Shot:** Morning on the old road, from the front of the van through the cracked windscreen. Zaw at the wheel, laughing and crying at once; Thura in the passenger seat (young, late twenties, same look as ZAW_04 but now in colour), reaching over to tap the steering wheel twice. Behind them, the others in the seats, asleep or smiling. The road ahead clear and sunlit.
- **Subtitles:**
  - MY: ကားက ပထမအကြိမ်မှာတင် စက်နိုးတယ်။ / ကိုသူရက စတီယာရင်ကို နှစ်ချက် ခေါက်တယ်။
  - EN: The van starts on the first try. / Thura taps the steering wheel twice.
- **Audio:** `ending_travelers_win` swells. Ambience: engine starting, two taps.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph in bright morning light, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. Seen from the front through the cracked windscreen of an old white minivan on a sunlit rural hill road. At the wheel, a 46-year-old Myanmar man, broad and thick-set, square face, heavy brows, light stubble, sun-darkened skin, short black hair grey at the temples, faded red-brown checked shirt over a white vest, a cream towel over his right shoulder, laughs with tears on his face. In the passenger seat, a slim young Myanmar man in his late twenties in a plain shirt reaches over smiling to tap the steering wheel twice. Behind them in the seats, other tired travelers sleep or smile: a yellow hoodie, a dusty-rose shawl, a cream cardigan, a navy jacket with orange bands, an olive-green jacket. Joyful, cathartic. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: licence plates, dashboard text, brand logos, religious charms, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### EPI_05: Afterwards (contact sheet)
- **Style:** a photographic contact sheet: six small frames on one strip-printed sheet, each a different modern snapshot. **Canon:** all six frames follow the **proposal** epilogues (Act 5 in each file). [ON PROPOSAL]
- **Shot (six frames, left to right, top to bottom):**
  1. May Thu at a simple grave in a cemetery garden, placing her hand on the stone.
  2. Zaw in the van with a teenage girl (his daughter, 17) in the passenger seat, a city skyline ahead.
  3. Su Lae at the top of a repaired tower at sunset, headlamp off, phone to her ear, smiling.
  4. Daw Khin Mya at her kitchen table with her son beside her, her diary open, his hand on her shoulder.
  5. Kaung on his bed showing his little sister something on his phone, both quiet.
  6. Htet and Thazin in red darkroom light, a print hanging on the line **turned away from the viewer** (the last frame stays [OPEN]).
- **Subtitles:**
  - MY: နောက်ပိုင်းမှာ… / ကတိတွေကို တည်ခဲ့ကြတယ်။ နာမည်တွေကို မှတ်ထားကြတယ်။
  - EN: Afterwards… / Promises were kept. Names were remembered.
- **Audio:** `credits` begins.
- **Note:** Thazin's look is not designed ([OPEN]); she is shown from behind or in silhouette.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a black photographic contact sheet holding six small colour photographs arranged in two rows of three, with thin dark borders and no edge markings, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted character portraits, 16:9 widescreen. Frame 1: a 34-year-old Myanmar woman with a low bun in a teal blouse and cream cardigan places her hand gently on a plain grave stone in a quiet green cemetery garden. Frame 2: a broad 46-year-old Myanmar man with greying temples and a cream towel on his shoulder drives an old white van, a 17-year-old girl smiling in the passenger seat, a city ahead. Frame 3: a 26-year-old Myanmar woman with a black bob in a navy work jacket with orange hi-vis bands stands on a repaired metal tower at sunset, smiling with a phone at her ear. Frame 4: a small 64-year-old Myanmar woman with thanaka and a grey bun with a gold-coloured comb in a dusty-rose shawl sits at a kitchen table with an open exercise book, a middle-aged man beside her with his hand on her shoulder. Frame 5: a lanky 19-year-old in a bright yellow hoodie sits on his bed quietly showing his 12-year-old sister something on his phone. Frame 6: in red darkroom light, a slim young man with a fringe and a young woman seen from behind look at a print hanging on a line that is turned away from the viewer. Warm, quiet aftermath. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable gravestone, readable screens, religious symbols, company logos, frame numbers, photorealism, 3D render look, anime, chibi, big heads, extra fingers.
```

### EPI_06: Back in its place
- **Style:** modern photo (close-up). **Canon:** the album beat is from Htet's proposal epilogue; the line is the grandfather's words (story draft Scene 3.4).
- **Shot:** Close-up of the grandfather's album, open on the page from HTET_01. The faded gathering photograph from FEST_03 now sits in the formerly empty slot. An old woman's hand (Htet's grandmother) and Htet's hand rest on either side of the page. Soft daylight from a window.
- **Subtitles:**
  - MY: ဓာတ်ပုံက သူ့နေရာကို ပြန်ရောက်သွားပြီ။ / "တစ်ယောက်ယောက်က သူတို့ကို မှတ်ထားပေးရမယ်။"
  - EN: The photograph is back in its place. / "Someone has to remember them."
- **Audio:** `credits`; the credits roll starts after this image.
- **Prompt:**
```text
Hand-painted digital illustration made to look like a modern colour photograph, close-up, soft daylight from a window, soft painterly realism with gentle film grain, the same stylized look as a 2D game's painted art, 16:9 widescreen. An old cloth-bound family photo album lies open on a wooden table. On the page, among small old black-and-white family photographs in photo corners, a faded, water-stained sepia group photograph of a whole village gathered in rows outside an old building with a tall doorway now sits in its slot, with a small blank paper label beneath. On one side of the page rests an elderly woman's wrinkled hand; on the other, a young man's hand with the cuff of an olive-green jacket. Peaceful, complete, gentle. Keep the bottom fifth of the image simple and darker. No text, no letters, no numbers, no logos, no readable signs, no watermark.
Avoid: readable labels, clear faces in the photographs, religious objects, photorealism, 3D render look, anime, extra fingers.
```

---

## 9. Spoiler map

Spoiler level: **0** none, **1** light (mood, public facts), **2** medium (a character's hidden information), **3** high (a key mystery answer). "Gate" = also needs that festival fragment first.

| Image | Reveals | Level | Gate |
|---|---|---|---|
| INTRO_01–11 | Public profiles; the van arrival; the radio song; a village not on the map | 0–1 | — |
| INTRO_12 | The rule that something can wear a traveler's face (a game rule, not a story answer) | 1 | — |
| MATCH_* / LOST_VIEW | Match events; that the lost see a faded festival replay | 1 | — |
| GHOST_WINS_B | The festival photograph exists and "keeps" people | 1 | — |
| HTET_01 | The missing numbered photograph in the album | 1 | — |
| HTET_02–03 | Records and the doorway change | 1 | — |
| HTET_04 | The copy of Su Lae (the rule as a story beat) | 1 | — |
| HTET_05 | The gathering photograph; Htet's grandfather was on the boat; link to Daw Khin Mya | 3 | FEST_02 + FEST_03 |
| MAY_01 | The bundle, Daw Aye Kyi, Ma Yin | 2 | — |
| MAY_02 | Ma Yin is young; the letter is a list of names | 2 | — |
| MAY_03 | May Thu and Zaw met nine years ago | 2 | — |
| MAY_04 | Daw Aye Kyi survived on the morning boat; Ma Yin is one of the dead | 3 | FEST_02 |
| ZAW_01 | Thura's disappearance | 2 | — |
| ZAW_02–03 | The van and paths; Thura's voice | 2 | — |
| ZAW_04 | Thura is alive among the lost | 3 | — |
| SU_01–02 | The 2:13 interference; the unpowered loudspeaker | 1–2 | — |
| SU_03 | Kaung is caught on night 1 | 2 | — |
| SU_04 | The copy of Su Lae | 1 | — |
| KHIN_01–02 | She knows the place; Mi Mi, unchanged | 2 | — |
| KHIN_03 | Her childhood visit and the promise | 2 | — |
| KHIN_04 | Her story matches the records | 2 | — |
| KHIN_05 | She was on the morning boat; May Thu rescues her | 3 | FEST_02 |
| KAUNG_01–03 | His sister; villagers turning away; the dry riverbed | 1 | — |
| KAUNG_04–05 | He is caught; he vanishes from his footage | 2 | — |
| FEST_01, 04, 06, 08 | The village's past, the festival night, the photographer, lost records | 2 | — |
| FEST_02 | The morning boat: grandfather, Khin Mya, Daw Aye Kyi | 3 | — |
| FEST_03 | The gathering photograph | 2 | — |
| FEST_05 | The flood | 2 | — |
| FEST_07 | The grandfather is the young man; the camera's origin | 3 | — |
| FEST_09 | What ကျတ် are; the village replays the day before the festival | 3 | — |
| EPI_01–06 | The canon ending and the epilogues | 3 | All of §2.2 |

**Order check:** FEST_02 (boat) unlocks at 6 fragments, before FEST_07 (grandfather) at 32 and FEST_09 at 45. HTET_05 contains the boat line ("He gave me his seat on the boat"), so it is gated on both FEST_02 and FEST_03. MAY_04 and KHIN_05 are gated on FEST_02.

---

## 10. Count table and production note

### 10.1 Counts

| Sequence | Images | Reusable every match? | Needs a character portrait composite? |
|---|---|---|---|
| Intro | 12 | No (once, plus Album) | No |
| Match framing | 10 | **Yes, all 10** | MATCH_BANISH, MATCH_CAUGHT (required); TRAVELERS_WIN_A, GHOST_WINS_B (optional) |
| Character stories | 27 (Htet 5, May Thu 4, Zaw 4, Su Lae 4, Daw Khin Mya 5, Kaung 5) | No | No |
| The Last Festival Night | 9 | No | No |
| Epilogue | 6 | No | No |
| **Total** | **64** | **10** | |

Plus, from other docs and **not counted here**: the 6 vote screen portraits (`sprite_spec_v0.1.md` §7) and one album page background for the Album UI.

### 10.2 Styles in use

| Style | Images |
|---|---|
| Modern photo | 40 |
| Faded old print (including part-faded, and ZAW_01's nine-year-old memory) | 15 |
| Phone video / action-camera still | 6 |
| Viewfinder | 3 |
| **Total** | **64** |

(Each image is counted once, under its main style. GHOST_WINS_A, MAY_04 are counted as modern; FEST_09, ZAW_04, KHIN_05, KAUNG_04 as old print.)

### 10.3 Suggested production order

1. **The six vote screen portraits** (sprite spec §7), so every later image has a face reference.
2. **Intro (INTRO_01–12)**, in order. It is the first thing every player sees, it is needed for the itch.io page and trailer, and it fixes the look of the van, the village and the old building for everything after it.
3. **Match framing (all 10).** Reused every match, so highest value per image. Make the plates, then test the portrait composite and the photo-fade shader in Godot.
4. **FEST_03 (the gathering photograph) and FEST_01.** They define the old-print style and the old building; many later images copy them.
5. **Character chapters 1–2 for all six** (12 images), so early unlocks exist for every character at launch.
6. **The rest of the festival fragments**, FEST_02, 04–09.
7. **Character chapters 3–5** (15 images).
8. **Epilogue (6).** Last, because it depends on the most open questions (§11).

**Minimum for a first playable release:** portraits + intro + match framing = 6 + 12 + 10 = 28 images. Character stories, festival fragments and the epilogue can ship in later updates; locked slots in the Album already show they exist.

### 10.4 Practical notes

- **Consistency:** generate each recurring place (the van, the square with the well and pole, the old building and its doorway) once as a "location reference" and reuse it as an image reference. The village must look like the same place across 64 images.
- **Hands and faces:** expect to fix hands, longyi folds, thanaka and the yellow hoodie's drawstrings by hand in Krita. Check that nobody's prop is on the wrong side (asymmetry matters for the ghost tells, sprite spec §2).
- **Text clean-up:** AI generators often add fake letters to signs, screens and papers. Paint them out; nothing in an image may be readable.
- **Licensing:** check the chosen free generator's terms for commercial use in a released game before production (the same open point as V2Fun in the 2D plan §11).
- **Album thumbnails:** export each image also at 480×270 for the Album grid.
- **Cultural review:** have Burmese reviewers check every image for clothing, thanaka, longyi tying, the festival stage and the flood images before release.

---

## 11. Open questions

1. **Village name:** the village's original name (`[VILLAGE NAME]` in FEST_01; also implied in Daw Khin Mya's radio news). Ensemble §9 Q6.
2. **Flood year:** only "about fifty years ago" is used. Ensemble §9 Q6. This also decides the clothing era for every old print.
3. **Clothing era of the villagers** in the present-day village by day: ordinary, or visibly fifty years old? Prompts say "slightly old-fashioned"; this is a strong design choice (it makes the village feel wrong from the first image).
4. **Regional town name, route and travel time** (`[REGIONAL TOWN]` in INTRO_05). Ensemble §5.
5. **The old building's doorway:** exact architecture and how it changes between photographs (dossier §16). Prompts use "arched by day, squared at night" as a placeholder.
6. **The unusual background detail** of the missing photograph (dossier §11.8).
7. **Last frame of Htet's roll** (ensemble §4.5, story draft Q4). EPI_05 keeps the print turned away.
8. **Whether the gathering photograph physically exists** or only its description (story draft §2 [OPEN]). EPI_06 and HTET_05 assume it exists.
9. **Unnamed and undesigned faces:** Thazin, Ko Thura, the festival photographer, young Daw Aye Kyi, Ma Yin, Mi Mi, Kaung's sister (name too), Zaw's daughter, Daw Khin Mya's son, Htet's grandmother, the village elder (gender open, story draft Q3), the record keeper.
10. **Ma Yin's age** in the village: young (as drafted) or her age now (May Thu Q4).
11. **Mi Mi's age** in the village: 14 (as drafted) or old (Daw Khin Mya Q2).
12. **Who reads the names** on the last night: Su Lae, the whole group, Daw Khin Mya for her own names, or Htet asking each villager (Su Lae Q4). EPI_01 and EPI_02 avoid choosing.
13. **Thura alive among the lost** (as drafted) or dead (Zaw Q2). ZAW_04 and EPI_04 depend on this.
14. **Is there a river now?** Kaung's draft says there is no river where it should be; the map has a River Path (see §12). KAUNG_03 and MATCH_CAUGHT depend on this.
15. **Why the announcer read names** on the festival night (FEST_04).
16. **Does Htet develop film in the village** (HTET_03), or are those phone photos?
17. **Music:** names of the night stems; whether a dedicated story/memory track is wanted for the Album viewer, or `intro_story` is reused.
18. **Unlock thresholds** (§2.2) and whether ghost matches count for the face worn: to be tuned in playtests.
19. **Age rating** (ensemble §9 Q8): decides how dark FEST_05, MATCH_CAUGHT and the copies may be.
20. **Delivery plan wording:** whether "animated shorts" in ensemble §7 is now replaced by these stills for the first release (see §12).

---

## 12. Story and design inconsistencies noticed in the docs (not fixed here)

1. **Delivery method.** `00_ENSEMBLE_OVERVIEW.md` §7 plans "animated shorts, one episode per character, made with the owner's Burmese video pipeline". `2D_FIRST_RELEASE_PLAN_v0.1.md` §7 says story is still images with text and "no cutscene animation for the first release". This storyboard follows the 2D plan; the stills could later become the base of the animated shorts.
2. **May Thu's pouch side.** `02_may_thu_kyaw.md` §11 says "pouch on the left hip". `character_designs_v0.2.html` says "left hip" in the props text but "pouch on her right hip" in the turnaround. `sprite_spec_v0.1.md` says "right hip". The prompts here follow the sprite spec. Matters for the left/right sprite rule and ghost tells.
3. **Flood decade implied.** `sprite_spec_v0.1.md` §7.7 ghost prompt says "faded **1970s** village festival clothes", which fixes the decade while the flood year is [OPEN]. This storyboard avoids the decade.
4. **Old dossier context.** `01_htet_aung_dossier_v0.1.md` §2 still says "4 travelers and 2 ghosts" and "stylized 3D, third-person". Superseded by `GAMEPLAY_RULES.md` (5 + 1) and the 2D plan, but the dossier was not updated.
5. **Q236 status.** The dossier says Q236 is unanswered and "do not assume the recommendation"; the ensemble timeline (§4.5) already places "Records (Htet Q236)" on Day 1, and the story draft proposes A → D → C → E. Consistent as a proposal, but the timeline reads as if settled.
6. **The river.** `06_kaung_khant.md` 2.4 says from the roof "there is no river where it should be", but the map (2D plan §5) has a dark River Path "the flood memory", and the ghost form has rising "river water". Is there a river in the present-day village or not?
7. **Who reads the names.** Ensemble §4.4: Su Lae restores the loudspeaker "so the names can be read". `04_su_lae_yee.md` 4.3: "She reads the names herself". `05_daw_khin_mya.md` 4.3: Daw Khin Mya speaks her aunt's and Mi Mi's names herself. Htet story 4.3: Htet asks each person their name and the loudspeaker carries them. Compatible if several people read, but not yet stated.
8. **The ribbons.** `05_daw_khin_mya.md` §4 says she has kept "Mi Mi's ribbon" for fifty years; 4.3 says she ties "Mi Mi's ribbon back in her friend's hair"; 4.4 says at dawn she holds "the other ribbon, Mi Mi's gift to her". If they swapped ribbons, the one she kept is Mi Mi's gift, so it is unclear which ribbon goes back in Mi Mi's hair and which she keeps. EPI_01 and EPI_03 show "a faded ribbon" without deciding.
9. **Night 1 timing.** Htet's Scene 3.2 has the real Su Lae "at the van with Zaw and Kaung" for an hour; on the same night Kaung slips away at 2:13 a.m. and is caught (Su Lae 3.2, Kaung 3.1). Workable if the copy is seen before 2:13, but the drafts don't say.
10. **"Six strangers."** `03_zaw_min_htike.md` 1.1 says "six strangers, one van", but Su Lae and Kaung are cousins and Zaw is the driver. A wording point only; the intro subtitles say "six travelers".
11. **No electricity, yet a loudspeaker.** `04_su_lae_yee.md` 2.4 says there is no electricity in the village; the festival night fifty years ago used the loudspeaker. Presumably a generator or battery then; worth one line in the lore.
12. **Daw Aye Kyi's origin.** May Thu §5 says the hospital lists a home township "in the same region"; the ensemble says she was on the morning boat and never went back. Consistent, but her age (she must be about 70+ at death) is never given, and her younger sister Ma Yin is "about twenty" in the village, which fixes Aye Kyi as slightly older than twenty in FEST_02.

