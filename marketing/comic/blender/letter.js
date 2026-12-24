// Blender 렌더 위에 캡션·말풍선을 얹어 한 컷(1008×1238)으로 만든다. 글자는 kit.js 것을 그대로 쓴다.
// 사용: node letter.js <render.png> <out.html> <ko|ja>
const fs = require('fs');
const k = require('../kit.js');
const [render, out, lang = 'ko'] = process.argv.slice(2);
const T = {
  ko: { c: ['크리스마스이브.', '트리가 반짝였다.'], p: '꾸왁.', s: ['きれいですね。'], sub: '예쁘네요' },
  ja: { c: ['クリスマスイブ。', 'ツリーが光っていた。'], p: 'クワッ。', s: ['예쁘네요.'], sub: 'きれいですね' }
}[lang];
const svg = `${k.caption(T.c, '#fff')}${k.pengBubble(T.p, 96, 176, [130, 262])}${k.sardBubble(T.s, T.sub, 318, 552, [284, 398])}`;
fs.writeFileSync(out, `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard-jp@1.3.9/dist/web/static/pretendard-jp.min.css">
<style>html,body{margin:0;width:1008px;height:1238px;overflow:hidden;background:#fff}
.p{position:absolute;inset:0;border-radius:32px;overflow:hidden}
.p img{position:absolute;inset:0;width:100%;height:100%}
.p:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(24,32,84,.5),rgba(24,32,84,0) 24%)}
.p img.glow{filter:blur(14px) brightness(1.15) contrast(1.6);mix-blend-mode:screen;opacity:.38}
svg{position:absolute;inset:0;z-index:2;font-family:"Pretendard JP",sans-serif}</style></head><body>
<div class="p"><img src="${render}"><img class="glow" src="${render}">
<svg width="1008" height="1238" viewBox="0 0 ${k.PW} ${k.PH}">${svg}</svg></div></body></html>`);
