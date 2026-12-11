# ကျတ်ရွာ (Kyat Ywar): achievements list

**Version:** 0.1
**Date:** 2026-12-11
**Status:** PROPOSAL. Names, conditions and numbers are suggestions for playtesting. Burmese names need review by a native speaker. Character abilities are still proposals (`docs/characters/00_ENSEMBLE_OVERVIEW.md` ability table), so the ability achievements may change with them.

Icons: `art/2d/ui/achievements/` (made by the sprite agent).

---

## 1. Design rules

1. **No achievement popups during a match.** A popup like "Won as the ghost" or "Caught a traveler" would reveal a player's role. All achievements unlocked in a match are shown **on the results screen**, after every role is revealed.
2. **Nothing rewards bad behaviour.** No achievements for leaving matches, griefing teammates, or voting at random.
3. **Being caught is part of the story, not a failure.** "The lost" achievements are gentle.
4. **Story achievements are hidden** until unlocked, so they don't spoil the mystery. A hidden achievement shows as a face-down photo.
5. **Numbers are small**, so a friend group can unlock most achievements in a few evenings.
6. **The first release is on itch.io, which has no achievement system**, so achievements live **inside the game** (an "Album" screen). If the game goes to Steam later, the same list and 256×256 icons can be used there.

---

## 2. The list

### Getting started
| ID | Name (English / Burmese) | How to unlock | Hidden |
|---|---|---|---|
| ACH_FIRST_NIGHT | First Night / ပထမညဥ့် | Finish your first match | No |
| ACH_WELCOME | Welcome to the Village / ရွာထဲ ရောက်ပြီ | Watch the intro story | No |
| ACH_HOST | Open Door / တံခါးဖွင့်ပေးသူ | Host a match | No |
| ACH_FULL_VAN | Full Van / ကားပြည့် | Play a match with all 6 players | No |
| ACH_FULL_ALBUM | Every Face / မျက်နှာအားလုံး | Play at least one match as each of the six travelers | No |

### Travelers
| ID | Name (English / Burmese) | How to unlock | Hidden |
|---|---|---|---|
| ACH_LANTERN | Lantern Bearer / မီးအိမ်ကိုင်သူ | Complete 10 objectives (total) | No |
| ACH_DETECTIVE | Village Detective / ရွာ့စုံထောက် | Find 25 clues (total) | No |
| ACH_NOT_TODAY | Not Tonight / ဒီည မဟုတ်သေးဘူး | Break free from a catch | No |
| ACH_HOLD_ON | Hold On / ကိုင်ထားလိုက် | Break a catch to save a teammate | No |
| ACH_DAWN | Dawn / အရုဏ်ဦး | Win as a traveler | No |
| ACH_RIGHT_FACE | The Right Face / မှန်ကန်တဲ့မျက်နှာ | Vote out the ghost in the first vote | No |
| ACH_CLEAR_EYES | Clear Eyes / ကြည်လင်တဲ့မျက်လုံး | Win as a traveler with no innocent player banished | No |
| ACH_TWO_LEFT | Just the Two of Us / နှစ်ယောက်တည်း | Win as a traveler with only 2 travelers left | No |
| ACH_LOST | One of the Lost / ပျောက်သွားသူ | Be caught for the first time (you still help as a spectator) | No |

### The ghost
| ID | Name (English / Burmese) | How to unlock | Hidden |
|---|---|---|---|
| ACH_BORROWED_FACE | Borrowed Face / ငှားထားတဲ့မျက်နှာ | Play a match as the ghost | No |
| ACH_PERFECT_COPY | Perfect Copy / တစ်ထပ်တည်း | Win as the ghost with nobody ever voting for you | No |
| ACH_THIRD_VOTE | Third Time / တတိယအကြိမ် | Win as the ghost because the third vote failed | No |
| ACH_EQUAL | Equal Numbers / အရေအတွက်တူ | Win as the ghost by catches (ghosts ≥ travelers) | No |
| ACH_UNSEEN | Unseen / မမြင်ရသူ | Complete a catch with no witnesses | No |
| ACH_FAKE | Practised Lie / လေ့ကျင့်ထားတဲ့လိမ်ညာမှု | As the ghost, use your face's fake ability 5 times without being voted out that match | No |

