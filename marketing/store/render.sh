#!/usr/bin/env bash
# 스토어 이미지를 out/에, 홍보 웹용 사본을 ../site/public/img/에 뽑는다. Chrome만 있으면 된다.
#   bash render.sh
# ponytail: Chrome 경로는 Windows 기본 설치 위치. 다르면 CHROME=... bash render.sh
set -euo pipefail
cd "$(dirname "$0")"
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
HERE="$(cygpath -m "$PWD")"

shot() { # 출력파일 창폭 창높이 배율 주소 [추가 플래그]
  "$CHROME" --headless=new ${6:-} --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --force-device-scale-factor="$4" --window-size="$2,$3" --virtual-time-budget=3000 \
    --screenshot="$(cygpath -w "$PWD/$1")" "file:///$HERE/$5" >/dev/null 2>&1
  echo "$1"
}

mkdir -p out/bare
for lang in ko ja; do
  mkdir -p "out/ios/$lang" "out/android/$lang"
  for n in 1 2 3 4 5; do
    shot "out/ios/$lang/$n.png"     645 1398 2 "shots.html?lang=$lang&shot=$n&w=1290&h=2796"  # App Store 6.9" 1290×2796
    shot "out/android/$lang/$n.png" 540 960  2 "shots.html?lang=$lang&shot=$n&w=1080&h=1920"  # Google Play 1080×1920
    # 캡션 없이 폰만, 투명 바탕 — 그래픽 이미지와 홍보 웹이 쓴다 (스토어 스크린샷은 알파 없이)
    shot "out/bare/$lang-$n.png"    500 1033 2 "shots.html?lang=$lang&shot=$n&w=1000&h=2066&bare=1" --default-background-color=00000000
  done
  shot "out/android/feature-graphic-$lang.png" 512 250 2 "feature.html?lang=$lang"           # Play 그래픽 이미지 1024×500
done
shot out/android/icon-512.png 512 512 1 icon.html                                           # Play 앱 아이콘 512×512

# 홍보 웹
mkdir -p ../site/public/img
cp out/bare/*.png ../../app/assets/mascot/idle.svg ../../app/assets/mascot/hello.svg ../../app/assets/images/favicon.png ../../design/mascot/svg/face-hello.svg ../../design/mascot/svg/face-sideeye.svg ../site/public/img/
cp out/android/icon-512.png ../site/public/img/icon.png
