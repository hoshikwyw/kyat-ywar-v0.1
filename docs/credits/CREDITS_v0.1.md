# ကျတ်ရွာ (Kyat Ywar): credits text list

**Version:** 0.1
**Date:** 2026-12-11
**Status:** DRAFT. Every `[BRACKET]` is a placeholder for the owner to fill in. Burmese role names need review by a native speaker. The licence notices in §3 must be checked against the exact Godot version and fonts used in the release build.

How it's used: the credits screen (`art/2d/ui/credits/`) scrolls these sections in order over the photo album, with the "credits" music track (about 2 minutes). Section headers go on the header plate. Godot draws the text in Burmese and English.

---

## 1. Scrolling credits (in order)

### Title
> **ကျတ်ရွာ**
> Kyat Ywar

### Created by / ဖန်တီးသူ
> [OWNER NAME]

### Game design / ဂိမ်းဒီဇိုင်း
> [OWNER NAME]

### Story and characters / ဇာတ်လမ်းနှင့် ဇာတ်ကောင်များ
> [OWNER NAME]

### Programming / ပရိုဂရမ်ရေးသားခြင်း
> [NAME]

### Art / ပန်းချီနှင့် ပုံရိပ်
> Character design, sprites, portraits: [NAME]
> Village and interface art: [NAME]
> Story images: [NAME]

### Music and sound / ဂီတနှင့် အသံ
> Music: [NAME]
> Sound effects: [NAME]

### Voices / အသံသရုပ်ဆောင်များ
> Htet Aung (ထက်အောင်): [VOICE ACTOR]
> May Thu Kyaw (မေသူကျော်): [VOICE ACTOR]
> Zaw Min Htike (ဇော်မင်းထိုက်): [VOICE ACTOR]
> Su Lae Yee (စုလဲ့ရည်): [VOICE ACTOR]
> Daw Khin Mya (ဒေါ်ခင်မြ): [VOICE ACTOR]
> Kaung Khant (ကောင်းခန့်): [VOICE ACTOR]

### Burmese language and cultural review / မြန်မာဘာသာနှင့် ယဉ်ကျေးမှု စိစစ်သူများ
> [NAME]
> [NAME]

### Translation / ဘာသာပြန်
> [NAME]

### Playtesters / စမ်းသပ်ကစားသူများ
> [NAME], [NAME], [NAME], ...
> (Everyone who played the paper prototype)

### Special thanks / အထူးကျေးဇူးတင်ပါသည်
> [FAMILY / FRIENDS]
> Everyone who lent their voice, their evenings and their memories.

### Made with free tools / အခမဲ့ ကိရိယာများဖြင့် ဖန်တီးထားပါသည်
> Godot Engine
> Blender
> Krita
> [LibreSprite / Pixelorama, if used]
> Node.js and FFmpeg (used to create the sound effects and music)
> [Mixamo, if used for animations]
> [V2Fun, if used for character models]

### Fonts / ဖောင့်များ
> Noto Sans Myanmar, copyright 2022 The Noto Project Authors, licensed under the SIL Open Font License 1.1
> Noto Sans, copyright 2022 The Noto Project Authors, licensed under the SIL Open Font License 1.1
> (Chosen in milestone 7; the licence texts ship with the game: game/assets/fonts/OFL-*.txt, and the licenses folder of the Windows build.)

### Closing line (over the final group photo)
> ဒီရွာကို မမေ့ကြပါနဲ့။
> Don't forget this village.

*(Closing line CONFIRMED 2026-12-11; the Burmese wording needs native review.)*

### Final line
> © [YEAR] [OWNER NAME or studio name]. All rights reserved.
> This is a work of fiction. The village, its people and its events are imaginary. Any resemblance to real places, persons or events is coincidental.

---

## 2. Rules for the credits

- **Ask everyone** how they want to be credited: real name, nickname, or not at all. Some people may not want their name public.
- **Voice actors and reviewers** sign a short note (even a message) agreeing that their voice and name can be used in the released game.
- **Test voices are not credited.** The Microsoft text-to-speech test voices are for testing only and must be removed before release. If any are still in the build, the release is not ready.
- **Don't credit tools you didn't use** in the final build. Remove lines in "Made with free tools" that don't apply.

---

## 3. Licence notices (required, in a "Licences" page or at the end of the credits)

These are legal notices. Put them on a separate **Licences** screen, reachable from **both** the credits screen and Settings (CONFIRMED 2026-12-11). Check them against the exact versions in the release build.

### 3.1 Godot Engine (MIT licence), required

