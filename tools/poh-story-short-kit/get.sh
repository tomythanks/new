#!/bin/bash
# Fetch this kit into a folder, from any session:  bash get.sh ~/film
set -e; OUT=${1:-$HOME/film}; R=tomythanks/new; K=tools/poh-story-short-kit; mkdir -p "$OUT"; T=$(mktemp -d)
if GIT_TERMINAL_PROMPT=0 timeout 300 git clone -q --depth 1 --filter=blob:none --sparse https://github.com/$R "$T/r" 2>/dev/null && git -C "$T/r" sparse-checkout set $K 2>/dev/null && [ -s "$T/r/$K/film.py" ]; then cp -r "$T/r/$K/." "$OUT/"
else U=https://raw.githubusercontent.com/$R/main/$K; curl -sSfL --retry 6 --retry-delay 5 -o "$T/m" $U/MANIFEST
  while read -r f; do mkdir -p "$OUT/$(dirname "$f")"; curl -sSfL --retry 6 --retry-delay 5 -o "$OUT/$f" "$U/$f"; done < "$T/m"; fi
rm -rf "$T"; [ -s "$OUT/film.py" ] && echo "kit ready in $OUT"
