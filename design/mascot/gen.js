// Hana 펭귄 마스코트 SVG 생성기
const fs = require('fs');
const C = {
  a: { name: '남색 + 빨간 목도리', body: '#2B3456', shade: '#1E2540', belly: '#FFF6E6', beak: '#FFC43D', mouth: '#F08A24', feet: '#FFB627', scarf: '#E2453C', scarfS: '#B8322B' },
};
const BODY = 'M120 26C176 26 213 84 215 160C217 226 178 262 120 262C62 262 23 226 25 160C27 84 64 26 120 26Z';
const MOUTH = {
  smile: 'M108 112Q122 121 138 110Q135 124 123 125Q111 124 108 112Z',
  open: 'M108 110Q123 113 138 110Q137 134 123 135Q109 134 108 110Z',
  flat: 'M110 113Q123 115 136 113Q133 119 123 120Q113 119 110 113Z',
};
const BEAK = 'M102 104Q122 94 144 104Q140 114 123 115Q105 114 102 104Z';

// 눈 하나. lid = 눈꺼풀이 위에서 덮는 높이, p = 눈동자 이동, happy = 웃는 눈(∩)
function eye(id, c, [cx, cy, rx, ry], { lid = 0, p = [0, 0], happy = false, closed = false, anim = false }) {
  if (closed) return `<path d="M${cx - rx * 0.75} ${cy + 4}Q${cx} ${cy + ry * 0.5} ${cx + rx * 0.75} ${cy + 4}" fill="none" stroke="#FFF6E6" stroke-width="${rx * 0.3}" stroke-linecap="round"/>`;
  if (happy) return `<path d="M${cx - rx * 0.8} ${cy + 6}Q${cx} ${cy - ry * 0.9} ${cx + rx * 0.8} ${cy + 6}" fill="none" stroke="#FFF6E6" stroke-width="${rx * 0.36}" stroke-linecap="round"/>`;
  return `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx + 1.5}" ry="${ry + 1.5}"/></clipPath>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/>
  <g clip-path="url(#${id})">
  <g${anim ? ' class="look"' : ''}>
  <circle cx="${cx + p[0]}" cy="${cy + p[1]}" r="${(rx * 0.42).toFixed(1)}" fill="#1A1F2E"/>
  <circle cx="${cx + p[0] + rx * 0.15}" cy="${cy + p[1] - rx * 0.15}" r="${(rx * 0.14).toFixed(1)}" fill="#fff"/>
  </g>
  ${lid ? `<rect${anim ? ' class="lid"' : ''} x="${cx - rx - 4}" y="${cy - ry - 4}" width="${rx * 2 + 8}" height="${lid + 4}" fill="${c.body}"/>` : ""}
  </g>`;
}

// 두리번 루프(4초): 눈동자가 가운데 → 왼쪽 → 오른쪽 → 가운데로 '휙' 옮겨 가 멈추고, 끝에 한 번 깜빡임.
// 이동 구간을 2%(0.08초)로 짧게 둬서 실제 눈처럼 튀듯 움직인다. 모션 줄이기 설정이면 멈춤.
const LOOK_CSS = `<style>
  .look { animation: look 4s infinite; }
  .lid { animation: blink 4s infinite; transform-box: fill-box; transform-origin: top; }
  @keyframes look { 0%, 20% { transform: translate(0, 0); } 22%, 45% { transform: translate(-11px, 0); } 47%, 70% { transform: translate(11px, 0); } 72%, 100% { transform: translate(0, 0); } }
  @keyframes blink { 0%, 84%, 90%, 100% { transform: scaleY(1); } 87% { transform: scaleY(2); } }
  @media (prefers-reduced-motion: reduce) { .look, .lid { animation: none; } }
</style>`;