> This game uses Godot Engine, available under the following license:
>
> Copyright (c) 2014-present Godot Engine contributors.
> Copyright (c) 2007-2014 Juan Linietsky, Ariel Manzur.
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Copy the exact text from the `LICENSE.txt` of the Godot version you export with. Godot can also produce it from code (`Engine.get_license_text()`).

### 3.2 Third-party parts inside Godot

Godot's "Complying with licenses" page lists the parts that need their own notice. The ones that usually apply to an exported game:
- **FreeType** (font rendering): "Portions of this software are copyright © [YEAR] The FreeType Project (www.freetype.org). All rights reserved."
- **ENet** (networking, which our multiplayer uses): MIT-style licence notice.
- **mbedTLS** (encryption): Apache 2.0 licence notice.

A simple way to cover all of them: show the full list from Godot's built-in licence info (`Engine.get_copyright_info()` and `Engine.get_license_info()`) on the Licences screen. Check the current Godot docs page "Complying with licenses" for your version before release.

### 3.3 Fonts

- **SIL Open Font License (OFL) fonts** (Noto Sans Myanmar, Padauk, etc.): if the font file is **shipped inside the game** (for Godot to draw the text), include the font's copyright notice and the OFL licence text.
- If a font is only used to make the logo **image**, a credit is polite but not required.
- **Microsoft "Myanmar Text"** must **not** be shipped inside the game; its licence doesn't allow redistribution. Use an OFL Myanmar font for in-game text.

### 3.4 Other tools

- **Blender, Krita, Node.js, FFmpeg:** used only to **make** assets, not shipped in the game, so no notice is required. Thanking them in "Made with free tools" is optional.
- **Mixamo animations** (if used): Adobe's terms allow use in games without credit; check the current terms.
- **V2Fun / other AI tools** (if used): check their terms for commercial use and any credit requirement before release.

---

## 4. AI-generated content disclosure (for the store page)

itch.io asks creators to say whether a game uses generative AI. Steam asks too, if you publish there later. Keep a simple record now, so it's easy to answer honestly at release:

| Asset type | Made with AI? | Tool | Notes |
|---|---|---|---|
| Character models / sprites | [YES / NO] | [e.g. V2Fun, local sprite kit] | |
| Portraits, story images | [YES / NO] | | |
| Music and sound effects | No (synthesised from code) | Node.js + FFmpeg | |
| Voices | [Real actors] | | Test TTS voices removed before release |
| Writing and translation | [YES / NO] | | Reviewed by [NAME] |

### Suno AI: free plan not allowed for this game (checked 2026-12-11)

Checked against Suno's own pricing, help and terms pages on 2026-12-11. Re-check before use, because Suno's terms change often (new terms took effect 2026-09-03).

- **Never use songs made on Suno's free plan in the game**, not even as drafts you might keep. Free-plan songs are "only intended for personal, non-commercial use", and Suno keeps ownership of them.
- **Upgrading later does not make free-plan songs usable.** Subscribing "does not give you retroactive commercial use licensing" for songs made before.
- **If a Suno track is ever really needed:** subscribe to **Pro** (about $10 for one month), generate and **download** the exact tracks while subscribed (commercial rights only cover permitted downloads made on a paid plan), keep a record of the download dates and account, then cancel. The rights for those downloads stay after cancelling.
- **Caveats even on Pro:** Suno makes "no representation or warranty… that any copyright will vest in any Output"; other users may receive similar output; remixes are non-commercial only. Disclose AI music on the itch.io page and in the table above.
- **Not for voice lines:** Suno makes songs (its "Speech" beta makes speech over music), not consistent short character lines. Voices stay as real recordings (`docs/voice/voice_lines_v0.1.md`).
- **Current plan:** the soundtrack in `audio/music/` is synthesised from code (original, $0, no licence issues). Use Suno Pro only to replace a single track that playtesters find too weak.

Sources: suno.com/pricing; help.suno.com articles 9601601, 2416769, 2425729, 9601985; suno.com/terms (revised 2026-08-10).

---

## 5. Decisions

The owner accepted the recommendations on 2026-12-11.

| # | Question | Decision |
|---|---|---|
| 1 | Closing line | ✅ **CONFIRMED:** keep "ဒီရွာကို မမေ့ကြပါနဲ့။ / Don't forget this village." (Burmese wording still needs native review.) |
| 2 | Languages | ✅ **CONFIRMED:** **both**, Burmese first, English below each line. |
| 3 | Licences page | ✅ **CONFIRMED:** in **both** places: a button on the credits screen and an entry in Settings. |

Still open:
- **The name to credit for the owner** (real name, a studio name, or both). This is a personal choice, so there was no recommendation. It stays as `[OWNER NAME]` until the owner decides.
