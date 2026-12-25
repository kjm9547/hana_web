#!/usr/bin/env bash
# 2화부터: epN/build.js가 만든 HTML을 Chrome 헤드리스로 캡처한다. 폰트는 CDN이라 인터넷이 필요하다.
# 사용: bash render-ep.sh 2 3 4 5   (KEEP=1 을 주면 HTML을 남긴다)
#       PAINT=1 bash render-ep.sh 3   손그림 마감(2화에 쓴 것). 파일 이름에 -v2가 붙는다
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-}"
for c in "/c/Program Files/Google/Chrome/Application/chrome.exe" \
         "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; do
  [ -z "$CHROME" ] && [ -x "$c" ] && CHROME="$c"
done
[ -z "$CHROME" ] && { echo "Chrome을 못 찾았습니다. CHROME=경로 bash render-ep.sh N 로 지정하세요."; exit 1; }
root="$(pwd -W 2>/dev/null || pwd)"
for n in "$@"; do
  node "ep$n/build.js"
  for f in "ep$n"/ep$n-*.html; do
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
      --virtual-time-budget=10000 --window-size=1080,1350 \
      --screenshot="$root/${f%.html}.png" "file:///$root/$f" 2>/dev/null
  done
  [ -n "$KEEP" ] || rm -f "ep$n"/*.html
  echo "완료: ep$n"
done
