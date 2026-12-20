// 1화 "첫 배달" — 그림을 생성하지 않고 코드로 조립한다.
// 펭귄·정어리는 홈페이지(site/app/penguin.tsx, iwashi 원본 ref-characters.png)와 같은 도형·색이다.
// 사용: bash render.sh  → ep1-ko.png, ep1-ja.png (1080×1350, 2×2 4컷)
const fs = require('fs');

// ── 캔버스 ──
const W = 1080, H = 1350, GUT = 24;
const FOOT = 40; // 아래 띠: 화 번호 · Hana
const PW = (W - GUT * 3) / 2, PH = (H - GUT * 3 - FOOT) / 2; // 504 × 607
const C = {
  ink: '#191F28', sub: '#6B7684', wall: '#FFF4E3', counterTop: '#EAC79A', counter: '#D9A86C', counterEdge: '#C8873E',
  skin: '#F3C9A4', sleeve: '#4A5A7A', shirt: '#9DB3CF', hair: '#3B3F4E', bowl: '#FFFFFF', bowlShade: '#DFF0FB', stick: '#C8873E'
};
const COUNTER_Y = 440; // 카운터 윗면 (패널 좌표)

// ── 대사 ──
const FOOTER = { ko: ['1화 · 첫 배달', 'Hana'], ja: ['第1話 · はじめての配達', 'Hana'] };
const T = {
  ko: [
    { c: ['첫 배달. 걷기 싫어서', '제일 가까운 가게에 들어갔다.'], p: '꾸왁.', s: ['すみません、日本語が', 'あまり わからなくて…'], sub: '죄송합니다, 일본어를 잘 몰라서요' },
    { c: ['주문은 귀찮다.', '옆 사람 그릇을 가리켰다.'], p: '꾸왁.', s: ['これ、ひとつ ください。'], sub: '이거 하나 주세요' },
    { c: ['다 먹었다.'], p: '꾸왁.', s: ['お会計、お願いします。'], sub: '계산해 주세요' },
    { c: ['"日本語、お上手ですね！"', '칭찬은 펭귄이 받았다.'], p: '꾸왁~', s: ["'뭐, 이 정도는'이래요.", '…저예요.'] }
  ],
  ja: [
    { c: ['はじめての配達。', '歩きたくなくて、いちばん近い店に入った。'], p: 'クワッ。', s: ['죄송합니다,', '한국어를 잘 몰라서요…'], sub: 'すみません、韓国語があまりわからなくて' },
    { c: ['注文はめんどくさい。', 'となりの人の器を指さした。'], p: 'クワッ。', s: ['이거 하나 주세요.'], sub: 'これ、ひとつください' },
    { c: ['完食。'], p: 'クワッ。', s: ['계산해 주세요.'], sub: 'お会計、お願いします' },
    { c: ['「한국어 잘하시네요!」', 'ほめられたのはペンギンだった。'], p: 'クワ〜ッ。', s: ['「まあこれくらい」だそうです。', '…私です。'] }
  ]
};

// ── 글자 폭 어림 (Pretendard JP): 한글·가나·한자 1em, 영문 0.6em, 띄어쓰기 0.3em, 반각 문장부호 0.35em ──
const tw = (s, size) => [...s].reduce((n, ch) => {
  const cp = ch.codePointAt(0);
  if (ch === ' ') return n + 0.3;
  if (cp < 0x80) return n + (/[A-Za-z0-9]/.test(ch) ? 0.6 : 0.35);
  return n + 1;
}, 0) * size;

let uid = 0;
const id = p => `${p}${++uid}`;

