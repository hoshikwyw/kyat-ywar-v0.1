# ကျတ်ရွာ (Kyat Ywar): ability options side by side

**Date:** 2026-12-11
**Status:** ✅ **DECIDED 2026-12-11.** The owner accepted every recommendation: Q1 A (no revive), Q2 A (define "shaken"), and the recommendation column for each character. The files in §3 were updated the same day. The abilities themselves stay proposals for playtesting.

Sources compared:
- **Character files** (`docs/characters/02`–`06`): 1 passive + 3 active options per character (choose 1 active per match). All PROPOSALS.
- **Cast overview** (`docs/characters/00_ENSEMBLE_OVERVIEW.md`): the same themes in short form, plus Htet's set.
- **Paper kit** (`playtest/paper_prototype_kit_v0.1.html`): **one** simplified ability per character, for paper testing.
- **Gameplay rules** (`docs/GAMEPLAY_RULES.md`): CONFIRMED core rules. Mentions Htet's Flash, Zaw's Headlights and May Thu's kit as ways to break a catch.

---

## 1. Two rule questions first (they affect several characters)

### Q1. Revive: does it exist?
The confirmed rules have no revive: a completed catch makes the traveler one of "the lost" for the rest of the match. May Thu's "Steady hands" (faster revive) and the voice script's "revived" lines assume a revive.

| Option | What it means | Effect |
|---|---|---|
| **A. No revive (recommended)** | Keep the confirmed rule. "Help" means breaking a catch **while it's happening** (the hold), not bringing someone back. May Thu's ability becomes faster rescue (§2). | Matches the confirmed rules and the balance walk-through. Every catch matters. Simple. |
| B. Add a "downed" state | A completed catch first leaves the traveler downed for N seconds; a teammate can revive them before they become lost. | Big rules change. Breaks the balance walk-through (one catch per night becomes softer), adds UI and animation work. |

### Q2. "Shaken": does it exist?
May Thu's passive and "Calm", and Daw Khin Mya's "Calming presence", use a "shaken" status. The rules never define it.

| Option | What it means | Effect |
|---|---|---|
| **A. Define a simple "shaken" status (recommended)** | A traveler becomes shaken for about 20 s after breaking free from a catch or seeing a catch happen nearby: interactions are slower and their light flickers. Purely a small slow-down; never shows anyone's team. | Gives May Thu and Daw Khin Mya a clear support role. Cheap to build (a timer, a light flicker, a slower interaction speed). |
| B. Drop "shaken" | Replace Calm and Calming presence with other options. | Less to build, but May Thu and Daw Khin Mya lose most of their identity. |

---

## 2. Character by character

Legend: **C** = character file, **O** = cast overview, **P** = paper kit. The recommended choice is in the last column.

