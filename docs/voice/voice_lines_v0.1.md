# ကျတ်ရွာ (Kyat Ywar): Voice line script v0.1

**Status:** PROPOSAL. All Burmese lines need review by a native speaker before recording.

**Version:** 0.1 · **Date:** 2026-12-11 · **Scope:** text only (no audio). Short barks for the 2D first release: reactions, spoken quick-chat callouts, ability callouts, vote clips, end-of-match lines and a few story hints.

**Sources:** `docs/characters/00_ENSEMBLE_OVERVIEW.md`, `01`–`06` character files, `docs/GAMEPLAY_RULES.md`, `docs/2d/2D_FIRST_RELEASE_PLAN_v0.1.md` (§6, §7, §11), `playtest/paper_prototype_kit_v0.1.html` and `_my.html` (Burmese names of locations, abilities, ghost, lantern and skip are reused from the Burmese kit).

---

## 0. How to read and use this script

### 0.1 What voice is for in this game
- Day discussion is **text chat plus quick-chat phrases** (2D plan §11). There is no in-game voice chat. Voice lines are short **barks** that play when a player picks a quick-chat phrase, uses an ability, or when something happens to their character.
- Every bark has a **Burmese** line (the original) and an **English** line (subtitle text, and the script for an English voice). The English is the meaning, not a word-for-word translation.
- Each character has a public profile only (overview §7). Story hints in section G of each character never spoil the hidden story.

### 0.2 IDs and files
- ID pattern: `CHARACTER_CATEGORY_DETAIL_NN`. Character prefixes: `HTET`, `MAY`, `ZAW`, `SULAE`, `KHINMYA`, `KAUNG`. Shared ghost-form sounds use `GHOST_FORM`.
- File name = ID + `.ogg` (for example `HTET_REACT_STARTLE_01.ogg`). Suggested folders (not created by this file): `audio/voice/my/` for Burmese and `audio/voice/en/` for English, same file names in both.
- Lines with `_01`, `_02`, `_03` are variations of the same trigger. The game picks one at random and avoids repeating the last one.

### 0.3 Modular clips (how lines are combined)
Burmese puts the verb at the end, so "I trust Htet" is naturally "ကိုထက်ကို ယုံတယ်". To combine clips without recording every pair, the vote phrases are written as a **cleft sentence** ("the one I trust is… Htet"). This sounds natural in spoken Burmese and keeps the **same order in both languages**:

| Combination | Order | Burmese example (Htet) | English example |
|---|---|---|---|
| Trust / don't trust / vote | PHRASE + NAME | ကျနော် ယုံတာက… · ကိုဇော် | I trust… · Ko Zaw |
| Where were you? | NAME + PHRASE | ကိုဇော်… · ဘယ်မှာ ရှိနေခဲ့လဲ။ | Ko Zaw… · Where were you? |
| I saw it near… | GENERIC + LOCATION | ကျတ်ကို မြင်လိုက်တယ်။ · ရေတွင်းနားမှာ။ | I saw the ghost. · Near the Well. |

- Leave a natural gap of about 0.15–0.25 s between joined clips. The phrase clips end with a slight "hanging" intonation (marked `…`), the name clips are said with a falling, final intonation.
- **Name clips** are recorded by each character for each of the other five characters, in the form of address that character would really use (table 0.4). The name clip is spoken plainly so it works both before and after a phrase.
- Location lines for "I'm going to…" and "I was at…" are full sentences (16 per character). "Near the [location]" is a short add-on clip (8 per character) used after any "I saw the ghost" line.

### 0.4 Forms of address (who calls whom what)
Respect forms follow age and relationship from the character files. [CULTURAL REVIEW] Please check every cell.

| Speaker → | Htet (28) | May Thu (34) | Zaw (46) | Su Lae (26) | Daw Khin Mya (64) | Kaung (19) |
|---|---|---|---|---|---|---|
| **Htet** | – | မမေသူ (Ma May Thu) | ကိုဇော် (Ko Zaw) | စုလဲ့ (Su Lae) | ဒေါ်ခင်မြ (Daw Khin Mya) | ကောင်းခန့် (Kaung) |
| **May Thu** | ထက်အောင် (Htet Aung) | – | ကိုဇော် (Ko Zaw) | စုလဲ့ (Su Lae) | ဒေါ်ခင်မြ (Daw Khin Mya) | ကောင်းခန့် (Kaung) |
| **Zaw** | ထက်အောင် (Htet Aung) | မေသူ (May Thu) | – | စုလဲ့ (Su Lae) | ဆရာမ (Teacher) | ကောင်းခန့် (Kaung) |
| **Su Lae** | ကိုထက် (Ko Htet) | မမေသူ (Ma May Thu) | ကိုဇော် (Ko Zaw) | – | ဒေါ်ခင်မြ (Daw Khin Mya) | ကောင်းခန့် (Kaung) |
| **Daw Khin Mya** | မောင်ထက်အောင် (Maung Htet Aung) | မေသူ (May Thu) | မောင်ဇော်မင်း (Maung Zaw Min) | စုလဲ့ (Su Lae) | – | မောင်ကောင်းခန့် (Maung Kaung Khant) |
| **Kaung** | ကိုထက် (Ko Htet) | မမေသူ (Ma May Thu) | ဦးလေးဇော် (Uncle Zaw) | မမစု (Sis Su, his cousin) | ဆရာမ (Teacher) | – |

Notes: passengers call Zaw "Ko Zaw" (03 §1). Kaung's "Uncle Driver" (06 §7) is kept as ဦးလေးဇော် so the vote clip names a person clearly; an alternative is ဒရိုင်ဘာဦးလေး. Kaung calls Daw Khin Mya "Teacher" after she corrects him (05 §6, 1.3). Daw Khin Mya calls the young men "Maung" + name, as a teacher calling the roll. Zaw calls her "Teacher" because he obeys her like his mother (03 §7).

### 0.5 Pronouns and speech style per character

| Character | Self-reference | Speech style |
|---|---|---|
| Htet | ကျနော် (spoken ကျွန်တော်) | Yangon, observant, dry; short sentences; jokes when uncomfortable; particle ဗျ |
| May Thu | ကျွန်မ | Mandalay warmth, slow and calm when others panic; particles နော်, ရှင်; very focused under pressure |
| Zaw | ငါ (rough, never to Daw Khin Mya directly) | Pyay-region driver; loud, quick, rough; ကွ / ကွာ, ကဲ, ဟေ့; gentle only about Thura |
| Su Lae | ငါ (casual), ကျွန်မ to elders | Mawlamyine; fast, clipped, teasing; talks to equipment ("လာစမ်းပါ…") |
| Daw Khin Mya | ဆရာမ ("Teacher", as teachers say to pupils) | Clear, careful pronunciation; calls everyone ကလေးတို့ (children); firm and warm, occasionally sharp |
| Kaung | ကျနော် (to elders), ငါ when excited | Yangon youth, fast, vlogger narration ("မိတ်ဆွေတို့ရေ"); bravado that cracks into real fear |

Regional speech: only light hints are written in. Do **not** ask actors to perform a regional accent as a caricature (May Thu, Su Lae, Zaw and Daw Khin Mya files all mark this [CULTURAL REVIEW]). Natural voices from people who are actually from those regions are best.

### 0.6 Vocalisations
Grunts, gasps and breaths are written in Myanmar script as they would be voiced (for example `အင့်`, `ဟူး`) and in English as a stage direction in square brackets. They are the same sound in both languages, so the English voice actor can record them too, or the Burmese take can be reused.

### 0.7 Abilities used in this script
Abilities are **not final**. The paper prototype has one ability per character; the character files and overview list a passive and three active options. This script covers both, so lines exist whatever the owner picks. Burmese ability names are taken from the Burmese kit where they exist; the others are proposals.

| Character | Paper kit ability (Burmese kit name) | Other candidate abilities covered here |
|---|---|---|
| Htet | Before & After (အရင်နှင့်အခု) | Flash, Develop, Field notes (passive) |
| May Thu | First-aid Kit (ရှေးဦးသူနာပြုအိတ်) | Steady hands (faster rescue from a catch hold), Calm, Triage awareness (passive) |
| Zaw | Second Wind (အားပြန်ပြည့်) | Route sense (passive), Shortcut, Headlights |

**Updated 2026-12-11 (owner decision, `docs/ABILITIES_COMPARISON_v0.1.md`):** the paper cards were renamed. May Thu's card is now **First-aid Kit** (same effect), Zaw's is **Second Wind** (same effect), and Kaung's Duck is **once per match**. There is **no revive**; "helped up" lines mean being freed from a catch hold. Line IDs are unchanged, so recordings and test files keep their names: `MAY_ABIL_STEADY_BLOCK_01` is now the First-aid Kit line, and `ZAW_ABIL_ROUTE_01` is the Route sense passive line (it can play when Zaw checks landmark directions). The new Burmese names need native review.
| Su Lae | Signal Sweep (လှိုင်းစစ်) | Quick fix (passive), Restore, Jam |
| Daw Khin Mya | Listen (နားထောင်) | Recall, Calming presence, Old script (passive) |
| Kaung | Duck (ငုံ့ရှောင်) | Vault, Ringtone, Light feet (passive), filming (flavour only) |