// ── 펭귄 (정면, 로컬 240×280) ──
// eyes: bored(기본, 눈꺼풀 반) | closed | squint   pupil: [dx,dy]   pointR: 오른쪽 날개로 가리킴   bag: 가방 + 정어리
function penguinFront({ eyes = 'bored', pupil = [0, 0], pointR = false, wave = false, bag = null } = {}) {
  const b = id('pb'), eL = id('el'), eR = id('er');
  const lidB = { bored: 81, closed: 108, smug: 108, squint: 90, disdain: 93 }[eyes];
  const lidRot = eyes === 'disdain' ? 9 : 0;
  const smugEyes = eyes === 'smug' ? `<path d="M72 84Q90 68 108 84M131 82Q151 64 171 82" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` : '';
  const [dx, dy] = pupil;
  const flipperR = pointR
    ? `<ellipse cx="236" cy="142" rx="54" ry="15" fill="#1E2540" transform="rotate(-24 196 160)"/>`
    : wave ? ''
    : `<ellipse cx="208" cy="184" rx="16" ry="42" fill="#1E2540" transform="rotate(-18 208 184)"/>`;
  const BODY = 'M120 26C176 26 213 84 215 160C217 226 178 262 120 262C62 262 23 226 25 160C27 84 64 26 120 26Z';
  return `<g>
  <defs><clipPath id="${b}"><path d="${BODY}"/></clipPath>
    <clipPath id="${eL}"><ellipse cx="90" cy="78" rx="25.5" ry="28.5"/></clipPath>
    <clipPath id="${eR}"><ellipse cx="151" cy="76" rx="28.5" ry="31.5"/></clipPath></defs>
  <ellipse cx="84" cy="263" rx="31" ry="12" fill="#FFB627"/><ellipse cx="156" cy="263" rx="31" ry="12" fill="#FFB627"/>
  <ellipse cx="32" cy="184" rx="16" ry="42" fill="#1E2540" transform="rotate(18 32 184)"/>
  ${flipperR}
  <path d="${BODY}" fill="#2B3456"/>
  <g clip-path="url(#${b})"><ellipse cx="238" cy="175" rx="62" ry="140" fill="#1E2540"/><ellipse cx="120" cy="206" rx="68" ry="60" fill="#FFF6E6"/></g>
  ${bag ? `<path d="M58 118 L206 222" stroke="#8A5A2B" stroke-width="11" stroke-linecap="round"/>` : ''}
  <path d="M113 30C104 14 114 2 128 6C120 10 118 18 122 30Z" fill="#2B3456"/>
  <ellipse cx="90" cy="78" rx="24" ry="27" fill="#fff"/>
  <g clip-path="url(#${eL})"><circle cx="${90 + dx}" cy="${86 + dy}" r="10.1" fill="#1A1F2E"/><circle cx="${93.6 + dx}" cy="${82.4 + dy}" r="3.4" fill="#fff"/><rect x="56" y="${lidB - 64}" width="68" height="64" fill="#2B3456" transform="rotate(${lidRot} 90 ${lidB})"/></g>
  <ellipse cx="151" cy="76" rx="27" ry="30" fill="#fff"/>
  <g clip-path="url(#${eR})"><circle cx="${151 + dx}" cy="${84 + dy}" r="11.3" fill="#1A1F2E"/><circle cx="${155.05 + dx}" cy="${79.95 + dy}" r="3.8" fill="#fff"/><rect x="114" y="${lidB - 70}" width="74" height="70" fill="#2B3456" transform="rotate(${-lidRot} 151 ${lidB})"/></g>
  <g transform="rotate(8 80 136)"><rect x="66" y="136" width="28" height="74" rx="8" fill="#E2453C"/><rect x="66" y="188" width="28" height="5" fill="#FFF6E6"/><rect x="66" y="198" width="28" height="5" fill="#FFF6E6"/></g>
  <path d="M40 128Q120 162 200 128" fill="none" stroke="#B8322B" stroke-width="30" stroke-linecap="round" transform="translate(0 4)"/>
  <path d="M40 128Q120 162 200 128" fill="none" stroke="#E2453C" stroke-width="30" stroke-linecap="round"/>
  <path d="M110 113Q123 115 136 113Q133 119 123 120Q113 119 110 113Z" fill="#F08A24"/>
  <path d="M102 104Q122 94 144 104Q140 114 123 115Q105 114 102 104Z" fill="#FFC43D"/>
  ${smugEyes}
  ${wave ? `<ellipse cx="238" cy="118" rx="15" ry="46" fill="#1E2540" transform="rotate(52 238 118)"/>` : ''}
  ${bag ? satchel(bag) : ''}
</g>`;
}

