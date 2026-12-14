#!/usr/bin/env bash
# Builds the Windows zip (milestone 8; --release uses the release readme, milestone 9):
#   builds/KyatYwar/                         the game folder (one exe, pck inside)
#   builds/KyatYwar-<version>-windows.zip    the file to send to testers
# Run from anywhere: bash game/tools/build_windows.sh
# Needs the Godot 4.8 export templates (Editor > Manage Export Templates, or
# see game/README.md). builds/ is in .gitignore.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
GAME="$ROOT/game"
OUT="$ROOT/builds/KyatYwar"
GODOT="${GODOT:-/c/Users/khain/AppData/Local/Microsoft/WinGet/Packages/GodotEngine.GodotEngine_Microsoft.Winget.Source_8wekyb3d8bbwe/Godot_v4.8-stable_win64_console.exe}"
if [ ! -x "$GODOT" ]; then GODOT="$(command -v godot || command -v godot.exe || true)"; fi
if [ -z "$GODOT" ]; then echo "Godot not found: set GODOT=path/to/Godot_v4.8-stable_win64_console.exe"; exit 1; fi

README="$GAME/tools/playtest/READ_ME_FIRST.txt"
if [ "${1:-}" = "--release" ]; then README="$GAME/tools/release/READ_ME.txt"; fi
VERSION="$(grep '^config/version=' "$GAME/project.godot" | cut -d'"' -f2)"
ZIP="$ROOT/builds/KyatYwar-$VERSION-windows.zip"

rm -rf "${OUT:?}"
mkdir -p "$OUT/licenses"
"$GODOT" --headless --path "$GAME" --import >/dev/null 2>&1 || true
"$GODOT" --headless --path "$GAME" --export-release "Windows Desktop" "$OUT/KyatYwar.exe"
if [ ! -f "$OUT/KyatYwar.exe" ]; then echo "Export failed (are the export templates installed?)"; exit 1; fi

cp "$README" "$OUT/"
cp "$GAME/assets/fonts/OFL-NotoSans.txt" "$GAME/assets/fonts/OFL-NotoSansMyanmar.txt" "$OUT/licenses/"
"$GODOT" --headless --path "$GAME" -s tools/print_licences.gd 2>/dev/null | sed -n '/=== LICENCES BEGIN ===/,$p' | tail -n +2 > "$OUT/licenses/THIRD_PARTY_LICENSES.txt"
printf 'Kyat Ywar %s\nBuilt %s\n' "$VERSION" "$(date '+%Y-%m-%d %H:%M')" > "$OUT/version.txt"

rm -f "$ZIP"
powershell.exe -NoProfile -Command "Compress-Archive -Path '$(cygpath -w "$OUT")' -DestinationPath '$(cygpath -w "$ZIP")' -Force"
echo "Built $ZIP"
ls -la "$OUT" "$ZIP"