**Rule for every ability line:** the line is tied to the ability **use**, never to an animation detail that is a ghost tell (Htet's film advance, Zaw's two taps, May Thu's watch, and so on). A ghost wearing that face uses the same ability buttons, so it must get exactly the same line. Otherwise the voice would make the tell much stronger than intended.

---

## 1. Htet Aung (ထက်အောင်) · 28 · Yangon · freelance photographer

**Voice:** observant, dry, a little self-mocking. Quiet more often than loud. When afraid he gets precise, then jokes to cover it. Values: truth, people's memories. Fear: forgetting. Prefix `HTET`.

### A. Character select

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| HTET_INTRO_01 | Character select | ထက်အောင်ပါ။ ဓာတ်ပုံဆရာ။ မြင်တာကို ရိုက်တယ်… မမြင်ရတာကိုတော့ စုံစမ်းတယ်။ | Htet Aung. Photographer. What I can see, I shoot… what I can't, I look into. | relaxed, wry half-smile in the voice | 4.0 |
| HTET_INTRO_02 | Character select (alt) | ဓာတ်ပုံက ပုံရိပ်ကို ထိန်းထားပေးတယ်။ ဇာတ်လမ်းတစ်ခုလုံးကိုတော့ မဟုတ်ဘူး။ | A photograph keeps the image. Never the whole story. | thoughtful, low, unhurried (kit quote, spoken form) | 4.0 |

### B. Quick-chat callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| HTET_QC_HERE_01 | Over here | ဒီမှာဗျ။ | Over here. | mid volume, calm | 0.8 |
| HTET_QC_HERE_02 | Over here (alt) | ဒီဘက်၊ ဒီဘက်။ | This way, this way. | a little urgent | 1.0 |
| HTET_QC_FOLLOW_01 | Follow me | ကျနော့်နောက် လိုက်ခဲ့။ | Follow me. | steady | 1.0 |
| HTET_QC_FOLLOW_02 | Follow me (alt) | လာ၊ ဒီလမ်းက ပိုမြန်တယ်… ထင်တာပဲ။ | Come on, this way's faster… I think. | confident, then dry doubt at the end | 2.0 |
| HTET_QC_HELP_01 | Help! | ကူကြပါဦး! | Help! | loud, strained | 0.8 |
| HTET_QC_HELP_02 | Help! (alt) | ဟေ့! တစ်ယောက်ယောက်! | Hey! Somebody! | shouted | 1.0 |
| HTET_QC_HELP_03 | Help! (alt) | ကူကြပါဗျ… မြန်မြန်! | Help me… quick! | breathless | 1.2 |
| HTET_QC_FOUND_01 | I found something | ဒီမှာ တစ်ခုခု တွေ့တယ်။ | I found something here. | focused, interested | 1.2 |
| HTET_QC_FOUND_02 | I found something (alt) | ခဏ… ဒါ လာကြည့်ကြ။ | Wait… come and look at this. | half-whispered curiosity | 1.4 |
| HTET_QC_SAWGHOST_01 | I saw the ghost | ကျတ်ကို မြင်လိုက်တယ်။ | I saw the ghost. | tight, controlled | 1.2 |
| HTET_QC_SAWGHOST_02 | I saw the ghost (alt) | မြင်လိုက်ပြီ… သေချာတယ်၊ ကျတ်ပဲ။ | I saw it… I'm sure. It was the ghost. | shaken but precise | 2.0 |
| HTET_QC_TOGETHER_01 | Stay together | အတူတူ နေကြ။ ခွဲမသွားနဲ့။ | Stay together. Don't split up. | firm | 1.6 |
| HTET_QC_WAIT_01 | Wait | ခဏ… ခဏစောင့်။ | Wait… hold on. | low, alert | 1.0 |
| HTET_QC_GOTO_ENTRANCE | I'm going to: Village Entrance | ရွာထိပ်ကို သွားကြည့်မယ်။ | I'll go check the Village Entrance. | matter-of-fact | 1.6 |
| HTET_QC_GOTO_TEASHOP | I'm going to: Tea Shop | လက်ဖက်ရည်ဆိုင်ကို သွားကြည့်မယ်။ | I'll go check the Tea Shop. | matter-of-fact | 1.6 |
| HTET_QC_GOTO_SQUARE | I'm going to: Square | ရွာလယ်ကွင်းကို သွားကြည့်မယ်။ | I'll go check the Square. | matter-of-fact | 1.6 |
| HTET_QC_GOTO_RECORDS | I'm going to: Record Office | မှတ်တမ်းရုံးကို သွားကြည့်မယ်။ | I'll go check the Record Office. | matter-of-fact | 1.6 |
| HTET_QC_GOTO_OLDBLDG | I'm going to: Old Building | အဆောက်အအုံဟောင်းကို သွားကြည့်မယ်။ | I'll go check the Old Building. | matter-of-fact | 1.6 |
| HTET_QC_GOTO_WELL | I'm going to: Well | ရေတွင်းကို သွားကြည့်မယ်။ | I'll go check the Well. | matter-of-fact | 1.6 |
| HTET_QC_GOTO_RIVER | I'm going to: River Path | မြစ်ကမ်းလမ်းကို သွားကြည့်မယ်။ | I'll go check the River Path. | matter-of-fact; a touch more hushed (dark zone) | 1.6 |
| HTET_QC_GOTO_FOREST | I'm going to: Forest Edge | တောစပ်ကို သွားကြည့်မယ်။ | I'll go check the Forest Edge. | matter-of-fact; a touch more hushed (dark zone) | 1.6 |
| HTET_QC_WASAT_ENTRANCE | I was at: Village Entrance | ကျနော် ရွာထိပ်မှာ ရှိနေတာ။ | I was at the Village Entrance. | plain statement, no defensiveness | 1.6 |
| HTET_QC_WASAT_TEASHOP | I was at: Tea Shop | ကျနော် လက်ဖက်ရည်ဆိုင်မှာ ရှိနေတာ။ | I was at the Tea Shop. | plain statement, no defensiveness | 1.6 |
| HTET_QC_WASAT_SQUARE | I was at: Square | ကျနော် ရွာလယ်ကွင်းမှာ ရှိနေတာ။ | I was at the Square. | plain statement, no defensiveness | 1.6 |
| HTET_QC_WASAT_RECORDS | I was at: Record Office | ကျနော် မှတ်တမ်းရုံးမှာ ရှိနေတာ။ | I was at the Record Office. | plain statement, no defensiveness | 1.6 |
| HTET_QC_WASAT_OLDBLDG | I was at: Old Building | ကျနော် အဆောက်အအုံဟောင်းမှာ ရှိနေတာ။ | I was at the Old Building. | plain statement, no defensiveness | 1.6 |
| HTET_QC_WASAT_WELL | I was at: Well | ကျနော် ရေတွင်းမှာ ရှိနေတာ။ | I was at the Well. | plain statement, no defensiveness | 1.6 |
| HTET_QC_WASAT_RIVER | I was at: River Path | ကျနော် မြစ်ကမ်းလမ်းမှာ ရှိနေတာ။ | I was at the River Path. | plain statement, no defensiveness; a touch more hushed (dark zone) | 1.6 |
| HTET_QC_WASAT_FOREST | I was at: Forest Edge | ကျနော် တောစပ်မှာ ရှိနေတာ။ | I was at the Forest Edge. | plain statement, no defensiveness; a touch more hushed (dark zone) | 1.6 |
| HTET_QC_NEAR_ENTRANCE | Add-on after SAWGHOST: near the: Village Entrance | ရွာထိပ်နားမှာ။ | Near the Village Entrance. | same tension as SAWGHOST | 1.2 |
| HTET_QC_NEAR_TEASHOP | Add-on after SAWGHOST: near the: Tea Shop | လက်ဖက်ရည်ဆိုင်နားမှာ။ | Near the Tea Shop. | same tension as SAWGHOST | 1.2 |
| HTET_QC_NEAR_SQUARE | Add-on after SAWGHOST: near the: Square | ရွာလယ်ကွင်းနားမှာ။ | Near the Square. | same tension as SAWGHOST | 1.2 |
| HTET_QC_NEAR_RECORDS | Add-on after SAWGHOST: near the: Record Office | မှတ်တမ်းရုံးနားမှာ။ | Near the Record Office. | same tension as SAWGHOST | 1.2 |
| HTET_QC_NEAR_OLDBLDG | Add-on after SAWGHOST: near the: Old Building | အဆောက်အအုံဟောင်းနားမှာ။ | Near the Old Building. | same tension as SAWGHOST | 1.2 |
| HTET_QC_NEAR_WELL | Add-on after SAWGHOST: near the: Well | ရေတွင်းနားမှာ။ | Near the Well. | same tension as SAWGHOST | 1.2 |
| HTET_QC_NEAR_RIVER | Add-on after SAWGHOST: near the: River Path | မြစ်ကမ်းလမ်းနားမှာ။ | Near the River Path. | same tension as SAWGHOST; a touch more hushed (dark zone) | 1.2 |
| HTET_QC_NEAR_FOREST | Add-on after SAWGHOST: near the: Forest Edge | တောစပ်နားမှာ။ | Near the Forest Edge. | same tension as SAWGHOST; a touch more hushed (dark zone) | 1.2 |

### C. Day and vote

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| HTET_VOTE_TRUST_01 | I trust ___ (+ NAME) | ကျနော် ယုံတာက… | I trust… | considered, hanging intonation | 1.0 |
| HTET_VOTE_DISTRUST_01 | I don't trust ___ (+ NAME) | ကျနော် မယုံတာက… | I don't trust… | cool, a little reluctant | 1.0 |
| HTET_VOTE_FOR_01 | I vote for ___ (+ NAME) | ကျနော့်မဲက… | My vote goes to… | decisive | 0.9 |
| HTET_VOTE_SKIP_01 | Skip | ကျော်မယ်။ သက်သေ မလုံလောက်သေးဘူး။ | Skip. Not enough evidence yet. | reasonable, calm | 2.0 |
| HTET_VOTE_NOTME_01 | It wasn't me | ကျနော် မဟုတ်ဘူး။ | It wasn't me. | flat, steady | 0.9 |
| HTET_VOTE_NOTME_02 | It wasn't me (alt) | ကျနော် မဟုတ်ဘူးဗျ။ ဓာတ်ပုံတွေ ကြည့်လိုက်။ | It wasn't me. Look at the photos. | slightly defensive, then logical | 2.2 |
| HTET_VOTE_WHERE_01 | Where were you? (NAME +) | ဘယ်မှာ ရှိနေခဲ့လဲ။ | Where were you? | curious, not accusing | 1.0 |
| HTET_NAME_MAYTHU | Name clip: May Thu | မမေသူ | Ma May Thu | plain, falling | 0.7 |
| HTET_NAME_ZAW | Name clip: Zaw | ကိုဇော် | Ko Zaw | plain, falling | 0.6 |
| HTET_NAME_SULAE | Name clip: Su Lae | စုလဲ့ | Su Lae | plain, falling | 0.6 |
| HTET_NAME_KHINMYA | Name clip: Daw Khin Mya | ဒေါ်ခင်မြ | Daw Khin Mya | plain, respectful | 0.8 |
| HTET_NAME_KAUNG | Name clip: Kaung | ကောင်းခန့် | Kaung | plain, falling | 0.6 |

### D. Reactions

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| HTET_REACT_STARTLE_01 | Startled (sudden sound, dog bark) | ဟာ! | [startled] Ah! | sharp intake | 0.5 |
| HTET_REACT_STARTLE_02 | Startled (alt) | ဟင်?! | Huh?! | quick, high | 0.5 |
| HTET_REACT_SCARED_01 | Scared, low (cold patch, odd trace) | ဒါ… ကောင်းတဲ့ လက္ခဏာ မဟုတ်ဘူး။ | That's… not a good sign. | whispered, dry | 1.6 |
| HTET_REACT_SCARED_02 | Scared, low (alt) | အေးစက်လာတယ်… ဘာလို့လဲ။ | It's gone cold… why? | whispered | 1.4 |
| HTET_REACT_TERRIFIED_01 | Terrified (ghost very close) | ပြေး… ပြေး! | Run… run! | breaking voice, loud | 1.0 |
| HTET_REACT_TERRIFIED_02 | Terrified (alt) | မဟုတ်ဘူး၊ မဟုတ်ဘူး၊ မဟုတ်ဘူး… | No, no, no… | fast, breathless | 1.4 |
| HTET_REACT_SEEGHOST_01 | Sees the ghost form | အဲ့ဒါ… လူ မဟုတ်ဘူး။ | That's… not a person. | frozen whisper | 1.4 |
| HTET_REACT_SEEGHOST_02 | Sees the ghost form (alt) | မျက်နှာ… မျက်နှာ မရှိဘူး။ | Its face… it has no face. | slow, horrified | 1.6 |
| HTET_REACT_LANTERNOUT_01 | Lantern goes out | မီးအိမ် ငြိမ်းသွားပြီ… ဘာမှ မမြင်ရတော့ဘူး။ | Lantern's out… I can't see a thing. | tense, quiet | 2.0 |
| HTET_REACT_TEAMCAUGHT_01 | A teammate is caught | မဟုတ်ဘူး… ဖမ်းသွားပြီ! | No… it got them! | shocked, loud | 1.2 |
| HTET_REACT_TEAMCAUGHT_02 | A teammate is caught (alt) | တစ်ယောက် ပျောက်သွားပြီ။ | Someone's gone. | quiet, hollow | 1.2 |
| HTET_REACT_GRABBED_01 | Grabbed (start of hold) | အ—! လွှတ်! | [gasp] Ah—! Let go! | sudden, strained | 1.0 |
| HTET_REACT_GRABBED_02 | Struggling (loop, play during hold) | အင့်… ဟင့်… အင့်…! | [struggle grunts, effort through teeth] | effort, short breaths, no words | 2.0 |
| HTET_REACT_GRABBED_03 | Struggling (alt) | လွှတ်စမ်း…! | Let… go…! | teeth gritted | 1.0 |
| HTET_REACT_BREAKFREE_01 | Breaks free | ဟူး… လွတ်ပြီ! | [gasp] Hah… I'm free! | relief, gasping | 1.0 |
| HTET_REACT_BREAKFREE_02 | Breaks free (alt) | ရပြီ… ရပြီ… သွား! | Okay… okay… go! | panting | 1.2 |
| HTET_REACT_CAUGHT_01 | Caught, becomes lost (last breath) | သဇင်… | Thazin… | fading whisper, almost no voice | 1.0 |
| HTET_REACT_CAUGHT_02 | Caught (alt, non-verbal) | ဟ… | [short breath, fading] | a soft breath that cuts off; not a scream | 0.8 |
| HTET_REACT_FREED_01 | Freed / helped up by a teammate (thanks) | ကျေးဇူးပဲ… တကယ်။ | Thanks… really. | out of breath, sincere | 1.2 |
| HTET_REACT_FREED_02 | Freed (alt) | ကျေးဇူးကြွေး တင်သွားပြီ။ | I owe you one. | dry, grateful | 1.2 |
| HTET_REACT_OBJDONE_01 | Objective done | ပြီးပြီ။ တစ်ခု လျော့သွားပြီ။ | Done. One less. | satisfied, low | 1.4 |
| HTET_REACT_OBJDONE_02 | Objective done (alt; Photograph the doorway) | ရပြီ။ မှတ်ထားလိုက်မယ်။ | Got it. I'll note that down. | neat, professional | 1.4 |
| HTET_REACT_OBJFAIL_01 | Objective failed / night ends unfinished | မရဘူး… နောက်ကျသွားပြီ။ | No good… too late. | frustrated sigh | 1.4 |
| HTET_REACT_CLUE_01 | Finds a clue (trace) | ဒီခြေရာ… စိုနေတယ်။ မိုးမရွာဘဲနဲ့။ | These footprints… wet. And it hasn't rained. | slow, noticing | 2.2 |
| HTET_REACT_CLUE_02 | Finds a clue (alt; Field notes passive) | အချိန်ရော နေရာရော မှတ်ထားမယ်။ | Time and place. Noted. | muttered to himself | 1.4 |
| HTET_REACT_FAMILIAR_01 | Familiarity feeling (enters Old Building, Well, River Path) | ဒီနေရာ… ကျနော် ရောက်ဖူးသလိုပဲ။ | This place… it's like I've been here. | quiet, unsettled, almost to himself | 1.8 |
| HTET_REACT_FAMILIAR_02 | Familiarity feeling (alt; the doorway) | ဒီတံခါးပေါက်… ဓာတ်ပုံထဲမှာ မြင်ဖူးတယ်။ | This doorway… I've seen it in a photograph. | hushed | 1.8 |
| HTET_REACT_FAMILIAR_03 | Familiarity feeling (alt) | ဘာလို့ မှတ်မိနေတာလဲ… မသိဘူး။ | Why do I remember this… I don't know. | troubled whisper | 1.6 |
| HTET_REACT_MORNING_01 | Relief at morning | မိုးလင်းပြီ… တကယ် လင်းပြီ။ | Morning… it's really morning. | exhale, quiet relief | 1.6 |
| HTET_REACT_MORNING_02 | Relief at morning (alt) | အသက်ရှင်သေးတယ်။ မှတ်တမ်းထဲ ထည့်ရမယ်။ | Still alive. That goes in the notes. | tired, dry humour | 1.8 |

### E. Ability callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| HTET_ABIL_BEFOREAFTER_01 | Before & After (အရင်နှင့်အခု) used | အရင်ပုံနဲ့ အခုပုံ… ယှဉ်ကြည့်မယ်။ | Before and now… let's compare. | focused, quiet | 1.6 |
| HTET_ABIL_BEFOREAFTER_02 | Before & After (alt) | အရင်က ဒီလို မဟုတ်ဘူး… ဟုတ်လား။ | It wasn't like this before… was it? | doubtful murmur | 1.6 |
| HTET_ABIL_FLASH_01 | Flash (breaks a hold / blinds briefly) | မျက်လုံးမှိတ်ထား! | Shut your eyes! | shouted warning | 0.9 |
| HTET_ABIL_FLASH_02 | Flash (alt) | ပြုံးလိုက်! | Smile! | grim joke, through fear | 0.6 |
| HTET_ABIL_DEVELOP_01 | Develop (show a photo at day) | ဒီပုံ ကြည့်ကြ။ ဓာတ်ပုံက မလိမ်ဘူး… များသောအားဖြင့်။ | Look at this photo. Photos don't lie… usually. | day voice, dry | 2.5 |

### F. Banished, win, lose
Banished lines play after the role card is shown. `_GHOST` lines only play when the banished player really was the ghost, so they may be eerie.

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| HTET_END_BANISHED_01 | Banished, was a traveler | ကျနော် မဟုတ်ဘူးလို့ ပြောသားပဲ… ဆက်ရှာကြ။ | I told you it wasn't me… keep looking. | tired, not angry | 2.2 |
| HTET_END_BANISHED_02 | Banished, was a traveler (alt) | ဓာတ်ပုံတွေ… ကျနော့်အိတ်ထဲမှာ။ ကြည့်ကြ။ | The photos… they're in my bag. Look at them. | urgent, quiet | 2.2 |
| HTET_END_BANISHED_GHOST_01 | Banished, was the ghost | ဓာတ်ပုံထဲမှာ… ကျနော် အမြဲ ရှိနေမယ်။ | I'll always be… in the photograph. | calm, too calm; slow | 2.2 |
| HTET_END_WIN_01 | Travelers win | ပြီးပြီ။ ဒီတစ်ခါတော့ ဇာတ်လမ်းက အဆုံးထိ ရောက်ပြီ။ | It's over. This time the story got its ending. | relieved, warm | 2.5 |
| HTET_END_LOSE_01 | Travelers lose | ကျနော်တို့ကို… မမေ့ကြပါနဲ့။ | Don't… forget us. | fading, quiet | 1.6 |
| HTET_END_GHOSTWIN_01 | Ghost wins, this face was the ghost (results screen) | ပုံတစ်ပုံ ထပ်ရိုက်မယ်… အားလုံး ပါအောင်။ | One more photo… with everyone in it. | soft, pleasant, wrong | 2.0 |

### G. Story hints (rare; once per match at most)

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| HTET_STORY_01 | Idle at night, alone (low chance) | သဇင်ကတော့ ဒါကို ယုံမှာ မဟုတ်ဘူး။ | Thazin is never going to believe this. | dry, fond | 1.8 |
| HTET_STORY_02 | Finds an old photograph / record page | အဖိုး… ဒီပုံတွေ ဘယ်က ရခဲ့တာလဲ။ | Grandfather… where did you get these pictures? | quiet, to himself | 2.0 |
| HTET_STORY_03 | Last night of a match, Old Building | ဖလင် တစ်ပုံပဲ ကျန်တော့တယ်။ သေချာ ရိုက်ရမယ်။ | One frame left. I have to get this right. | steady, nervous underneath | 2.2 |

---

## 2. May Thu Kyaw (မေသူကျော်) · 34 · Mandalay → Yangon · ward nurse

**Voice:** low, unhurried, warm. She slows down when others panic and gets almost cold when focused, then softens. Values: nobody should be alone at the end; small promises matter. Fear: arriving too late. Prefix `MAY`.

### A. Character select

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| MAY_INTRO_01 | Character select | မေသူကျော်ပါ။ သူနာပြုပါ။ စိတ်မပူနဲ့… ကျွန်မ ရှိတယ်။ | May Thu Kyaw. I'm a nurse. Don't worry… I'm here. | warm, low, unhurried | 3.5 |
| MAY_INTRO_02 | Character select (alt; kit quote) | အသက်ရှူ။ ငါနဲ့အတူ ရေတွက်။ ဘယ်သူမှ နောက်မှာ မကျန်ခဲ့ရဘူး။ | Breathe. Count with me. Nobody is staying behind. | calm, close to mic | 4.0 |

### B. Quick-chat callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| MAY_QC_HERE_01 | Over here | ဒီမှာ၊ ဒီမှာ။ | Over here, over here. | calm, clear | 0.9 |
| MAY_QC_HERE_02 | Over here (alt) | ဒီဘက် လာခဲ့နော်။ | Come over this way. | gentle | 1.0 |
| MAY_QC_FOLLOW_01 | Follow me | နောက်က လိုက်ခဲ့။ ဖြည်းဖြည်း။ | Follow me. Slowly. | steady | 1.4 |
| MAY_QC_FOLLOW_02 | Follow me (alt) | ကျွန်မနောက် ကပ်လိုက်ခဲ့နော်။ | Stay close behind me. | protective | 1.2 |
| MAY_QC_HELP_01 | Help! | ကူညီပါဦး! | Help! | loud, controlled | 0.8 |
| MAY_QC_HELP_02 | Help! (alt) | ဒီမှာ လူလိုတယ်… မြန်မြန်! | I need someone here… quickly! | urgent ward voice | 1.4 |
| MAY_QC_HELP_03 | Help! (alt) | တစ်ယောက်ယောက် လာပါဦး! | Somebody, please come! | raised, strained | 1.2 |
| MAY_QC_FOUND_01 | I found something | တစ်ခုခု တွေ့တယ်။ လာကြည့်ပါဦး။ | I found something. Come and see. | calm | 1.6 |
| MAY_QC_FOUND_02 | I found something (alt) | ဒါ… ဒီမှာ ရှိနေတာ ထူးဆန်းတယ်နော်။ | This… it's strange that it's here. | quiet, puzzled | 1.8 |
| MAY_QC_SAWGHOST_01 | I saw the ghost | ကျတ်ကို မြင်လိုက်တယ်။ | I saw the ghost. | controlled | 1.2 |
| MAY_QC_SAWGHOST_02 | I saw the ghost (alt) | မြင်လိုက်တယ်… စိတ်ငြိမ်ငြိမ်ထား၊ ဒါပေမဲ့ မြင်လိုက်တယ်။ | I saw it… stay calm, but I saw it. | deliberately slow | 2.4 |
| MAY_QC_TOGETHER_01 | Stay together | အတူတူ နေကြနော်။ ဘယ်သူမှ တစ်ယောက်တည်း မနေနဲ့။ | Stay together. Nobody on their own. | firm, kind | 2.2 |
| MAY_QC_WAIT_01 | Wait | ခဏ… စောင့်ပါဦး။ | Wait… hold on. | soft | 1.0 |
| MAY_QC_GOTO_ENTRANCE | I'm going to: Village Entrance | ရွာထိပ်ဘက် သွားမယ်နော်။ | I'm going to the Village Entrance. | calm, informative | 1.6 |
| MAY_QC_GOTO_TEASHOP | I'm going to: Tea Shop | လက်ဖက်ရည်ဆိုင်ဘက် သွားမယ်နော်။ | I'm going to the Tea Shop. | calm, informative | 1.6 |
| MAY_QC_GOTO_SQUARE | I'm going to: Square | ရွာလယ်ကွင်းဘက် သွားမယ်နော်။ | I'm going to the Square. | calm, informative | 1.6 |
| MAY_QC_GOTO_RECORDS | I'm going to: Record Office | မှတ်တမ်းရုံးဘက် သွားမယ်နော်။ | I'm going to the Record Office. | calm, informative | 1.6 |
| MAY_QC_GOTO_OLDBLDG | I'm going to: Old Building | အဆောက်အအုံဟောင်းဘက် သွားမယ်နော်။ | I'm going to the Old Building. | calm, informative | 1.6 |
| MAY_QC_GOTO_WELL | I'm going to: Well | ရေတွင်းဘက် သွားမယ်နော်။ | I'm going to the Well. | calm, informative | 1.6 |
| MAY_QC_GOTO_RIVER | I'm going to: River Path | မြစ်ကမ်းလမ်းဘက် သွားမယ်နော်။ | I'm going to the River Path. | calm, informative; a touch more hushed (dark zone) | 1.6 |
| MAY_QC_GOTO_FOREST | I'm going to: Forest Edge | တောစပ်ဘက် သွားမယ်နော်။ | I'm going to the Forest Edge. | calm, informative; a touch more hushed (dark zone) | 1.6 |
| MAY_QC_WASAT_ENTRANCE | I was at: Village Entrance | ကျွန်မ ရွာထိပ်မှာ ရှိနေခဲ့တယ်။ | I was at the Village Entrance. | precise, like reporting to a doctor | 1.8 |
| MAY_QC_WASAT_TEASHOP | I was at: Tea Shop | ကျွန်မ လက်ဖက်ရည်ဆိုင်မှာ ရှိနေခဲ့တယ်။ | I was at the Tea Shop. | precise, like reporting to a doctor | 1.8 |
| MAY_QC_WASAT_SQUARE | I was at: Square | ကျွန်မ ရွာလယ်ကွင်းမှာ ရှိနေခဲ့တယ်။ | I was at the Square. | precise, like reporting to a doctor | 1.8 |
| MAY_QC_WASAT_RECORDS | I was at: Record Office | ကျွန်မ မှတ်တမ်းရုံးမှာ ရှိနေခဲ့တယ်။ | I was at the Record Office. | precise, like reporting to a doctor | 1.8 |
| MAY_QC_WASAT_OLDBLDG | I was at: Old Building | ကျွန်မ အဆောက်အအုံဟောင်းမှာ ရှိနေခဲ့တယ်။ | I was at the Old Building. | precise, like reporting to a doctor | 1.8 |
| MAY_QC_WASAT_WELL | I was at: Well | ကျွန်မ ရေတွင်းမှာ ရှိနေခဲ့တယ်။ | I was at the Well. | precise, like reporting to a doctor | 1.8 |
| MAY_QC_WASAT_RIVER | I was at: River Path | ကျွန်မ မြစ်ကမ်းလမ်းမှာ ရှိနေခဲ့တယ်။ | I was at the River Path. | precise, like reporting to a doctor; a touch more hushed (dark zone) | 1.8 |
| MAY_QC_WASAT_FOREST | I was at: Forest Edge | ကျွန်မ တောစပ်မှာ ရှိနေခဲ့တယ်။ | I was at the Forest Edge. | precise, like reporting to a doctor; a touch more hushed (dark zone) | 1.8 |
| MAY_QC_NEAR_ENTRANCE | Add-on after SAWGHOST: near the: Village Entrance | ရွာထိပ်နားမှာ။ | Near the Village Entrance. | same tone as SAWGHOST | 1.2 |
| MAY_QC_NEAR_TEASHOP | Add-on after SAWGHOST: near the: Tea Shop | လက်ဖက်ရည်ဆိုင်နားမှာ။ | Near the Tea Shop. | same tone as SAWGHOST | 1.2 |
| MAY_QC_NEAR_SQUARE | Add-on after SAWGHOST: near the: Square | ရွာလယ်ကွင်းနားမှာ။ | Near the Square. | same tone as SAWGHOST | 1.2 |
| MAY_QC_NEAR_RECORDS | Add-on after SAWGHOST: near the: Record Office | မှတ်တမ်းရုံးနားမှာ။ | Near the Record Office. | same tone as SAWGHOST | 1.2 |
| MAY_QC_NEAR_OLDBLDG | Add-on after SAWGHOST: near the: Old Building | အဆောက်အအုံဟောင်းနားမှာ။ | Near the Old Building. | same tone as SAWGHOST | 1.2 |
| MAY_QC_NEAR_WELL | Add-on after SAWGHOST: near the: Well | ရေတွင်းနားမှာ။ | Near the Well. | same tone as SAWGHOST | 1.2 |
| MAY_QC_NEAR_RIVER | Add-on after SAWGHOST: near the: River Path | မြစ်ကမ်းလမ်းနားမှာ။ | Near the River Path. | same tone as SAWGHOST; a touch more hushed (dark zone) | 1.2 |
| MAY_QC_NEAR_FOREST | Add-on after SAWGHOST: near the: Forest Edge | တောစပ်နားမှာ။ | Near the Forest Edge. | same tone as SAWGHOST; a touch more hushed (dark zone) | 1.2 |

### C. Day and vote

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| MAY_VOTE_TRUST_01 | I trust ___ (+ NAME) | ကျွန်မ ယုံတာက… | I trust… | warm | 1.0 |
| MAY_VOTE_DISTRUST_01 | I don't trust ___ (+ NAME) | ကျွန်မ စိတ်မချတာက… | I don't trust… | reluctant, soft (literally "the one I'm not sure of") | 1.1 |
| MAY_VOTE_FOR_01 | I vote for ___ (+ NAME) | ကျွန်မ မဲပေးမှာက… | My vote goes to… | quiet, decided | 1.0 |
| MAY_VOTE_SKIP_01 | Skip | ကျော်မယ်။ မသေချာဘဲ ဘယ်သူ့ကိုမှ မထုတ်ချင်ဘူး။ | Skip. I won't send anyone out when we're not sure. | gentle, stubborn | 2.4 |
| MAY_VOTE_NOTME_01 | It wasn't me | ကျွန်မ မဟုတ်ပါဘူး။ | It wasn't me. | calm | 1.0 |
| MAY_VOTE_NOTME_02 | It wasn't me (alt) | ကျွန်မ မဟုတ်ဘူး။ နာရီ ကြည့်ထားတယ်၊ အချိန်တိုင်း ပြောပြနိုင်တယ်။ | It wasn't me. I watched the time; I can tell you every minute. | precise, a bit hurt | 2.5 |
| MAY_VOTE_WHERE_01 | Where were you? (NAME +) | ဘယ်မှာ ရှိနေခဲ့လဲ ပြောပါဦး။ | Tell me where you were. | gentle but firm | 1.4 |
| MAY_NAME_HTET | Name clip: Htet | ထက်အောင် | Htet Aung | plain, falling | 0.6 |
| MAY_NAME_ZAW | Name clip: Zaw | ကိုဇော် | Ko Zaw | plain, falling | 0.6 |
| MAY_NAME_SULAE | Name clip: Su Lae | စုလဲ့ | Su Lae | plain, falling | 0.6 |
| MAY_NAME_KHINMYA | Name clip: Daw Khin Mya | ဒေါ်ခင်မြ | Daw Khin Mya | plain, respectful | 0.8 |
| MAY_NAME_KAUNG | Name clip: Kaung | ကောင်းခန့် | Kaung | plain, falling | 0.6 |

### D. Reactions

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| MAY_REACT_STARTLE_01 | Startled | အို! | [startled] Oh! | short gasp | 0.5 |
| MAY_REACT_STARTLE_02 | Startled (alt) | ဟင်! | Huh! | sharp | 0.5 |
| MAY_REACT_SCARED_01 | Scared, low | ရပါတယ်… ရပါတယ်… အသက်ရှူ။ | It's alright… it's alright… breathe. | whispered, to herself | 1.8 |
| MAY_REACT_SCARED_02 | Scared, low (alt) | ဒီလေ… အေးလိုက်တာ။ | This air… it's so cold. | quiet | 1.2 |
| MAY_REACT_TERRIFIED_01 | Terrified | သွားကြ! ပြေးကြ! | Go! Run! | loud, cracking for the first time | 1.0 |
| MAY_REACT_TERRIFIED_02 | Terrified (alt) | အမေ…! | Mother…! | involuntary, breathless | 0.8 |
| MAY_REACT_SEEGHOST_01 | Sees the ghost form | အဲ့ဒါ… ဘာလဲ။ | What… is that? | frozen, low | 1.0 |
| MAY_REACT_SEEGHOST_02 | Sees the ghost form (alt) | မကြည့်နဲ့။ ကျွန်မဘက် လှည့်။ | Don't look at it. Look at me. | very calm on purpose | 1.6 |
| MAY_REACT_LANTERNOUT_01 | Lantern goes out | မီးငြိမ်းသွားပြီ… လက်ကို ကိုင်ထား။ | The light's gone… hold my hand. | soft, steady | 1.8 |
| MAY_REACT_TEAMCAUGHT_01 | A teammate is caught | မဟုတ်ဘူး… မမီလိုက်ဘူး။ | No… I didn't get there in time. | hurt, quiet | 1.4 |
| MAY_REACT_TEAMCAUGHT_02 | A teammate is caught (alt) | သူ့ဆီ ပြန်သွားရမယ်။ | We have to go back for them. | determined | 1.2 |
| MAY_REACT_GRABBED_01 | Grabbed | အ—! | [gasp] Ah—! | sudden | 0.5 |
| MAY_REACT_GRABBED_02 | Struggling (loop) | အင့်… လွှတ်… အင့်…! | [struggle] Nngh… let… go…! | effort, short breaths | 2.0 |
| MAY_REACT_GRABBED_03 | Struggling (alt) | မရဘူး… မရဘူး…! | No you don't… no…! | gritted, stubborn | 1.2 |
| MAY_REACT_BREAKFREE_01 | Breaks free | လွတ်ပြီ… ဟူး… | I'm out… [exhale] | shaky relief | 1.0 |
| MAY_REACT_BREAKFREE_02 | Breaks free (alt) | ရပြီ။ ကျွန်မ ရပါတယ်။ | Okay. I'm alright. | pulling herself together | 1.2 |
| MAY_REACT_CAUGHT_01 | Caught, becomes lost (last breath) | ဆောရီး… နောက်ကျသွားတယ်… | Sorry… I was too late… | fading whisper | 1.4 |
| MAY_REACT_CAUGHT_02 | Caught (alt, non-verbal) | ဟ… | [short breath, fading] | soft, cut off | 0.8 |
| MAY_REACT_FREED_01 | Freed / helped up (thanks) | ကျေးဇူးပဲနော်… တကယ်။ | Thank you… really. | sincere, breathless | 1.2 |
| MAY_REACT_FREED_02 | Freed (alt) | ကျွန်မ ကူခံရတာ… ထူးဆန်းလိုက်တာ။ | Me being the one helped… that's strange. | dry, a small laugh | 1.8 |
| MAY_REACT_OBJDONE_01 | Objective done | ပြီးပြီ။ နောက်တစ်ခု။ | Done. Next. | efficient | 1.0 |
| MAY_REACT_OBJDONE_02 | Objective done (alt) | ကောင်းတယ်။ အချိန်မီတယ်။ | Good. Just in time. | relieved | 1.2 |
| MAY_REACT_OBJFAIL_01 | Objective failed | အချိန် မမီဘူး… | We ran out of time… | heavy, quiet | 1.2 |
| MAY_REACT_CLUE_01 | Finds a clue | ဘယ်သူမှ မထိနဲ့ဦး။ ကြည့်ပါရစေ။ | Nobody touch it yet. Let me look. | clinical, calm | 1.6 |
| MAY_REACT_CLUE_02 | Finds a clue (alt; jasmine trace) | စံပယ်နံ့… နဲ့ ရွှံ့နံ့။ | Jasmine… and mud. | slow, puzzled | 1.4 |
| MAY_REACT_FAMILIAR_01 | Strange-familiar moment (checks watch) | နာရီ… ဒီရက်စွဲကို ဘာလို့ ပြနေတာလဲ။ | My watch… why is it showing this date? | quiet, more frightened than anything else | 2.0 |
| MAY_REACT_MORNING_01 | Relief at morning | မိုးလင်းပြီ။ အားလုံး ရှိကြလား… ရေတွက်ကြည့်မယ်။ | Morning. Is everyone here… let me count. | tired, caring | 2.2 |
| MAY_REACT_MORNING_02 | Relief at morning (alt) | ဟူး… တစ်ည ကုန်သွားပြီ။ | [exhale] One night over. | exhausted relief | 1.4 |

### E. Ability callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| MAY_ABIL_STEADY_01 | Steady Hands (လက်ငြိမ်ငြိမ်): helping a teammate / faster recovery | ငြိမ်ငြိမ်နေ… ကျွန်မ ကိုင်ထားတယ်။ | Hold still… I've got you. | very calm, close | 1.6 |
| MAY_ABIL_STEADY_02 | Steady Hands (alt): helping someone up | ထ… ဖြည်းဖြည်း ထ။ ရတယ်။ | Up… slowly. You're okay. | gentle | 1.6 |
| MAY_ABIL_STEADY_BLOCK_01 | Steady Hands paper version: a catch attempt at her location fails | ကျွန်မ ရှိနေသရွေ့ မရဘူး! | Not while I'm here! | suddenly fierce | 1.2 |
| MAY_ABIL_CALM_01 | Calm (removes shaken) | ကျွန်မကို ကြည့်။ အသက်ရှူ… တစ်… နှစ်… သုံး… | Look at me. Breathe… one… two… three… | slow, counting | 3.0 |
| MAY_ABIL_KIT_01 | First-aid kit given to a teammate | ဒါ ယူထား။ ပြန်ပေးစရာ မလိုဘူး။ | Take this. You don't need to give it back. | practical, kind | 1.6 |
| MAY_ABIL_TRIAGE_01 | Triage awareness: notices a shaken teammate | ဟိုဘက်က တစ်ယောက် အဆင်မပြေဘူး။ | Someone over there isn't okay. | observant, low | 1.4 |

### F. Banished, win, lose

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| MAY_END_BANISHED_01 | Banished, was a traveler | ကျွန်မ မဟုတ်ဘူး… ကိုယ့်ကိုယ်ကို ဂရုစိုက်ကြနော်။ | It wasn't me… take care of yourselves. | sad, not bitter | 2.4 |
| MAY_END_BANISHED_02 | Banished, was a traveler (alt) | ရပါတယ်။ နောက်တစ်ခါ သေချာမှ ရွေးကြနော်။ | It's alright. Next time, be sure before you choose. | kind, tired | 2.4 |
| MAY_END_BANISHED_GHOST_01 | Banished, was the ghost | အချိန်… ကုန်သွားပြီပဲ။ | Time's… run out, then. | flat, slow, smiling | 1.6 |
| MAY_END_WIN_01 | Travelers win | အားလုံး ပါတယ်နော်… ကောင်းတယ်။ သွားကြမယ်။ | Everyone's here… good. Let's go. | relief, warmth | 2.2 |
| MAY_END_LOSE_01 | Travelers lose | ဆောရီး… ကျွန်မ မမီလိုက်ဘူး။ | Sorry… I couldn't reach you in time. | broken, quiet | 1.8 |
| MAY_END_GHOSTWIN_01 | Ghost wins, this face was the ghost | အားလုံး ဒီမှာပဲ နေကြမယ်… ဘယ်သူမှ မသွားရဘူး။ | Everyone stays here… nobody leaves. | soothing, wrong | 2.4 |

### G. Story hints

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| MAY_STORY_01 | Idle, touching her bag (low chance) | ကတိပေးထားတာ… ပို့ပေးရမယ်။ | I promised… I have to deliver it. | to herself, gentle | 1.6 |
| MAY_STORY_02 | Near the Tea Shop at day | ဒီရွာမှာ မယဉ် ဆိုတဲ့သူ ရှိလား။ | Is there someone called Ma Yin in this village? | polite asking voice | 1.8 |
| MAY_STORY_03 | Near Zaw, night (low chance) | ဒီလက်တွေ… တစ်နေရာမှာ မြင်ဖူးတယ်။ | Those hands… I've seen them somewhere before. | thoughtful, half-remembering | 1.8 |

---

## 3. Zaw Min Htike (ဇော်မင်းထိုက်) · 46 · Pyay region · van driver

**Voice:** loud, rough, quick; sun-and-road worn. Acts first, explains later. Gentler only about Thura (and his daughter). Values: you don't leave passengers. Fear: leaving someone behind again. Prefix `ZAW`.

### A. Character select

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| ZAW_INTRO_01 | Character select | ဇော်မင်းထိုက်။ ကားဆရာ။ လမ်းတိုင်း သိတယ်… ဒီလမ်း တစ်လမ်းကလွဲရင်။ | Zaw Min Htike. Driver. I know every road… except this one. | gruff, a beat of hesitation before the last part | 3.5 |
| ZAW_INTRO_02 | Character select (alt; kit quote) | ကားပေါ်က လူတိုင်းဟာ ငါ့တာဝန်ပဲ။ အားလုံးပဲ။ | Everyone in the van is my responsibility. Everyone. | firm, chest voice | 3.0 |

### B. Quick-chat callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| ZAW_QC_HERE_01 | Over here | ဟေ့! ဒီမှာ! | Hey! Over here! | loud, carrying | 0.8 |
| ZAW_QC_HERE_02 | Over here (alt) | ဒီဘက်ကွ! | This way! | barked | 0.7 |
| ZAW_QC_FOLLOW_01 | Follow me | ငါ့နောက်က လိုက်။ လမ်း ငါသိတယ်။ | Follow me. I know the way. | sure of himself | 1.6 |
| ZAW_QC_FOLLOW_02 | Follow me (alt) | ကဲ၊ လာ။ နောက်မကျန်နဲ့။ | Right, come on. Don't fall behind. | hurrying people along | 1.4 |
| ZAW_QC_HELP_01 | Help! | ဟေ့! ကူကြစမ်း! | Hey! Give me a hand! | shouted | 0.9 |
| ZAW_QC_HELP_02 | Help! (alt) | လာကြပါဦးကွ! | Get over here! | rough, urgent | 0.9 |
| ZAW_QC_HELP_03 | Help! (alt) | ဒီမှာ! မြန်မြန်! | Here! Quick! | breathless shout | 0.9 |
| ZAW_QC_FOUND_01 | I found something | ဟေ့… ဒီမှာ တစ်ခု ရှိတယ်။ | Hey… there's something here. | lower, cautious | 1.4 |
| ZAW_QC_FOUND_02 | I found something (alt) | ဒါ ကြည့်စမ်း။ | Take a look at this. | gruff | 0.9 |
| ZAW_QC_SAWGHOST_01 | I saw the ghost | ကျတ်ကို မြင်လိုက်တယ်။ | I saw the ghost. | hard, flat | 1.2 |
| ZAW_QC_SAWGHOST_02 | I saw the ghost (alt) | မြင်တယ်ကွ… ငါ့မျက်လုံးနဲ့ ကိုယ်တိုင်။ | I saw it… with my own eyes. | insistent | 1.8 |
| ZAW_QC_TOGETHER_01 | Stay together | စုနေကြ။ တစ်ယောက်မှ ခွဲမထွက်နဲ့။ | Stick together. Nobody wanders off. | commanding | 1.8 |
| ZAW_QC_WAIT_01 | Wait | နေဦး။ | Hold on. | short, low | 0.6 |
| ZAW_QC_GOTO_ENTRANCE | I'm going to: Village Entrance | ရွာထိပ်ဘက် ထွက်မယ်။ | Heading to the Village Entrance. | brisk | 1.4 |
| ZAW_QC_GOTO_TEASHOP | I'm going to: Tea Shop | လက်ဖက်ရည်ဆိုင်ဘက် ထွက်မယ်။ | Heading to the Tea Shop. | brisk | 1.4 |
| ZAW_QC_GOTO_SQUARE | I'm going to: Square | ရွာလယ်ကွင်းဘက် ထွက်မယ်။ | Heading to the Square. | brisk | 1.4 |
| ZAW_QC_GOTO_RECORDS | I'm going to: Record Office | မှတ်တမ်းရုံးဘက် ထွက်မယ်။ | Heading to the Record Office. | brisk | 1.4 |
| ZAW_QC_GOTO_OLDBLDG | I'm going to: Old Building | အဆောက်အအုံဟောင်းဘက် ထွက်မယ်။ | Heading to the Old Building. | brisk | 1.4 |
| ZAW_QC_GOTO_WELL | I'm going to: Well | ရေတွင်းဘက် ထွက်မယ်။ | Heading to the Well. | brisk | 1.4 |
| ZAW_QC_GOTO_RIVER | I'm going to: River Path | မြစ်ကမ်းလမ်းဘက် ထွက်မယ်။ | Heading to the River Path. | brisk; a touch more hushed (dark zone) | 1.4 |
| ZAW_QC_GOTO_FOREST | I'm going to: Forest Edge | တောစပ်ဘက် ထွက်မယ်။ | Heading to the Forest Edge. | brisk; a touch more hushed (dark zone) | 1.4 |
| ZAW_QC_WASAT_ENTRANCE | I was at: Village Entrance | ရွာထိပ်မှာပဲ ရှိနေတာ။ | I was at the Village Entrance. The whole time. | blunt | 1.6 |
| ZAW_QC_WASAT_TEASHOP | I was at: Tea Shop | လက်ဖက်ရည်ဆိုင်မှာပဲ ရှိနေတာ။ | I was at the Tea Shop. The whole time. | blunt | 1.6 |
| ZAW_QC_WASAT_SQUARE | I was at: Square | ရွာလယ်ကွင်းမှာပဲ ရှိနေတာ။ | I was at the Square. The whole time. | blunt | 1.6 |
| ZAW_QC_WASAT_RECORDS | I was at: Record Office | မှတ်တမ်းရုံးမှာပဲ ရှိနေတာ။ | I was at the Record Office. The whole time. | blunt | 1.6 |
| ZAW_QC_WASAT_OLDBLDG | I was at: Old Building | အဆောက်အအုံဟောင်းမှာပဲ ရှိနေတာ။ | I was at the Old Building. The whole time. | blunt | 1.6 |
| ZAW_QC_WASAT_WELL | I was at: Well | ရေတွင်းမှာပဲ ရှိနေတာ။ | I was at the Well. The whole time. | blunt | 1.6 |
| ZAW_QC_WASAT_RIVER | I was at: River Path | မြစ်ကမ်းလမ်းမှာပဲ ရှိနေတာ။ | I was at the River Path. The whole time. | blunt; a touch more hushed (dark zone) | 1.6 |
| ZAW_QC_WASAT_FOREST | I was at: Forest Edge | တောစပ်မှာပဲ ရှိနေတာ။ | I was at the Forest Edge. The whole time. | blunt; a touch more hushed (dark zone) | 1.6 |
| ZAW_QC_NEAR_ENTRANCE | Add-on after SAWGHOST: near the: Village Entrance | ရွာထိပ်နားမှာ! | Near the Village Entrance! | barked | 1.2 |
| ZAW_QC_NEAR_TEASHOP | Add-on after SAWGHOST: near the: Tea Shop | လက်ဖက်ရည်ဆိုင်နားမှာ! | Near the Tea Shop! | barked | 1.2 |
| ZAW_QC_NEAR_SQUARE | Add-on after SAWGHOST: near the: Square | ရွာလယ်ကွင်းနားမှာ! | Near the Square! | barked | 1.2 |
| ZAW_QC_NEAR_RECORDS | Add-on after SAWGHOST: near the: Record Office | မှတ်တမ်းရုံးနားမှာ! | Near the Record Office! | barked | 1.2 |
| ZAW_QC_NEAR_OLDBLDG | Add-on after SAWGHOST: near the: Old Building | အဆောက်အအုံဟောင်းနားမှာ! | Near the Old Building! | barked | 1.2 |
| ZAW_QC_NEAR_WELL | Add-on after SAWGHOST: near the: Well | ရေတွင်းနားမှာ! | Near the Well! | barked | 1.2 |
| ZAW_QC_NEAR_RIVER | Add-on after SAWGHOST: near the: River Path | မြစ်ကမ်းလမ်းနားမှာ! | Near the River Path! | barked; a touch more hushed (dark zone) | 1.2 |
| ZAW_QC_NEAR_FOREST | Add-on after SAWGHOST: near the: Forest Edge | တောစပ်နားမှာ! | Near the Forest Edge! | barked; a touch more hushed (dark zone) | 1.2 |

### C. Day and vote

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| ZAW_VOTE_TRUST_01 | I trust ___ (+ NAME) | ငါ ယုံတာက… | I trust… | gruff but sure | 0.9 |
| ZAW_VOTE_DISTRUST_01 | I don't trust ___ (+ NAME) | ငါ မယုံတာက… | I don't trust… | hard | 0.9 |
| ZAW_VOTE_FOR_01 | I vote for ___ (+ NAME) | ငါ့မဲက… | My vote's on… | decisive | 0.8 |
| ZAW_VOTE_SKIP_01 | Skip | ကျော်။ မသေချာဘဲ လူကို ပစ်မထားဘူး။ | Skip. I don't leave someone behind on a hunch. | stubborn, heavy | 2.2 |
| ZAW_VOTE_NOTME_01 | It wasn't me | ငါ မဟုတ်ဘူး။ | It wasn't me. | flat, annoyed | 0.8 |
| ZAW_VOTE_NOTME_02 | It wasn't me (alt) | ငါ မဟုတ်ဘူးကွာ! ဘာလို့ ငါ့ကို ကြည့်နေကြတာလဲ။ | It wasn't me! Why are you all looking at me? | angry to hide fear | 2.4 |
| ZAW_VOTE_WHERE_01 | Where were you? (NAME +) | ဘယ်ရောက်နေတာလဲ။ | Where'd you get to? | blunt | 0.9 |
| ZAW_NAME_HTET | Name clip: Htet | ထက်အောင် | Htet Aung | plain, falling | 0.6 |
| ZAW_NAME_MAYTHU | Name clip: May Thu | မေသူ | May Thu | plain, slightly softer | 0.6 |
| ZAW_NAME_SULAE | Name clip: Su Lae | စုလဲ့ | Su Lae | plain, falling | 0.6 |
| ZAW_NAME_KHINMYA | Name clip: Daw Khin Mya | ဆရာမ | Teacher (Daw Khin Mya) | respectful, a little lower | 0.6 |
| ZAW_NAME_KAUNG | Name clip: Kaung | ကောင်းခန့် | Kaung | plain, falling | 0.6 |

### D. Reactions

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| ZAW_REACT_STARTLE_01 | Startled | ဟာ! | [startled] Hah! | gruff, short | 0.5 |
| ZAW_REACT_STARTLE_02 | Startled (alt) | ဟေ့! | Hey! | sharp, defensive | 0.5 |
| ZAW_REACT_SCARED_01 | Scared, low | …ဘာသံလဲ။ | …what was that? | low, listening | 1.0 |
| ZAW_REACT_SCARED_02 | Scared, low (alt) | ဒီလမ်း… မကောင်းဘူး။ | This road… it's not right. | muttered | 1.4 |
| ZAW_REACT_TERRIFIED_01 | Terrified | ပြေး! ငါ နောက်က ပါတယ်၊ ပြေး! | Run! I'm right behind you, run! | shouting, protective | 1.6 |
| ZAW_REACT_TERRIFIED_02 | Terrified (alt) | မဟုတ်ဘူး… ဒီတစ်ခါတော့ မဖြစ်စေရဘူး… | No… not this time… | through teeth, shaken | 1.8 |
| ZAW_REACT_SEEGHOST_01 | Sees the ghost form | ဟိုမှာ… ဟိုမှာ ရပ်နေတယ်။ | There… it's standing there. | frozen, low | 1.4 |
| ZAW_REACT_SEEGHOST_02 | Sees the ghost form (alt) | လှည့်မကြည့်နဲ့! ဆက်သွား! | Don't look back! Keep going! | loud, urgent | 1.2 |
| ZAW_REACT_LANTERNOUT_01 | Lantern goes out | မီးသေသွားပြီ… နေဦး၊ ဓာတ်မီး ရှိတယ်။ | Light's dead… hang on, I've got a torch. | practical under stress | 1.8 |
| ZAW_REACT_TEAMCAUGHT_01 | A teammate is caught | ဟာ… မဟုတ်ဘူး! ပြန်သွားမယ်! | No…! I'm going back! | anguished, loud | 1.4 |
| ZAW_REACT_TEAMCAUGHT_02 | A teammate is caught (alt) | တစ်ယောက် ကျန်ခဲ့ပြီ… | Someone got left behind… | hollow, quiet | 1.2 |
| ZAW_REACT_GRABBED_01 | Grabbed | ဟမ်—! | [grunt] Hmph—! | deep grunt | 0.5 |
| ZAW_REACT_GRABBED_02 | Struggling (loop) | အင့်… ဟွန့်… အင့်…! | [heavy struggle grunts] | strong effort, chest voice | 2.0 |
| ZAW_REACT_GRABBED_03 | Struggling (alt) | လွှတ်စမ်းကွာ! | Let go of me! | furious | 0.9 |
| ZAW_REACT_BREAKFREE_01 | Breaks free | ဟား! လွတ်ပြီ! | Ha! I'm loose! | triumphant gasp | 0.9 |
| ZAW_REACT_BREAKFREE_02 | Breaks free (alt) | ဒီလောက်နဲ့ မရဘူးကွ။ | Takes more than that. | panting, defiant | 1.2 |
| ZAW_REACT_CAUGHT_01 | Caught, becomes lost (last breath) | …သူရ? | …Thura? | fading, almost hopeful | 0.8 |
| ZAW_REACT_CAUGHT_02 | Caught (alt, non-verbal) | ဟ… | [short breath, fading] | low, cut off | 0.8 |
| ZAW_REACT_FREED_01 | Freed / helped up (thanks) | ကျေးဇူးပဲ။ …ကျေးဇူးပဲကွာ။ | Thanks. …Really, thanks. | gruff, then softer | 1.6 |
| ZAW_REACT_FREED_02 | Freed (alt) | ကောင်းတယ်။ ကားခ မယူတော့ဘူး။ | Good one. Your ride's free. | rough warmth, a joke | 1.6 |
| ZAW_REACT_OBJDONE_01 | Objective done | ပြီးပြီ။ ဆက်သွား။ | Done. Move on. | brisk | 1.0 |
| ZAW_REACT_OBJDONE_02 | Objective done (alt; Check the van) | ကဲ၊ တစ်ခု ပြီးပြီ။ | Right, that's one. | satisfied grunt | 1.0 |
| ZAW_REACT_OBJFAIL_01 | Objective failed | ဟာ… မရဘူး။ | Damn… no good. | frustrated (no swear word in Burmese) | 0.9 |
| ZAW_REACT_CLUE_01 | Finds a clue | ဒီရွှံ့… မြစ်ဘက်က လာတာ။ | This mud… it came from the river. | squinting, sure | 1.6 |
| ZAW_REACT_CLUE_02 | Finds a clue (alt) | ဒီလမ်း မရှိခဲ့ဘူး။ သေချာတယ်။ | This path wasn't here before. I'm sure of it. | uneasy | 1.8 |
| ZAW_REACT_FAMILIAR_01 | Strange-familiar moment (paths loop back) | ဘယ်လမ်းက သွားသွား… ဒီကိုပဲ ပြန်ရောက်နေတယ်။ | Whatever road I take… I end up back here. | disturbed, low; the most scared he gets | 2.2 |
| ZAW_REACT_MORNING_01 | Relief at morning | မိုးလင်းပြီကွ။ ကားဆီ သွားမယ်။ | It's light. I'm going to the van. | gruff relief | 1.6 |
| ZAW_REACT_MORNING_02 | Relief at morning (alt) | ဟူး… ကဲ၊ လူစုံလား။ | [exhale] Right, everyone here? | head count voice | 1.4 |

### E. Ability callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| ZAW_ABIL_SECONDWIND_01 | Second wind (sprint burst). Starts after the taps, never on them. | ကဲ… သွားမယ်! | Right… let's go! | a breath in, then push | 0.9 |
| ZAW_ABIL_SECONDWIND_02 | Second wind (alt) | သွားပြီ! နောက်က လိုက်ခဲ့! | Off we go! Keep up! | energised | 1.2 |
| ZAW_ABIL_ROUTE_01 | Route Sense (လမ်းကျွမ်း): extra move / knows the way | ရွာလယ်က ဒီဘက်။ မှောင်လည်း ငါ မမှားဘူး။ | The Square's this way. Dark or not, I don't get it wrong. | proud | 2.4 |
| ZAW_ABIL_SHORTCUT_01 | Shortcut revealed | ဒီဘက်က ဖြတ်လမ်း ရှိတယ်။ လိုက်ခဲ့။ | There's a shortcut through here. Follow. | confident | 1.8 |
| ZAW_ABIL_HEADLIGHTS_01 | Headlights (torch beam) | မီးဖွင့်ပြီ! အခု မြန်မြန်! | Light's on! Now, quick! | shouted | 1.2 |
| ZAW_ABIL_HEADLIGHTS_02 | Headlights (alt; beam hits the ghost) | ဟေ့! ရပ်စမ်း! | Hey! Stop right there! | roaring | 0.8 |

### F. Banished, win, lose

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| ZAW_END_BANISHED_01 | Banished, was a traveler | ကောင်းပြီ… ငါ့ကို ထားခဲ့ကြ။ ဒါပေမဲ့ ကိုယ့်လူချင်း ထားမခဲ့ကြနဲ့။ | Fine… leave me. But don't leave each other. | heavy, sincere | 2.5 |
| ZAW_END_BANISHED_02 | Banished, was a traveler (alt) | ငါ မဟုတ်ဘူးလို့… ဟူး။ သွားကြ။ | I told you it wasn't… [sigh] Go on. | gives up, tired | 2.0 |
| ZAW_END_BANISHED_GHOST_01 | Banished, was the ghost | လမ်းဟောင်းက… အမြဲ ဖွင့်ထားတယ်။ | The old road… is always open. | quiet, friendly, wrong | 1.8 |
| ZAW_END_WIN_01 | Travelers win | ကဲ၊ ကားပေါ် တက်ကြ။ အိမ်ပြန်မယ်။ | Right, everyone in the van. We're going home. | warm, loud | 2.0 |
| ZAW_END_LOSE_01 | Travelers lose | ငါ့တာဝန်ပဲ… အားလုံး ငါ့တာဝန်ပဲ… | My responsibility… all of it… | broken, low | 2.0 |
| ZAW_END_GHOSTWIN_01 | Ghost wins, this face was the ghost | ကားပေါ် တက်ကြလေ… ဒီတစ်ခါ ဘယ်ကိုမှ မသွားတော့ဘူး။ | Get in the van… this time we're not going anywhere. | friendly driver voice, slow | 2.5 |

### G. Story hints

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| ZAW_STORY_01 | Forest Edge at night (low chance; a distant voice SFX may precede it) | သူရ…? သူရလား! ပြန်ဖြေစမ်း! | Thura…? Is that you? Answer me! | first a whisper, then a desperate shout | 2.2 |
| ZAW_STORY_02 | Village Entrance, night | ဒီလမ်းခွ… ဟိုတုန်းကအတိုင်းပဲ။ | This turnoff… just like back then. | quiet, haunted | 1.8 |
| ZAW_STORY_03 | Check the van objective | ကားက ဘာမှ မဖြစ်ဘူး။ ဒါပေမဲ့ စက်မနိုးဘူး။ | Nothing wrong with the van. It just won't start. | baffled, irritated | 2.2 |

---

## 4. Su Lae Yee (စုလဲ့ရည်) · 26 · Mawlamyine · telecom tower technician

**Voice:** fast, clipped, competent; teasing, especially with her cousin Kaung. Talks to her equipment under her breath. Values: reliability, keeping your word. Fear: silence, losing contact. Prefix `SULAE`.

### A. Character select

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| SULAE_INTRO_01 | Character select | စုလဲ့ရည်။ တာဝါ ပြင်တဲ့သူ။ ပျက်နေတာ ပြ… ပြင်ပေးမယ်။ | Su Lae Yee. I fix towers. Show me what's broken… I'll fix it. | quick, confident, a grin | 3.2 |
| SULAE_INTRO_02 | Character select (alt; kit quote) | ချို့ယွင်းချက်တိုင်းမှာ အကြောင်းရင်း ရှိတယ်။ မင်းဟာ ပြောပါဦး။ | Every fault has a cause. Tell me yours. | teasing challenge | 3.2 |

### B. Quick-chat callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| SULAE_QC_HERE_01 | Over here | ဒီမှာ! | Over here! | sharp, clear | 0.6 |
| SULAE_QC_HERE_02 | Over here (alt) | ဒီဘက်၊ မြန်မြန်! | This way, quick! | fast | 0.9 |
| SULAE_QC_FOLLOW_01 | Follow me | နောက်က လိုက်။ မေးခွန်း မမေးနဲ့။ | Follow me. No questions. | brisk, teasing | 1.4 |
| SULAE_QC_FOLLOW_02 | Follow me (alt) | လာ လာ လာ၊ ဒီဘက်။ | Come on, come on, this way. | rapid | 1.2 |
| SULAE_QC_HELP_01 | Help! | ကူကြဦး! | Help! | loud | 0.7 |
| SULAE_QC_HELP_02 | Help! (alt) | ဟေ့! ဒီမှာ ပြဿနာ ရှိတယ်! | Hey! Problem over here! | shouted, still in control | 1.4 |
| SULAE_QC_HELP_03 | Help! (alt) | ကြားလား? တစ်ယောက်ယောက်… ကူကြဦး! | Can anyone hear me? Somebody… help! | fear of silence breaking through | 1.8 |
| SULAE_QC_FOUND_01 | I found something | တွေ့ပြီ။ | Found something. | quick, pleased | 0.6 |
| SULAE_QC_FOUND_02 | I found something (alt) | စိတ်ဝင်စားစရာ… ဒါ ကြည့်။ | Interesting… look at this. | curious, fast | 1.4 |
| SULAE_QC_SAWGHOST_01 | I saw the ghost | ကျတ်ကို မြင်လိုက်တယ်။ | I saw the ghost. | tight | 1.1 |
| SULAE_QC_SAWGHOST_02 | I saw the ghost (alt) | မြင်လိုက်တယ်။ မျက်စိမှားတာ မဟုတ်ဘူး၊ မှတ်ထား။ | I saw it. Not my eyes playing tricks. Mark that. | defiant, factual | 2.2 |
| SULAE_QC_TOGETHER_01 | Stay together | အတူတူ နေကြ။ အသံ ဆက်ပေးနေကြ။ | Stay together. Keep talking so I can hear you. | firm, a little anxious | 1.8 |
| SULAE_QC_WAIT_01 | Wait | ခဏ၊ ခဏ… | Wait, wait… | rapid | 0.8 |
| SULAE_QC_GOTO_ENTRANCE | I'm going to: Village Entrance | ရွာထိပ် သွားပြီ။ | Heading to the Village Entrance. | quick, already moving | 1.2 |
| SULAE_QC_GOTO_TEASHOP | I'm going to: Tea Shop | လက်ဖက်ရည်ဆိုင် သွားပြီ။ | Heading to the Tea Shop. | quick, already moving | 1.2 |
| SULAE_QC_GOTO_SQUARE | I'm going to: Square | ရွာလယ်ကွင်း သွားပြီ။ | Heading to the Square. | quick, already moving | 1.2 |
| SULAE_QC_GOTO_RECORDS | I'm going to: Record Office | မှတ်တမ်းရုံး သွားပြီ။ | Heading to the Record Office. | quick, already moving | 1.2 |
| SULAE_QC_GOTO_OLDBLDG | I'm going to: Old Building | အဆောက်အအုံဟောင်း သွားပြီ။ | Heading to the Old Building. | quick, already moving | 1.2 |
| SULAE_QC_GOTO_WELL | I'm going to: Well | ရေတွင်း သွားပြီ။ | Heading to the Well. | quick, already moving | 1.2 |
| SULAE_QC_GOTO_RIVER | I'm going to: River Path | မြစ်ကမ်းလမ်း သွားပြီ။ | Heading to the River Path. | quick, already moving; a touch more hushed (dark zone) | 1.2 |
| SULAE_QC_GOTO_FOREST | I'm going to: Forest Edge | တောစပ် သွားပြီ။ | Heading to the Forest Edge. | quick, already moving; a touch more hushed (dark zone) | 1.2 |
| SULAE_QC_WASAT_ENTRANCE | I was at: Village Entrance | ရွာထိပ်မှာ။ အဲ့မှာ ရှိနေတာ။ | The Village Entrance. That's where I was. | clipped, factual | 1.6 |
| SULAE_QC_WASAT_TEASHOP | I was at: Tea Shop | လက်ဖက်ရည်ဆိုင်မှာ။ အဲ့မှာ ရှိနေတာ။ | The Tea Shop. That's where I was. | clipped, factual | 1.6 |
| SULAE_QC_WASAT_SQUARE | I was at: Square | ရွာလယ်ကွင်းမှာ။ အဲ့မှာ ရှိနေတာ။ | The Square. That's where I was. | clipped, factual | 1.6 |
| SULAE_QC_WASAT_RECORDS | I was at: Record Office | မှတ်တမ်းရုံးမှာ။ အဲ့မှာ ရှိနေတာ။ | The Record Office. That's where I was. | clipped, factual | 1.6 |
| SULAE_QC_WASAT_OLDBLDG | I was at: Old Building | အဆောက်အအုံဟောင်းမှာ။ အဲ့မှာ ရှိနေတာ။ | The Old Building. That's where I was. | clipped, factual | 1.6 |
| SULAE_QC_WASAT_WELL | I was at: Well | ရေတွင်းမှာ။ အဲ့မှာ ရှိနေတာ။ | The Well. That's where I was. | clipped, factual | 1.6 |
| SULAE_QC_WASAT_RIVER | I was at: River Path | မြစ်ကမ်းလမ်းမှာ။ အဲ့မှာ ရှိနေတာ။ | The River Path. That's where I was. | clipped, factual; a touch more hushed (dark zone) | 1.6 |
| SULAE_QC_WASAT_FOREST | I was at: Forest Edge | တောစပ်မှာ။ အဲ့မှာ ရှိနေတာ။ | The Forest Edge. That's where I was. | clipped, factual; a touch more hushed (dark zone) | 1.6 |
| SULAE_QC_NEAR_ENTRANCE | Add-on after SAWGHOST: near the: Village Entrance | ရွာထိပ်နား! | Near the Village Entrance! | sharp | 1.0 |
| SULAE_QC_NEAR_TEASHOP | Add-on after SAWGHOST: near the: Tea Shop | လက်ဖက်ရည်ဆိုင်နား! | Near the Tea Shop! | sharp | 1.0 |
| SULAE_QC_NEAR_SQUARE | Add-on after SAWGHOST: near the: Square | ရွာလယ်ကွင်းနား! | Near the Square! | sharp | 1.0 |
| SULAE_QC_NEAR_RECORDS | Add-on after SAWGHOST: near the: Record Office | မှတ်တမ်းရုံးနား! | Near the Record Office! | sharp | 1.0 |
| SULAE_QC_NEAR_OLDBLDG | Add-on after SAWGHOST: near the: Old Building | အဆောက်အအုံဟောင်းနား! | Near the Old Building! | sharp | 1.0 |
| SULAE_QC_NEAR_WELL | Add-on after SAWGHOST: near the: Well | ရေတွင်းနား! | Near the Well! | sharp | 1.0 |
| SULAE_QC_NEAR_RIVER | Add-on after SAWGHOST: near the: River Path | မြစ်ကမ်းလမ်းနား! | Near the River Path! | sharp; a touch more hushed (dark zone) | 1.0 |
| SULAE_QC_NEAR_FOREST | Add-on after SAWGHOST: near the: Forest Edge | တောစပ်နား! | Near the Forest Edge! | sharp; a touch more hushed (dark zone) | 1.0 |

### C. Day and vote

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| SULAE_VOTE_TRUST_01 | I trust ___ (+ NAME) | ငါ ယုံတာက… | I trust… | quick, sure | 0.8 |
| SULAE_VOTE_DISTRUST_01 | I don't trust ___ (+ NAME) | ငါ မယုံတာက… | I don't trust… | cool | 0.8 |
| SULAE_VOTE_FOR_01 | I vote for ___ (+ NAME) | ငါ့မဲက… | My vote's on… | decisive | 0.7 |
| SULAE_VOTE_SKIP_01 | Skip | ကျော်။ ဒေတာ မလုံလောက်ဘူး။ | Skip. Not enough data. | dry, quick | 1.4 |
| SULAE_VOTE_NOTME_01 | It wasn't me | ငါ မဟုတ်ဘူး။ | It wasn't me. | flat | 0.7 |
| SULAE_VOTE_NOTME_02 | It wasn't me (alt) | ငါလား? တကယ်? တစ်ညလုံး ပြင်နေတာလေ။ | Me? Seriously? I was fixing things all night. | incredulous, teasing | 2.0 |
| SULAE_VOTE_WHERE_01 | Where were you? (NAME +) | ဘယ်မှာ ရှိနေတာလဲ၊ တိတိကျကျ။ | Where were you? Exactly. | interrogating | 1.4 |
| SULAE_NAME_HTET | Name clip: Htet | ကိုထက် | Ko Htet | plain, falling | 0.6 |
| SULAE_NAME_MAYTHU | Name clip: May Thu | မမေသူ | Ma May Thu | plain, falling | 0.7 |
| SULAE_NAME_ZAW | Name clip: Zaw | ကိုဇော် | Ko Zaw | plain, falling | 0.6 |
| SULAE_NAME_KHINMYA | Name clip: Daw Khin Mya | ဒေါ်ခင်မြ | Daw Khin Mya | plain, respectful | 0.8 |
| SULAE_NAME_KAUNG | Name clip: Kaung | ကောင်းခန့် | Kaung | plain (a hint of big-cousin exasperation) | 0.6 |

### D. Reactions

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| SULAE_REACT_STARTLE_01 | Startled | ဟယ်! | [startled] Hey! | sharp | 0.5 |
| SULAE_REACT_STARTLE_02 | Startled (alt) | ဟဲ့! | Whoa! | quick | 0.5 |
| SULAE_REACT_SCARED_01 | Scared, low | ဒါ… အကြောင်းရင်း ရှိရမယ်။ ရှိရမယ်။ | There's… a reason for this. There has to be. | whispered, reasoning with herself | 1.8 |
| SULAE_REACT_SCARED_02 | Scared, low (alt) | လိုင်း… ပြတ်သွားပြီ။ | Signal's… gone. | quiet, frightened | 1.2 |
| SULAE_REACT_TERRIFIED_01 | Terrified | ပြေး! စကားမပြောနဲ့၊ ပြေး! | Run! Don't talk, run! | loud, cracking | 1.2 |
| SULAE_REACT_TERRIFIED_02 | Terrified (alt) | မဟုတ်ဘူး… ဒါ တိုင်းလို့ မရဘူး… | No… you can't measure this… | breathless | 1.6 |
| SULAE_REACT_SEEGHOST_01 | Sees the ghost form | အဲ့ဒါ… ဘာကြီးလဲ။ | What… is that thing? | stunned | 1.0 |
| SULAE_REACT_SEEGHOST_02 | Sees the ghost form (alt) | မီတာ ရူးနေပြီ… ဒီနားမှာပဲ။ | The meter's going crazy… it's right here. | fast whisper | 1.6 |
| SULAE_REACT_LANTERNOUT_01 | Lantern goes out | မီးသေပြီ။ ခေါင်းမီး… ခေါင်းမီး… | Light's dead. Headlamp… headlamp… | fumbling, fast | 1.6 |
| SULAE_REACT_TEAMCAUGHT_01 | A teammate is caught | ဟေ့… ဟေ့! ပြန်ဖြေစမ်း! | Hey… hey! Answer me! | rising panic | 1.2 |
| SULAE_REACT_TEAMCAUGHT_02 | A teammate is caught (alt) | တစ်ယောက် ပျောက်သွားပြီ… ဆက်သွယ်လို့ မရဘူး။ | Someone's gone… I can't reach them. | shaken | 2.0 |
| SULAE_REACT_GRABBED_01 | Grabbed | ဟက်—! | [gasp] Hk—! | caught breath | 0.5 |
| SULAE_REACT_GRABBED_02 | Struggling (loop) | အင့်… ဟွန့်… အင့်…! | [struggle grunts] | wiry effort, fast breaths | 2.0 |
| SULAE_REACT_GRABBED_03 | Struggling (alt) | လွှတ်! လွှတ်ဆို! | Let go! I said let go! | furious | 1.0 |
| SULAE_REACT_BREAKFREE_01 | Breaks free | ဟား! လွတ်ပြီ! | Ha! Got out! | triumphant | 0.8 |
| SULAE_REACT_BREAKFREE_02 | Breaks free (alt) | ငါ့ကို ဒီလောက် လွယ်မယ် ထင်လား။ | Thought I'd be that easy? | panting, cocky | 1.6 |
| SULAE_REACT_CAUGHT_01 | Caught, becomes lost (last breath) | ကောင်းခန့်… ဂရုစိုက်… | Kaung… be careful… | fading | 1.2 |
| SULAE_REACT_CAUGHT_02 | Caught (alt, non-verbal) | ဟ… | [short breath, fading] | cut off | 0.8 |
| SULAE_REACT_FREED_01 | Freed / helped up (thanks) | …ကျေးဇူး။ ဘယ်သူ့ကိုမှ မပြောနဲ့။ | …Thanks. Don't tell anyone. | embarrassed, quick | 1.6 |
| SULAE_REACT_FREED_02 | Freed (alt) | ကောင်းပြီ။ နောက်တစ်ခါ ငါ ကယ်မယ်။ | Okay. Next time I save you. | competitive gratitude | 1.6 |
| SULAE_REACT_OBJDONE_01 | Objective done | ပြီးပြီ။ လွယ်လွယ်လေး။ | Done. Easy. | smug | 1.0 |
| SULAE_REACT_OBJDONE_02 | Objective done (alt; Wake the loudspeaker) | ပြင်ပြီးပြီ။ နောက်တစ်ခု။ | Fixed. Next. | brisk | 1.0 |
| SULAE_REACT_OBJFAIL_01 | Objective failed | ဘာလို့ မရတာလဲ… ရသင့်တယ်လေ။ | Why won't it… it should work. | angry at herself | 1.6 |
| SULAE_REACT_CLUE_01 | Finds a clue | ဘယ်အချိန်က ဖြစ်တာလဲ… အချိန် မှတ်ထားမယ်။ | When did this happen… I'll log the time. | methodical | 1.8 |
| SULAE_REACT_CLUE_02 | Finds a clue (alt; warm lamp trace) | ဒီမီးအိမ် နွေးနေသေးတယ်။ ခုနကပဲ ငြိမ်းသွားတာ။ | This lamp's still warm. It only just went out. | quick deduction | 2.0 |
| SULAE_REACT_FAMILIAR_01 | Strange-familiar moment (interference) | ဒီအသံ… ငါ့ log ထဲက အသံနဲ့ တူတယ်။ | This noise… it matches my logs. | hushed, unsettled | 1.8 |
| SULAE_REACT_MORNING_01 | Relief at morning | မိုးလင်းပြီ။ …လိုင်း နည်းနည်း မိလာပြီ! | Morning. …I've got a bit of signal! | relief turning to joy | 2.0 |
| SULAE_REACT_MORNING_02 | Relief at morning (alt) | ဟူး… နာမည်ခေါ်မယ်။ အားလုံး ထူးကြ။ | [exhale] Roll call. Everyone answer. | tired, needs to hear voices | 1.8 |

### E. Ability callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| SULAE_ABIL_QUICKFIX_01 | Quick fix (faster repair objective) | လာစမ်းပါ… လာစမ်းပါ… ရပြီ! | Come on… come on… got it! | muttered to the equipment, then bright | 1.8 |
| SULAE_ABIL_QUICKFIX_02 | Quick fix (alt) | ကြိုး နှစ်ချောင်း… ဒါပဲ။ | Two wires… that's it. | focused, matter-of-fact | 1.2 |
| SULAE_ABIL_SWEEP_01 | Signal Sweep (လှိုင်းစစ်) start | စကင်ဖတ်နေတယ်… တိတ်တိတ်နေ။ | Scanning… quiet. | low, concentrating | 1.4 |
| SULAE_ABIL_SWEEP_02 | Signal Sweep result | ဟိုဘက်… ဟိုဘက်မှာ တစ်ခုခု ရှိတယ်။ | That way… something's over that way. | whispered urgency | 1.6 |
| SULAE_ABIL_RESTORE_01 | Restore (dead light on) | မီးလာပြီ! ကြာကြာ မခံဘူးနော်! | Lights on! It won't last! | quick shout | 1.4 |
| SULAE_ABIL_JAM_01 | Jam a door | တံခါး ဆို့ပြီးပြီ။ ခဏတော့ ခံမယ်။ | Door's jammed. It'll hold a bit. | brisk | 1.6 |

### F. Banished, win, lose

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| SULAE_END_BANISHED_01 | Banished, was a traveler | ငါ မဟုတ်ဘူး… ကောင်းခန့်ကို ကြည့်ထားကြ၊ နော်။ | It wasn't me… look after Kaung, okay? | angry, then soft | 2.2 |
| SULAE_END_BANISHED_02 | Banished, was a traveler (alt) | မှားပြီ။ အမှားကနေ သင်ကြ… မြန်မြန်။ | Wrong call. Learn from it… fast. | clipped | 1.8 |
| SULAE_END_BANISHED_GHOST_01 | Banished, was the ghost | နှစ်နာရီ ဆယ့်သုံးမိနစ်… ပြန်ဆုံမယ်။ | Two thirteen… see you then. | light, cheerful, wrong | 2.0 |
| SULAE_END_WIN_01 | Travelers win | ပြင်ပြီးပြီ။ …ကဲ၊ အိမ်ပြန်မယ်။ | Fixed. …Right. Home. | pleased, tired | 1.8 |
| SULAE_END_LOSE_01 | Travelers lose | ဆက်သွယ်လို့… မရတော့ဘူး… | I can't… reach anyone… | fading | 1.6 |
| SULAE_END_GHOSTWIN_01 | Ghost wins, this face was the ghost | အသံ မရှိတော့ဘူး… ဘယ်သူမှ ထူးမှာ မဟုတ်ဘူး။ | No more sound… nobody's going to answer. | soft, satisfied | 2.2 |

### G. Story hints

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| SULAE_STORY_01 | 2 a.m. turn at night (low chance) | နှစ်နာရီ ဆယ့်သုံးမိနစ်။ ပြန်လာပြန်ပြီ။ | Two thirteen. It's back. | dead quiet | 1.6 |
| SULAE_STORY_02 | Square, near the loudspeaker | မီးမရှိဘဲနဲ့… ဒီအသံချဲ့စက် ဘယ်လို လွှင့်နေတာလဲ။ | No power… so how is this loudspeaker transmitting? | baffled, fast | 2.4 |
| SULAE_STORY_03 | Kaung is lost, Su Lae alive (low chance) | ကောင်းခန့်… ဖုန်းကိုင်စမ်းပါ… ကိုင်ပါ… | Kaung… pick up… please pick up… | whispered, close to tears | 2.2 |

---

## 5. Daw Khin Mya (ဒေါ်ခင်မြ) · 64 · Magway region · retired primary-school teacher

**Voice:** clear, careful pronunciation; warm and firm, occasionally sharp. Refers to herself as ဆရာမ ("Teacher") and to the others as ကလေးတို့ ("children"), as she did for 38 years. Never played as frail or comic for her age. Values: honesty, promises, every child's name. Fear: her memories not being believed. Prefix `KHINMYA`.

### A. Character select

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KHINMYA_INTRO_01 | Character select (kit quote) | ဒေါ်ခင်မြ ပါ။ နာမည် အရင်ပြော။ ပြီးမှ ဘာမြင်ခဲ့လဲ ပြော။ | I'm Daw Khin Mya. Tell me your name first. Then tell me what you saw. | teacher's classroom voice, kind but firm | 4.0 |
| KHINMYA_INTRO_02 | Character select (alt) | ဆရာမ နှစ်ပေါင်း သုံးဆယ့်ရှစ်နှစ် စာသင်ခဲ့တယ်။ ကလေးတွေ လိမ်ရင် ချက်ချင်း သိတယ်နော်။ | I taught for thirty-eight years. I know at once when children are lying. | dry, amused warning | 4.5 |

### B. Quick-chat callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KHINMYA_QC_HERE_01 | Over here | ဒီမှာ ကလေးတို့။ | Over here, children. | clear, carrying | 1.0 |
| KHINMYA_QC_HERE_02 | Over here (alt) | ဒီဘက် လာကြ။ | Come this way. | calm | 0.9 |
| KHINMYA_QC_FOLLOW_01 | Follow me | ဆရာမ နောက်က လိုက်ခဲ့ကြ။ | Follow me. | firm | 1.2 |
| KHINMYA_QC_FOLLOW_02 | Follow me (alt) | တန်းစီပြီး လိုက်ခဲ့။ မပြေးနဲ့။ | In a line, follow me. No running. | school-trip voice, gentle humour | 1.6 |
| KHINMYA_QC_HELP_01 | Help! | ကူကြပါဦး! | Help! | raised, strong | 0.8 |
| KHINMYA_QC_HELP_02 | Help! (alt) | ကလေးတို့! ဒီကို လာကြ! | Children! Come here! | commanding call | 1.2 |
| KHINMYA_QC_HELP_03 | Help! (alt) | တစ်ယောက်ယောက်… ကူပါဦးကွယ်! | Someone… please help! | strained, not frail | 1.4 |
| KHINMYA_QC_FOUND_01 | I found something | ဒီမှာ တစ်ခု တွေ့တယ်။ လာကြည့်ကြ။ | I found something. Come and look. | calm, interested | 1.6 |
| KHINMYA_QC_FOUND_02 | I found something (alt) | ဒါ အရေးကြီးတယ်။ လာကြည့်ကြ။ | This is important. Come and look. | serious | 1.4 |
| KHINMYA_QC_SAWGHOST_01 | I saw the ghost | ကျတ်ကို မြင်လိုက်တယ်။ | I saw the ghost. | steady | 1.2 |
| KHINMYA_QC_SAWGHOST_02 | I saw the ghost (alt) | ဆရာမ ကိုယ်တိုင် မြင်တယ်။ မျက်မှန်လည်း တပ်ထားတယ်နော်။ | I saw it myself. And I had my glasses on. | dignified, insisting on being believed | 2.4 |
| KHINMYA_QC_TOGETHER_01 | Stay together | အတူတူ နေကြ။ လက်ချင်း ကိုင်ထားကြ။ | Stay together. Hold hands. | calm authority | 1.6 |
| KHINMYA_QC_WAIT_01 | Wait | နေဦး။ ခဏ စောင့်ကြ။ | Wait. Hold on a moment. | measured | 1.2 |
| KHINMYA_QC_GOTO_ENTRANCE | I'm going to: Village Entrance | ဆရာမ ရွာထိပ်ဘက် သွားမယ်။ | I'm going to the Village Entrance. | informing the class | 1.8 |
| KHINMYA_QC_GOTO_TEASHOP | I'm going to: Tea Shop | ဆရာမ လက်ဖက်ရည်ဆိုင်ဘက် သွားမယ်။ | I'm going to the Tea Shop. | informing the class | 1.8 |
| KHINMYA_QC_GOTO_SQUARE | I'm going to: Square | ဆရာမ ရွာလယ်ကွင်းဘက် သွားမယ်။ | I'm going to the Square. | informing the class | 1.8 |
| KHINMYA_QC_GOTO_RECORDS | I'm going to: Record Office | ဆရာမ မှတ်တမ်းရုံးဘက် သွားမယ်။ | I'm going to the Record Office. | informing the class | 1.8 |
| KHINMYA_QC_GOTO_OLDBLDG | I'm going to: Old Building | ဆရာမ အဆောက်အအုံဟောင်းဘက် သွားမယ်။ | I'm going to the Old Building. | informing the class | 1.8 |
| KHINMYA_QC_GOTO_WELL | I'm going to: Well | ဆရာမ ရေတွင်းဘက် သွားမယ်။ | I'm going to the Well. | informing the class | 1.8 |
| KHINMYA_QC_GOTO_RIVER | I'm going to: River Path | ဆရာမ မြစ်ကမ်းလမ်းဘက် သွားမယ်။ | I'm going to the River Path. | informing the class; a touch more hushed (dark zone) | 1.8 |
| KHINMYA_QC_GOTO_FOREST | I'm going to: Forest Edge | ဆရာမ တောစပ်ဘက် သွားမယ်။ | I'm going to the Forest Edge. | informing the class; a touch more hushed (dark zone) | 1.8 |
| KHINMYA_QC_WASAT_ENTRANCE | I was at: Village Entrance | ဆရာမ ရွာထိပ်မှာ ရှိနေခဲ့တယ်။ | I was at the Village Entrance. | clear, certain | 1.8 |
| KHINMYA_QC_WASAT_TEASHOP | I was at: Tea Shop | ဆရာမ လက်ဖက်ရည်ဆိုင်မှာ ရှိနေခဲ့တယ်။ | I was at the Tea Shop. | clear, certain | 1.8 |
| KHINMYA_QC_WASAT_SQUARE | I was at: Square | ဆရာမ ရွာလယ်ကွင်းမှာ ရှိနေခဲ့တယ်။ | I was at the Square. | clear, certain | 1.8 |
| KHINMYA_QC_WASAT_RECORDS | I was at: Record Office | ဆရာမ မှတ်တမ်းရုံးမှာ ရှိနေခဲ့တယ်။ | I was at the Record Office. | clear, certain | 1.8 |
| KHINMYA_QC_WASAT_OLDBLDG | I was at: Old Building | ဆရာမ အဆောက်အအုံဟောင်းမှာ ရှိနေခဲ့တယ်။ | I was at the Old Building. | clear, certain | 1.8 |
| KHINMYA_QC_WASAT_WELL | I was at: Well | ဆရာမ ရေတွင်းမှာ ရှိနေခဲ့တယ်။ | I was at the Well. | clear, certain | 1.8 |
| KHINMYA_QC_WASAT_RIVER | I was at: River Path | ဆရာမ မြစ်ကမ်းလမ်းမှာ ရှိနေခဲ့တယ်။ | I was at the River Path. | clear, certain; a touch more hushed (dark zone) | 1.8 |
| KHINMYA_QC_WASAT_FOREST | I was at: Forest Edge | ဆရာမ တောစပ်မှာ ရှိနေခဲ့တယ်။ | I was at the Forest Edge. | clear, certain; a touch more hushed (dark zone) | 1.8 |
| KHINMYA_QC_NEAR_ENTRANCE | Add-on after SAWGHOST: near the: Village Entrance | ရွာထိပ်နားမှာ။ | Near the Village Entrance. | same tone as SAWGHOST | 1.2 |
| KHINMYA_QC_NEAR_TEASHOP | Add-on after SAWGHOST: near the: Tea Shop | လက်ဖက်ရည်ဆိုင်နားမှာ။ | Near the Tea Shop. | same tone as SAWGHOST | 1.2 |
| KHINMYA_QC_NEAR_SQUARE | Add-on after SAWGHOST: near the: Square | ရွာလယ်ကွင်းနားမှာ။ | Near the Square. | same tone as SAWGHOST | 1.2 |
| KHINMYA_QC_NEAR_RECORDS | Add-on after SAWGHOST: near the: Record Office | မှတ်တမ်းရုံးနားမှာ။ | Near the Record Office. | same tone as SAWGHOST | 1.2 |
| KHINMYA_QC_NEAR_OLDBLDG | Add-on after SAWGHOST: near the: Old Building | အဆောက်အအုံဟောင်းနားမှာ။ | Near the Old Building. | same tone as SAWGHOST | 1.2 |
| KHINMYA_QC_NEAR_WELL | Add-on after SAWGHOST: near the: Well | ရေတွင်းနားမှာ။ | Near the Well. | same tone as SAWGHOST | 1.2 |
| KHINMYA_QC_NEAR_RIVER | Add-on after SAWGHOST: near the: River Path | မြစ်ကမ်းလမ်းနားမှာ။ | Near the River Path. | same tone as SAWGHOST; a touch more hushed (dark zone) | 1.2 |
| KHINMYA_QC_NEAR_FOREST | Add-on after SAWGHOST: near the: Forest Edge | တောစပ်နားမှာ။ | Near the Forest Edge. | same tone as SAWGHOST; a touch more hushed (dark zone) | 1.2 |

### C. Day and vote

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KHINMYA_VOTE_TRUST_01 | I trust ___ (+ NAME) | ဆရာမ ယုံတာက… | I trust… | warm | 1.0 |
| KHINMYA_VOTE_DISTRUST_01 | I don't trust ___ (+ NAME) | ဆရာမ မယုံတာက… | I don't trust… | cool, deliberate | 1.0 |
| KHINMYA_VOTE_FOR_01 | I vote for ___ (+ NAME) | ဆရာမ မဲပေးမှာက… | My vote goes to… | formal | 1.0 |
| KHINMYA_VOTE_SKIP_01 | Skip | ကျော်မယ်။ အထောက်အထား မရှိဘဲ စွပ်စွဲလို့ မရဘူး။ | Skip. We can't accuse anyone without proof. | principled | 2.5 |
| KHINMYA_VOTE_NOTME_01 | It wasn't me | ဆရာမ မဟုတ်ဘူး။ | It wasn't me. | calm, firm | 0.9 |
| KHINMYA_VOTE_NOTME_02 | It wasn't me (alt) | ဆရာမ့ကို သံသယ ရှိရင် မျက်နှာချင်းဆိုင် ပြော။ | If you suspect me, say it to my face. | sharp, proud | 2.0 |
| KHINMYA_VOTE_WHERE_01 | Where were you? (NAME +) | ဘယ်မှာ ရှိနေခဲ့သလဲ။ မှန်မှန် ပြော။ | Where were you? Tell the truth. | teacher questioning a pupil | 1.6 |
| KHINMYA_NAME_HTET | Name clip: Htet | မောင်ထက်အောင် | Maung Htet Aung | roll-call clarity | 0.9 |
| KHINMYA_NAME_MAYTHU | Name clip: May Thu | မေသူ | May Thu | roll-call clarity | 0.6 |
| KHINMYA_NAME_ZAW | Name clip: Zaw | မောင်ဇော်မင်း | Maung Zaw Min | roll-call clarity | 0.9 |
| KHINMYA_NAME_SULAE | Name clip: Su Lae | စုလဲ့ | Su Lae | roll-call clarity | 0.6 |
| KHINMYA_NAME_KAUNG | Name clip: Kaung | မောင်ကောင်းခန့် | Maung Kaung Khant | roll-call clarity, a little stern | 0.9 |

### D. Reactions

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KHINMYA_REACT_STARTLE_01 | Startled | အမယ်လေး! | [startled] Oh my! | sharp exclamation | 0.7 |
| KHINMYA_REACT_STARTLE_02 | Startled (alt) | ဟင်! | Huh! | short | 0.5 |
| KHINMYA_REACT_SCARED_01 | Scared, low | စိတ်ငြိမ်ငြိမ်ထား… ခင်မြ… စိတ်ငြိမ်ငြိမ်ထား။ | Stay calm… Khin Mya… stay calm. | whispered to herself | 2.2 |
| KHINMYA_REACT_SCARED_02 | Scared, low (alt) | ဒီအသံ… ဘယ်ကလဲ။ | That sound… where's it from? | listening, low | 1.2 |
| KHINMYA_REACT_TERRIFIED_01 | Terrified | ကလေးတို့ ပြေးကြ! ဆရာမကို မစောင့်နဲ့! | Run, children! Don't wait for me! | loud, protective | 1.8 |
| KHINMYA_REACT_TERRIFIED_02 | Terrified (alt) | မဖြစ်နိုင်ဘူး… မဖြစ်နိုင်ဘူး… | It can't be… it can't be… | trembling | 1.4 |
| KHINMYA_REACT_SEEGHOST_01 | Sees the ghost form | ဟိုမှာ… မြင်ကြလား။ | There… do you see it? | hushed | 1.2 |
| KHINMYA_REACT_SEEGHOST_02 | Sees the ghost form (alt) | ကလေးတို့ နောက်ဆုတ်ကြ။ ဖြည်းဖြည်း။ | Children, step back. Slowly. | very controlled | 1.8 |
| KHINMYA_REACT_LANTERNOUT_01 | Lantern goes out | မီးငြိမ်းသွားပြီ။ မကြောက်နဲ့… ဆရာမ ဒီမှာ ရှိတယ်။ | The light's out. Don't be afraid… I'm here. | steadying | 2.4 |
| KHINMYA_REACT_TEAMCAUGHT_01 | A teammate is caught | မဟုတ်ဘူး… သူ့နာမည်ကို မမေ့ကြနဲ့။ | No… don't forget their name. | grieving, firm | 1.8 |
| KHINMYA_REACT_TEAMCAUGHT_02 | A teammate is caught (alt) | တစ်ယောက် ပျောက်ပြီ… ဆရာမ မှတ်ထားတယ်။ | Someone's gone… I'll remember. | quiet resolve | 1.8 |
| KHINMYA_REACT_GRABBED_01 | Grabbed | အ! | [gasp] Ah! | sudden | 0.5 |
| KHINMYA_REACT_GRABBED_02 | Struggling (loop) | အင့်… ဟင့်… အင့်… | [struggle, older voice, effort] | real effort, not comic, no wheezing caricature | 2.0 |
| KHINMYA_REACT_GRABBED_03 | Struggling (alt) | ဘယ်လို ရဲတင်းတာလဲ! | How dare you! | indignant teacher | 1.0 |
| KHINMYA_REACT_BREAKFREE_01 | Breaks free | ဟူး… ဆရာမ မအိုသေးပါဘူး။ | [exhale] I'm not that old yet. | breathless pride | 1.8 |
| KHINMYA_REACT_BREAKFREE_02 | Breaks free (alt) | လွတ်ပြီ… လွတ်ပြီ။ | Free… I'm free. | shaky | 1.2 |
| KHINMYA_REACT_CAUGHT_01 | Caught, becomes lost (last breath) | မိမိ… | Mi Mi… | fading, almost tender | 0.9 |
| KHINMYA_REACT_CAUGHT_02 | Caught (alt, non-verbal) | ဟ… | [short breath, fading] | soft, cut off | 0.8 |
| KHINMYA_REACT_FREED_01 | Freed / helped up (thanks) | ကျေးဇူးပါ ကလေးရယ်။ | Thank you, child. | warm | 1.2 |
| KHINMYA_REACT_FREED_02 | Freed (alt) | လိမ္မာလိုက်တာ။ | Good child. | fond praise, as to a pupil | 0.9 |
| KHINMYA_REACT_OBJDONE_01 | Objective done | ကောင်းတယ်။ အမှတ်ပြည့်။ | Good. Full marks. | pleased teacher | 1.2 |
| KHINMYA_REACT_OBJDONE_02 | Objective done (alt; Copy the record page) | ပြီးပြီ။ နောက်တစ်ခု ဆက်လုပ်ကြ။ | Done. On to the next one. | brisk | 1.4 |
| KHINMYA_REACT_OBJFAIL_01 | Objective failed | ရပါတယ်။ နောက်တစ်ခါ ပိုကြိုးစားကြ။ | It's alright. Try harder next time. | kind, disappointed | 1.8 |
| KHINMYA_REACT_CLUE_01 | Finds a clue (Old script passive) | ဒီမှာ စာရေးထားတယ်… ဟောင်းလိုက်တာ။ ဆရာမ ဖတ်ပေးမယ်။ | Something's written here… so old. I'll read it. | glasses on, careful | 2.4 |
| KHINMYA_REACT_CLUE_02 | Finds a clue (alt) | အရင်က ဒီလို မဟုတ်ဘူး။ ဆရာမ မှတ်မိတယ်။ | It wasn't like this before. I remember. | certain | 1.8 |
| KHINMYA_REACT_FAMILIAR_01 | Strange-familiar moment | အကုန် ဟိုတုန်းကအတိုင်းပဲ… ဘာမှ မပြောင်းဘူး။ | Everything's just as it was… nothing has changed. | wonder and fear | 2.2 |
| KHINMYA_REACT_MORNING_01 | Relief at morning | မိုးလင်းပြီ ကလေးတို့။ နာမည်ခေါ်မယ်။ | It's morning, children. Roll call. | tired, warm, organising | 1.8 |
| KHINMYA_REACT_MORNING_02 | Relief at morning (alt) | တော်သေးတာပေါ့… မိုးလင်းပြီ။ | Thank goodness… it's morning. | deep relief (secular phrase on purpose) | 1.6 |

### E. Ability callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KHINMYA_ABIL_LISTEN_01 | Listen (နားထောင်) start | တိတ်တိတ်… ဆရာမ နားထောင်နေတယ်။ | Quiet… I'm listening. | hushing the class | 1.4 |
| KHINMYA_ABIL_LISTEN_02 | Listen result (never says a number; the UI shows it) | ဟိုဘက်မှာ… တစ်ယောက်ယောက် ရှိတယ်။ | Over there… someone's there. | low, certain | 1.6 |
| KHINMYA_ABIL_RECALL_01 | Recall (earlier state of a clue) | စောစောတုန်းက ဒီလို မဟုတ်ဘူး… ပြန်စဉ်းစားကြည့်မယ်။ | It wasn't like this earlier… let me think back. | slow, concentrating | 2.4 |
| KHINMYA_ABIL_CALM_01 | Calming presence | ဆရာမနား နေကြ။ ဘာမှ မဖြစ်ဘူး။ | Stay near me. Nothing will happen to you. | soothing | 1.8 |

### F. Banished, win, lose

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KHINMYA_END_BANISHED_01 | Banished, was a traveler | ကောင်းပြီ။ ဒါပေမဲ့ နာမည်တွေကို မမေ့ကြနဲ့နော်။ | Very well. But don't forget the names. | dignified | 2.2 |
| KHINMYA_END_BANISHED_02 | Banished, was a traveler (alt) | ဆရာမ မှားတယ် ထင်ရင်… ကိုယ့်ကိုယ်ကိုလည်း ပြန်စစ်ကြ။ | If you think I'm the one who's wrong… check yourselves too. | sharp, proud | 2.5 |
| KHINMYA_END_BANISHED_GHOST_01 | Banished, was the ghost | ပွဲတော်ကို… လာခဲ့ဦးနော်။ | Do come… to the festival. | sweet, slow, wrong | 1.8 |
| KHINMYA_END_WIN_01 | Travelers win | တော်လိုက်တာ ကလေးတို့။ အိမ်ပြန်ကြမယ်။ | Well done, children. Let's go home. | proud, warm | 2.0 |
| KHINMYA_END_LOSE_01 | Travelers lose | ဆရာမ… မှတ်မိနေမှာပါ။ အားလုံးကို။ | I will… remember. All of you. | quiet, steady | 2.0 |
| KHINMYA_END_GHOSTWIN_01 | Ghost wins, this face was the ghost | အားလုံး ဒီမှာ နေကြ… ပွဲတော် မပြီးသေးဘူး။ | Everyone stay… the festival isn't over. | gentle, wrong | 2.2 |

### G. Story hints

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KHINMYA_STORY_01 | Finds the ribbon trace | ဒီဖဲကြိုး… ဟိုတုန်းက ဆရာမ သူငယ်ချင်းလည်း ဒီလိုပဲ ချည်တယ်။ | This ribbon… my friend used to tie hers just like this. | far away, tender | 2.5 |
| KHINMYA_STORY_02 | River Path, night (low chance) | ကတိပေးခဲ့တယ်… ပြန်လာမယ်လို့။ | I promised… that I'd come back. | whispered | 1.8 |
| KHINMYA_STORY_03 | Hears the hummed-song trace | ဒီသီချင်း… ဘယ်သူ ဆိုနေတာလဲ။ | That song… who's singing it? | stops, listens | 1.6 |

---

## 6. Kaung Khant (ကောင်းခန့်) · 19 · Yangon · student and urbex vlogger

**Voice:** fast, high energy, always narrating to an imaginary audience. Brave in small ways, scared in big ones: the bravado cracks. Funny, never mean. Fear: being ordinary and forgotten. Prefix `KAUNG`. [CULTURAL REVIEW] Youth slang must be checked with young Burmese players so it is current, not dated (06 §11).

### A. Character select

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KAUNG_INTRO_01 | Character select | ဟိုင်း မိတ်ဆွေတို့ရေ! ကောင်းခန့်ပါ! ဒီည… တကယ့် ကျတ်ရွာ! | Hey guys! Kaung Khant here! Tonight… a real ghost village! | vlog intro energy, big smile | 3.2 |
| KAUNG_INTRO_02 | Character select (alt; kit quote extended) | မိတ်ဆွေတို့ရေ… ဒါ တကယ်ပဲနော်။ မဟုတ်ဘူး၊ တကယ်… တကယ်ပဲ။ | Guys, guys, this is real. No, actually… this is REAL. | hype, then a crack of real nerves | 3.5 |

### B. Quick-chat callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KAUNG_QC_HERE_01 | Over here | ဒီမှာ! ဒီမှာဗျ! | Over here! Over here! | excited | 0.9 |
| KAUNG_QC_HERE_02 | Over here (alt) | ဟေ့ ဒီဘက်! မြန်မြန်! | Hey, this way! Quick! | fast | 1.0 |
| KAUNG_QC_FOLLOW_01 | Follow me | ကျနော့်နောက် လိုက်! ဖြတ်လမ်း သိတယ်! | Follow me! I know a shortcut! | cocky | 1.4 |
| KAUNG_QC_FOLLOW_02 | Follow me (alt) | လာ လာ၊ ကျနော် ရှေ့က သွားမယ်… ဆိုပါတော့။ | Come on, I'll go first… I guess. | bravado fading | 2.0 |
| KAUNG_QC_HELP_01 | Help! | ကူကြပါဦး! | Help! | loud, young | 0.8 |
| KAUNG_QC_HELP_02 | Help! (alt) | အမလေး! ကယ်ကြပါဦး! | Oh no! Save me! | panicked | 1.2 |
| KAUNG_QC_HELP_03 | Help! (alt) | တစ်ယောက်ယောက်! တကယ် ကူကြ! နောက်နေတာ မဟုတ်ဘူး! | Somebody! Seriously, help! I'm not joking! | voice breaking | 2.2 |
| KAUNG_QC_FOUND_01 | I found something | ဟယ်… ဒါ ဘာကြီးလဲ! လာကြည့်! | Whoa… what is this! Come look! | thrilled | 1.4 |
| KAUNG_QC_FOUND_02 | I found something (alt) | ရိုက်ထားပြီ! တွေ့ပြီ! | Got it on camera! Found something! | triumphant | 1.2 |
| KAUNG_QC_SAWGHOST_01 | I saw the ghost | ကျတ်ကို မြင်လိုက်တယ်! | I saw the ghost! | breathless | 1.1 |
| KAUNG_QC_SAWGHOST_02 | I saw the ghost (alt) | မြင်လိုက်တယ်! ကင်မရာ… ကင်မရာ ဖွင့်ထားလား!? | I saw it! Was the camera… was the camera on!? | panic and hope at once | 2.0 |
| KAUNG_QC_TOGETHER_01 | Stay together | အတူတူ နေကြ… ကျနော် ကြောက်လို့ မဟုတ်ဘူးနော်။ | Let's stay together… not because I'm scared. | too quick to deny | 2.2 |
| KAUNG_QC_WAIT_01 | Wait | နေဦး၊ နေဦး၊ နေဦး! | Wait, wait, wait! | rapid | 1.0 |
| KAUNG_QC_GOTO_ENTRANCE | I'm going to: Village Entrance | ရွာထိပ်ကို ပြေးမယ်နော်! | I'm running to the Village Entrance! | energetic | 1.4 |
| KAUNG_QC_GOTO_TEASHOP | I'm going to: Tea Shop | လက်ဖက်ရည်ဆိုင်ကို ပြေးမယ်နော်! | I'm running to the Tea Shop! | energetic | 1.4 |
| KAUNG_QC_GOTO_SQUARE | I'm going to: Square | ရွာလယ်ကွင်းကို ပြေးမယ်နော်! | I'm running to the Square! | energetic | 1.4 |
| KAUNG_QC_GOTO_RECORDS | I'm going to: Record Office | မှတ်တမ်းရုံးကို ပြေးမယ်နော်! | I'm running to the Record Office! | energetic | 1.4 |
| KAUNG_QC_GOTO_OLDBLDG | I'm going to: Old Building | အဆောက်အအုံဟောင်းကို ပြေးမယ်နော်! | I'm running to the Old Building! | energetic | 1.4 |
| KAUNG_QC_GOTO_WELL | I'm going to: Well | ရေတွင်းကို ပြေးမယ်နော်! | I'm running to the Well! | energetic | 1.4 |
| KAUNG_QC_GOTO_RIVER | I'm going to: River Path | မြစ်ကမ်းလမ်းကို ပြေးမယ်နော်! | I'm running to the River Path! | energetic; a touch more hushed (dark zone) | 1.4 |
| KAUNG_QC_GOTO_FOREST | I'm going to: Forest Edge | တောစပ်ကို ပြေးမယ်နော်! | I'm running to the Forest Edge! | energetic; a touch more hushed (dark zone) | 1.4 |
| KAUNG_QC_WASAT_ENTRANCE | I was at: Village Entrance | ကျနော် ရွာထိပ်မှာ ရှိနေတာ၊ တကယ်! | I was at the Village Entrance, for real! | over-eager, easily sounds guilty | 1.8 |
| KAUNG_QC_WASAT_TEASHOP | I was at: Tea Shop | ကျနော် လက်ဖက်ရည်ဆိုင်မှာ ရှိနေတာ၊ တကယ်! | I was at the Tea Shop, for real! | over-eager, easily sounds guilty | 1.8 |
| KAUNG_QC_WASAT_SQUARE | I was at: Square | ကျနော် ရွာလယ်ကွင်းမှာ ရှိနေတာ၊ တကယ်! | I was at the Square, for real! | over-eager, easily sounds guilty | 1.8 |
| KAUNG_QC_WASAT_RECORDS | I was at: Record Office | ကျနော် မှတ်တမ်းရုံးမှာ ရှိနေတာ၊ တကယ်! | I was at the Record Office, for real! | over-eager, easily sounds guilty | 1.8 |
| KAUNG_QC_WASAT_OLDBLDG | I was at: Old Building | ကျနော် အဆောက်အအုံဟောင်းမှာ ရှိနေတာ၊ တကယ်! | I was at the Old Building, for real! | over-eager, easily sounds guilty | 1.8 |
| KAUNG_QC_WASAT_WELL | I was at: Well | ကျနော် ရေတွင်းမှာ ရှိနေတာ၊ တကယ်! | I was at the Well, for real! | over-eager, easily sounds guilty | 1.8 |
| KAUNG_QC_WASAT_RIVER | I was at: River Path | ကျနော် မြစ်ကမ်းလမ်းမှာ ရှိနေတာ၊ တကယ်! | I was at the River Path, for real! | over-eager, easily sounds guilty; a touch more hushed (dark zone) | 1.8 |
| KAUNG_QC_WASAT_FOREST | I was at: Forest Edge | ကျနော် တောစပ်မှာ ရှိနေတာ၊ တကယ်! | I was at the Forest Edge, for real! | over-eager, easily sounds guilty; a touch more hushed (dark zone) | 1.8 |
| KAUNG_QC_NEAR_ENTRANCE | Add-on after SAWGHOST: near the: Village Entrance | ရွာထိပ်နားမှာဗျ! | Near the Village Entrance! | breathless | 1.2 |
| KAUNG_QC_NEAR_TEASHOP | Add-on after SAWGHOST: near the: Tea Shop | လက်ဖက်ရည်ဆိုင်နားမှာဗျ! | Near the Tea Shop! | breathless | 1.2 |
| KAUNG_QC_NEAR_SQUARE | Add-on after SAWGHOST: near the: Square | ရွာလယ်ကွင်းနားမှာဗျ! | Near the Square! | breathless | 1.2 |
| KAUNG_QC_NEAR_RECORDS | Add-on after SAWGHOST: near the: Record Office | မှတ်တမ်းရုံးနားမှာဗျ! | Near the Record Office! | breathless | 1.2 |
| KAUNG_QC_NEAR_OLDBLDG | Add-on after SAWGHOST: near the: Old Building | အဆောက်အအုံဟောင်းနားမှာဗျ! | Near the Old Building! | breathless | 1.2 |
| KAUNG_QC_NEAR_WELL | Add-on after SAWGHOST: near the: Well | ရေတွင်းနားမှာဗျ! | Near the Well! | breathless | 1.2 |
| KAUNG_QC_NEAR_RIVER | Add-on after SAWGHOST: near the: River Path | မြစ်ကမ်းလမ်းနားမှာဗျ! | Near the River Path! | breathless; a touch more hushed (dark zone) | 1.2 |
| KAUNG_QC_NEAR_FOREST | Add-on after SAWGHOST: near the: Forest Edge | တောစပ်နားမှာဗျ! | Near the Forest Edge! | breathless; a touch more hushed (dark zone) | 1.2 |

### C. Day and vote

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KAUNG_VOTE_TRUST_01 | I trust ___ (+ NAME) | ကျနော် ယုံတာက… | I trust… | casual | 0.9 |
| KAUNG_VOTE_DISTRUST_01 | I don't trust ___ (+ NAME) | ကျနော် မယုံတာက… | I don't trust… | suspicious, dramatic | 0.9 |
| KAUNG_VOTE_FOR_01 | I vote for ___ (+ NAME) | ကျနော့်မဲက… | My vote goes to… | drumroll energy | 0.9 |
| KAUNG_VOTE_SKIP_01 | Skip | ကျော်… ကျော်။ ဘယ်သူလဲ မသိတော့ဘူး။ | Skip… skip. I've got no idea any more. | overwhelmed | 2.0 |
| KAUNG_VOTE_NOTME_01 | It wasn't me | ကျနော် မဟုတ်ဘူး! | It wasn't me! | loud, defensive | 0.9 |
| KAUNG_VOTE_NOTME_02 | It wasn't me (alt) | ကျနော် မဟုတ်ဘူး! ဗီဒီယို ရှိတယ်၊ ကြည့်! | It wasn't me! I've got video, look! | rushed | 1.8 |
| KAUNG_VOTE_WHERE_01 | Where were you? (NAME +) | ဘယ်မှာ ရှိနေတာလဲ? ကျနော့် ဗီဒီယိုထဲ မပါဘူး။ | Where were you? You're not in my footage. | accusing, a bit theatrical | 2.2 |
| KAUNG_NAME_HTET | Name clip: Htet | ကိုထက် | Ko Htet | plain, falling | 0.6 |
| KAUNG_NAME_MAYTHU | Name clip: May Thu | မမေသူ | Ma May Thu | plain, falling | 0.7 |
| KAUNG_NAME_ZAW | Name clip: Zaw | ဦးလေးဇော် | Uncle Zaw | plain, falling | 0.8 |
| KAUNG_NAME_KHINMYA | Name clip: Daw Khin Mya | ဆရာမ | Teacher (Daw Khin Mya) | respectful (she corrected him) | 0.6 |
| KAUNG_NAME_SULAE | Name clip: Su Lae (his cousin) | မမစု | Sis Su | plain, a little sulky | 0.6 |

### D. Reactions

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KAUNG_REACT_STARTLE_01 | Startled | အမလေး! | [startled] Oh my god! | high yelp (secular Burmese exclamation) | 0.6 |
| KAUNG_REACT_STARTLE_02 | Startled (alt) | ဝိုး! | Whoa! | jump | 0.5 |
| KAUNG_REACT_STARTLE_03 | Startled (alt) | ဟေ့ ဟေ့ ဟေ့! | Hey hey hey! | backing away | 0.8 |
| KAUNG_REACT_SCARED_01 | Scared, low | ဟုတ်ပြီ… ဟုတ်ပြီ… ဒါ ကွန်တန့်ပဲ… ကွန်တန့်ပဲ… | Okay… okay… it's just content… just content… | whispered self-talk | 2.4 |
| KAUNG_REACT_SCARED_02 | Scared, low (alt) | မိတ်ဆွေတို့… ကျနော် နည်းနည်း… ကြောက်လာပြီ။ | Guys… I'm getting a little… scared. | small voice to the camera | 2.2 |
| KAUNG_REACT_TERRIFIED_01 | Terrified | ပြေး ပြေး ပြေး ပြေး! | Run run run run! | shrieking, running | 1.0 |
| KAUNG_REACT_TERRIFIED_02 | Terrified (alt) | မေမေ…! | Mum…! | involuntary, young | 0.7 |
| KAUNG_REACT_SEEGHOST_01 | Sees the ghost form | အဲ့ဒါ… အဲ့ဒါ တကယ်ပဲ… | That's… that's actually real… | awe turning to dread | 1.6 |
| KAUNG_REACT_SEEGHOST_02 | Sees the ghost form (alt) | ရိုက်မိ… မဟုတ်ဘူး၊ ပြေး! | Got it on— no, run! | instinct beats content | 1.2 |
| KAUNG_REACT_LANTERNOUT_01 | Lantern goes out | မီးသေပြီ! ဖုန်းမီး… ဖုန်းမီး ဘယ်မှာလဲ! | Light's out! Phone torch… where's my torch! | fumbling panic | 1.8 |
| KAUNG_REACT_TEAMCAUGHT_01 | A teammate is caught | မဟုတ်ဘူး… မဟုတ်ဘူး၊ ပြန်လာခဲ့! | No… no, come back! | desperate | 1.4 |
| KAUNG_REACT_TEAMCAUGHT_02 | A teammate is caught (alt) | ကျနော် ဘာမှ မလုပ်ပေးနိုင်ခဲ့ဘူး… | I couldn't do anything… | quiet, the joke gone | 1.6 |
| KAUNG_REACT_GRABBED_01 | Grabbed | အာ—! | [yelp] Aah—! | sudden, high | 0.5 |
| KAUNG_REACT_GRABBED_02 | Struggling (loop) | အင့်… အင့်… ဟင့်…! | [frantic struggle grunts] | fast, wiry, panicky | 2.0 |
| KAUNG_REACT_GRABBED_03 | Struggling (alt) | မလုပ်နဲ့! မလုပ်နဲ့! | Don't! Don't! | frantic | 1.0 |
| KAUNG_REACT_BREAKFREE_01 | Breaks free | ဟား! လွတ်ပြီ! ဒါ ဗီဒီယိုထဲ ထည့်မယ်! | Ha! Free! That's going in the video! | giddy | 1.8 |
| KAUNG_REACT_BREAKFREE_02 | Breaks free (alt) | ဟူး ဟူး… မမိဘူး! | [panting] Didn't get me! | breathless | 1.2 |
| KAUNG_REACT_CAUGHT_01 | Caught, becomes lost (last breath) | ကျနော့်ကို… မမေ့ကြနဲ့နော်… | Don't… forget me… | fading, small | 1.4 |
| KAUNG_REACT_CAUGHT_02 | Caught (alt, non-verbal) | ဟ… | [short breath, fading] | cut off | 0.8 |
| KAUNG_REACT_FREED_01 | Freed / helped up (thanks) | ကျေးဇူးပဲဗျာ… တကယ်။ | Thanks… seriously. | sincere for once | 1.2 |
| KAUNG_REACT_FREED_02 | Freed (alt) | ကျေးဇူး! ဗီဒီယိုထဲမှာ ခင်ဗျားကို ထည့်ပေးမယ်! | Thanks! I'm putting you in the video! | bouncing back | 1.8 |
| KAUNG_REACT_OBJDONE_01 | Objective done | ပြီးပြီ! မိုက်တယ်! | Done! Nice! | hype | 0.9 |
| KAUNG_REACT_OBJDONE_02 | Objective done (alt) | ရပြီ! ငါ တော်တယ်! | Got it! I'm a genius! | smug | 1.0 |
| KAUNG_REACT_OBJFAIL_01 | Objective failed | ဟာ… မရလိုက်ဘူး။ | Aw… didn't make it. | deflated | 1.0 |
| KAUNG_REACT_CLUE_01 | Finds a clue | ဒါ ဘာလဲ… zoom ဆွဲကြည့်မယ်။ | What's this… let me zoom in. | focused, curious | 1.4 |
| KAUNG_REACT_CLUE_02 | Finds a clue (alt; mud trace) | ခြေရာတွေ… ဘယ်ကိုမှ မဆက်ဘူး။ | The footprints… they don't lead anywhere. | creeped out | 1.6 |
| KAUNG_REACT_FAMILIAR_01 | Strange moment (checks footage) | ဖုန်းထဲမှာ… ခုနက မရှိခဲ့တဲ့ လူ ပါနေတယ်။ | On my phone… there's someone who wasn't there. | slow, chilled | 2.2 |
| KAUNG_REACT_MORNING_01 | Relief at morning | မိုးလင်းပြီ! မိတ်ဆွေတို့ရေ၊ အသက်ရှင်သေးတယ်! | Morning! Guys, we're still alive! | relieved, loud | 2.0 |
| KAUNG_REACT_MORNING_02 | Relief at morning (alt) | ဟူး… ဘက်ထရီ သုံးရာခိုင်နှုန်း… ကျနော်လည်း အတူတူပဲ။ | [exhale] Battery at three percent… same as me. | exhausted joke | 2.4 |

### E. Ability callouts

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KAUNG_ABIL_VAULT_01 | Vault (climb / jump a wall) | ဟုပ်! | [effort] Hup! | light, athletic | 0.4 |
| KAUNG_ABIL_VAULT_02 | Vault (alt) | ပါကူး! | Parkour! | showing off (loanword; check current usage) | 0.6 |
| KAUNG_ABIL_DUCK_01 | Duck (ငုံ့ရှောင်): hides quickly | ရှူး… ကျနော် ဒီမှာ မရှိဘူး… | Shh… I'm not here… | whisper, close to mic | 1.4 |
| KAUNG_ABIL_DUCK_02 | Duck paper version: escapes a grab while alone | ဟာ! မမိဘူးကွ! | Ha! Missed me! | slipping away, cocky | 0.9 |
| KAUNG_ABIL_RINGTONE_01 | Ringtone distraction placed | ဖုန်းသံ… ဟိုဘက် သွားစမ်း… | Ringtone… go over there… | whispered | 1.4 |
| KAUNG_ABIL_FILM_01 | Starts filming (flavour; optional with any ability) | မိတ်ဆွေတို့ရေ၊ တိုးတိုးလေးပဲ ပြောမယ်နော်… | Guys, I'm going to keep it quiet… | whispered vlog voice | 1.8 |

### F. Banished, win, lose

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KAUNG_END_BANISHED_01 | Banished, was a traveler | ဟာ… တကယ်လား? ကျနော် မဟုတ်ဘူးလို့! | Seriously? I told you it wasn't me! | hurt, indignant | 2.0 |
| KAUNG_END_BANISHED_02 | Banished, was a traveler (alt) | ကောင်းပြီ… ဒါပေမဲ့ ကျနော့် ဗီဒီယိုတွေ ကြည့်ကြ။ အဖြေ ပါတယ်။ | Fine… but watch my footage. The answer's in there. | serious for once | 2.5 |
| KAUNG_END_BANISHED_GHOST_01 | Banished, was the ghost | ဗီဒီယိုထဲမှာ… ကျနော် ဘယ်တုန်းကမှ မပါခဲ့ဘူးလေ။ | I was never… in the footage, you know. | light, quiet, wrong | 2.2 |
| KAUNG_END_WIN_01 | Travelers win | နိုင်ပြီ! ဒါ ဗီဒီယို အကောင်းဆုံးပဲ! | We won! Best video ever! | ecstatic | 1.6 |
| KAUNG_END_LOSE_01 | Travelers lose | ဒီဗီဒီယို… ဘယ်သူမှ ကြည့်ရမှာ မဟုတ်တော့ဘူး… | No one's… ever going to see this video… | small, fading | 2.2 |
| KAUNG_END_GHOSTWIN_01 | Ghost wins, this face was the ghost | မိတ်ဆွေတို့ရေ… ဒီဗီဒီယိုက ဘယ်တော့မှ မပြီးဘူး။ | Guys… this video never ends. | cheerful vlog voice, slowed | 2.2 |

### G. Story hints

| ID | Situation / trigger | Burmese (မြန်မာ) | English | Delivery | Max s |
|---|---|---|---|---|---|
| KAUNG_STORY_01 | Idle, filming (low chance) | ညီမလေး ဒါ ကြည့်ရင် ကြောက်မှာ။ | My little sister would be so scared watching this. | fond, quieter | 1.8 |
| KAUNG_STORY_02 | Reviews footage at dawn (low chance) | ဗီဒီယိုထဲမှာ… ကျနော် မပါဘူး။ ကျနော် ဒီမှာ ရပ်နေတာလေ။ | I'm not… in the footage. I was standing right here. | genuinely afraid | 2.5 |
| KAUNG_STORY_03 | Meets a villager / Square at day | နာမည် အရင်မေး… ဟုတ်ကဲ့၊ ဆရာမ။ | Ask their name first… yes, Teacher. | reminding himself, a little sheepish | 1.8 |

---

## 7. Shared section

### 7.1 The ghost and voice lines

**Rule (from overview §6, confirmed):** the ghost **takes a face**. A ghost player picks one of the six characters and uses that character's sprites, abilities and **that character's voice lines**. There is **no separate ghost voice for barks**. A ghost-Htet saying "I was at the Well" uses exactly `HTET_QC_WASAT_WELL.ogg`, the same file a real Htet would play.

Playback rules that follow from this (proposal for whoever builds the audio system):
1. **Same file, same processing.** No pitch shift, filter, reverb or volume difference for a player who is secretly the ghost. Do not even add random variation that is only applied to ghosts.
2. **Ability barks are tied to the ability use**, not to animation details that are ghost tells (Htet's film advance, Zaw's two taps, May Thu's watch, Su Lae's meter flicker, Daw Khin Mya's glasses, Kaung's camera light). The 2D plan (§6) keeps those tells avoidable; a voice line on the animation would make them unavoidable.
3. **While transformed (ghost form), the character's barks are muted.** Quick-chat is disabled or shows a neutral "…" for the ghost player, and automatic reactions (startled, scared, and so on) do not fire. Otherwise a shadow would speak in a traveler's voice and reveal who it is. The ghost form only uses the non-verbal set in 7.2.
4. **Automatic reactions must be fair.** A traveler's character reacts to things they see (ghost form, a lantern going out). A ghost in human form must get the same automatic reactions in the same situations, or the lack of a "startled" bark becomes a tell. Simplest rule: reactions fire from what the character's camera/light sees, for everyone, ghost or not; the ghost player can't see their own ghost form, so they never react to themselves.
5. `_END_BANISHED_GHOST_` and `_END_GHOSTWIN_` lines only play **after** the role is shown, so they are allowed to sound eerie. They may get light processing (see 7.2), because there is nothing left to hide.

**DECIDED 2026-12-11 (the owner accepted the recommendation): option A, no voice tell.** Ghost and traveler barks are identical in every way. The options considered are kept below for reference.

| Option | What it means | Effect |
|---|---|---|
| A. None (recommended) | Ghost and traveler barks are identical in every way. Tells stay visual, small and avoidable (2D plan §6). | Social deduction stays about alibis, traces and behaviour. Fair to players who can't hear well or play muted. |
| B. Very rare, avoidable tell | For example, once per match a ghost's quick-chat bark could be chosen from the "wrong" variation pool (a line that doesn't quite fit). The ghost could avoid it by typing instead. | Adds a rumour-level clue. Risk: players learn it in a week and it becomes a hard rule. |
| C. Audio processing on ghosts | Faint reverb, echo, or pitch change on a ghost's barks. | **Not recommended.** Makes the ghost obvious to anyone with headphones, breaks the confirmed "ghost takes a face" design, and punishes players who play with sound off. |