// 전신. f: lidL, lidR, pL, pR, happy, mouth, wave(오른쪽 날개 들기), anim(두리번 루프)
function penguin(id, c, f = {}) {
  const { lidL = 30, lidR = 32, pL = [0, 8], pR = [0, 8], happy = false, closed = false, mouth = 'flat', wave = false, anim = false } = f;
  const flipR = wave
    ?`<ellipse cx="210" cy="108" rx="15" ry="38" fill="${c.shade}" transform="rotate(-155 210 108)"/>`
    : `<ellipse cx="208" cy="184" rx="16" ry="42" fill="${c.shade}" transform="rotate(-18 208 184)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280" width="240" height="280">
  <defs><clipPath id="${id}b"><path d="${BODY}"/></clipPath></defs>
  ${anim ? LOOK_CSS : ''}
  <ellipse cx="84" cy="263" rx="31" ry="12" fill="${c.feet}"/>
  <ellipse cx="156" cy="263" rx="31" ry="12" fill="${c.feet}"/>
  <ellipse cx="32" cy="184" rx="16" ry="42" fill="${c.shade}" transform="rotate(18 32 184)"/>
  ${flipR}
  <path d="${BODY}" fill="${c.body}"/>
  <g clip-path="url(#${id}b)">
    <ellipse cx="238" cy="175" rx="62" ry="140" fill="${c.shade}"/>
    <ellipse cx="120" cy="206" rx="68" ry="60" fill="${c.belly}"/>
  </g>
  <path d="M113 30C104 14 114 2 128 6C120 10 118 18 122 30Z" fill="${c.body}"/>
  ${eye(id + 'L', c, [90, 78, 24, 27], { lid: lidL, p: pL, happy, closed, anim })}
  ${eye(id + 'R', c, [151, 76, 27, 30], { lid: lidR, p: pR, happy, closed, anim })}
  <g transform="rotate(8 80 136)">
    <rect x="66" y="136" width="28" height="74" rx="8" fill="${c.scarf}"/>
    <rect x="66" y="188" width="28" height="5" fill="${c.belly}"/>
    <rect x="66" y="198" width="28" height="5" fill="${c.belly}"/>
  </g>
  <path d="M40 128Q120 162 200 128" fill="none" stroke="${c.scarfS}" stroke-width="30" stroke-linecap="round" transform="translate(0 4)"/>
  <path d="M40 128Q120 162 200 128" fill="none" stroke="${c.scarf}" stroke-width="30" stroke-linecap="round"/>
  <path d="${MOUTH[mouth]}" fill="${c.mouth}"/>
  <path d="${BEAK}" fill="${c.beak}"/>
</svg>`;
}

// 앱 아이콘: 얼굴이 둥근 사각형을 꽉 채움
function icon(id, c) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs><clipPath id="${id}s"><rect width="200" height="200" rx="44"/></clipPath></defs>
  <g clip-path="url(#${id}s)">
    <rect width="200" height="200" fill="${c.body}"/>
    <path d="M94 40C84 20 98 8 114 14C104 18 102 28 106 40Z" fill="${c.shade}"/>
    ${eye(id + 'L', c, [64, 82, 32, 36], { lid: 38, p: [0, 11] })}
    ${eye(id + 'R', c, [138, 79, 36, 40], { lid: 42, p: [0, 12] })}
    <rect x="44" y="180" width="32" height="40" rx="8" fill="${c.scarf}" transform="rotate(8 60 180)"/>
    <path d="M0 172Q100 206 200 172" fill="none" stroke="${c.scarfS}" stroke-width="40" transform="translate(0 5)"/>
    <path d="M0 172Q100 206 200 172" fill="none" stroke="${c.scarf}" stroke-width="40"/>
    <path d="M82 134Q100 137 120 134Q117 142 101 143Q86 142 82 134Z" fill="${c.mouth}"/>
    <path d="M72 122Q100 108 128 122Q123 136 100 137Q77 136 72 122Z" fill="${c.beak}"/>
  </g>
