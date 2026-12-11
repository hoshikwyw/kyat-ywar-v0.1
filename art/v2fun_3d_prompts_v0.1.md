# ကျတ်ရွာ (Kyat Ywar): V2Fun 3D generation prompts v0.1

Status: PROPOSAL. Built from `character_designs_v0.2` (colours, heights, outfits). Test one character first; if the style is off, change the same words in every prompt before generating the rest.

Every prompt below is **complete and ready to paste**: copy the whole code block.

## 1. How to use these on V2Fun

V2Fun supports **text-to-3D**, **image-to-3D**, and **multi-view (front / side / back) to 3D**, plus retopology, AI texturing, and auto-rigging. Each character has two prompts:

- **A. Image prompt (recommended):** paste it into V2Fun's image generator to get a front / side / back reference sheet. Then use "Generate Multi-View" (or upload the three views) → 3D model → smart retopology → auto-rig.
- **B. Text-to-3D prompt (fallback):** paste it straight into text-to-3D if the image route struggles.

Rules:
- **A-pose, empty hands** in every model. Kaung's raised phone arm is an animation, not the model pose.
- **Props are separate models** (section 4). They attach to hand, chest or hip bones in Godot. Bags, cameras, torches, glasses and headlamps are left out of the body prompts on purpose.
- The prompts use **colour words, not hex codes**, so the AI doesn't print stray text. The exact hex codes are in section 5 for texturing in Blender.
- Compare each result with and without "Optimize Prompt"; it may push the look towards realism.
- Download **GLB or FBX**. The budget is 8–12k triangles per character; decimate in Blender if needed.

---

## 2. Characters

### 2.1 Htet Aung (ထက်အောင်): 28, freelance photographer

**A. Image prompt**
```text
Character turnaround reference sheet: front view, left side view and back view of the same character side by side at the same scale. Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, full body, A-pose with arms 45 degrees down and empty open hands, standing straight, neutral expression, plain light grey background, even studio lighting. A 28-year-old Myanmar man, 172 cm tall, slim build with a slight forward lean. Oval face, attentive dark eyes, warm medium-brown skin. Short black hair, longer on top, with the fringe falling forward over his brow. He wears an open olive-green cotton field jacket with the sleeves pushed up to the forearms and a chest pocket with the corner of a dark-green notebook showing, an off-white crew-neck T-shirt, charcoal-grey straight trousers and worn brown leather shoes. The back of the jacket is plain with one vertical centre seam, and the hem reaches the upper thigh. Practical, slightly worn clothes, never flashy. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, bags or props fused to the body, dramatic lighting, background scenery.
```

**B. Text-to-3D prompt**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, neutral expression. A 28-year-old Myanmar man, 172 cm tall, slim build with a slight forward lean. Oval face, attentive dark eyes, warm medium-brown skin. Short black hair, longer on top, with the fringe falling forward over his brow. He wears an open olive-green cotton field jacket with the sleeves pushed up to the forearms and a chest pocket with the corner of a dark-green notebook showing, an off-white crew-neck T-shirt, charcoal-grey straight trousers and worn brown leather shoes. The back of the jacket is plain with one vertical centre seam, and the hem reaches the upper thigh. Practical, slightly worn clothes. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

---

### 2.2 May Thu Kyaw (မေသူကျော်): 34, nurse

**A. Image prompt (day)**
```text
Character turnaround reference sheet: front view, left side view and back view of the same character side by side at the same scale. Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, full body, A-pose with arms 45 degrees down and empty open hands, standing straight, neutral expression, plain light grey background, even studio lighting. A 34-year-old Myanmar woman, 157 cm tall, compact build, calm and steady posture with her weight centred. Round face, calm dark eyes, small mouth, warm brown skin. Black hair pulled tight into a low bun at the nape, held with a teal hair tie. She wears a fitted teal short-sleeved blouse, a long navy-blue htamein longyi that falls in a narrow column to her ankles with subtle lighter blue horizontal bands, and flat brown leather sandals. A cheap black digital watch with a pale green face on her right wrist. Neat and practical, nothing dangling. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, bags or props fused to the body, dramatic lighting, background scenery.
```

