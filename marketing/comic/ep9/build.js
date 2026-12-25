// 9화 "연말 인사" — 한 해 마지막 날 인사. 밤 장면. 부품은 ../kit.js
const k = require('../kit.js');
const { P, C, COUNTER_Y, penguinFront, caption, pengBubble, sardBubble, panel, place, snowbank, mittenArm, snowfall, glow, twinkle, envelope, zzz } = k;

const FOOTER = { ko: '9화 · 연말 인사', ja: '第9話 · 年末のあいさつ' };
const T = {
  ko: [
    { c: ['12월 31일.', '올해 마지막 배달.'], p: '꾸왁.', s: ['今年も お世話に', 'なりました。'], sub: '올 한 해 감사했습니다' },
    { c: ['연말에만 쓰는 인사가 있다.'], s: ['よいお年を!'], sub: '새해 복 많이 받으세요' },
    { c: ['카운트다운을 기다린다.'], s: ['もうすぐですね。'], sub: '이제 곧이네요' },
    { c: ['10초 전에 잠들었다.'], s: ['…おやすみなさい。'], sub: '안녕히 주무세요' }
  ],
  ja: [
    { c: ['12月31日。', '今年最後の配達。'], p: 'クワッ。', s: ['올 한 해', '감사했습니다.'], sub: '今年もお世話になりました' },
    { c: ['年末のあいさつ。'], s: ['새해 복 많이 받으세요!'], sub: 'よいお年を' },
    { c: ['カウントダウンを待つ。'], s: ['이제 곧이네요.'], sub: 'もうすぐですね' },
    { c: ['10秒前に寝てしまった。'], s: ['…안녕히 주무세요.'], sub: 'おやすみなさい' }
  ]
};

const Y = COUNTER_Y, SKY = '#6178BE', BAND = '#7F96CC', CAP = '#fff';
const BOKEH = [[60, 150, 26, 0.35], [150, 250, 16, 0.4, '#FFB3A8'], [36, 300, 20, 0.3], [236, 140, 14, 0.4], [470, 120, 22, 0.35, '#FFB3A8'], [300, 230, 12, 0.35], [120, 380, 14, 0.3], [440, 330, 30, 0.3]];
const stars = pts => pts.map(([x, y, r]) => twinkle(x, y, r, '#FFE9A8')).join('');
// 불꽃: 가운데에서 퍼지는 선과 끝점
const firework = (cx, cy, r, col, n = 12) => `<g>${glow([[cx, cy, r * 0.9, 0.35, col]])}${Array.from({ length: n }, (_, i) => {
  const a = Math.PI * 2 * i / n, c = Math.cos(a), s = Math.sin(a);
  return `<path d="M${cx + c * r * 0.38} ${cy + s * r * 0.38}L${cx + c * r * 0.8} ${cy + s * r * 0.8}" stroke="${col}" stroke-width="4" stroke-linecap="round"/><circle cx="${cx + c * r}" cy="${cy + s * r}" r="4.5" fill="${col}"/>`;
}).join('')}<circle cx="${cx}" cy="${cy}" r="5" fill="#fff"/></g>`;
const px = cx => cx - 120 * P;

k.write(__dirname, 9, FOOTER, lang => {
  const t = T[lang];
  return [
    // 1: 올해 마지막 편지를 건넨다
    panel(0, `${glow(BOKEH)}${snowfall(i => i % 2 === 0)}${place(penguinFront({ pupil: [-6, 1], bag: { expr: 'polite', flip: true, rot: 28 } }), px(320), 150, P)}${snowbank(BAND)}${envelope(118, 318, -14)}${mittenArm(64, 372, 50)}
      ${caption(t[0].c, CAP)}${pengBubble(t[0].p, 150, 190, [262, 300])}${sardBubble(t[0].s, t[0].sub, 262, 552, [410, 412])}`, SKY),
    // 2: 헤어지며 인사한다
    panel(1, `${glow(BOKEH)}${snowfall(i => i % 2 === 1)}${place(penguinFront({ pupil: [-5, 0], bag: { expr: 'happy', flip: true, rot: 28 } }), px(320), 150, P)}${snowbank(BAND)}${mittenArm(64, 316, 14, { waving: true })}
      ${caption(t[1].c, CAP)}${sardBubble(t[1].s, t[1].sub, 262, 552, [410, 412])}`, SKY),
    // 3: 하늘을 올려다보며 기다린다
    panel(2, `${glow(BOKEH.slice(0, 5))}${stars([[400, 150, 11], [452, 230, 8], [330, 190, 7], [78, 210, 8], [470, 330, 7]])}${place(penguinFront({ pupil: [5, -5], bag: { expr: 'happy', rot: -36 } }), px(210), 150, P)}${snowbank(BAND)}
      ${caption(t[2].c, CAP)}${sardBubble(t[2].s, t[2].sub, 320, 552, [322, 400])}`, SKY),
    // 4: 불꽃이 터지는데 펭귄은 잔다
    panel(3, `${firework(398, 168, 74, '#FFD27A', 14)}${firework(300, 246, 46, '#FF9E8C')}${firework(446, 300, 40, '#9FD0FF')}${place(penguinFront({ eyes: 'closed', bag: { expr: 'deflated', rot: -8 } }), px(200), 156, P, 'rotate(6 120 140)')}${snowbank(BAND)}
      ${caption(t[3].c, CAP)}${zzz(54, 232, '#fff')}${sardBubble(t[3].s, t[3].sub, 320, 552, [304, 410])}`, SKY)
  ];
});
