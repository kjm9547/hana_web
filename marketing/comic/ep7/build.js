// 7화 "카페" — 커피 주문하기. 부품은 ../kit.js
const k = require('../kit.js');
const { P, C, COUNTER_Y, penguinFront, counter, armResting, caption, pengBubble, sardBubble, panel, place, steam } = k;

const FOOTER = { ko: '7화 · 카페', ja: '第7話 · カフェ' };
const T = {
  ko: [
    { c: ['추워서 카페에 들어갔다.'], p: '꾸왁.', s: ['ホットコーヒーを', 'ひとつ ください。'], sub: '따뜻한 커피 한 잔 주세요' },
    { c: ['「サイズは?」', '또 시키러 오기 귀찮다.'], p: '꾸왁.', s: ['いちばん 大きいので', 'お願いします。'], sub: '제일 큰 걸로 주세요' },
    { c: ['「店内ですか?」', '먹고 가냐고 물었다.'], s: ['はい、店内で。'], sub: '네, 먹고 갈게요' },
    { c: ['세 시간째다.', '커피는 한 잔이다.'], s: ['Wi-Fiは ありますか。'], sub: '와이파이 있어요?' }
  ],
  ja: [
    { c: ['寒いのでカフェに入った。'], p: 'クワッ。', s: ['따뜻한 커피', '한 잔 주세요.'], sub: 'ホットコーヒーをひとつください' },
    { c: ['「사이즈는요?」', 'また来るのはめんどくさい。'], p: 'クワッ。', s: ['제일 큰 걸로 주세요.'], sub: 'いちばん大きいのでお願いします' },
    { c: ['「드시고 가세요?」', '店内か聞かれた。'], s: ['네, 먹고 갈게요.'], sub: 'はい、店内で' },
    { c: ['もう3時間いる。', 'コーヒーは一杯だけ。'], s: ['와이파이 있어요?'], sub: 'Wi-Fiはありますか' }
  ]
};

const Y = COUNTER_Y, B = Y + 12, WALL = '#EFDFC8';
const bar = () => counter({ top: '#D9B48A', body: '#9C7556', edge: '#7E5A3E' });
// 숫자 없는 벽시계. hour = 12시간 기준 시각
const clock = (cx, cy, hour) => {
  const ah = Math.PI * 2 * (hour % 12) / 12, am = Math.PI * 2 * (hour % 1);
  return `<g><circle cx="${cx}" cy="${cy}" r="46" fill="#3B3F4E"/><circle cx="${cx}" cy="${cy}" r="39" fill="#FFFDF8"/>
  ${Array.from({ length: 12 }, (_, i) => `<circle cx="${cx + 31 * Math.sin(i * Math.PI / 6)}" cy="${cy - 31 * Math.cos(i * Math.PI / 6)}" r="2.6" fill="#9AA4B1"/>`).join('')}
  <path d="M${cx} ${cy}L${cx + 19 * Math.sin(ah)} ${cy - 19 * Math.cos(ah)}" stroke="#1E2540" stroke-width="6" stroke-linecap="round"/>
  <path d="M${cx} ${cy}L${cx + 29 * Math.sin(am)} ${cy - 29 * Math.cos(am)}" stroke="#1E2540" stroke-width="4" stroke-linecap="round"/></g>`;
};
// 뚜껑 있는 종이컵. h = 높이
const cup = (cx, h) => { const w = h * 0.62; return `<g transform="translate(${cx} ${B})">
  <path d="M${-w / 2} ${-h}h${w}l${-w * 0.12} ${h}h${-w * 0.76}z" fill="#FFFDF8"/>
  <path d="M${-w * 0.476} ${-h * 0.68}h${w * 0.952}l${-w * 0.044} ${h * 0.36}h${-w * 0.864}z" fill="#C8873E"/>
  <rect x="${-w / 2 - 5}" y="${-h - 10}" width="${w + 10}" height="14" rx="6" fill="#fff"/>
  <rect x="${-w * 0.36}" y="${-h - 20}" width="${w * 0.72}" height="13" rx="5" fill="#fff"/>
</g>`; };
const tray = cx => `<rect x="${cx - 84}" y="${B - 10}" width="168" height="14" rx="6" fill="#7E5A3E"/>`;
const px = cx => cx - 120 * P;

k.write(__dirname, 7, FOOTER, lang => {
  const t = T[lang];
  return [
    // 1: 주문한다
    panel(0, `${clock(432, 150, 2)}${place(penguinFront({ pupil: [-3, 0], bag: { expr: 'polite' } }), px(300), 150, P)}${bar()}${armResting()}
      ${caption(t[0].c)}${pengBubble(t[0].p, 120, 190, [244, 310])}${sardBubble(t[0].s, t[0].sub, 240, 552, [412, 404])}`, WALL),
    // 2: 사이즈를 고른다. 제일 큰 것
    panel(1, `${clock(440, 140, 2)}${place(penguinFront({ pupil: [-6, 4], bag: { expr: 'happy', rot: -10 } }), px(346), 150, P)}${bar()}${cup(40, 64)}${cup(102, 98)}${cup(190, 164)}
      ${caption(t[1].c)}${pengBubble(t[1].p, 150, 196, [296, 296])}${sardBubble(t[1].s, t[1].sub, 300, 552, [458, 404])}`, WALL),
    // 3: 쟁반에 나왔다
    panel(2, `${clock(432, 150, 2)}${place(penguinFront({ pupil: [-6, 4], bag: { expr: 'polite', rot: -36 } }), px(340), 150, P)}${bar()}${tray(128)}${steam(128, B - 206, '#fff')}${cup(128, 172)}
      ${caption(t[2].c)}${sardBubble(t[2].s, t[2].sub, 300, 552, [450, 400])}`, WALL),
    // 4: 세 시간 뒤
    panel(3, `${clock(432, 150, 5)}${place(penguinFront({ eyes: 'squint', pupil: [0, 3], bag: { expr: 'happy', rot: -36 } }), px(340), 156, P, 'rotate(-5 120 140)')}${bar()}${cup(128, 172)}
      ${caption(t[3].c)}${sardBubble(t[3].s, t[3].sub, 300, 552, [452, 404])}`, WALL)
  ];
});