**B. Text-to-3D prompt (day)**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, neutral expression. A 34-year-old Myanmar woman, 157 cm tall, compact build, calm and steady posture. Round face, calm dark eyes, small mouth, warm brown skin. Black hair pulled tight into a low bun at the nape with a teal hair tie. She wears a fitted teal short-sleeved blouse, a long navy-blue htamein longyi falling in a narrow column to her ankles with subtle lighter blue horizontal bands, and flat brown leather sandals. A black digital watch on her right wrist. Neat and practical. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

**Night variant (text-to-3D)**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, neutral expression. A 34-year-old Myanmar woman, 157 cm tall, compact build, calm and steady posture. Round face, calm dark eyes, small mouth, warm brown skin. Black hair pulled tight into a low bun at the nape with a teal hair tie. She wears an open cream-coloured knit cardigan with long sleeves to the wrists over a fitted teal blouse, a long navy-blue htamein longyi falling in a narrow column to her ankles with subtle lighter blue horizontal bands, and flat brown leather sandals. A black digital watch on her right wrist. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

---

### 2.3 Zaw Min Htike (ဇော်မင်းထိုက်): 46, long-distance van driver

**A. Image prompt (day)**
```text
Character turnaround reference sheet: front view, left side view and back view of the same character side by side at the same scale. Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, full body, A-pose with arms 45 degrees down and empty open hands, standing straight, neutral expression, plain light grey background, even studio lighting. A 46-year-old Myanmar man, 168 cm tall, broad and thick-set build, deep chest, slight belly, strong forearms, slightly bowed shoulders. Square face, heavy low eyebrows, light stubble, sun-darkened deep brown skin. Short untidy black hair with grey at the temples. He wears a faded red-brown checked flannel shirt, open at the neck over a white vest, with the sleeves rolled to the elbows; a khaki longyi tied high at the waist with a visible knot at the front; and dark rubber slippers. A worn cream cotton towel is draped over his right shoulder, hanging down both his chest and his back. A dignified working man of the road, not a comic character. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, bags or props fused to the body, dramatic lighting, background scenery.
```

**B. Text-to-3D prompt (day)**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, neutral expression. A 46-year-old Myanmar man, 168 cm tall, broad and thick-set build, deep chest, slight belly, strong forearms, slightly bowed shoulders. Square face, heavy low eyebrows, light stubble, sun-darkened deep brown skin. Short untidy black hair with grey at the temples. He wears a faded red-brown checked flannel shirt open at the neck over a white vest, sleeves rolled to the elbows; a khaki longyi tied high with a visible knot at the front of the waist; and dark rubber slippers. A worn cream cotton towel draped over his right shoulder, hanging down his chest and back. Dignified working man. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

**Night variant (text-to-3D)**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, neutral expression. A 46-year-old Myanmar man, 168 cm tall, broad and thick-set build, deep chest, slight belly, slightly bowed shoulders. Square face, heavy low eyebrows, light stubble, sun-darkened deep brown skin. Short untidy black hair with grey at the temples. He wears a worn dark olive-grey canvas work jacket, open, over a faded red-brown checked shirt and a white vest; a khaki longyi tied high with a visible knot at the front; and dark rubber slippers. A worn cream cotton towel draped over his right shoulder, hanging down his chest and back. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

---

### 2.4 Su Lae Yee (စုလဲ့ရည်): 26, telecom tower technician

