#!/bin/bash
# Copy the presentation from the project folder into public/ (what the Worker serves and GitHub holds).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
src="$here/.."
mkdir -p "$here/public/deck"
cp "$src/index.html" "$src/player.js" "$src/player.css" "$src/reader.js" "$here/public/"
cp "$src/deck/index.html" "$here/public/deck/index.html"
echo "synced $(find "$here/public" -type f | wc -l | tr -d ' ') files"
