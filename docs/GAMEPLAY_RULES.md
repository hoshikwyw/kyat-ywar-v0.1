# ကျတ်ရွာ (Kyat Ywar) — Gameplay Rules

**Version:** 0.1
**Status:** Core match rules CONFIRMED by the owner on 2026-12-11. Details marked [PROPOSAL] or [OPEN] are not decided.
**Supersedes:** the open voting and roster items in `Kyat_Ywar_Game_Design_Planning_v0.2.md` §5 and §18. That file is unchanged; this file is the current source of truth for match rules.

---

## 1. Confirmed core rules

| # | Rule | Decision |
|---|---|---|
| 1 | **Wrong vote** | A player voted out who is **not** a ghost is **banished**: they become a spectator (one of "the lost"), and their innocent role is **shown to everyone**. |
| 2 | **Catching** | **Hold to catch.** The ghost grabs a traveler and must hold for a short time. The traveler can struggle free, and teammates or tools can break the hold. A completed catch makes the traveler one of "the lost" (spectator). |
| 3 | **Roster (6 players)** | **5 travelers + 1 ghost.** Later, at 8 players: 6 travelers + 2 ghosts. |
| 4 | **Match end** | **Ghost wins** immediately when ghosts ≥ travelers, or when the third vote fails. **Travelers win** immediately when they vote out the ghost. |
| 5 | **Ghost in the day** | The ghost **speaks, lies and votes** like any traveler. |
| 6 | **Catch limit** | The ghost can complete **at most one catch per night**. |

Confirmed earlier (carried over):
- Day is discussion and voting only; night is investigation, objectives and hunting (v0.2).
- Maximum three voting rounds (v0.2).
- **Ghost takes a face** (`characters/00_ENSEMBLE_OVERVIEW.md` §6): unique character picks; ghosts pick a face and use that character's abilities, with fakeable versions.

### Effect on other v0.2 decisions
- **D (how many ghosts must be exposed):** settled at 6 players. There is one ghost, so exposing it wins. [OPEN] for 8 players.
- **E (do ghosts know each other):** not needed at 6 players. [OPEN] for 8 players; recommended "yes".
- **F (disguise model):** settled by "ghost takes a face".
- **H (roster):** settled as 5 + 1.
- **B (ghosts in daytime):** settled. The ghost can speak, lie and vote.

---

## 2. Match flow

```
Role assignment (host, secret)
        │
        ▼
   ┌─► NIGHT ── travelers investigate & do objectives; ghost hunts (hold to catch)
   │      │
   │      ▼   check: ghosts ≥ travelers? ── yes ─► GHOST WINS
   │    DAY ── discussion (no movement tasks)
   │      │
   │      ▼
   │    VOTE ── voted player is the ghost? ── yes ─► TRAVELERS WIN
   │      │
   │      │ no (innocent banished, role shown; or no one banished)
   │      ▼
   │    check: ghosts ≥ travelers? ── yes ─► GHOST WINS
   │    check: was this the 3rd vote? ── yes ─► GHOST WINS
   └──────┘ otherwise, next night
```

All checks run on the host. Clients never decide results.

---

## 3. Balance walk-through (5 + 1)

Worst case for travelers, if the ghost catches one traveler every night and every vote is wrong:

| Step | Travelers | Ghost | Result |
|---|---|---|---|
| Start | 5 | 1 | |
| Night 1: 1 caught | 4 | 1 | |
| Vote 1: wrong | 3 | 1 | |
| Night 2: 1 caught | 2 | 1 | |
| Vote 2: wrong | 1 | 1 | Equal numbers → **ghost wins** |

What this means:
- If the ghost catches someone every night, travelers effectively get **two votes**, not three.
- The third vote only happens if the ghost misses a catch, or travelers stop a catch. This makes **protecting each other at night** directly valuable.
- The confirmed **one-catch-per-night** limit guarantees travelers at least two votes.

---

## 4. Details still to decide

### Catching [PROPOSAL]
| Detail | Proposal |
|---|---|
| Catches per night | ✅ **CONFIRMED 2026-12-11:** maximum **one** completed catch per night. Failed or broken catches don't count toward the limit. |
| Hold time | About 2 seconds, tuned in playtests. |
| Breaking free | The traveler mashes or holds a "struggle" input; success becomes more likely the longer the ghost holds. |
| Teammate rescue | A teammate within reach can break the hold (interaction, lantern, Htet's Flash, Zaw's Headlights, May Thu's Steady hands (faster) or First-aid kit (blocks one attempt)). |
| No revive | ✅ **Owner decision 2026-12-11:** there is **no revive**. Help only works **during** the hold. A completed catch makes the traveler one of "the lost" for the rest of the match (as rule 2 already says). |
| "Shaken" status | **Owner decision 2026-12-11 (details are a proposal):** a traveler becomes **shaken** for about 20 s after breaking free from a catch or seeing a catch happen nearby. While shaken, interactions are slower and their personal light flickers. It never shows anyone's team. May Thu's Calm and Daw Khin Mya's Calming presence remove or shorten it; May Thu's passive shows it. |
| After a failed catch | The ghost has a cooldown before it can grab again. |
| Witnesses | Anyone nearby sees the ghost form, not the face it wears, and gets an approximate location and time for day discussion. |
| Ghost form at night | The ghost transforms to hunt. While transformed, its traveler body is missing from the map (the alibi mechanic). Transforming takes a few seconds and has a sound or light cue. |

### Voting [PROPOSAL]
| Detail | Proposal |
|---|---|
| Who votes | Every active player, including the ghost. |
| Ghost speaking in day | ✅ **CONFIRMED 2026-12-11:** the ghost can speak, lie and vote during the day, like any traveler. (Settles v0.2 decision B, option A.) |
| Counting | Plurality: the player with the most votes is banished. |
| Tie | Nobody is banished, and it **counts as a failed vote** (so the group can't stall). |
| Skip | Players may vote "skip". If "skip" has the most votes, it counts as a failed vote. |
| Anonymity | Votes are hidden until everyone has voted, then shown with names. |
| Self-vote | Not allowed. |

### Spectators ("the lost") [PROPOSAL]
- They see what living players see, or follow one player's camera.
- They can talk to each other, but not to living players (v0.2 decision G, option A).
- [OPEN] A small "lost soul" action later (for example, flicker a lantern once per night).

### Phase timing [PROPOSAL]
| Phase | Duration |
|---|---|
| Night | 3–4 min |
| Discussion | 90–120 s |
| Vote | 30 s |
| Full match | About 10–16 min |

---

## 5. Playtest questions for these rules

1. Did travelers feel the cost of a wrong vote?
2. Was the hold-to-catch scary? Could you escape or help someone?
3. Did travelers protect each other at night, or only investigate?
4. Did matches usually end on a vote, or on equal numbers?
5. Did the ghost have enough chances to catch people without being exposed?
6. Was a player who was caught or banished early still interested?
