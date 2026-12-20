#!/usr/bin/env bash
# 1화를 뽑는다: build.js가 만든 HTML을 Chrome 헤드리스로 캡처한다. 폰트는 CDN이라 인터넷이 필요하다.
# 사용: bash render.sh [keep]   (keep을 주면 HTML을 남긴다)
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-}"
for c in "/c/Program Files/Google/Chrome/Application/chrome.exe" \
         "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; do
  [ -z "$CHROME" ] && [ -x "$c" ] && CHROME="$c"
done
[ -z "$CHROME" ] && { echo "Chrome을 못 찾았습니다. CHROME=경로 bash render.sh 로 지정하세요."; exit 1; }
node build.js
dir="$(pwd -W 2>/dev/null || pwd)"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --virtual-time-budget=8000 --window-size="$2" --screenshot="$dir/$1.png" "file:///$dir/$1.html" 2>/dev/null; }
shot ep1-ko 1080,1350
shot ep1-ja 1080,1350
[ "$1" = keep ] || rm -f ./*.html
echo "완료: ep1-ko.png, ep1-ja.png"
