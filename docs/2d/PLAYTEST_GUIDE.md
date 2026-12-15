# Kyat Ywar: playtest guide (milestone 8)

For the organiser of a friends-and-family playtest of the 2D build. The testers' own instructions are in the zip (`READ_ME_FIRST.txt`, Burmese and English); the questions for them are in [PLAYTEST_FEEDBACK_FORM.md](PLAYTEST_FEEDBACK_FORM.md).

## 1. Make the build

```
cd ~/Projects/kyat-ywar
bash game/tools/build_windows.sh
```

This writes `builds/KyatYwar-<version>-windows.zip` (one exe with the game inside, the readme, the font licences). `builds/` is not committed. Send the zip by Google Drive, Telegram or Viber.

Before sending it, test it on your own PC: extract the zip, start `KyatYwar.exe` twice, host in one window and join `127.0.0.1` in the other.

The version (shown in Settings and on the first line of every log) comes from `config/version` in `game/project.godot`. Raise it for every new build you send, so logs can be matched to builds.

## 2. Connecting players

- **Same Wi-Fi (easiest for the first session):** the host's menu lists its addresses; others type the `192.168.x.x` one.
- **Different places:** use Tailscale (free).
  1. The host installs Tailscale and signs in.
  2. Each tester installs Tailscale and signs in with their own account.
  3. In the Tailscale admin console the host uses **Share** on their computer and sends the link to each tester (or invites them to the host's tailnet).
  4. Testers join the `100.x.x.x` address shown in the host's menu.
- The host must allow Godot / Kyat Ywar through Windows Firewall on **private networks** (the first-host prompt). If people can't connect, this is the first thing to check. The game uses UDP port 7777.
- ZeroTier works the same way if Tailscale is blocked.

## 3. A session (about 60–90 minutes)

| Time | What |
|---|---|
| 10 min | Install, connect, pick names and travelers. Note who needed help, and with what. |
| 5 min | Let them read **How to play** in the menu themselves. Don't explain more unless they're stuck; the confusion is data. |
| 40–60 min | 3–5 matches (a match is about 8–15 minutes with the default times). |
| 10 min | The feedback form, while it's fresh. Then a short talk: "what was the best moment, what was the worst?" |

Default times follow the rules: night 3 min, day 90 s, vote 30 s. For a shorter test the host can start the exe from a shortcut with options, e.g. `KyatYwar.exe -- --night=120 --talk=60`.

## 4. What to watch

Keep a notes sheet per match: match number, players, who was the ghost, how it ended (which vote, or catches), and anything surprising.

- **Getting started:** could they host and join without you? Did they understand their role card?
- **The ghost:** was it found too fast or never? Which clue gave it away (the habits, the ability fake, chat)? Did the ghost player have fun?
- **Catching:** too easy or too hard to break free? Did anyone rescue someone?
- **The dark:** could they find their way? Did they use the light (L) to hide? Were the dark zones scary or just annoying?
- **Day and vote:** did they talk? In Burmese or English? Did they use quick chat (1–9)? Was 90 s enough? Did votes feel fair?
- **Burmese text:** any wrong, odd or too-formal words (the in-game Burmese is a first draft). Can they **type Burmese in the chat** with their keyboard setup? (This is still an open question in the plan.)
- **Sound and music:** too loud, too quiet, annoying loops?
- **Performance:** slow PCs, stutter, long loading.
- **Crashes or disconnects:** when, and on whose PC. Get the log (next section).

## 5. Logs

Every run writes a log. Testers open it from **Settings > Open the log folder** and send the newest `godot.log`. The first line shows the build version. The host's log also has every match step (`MATCH ...` lines: roles, catches, votes), so ask the host for theirs after each session even when nothing broke. It shows who was the ghost, so read it after the session, not during.

## 6. Known gaps in this build

Tell testers these are known, so the feedback goes to the rest:

- Bots walk in straight lines outdoors and can get stuck behind walls (they do use the doors and stairs).
- Objectives, lanterns and trace searching are new (milestone 10). Their timings and numbers are first guesses, so ask testers whether nights felt too busy or too empty.
- All three ability options per face and all six small habits (tells) are in (milestone 11), but four of the habits are simple drawn marks over the test art, and the numbers are first guesses. Ask testers which abilities felt useless or too strong, and whether anyone spotted a ghost by its habits.
- A player who disconnects can't rejoin a running match; if the host leaves, the session ends.
- The Burmese UI text and the music's Myanmar flavour still need a native review.
- The art is the sprite-kit test art.

## 7. After the session

Collect the forms, notes and logs in one place, then sort what you found into:
1. **Breaks the game** (crash, can't connect, stuck) — fix before the next session.
2. **Confusing** (rules, UI, text) — fix or explain better.
3. **Balance** (ghost too strong or weak, timers) — change numbers, test again.
4. **Wishes** — keep for later milestones.

Those lists are the input for the "fixes" half of milestone 8.