// 가방 (펭귄 로컬 좌표, 오른쪽 허리). 정어리가 위로 고개를 내민다
function satchel(sd) {
  return `<g>
  <rect x="148" y="176" width="74" height="62" rx="9" fill="#C8873E"/>
  <g transform="translate(185 170) rotate(${sd.rot ?? -28}) scale(${sd.flip ? -0.78 : 0.78} 0.78) translate(-54 -25)">${sardine(sd.expr)}</g>
  <rect x="148" y="186" width="74" height="52" rx="9" fill="#C8873E"/>
  <path d="M148 186h74v10q-37 8-74 0z" fill="#A86C2C"/>
  <rect x="180" y="194" width="10" height="7" rx="2" fill="#8A5A2B"/>
</g>`;
}

// ── 펭귄 (옆모습, 오른쪽을 보고 걷는다, 로컬 240×280) ──
function penguinSide({ bag = null } = {}) {
  const b = id('pb'), e = id('es');
  const BODY = 'M120 26C176 26 213 84 215 160C217 226 178 262 120 262C62 262 23 226 25 160C27 84 64 26 120 26Z';
  return `<g>
  <defs><clipPath id="${b}"><path d="${BODY}"/></clipPath><clipPath id="${e}"><ellipse cx="150" cy="80" rx="23.5" ry="27.5"/></clipPath></defs>
  <ellipse cx="96" cy="264" rx="30" ry="12" fill="#FFB627"/><ellipse cx="150" cy="260" rx="32" ry="12" fill="#FFB627"/>
  <path d="${BODY}" fill="#2B3456"/>
  <g clip-path="url(#${b})"><ellipse cx="40" cy="170" rx="80" ry="150" fill="#1E2540"/><ellipse cx="156" cy="206" rx="58" ry="60" fill="#FFF6E6"/></g>
  <path d="M113 30C104 14 114 2 128 6C120 10 118 18 122 30Z" fill="#2B3456"/>
  <ellipse cx="150" cy="80" rx="22" ry="26" fill="#fff"/>
  <g clip-path="url(#${e})"><circle cx="154" cy="88" r="10" fill="#1A1F2E"/><circle cx="157.5" cy="84.5" r="3.3" fill="#fff"/><rect x="122" y="18" width="60" height="64" fill="#2B3456"/></g>
  <path d="M176 110L230 120L178 132Q188 121 176 110Z" fill="#F08A24"/>
  <path d="M174 104L232 118L178 124Q184 112 174 104Z" fill="#FFC43D"/>
  <path d="M62 126Q130 160 206 126" fill="none" stroke="#B8322B" stroke-width="30" stroke-linecap="round" transform="translate(0 4)"/>
  <path d="M62 126Q130 160 206 126" fill="none" stroke="#E2453C" stroke-width="30" stroke-linecap="round"/>
  <g transform="rotate(-10 150 140)"><rect x="136" y="138" width="28" height="74" rx="8" fill="#E2453C"/><rect x="136" y="190" width="28" height="5" fill="#FFF6E6"/><rect x="136" y="200" width="28" height="5" fill="#FFF6E6"/></g>
  ${bag ? `<path d="M100 112 L176 224" stroke="#8A5A2B" stroke-width="11" stroke-linecap="round"/>` : ''}
  <ellipse cx="92" cy="186" rx="16" ry="44" fill="#1E2540" transform="rotate(14 92 186)"/>
  ${bag ? satchel(bag) : ''}
</g>`;
}