**Recommendation: A.** If the owner wants a voice-flavoured clue, prefer something the ghost can avoid by choice (like B), test it in playtests, and drop it if voting becomes "listen for the tell" instead of reasoning.

### 7.2 Ghost FORM: non-verbal set (no words)

Used only while transformed, plus on the results screen. Directions for a voice actor (any adult voice, gender doesn't matter; the sounds are processed afterwards, so record dry and clean). The ghost of this game is a ကျတ်: one of the unremembered dead from a flood. Keep it sad and wrong rather than monstrous. **No real words, no syllables that sound like Burmese or English words, no religious sounds or chants, no screams of pain, nothing gory.**

| ID | Situation / trigger | Burmese | English | Direction for the voice actor | Max s |
|---|---|---|---|---|---|
| GHOST_FORM_TRANSFORM_01 | Transformation cue (plays with the light cue; heard by nearby players) | (no words) | [one long breath drawn in, as if surfacing from water] | Slow inhale through the mouth that catches twice, as if the throat is wet; end on a held, silent moment. Process: slight pitch down, short reverse-reverb swell in front. | 2.5 |
| GHOST_FORM_TRANSFORM_02 | Transformation cue (alt) | (no words) | [breath out that goes on too long] | Exhale that starts natural and continues past where a person would run out of air, fading to a thin whistle. | 2.5 |
| GHOST_FORM_IDLE_01 | Idle breathing loop (quiet, positional; heard only close by) | (no words) | [slow, shallow, uneven breathing] | Breathe slowly with irregular gaps, as if remembering how to. Very close to the mic, low volume. Must loop cleanly. | 4.0 |
| GHOST_FORM_IDLE_02 | Idle breathing loop (alt) | (no words) | [breathing with a faint wet catch] | Same as above, with a tiny bubbling catch at the top of some breaths (the flood memory). Subtle: not drowning sounds. | 4.0 |
| GHOST_FORM_HISS_01 | Close to a traveler / starts a chase | (no words) | [whisper-like hiss] | Shape the mouth as if whispering a sentence but use no voiced sounds and no recognisable consonant patterns; just air and teeth. Rising slightly at the end. | 1.5 |
| GHOST_FORM_HISS_02 | Close to a traveler (alt) | (no words) | [many-voiced whisper texture] | Record three or four separate breathy "whispers" of nonsense air; they will be layered in editing to sound like several voices far away. | 2.0 |
| GHOST_FORM_GRAB_01 | Starts a catch (hold) | (no words) | [sharp inhale, then held breath] | A quick, hungry inhale, then silence held under tension. | 1.0 |
| GHOST_FORM_GRAB_FAIL_01 | Hold broken / traveler escapes | (no words) | [frustrated exhale, falling away] | A breath pushed out hard through the teeth that drops in pitch and fades, like something sinking. | 1.2 |
| GHOST_FORM_CATCH_DONE_01 | Catch completed | (no words) | [long, soft, almost relieved exhale] | Quiet, slow, almost content. Unsettling because it is gentle. Not triumphant. | 2.0 |
| GHOST_FORM_HUM_01 | Rare ambient (very low chance; also usable for the hummed-song trace) | (no words) | [three or four notes hummed, then cut off] | Hum a short, simple, invented phrase (not a real song, not a religious melody) with lips closed, and stop mid-phrase as if interrupted. | 2.5 |

Processing suggestions (free, Audacity): pitch down 1–3 semitones on some takes, a little reverb, a low-pass filter for distance, and layering two takes slightly out of sync. Keep every ghost-form sound **identical for every face**: it must never hint which character the ghost is wearing.

### 7.3 Recording notes

**Casting suggestions (voice type per character)**

| Character | Casting | Voice notes |
|---|---|---|
| Htet Aung | Man, mid-20s to early 30s, from Yangon if possible | Light baritone, conversational, understated. The humour is in the timing, not in a funny voice. |
| May Thu Kyaw | Woman, early to late 30s; ideally from Mandalay or Upper Myanmar | Low alto, warm, unhurried. Must be able to go calm-cold under pressure without sounding unkind. |
| Zaw Min Htike | Man, 40s to 50s; ideally from the Pyay area or a working background | Rough, loud baritone with weight; can drop into tenderness for the Thura lines. Not a comic "rough driver". |
| Su Lae Yee | Woman, early to late 20s; ideally from Mawlamyine or Mon State area | Bright mezzo, fast, crisp consonants, teasing. |
| Daw Khin Mya | Woman, 60 or older (please cast a real older voice, not a younger actor "doing old"); ideally Magway or Upper Myanmar | Clear, careful, teacherly diction; warm with a sharp edge. Never frail, never mocked. |
| Kaung Khant | Young man, 17–22, Yangon | Tenor, fast, high energy, natural youth slang; must be able to crack into real fear. |
| Ghost form | Any adult | Breath control. Can be one of the six actors on a separate day. |

English voices: the same actors if they are comfortable in English, otherwise separate English actors of similar age and voice type. Do not ask English actors to put on a "Burmese accent"; natural speech is fine.

**Mic and room**
- Record in the quietest, most "dead" room available: a wardrobe full of clothes, or a corner with blankets hung around. Turn off fans and air-con; put phones (other than the recording one) in airplane mode.
- Distance: about **15–20 cm** for normal lines; **5–10 cm** for whispers (with a pop filter, or a thin sock over the phone mic); **40–60 cm** and turned slightly away for shouts and screams, so they don't distort.
- Keep the same position for one whole category so a character sounds consistent.

**Takes**
- Record each line **three times**: (1) as written in the delivery note, (2) stronger / more emotional, (3) softer / more restrained. Say the ID before each group ("HTET QC HERE 01, take one"), so files are easy to cut.
- For loops (`_GRABBED_02` struggle, `GHOST_FORM_IDLE_`), record 8–10 seconds and pick the best 2 seconds in editing.
- For name clips, record each name twice: once alone, and once after saying the phrase aloud ("ကျနော် ယုံတာက… ကိုဇော်"), then keep only the name. This gives a natural intonation for joining.
- Warm up with the quiet lines; do the screams and struggle loops **last** in the session to protect the voice. Take water breaks.

**Files and levels**
- Record: WAV, **44.1 kHz**, 16- or 24-bit, **mono**.
- Deliver: **OGG Vorbis, mono, 44.1 kHz**, quality about 5 (roughly 128 kbps). File name = **ID.ogg**, exactly as in the tables (for example `ZAW_ABIL_SECONDWIND_01.ogg`). Burmese and English versions use the same file names in separate folders.
- While recording: speech peaks around **-12 dBFS**, shouts never above **-6 dBFS** (watch the meter; back away rather than clip).
- After editing: trim to about 50 ms of silence before and 150 ms after; 5–10 ms fade-in and fade-out to avoid clicks; light noise reduction only if needed; then normalise peaks to **-3 dBFS**. Keep whispers quieter than shouts: in the game, set loudness by category (whisper, normal, shout) rather than making every file equally loud.
- Check the "Max s" column. Lines that run long can be re-recorded faster or trimmed; barks that are too long overlap each other in a busy night.

**$0 recording with a phone and Audacity**
- Friends and family can record all of this for free: a phone's voice recorder app (use a WAV or "lossless" setting if the app has one), a quiet wardrobe, and **Audacity** (free) on a PC to cut, clean, normalise and export to OGG.
- Prop the phone on a stack of books at mouth height, mic pointing at the mouth from slightly to one side (reduces pops). Put the phone on a folded cloth so desk knocks aren't recorded.
- One actor per session, one character per session. Print or show the actor only their own character's table.
- **Get written permission.** Before using anyone's voice in a released game, ask them to sign a short note saying they agree to their recordings being used in Kyat Ywar, for free, on any platform. Keep it with the project files. This matters even for family.
- A native-speaker reviewer should listen to the finished Burmese files (not only read the text), because tone and naturalness only show in the audio.

### 7.4 Line count

"Core barks" are intro, quick-chat basics, vote phrases, reactions, abilities, end lines and story hints. "Modular clips" are the 24 location clips (going to, was at, near) and the 5 name clips per character. Counts are lines (files per language); with two languages, double the total.

| Character | Core barks | Location clips | Name clips | Total lines |
|---|---|---|---|---|
| Htet Aung (`HTET`) | 66 | 24 | 5 | 95 |
| May Thu Kyaw (`MAY`) | 65 | 24 | 5 | 94 |
| Zaw Min Htike (`ZAW`) | 65 | 24 | 5 | 94 |
| Su Lae Yee (`SULAE`) | 65 | 24 | 5 | 94 |
| Daw Khin Mya (`KHINMYA`) | 63 | 24 | 5 | 92 |
| Kaung Khant (`KAUNG`) | 66 | 24 | 5 | 95 |
| Ghost form, non-verbal (`GHOST_FORM`) | 10 | – | – | 10 |
| **Total** | **400** | **144** | **30** | **574** |

The brief asked for about 30–40 lines per character. The **core barks** are well above that (about 65 each), because every requested category is covered and frequent triggers have 2–3 variations; the modular location and name clips are short (mostly under 1.8 s) and quick to record in one sitting. If recording time is tight, record this first: intros, `_QC_` basics, `_VOTE_`, `_NAME_`, `_REACT_STARTLE/GRABBED/CAUGHT/SEEGHOST`, and the `_01` of everything else.

### 7.5 Review checklist for the native-speaker reviewer

Please check these first; they are the lines the writer is least sure about.

| Topic | IDs | Question |
|---|---|---|
| Cleft vote phrases | all `_VOTE_TRUST/DISTRUST/FOR_` | Do "ကျနော် ယုံတာက… [name]" / "ငါ့မဲက… [name]" sound natural when joined to a name clip? Alternative: record full sentences per name (5 × 3 per character). |
| Forms of address | all `_NAME_`, table 0.4 | Especially Kaung → Su Lae "မမစု", Kaung → Zaw "ဦးလေးဇော်", Daw Khin Mya → Zaw "မောင်ဇော်မင်း", Zaw → Daw Khin Mya "ဆရာမ". |
| Kit quote with ငါ | MAY_INTRO_02 | The Burmese kit's "ငါနဲ့အတူ ရေတွက်" may sound harsher than May Thu's caring voice; "ကျွန်မနဲ့အတူ" or "အတူတူ ရေတွက်မယ်" may suit her better. If changed, change the kit too. |
| Youth slang and loanwords | KAUNG_INTRO_01, KAUNG_REACT_SCARED_01 (ကွန်တန့်), KAUNG_REACT_CLUE_01 (zoom ဆွဲ), KAUNG_ABIL_VAULT_02 (ပါကူး), KAUNG_VOTE_WHERE_01 | Current and natural for a 19-year-old in Yangon? |
| Technical words | SULAE_REACT_SCARED_02, SULAE_REACT_MORNING_01 (လိုင်း), SULAE_REACT_FAMILIAR_01 (log), SULAE_ABIL_SWEEP_01 (စကင်ဖတ်), SULAE_VOTE_SKIP_01 (ဒေတာ) | Would a technician say these in Burmese, English, or mixed? |
| Rough register | ZAW lines with ကွ / ကွာ | Rough enough to be Zaw, never rude toward Daw Khin Mya? None of his lines are addressed to her with ကွ. |
| Exclamations | KHINMYA_REACT_STARTLE_01 (အမယ်လေး), KAUNG_REACT_STARTLE_01 (အမလေး), MAY_REACT_TERRIFIED_02 (အမေ), KAUNG_REACT_TERRIFIED_02 (မေမေ) | Religious exclamations (for example ဘုရား ဘုရား) were avoided on purpose. Are these secular exclamations natural for each age? |
| Idioms | HTET_REACT_FREED_02 (ကျေးဇူးကြွေး တင်သွားပြီ), ZAW_VOTE_SKIP_01 (လူကို ပစ်မထားဘူး), ZAW_REACT_BREAKFREE_02, KHINMYA_REACT_GRABBED_03 (ဘယ်လို ရဲတင်းတာလဲ) | Natural spoken forms? |
| Story hints | all `_STORY_`, `_REACT_CAUGHT_01` (Thazin, Thura, Mi Mi names) | Do they hint without spoiling? Is saying a loved one's name as a last breath acceptable in tone? |
| Ghost eerie lines | all `_END_BANISHED_GHOST_`, `_END_GHOSTWIN_` | Unsettling but not disrespectful toward the dead or toward real floods (overview §4.1 [CULTURAL REVIEW]). |

---

*End of voice line script v0.1.*
