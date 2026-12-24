// 2화 "크리스마스이브" 짤 버전 (2026-12-24 시험) — 대충 그린 듯한 굵은 손그림 선, 과장한 표정.
// 대사는 ../ep2/build.js 와 같다. 도형을 점으로 만든 뒤 점을 흔들어서(채움과 선을 서로 다르게) 그림판 느낌을 낸다.
// 사용: bash render.sh  → ep2-ko-meme.png, ep2-ja-meme.png
const fs = require('fs');
const W = 1080, H = 1350, GUT = 24, FOOT = 40;
const PW = (W - GUT * 3) / 2, PH = (H - GUT * 3 - FOOT) / 2; // 504 × 619
const INK = '#12162A', NAVY = '#2B3456', DARK = '#1E2540', CREAM = '#FFF6E6', RED = '#E2453C', YEL = '#FFC43D', SKY = '#A9DBF7';

const FOOTER = { ko: '2화 · 크리스마스이브', ja: '第2話 · クリスマスイブ' };
const T = {
  ko: [
    { c: ['크리스마스이브.', '트리가 반짝였다.'], p: '꾸왁.', s: ['きれいですね。'], sub: '예쁘네요' },
    { c: ['사진을 남기고 싶다.', '직접 찍는 건 귀찮다.'], s: ['すみません、写真を', '撮ってもらえますか。'], sub: '저기요, 사진 좀 찍어 주시겠어요?' },
    { c: ['"目、閉じてますよ。"', '눈을 감았다고 한다.'], s: ['もう一枚 お願いします。'], sub: '한 장 더 부탁해요' },
    { c: ['열 장을 찍었다. 다 똑같다.', '원래 이런 눈이다.'], p: '꾸왁.', s: ['ありがとうございます。', '素敵なクリスマスを!'], sub: '고맙습니다. 멋진 크리스마스 보내세요!' }
  ],
  ja: [
    { c: ['クリスマスイブ。', 'ツリーが光っていた。'], p: 'クワッ。', s: ['예쁘네요.'], sub: 'きれいですね' },
    { c: ['写真を残したい。', '自分で撮るのはめんどくさい。'], s: ['저기요, 사진 좀', '찍어 주시겠어요?'], sub: 'すみません、写真を撮ってもらえますか' },
    { c: ['「눈 감으셨어요.」', '目を閉じていたらしい。'], s: ['한 장 더 부탁드려요.'], sub: 'もう一枚お願いします' },
    { c: ['10枚撮った。全部同じだった。', 'もともとこういう目だ。'], p: 'クワッ。', s: ['감사합니다.', '즐거운 크리스마스 보내세요!'], sub: 'ありがとうございます。素敵なクリスマスを!' }
  ]
};

// ── 손그림 선 ──
let SEED = 1, UID = 1;
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const f = p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
function jit(pts, amp, seed) {
  const r = mulberry(seed), p = [r() * 6.28, r() * 6.28, r() * 6.28, r() * 6.28];
  return pts.map(([x, y], i) => [x + amp * (Math.sin(i * 0.55 + p[0]) + 0.6 * Math.sin(i * 1.7 + p[1])) / 1.6, y + amp * (Math.sin(i * 0.6 + p[2]) + 0.6 * Math.sin(i * 1.9 + p[3])) / 1.6]);
}
function dens(pts, closed, step = 16) {
  const out = [], n = pts.length, m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) { const a = pts[i], b = pts[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(d / step)); for (let j = 0; j < k; j++) out.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]); }
  if (!closed) out.push(pts[n - 1]);
  return out;
}
function cr(pts, closed, step = 14) {
  const n = pts.length, out = [], g = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))], m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2), d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), k = Math.max(2, Math.round(d / step));
    for (let j = 0; j < k; j++) { const t = j / k, t2 = t * t, t3 = t2 * t, q = c => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3); out.push([q(0), q(1)]); }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