// ── 정어리 (로컬 108×50, 오른쪽을 본다). expr: polite | happy | deflated ──
function sardine(expr = 'happy') {
  const c = id('sb'), e = id('se');
  const eye = expr === 'deflated'
    ? `<circle cx="78" cy="19" r="9" fill="#fff"/><g clip-path="url(#${e})"><circle cx="79" cy="18.5" r="5.2" fill="#1a1f2e"/><circle cx="80.8" cy="16.3" r="1.8" fill="#fff"/><rect x="66" y="4" width="26" height="14" fill="#c9dae8"/></g>`
    : `<circle cx="78" cy="19" r="9" fill="#fff"/><circle cx="79" cy="16.8" r="5.2" fill="#1a1f2e"/><circle cx="80.8" cy="14.6" r="1.8" fill="#fff"/>`;
  const mouth = expr === 'deflated'
    ? `<path d="M88 29.5h6" stroke="#3f4b66" stroke-width="1.6" stroke-linecap="round"/>`
    : `<path d="M87.5 27.5q3.5 3.5 7 0" stroke="#3f4b66" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  const extra = expr === 'polite' ? `<path d="M70 -4q-6 8.5 0 13.5q6-5 0-13.5z" fill="#8fd0f7"/>` : '';
  const blush = expr === 'deflated' ? '' : `<ellipse cx="70" cy="30" rx="3.5" ry="2" fill="#f4a7a0" opacity=".8"/>`;
  return `<g>
  <defs><clipPath id="${c}"><path d="M12 25C26 7 70 4 96 22C72 44 28 44 12 25Z"/></clipPath><clipPath id="${e}"><circle cx="78" cy="19" r="9"/></clipPath></defs>
  <path d="M16 25L1 9Q6 25 1 41Z" fill="#5f86a8"/><path d="M44 38l10 9 6-10z" fill="#7d9fbf"/>
  <path d="M12 25C26 7 70 4 96 22C72 44 28 44 12 25Z" fill="#c9dae8"/>
  <g clip-path="url(#${c})"><path d="M0 0H100V20Q60 17 0 27Z" fill="#6f95b8"/><path d="M0 50H100V32Q60 38 0 30Z" fill="#eef4f8"/></g>
  <g fill="#3f6688"><circle cx="38" cy="24" r="2.2"/><circle cx="48" cy="23" r="2.2"/><circle cx="58" cy="22.5" r="2.2"/></g>
  ${eye}${mouth}${blush}${extra}
</g>`;
}

// ── 소품 ──
const counter = () => `<rect x="0" y="${COUNTER_Y}" width="${PW}" height="${PH - COUNTER_Y}" fill="${C.counter}"/>
  <rect x="0" y="${COUNTER_Y}" width="${PW}" height="22" fill="${C.counterTop}"/>
  <rect x="0" y="${COUNTER_Y + 22}" width="${PW}" height="4" fill="${C.counterEdge}"/>`;
// 점원 팔: 왼쪽 아래 모서리에서 올라와 카운터에 손을 얹는다
const armResting = () => `<g>
  <rect x="-30" y="${COUNTER_Y - 8}" width="120" height="52" rx="26" fill="${C.sleeve}"/>
  <path d="M84 ${COUNTER_Y - 4} h40 q36 0 36 23 q0 21 -30 21 h-46 z" fill="${C.skin}"/>
  <path d="M132 ${COUNTER_Y + 9} h22 M132 ${COUNTER_Y + 20} h22 M132 ${COUNTER_Y + 31} h18" stroke="#E2B48E" stroke-width="3" stroke-linecap="round"/>
</g>`;
// 엄지 척
const thumbsUp = (right = false) => `<g${right ? ' transform="translate(' + PW + ' 0) scale(-1 1)"' : ''}>
  <rect x="38" y="${COUNTER_Y + 70}" width="92" height="${PH - COUNTER_Y}" rx="32" fill="${C.sleeve}"/>
  <rect x="44" y="${COUNTER_Y + 12}" width="80" height="78" rx="26" fill="${C.skin}"/>
  <rect x="86" y="${COUNTER_Y - 28}" width="26" height="70" rx="13" fill="${C.skin}" transform="rotate(-10 99 ${COUNTER_Y + 6})"/>
  <path d="M56 ${COUNTER_Y + 40}h58M56 ${COUNTER_Y + 58}h58" stroke="#E2B48E" stroke-width="3" stroke-linecap="round"/>
</g>`;
// 옆 손님: 그릇을 얼굴 앞까지 들어서 얼굴은 안 보인다
const neighbor = (cx) => `<g>
  <rect x="${cx - 76}" y="300" width="152" height="${COUNTER_Y - 290}" rx="40" fill="${C.shirt}"/>
  <circle cx="${cx}" cy="246" r="46" fill="${C.skin}"/>
  <path d="M${cx - 47} 250 A47 47 0 0 1 ${cx + 47} 250 L${cx + 40} 240 Q${cx} 220 ${cx - 40} 240Z" fill="${C.hair}"/>
  <rect x="${cx - 70}" y="270" width="30" height="36" rx="12" fill="${C.skin}" transform="rotate(18 ${cx - 55} 288)"/>
  <rect x="${cx + 40}" y="270" width="30" height="36" rx="12" fill="${C.skin}" transform="rotate(-18 ${cx + 55} 288)"/>
  <path d="M${cx - 62} 236 L${cx + 62} 236 Q${cx + 52} 300 ${cx} 302 Q${cx - 52} 300 ${cx - 62} 236Z" fill="${C.bowl}"/>
  <path d="M${cx - 62} 236 L${cx + 62} 236 L${cx + 60} 248 L${cx - 60} 248Z" fill="${C.bowlShade}"/>
  <path d="M${cx + 20} 236 l24 -30 M${cx + 32} 236 l28 -26" stroke="${C.stick}" stroke-width="4" stroke-linecap="round"/>
</g>`;
// 빈 그릇 (카운터 위, 옆에서 본 모양)
const emptyBowl = (cx) => `<g>
  <path d="M${cx - 64} ${COUNTER_Y - 50} L${cx + 64} ${COUNTER_Y - 50} Q${cx + 56} ${COUNTER_Y + 6} ${cx} ${COUNTER_Y + 8} Q${cx - 56} ${COUNTER_Y + 6} ${cx - 64} ${COUNTER_Y - 50}Z" fill="${C.bowl}"/>
  <ellipse cx="${cx}" cy="${COUNTER_Y - 50}" rx="64" ry="12" fill="${C.bowlShade}"/>
  <path d="M${cx - 54} ${COUNTER_Y - 62} l118 10 M${cx - 52} ${COUNTER_Y - 56} l118 8" stroke="${C.stick}" stroke-width="4" stroke-linecap="round"/>
</g>`;

// ── 글자 ──
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (s, x, y, size, weight, color = C.ink, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" xml:space="preserve">${esc(s)}</text>`;
const caption = lines => lines.map((l, i) => text(l, 30, 58 + i * 36, 25, 700)).join('');

// 말풍선: lines = [{s, size, w, color}], (cx, cy) 중심, tail = 꼬리 끝점
function bubble({ cx, cy, lines, tail, rx = 20, padX = 26, padY = 18, gap = 4 }) {
  const widths = lines.map(l => tw(l.s, l.size));
  const w = Math.max(...widths) + padX * 2;
  const h = lines.reduce((n, l) => n + l.size * 1.25, 0) + gap * (lines.length - 1) + padY * 2;
  const x = cx - w / 2, y = cy - h / 2;
  let out = '';
  if (tail) {
    const [tx, ty] = tail; const ang = Math.atan2(ty - cy, tx - cx);
    const px = -Math.sin(ang) * 11, py = Math.cos(ang) * 11;
    out += `<path d="M${cx + px} ${cy + py} L${tx} ${ty} L${cx - px} ${cy - py}Z" fill="#fff"/>`;
  }
  out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#fff"/>`;
  let yy = y + padY;
  for (const l of lines) { out += text(l.s, cx, yy + l.size * 0.98, l.size, l.w, l.color, 'middle'); yy += l.size * 1.25 + gap; }
  return `<g>${out}</g>`;
}
const pengBubble = (s, cx, cy, tail) => bubble({ cx, cy, tail, rx: 26, padX: 28, padY: 16, lines: [{ s, size: 34, w: 800 }] });
const sardBubble = (main, sub, cx, cy, tail) => bubble({ cx, cy, tail, lines: [...main.map(s => ({ s, size: 24, w: 700 })), ...(sub ? [{ s: sub, size: 15, w: 500, color: C.sub }] : [])] });

// ── 컷 ──
const panel = (i, inner) => {
  const x = GUT + (i % 2) * (PW + GUT), y = GUT + Math.floor(i / 2) * (PH + GUT), cp = id('cp');
  return `<g transform="translate(${x} ${y})"><clipPath id="${cp}"><rect width="${PW}" height="${PH}" rx="16"/></clipPath>
  <g clip-path="url(#${cp})"><rect width="${PW}" height="${PH}" fill="${C.wall}"/>${inner}</g></g>`;
};
const place = (svg, x, y, s, extra = '') => `<g transform="translate(${x} ${y}) scale(${s}) ${extra}">${svg}</g>`;

function page(lang) {
  const t = T[lang];
  const P = 1.38; // 펭귄 배율 (240×280 → 331×386)
  const panels = [
    // 1: 가게에 들어섬. 점원 팔이 카운터에 놓여 있다
    panel(0, `${place(penguinFront({ pupil: [-3, 0], bag: { expr: 'polite' } }), 300 - 120 * P, 150, P)}${counter()}${armResting()}
      ${caption(t[0].c)}${pengBubble(t[0].p, 150, 200, [250, 314])}${sardBubble(t[0].s, t[0].sub, 196, 560, [420, 404])}`),
    // 2: 옆 손님 그릇을 가리킨다
    panel(1, `${neighbor(416)}${place(penguinFront({ pupil: [5, -2], pointR: true, bag: { expr: 'happy', rot: -10 } }), 190 - 120 * P, 150, P)}${counter()}
      ${caption(t[1].c)}${pengBubble(t[1].p, 396, 150, [300, 246])}${sardBubble(t[1].s, t[1].sub, 196, 540, [316, 408])}`),
    // 3: 빈 그릇. 살짝 뒤로 젖힘
    panel(2, `${place(penguinFront({ eyes: 'squint', pupil: [0, 2], bag: { expr: 'happy', rot: -36 } }), 320 - 120 * P, 156, P, 'rotate(-5 120 140)')}${counter()}${emptyBowl(130)}
      ${caption(t[2].c)}${pengBubble(t[2].p, 140, 210, [252, 316])}${sardBubble(t[2].s, t[2].sub, 300, 548, [432, 400])}`),
    // 4: 걸어 나간다. 점원은 엄지 척, 정어리는 뒤돌아보며 시무룩
    panel(3, `${place(penguinFront({ eyes: 'disdain', pupil: [-2, 5], wave: true, bag: { expr: 'deflated', rot: -8 } }), 270 - 120 * P, 150, P, 'rotate(-9 120 150)')}${counter()}${thumbsUp(true)}
      ${caption(t[3].c)}${pengBubble(t[3].p, 112, 150, [186, 268])}${sardBubble(t[3].s, null, 200, 548, [386, 404])}`)
  ];
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard-jp@1.3.9/dist/web/static/pretendard-jp.min.css">
<style>html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#fff}svg{display:block;font-family:"Pretendard JP",sans-serif}</style></head><body>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${panels.join('\n')}
${text(FOOTER[lang][0], GUT + 4, H - 22, 19, 600, C.sub)}${text(FOOTER[lang][1], W - GUT - 4, H - 22, 19, 800, C.ink, 'end')}</svg></body></html>`;
}

for (const lang of ['ko', 'ja']) fs.writeFileSync(`${__dirname}/ep1-${lang}.html`, page(lang));
console.log('ep1-ko.html, ep1-ja.html');
