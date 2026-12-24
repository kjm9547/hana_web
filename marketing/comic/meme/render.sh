#!/usr/bin/env bash
# 짤 버전 2화를 뽑는다. 사용: bash render.sh  (KEEP=1 이면 HTML을 남긴다)
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
node build.js
for l in ko ja; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=10000 \
    --window-size=1080,1350 --screenshot="$PWD/ep2-$l-meme.png" "file://$PWD/ep2-$l-meme.html" 2>/dev/null
done
[ -n "$KEEP" ] || rm -f ./*.html
echo "완료: ep2-ko-meme.png, ep2-ja-meme.png"