**A. Image prompt**
```text
Character turnaround reference sheet: front view, left side view and back view of the same character side by side at the same scale. Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, full body, A-pose with arms 45 degrees down and empty open hands, standing straight, neutral expression, plain light grey background, even studio lighting. A 26-year-old Myanmar woman, 160 cm tall, athletic, upright and quick. Heart-shaped face, sharp dark eyes, a confident look, medium-brown skin. Black chin-length bob haircut with a straight fringe. She wears a navy-blue zip-up work jacket with two bright orange hi-vis reflective bands across the chest and one orange band around each sleeve; on the back of the jacket the two horizontal orange bands are joined by two vertical orange strips, forming a large "H" shape. Dark grey cargo trousers with pockets on the side of each thigh, and brown leather safety boots. A fictional company uniform with no logos and no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, bags or props fused to the body, dramatic lighting, background scenery.
```

**B. Text-to-3D prompt**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, neutral expression. A 26-year-old Myanmar woman, 160 cm tall, athletic and upright. Heart-shaped face, sharp dark eyes, confident look, medium-brown skin. Black chin-length bob with a straight fringe. She wears a navy-blue zip-up work jacket with two bright orange hi-vis reflective bands across the chest and one around each sleeve; on the back, two vertical orange strips join the bands into a large H shape. Dark grey cargo trousers with thigh side pockets, and brown leather safety boots. Fictional uniform, no logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

---

### 2.5 Daw Khin Mya (ဒေါ်ခင်မြ): 64, retired primary-school teacher

**A. Image prompt**
```text
Character turnaround reference sheet: front view, left side view and back view of the same character side by side at the same scale. Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, full body, A-pose with arms 45 degrees down and empty open hands, standing straight, gentle neutral expression, plain light grey background, even studio lighting. A 64-year-old Myanmar woman, 150 cm tall, small and slight but with a very upright posture, like a teacher. Soft round face, fine laugh lines, kind but sharp dark eyes, light brown skin, with pale yellow thanaka paste on both cheeks. Grey hair in a neat bun on top of her head, held with a simple gold-coloured comb. She wears a cream traditional Myanmar eingyi blouse with long sleeves, a long maroon htamein longyi to the ankles with a simple gold wavy-line pattern near the hem, and dark velvet slippers. A dusty-rose shawl is draped over both shoulders and covers her back down to the hips, with a short fringe on its lower edge. Respectful and dignified. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, bags or props fused to the body, dramatic lighting, background scenery.
```

**B. Text-to-3D prompt**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, gentle neutral expression. A 64-year-old Myanmar woman, 150 cm tall, small and slight with a very upright posture. Soft round face, fine laugh lines, kind but sharp dark eyes, light brown skin, pale yellow thanaka paste on both cheeks. Grey hair in a neat bun on top of her head with a simple gold-coloured comb. She wears a cream long-sleeved Myanmar eingyi blouse, a long maroon htamein longyi to the ankles with a simple gold wavy-line pattern near the hem, and dark velvet slippers. A dusty-rose shawl over both shoulders covers her back to the hips, with a short fringe. Respectful and dignified. No logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

---

### 2.6 Kaung Khant (ကောင်းခန့်): 19, student and urbex vlogger

**A. Image prompt (hood down)**
```text
Character turnaround reference sheet: front view, left side view and back view of the same character side by side at the same scale. Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, full body, A-pose with arms 45 degrees down and empty open hands, standing straight, friendly expression with a small grin, plain light grey background, even studio lighting. A 19-year-old Myanmar man, 176 cm tall, lanky and long-limbed, youthful. Big expressive dark eyes, medium-brown skin. Black hair with a messy, slightly spiky fringe. He wears an oversized bright yellow pullover hoodie with white drawstrings and a front kangaroo pocket, the large hood down and lying on his upper back; slim black jogger trousers; and white running shoes with small red heel tabs. Current Yangon youth street style. No brand logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, bags or props fused to the body, dramatic lighting, background scenery.
```

**B. Text-to-3D prompt (hood down)**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, friendly expression with a small grin. A 19-year-old Myanmar man, 176 cm tall, lanky and long-limbed, youthful. Big expressive dark eyes, medium-brown skin. Black hair with a messy, slightly spiky fringe. He wears an oversized bright yellow pullover hoodie with white drawstrings and a front kangaroo pocket, the large hood down and lying on his upper back; slim black joggers; and white running shoes with small red heel tabs. Youth street style, no brand logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

