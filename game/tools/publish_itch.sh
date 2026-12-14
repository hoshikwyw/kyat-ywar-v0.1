#!/usr/bin/env bash
# Milestone 9: builds the release and uploads it to itch.io with butler.
#   ITCH_TARGET=yourname/kyat-ywar bash game/tools/publish_itch.sh [--dry-run] [--force]
# - ITCH_TARGET: your itch.io user name and the game's URL name (itch.io/yourname/kyat-ywar).
# - Needs butler (https://itch.io/docs/butler/), logged in once with: butler login
# - Refuses while the credits (game/data/credits.txt) still have [PLACEHOLDERS];
#   --force skips that check (for a private draft upload only).
# - --dry-run: build and check, but don't upload.
# The upload goes to the "windows" channel. A new upload does not make the
# page public: that is the "Visibility" setting on the itch.io page.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
GAME="$ROOT/game"
DRY=0; FORCE=0
for a in "$@"; do
  case "$a" in --dry-run) DRY=1 ;; --force) FORCE=1 ;; *) echo "Unknown option: $a"; exit 1 ;; esac
done

LEFT="$(grep -v '^\s*#' "$GAME/data/credits.txt" | grep -n '\[' || true)"
if [ -n "$LEFT" ]; then
  echo "The credits still have placeholders (game/data/credits.txt):"
  echo "$LEFT"
  if [ "$FORCE" = 0 ]; then echo "Fill them in first, or use --force for a private draft upload."; exit 1; fi
fi

bash "$GAME/tools/build_windows.sh" --release
VERSION="$(grep '^config/version=' "$GAME/project.godot" | cut -d'"' -f2)"
if [ "$DRY" = 1 ]; then echo "Dry run: built $VERSION, not uploaded."; exit 0; fi
if [ -z "${ITCH_TARGET:-}" ]; then echo "Set ITCH_TARGET=yourname/kyat-ywar"; exit 1; fi
if ! command -v butler >/dev/null 2>&1; then
  echo "butler not found. Install it from https://itch.io/docs/butler/ , run 'butler login' once, then try again."
  exit 1
fi
butler push "$ROOT/builds/KyatYwar" "$ITCH_TARGET:windows" --userversion "$VERSION"
butler status "$ITCH_TARGET"
