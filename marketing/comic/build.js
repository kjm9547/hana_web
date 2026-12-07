// 0화: GPT 그림(ep0-base.png)에 3컷을 새로 그려 넣고 대사를 얹어 ko/ja 두 장을 만든다.
// 사용: node build.js → ep0-ko.html, ep0-ja.html 생성 후 Chrome으로 캡처
const fs = require('fs');
const T = {
  ko: { c1: ['제일 게으른 펭귄 우체부,', '제일 편해 보이는 노선을 골랐다.'], b1: ['꾸왁.'],
        c2: ['와 보니 편지는 산더미.', '주소는 하나도 못 읽었다.'], b2: ['꾸…왁?'],
        c3: ['첫 월급은', '정어리 한 통.'], b3: ['잠깐만요…!', '주소 제가 읽어 드릴게요…!', '한국어랑 일본어 다 해요…!'],
        c4: ['먹는 것도', '귀찮았다.'], b4: ['계약', '성립…!'] },
  ja: { c1: ['いちばん面倒くさがりのペンギン配達員、', 'いちばん楽そうなルートを選んだ。'], b1: ['クワッ。'],
        c2: ['来てみたら手紙は山ほど。', '住所はひとつも読めなかった。'], b2: ['クワ…ッ？'],
        c3: ['初任給は', 'イワシひと箱。'], b3: ['待ってください…！', '住所、わたしが読みます…！', '韓国語も日本語もできます…！'],
        c4: ['食べるのも', 'めんどくさかった。'], b4: ['契約', '成立…！'] }
};
// 글자 블록: 중심 (cx, cy), 줄 간격 = size * 1.3
const txt = (ls, cx, cy, size) => ls.map((l, i) => `<text x="${cx}" y="${cy + (i - (ls.length - 1) / 2) * size * 1.3 + size * 0.36}" text-anchor="middle" font-size="${size}">${l}</text>`).join('');

// 3컷: 펭귄 1인칭 시점, 지느러미 사이에서 울며 말하는 정어리 (패널 좌표 534×670)
const panel3 = t => `<clipPath id="pc"><rect width="534" height="670" rx="16"/></clipPath><g clip-path="url(#pc)">
  <rect width="534" height="670" rx="16" fill="#B7D8F7"/>
  <ellipse cx="267" cy="795" rx="360" ry="320" fill="#2E3658"/>
  <ellipse cx="267" cy="737" rx="300" ry="250" fill="#FFF6E6"/>
  <ellipse cx="262" cy="497" rx="150" ry="11" fill="#EFE3CC"/>
  <g transform="translate(57 311) rotate(-6 210 105) scale(4.2)">
    <path d="M16 25L1 9Q6 25 1 41Z" fill="#5f86a8"/>
    <path d="M44 38l10 9 6-10z" fill="#7d9fbf"/>
    <clipPath id="sb"><path d="M12 25C26 7 70 4 96 22C72 44 28 44 12 25Z"/></clipPath>
    <path d="M12 25C26 7 70 4 96 22C72 44 28 44 12 25Z" fill="#c9dae8"/>
    <g clip-path="url(#sb)"><path d="M0 0H100V20Q60 17 0 27Z" fill="#6f95b8"/><path d="M0 50H100V32Q60 38 0 30Z" fill="#eef4f8"/></g>
    <g fill="#3f6688"><circle cx="38" cy="24" r="2.2"/><circle cx="48" cy="23" r="2.2"/><circle cx="58" cy="22.5" r="2.2"/></g>
    <path d="M70 8.5q6-4.5 13-2.5" stroke="#3f6688" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="19" r="9" fill="#fff"/>
    <circle cx="79" cy="16.8" r="5.2" fill="#1a1f2e"/>
    <circle cx="80.8" cy="14.6" r="1.8" fill="#fff"/>
    <path d="M70.5 24.5q7.5 3 15 0v1.6q-7.5 3-15 0z" fill="#8fd0f7"/>
    <path d="M74 27q-2.6 4.4 0 6.6q2.6-2.2 0-6.6z" fill="#8fd0f7"/>
    <ellipse cx="91.5" cy="28.5" rx="3" ry="2.6" fill="#3f4b66"/>
    <ellipse cx="91.5" cy="29.6" rx="1.8" ry="1.1" fill="#f08c8c"/>
    <ellipse cx="70" cy="31" rx="3.5" ry="2" fill="#f4a7a0" opacity=".8"/>
  </g>
  <g stroke="#6f95b8" stroke-width="5" fill="none" stroke-linecap="round">
    <path d="M46 375q-14 26 0 52M24 361q-22 40 0 80"/><path d="M488 345q14 26 0 52M510 331q22 40 0 80"/>
  </g>
  <ellipse cx="10" cy="625" rx="72" ry="225" fill="#2E3658" transform="rotate(42 10 625)"/>
  <ellipse cx="524" cy="625" rx="72" ry="225" fill="#2E3658" transform="rotate(-42 524 625)"/>
  <path d="M0 640Q140 622 267 634T534 638V670H0Z" fill="#E85349"/>
  <rect x="21" y="27" width="492" height="100" rx="22" fill="#fff"/>
  <g font-weight="700" fill="#191F28">${txt(t.c3, 267, 77, 30)}</g>
  <ellipse cx="267" cy="222" rx="244" ry="80" fill="#fff"/>
  <path d="M320 290l58 46 0-60z" fill="#fff"/>
  <g font-weight="800" fill="#191F28">${txt(t.b3, 267, 220, 25)}</g></g>`;