function pathSmooth(p, closed) {
  const n = p.length;
  if (closed) { let d = `M${f(mid(p[n - 1], p[0]))}`; for (let i = 0; i < n; i++) d += `Q${f(p[i])} ${f(mid(p[i], p[(i + 1) % n]))}`; return d + 'Z'; }
  let d = `M${f(p[0])}`; for (let i = 1; i < n - 1; i++) d += `Q${f(p[i])} ${f(mid(p[i], p[i + 1]))}`; return d + `L${f(p[n - 1])}`;
}
const pathPoly = (p, closed) => 'M' + p.map(f).join('L') + (closed ? 'Z' : '');
// 도형 하나: 채움과 선을 따로 흔들어 살짝 어긋나게 한다
function S(pts, { fill = 'none', stroke = INK, sw = 6, closed = true, smooth = true, amp = 2.2, off = 1.4 } = {}) {
  const seed = SEED++, base = smooth ? cr(pts, closed) : dens(pts, closed), mk = p => smooth ? pathSmooth(p, closed) : pathPoly(p, closed);
  let out = '';
  if (fill !== 'none') out += `<path d="${mk(jit(base, amp, seed * 7 + 1).map(([x, y]) => [x + off, y + off * 0.6]))}" fill="${fill}"/>`;
  if (stroke !== 'none' && sw > 0) out += `<path d="${mk(jit(base, amp, seed * 13 + 5))}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return out;
}
const L = (pts, sw = 5, stroke = INK, o = {}) => S(pts, { closed: false, sw, stroke, ...o });
function ell(cx, cy, rx, ry, rot = 0, n = 10) {
  const a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), out = [];
  for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, x = rx * Math.cos(t), y = ry * Math.sin(t); out.push([cx + x * c - y * s, cy + x * s + y * c]); }
  return out;
}
const G = (inner, x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;

// ── 정어리 (머리가 +x) ──
function sardine(expr = 'happy') {
  let s = S([[-46, 0], [-74, -18], [-66, 0], [-74, 18]], { fill: '#5F86A8', sw: 4, smooth: false });
  s += S([[-50, 0], [-22, -17], [20, -19], [46, -8], [52, 4], [30, 17], [-12, 17]], { fill: '#C9DAE8', sw: 4.5 });
  s += S([[-40, -5], [-12, -15], [24, -16], [42, -8], [12, -7], [-18, -5]], { fill: '#6F95B8', stroke: 'none' });
  s += [[-16, 3], [-4, 3], [8, 3]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#3F6688"/>`).join('');
  const big = expr === 'sparkle' || expr === 'panic', r = big ? 14 : 11;
  s += S(ell(28, -4, r, r), { fill: '#fff', sw: 3.5, amp: 1 });
  if (expr === 'sparkle') s += `<circle cx="29" cy="-4" r="10" fill="${INK}"/><circle cx="33" cy="-9" r="4" fill="#fff"/><circle cx="25" cy="0" r="2.2" fill="#fff"/>`;
  else if (expr === 'panic') s += `<circle cx="30" cy="-4" r="3.2" fill="${INK}"/>`;
  else s += `<circle cx="30" cy="-5" r="5.5" fill="${INK}"/><circle cx="32" cy="-7.5" r="1.9" fill="#fff"/>`;
  if (expr === 'sparkle' || expr === 'happy') s += `<ellipse cx="14" cy="9" rx="6" ry="3.4" fill="#F4A7A0"/>`;
  if (expr === 'sparkle') s += S([[40, 6], [45, 13], [51, 7]], { fill: '#B8322B', sw: 3, amp: 0.6 });
  else if (expr === 'panic') s += S(ell(46, 9, 4.5, 5.5), { fill: '#B8322B', sw: 3, amp: 0.6 });
  else s += L([[40, 8], [45, 11], [50, 7]], 3, INK, { amp: 0.6 });
  return s;
}
const drop = (x, y, s = 1) => G(S([[0, -16], [9, 0], [0, 10], [-9, 0]], { fill: '#8FD0F7', sw: 3.5, amp: 0.8 }), x, y, s);
const sparkle = (x, y, r = 12) => G(S([[0, -r], [r * 0.28, -r * 0.28], [r, 0], [r * 0.28, r * 0.28], [0, r], [-r * 0.28, r * 0.28], [-r, 0], [-r * 0.28, -r * 0.28]], { fill: YEL, sw: 3.5, smooth: false, amp: 0.8 }), x, y);

