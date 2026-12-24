// 5화 "편의점" — 편의점에서 물건 사기. 부품은 ../kit.js
const k = require('../kit.js');
const { PW, P, C, COUNTER_Y, penguinFront, counter, armResting, caption, pengBubble, sardBubble, panel, place } = k;

const FOOTER = { ko: '5화 · 편의점', ja: '第5話 · コンビニ' };
const T = {
  ko: [
    { c: ['밤. 편의점에 갔다.', '도시락을 골랐다.'], p: '꾸왁.', s: ['これ、お願いします。'], sub: '이거 계산해 주세요' },
    { c: ['"温めますか?"', '데워 주냐고 물었다.'], p: '꾸왁.', s: ['はい、お願いします。'], sub: '네, 부탁해요' },
    { c: ['"袋はご利用ですか?"', '봉투가 필요하냐고 물었다.'], s: ['袋も お願いします。'], sub: '봉투도 주세요' },
    { c: ['계산할 차례다.'], p: '꾸왁.', s: ['カードで お願いします。'], sub: '카드로 할게요. …제 카드예요.' }
  ],
  ja: [
    { c: ['夜。コンビニに行った。', 'お弁当を選んだ。'], p: 'クワッ。', s: ['이거 계산해 주세요.'], sub: 'これ、お願いします' },
    { c: ['「데워 드릴까요?」', '温めるか聞かれた。'], p: 'クワッ。', s: ['네, 데워 주세요.'], sub: 'はい、お願いします' },
    { c: ['「봉투 필요하세요?」', '袋がいるか聞かれた。'], s: ['봉투도 주세요.'], sub: '袋もお願いします' },
    { c: ['お会計。'], p: 'クワッ。', s: ['카드로 할게요.'], sub: 'カードでお願いします。…私のカードです。' }
  ]
};

const Y = COUNTER_Y, WALL = '#E8EEF4';
const till = () => counter({ top: '#F7F9FB', body: '#B4C2D2', edge: '#8FA0B5' });
// 뒤쪽 진열대: 선반 한 줄과 물건 몇 개
const shelf = () => `<g>
  ${[[18, 46, 70, '#F4C9A0'], [70, 40, 54, '#BFD7EE'], [116, 44, 82, '#F6DFA0'], [166, 38, 60, '#C6E2CF'], [330, 42, 76, '#BFD7EE'], [378, 46, 58, '#F4C9A0'], [430, 40, 84, '#C6E2CF'], [474, 40, 62, '#F6DFA0']]
    .map(([x, w, h, f]) => `<rect x="${x}" y="${300 - h}" width="${w}" height="${h}" rx="6" fill="${f}"/>`).join('')}
  <rect x="0" y="300" width="${PW}" height="12" fill="#CBD6E2"/>
</g>`;
const bento = cx => `<g transform="translate(${cx} ${Y + 12})">
  <path d="M-58 -30h116l-6 -18h-104z" fill="#F7FBFE"/>
  <rect x="-44" y="-40" width="34" height="12" rx="4" fill="#fff"/><rect x="-4" y="-40" width="20" height="12" rx="4" fill="#F0B64A"/><rect x="22" y="-40" width="22" height="12" rx="4" fill="#7FB98F"/>
  <path d="M-62 -30h124l-8 30h-108z" fill="#3B3F4E"/>
</g>`;
const steam = (cx, y) => `<path d="M${cx - 18} ${y}q-10 -12 0 -24q10 -12 0 -24M${cx + 14} ${y}q-10 -12 0 -24q10 -12 0 -24" fill="none" stroke="#C3CFDC" stroke-width="5" stroke-linecap="round"/>`;
const bag = cx => `<g transform="translate(${cx} ${Y + 12})">
  <path d="M-34 -96q0 -36 22 -36q14 0 14 24M34 -96q0 -36 -22 -36q-14 0 -14 24" fill="none" stroke="#C9D4E0" stroke-width="9" stroke-linecap="round"/>
  <path d="M-58 0l8 -100h100l8 100z" fill="#fff"/>
  <path d="M-58 0l8 -100h22l-10 100z" fill="#DCE4EC"/>
</g>`;
// 카드 단말기와 꽂힌 카드
const reader = cx => `<g transform="translate(${cx} ${Y + 12})">
  <rect x="-22" y="-132" width="44" height="60" rx="6" fill="#0979C5"/><rect x="-22" y="-118" width="44" height="9" fill="#075E9A"/>
  <rect x="-36" y="-88" width="72" height="88" rx="10" fill="#3B3F4E"/>
  <rect x="-26" y="-76" width="52" height="30" rx="5" fill="#DFF0FB"/>
  ${[0, 1, 2].map(i => `<rect x="${-24 + i * 18}" y="-36" width="12" height="9" rx="3" fill="#6B7684"/><rect x="${-24 + i * 18}" y="-21" width="12" height="9" rx="3" fill="#6B7684"/>`).join('')}
</g>`;
const px = cx => cx - 120 * P;

k.write(__dirname, 5, FOOTER, lang => {
  const t = T[lang];
  return [
    // 1: 도시락을 계산대에 올린다
    panel(0, `${shelf()}${place(penguinFront({ pupil: [-3, 2], bag: { expr: 'polite' } }), px(310), 150, P)}${till()}${bento(96)}
      ${caption(t[0].c)}${pengBubble(t[0].p, 150, 200, [258, 314])}${sardBubble(t[0].s, t[0].sub, 206, 556, [430, 404])}`, WALL),
    // 2: 데워 드릴까요
    panel(1, `${shelf()}${place(penguinFront({ pupil: [-5, 3], bag: { expr: 'happy', rot: -10 } }), px(330), 150, P)}${till()}${armResting()}${bento(206)}
      ${caption(t[1].c)}${pengBubble(t[1].p, 150, 200, [276, 314])}${sardBubble(t[1].s, t[1].sub, 250, 556, [448, 406])}`, WALL),
    // 3: 봉투
    panel(2, `${shelf()}${place(penguinFront({ pupil: [-6, 4], bag: { expr: 'polite', rot: -36 } }), px(330), 150, P)}${till()}${steam(112, Y - 136)}${bag(112)}
      ${caption(t[2].c)}${sardBubble(t[2].s, t[2].sub, 290, 556, [440, 400])}`, WALL),
    // 4: 카드로. 정어리 카드다
    panel(3, `${shelf()}${place(penguinFront({ eyes: 'squint', pupil: [-4, 3], bag: { expr: 'deflated', rot: -8 } }), px(330), 150, P)}${till()}${armResting()}${reader(178)}
      ${caption(t[3].c)}${pengBubble(t[3].p, 140, 190, [270, 312])}${sardBubble(t[3].s, t[3].sub, 260, 556, [440, 406])}`, WALL)
  ];
});
