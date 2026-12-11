#!/bin/bash
# Renders every story image that is missing (master + _1280), in small batches so a cut-off run keeps finished images.
SRC=/c/Users/khain/Projects/kyat-ywar/art/2d/test_htet/src
OUT=/c/Users/khain/Projects/kyat-ywar/art/2d/story
HERE=$(cd "$(dirname "$0")" && pwd)
cd $SRC
LIBS="kyat-common.js chars/htet.js chars/may_thu.js chars/zaw.js chars/su_lae.js chars/daw_khin_mya.js chars/kaung.js chars/ghost.js portraits.js ui-lib.js ui-vote.js tiles.js ui-hud.js ui-scenes.js ui-extra.js ui-menu.js story-lib.js story-intro.js story-match.js story-chars.js story-fest.js story-epi.js story.js"
declare -A DIRS
for i in 01 02 03 04 05 06 07 08 09 10 11 12; do DIRS[intro_$i]=""; done
for i in match_start match_morning_a match_morning_b match_banish match_caught lost_view travelers_win_a travelers_win_b ghost_wins_a ghost_wins_b; do DIRS[$i]=""; done
for i in 01 02 03 04 05; do DIRS[htet_$i]="characters/htet/"; DIRS[khin_$i]="characters/daw_khin_mya/"; DIRS[kaung_$i]="characters/kaung/"; done
for i in 01 02 03 04 05 06 07 08 09; do DIRS[fest_$i]="festival/"; done
for i in 01 02 03 04 05 06; do DIRS[epi_$i]="epilogue/"; done
for i in 01 02 03 04; do DIRS[may_$i]="characters/may_thu/"; DIRS[zaw_$i]="characters/zaw/"; DIRS[su_$i]="characters/su_lae/"; done
ORDER="intro_01 intro_02 intro_03 intro_04 intro_05 intro_06 intro_07 intro_08 intro_09 intro_10 intro_11 intro_12 match_start match_morning_a match_morning_b match_banish match_caught lost_view travelers_win_a travelers_win_b ghost_wins_a ghost_wins_b htet_01 htet_02 htet_03 htet_04 htet_05 may_01 may_02 may_03 may_04 zaw_01 zaw_02 zaw_03 zaw_04 su_01 su_02 su_03 su_04 khin_01 khin_02 khin_03 khin_04 khin_05 kaung_01 kaung_02 kaung_03 kaung_04 kaung_05 fest_01 fest_02 fest_03 fest_04 fest_05 fest_06 fest_07 fest_08 fest_09 epi_01 epi_02 epi_03 epi_04 epi_05 epi_06"
batch=()
run() { [ ${#batch[@]} -eq 0 ] && return; re="^($(IFS='|'; echo "${batch[*]}"))$"; echo "render: ${batch[*]}"; ONLY="$re" node pieces.mjs $OUT $LIBS 2>&1 | grep -iE "error|fail" ; batch=();
  free=$(df -BG /c | tail -1 | awk '{print $4}' | tr -d G); echo "free: ${free}G"; if [ "$free" -lt 2 ]; then echo "LOW DISK, stopping"; exit 3; fi; }
for id in $ORDER; do d=${DIRS[$id]}; if [ -f "$OUT/$d$id.png" ] && [ -f "$OUT/$d${id}_1280.png" ]; then continue; fi; batch+=($id); [ ${#batch[@]} -ge 6 ] && run; done
run
# contact sheets (always rebuilt)
ONLY="^(story_preview|characters_preview|festival_preview|epilogue_preview)$" node pieces.mjs $OUT $LIBS 2>&1 | grep -iE "error|fail"
echo DONE