// ── 펭귄 (발바닥 가운데가 원점, 키 약 340) ──
function eye(cx, cy, rx, ry, { lid, tilt, pupil, pr }) {
  const id = 'c' + (UID++), ly = cy - ry + 2 * ry * lid, side = cx < 0 ? -1 : 1;
  const yl = ly + tilt * side, yr = ly - tilt * side;
  return `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>${S(ell(cx, cy, rx, ry), { fill: '#fff', stroke: 'none', amp: 1.2, off: 0 })}
  <g clip-path="url(#${id})"><circle cx="${cx + pupil[0]}" cy="${cy + 9 + pupil[1]}" r="${pr}" fill="${INK}"/><circle cx="${cx + pupil[0] + pr * 0.35}" cy="${cy + 9 + pupil[1] - pr * 0.35}" r="${pr * 0.3}" fill="#fff"/>
  <path d="M${cx - rx - 8} ${cy - ry - 12}H${cx + rx + 8}V${yr}L${cx - rx - 8} ${yl}Z" fill="${NAVY}"/><path d="M${cx - rx - 8} ${yl}L${cx + rx + 8} ${yr}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>
  ${S(ell(cx, cy, rx, ry), { sw: 5.5, amp: 1.4 })}${L([[cx - rx * 0.62, cy + ry + 7], [cx, cy + ry + 13], [cx + rx * 0.62, cy + ry + 7]], 3.2, INK, { amp: 0.8 })}`;
}
function penguin(o = {}) {
  const { lid = 0.5, tilt = -3, pupil = [0, 0], pr = 9, beak = 'flat', armL = 'down', armR = 'down', sard = 'happy', sardRot = -38, extra = '' } = o;
  const arm = (sx, pose) => pose === 'down' ? S(ell(sx * 121, -118, 21, 60, sx * 12), { fill: DARK })
    : pose === 'up' ? S(ell(sx * 150, -232, 21, 62, sx * 38), { fill: DARK })
    : pose === 'out' ? S(ell(sx * 172, -178, 66, 21, sx * 7), { fill: DARK })
    : pose === 'shrug' ? S(ell(sx * 146, -150, 50, 20, sx * -22), { fill: DARK }) : '';
  let s = S(ell(-48, -8, 43, 17), { fill: '#FFB627' }) + S(ell(48, -8, 43, 17), { fill: '#FFB627' });
  if (armL !== 'out') s += arm(-1, armL);
  if (armR !== 'out') s += arm(1, armR);
  const body = []; for (let i = 0; i < 14; i++) { const t = i / 14 * 2 * Math.PI, w = 1 - 0.2 * ((Math.sin(t) + 1) / 2); body.push([120 * w * Math.cos(t), -155 - 150 * Math.sin(t)]); }
  s += S(body, { fill: NAVY, sw: 7 });
  s += S(ell(0, -106, 80, 94), { fill: CREAM, sw: 4.5 });
  s += S([[-82, -152], [-42, -150], [-38, -72], [-80, -68]], { fill: RED, smooth: false });
  s += L([[-76, -96], [-42, -98]], 6, CREAM, { amp: 0.8 }) + L([[-76, -84], [-42, -86]], 6, CREAM, { amp: 0.8 });
  s += L([[-96, -160], [-20, -128], [66, -104]], 14, INK, { amp: 1 }) + L([[-96, -160], [-20, -128], [66, -104]], 7, '#8A5A2B', { amp: 1 });
  s += S([[-116, -200], [-62, -186], [0, -180], [62, -186], [116, -200], [122, -164], [62, -146], [0, -140], [-62, -146], [-122, -164]], { fill: RED, sw: 6.5 });
  if (sard) s += G(sardine(sard), 98, -138, 1.08, sardRot);
  s += S([[42, -114], [130, -118], [134, -40], [46, -36]], { fill: '#C8873E', smooth: false });
  s += S([[40, -116], [132, -120], [130, -90], [86, -78], [42, -88]], { fill: '#A86C2C', smooth: false, sw: 5 });
  s += S([[80, -86], [92, -86], [92, -74], [80, -74]], { fill: '#8A5A2B', smooth: false, sw: 3, amp: 0.5 });
  s += eye(-40, -244, 37, 41, { lid, tilt, pupil, pr }) + eye(43, -246, 41, 45, { lid, tilt, pupil, pr: pr * 1.08 });
  if (beak === 'open') s += S([[-20, -200], [20, -200], [14, -176], [0, -170], [-14, -176]], { fill: '#B8322B', sw: 4.5 });
  s += S([[-36, -205], [0, -216], [38, -205], [24, -191], [0, -187], [-24, -191]], { fill: YEL, sw: 5 });
  s += beak === 'smirk' ? L([[-26, -200], [2, -196], [30, -206]], 3.4, INK, { amp: 0.6 }) : L([[-28, -201], [0, -197], [28, -201]], 3.4, INK, { amp: 0.6 });
  s += L([[0, -304], [-8, -322], [2, -338], [18, -332], [12, -318]], 7, INK, { amp: 1 });
  if (armL === 'out') s += arm(-1, 'out');
  if (armR === 'out') s += arm(1, 'out');
  return s + extra;
}

