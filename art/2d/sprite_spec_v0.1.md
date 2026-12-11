# ကျတ်ရွာ (Kyat Ywar): 2D sprite spec v0.1

**Date:** 2026-12-11
**Status:** For the 2D first release (`docs/2d/2D_FIRST_RELEASE_PLAN_v0.1.md`). CONFIRMED 2026-12-11: sprites are rendered from the 3D models, in a top-down 3/4 view. Sizes, frame counts and other details are proposals.
**Source designs:** `art/character_designs_v0.2.pdf` (turnarounds, colours, heights). The 3D files stay unchanged and are reused here as the source for sprites.

---

## 1. Size and scale

| Setting | Value |
|---|---|
| Game base resolution | 1280×720 |
| Tile size | 64×64 px |
| Scale | **0.8 px per cm** of real height (after the 3/4 view foreshortening) |
| Frame canvas | 160×192 px per frame, feet at a fixed baseline 12 px from the bottom |
| Masters | Render at **2×** (320×384) and keep those files; ship 1× in the game |
| Format | PNG with transparency; a normal map PNG for each colour sheet |

| Character | Height | Sprite height (1×) |
|---|---|---|
| Kaung Khant | 176 cm | ~141 px |
| Htet Aung | 172 cm | ~138 px |
| Zaw Min Htike | 168 cm | ~134 px |
| Su Lae Yee | 160 cm | ~128 px |
| May Thu Kyaw | 157 cm | ~126 px |
| Daw Khin Mya | 150 cm | ~120 px |
| Ghost form | ~185 cm | ~148 px |

---

## 2. Directions

- **4 directions for the first release:** down (towards the camera), up, left, right. 8 directions later.
- **Left and right are rendered separately, not mirrored.** Several characters are asymmetric:
  - Zaw's towel is on the right shoulder.
  - Su Lae's tool bag is on the left hip and her meter in the right hand.
  - May Thu's pouch is on the right hip, her watch on the right wrist.
  - Kaung's phone is in the left hand.
  - Mirroring would move these to the wrong side, which also matters for spotting a ghost.

---

## 3. Animations (each direction)

| Animation | Frames | FPS | Loop | Notes |
|---|---|---|---|---|
| idle | 6 | 6 | yes | The character's personal idle (§5) |
| walk | 8 | 10 | yes | |
| run | 8 | 12 | yes | |
| interact | 6 | 10 | no | Search, open, repair objective |
| caught_struggle | 6 | 10 | yes | Being held by the ghost |
| lost | 8 | 8 | no | Fades like a water-damaged photo (can be a shader instead) |
| ability | 6–10 | 10 | no | The character's ability (§5) |

About **48–52 frames × 4 directions ≈ 200 frames per character.** Rendering from 3D makes this a few minutes per character, not weeks.

**Ghost form only:** idle_float (8), move (8), catch_hold (6, loop), transform_in (10), transform_out (10).

---

## 4. Layers (separate sprites)

Each character is a body sprite plus prop sprites on child nodes:

| Layer | Contents |
|---|---|
| Body | Character without props |
| Prop front / back | Each prop drawn in front of or behind the body depending on direction |
| Light | `PointLight2D` attached to the prop (torch, headlamp, flash, phone screen) |
| Tell detail | Small swappable parts used by ghost tells: watch face, camera light, meter screen |

---

## 5. Per-character sprite notes

| Character | Idle | Ability animation | Props as layers | Ghost tell in 2D |
|---|---|---|---|---|
| Htet Aung | Checks the film counter, frames a shot with his hands | Raises the camera, Flash (bright light burst) | Camera on strap | Film-advance not played |
| May Thu Kyaw | Checks her watch, adjusts the pouch strap | Rescue: pulls a teammate free from a catch hold with calm, practised hands (no revive in the game) | Pouch; watch face | Blank watch face |
| Zaw Min Htike | Taps twice on his thigh, wipes his face with the towel | Torch raised, beam sweep | Torch (cone light) | No double tap |
| Su Lae Yee | Taps the signal meter, rolls her shoulder | Quick repair (crouch, hands busy) | Tool bag; meter; headlamp (neck by day, head at night) | No screen flicker |
| Daw Khin Mya | Glasses on to read, off to look at people; smooths the shawl | Listening pose, head tilted, very still | Shoulder bag; glasses | Glasses stay on while talking |
| Kaung Khant | Films himself, bounces on his toes | Fast vault or sneak | Gimbal phone; action camera (red light); hood-up variant | Steady red light |

**Night variants:** May Thu with the cardigan, Zaw with the work jacket, Su Lae with the headlamp on her head, Kaung with the hood up (fear state). Render these as separate body sheets.

---

## 6. Render setup in Blender (main route)

