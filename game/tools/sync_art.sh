#!/usr/bin/env bash
# Copy the 2D art the game uses from art/2d into game/assets.
# Run from anywhere: bash game/tools/sync_art.sh
# art/2d stays the master copy; re-run this after re-exporting art.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
ART="$ROOT/art/2d"
DST="$ROOT/game/assets"

copy_char() { # id  folder
  local id="$1" src="$ART/$2"
  mkdir -p "$DST/characters/$id/day" "$DST/characters/$id/night"
  cp "$src"/sheets_1x/body/*-strip.png "$src"/sheets_1x/prop/*-strip.png "$DST/characters/$id/day/"
  cp "$src"/night/sheets_1x/body/*-strip.png "$src"/night/sheets_1x/prop/*-strip.png "$DST/characters/$id/night/"
}
mkdir -p "$DST/characters/ghost"
cp "$ART"/test_ghost/sheets_1x/body/*-strip.png "$DST/characters/ghost/"
for c in htet may_thu zaw su_lae daw_khin_mya kaung; do copy_char "$c" "test_$c"; done

mkdir -p "$DST/tileset/ground" "$DST/tileset/terrain" "$DST/tileset/props" "$DST/tileset/effects"
# All 1x tileset files (the @2x copies stay in art/2d).
for d in ground terrain props effects; do
  find "$ART/tileset/$d" -maxdepth 1 -name '*.png' ! -name '*@2x.png' -exec cp {} "$DST/tileset/$d/" \;
done

# Milestone 7: story images (the 1280x720 copies, renamed to the storyboard id),
# vote screen portraits, the vote screen kit and the ability icons.
mkdir -p "$DST/story" "$DST/portraits" "$DST/ui/vote" "$DST/ui/abilities"
for f in "$ART"/story/*_1280.png; do
  b="$(basename "$f" _1280.png)"
  cp "$f" "$DST/story/$b.png"
done
for c in htet may_thu zaw su_lae daw_khin_mya kaung; do
  cp "$ART/portraits/portrait_${c}_256.png" "$DST/portraits/$c.png"
done
find "$ART/ui/vote" -maxdepth 1 -name '*.png' ! -name '*@2x.png' ! -name '*_1920.png' \
  ! -name 'vote_screen_mockup.png' ! -name 'vote_bg_tile.png' -exec cp {} "$DST/ui/vote/" \;
find "$ART/ui/night_hud" -maxdepth 1 -name 'ability_*.png' ! -name '*@2x.png' -exec cp {} "$DST/ui/abilities/" \;
# Milestone 8: the app icon (window and exe; Godot makes the .ico sizes) and the logo (menu, boot splash).
mkdir -p "$DST/ui/menu"
cp "$ART/ui/main_menu/icon_256.png" "$ART/ui/main_menu/logo_kyat_ywar.png" "$DST/ui/menu/"
# Milestone 9: the credits screen kit (1x and the 1280 full-screen images).
mkdir -p "$DST/ui/credits"
find "$ART/ui/credits" -maxdepth 1 -name '*.png' ! -name '*@2x.png' ! -name '*_1920.png' \
  ! -name 'credits_mockup.png' -exec cp {} "$DST/ui/credits/" \;
# Milestone 10: night HUD pieces for objectives, searching and lanterns (1x only).
mkdir -p "$DST/ui/night_hud"
for f in objectives_panel checkbox_empty checkbox_done checkbox_failed hold_ring_empty hold_ring_fill \
    lantern_token marker_wet_trace marker_something_happened marker_footprint marker_witness \
    item_lantern item_matches item_water_bucket item_record_page item_van_key item_film_roll; do
  cp "$ART/ui/night_hud/$f.png" "$DST/ui/night_hud/"
done
# Milestone 8: sound effects and music (the OGG game files; masters stay in audio/).
for d in abilities ambience footsteps ghost interact night_ui phase ui vote_ui; do
  mkdir -p "$DST/audio/sfx/$d"
  cp "$ROOT"/audio/sfx/$d/*.ogg "$DST/audio/sfx/$d/"
done
mkdir -p "$DST/audio/music"
cp "$ROOT"/audio/music/*.ogg "$DST/audio/music/"
# Story subtitles (keys,my,en): the game imports this as a translation.
mkdir -p "$ROOT/game/locale"
cp "$ART/story/story_subtitles.csv" "$ROOT/game/locale/story.csv"
echo "Synced art into $DST"