// ── 소품 ──
function tree(h = 330) {
  const k = h / 330;
  let s = S([[-15, 0], [15, 0], [15, -46], [-15, -46]], { fill: '#8A5A2B', smooth: false });
  s += S([[-112, -40], [112, -40], [0, -170]], { fill: '#2F7D5B', smooth: false, amp: 3 });
  s += S([[-90, -130], [90, -130], [0, -244]], { fill: '#35896A', smooth: false, amp: 3 });
  s += S([[-66, -214], [66, -214], [0, -310]], { fill: '#3E9676', smooth: false, amp: 3 });
  s += L([[-70, -70], [-30, -58], [10, -66], [60, -54]], 4, YEL, { amp: 2 }) + L([[-52, -158], [-10, -148], [40, -156]], 4, YEL, { amp: 2 });
  for (const [x, y, c] of [[-46, -84, RED], [38, -78, YEL], [-22, -168, CREAM], [30, -176, RED], [-6, -238, YEL], [70, -52, CREAM]]) s += S(ell(x, y, 10, 10, 0, 8), { fill: c, sw: 3.5, amp: 0.8 });
  s += G(S([[0, -22], [6, -7], [22, -6], [10, 5], [14, 21], [0, 12], [-14, 21], [-10, 5], [-22, -6], [-6, -7]], { fill: YEL, sw: 4, smooth: false, amp: 0.8 }), 0, -318);
  return `<g transform="scale(${k})">${s}</g>`;
}
// 장갑 낀 손(지나가던 사람). 손끝이 위(-y), 소매는 아래로 길게
function mitten(wave = false) {
  let s = S([[-26, 46], [26, 46], [30, 420], [-30, 420]], { fill: '#4A5A7A', smooth: false });
  s += S(ell(-32, 4, 13, 21, -30), { fill: RED, sw: 5 }) + S(ell(0, -2, 32, 40), { fill: RED, sw: 6 });
  s += S([[-32, 28], [32, 28], [32, 52], [-32, 52]], { fill: CREAM, smooth: false, sw: 5 });
  if (wave) s += L([[48, -40], [60, -20], [58, 2]], 5, INK) + L([[-54, -36], [-64, -18], [-62, 0]], 5, INK);
  return s;
}
const ground = (y = 468) => S([[-20, y + 6], [90, y - 8], [200, y + 4], [320, y - 6], [430, y + 6], [PW + 20, y - 2], [PW + 20, PH + 20], [-20, PH + 20]], { fill: '#fff', sw: 6 });
const FLAKES = [[36, 170], [120, 250], [70, 392], [214, 150], [470, 166], [446, 316], [392, 130], [300, 180], [24, 300], [486, 420], [160, 420], [250, 236]];
const snow = (skip = []) => FLAKES.filter((_, i) => !skip.includes(i)).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${5 + i % 3}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`).join('');
function phone(inner) {
  const id = 'c' + (UID++);
  return S([[-84, -140], [84, -140], [84, 140], [-84, 140]], { fill: DARK, smooth: false, sw: 7 })
    + `<clipPath id="${id}"><rect x="-70" y="-124" width="140" height="230"/></clipPath><g clip-path="url(#${id})"><rect x="-70" y="-124" width="140" height="230" fill="${SKY}"/>${inner}</g>`
    + S([[-70, -124], [70, -124], [70, 106], [-70, 106]], { smooth: false, sw: 4, amp: 1 }) + S(ell(0, 123, 9, 9, 0, 8), { fill: '#fff', sw: 3, amp: 0.6 });
}
function thumb(inner, x, y, rot) {
  const id = 'c' + (UID++);
  return G(S([[-44, -40], [44, -40], [44, 46], [-44, 46]], { fill: '#fff', smooth: false, sw: 5, amp: 1.2 })
    + `<clipPath id="${id}"><rect x="-37" y="-33" width="74" height="62"/></clipPath><g clip-path="url(#${id})"><rect x="-37" y="-33" width="74" height="62" fill="${SKY}"/>${inner}</g>`, x, y, 1, rot);
}

// ── 글자 ──
const tw = (s, size) => [...s].reduce((n, ch) => { const cp = ch.codePointAt(0); if (ch === ' ') return n + 0.3; if (cp < 0x80) return n + (/[A-Za-z0-9]/.test(ch) ? 0.6 : 0.35); return n + 1; }, 0) * size;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (s, x, y, size, weight, color = INK, anchor = 'start', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" xml:space="preserve" ${extra}>${esc(s)}</text>`;
// 캡션: 흰 글자에 검은 테두리
const caption = lines => lines.map((l, i) => text(l, 28, 56 + i * 39, 28, 900, '#fff', 'start', `stroke="${INK}" stroke-width="6.5" stroke-linejoin="round" paint-order="stroke"`)).join('');
function bubble({ cx, cy, lines, tail, padX = 24, padY = 16, gap = 4 }) {
  const w = Math.max(...lines.map(l => tw(l.s, l.size))) + padX * 2;
  const h = lines.reduce((n, l) => n + l.size * 1.25, 0) + gap * (lines.length - 1) + padY * 2, M = 14;
  cx = Math.min(Math.max(cx, w / 2 + M), PW - w / 2 - M); cy = Math.min(Math.max(cy, h / 2 + M), PH - h / 2 - M);
  const x = cx - w / 2, y = cy - h / 2, r = 20, pts = [];
  const arc = (ox, oy, a0) => { for (let i = 0; i <= 4; i++) { const a = (a0 + i * 22.5) * Math.PI / 180; pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]); } };
  const tx = tail ? Math.min(Math.max(tail[0] + (cx - tail[0]) * 0.35, x + r + 22), x + w - r - 22) : 0;
  const top = tail && tail[1] < y, bot = tail && tail[1] > y + h;
  arc(x + r, y + r, 180);
  if (top) pts.push([tx - 15, y], tail, [tx + 15, y]);
  arc(x + w - r, y + r, 270); arc(x + w - r, y + h - r, 0);
  if (bot) pts.push([tx + 15, y + h], tail, [tx - 15, y + h]);
  arc(x + r, y + h - r, 90);
  let out = S(pts, { fill: '#fff', smooth: false, sw: 5.5, amp: 1.6, off: 0 }), yy = y + padY;
  for (const l of lines) { out += text(l.s, cx, yy + l.size * 0.98, l.size, l.w, l.color, 'middle'); yy += l.size * 1.25 + gap; }
  return out;
}
const pengBubble = (s, cx, cy, tail) => bubble({ cx, cy, tail, padX: 26, padY: 14, lines: [{ s, size: 38, w: 900 }] });
const sardBubble = (main, sub, cx, cy, tail) => bubble({ cx, cy, tail, lines: [...main.map(s => ({ s, size: 26, w: 800 })), ...(sub ? [{ s: sub, size: 16, w: 600, color: '#5B6472' }] : [])] });

