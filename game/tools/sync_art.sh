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
echo "Synced art into $DST"