</svg>`;
}

const POSES = {
  default: ['기본 · 심드렁', {}],
  hello: ['인사 · 영혼 없는 손인사', { wave: true }],
  sideeye: ['곁눈질', { pL: [10, 8], pR: [10, 8] }],
  surprised: ['놀람 · 눈꺼풀 살짝 올라감', { lidL: 14, lidR: 16, pL: [0, 3], pR: [0, 3], mouth: 'open' }],
  looking: ['두리번 (움직이는 루프)', { anim: true }],
};

const out = __dirname + '/svg';
fs.mkdirSync(out, { recursive: true });
for (const [k, c] of Object.entries(C)) {
  fs.writeFileSync(`${out}/penguin-${k}-icon.svg`, icon(`i${k}`, c));
  for (const [p, [, f]] of Object.entries(POSES)) fs.writeFileSync(`${out}/penguin-${k}-${p}.svg`, penguin(`${k}${p}`, c, f));
}
const FACES = ['default', 'sideeye', 'hello'];
for (const p of FACES)
  fs.writeFileSync(`${out}/face-${p}.svg`, penguin(`f${p}`, C.a, POSES[p][1]).replace('viewBox="0 0 240 280" width="240" height="280"', 'viewBox="10 0 220 220" width="220" height="220"'));
console.log(fs.readdirSync(out).join(' '));

// ───────── Lottie: 두리번 루프 (SVG의 LOOK_CSS와 같은 타이밍) ─────────
// 앱(Flutter lottie)용. 도형 좌표는 위 SVG와 같다. 60fps × 4초.
const FR = 60, OP = 240;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).concat(1);
const st = (k) => ({ a: 0, k });
// SVG 경로(M, C, Q, Z · 절대좌표만) → Lottie 베지어
function bez(d) {
  const n = d.match(/[MCQZ]|-?[\d.]+/g); const v = [], i = [], o = [];
  let cmd, k = 0; const num = () => +n[k++];
  while (k < n.length) {
    if (/[MCQZ]/.test(n[k])) cmd = n[k++];
    if (cmd === 'Z') break;
    if (cmd === 'M') { v.push([num(), num()]); i.push([0, 0]); o.push([0, 0]); continue; }
    const p0 = v[v.length - 1]; let c1, c2, p1;
    if (cmd === 'C') { c1 = [num(), num()]; c2 = [num(), num()]; p1 = [num(), num()]; }
    else { const q = [num(), num()]; p1 = [num(), num()]; c1 = p0.map((a, j) => a + (2 / 3) * (q[j] - a)); c2 = p1.map((a, j) => a + (2 / 3) * (q[j] - a)); }
    o[o.length - 1] = [c1[0] - p0[0], c1[1] - p0[1]];
    v.push(p1); i.push([c2[0] - p1[0], c2[1] - p1[1]]); o.push([0, 0]);
  }
  const closed = /Z/.test(d);
  if (closed && v.length > 1 && v[0][0] === v.at(-1)[0] && v[0][1] === v.at(-1)[1]) { i[0] = i.pop(); v.pop(); o.pop(); }
  return { i, o, v, c: closed };
}
const ellBez = (cx, cy, rx, ry) => { const K = 0.5523; return { c: true, v: [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]], i: [[-rx * K, 0], [0, -ry * K], [rx * K, 0], [0, ry * K]], o: [[rx * K, 0], [0, ry * K], [-rx * K, 0], [0, -ry * K]] }; };
const tr = (t = {}) => ({ ty: 'tr', p: t.p || st([0, 0]), a: t.a || st([0, 0]), s: t.s || st([100, 100]), r: st(t.r || 0), o: st(100), sk: st(0), sa: st(0) });
const gr = (items, t) => ({ ty: 'gr', it: [...items, tr(t)] });
const fl = (h) => ({ ty: 'fl', c: st(rgb(h)), o: st(100), r: 1 });
const el = (cx, cy, rx, ry, h, rot) => gr([{ ty: 'el', p: st([0, 0]), s: st([rx * 2, ry * 2]), d: 1 }, fl(h)], { p: st([cx, cy]), r: rot });
const rc = (x, y, w, h, r, col) => gr([{ ty: 'rc', p: st([x + w / 2, y + h / 2]), s: st([w, h]), r: st(r), d: 1 }, fl(col)]);
const sh = (d, h) => gr([{ ty: 'sh', ks: st(bez(d)), d: 1 }, fl(h)]);
const stroke = (d, h, w, dy = 0) => gr([{ ty: 'sh', ks: st(bez(d)), d: 1 }, { ty: 'st', c: st(rgb(h)), o: st(100), w: st(w), lc: 2, lj: 2 }], { p: st([0, dy]) });
// 키프레임: [[프레임, 값], ...] 사이를 빠르게 이동(ease-out)
const anim = (kfs) => ({ a: 1, k: kfs.map(([t, s], j) => (j < kfs.length - 1 ? { t, s, i: { x: [0.2], y: [1] }, o: { x: [0.6], y: [0] } } : { t, s })) });
const layer = (nm, shapes, mask) => ({
  ddd: 0, ty: 4, nm, sr: 1, ao: 0, ip: 0, op: OP, st: 0, bm: 0,
  ks: { o: st(100), r: st(0), p: st([0, 0, 0]), a: st([0, 0, 0]), s: st([100, 100, 100]) },
  ...(mask && { hasMask: true, masksProperties: [{ inv: false, mode: 'a', pt: st(mask), o: st(100), x: st(0), nm: 'clip' }] }),
  shapes,
});
// 0.8초 가운데 → 0.08초 만에 왼쪽 → 1초 → 오른쪽 → 1초 → 가운데. 3.36~3.6초에 깜빡.
const LOOK = anim([[0, [0, 0]], [48, [0, 0]], [53, [-11, 0]], [108, [-11, 0]], [113, [11, 0]], [168, [11, 0]], [173, [0, 0]], [OP, [0, 0]]]);
const BLINK = anim([[0, [100, 100]], [202, [100, 100]], [209, [100, 200]], [216, [100, 100]], [OP, [100, 100]]]);
function lottieEye(nm, c, [cx, cy, rx, ry], lid, p) {
  const top = [cx, cy - ry - 4];
  return layer(nm, [
    gr([{ ty: 'rc', p: st([0, (lid + 4) / 2]), s: st([rx * 2 + 8, lid + 4]), r: st(0), d: 1 }, fl(c.body)], { p: st(top), s: BLINK }),
    gr([el(cx + p[0], cy + p[1], rx * 0.42, rx * 0.42, '#1A1F2E'), el(cx + p[0] + rx * 0.15, cy + p[1] - rx * 0.15, rx * 0.14, rx * 0.14, '#FFFFFF')], { p: LOOK }),
    el(cx, cy, rx, ry, '#FFFFFF'),
  ], ellBez(cx, cy, rx + 1.5, ry + 1.5));
}
function lottieLooking(c) {
  // 레이어는 위에 그려지는 것부터
  const layers = [
    layer('front', [
      sh(BEAK, c.beak), sh(MOUTH.flat, c.mouth),
      stroke('M40 128Q120 162 200 128', c.scarf, 30), stroke('M40 128Q120 162 200 128', c.scarfS, 30, 4),
      gr([rc(66, 198, 28, 5, 0, c.belly), rc(66, 188, 28, 5, 0, c.belly), rc(66, 136, 28, 74, 8, c.scarf)], { a: st([80, 136]), p: st([80, 136]), r: 8 }),
    ]),
    lottieEye('eyeR', c, [151, 76, 27, 30], 32, [0, 8]),
    lottieEye('eyeL', c, [90, 78, 24, 27], 30, [0, 8]),
    layer('tuft', [sh('M113 30C104 14 114 2 128 6C120 10 118 18 122 30Z', c.body)]),
    layer('belly', [el(120, 206, 68, 60, c.belly), el(238, 175, 62, 140, c.shade)], bez(BODY)),
    layer('base', [sh(BODY, c.body), el(208, 184, 16, 42, c.shade, -18), el(32, 184, 16, 42, c.shade, 18), el(156, 263, 31, 12, c.feet), el(84, 263, 31, 12, c.feet)]),
  ];
  layers.forEach((l, n) => (l.ind = n + 1));
  return { v: '5.7.4', fr: FR, ip: 0, op: OP, w: 240, h: 280, nm: 'penguin-looking', ddd: 0, assets: [], layers };
}
fs.mkdirSync(__dirname + '/lottie', { recursive: true });
fs.writeFileSync(__dirname + '/lottie/penguin-a-looking.json', JSON.stringify(lottieLooking(C.a)));
console.log('lottie/penguin-a-looking.json');

// 앱에서 쓰는 것만 app/assets/mascot으로 복사 (이름 = 앱의 Penguin enum)
const app = __dirname + '/../../app/assets/mascot';
fs.mkdirSync(app, { recursive: true });
for (const [from, to] of [['default', 'idle'], ['hello', 'hello'], ['sideeye', 'sideeye'], ['surprised', 'surprised']]) fs.copyFileSync(`${out}/penguin-a-${from}.svg`, `${app}/${to}.svg`);
fs.copyFileSync(__dirname + '/lottie/penguin-a-looking.json', `${app}/looking.json`);
console.log('app/assets/mascot:', fs.readdirSync(app).join(' '));