1. Import the V2Fun model (GLB/FBX). Set the height in cm to match §1.
2. Rig with V2Fun auto-rig, or a free online animation library. Check the longyi and htamein don't clip through the legs while walking.
3. **Camera:** orthographic, tilted 45° down (3/4 view). One camera, the same for every character.
4. **Lighting:** flat and even (no strong shadows); the game adds its own light.
5. Rotate the character to 4 directions (0°, 90°, 180°, 270°).
6. Render each animation: a **colour pass** (transparent background) and a **normal pass** (for 2D lighting).
7. Pack frames into sheets, one sheet per animation per direction, with a free packer or a Blender script.
8. Optional: add a thin dark outline in Godot with a shader, so characters read well in the dark.

Free tools: Blender, Krita, Godot, LibreSprite (free) for touch-ups.

---

## 7. Ready-to-paste AI prompts (backup route and portraits)

Use these if the 3D route struggles, or to make the vote screen portraits. Each block is complete.

### 7.1 Htet Aung

**Sprite concept**
```text
2D game character sprite concept sheet, top-down three-quarter view seen from above at a 45 degree angle, the same character shown facing down, up, left and right, standing pose, same scale, clean stylized hand-painted look with soft shading and a thin dark outline, plain light grey background, no text, no logos. A 28-year-old Myanmar man, slim build, oval face, warm medium-brown skin, short black hair with the fringe falling forward. Open olive-green cotton field jacket with sleeves pushed up, off-white T-shirt, charcoal-grey trousers, worn brown leather shoes, a vintage film camera on a brown leather strap on his chest. Avoid: chibi, big head, photoreal, extra fingers, background scenery.
```

**Vote screen portrait**
```text
2D painted character portrait, head and shoulders, front view, soft painterly style with gentle film grain, like an old printed photograph, warm muted colours, plain dark background, no text. A 28-year-old Myanmar man with an oval face, attentive dark eyes, a dry half-smile, warm medium-brown skin and short black hair with the fringe falling forward. Olive-green field jacket over an off-white T-shirt, a brown leather camera strap across his chest.
```

### 7.2 May Thu Kyaw

**Sprite concept**
```text
2D game character sprite concept sheet, top-down three-quarter view seen from above at a 45 degree angle, the same character shown facing down, up, left and right, standing pose, same scale, clean stylized hand-painted look with soft shading and a thin dark outline, plain light grey background, no text, no logos. A 34-year-old Myanmar woman, compact build, round calm face, warm brown skin, black hair in a low bun at the nape with a teal hair tie. Fitted teal blouse, long narrow navy-blue htamein longyi with subtle horizontal bands, flat brown sandals, a black digital watch on her right wrist, a small khaki canvas pouch on a cross-body strap at her right hip. Avoid: chibi, big head, photoreal, extra fingers, background scenery.
```

**Vote screen portrait**
```text
2D painted character portrait, head and shoulders, front view, soft painterly style with gentle film grain, like an old printed photograph, warm muted colours, plain dark background, no text. A 34-year-old Myanmar woman with a round face, calm eyes, a small gentle smile, warm brown skin and black hair pulled into a low bun. Teal blouse with a cream cardigan over her shoulders, the strap of a canvas pouch across her chest.
```

### 7.3 Zaw Min Htike

**Sprite concept**
```text
2D game character sprite concept sheet, top-down three-quarter view seen from above at a 45 degree angle, the same character shown facing down, up, left and right, standing pose, same scale, clean stylized hand-painted look with soft shading and a thin dark outline, plain light grey background, no text, no logos. A 46-year-old Myanmar man, broad and thick-set with a slight belly, square face, heavy brows, light stubble, sun-darkened deep brown skin, short untidy black hair grey at the temples. Faded red-brown checked shirt over a white vest with sleeves rolled up, khaki longyi tied high with a knot at the front, dark rubber slippers, a cream towel over his right shoulder, a black rubber flashlight in his left hand. Dignified, not comic. Avoid: chibi, big head, photoreal, extra fingers, background scenery.
```

**Vote screen portrait**
```text
2D painted character portrait, head and shoulders, front view, soft painterly style with gentle film grain, like an old printed photograph, warm muted colours, plain dark background, no text. A 46-year-old Myanmar man with a square face, heavy brows, light stubble, sun-darkened skin and short black hair grey at the temples, a gruff but kind look. Faded red-brown checked shirt over a white vest, a cream towel over his right shoulder.
```

### 7.4 Su Lae Yee

