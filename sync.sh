#!/bin/bash
# Assemble public/ (what the Worker serves, GitHub holds, and the Graystone site embeds at
# /talks/cea-program/?embed=1). Since 2026-11-30 the presentation runs in the Sandia talk's player:
#   index.html, player.js, player.css   the Sandia player (player.js and player.css byte-identical)
#   timeline.js                          built from ../reader.js (READER-PROSE.md)
#   beats.js                             plays each passage's animation beat in the deck
#   deck/index.html                      the project's deck, unchanged
# The earlier reader-paced player (../index.html, ../player.js, ../player.css) stays in the project folder.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
src="$here/.."
mkdir -p "$here/public/deck"
~/.local/node/bin/node "$here/player-src/build-timeline.mjs"
cp "$here/player-src/index.html" "$here/player-src/player.js" "$here/player-src/player.css" "$here/player-src/timeline.js" "$here/player-src/beats.js" "$here/public/"
cp "$src/deck/index.html" "$here/public/deck/index.html"
echo "synced $(find "$here/public" -type f | wc -l | tr -d ' ') files"
