# Kyat Ywar: release checklist (milestone 9)

Decided 2026-12-14: release **free** on itch.io; prepare now, **publish after the milestone 8 playtest and its fixes**. Tick these in order. The page text is in [ITCH_PAGE.md](ITCH_PAGE.md).

## Before the release build

- [ ] **Playtest done** (milestone 8, `docs/2d/PLAYTEST_GUIDE.md`) and the "breaks the game" and "confusing" lists fixed.
- [ ] **Credits filled in:** `game/data/credits.txt` (the in-game credits) and `docs/credits/CREDITS_v0.1.md`. No `[PLACEHOLDERS]` left; everyone asked how they want to be credited. Remove sections or tools that don't apply. `publish_itch.sh` refuses to upload while placeholders remain.
- [ ] **Native review of the Burmese:** `game/locale/ui.csv`, the story subtitles (`art/2d/story/story_subtitles.csv`), both readmes (`game/tools/playtest/`, `game/tools/release/`), the itch.io page text, the closing line.
- [ ] **Music cultural check** by a Myanmar listener (`audio/music/music_notes.md`).
- [ ] **No test voices** in the build (the game doesn't use `audio/voice/` yet; keep it that way until real recordings exist).
- [ ] **AI disclosure** answered (see ITCH_PAGE.md), and the table in `docs/credits/CREDITS_v0.1.md` §4 filled in to match.
- [ ] **Version:** `config/version="1.0.0"` in `game/project.godot`, and `application/file_version` / `product_version` = `1.0.0.0` in `game/export_presets.cfg`.

## Build and test

- [ ] `bash game/tools/publish_itch.sh --dry-run` builds `builds/KyatYwar-1.0.0-windows.zip` with the release readme and `licenses/` (fonts, Godot and its parts).
- [ ] **Clean-PC test:** on a computer that has never had Godot or the project (a friend's PC): extract, start, SmartScreen "Run anyway", host, the firewall prompt.
- [ ] **Two-home test** over Tailscale (host in one place, two players elsewhere), one full match.
- [ ] In the game: Credits play to the end; Settings > Licences opens; language switch; F12 screenshot; Quit.

## itch.io

- [ ] Create the project with the fields in ITCH_PAGE.md; **Visibility: Draft**; pricing **No payments**.
- [ ] Install butler (https://itch.io/docs/butler/) and run `butler login` once.
- [ ] `ITCH_TARGET=yourname/kyat-ywar bash game/tools/publish_itch.sh`, then mark the upload as **Windows** on the page.
- [ ] Cover image (`docs/2d/release/itch_cover_630x500.png`) and 3–5 screenshots (F12 in the game).
- [ ] Download it from the draft page yourself (the secret URL), extract and play once.
- [ ] Switch **Visibility** to **Public**. Post the link to the playtesters first.

## After the release

- [ ] Read the comments for the first days; ask for `godot.log` when something breaks.
- [ ] A fix: change the code, raise the version (1.0.1), run `publish_itch.sh` again. butler only uploads the changed parts, and the itch app updates players automatically.