**Sprite concept**
```text
2D game character sprite concept sheet, top-down three-quarter view seen from above at a 45 degree angle, the same character shown facing down, up, left and right, standing pose, same scale, clean stylized hand-painted look with soft shading and a thin dark outline, plain light grey background, no text, no logos. A 26-year-old Myanmar woman, athletic and upright, heart-shaped face, sharp eyes, medium-brown skin, black chin-length bob with a straight fringe. Navy work jacket with orange hi-vis bands across the chest and sleeves and an orange H shape on the back, dark grey cargo trousers, brown safety boots, a brown canvas tool bag on her left hip, a handheld signal meter with a green screen in her right hand, a headlamp around her neck. Fictional uniform. Avoid: chibi, big head, photoreal, extra fingers, background scenery.
```

**Vote screen portrait**
```text
2D painted character portrait, head and shoulders, front view, soft painterly style with gentle film grain, like an old printed photograph, warm muted colours, plain dark background, no text. A 26-year-old Myanmar woman with a heart-shaped face, sharp eyes, a confident half-smile, medium-brown skin and a black chin-length bob with a straight fringe. Navy work jacket with orange hi-vis bands, a headlamp hanging around her neck. No company logo.
```

### 7.5 Daw Khin Mya

**Sprite concept**
```text
2D game character sprite concept sheet, top-down three-quarter view seen from above at a 45 degree angle, the same character shown facing down, up, left and right, standing pose, same scale, clean stylized hand-painted look with soft shading and a thin dark outline, plain light grey background, no text, no logos. A 64-year-old Myanmar woman, small and slight but very upright, soft round face with laugh lines, light brown skin with pale yellow thanaka on both cheeks, grey hair in a neat bun on top with a gold-coloured comb. Cream long-sleeved eingyi blouse, long maroon htamein longyi with a simple gold wavy line near the hem, dark velvet slippers, a dusty-rose shawl over both shoulders covering her back to the hips, a woven green striped shoulder bag at her right hip. Respectful and dignified. Avoid: chibi, big head, photoreal, extra fingers, background scenery.
```

**Vote screen portrait**
```text
2D painted character portrait, head and shoulders, front view, soft painterly style with gentle film grain, like an old printed photograph, warm muted colours, plain dark background, no text. A 64-year-old Myanmar woman with a soft round face, fine laugh lines, kind but sharp eyes, pale yellow thanaka on both cheeks and grey hair in a neat bun with a gold-coloured comb. Cream eingyi blouse, a dusty-rose shawl over her shoulders, small reading glasses hanging on a cord. Respectful and dignified.
```

### 7.6 Kaung Khant

**Sprite concept**
```text
2D game character sprite concept sheet, top-down three-quarter view seen from above at a 45 degree angle, the same character shown facing down, up, left and right, standing pose, same scale, clean stylized hand-painted look with soft shading and a thin dark outline, plain light grey background, no text, no logos. A 19-year-old Myanmar man, tall, lanky and long-limbed, youthful face with big expressive eyes and a grin, medium-brown skin, black hair with a messy spiky fringe. Oversized bright yellow hoodie with white drawstrings and the hood down on his back, slim black joggers, white running shoes with red heel tabs, a smartphone on a black handheld gimbal in his left hand, a small black crossbody bag. No brand logos. Avoid: chibi, big head, photoreal, extra fingers, background scenery.
```

**Vote screen portrait**
```text
2D painted character portrait, head and shoulders, front view, soft painterly style with gentle film grain, like an old printed photograph, warm muted colours, plain dark background, no text. A 19-year-old Myanmar man with a youthful face, big expressive eyes, an easy grin, medium-brown skin and black hair with a messy spiky fringe. Oversized bright yellow hoodie with white drawstrings, hood down. No brand logos.
```

### 7.7 Ghost form

**Sprite concept**
```text
2D game character sprite concept sheet, top-down three-quarter view seen from above at a 45 degree angle, the same figure shown facing down, up, left and right, standing pose, same scale, clean stylized hand-painted look with soft shading, plain light grey background, no text. A very tall, very thin humanoid figure with slightly too-long arms and elongated hands, the head tilted forward and down, a smooth blank face with no features, long dark wet hair in thin strands. Faded village festival clothes from about fifty years ago: a pale cream blouse, a thin sash across the chest, a long longyi reaching the ground. Everything in faded sepia and beige tones like an old damaged photograph. Unsettling, not gory. Avoid: blood, gore, visible facial features, glowing eyes, monster, teeth, claws, background scenery.
```

The face blot, alpha fade, wobble, film scratches and upward drips are added with a Godot shader, as in the 3D plan.

---

## 8. Checklist for each character

- [ ] Sprite height matches §1.
- [ ] Left and right are rendered separately; props are on the correct side.
- [ ] All animations exist for all 4 directions.
- [ ] A normal map exists for every colour sheet.
- [ ] Props and tell details are separate layers.
- [ ] The character reads clearly in the dark at night with only a personal light.
- [ ] The silhouette is easy to tell apart from the others, especially May Thu and Daw Khin Mya.
- [ ] A Myanmar reviewer has checked the clothing details.
