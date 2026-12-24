// 3화 "선물" — 받을 때·고마울 때·맛있을 때 쓰는 말. 부품은 ../kit.js
const k = require('../kit.js');
const { P, C, COUNTER_Y, penguinFront, counter, armResting, caption, pengBubble, sardBubble, panel, place } = k;

const FOOTER = { ko: '3화 · 선물', ja: '第3話 · プレゼント' };
const T = {
  ko: [
    { c: ['크리스마스. 선물을 받았다.', '"プレゼントです。どうぞ。"'] },
    { c: ['고맙다는 말도 귀찮다.'], p: '꾸왁.', s: ['ありがとうございます。'], sub: '고맙습니다' },
    { c: ['열어 보니 케이크였다.'], s: ['おいしそうですね。'], sub: '맛있겠네요' },
    { c: ['펭귄이 다 먹었다.'], p: '꾸왁.', s: ['おいしかったです。'], sub: "'맛있었어요'래요. 저는 몰라요." }
  ],
  ja: [
    { c: ['クリスマス。プレゼントをもらった。', '「선물이에요. 받으세요.」'] },
    { c: ['お礼を言うのもめんどくさい。'], p: 'クワッ。', s: ['고맙습니다.'], sub: 'ありがとうございます' },
    { c: ['開けたらケーキだった。'], s: ['맛있겠네요.'], sub: 'おいしそうですね' },
    { c: ['ペンギンが全部食べた。'], p: 'クワッ。', s: ['맛있었어요.'], sub: '「おいしかった」だそうです。私は知りません。' }
  ]
};

const B = COUNTER_Y + 12; // 카운터 위 물건의 바닥선
const giftBox = cx => `<g transform="translate(${cx} ${B})">
  <rect x="-50" y="-74" width="100" height="74" rx="6" fill="#E2453C"/>
  <rect x="-56" y="-92" width="112" height="24" rx="6" fill="#B8322B"/>
  <rect x="-9" y="-92" width="18" height="92" fill="#FFC43D"/>
  <path d="M0 -96L-34 -116V-88ZM0 -96L34 -116V-88Z" fill="#FFC43D"/>
  <circle cx="0" cy="-97" r="8" fill="#F0A92A"/>
</g>`;
const plate = `<ellipse cx="0" cy="-4" rx="84" ry="11" fill="#fff"/><ellipse cx="0" cy="-1" rx="84" ry="9" fill="#DFF0FB"/><ellipse cx="0" cy="-5" rx="78" ry="8" fill="#fff"/>`;
const cake = cx => `<g transform="translate(${cx} ${B})">${plate}
  <rect x="-56" y="-70" width="112" height="64" rx="8" fill="#F3D9A4"/>
  <rect x="-56" y="-42" width="112" height="8" fill="#fff"/>
  <path d="M-58 -66q14 16 28 0q14 16 30 0q14 16 30 0q14 16 28 0v-10h-116z" fill="#fff"/>
  <circle cx="-30" cy="-84" r="11" fill="#E2453C"/><circle cx="0" cy="-86" r="11" fill="#E2453C"/><circle cx="30" cy="-84" r="11" fill="#E2453C"/>
  <rect x="-58" y="-78" width="116" height="8" rx="4" fill="#fff"/>
</g>`;
const emptyPlate = cx => `<g transform="translate(${cx} ${B})">${plate}
  <circle cx="-30" cy="-8" r="3" fill="#EADBC0"/><circle cx="-8" cy="-5" r="2.5" fill="#EADBC0"/><circle cx="16" cy="-9" r="3" fill="#F4A7A0"/><circle cx="34" cy="-6" r="2" fill="#EADBC0"/>
  <path d="M-64 -12L44 -20" stroke="#9AA8B8" stroke-width="5" stroke-linecap="round"/>
</g>`;
const px = cx => cx - 120 * P;

k.write(__dirname, 3, FOOTER, lang => {
  const t = T[lang];
  return [
    // 1: 누가 상자를 내민다
    panel(0, `${place(penguinFront({ pupil: [-5, 3], bag: { expr: 'happy' } }), px(356), 150, P)}${counter()}${armResting()}${giftBox(160)}
      ${caption(t[0].c)}`),
    // 2: 고맙습니다
    panel(1, `${place(penguinFront({ pupil: [-3, 0], bag: { expr: 'polite', rot: -10 } }), px(300), 150, P)}${counter()}${giftBox(84)}
      ${caption(t[1].c)}${pengBubble(t[1].p, 120, 190, [244, 310])}${sardBubble(t[1].s, t[1].sub, 250, 548, [412, 406])}`),
    // 3: 케이크
    panel(2, `${place(penguinFront({ pupil: [-6, 5], bag: { expr: 'happy', rot: -36 } }), px(330), 150, P)}${counter()}${cake(122)}
      ${caption(t[2].c)}${sardBubble(t[2].s, t[2].sub, 290, 548, [440, 400])}`),
    // 4: 빈 접시
    panel(3, `${place(penguinFront({ eyes: 'squint', pupil: [0, 2], bag: { expr: 'deflated', rot: -8 } }), px(330), 156, P, 'rotate(-5 120 140)')}${counter()}${emptyPlate(122)}
      ${caption(t[3].c)}${pengBubble(t[3].p, 140, 210, [258, 316])}${sardBubble(t[3].s, t[3].sub, 290, 548, [440, 404])}`)
  ];
});