### Characters (one each, following the proposed abilities)
| ID | Character | Name (English / Burmese) | How to unlock | Hidden |
|---|---|---|---|---|
| ACH_HTET | Htet Aung | Flashpoint / ဖလက်ရှ် | As Htet, use Flash to break a catch | No |
| ACH_MAY_THU | May Thu Kyaw | Steady Hands / ငြိမ်တဲ့လက် | As May Thu, rescue or calm 5 teammates (total) | No |
| ACH_ZAW | Zaw Min Htike | Headlights / ကားမီး | As Zaw, light the path for a teammate who is escaping a catch | No |
| ACH_SU_LAE | Su Lae Yee | Quick Fix / အမြန်ပြင် | As Su Lae, restore 10 lights or repairs (total) | No |
| ACH_DAW_KHIN_MYA | Daw Khin Mya | Old Script / စာဟောင်း | As Daw Khin Mya, read 10 old inscriptions or records (total) | No |
| ACH_KAUNG | Kaung Khant | Light Feet / ခြေသံတိတ် | As Kaung, escape the ghost by hiding or vaulting 5 times (total) | No |

### Story (hidden)
| ID | Name (English / Burmese) | How to unlock | Hidden |
|---|---|---|---|
| ACH_STORY_HTET | The Missing Photograph / ပျောက်နေတဲ့ ဓာတ်ပုံ | Unlock all of Htet's story images | Yes |
| ACH_STORY_MAY_THU | The Letter / စာ | Unlock all of May Thu's story images | Yes |
| ACH_STORY_ZAW | The Old Road / လမ်းဟောင်း | Unlock all of Zaw's story images | Yes |
| ACH_STORY_SU_LAE | The Signal / အချက်ပြ | Unlock all of Su Lae's story images | Yes |
| ACH_STORY_DAW_KHIN_MYA | The Promise / ကတိ | Unlock all of Daw Khin Mya's story images | Yes |
| ACH_STORY_KAUNG | Someone Else's Story / သူများရဲ့ဇာတ်လမ်း | Unlock all of Kaung's story images | Yes |
| ACH_LAST_FESTIVAL | The Last Festival Night / နောက်ဆုံးပွဲတော်ည | Unlock every fragment of the central mystery | Yes |
| ACH_DONT_FORGET | Don't Forget This Village / ဒီရွာကို မမေ့ပါနဲ့ | See the epilogue and the credits | Yes |

### Long play
| ID | Name (English / Burmese) | How to unlock | Hidden |
|---|---|---|---|
| ACH_TEN_NIGHTS | Ten Nights / ဆယ်ည | Play 10 matches | No |
| ACH_FIFTY_NIGHTS | Fifty Nights / ငါးဆယ်ည | Play 50 matches | No |
| ACH_REGULAR | Tea Shop Regular / လက်ဖက်ရည်ဆိုင် အမြဲလာသူ | Start a night in the Tea Shop 10 times | No |

**Total: 37 achievements** (8 hidden): getting started 5, travelers 9, ghost 6, characters 6, story 8, long play 3.

---

## 3. Icon spec (for the sprite agent)

- One icon per achievement, **256×256** master (also 128 and 64), transparent PNG.
- Each icon is a small **photo print** with a white border and photo corners, showing one simple object or scene, no text (e.g. a lantern, a footprint, a hand breaking free, a sunrise, a cracked mirror-like face for "Borrowed Face", Htet's camera flash).
- Two states for each: **unlocked** (clear colours) and **locked** (faded, grey-sepia, slightly water-stained).
- One shared **hidden** icon: a face-down photo (the back of a print).
- Small border tint by group: travelers cream, ghost dark, characters gold, story faded red, long play brown.
- The ghost icons must not show any traveler's face.
- A small "achievement unlocked" card for the results screen (9-slice frame + glow, 6-frame shine animation), and an Album screen grid cell (9-slice, normal / hover / selected).

---

## 4. Decisions

The owner accepted the recommendations on 2026-12-11.

1. ✅ **First release: a smaller set of 20 achievements.** The other 17 come in later updates (icons are made for all 37 now).
   - Getting started (5): ACH_FIRST_NIGHT, ACH_WELCOME, ACH_HOST, ACH_FULL_VAN, ACH_FULL_ALBUM
   - Travelers (8): ACH_LANTERN, ACH_DETECTIVE, ACH_NOT_TODAY, ACH_HOLD_ON, ACH_DAWN, ACH_RIGHT_FACE, ACH_CLEAR_EYES, ACH_LOST
   - Ghost (5): ACH_BORROWED_FACE, ACH_PERFECT_COPY, ACH_THIRD_VOTE, ACH_EQUAL, ACH_UNSEEN
   - Long play (2): ACH_TEN_NIGHTS, ACH_FIFTY_NIGHTS
   - **Later:** the 6 character achievements (they wait for the final abilities), the 8 story achievements (the first release only ships the intro and match images, see the storyboard), ACH_TWO_LEFT, ACH_FAKE and ACH_REGULAR.
2. ✅ **No gameplay rewards.** Achievements are for collecting only; cosmetic album pages at most.
3. The character achievements depend on the final abilities. Revisit them after playtesting. (Still open.)
