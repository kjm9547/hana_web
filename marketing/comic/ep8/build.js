// 8화 "쇼핑" — 목도리 가게에서 물건 사기. 부품은 ../kit.js
const k = require('../kit.js');
const { PW, P, C, COUNTER_Y, penguinFront, counter, armResting, caption, pengBubble, sardBubble, panel, place } = k;

const FOOTER = { ko: '8화 · 쇼핑', ja: '第8話 · 買い物' };
const T = {
  ko: [
    { c: ['목도리 가게에 들어갔다.'], p: '꾸왁.', s: ['これは いくらですか。'], sub: '이거 얼마예요?' },
    { c: ['다른 색도 보고 싶다.'], s: ['ほかの色は ありますか。'], sub: '다른 색도 있어요?' },
    { c: ['잔뜩 꺼내 왔다.', '고르는 건 귀찮다.'], p: '꾸왁.', s: ['これに します。'], sub: '이걸로 할게요' },
    { c: ['지금 하고 있는 것과 똑같다.'], s: ['免税 できますか。'], sub: '면세 돼요?' }
  ],
  ja: [
    { c: ['マフラーの店に入った。'], p: 'クワッ。', s: ['이거 얼마예요?'], sub: 'これはいくらですか' },
    { c: ['ほかの色も見たい。'], s: ['다른 색도 있어요?'], sub: 'ほかの色はありますか' },
    { c: ['たくさん出てきた。', '選ぶのはめんどくさい。'], p: 'クワッ。', s: ['이걸로 할게요.'], sub: 'これにします' },
    { c: ['今巻いているのと同じだ。'], s: ['면세 돼요?'], sub: '免税できますか' }
  ]
};

const Y = COUNTER_Y, B = Y + 12, WALL = '#F1E9F5', RED = '#E2453C';
const desk = () => counter({ top: '#F3E4D0', body: '#CDB79E', edge: '#B39A7E' });
// 벽에 걸린 목도리 (무채색만 걸려 있어서 다른 색을 묻게 된다)
const rack = () => `<g>
  ${[[30, '#E9E2D6', 96], [112, '#D5CCBE', 124], [418, '#E9E2D6', 110], [470, '#D5CCBE', 90]].map(([x, f, h]) => `<rect x="${x - 26}" y="150" width="52" height="${h}" rx="10" fill="${f}"/>`).join('')}
  <rect x="0" y="144" width="${PW}" height="9" rx="4" fill="#8A5A2B"/>
</g>`;
// 갠 목도리. by = 바닥선
const scarf = (cx, col, by = B) => `<g transform="translate(${cx} ${by})">
  <rect x="-58" y="-30" width="116" height="30" rx="13" fill="${col}"/><rect x="-54" y="-58" width="108" height="31" rx="13" fill="${col}"/>
  <rect x="-36" y="-58" width="7" height="31" fill="#FFF6E6"/><rect x="-23" y="-58" width="7" height="31" fill="#FFF6E6"/>
</g>`;
const tag = cx => `<path d="M${cx} ${B - 18}l22 20" stroke="#8A5A2B" stroke-width="2.5" fill="none"/><rect x="${cx + 14}" y="${B - 6}" width="36" height="24" rx="5" fill="#FFF6E6" transform="rotate(14 ${cx + 32} ${B + 6})"/>`;
const pile = (cx, cols) => cols.map((c, i) => scarf(cx, c, B - i * 56)).join('');
// 쇼핑백: 빨간 목도리가 살짝 보인다
const shopBag = cx => `<g transform="translate(${cx} ${B})">
  <rect x="-30" y="-136" width="60" height="30" rx="13" fill="${RED}"/>
  <path d="M-30 -120q0 -40 30 -40q30 0 30 40" fill="none" stroke="#B39A7E" stroke-width="8" stroke-linecap="round"/>
  <path d="M-56 0l6 -120h100l6 120z" fill="#EBD5B3"/><path d="M-56 0l6 -120h22l-8 120z" fill="#DCC29C"/>
</g>`;
// 여권: 표식 없는 수첩
const passport = cx => `<g transform="translate(${cx} ${B - 44}) rotate(-12)">
  <rect x="-28" y="-40" width="56" height="80" rx="7" fill="#2F5D62"/><circle cx="0" cy="-6" r="12" fill="none" stroke="#E7C56B" stroke-width="3"/><rect x="-14" y="18" width="28" height="5" rx="2.5" fill="#E7C56B"/>
</g>`;
const px = cx => cx - 120 * P;

k.write(__dirname, 8, FOOTER, lang => {
  const t = T[lang];
  return [
    // 1: 빨간 목도리 값을 묻는다
    panel(0, `${rack()}${place(penguinFront({ pupil: [-5, 4], bag: { expr: 'polite' } }), px(356), 150, P)}${desk()}${armResting()}${scarf(170, RED)}${tag(214)}
      ${caption(t[0].c)}${pengBubble(t[0].p, 150, 210, [300, 304])}${sardBubble(t[0].s, t[0].sub, 300, 552, [468, 404])}`, WALL),
    // 2: 다른 색을 묻는다
    panel(1, `${rack()}${place(penguinFront({ pupil: [-3, 0], bag: { expr: 'happy', rot: -10 } }), px(320), 150, P)}${desk()}${scarf(96, RED)}${tag(140)}
      ${caption(t[1].c)}${sardBubble(t[1].s, t[1].sub, 270, 552, [432, 406])}`, WALL),
    // 3: 색이 잔뜩 나왔다. 빨간 걸 고른다
    panel(2, `${rack()}${place(penguinFront({ pupil: [-6, 5], bag: { expr: 'happy', rot: -36 } }), px(356), 150, P)}${desk()}${pile(62, ['#5B8DD9', '#F2B632', '#3E9670'])}${pile(180, ['#B58BD6', '#F08A6A', RED])}
      ${caption(t[2].c)}${pengBubble(t[2].p, 150, 196, [300, 300])}${sardBubble(t[2].s, t[2].sub, 330, 552, [468, 400])}`, WALL),
    // 4: 산 건 지금 하고 있는 것과 같다. 면세를 묻는다
    panel(3, `${rack()}${place(penguinFront({ eyes: 'squint', pupil: [0, 2], bag: { expr: 'polite', rot: -8 } }), px(340), 156, P, 'rotate(-5 120 140)')}${desk()}${shopBag(70)}${passport(164)}
      ${caption(t[3].c)}${sardBubble(t[3].s, t[3].sub, 300, 552, [450, 404])}`, WALL)
  ];
});
