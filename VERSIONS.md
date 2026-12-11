# ကျတ်ရွာ (Kyat Ywar): versions

The game has two versions. **Both are kept.**

| Version | Status | Use |
|---|---|---|
| **2D** | **First release.** Decided 2026-12-11. | Being planned now |
| **3D** | **Kept safe for a later release.** Not edited for the 2D work. | Later |

---

## Shared by both versions (source of truth)

| File | What |
|---|---|
| `docs/characters/` | Story, cast, central mystery, every character's story |
| `docs/GAMEPLAY_RULES.md` | Match rules (camera-independent) |
| `playtest/` | Paper prototype kit (English and Burmese) |

A change here applies to **both** versions.

## 2D version (first release)

| File | What |
|---|---|
| `docs/2d/2D_FIRST_RELEASE_PLAN_v0.1.md` | Camera, lighting, map, pipeline, milestones, platform |
| `art/2d/sprite_spec_v0.1.md` | Sprite sizes, directions, animations, layers, Blender render setup, ready-to-paste 2D prompts |

The 2D version **reuses** the 3D character designs and the V2Fun 3D models as the source for its sprites. It reads them; it does not change them.

## 3D version (kept for later)

| File | What |
|---|---|
| `Downloads/Kyat_Ywar_Game_Design_Planning_v0.2.md` | The original 3D design plan (left unchanged in Downloads) |
| `Downloads/Kyat_Ywar_Zero_Budget_Development_Guide.md` | Original guide (left unchanged in Downloads) |
| `art/character_designs_v0.2.html` / `.pdf` | Character designs and turnarounds (current) |
| `art/character_designs_v0.1.html` / `.pdf` | Older design sheet. The `.pdf` is the true v0.1; the `.html` was partly edited later and is out of date. |
| `art/v2fun_3d_prompts_v0.1.md` | V2Fun 3D model prompts (also used to make the 2D sprites) |

**Backup:** `archive/3d_track_backup_2026-12-11.zip` (read-only) holds copies of all the files above, including the three original Downloads documents.

### Known issues in the 3D files (left as they are, fix when the 3D work resumes)
- `character_designs_v0.2`, May Thu's props text says the pouch is on her **left** hip, but the drawings and turnaround notes show her **right** hip. The 2D spec follows the drawings (right hip).
- `character_designs_v0.1.html` is out of date (see above).
- `character_designs_v0.2`, May Thu's animation note says "Revive animation". Since 2026-12-11 there is no revive in the game (`docs/ABILITIES_COMPARISON_v0.1.md`); it should become a rescue animation.
- `art/v2fun_3d_prompts_v0.1.md`, the ghost prompts say "1970s" clothes, which fixes the flood decade (still open). The 2D sprite spec now says "about fifty years ago".

## Rule for future work
- 2D work goes in the `docs/2d/` and `art/2d/` folders.
- 3D files are only edited when the 3D version is being worked on again.
- Changes to story, characters or rules go in the shared files.