### Htet Aung
| | Docs say | Conflict | Recommendation |
|---|---|---|---|
| Passive | O: **Field notes** (auto-logs a clue's time and place) | His dossier says abilities are "undecided"; the overview and the rules already use these | Keep **Field notes** |
| Actives | O: **Before & After** · **Flash** · **Develop** (show one photo during the day) | Same | Keep all three as the proposal set |
| Paper | P: Before & After | None | Keep |
| Note | The rules already name **Flash** as a way to break a catch | | Flash: a short bright burst that breaks a hold and blinds the ghost for a moment |

Mark the dossier's "undecided" as superseded by the overview set (a status note only).

### May Thu Kyaw
| | Docs say | Conflict | Recommendation |
|---|---|---|---|
| Passive | C/O: **Triage awareness** (sees teammates' condition at a distance) | None | Keep. Conditions: unharmed / shaken / being caught / lost |
| Active 1 | C: **Steady hands** = faster revive | No revive exists (Q1) | **Steady hands = she breaks a catch hold much faster** when rescuing a teammate |
| Active 2 | C: **Calm** (removes shaken) | Needs Q2 | Keep (with Q2 A) |
| Active 3 | C: **First-aid kit** (protects a teammate from one catch attempt) | None | Keep |
| Paper | P: "Steady Hands" = first catch attempt at her location fails, once per match | Name clash: this is really the **First-aid kit** | **Rename the paper card to "First-aid Kit"**; keep its effect |

### Zaw Min Htike
| | Docs say | Conflict | Recommendation |
|---|---|---|---|
| Passive | C/O: **Route sense** (always knows landmark directions in dark or fog) | P uses "Route Sense" as an active move | Keep as the **passive** |
| Active 1 | C: **Second wind** (sprint burst); O calls it "Sprint stamina" | Two names | Use **Second wind** (the 2D plan, voice script and his double-tap tell already use it) |
| Active 2 | C: **Shortcut** | None | Keep |
| Active 3 | C/rules: **Headlights** (Thura's torch lights a path, slows a ghost in the beam) | None | Keep |
| Paper | P: "Route Sense" = move up to 2 steps, once per night | Name clash: this is really a sprint | **Rename the paper card to "Second Wind"**; keep its effect |

### Su Lae Yee
| | Docs say | Conflict | Recommendation |
|---|---|---|---|
| Passive | C: **Quick fix** = faster **repair-type** objectives; O: faster **all** objectives | Scope | **Repair-type only** (faster on everything would be too strong and overlap other roles) |
| Actives | C: **Restore** · **Signal sweep** · **Jam** | None | Keep |
| Paper | P: Signal Sweep | None | Keep |

### Daw Khin Mya
| | Docs say | Conflict | Recommendation |
|---|---|---|---|
| Passive | C/O: **Old script** (reads inscriptions and records) | None | Keep |
| Actives | C: **Listen** (direction of the nearest whisper or footsteps) · **Recall** · **Calming presence** | Calming presence needs Q2 | Keep (with Q2 A) |
| Paper | P: Listen = how many figures are at a connected location | Different from C, but a fair paper translation | Keep both: paper counts figures, the digital game shows a direction |

### Kaung Khant
| | Docs say | Conflict | Recommendation |
|---|---|---|---|
| Passive | C/O: **Light feet** (quieter footsteps) | None | Keep |
| Active 1 | C: **Vault** | None | Keep |
| Active 2 | C: **Duck** = enters a hiding spot faster | P: automatic escape when grabbed alone, **once per night** | Digital game: **faster hiding** (as C) |
| Active 3 | C: **Ringtone** | None | Keep |
| Paper | P: Duck, automatic escape once per night | Too strong: with one catch per night, a guaranteed escape every night can stop the ghost completely | **Change the paper card to once per match** (same as May Thu's kit) |

---

## 3. If all recommendations are accepted, these files change

| File | Change |
|---|---|
| `docs/GAMEPLAY_RULES.md` | Add "no revive" explicitly; add the "shaken" status definition (proposal) |
| `docs/characters/02_may_thu_kyaw.md` | Steady hands = faster rescue from a catch hold |
| `docs/characters/04_su_lae_yee.md` / overview | Quick fix = repair-type only (fix the overview) |
| `docs/characters/00_ENSEMBLE_OVERVIEW.md` | "Sprint stamina" → "Second wind"; Quick fix scope; May Thu's "faster revive" → "faster rescue" |
| `docs/characters/01_htet_aung_dossier_v0.1.md` | Status note: abilities now proposed in the overview |
| `playtest/paper_prototype_kit_v0.1.html` + `_my.html` (and PDFs) | May Thu card → "First-aid Kit"; Zaw card → "Second Wind"; Kaung's Duck → once per match |
| `docs/voice/voice_lines_v0.1.md` | "Revived" lines → "rescued / freed" (already worded that way); check ability names |
| `docs/achievements/ACHIEVEMENTS_v0.1.md` | ACH_MAY_THU: "rescue or calm 5 teammates" |