const page = (lang, t) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard-jp@1.3.9/dist/web/static/pretendard-jp.min.css">
<style>html,body{margin:0;width:1122px;height:1402px;overflow:hidden}svg{display:block;font-family:"Pretendard JP",sans-serif}</style></head><body>
<svg width="1122" height="1402" viewBox="0 0 1122 1402">
  <image href="ep0-base.png" width="1122" height="1402"/>
  <svg x="19" y="709" width="534" height="670" viewBox="0 0 534 670">${panel3(t)}</svg>
  <g font-weight="700" fill="#191F28">
    ${txt(t.c1, 286, 92, lang === 'ja' ? 24 : 28)}${txt(t.c2, 838, 94, 30)}${txt(t.c4, 838, 785, 30)}
  </g>
  <g font-weight="800" fill="#191F28">
    ${txt(t.b1, 462, 240, 32)}${txt(t.b2, 1021, 290, lang === 'ja' ? 24 : 28)}${txt(t.b4, 1000, 952, 28)}
  </g>
</svg></body></html>`;

for (const lang of ['ko', 'ja']) fs.writeFileSync(`${__dirname}/ep0-${lang}.html`, page(lang, T[lang]));

// ── 인스타 한국어판 6장 (1080×1350) ──
// 각 장 = 원본 그림의 컷 하나를 잘라 4:5로 꽉 채움. 둥근 모서리가 안 보이게 안쪽으로 14px 들여 자른다.
// 좌표는 원본 그림 픽셀 기준. base = ep0-base.png(4컷), extra = ep0-extra.png(새 컷 2개)
const cut = (x, y, w) => `${x} ${y} ${w} ${w / 0.8}`;
const slides = [
  { src: 'extra', vb: cut(35, 31, 708), t: [['c', ['남극 우체국에서', '제일 게으른 우체부.'], 389, 130, 42]] },
  { src: 'base', vb: cut(33, 28, 506), t: [['c', ['제일 편해 보이는', '노선을 골랐다.'], 286, 92, 30], ['b', ['꾸왁.'], 462, 240, 32]] },
  { src: 'base', vb: cut(585, 28, 506), t: [['c', ['와 보니', '편지는 산더미.'], 838, 94, 30], ['b', ['꾸…왁.'], 1021, 290, 28]] },
  { src: 'extra', vb: cut(795, 31, 708), t: [['c', ['주소는', '하나도 못 읽었다.'], 1151, 131, 42], ['b', ['꾸…왁?'], 1374, 350, 46]] },
  { src: 'p3', vb: cut(14, 14, 506) },
  { src: 'base', vb: cut(585, 723, 506), t: [['c', ['먹는 것도', '귀찮았다.'], 838, 785, 30], ['b', ['계약', '성립…!'], 1000, 952, 28]] }
];
const img = { base: '<image href="ep0-base.png" width="1122" height="1402"/>', extra: '<image href="ep0-extra.png" width="1536" height="1024"/>' };
const slidePage = s => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard-jp@1.3.9/dist/web/static/pretendard-jp.min.css">
<style>html,body{margin:0;width:1080px;height:1350px;overflow:hidden;background:#B7D8F7}svg{display:block;font-family:"Pretendard JP",sans-serif}</style></head><body>
<svg width="1080" height="1350" viewBox="${s.vb}" preserveAspectRatio="none">
  ${s.src === 'p3' ? panel3(T.ko) : img[s.src]}
  ${(s.t || []).map(([k, ls, x, y, size]) => `<g font-weight="${k === 'c' ? 700 : 800}" fill="#191F28">${txt(ls, x, y, size)}</g>`).join('')}
</svg></body></html>`;
slides.forEach((s, i) => fs.writeFileSync(`${__dirname}/ep0-ko-${i + 1}.html`, slidePage(s)));
