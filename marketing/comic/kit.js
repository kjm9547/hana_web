// 만화 공용 부품 (2화부터 사용). 펭귄·정어리·말풍선은 ep1/build.js에서 그대로 옮겼다.
// 각 화의 build.js는 대사(T)와 컷 구도만 적고 write()를 부른다. 뽑기: bash render-ep.sh 2 3 4 5
const fs = require('fs');
// PAINT=1 이면 손그림 느낌 마감(가장자리 흔들림·종이 결·빛·둥근 글꼴)을 얹고 파일 이름에 -v2를 붙인다 (12/24 시험)
const PAINT = !!process.env.PAINT;

// ── 캔버스 ──
const W = 1080, H = 1350, GUT = 24;
const FOOT = 40; // 아래 띠: 화 번호 · Hana
const PW = (W - GUT * 3) / 2, PH = (H - GUT * 3 - FOOT) / 2; // 504 × 607
const C = {
  ink: '#191F28', sub: '#6B7684', wall: '#FFF4E3', counterTop: '#EAC79A', counter: '#D9A86C', counterEdge: '#C8873E',
  skin: '#F3C9A4', sleeve: '#4A5A7A', shirt: '#9DB3CF', hair: '#3B3F4E', bowl: '#FFFFFF', bowlShade: '#DFF0FB', stick: '#C8873E'
};
const COUNTER_Y = 440; // 카운터 윗면 (패널 좌표)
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
  ${eyes === 'closed' ? `<path d="M70 86Q90 97 110 86M129 84Q151 96 173 84" fill="none" stroke="#131933" stroke-width="5.5" stroke-linecap="round"/>` : ''}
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
// 바닥 띠: 카운터(기본)·눈길·편의점 계산대가 색만 다르다
const counter = (col = {}) => {
  const { top = C.counterTop, body = C.counter, edge = C.counterEdge, y = COUNTER_Y } = col;
  return `<rect x="0" y="${y}" width="${PW}" height="${PH - y}" fill="${body}"/>
  <rect x="0" y="${y}" width="${PW}" height="22" fill="${top}"/>
  <rect x="0" y="${y + 22}" width="${PW}" height="4" fill="${edge}"/>`;
};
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


// ── 바깥 장면 (2화 build.js에서 옮김, 6화부터 공용) ──
// 눈 언덕: 윗선은 물결, 아래는 색 띠(정어리 말풍선 자리)
const snowbank = (band = '#A9C4DD', y = COUNTER_Y) => `<rect x="0" y="${y + 30}" width="${PW}" height="${PH - y}" fill="${band}"/>
  <path d="M0 ${y + 34}V${y + 6}Q63 ${y - 14} 126 ${y + 4}T252 ${y + 4}T378 ${y + 4}T504 ${y + 4}V${y + 34}Z" fill="#fff"/>`;
