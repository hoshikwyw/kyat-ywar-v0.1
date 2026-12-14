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
copy_char htet test_htet

mkdir -p "$DST/tileset/ground" "$DST/tileset/terrain" "$DST/tileset/props" "$DST/tileset/effects"
cp "$ART"/tileset/ground/ground_{grass,dirt_path,earth}_[123].png "$DST/tileset/ground/"
cp "$ART"/tileset/terrain/terrain_grass_over_path.png "$DST/tileset/terrain/"
for p in house_body house_roof well lantern_post lantern_lamp banyan_trunk banyan_canopy \
         tree_small_trunk_1 tree_small_trunk_2 tree_small_canopy_1 tree_small_canopy_2 \
         bamboo_clump rock_1 rock_2 rock_3 rock_large; do
  cp "$ART/tileset/props/$p.png" "$DST/tileset/props/"
done
cp "$ART"/tileset/effects/fog_patch.png "$ART"/tileset/effects/fog_patch_large.png "$DST/tileset/effects/"
echo "Synced art into $DST"