**Hood-up variant, fear state (text-to-3D)**
```text
Stylized 3D game character, semi-realistic proportions with slightly simplified shapes, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms 45 degrees down and empty open hands, symmetrical, standing straight, nervous expression. A 19-year-old Myanmar man, 176 cm tall, lanky and long-limbed, youthful. Big expressive dark eyes, medium-brown skin. Black hair with a messy fringe showing under the hood. He wears an oversized bright yellow pullover hoodie with the hood pulled up over his head, white drawstrings and a front kangaroo pocket; slim black joggers; and white running shoes with small red heel tabs. No brand logos, no text. Avoid: anime chibi proportions, cartoon big head, photoreal skin pores, extra fingers, merged limbs, props fused to the body.
```

---

### 2.7 The ghost form (ကျတ်): shared by every ghost

V2Fun can't make the smear, fade, film scratches or upward drips. Those are a Godot shader. These prompts make a clean, solid base figure.

**A. Image prompt**
```text
Character turnaround reference sheet: front view, left side view and back view of the same character side by side at the same scale. Stylized 3D game character, clean hand-painted textures, soft matte materials, full body, A-pose with arms angled down and empty open hands, plain light grey background, even studio lighting. A very tall, very thin humanoid figure, 185 cm tall, with arms slightly too long and elongated hands and fingers. The head is tilted forward and down. A smooth, blank, featureless face with no eyes, no nose and no mouth. Long dark wet hair hanging in thin strands down the neck and back. It wears faded village festival clothes from the 1970s: a plain pale cream long-sleeved blouse, a thin sash crossing the chest diagonally from one shoulder to the opposite hip, and a long longyi reaching the ground. The whole figure is in faded sepia and beige tones, like an old damaged photograph. Unsettling and quiet, not gory. No text. Avoid: blood, wounds, gore, visible facial features, glowing eyes, horror-movie monster, teeth, claws, dramatic lighting, background scenery.
```

**B. Text-to-3D prompt**
```text
Stylized 3D game character, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, full body, A-pose with arms angled down and empty open hands, symmetrical. A very tall, very thin humanoid figure, 185 cm tall, with arms slightly too long and elongated hands and fingers. The head tilted forward and down. A smooth, blank, featureless face with no eyes, no nose and no mouth. Long dark wet hair in thin strands down the neck and back. Faded 1970s village festival clothes: a plain pale cream long-sleeved blouse, a thin sash crossing the chest diagonally, and a long longyi reaching the ground. Faded sepia and beige tones like an old photograph. Unsettling, not gory. Avoid: blood, wounds, gore, visible facial features, glowing eyes, monster, teeth, claws.
```