// 지나가던 사람: 얼굴 없이 장갑 낀 팔만. (x, y) = 장갑 중심, rot = 기울기(0이면 위로 든 손)
const mittenArm = (x, y, rot, { waving = false, point = false, col = '#E2453C' } = {}) => `<g transform="translate(${x} ${y}) rotate(${rot})">
  <rect x="-26" y="40" width="52" height="320" rx="26" fill="${C.sleeve}"/>
  ${point
    ? `<rect x="6" y="-22" width="78" height="24" rx="12" fill="${col}"/><ellipse cx="-6" cy="-36" rx="12" ry="18" fill="${col}" transform="rotate(-14 -6 -36)"/>`
    : `<ellipse cx="-30" cy="8" rx="12" ry="19" fill="${col}" transform="rotate(-32 -30 8)"/>`}
  <ellipse cx="0" cy="0" rx="31" ry="37" fill="${col}"/>
  <rect x="-30" y="30" width="60" height="22" rx="10" fill="#FFF6E6"/>
  ${waving ? `<path d="M44 -34q14 14 12 34M-48 -30q-12 12 -10 30" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` : ''}
</g>`;
const FLAKES = [[30, 176, 6], [118, 250, 5], [70, 360, 7], [200, 120, 5], [470, 150, 6], [440, 300, 7], [392, 96, 5], [300, 128, 4], [24, 240, 5], [482, 400, 5], [150, 404, 4], [236, 158, 6]];
const snowfall = (pick = () => true) => FLAKES.filter((f, i) => pick(i)).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('');
// 번지는 불빛 (손그림 마감에서만 보인다). pts = [x, y, r, 진하기, 색]
const glow = pts => PAINT ? pts.map(([x, y, r, o = 0.5, f = '#FFD98A']) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}" filter="url(#blur)" style="mix-blend-mode:screen"/>`).join('') : '';
const twinkle = (x, y, r = 9, f = '#FFC43D') => `<path d="M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z" fill="${f}"/>`;
// 편지 봉투. (x, y) = 중심
const envelope = (x, y, rot = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <rect x="-44" y="-30" width="88" height="60" rx="6" fill="#FFF6E6"/>
  <path d="M-42 -28L0 6L42 -28" fill="none" stroke="#E3D3B8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="0" cy="7" r="8" fill="#E2453C"/></g>`;
// 김
const steam = (cx, y, col = '#EAD3B4') => `<path d="M${cx - 18} ${y}q-10 -12 0 -24q10 -12 0 -24M${cx + 14} ${y}q-10 -12 0 -24q10 -12 0 -24" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;

// ── 글자 ──
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (s, x, y, size, weight, color = C.ink, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" xml:space="preserve">${esc(s)}</text>`;
const caption = (lines, color = C.ink) => '<!--T-->' + (lines || []).map((l, i) => text(l, 30, 58 + i * 36, PAINT ? 26 : 25, 700, color)).join('');

// 말풍선: lines = [{s, size, w, color}], (cx, cy) 중심, tail = 꼬리 끝점. 컷 밖으로 나가면 안쪽으로 민다
function bubble({ cx, cy, lines, tail, rx = 20, padX = 26, padY = 18, gap = 4 }) {
  const widths = lines.map(l => tw(l.s, l.size));
  const w = Math.max(...widths) + padX * 2;
  const h = lines.reduce((n, l) => n + l.size * 1.25, 0) + gap * (lines.length - 1) + padY * 2;
  const M = 14;
  cx = Math.min(Math.max(cx, w / 2 + M), PW - w / 2 - M);
  cy = Math.min(Math.max(cy, h / 2 + M), PH - h / 2 - M);
  const x = cx - w / 2, y = cy - h / 2;
  let out = '', txt = '';
  if (tail) {
    const [tx, ty] = tail; const ang = Math.atan2(ty - cy, tx - cx);
    const px = -Math.sin(ang) * 11, py = Math.cos(ang) * 11;
    out += `<path d="M${cx + px} ${cy + py} L${tx} ${ty} L${cx - px} ${cy - py}Z" fill="#fff"/>`;
  }
  out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#fff"/>`;
  let yy = y + padY;
  for (const l of lines) { txt += text(l.s, cx, yy + l.size * 0.98, l.size, l.w, l.color, 'middle'); yy += l.size * 1.25 + gap; }
  return `<g>${PAINT ? `<g filter="url(#bub)">${out}</g>` : out}${txt}</g>`;
}
// 잠든 표시
const zzz = (x, y, color = C.ink) => [['Z', 0, 0, 30], ['z', 26, -24, 24], ['z', 46, -44, 19]].map(([t, dx, dy, size]) => text(t, x + dx, y + dy, size, 800, color)).join('');
const pengBubble = (s, cx, cy, tail) => s ? bubble({ cx, cy, tail, rx: 26, padX: 28, padY: 16, lines: [{ s, size: 34, w: 800 }] }) : '';
const sardBubble = (main, sub, cx, cy, tail) => main ? bubble({ cx, cy, tail, lines: [...main.map(s => ({ s, size: 24, w: 700 })), ...(sub ? [{ s: sub, size: 15, w: 500, color: C.sub }] : [])] }) : '';

// ── 컷 ──
const panel = (i, inner, bg = C.wall) => {
  const x = GUT + (i % 2) * (PW + GUT), y = GUT + Math.floor(i / 2) * (PH + GUT), cp = id('cp');
  return `<g transform="translate(${x} ${y})"><clipPath id="${cp}"><rect width="${PW}" height="${PH}" rx="16"/></clipPath>
  <g clip-path="url(#${cp})"><rect width="${PW}" height="${PH}" fill="${bg}"/>${PAINT ? paint(inner) : inner}</g></g>`;
};
// 그림(글자 앞까지)에만 가장자리 흔들림을 주고, 그 위에 빛을 얹는다
const paint = inner => { const i = inner.indexOf('<!--T-->'); const art = i < 0 ? inner : inner.slice(0, i), lettering = i < 0 ? '' : inner.slice(i);
  return `<g filter="url(#rough)">${art}</g><rect width="${PW}" height="${PH}" fill="url(#lite)"/>${lettering}`; };
const DEFS = `<defs>
  <filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="bub" x="-10%" y="-25%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="5" stdDeviation="0" flood-color="#191F28" flood-opacity=".16"/></filter>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 0.15  0 0 0 0 0.15  0 0 0 0 0.25  0 0 0 0.42 -0.13"/></filter>
  <radialGradient id="lite" cx="28%" cy="12%" r="95%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1E2540" stop-opacity=".14"/></radialGradient>
</defs>`;
const place = (svg, x, y, s, extra = '') => `<g transform="translate(${x} ${y}) scale(${s}) ${extra}">${svg}</g>`;

const html = (panels, footer) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard-jp@1.3.9/dist/web/static/pretendard-jp.min.css">
${PAINT ? '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&family=M+PLUS+Rounded+1c:wght@500;800&display=swap">' : ''}
<style>html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#fff}svg{display:block;font-family:${PAINT ? '"Jua","M PLUS Rounded 1c",' : ''}"Pretendard JP",sans-serif;font-synthesis:none}</style></head><body>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${PAINT ? DEFS : ''}<rect width="${W}" height="${H}" fill="${PAINT ? '#FBF8F2' : '#fff'}"/>${panels.join('\n')}
${PAINT ? `<rect width="${W}" height="${H}" filter="url(#grain)" style="mix-blend-mode:multiply"/>` : ''}
${text(footer[0], GUT + 4, H - 22, 19, 600, C.sub)}${text(footer[1] || 'Hana', W - GUT - 4, H - 22, 19, 800, C.ink, 'end')}</svg></body></html>`;

// 한 화를 쓴다: pageFn(lang) → 컷 4개 배열
function write(dir, ep, footer, pageFn) {
  for (const lang of ['ko', 'ja']) fs.writeFileSync(`${dir}/ep${ep}-${lang}${PAINT ? '-v2' : ''}.html`, html(pageFn(lang), [footer[lang], 'Hana']));
  console.log(`ep${ep}-ko.html, ep${ep}-ja.html`);
}

module.exports = { PAINT, W, H, PW, PH, C, COUNTER_Y, P: 1.38, tw, id, penguinFront, penguinSide, sardine, satchel,
  counter, armResting, thumbsUp, neighbor, emptyBowl, snowbank, mittenArm, snowfall, glow, twinkle, envelope, steam, zzz,
  text, caption, bubble, pengBubble, sardBubble, panel, place, write };