const panel = (i, inner, bg = SKY) => {
  const x = GUT + (i % 2) * (PW + GUT), y = GUT + Math.floor(i / 2) * (PH + GUT), cp = 'c' + (UID++);
  return `<g transform="translate(${x} ${y})"><clipPath id="${cp}"><rect width="${PW}" height="${PH}" rx="14"/></clipPath>
  <g clip-path="url(#${cp})"><rect width="${PW}" height="${PH}" fill="${bg}"/>${inner}</g>${S([[4, 4], [PW - 4, 4], [PW - 4, PH - 4], [4, PH - 4]], { smooth: false, sw: 7, amp: 1.6 })}</g>`;
};

function page(lang) {
  SEED = 1; UID = 1;
  const t = T[lang];
  const face = { lid: 0.5, tilt: -3 };
  const p1 = panel(0, `${ground()}${G(tree(340), 396, 486)}${sparkle(300, 196, 15)}${sparkle(486, 250, 11)}${sparkle(322, 330, 10)}${sparkle(470, 130, 9)}
    ${G(penguin({ ...face, lid: 0.56, pupil: [15, -2], sard: 'sparkle', sardRot: -30 }), 168, 512, 1.04, -3)}
    ${caption(t[0].c)}${pengBubble(t[0].p, 96, 152, [138, 214])}${sardBubble(t[0].s, t[0].sub, 252, 556, [300, 420])}`);
  const miniPhone = G(S([[-17, -28], [17, -28], [17, 28], [-17, 28]], { fill: DARK, smooth: false, sw: 5, amp: 0.8 }) + `<rect x="-11" y="-21" width="22" height="36" fill="#DFF0FB"/>`, -232, -182, 1, -14);
  const p2 = panel(1, `${ground()}${G(mitten(), 62, 356, 1, 58)}
    ${G(penguin({ ...face, pupil: [13, -7], armL: 'out', sard: 'polite', sardRot: -28, extra: miniPhone + drop(144, -186, 0.9) }), 322, 512, 1.02, 3)}
    ${caption(t[1].c)}${sardBubble(t[1].s, t[1].sub, 262, 548, [440, 404])}`);
  const photo = G(tree(330), 48, 96, 0.36) + G(penguin({ ...face, sard: 'happy' }), -14, 104, 0.5);
  const p3 = panel(2, `${snow([1, 2, 8, 10])}${ground()}
    ${G(penguin({ ...face, lid: 0.52, pupil: [-14, 3], sard: 'panic', sardRot: -44, extra: drop(124, -198, 0.9) + drop(146, -180, 0.7) }), 344, 512, 1.02, -5)}
    ${G(phone(photo), 124, 312, 1, -7)}${G(mitten(), 40, 452, 0.95, 36)}
    ${caption(t[2].c)}${sardBubble(t[2].s, t[2].sub, 292, 556, [444, 404])}`);
  const tiny = G(penguin({ ...face, sard: null }), 0, 92, 0.36);
  const blank = (x, y, rot) => G(S([[-44, -40], [44, -40], [44, 46], [-44, 46]], { fill: '#fff', smooth: false, sw: 5, amp: 1.2 }), x, y, 1, rot);
  const p4 = panel(3, `${G(penguin({ lid: 0.5, tilt: 0, pupil: [0, 0], pr: 8, sard: null }), 236, 930, 2.35, -2)}
    ${blank(60, 168, 9)}${blank(232, 170, 10)}${blank(148, 164, -9)}${thumb(tiny, 54, 176, -7)}${thumb(tiny, 140, 172, 4)}${thumb(tiny, 226, 178, -3)}
    ${G(sardine('happy'), 452, 452, 1.15, -150)}${G(mitten(true), 48, 474, 0.72, 14)}
    ${caption(t[3].c)}${pengBubble(t[3].p, 410, 176, [372, 238])}${sardBubble(t[3].s, t[3].sub, 270, 548, [440, 462])}`);
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard-jp@1.3.9/dist/web/static/pretendard-jp.min.css">
<style>html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#fff}svg{display:block;font-family:"Pretendard JP",sans-serif}</style></head><body>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${[p1, p2, p3, p4].join('\n')}
${text(FOOTER[lang], GUT + 4, H - 22, 19, 700, '#6B7684')}${text('Hana', W - GUT - 4, H - 22, 19, 800, INK, 'end')}</svg></body></html>`;
}
for (const lang of ['ko', 'ja']) fs.writeFileSync(`${__dirname}/ep2-${lang}-meme.html`, page(lang));
console.log('ep2-ko-meme.html, ep2-ja-meme.html');
