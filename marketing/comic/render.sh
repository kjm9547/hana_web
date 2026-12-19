#!/usr/bin/env bash
# 0화 만화를 다시 뽑는다: build.js가 만든 HTML을 Chrome 헤드리스로 캡처하고 HTML은 지운다.
# 사용: bash render.sh   (Windows는 Git Bash에서)
set -e
cd "$(dirname "$0")"

CHROME="${CHROME:-}"
for c in "/c/Program Files/Google/Chrome/Application/chrome.exe" \
         "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
         "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; do
  [ -z "$CHROME" ] && [ -x "$c" ] && CHROME="$c"
done
[ -z "$CHROME" ] && { echo "Chrome을 못 찾았습니다. CHROME=경로 bash render.sh 로 지정하세요."; exit 1; }

node build.js
dir="$(pwd -W 2>/dev/null || pwd)"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --virtual-time-budget=5000 --window-size="$2" --screenshot="$dir/$1.png" "file:///$dir/$1.html" 2>/dev/null; }

shot ep0-ko 1122,1402
shot ep0-ja 1122,1402
for i in 1 2 3 4 5 6; do shot "ep0-ko-$i" 1080,1350; done
rm -f ./*.html
echo "완료: ep0-ko.png, ep0-ja.png, ep0-ko-1~6.png"