Engine effects added later in Godot: dark face blot (#241E17), alpha fade towards the feet, edge wobble, film scratches, upward water drips (#9FB3B0).

---

## 3. Optional: single-view prompt for image-to-3D

If V2Fun's image-to-3D works better from one front image than from a turnaround sheet, use the character's **A. Image prompt** but replace its first sentence (`Character turnaround reference sheet: ... same scale.`) with:

```text
Single character, front view, centred, whole body visible from head to feet.
```

---

## 4. Props (one model each, generate separately)

Each line is a complete prompt.

**Htet: film camera (chest bone)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A vintage 35 mm rangefinder film camera with worn black leather covering, a silver metal top plate, a round lens, small scratches and scuffs, and a repaired brown leather neck strap. No brand name, no logos, no text.
```

**Htet: notebook (chest pocket)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A small worn dark-green cloth-covered notebook, closed, with slightly frayed corners. No logos, no text.
```

**May Thu: first-aid pouch (hip)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A small khaki canvas first-aid pouch with a flap closure and a long cross-body strap, with two small hand-stitched initials on the flap. No red cross symbol, no logos, no text.
```

**Zaw: rubber torch (left hand)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A heavy black rubber flashlight, about 30 cm long, with a wide round lens head and one yellow band near the head, worn and scuffed. No logos, no text.
```

**Su Lae: tool bag (left hip)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A sturdy brown canvas tool bag with a long shoulder strap and a flap, with the handle of a metal wrench sticking out of the top. Worn work gear. No logos, no text.
```

**Su Lae: signal meter (right hand)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A rugged handheld signal meter with a dark grey rubber body, a small glowing green screen, a few buttons and a short antenna. No logos, no text.
```

**Su Lae: headlamp (neck / head)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A simple headlamp with a black elastic head band and one round white lamp at the front. No logos, no text.
```

**Daw Khin Mya: shoulder bag (right hip)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A small woven cloth shoulder bag in muted green with thin yellow horizontal stripes, a long shoulder strap, and a short fringe along the bottom edge, in a traditional Myanmar style. No logos, no text.
```

**Daw Khin Mya: reading glasses (hand / chest)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A pair of small round reading glasses with thin dark metal frames, attached to a thin cord. No logos, no text.
```

**Kaung: gimbal phone (left hand)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A black smartphone mounted horizontally on a black handheld three-axis gimbal stabiliser with a grip handle. No brand, no logos, no text.
```

**Kaung: action camera (chest strap)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A tiny black action camera with a strap clip on the back and a small red recording light on the front. No brand, no logos, no text.
```

**Kaung: crossbody bag (right hip)**
```text
Stylized 3D game prop, clean hand-painted textures, soft matte materials, low-poly friendly clean topology, single object centred on a plain light grey background. A small black nylon crossbody sling bag with a zip and an adjustable strap. No brand, no logos, no text.
```

---

## 5. Exact colours (for texture fixes in Blender)

| Character | Colours |
|---|---|
| Htet Aung | jacket #5E6B3A · tee #E9E4D6 · trousers #3A3A3F · strap #7A4E2D · notebook #2F4A35 · skin #B27B55 |
| May Thu Kyaw | blouse #3F7F7A · cardigan #EFE6D2 · longyi #2E3550 · pouch #A8946A · watch face #9FD3C7 · skin #C48C66 |
| Zaw Min Htike | shirt #8A4A35 · vest #EDEAE2 · longyi #8B7D5A · towel #D9D2BF · night jacket #4F4A3E · torch #2B2B2B / #E3B341 · skin #8E5A3C |
| Su Lae Yee | jacket #243556 · hi-vis #F07F1E · trousers #4A4A44 · tool bag #5A4632 · boots #3A2E24 · skin #B98060 |
| Daw Khin Mya | longyi #7B2F3A · blouse #F2EBDD · shawl #A0525B · gold #C9A24B · bag #6F7F5E · thanaka #E8D9A8 · skin #C29070 |
| Kaung Khant | hoodie #F2C230 · joggers #26262A · shoes #F2F2EE · red accents #CF3B32 · bag #2D2D30 · skin #A87050 |
| Ghost | blouse #D8CDB4 · skin #B8A98A · shadow #8C7A5B · face blot #241E17 · water #9FB3B0 |

## 6. Check before you keep a model

- [ ] Heights in Blender match: Kaung 176, Htet 172, Zaw 168, Su Lae 160, May Thu 157, Daw Khin Mya 150, ghost ~185 cm.
- [ ] All six look like the same game when placed side by side. Regenerate any that don't.
- [ ] Hands are empty and separate from the body; fingers are countable.
- [ ] Back details exist: Htet's seam, May's bun, Zaw's towel, Su Lae's "H", Daw Khin Mya's shawl, Kaung's hood.
- [ ] No logos or garbled text appear on clothes or props.
- [ ] Triangle count after retopology is ≤ 12k (decimate in Blender if not).
- [ ] A Myanmar reviewer has checked the longyi, eingyi, thanaka and hair comb before the models are final.
- [ ] V2Fun's terms allow commercial use of generated models before you use them in a released game.
