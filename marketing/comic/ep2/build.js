// 2화 "크리스마스이브" — 트리 앞에서 사진 부탁하기. 부품은 ../kit.js
// (처음엔 "메리 크리스마스" 인사 편이었는데 한·일 공통어라 배울 게 없어서 12/24에 바꿨다)
const k = require('../kit.js');
const { PW, PH, P, C, COUNTER_Y, penguinFront, counter, caption, pengBubble, sardBubble, panel, place } = k;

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

// 시험판(PAINT)은 저녁 하늘에 조명이 번지는 밤 장면
const NIGHT = k.PAINT;
const SKY = NIGHT ? '#6178BE' : '#CFE4F5';
const CAP = NIGHT ? '#fff' : C.ink;
const glow = pts => NIGHT ? pts.map(([x, y, r, o = 0.5, f = '#FFD98A']) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}" filter="url(#blur)" style="mix-blend-mode:screen"/>`).join('') : '';
const BOKEH = [[60, 150, 26, 0.35], [150, 250, 16, 0.4, '#FFB3A8'], [36, 300, 20, 0.3], [236, 140, 14, 0.4], [470, 120, 22, 0.35, '#FFB3A8'], [300, 230, 12, 0.35], [120, 380, 14, 0.3]];
const snowbank = (y = COUNTER_Y) => `<rect x="0" y="${y + 30}" width="${PW}" height="${PH - y}" fill="${NIGHT ? '#7F96CC' : '#A9C4DD'}"/>
  <path d="M0 ${y + 34}V${y + 6}Q63 ${y - 14} 126 ${y + 4}T252 ${y + 4}T378 ${y + 4}T504 ${y + 4}V${y + 34}Z" fill="#fff"/>`;
// 지나가던 사람: 얼굴 없이 장갑 낀 팔만. (x, y) = 장갑 중심, rot = 기울기
const mittenArm = (x, y, rot, waving = false) => `<g transform="translate(${x} ${y}) rotate(${rot})">
  <rect x="-26" y="40" width="52" height="320" rx="26" fill="${C.sleeve}"/>
  <ellipse cx="-30" cy="8" rx="12" ry="19" fill="#E2453C" transform="rotate(-32 -30 8)"/>
  <ellipse cx="0" cy="0" rx="31" ry="37" fill="#E2453C"/>
  <rect x="-30" y="30" width="60" height="22" rx="10" fill="#FFF6E6"/>
  ${waving ? `<path d="M44 -34q14 14 12 34M-48 -30q-12 12 -10 30" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` : ''}
</g>`;
const tree = (cx, base, s = 1) => `<g transform="translate(${cx} ${base}) scale(${s})">
  <rect x="-12" y="-34" width="24" height="40" fill="#8A5A2B"/>
  <path d="M-86 -30H86L0 -140Z" fill="#2F7D5B"/><path d="M-70 -100H70L0 -196Z" fill="#35896A"/><path d="M-52 -164H52L0 -246Z" fill="#3E9676"/>
  <circle cx="0" cy="-250" r="12" fill="#FFC43D"/>
  <circle cx="-38" cy="-52" r="8" fill="#E2453C"/><circle cx="30" cy="-74" r="8" fill="#FFC43D"/><circle cx="-20" cy="-120" r="7" fill="#FFF6E6"/><circle cx="22" cy="-150" r="7" fill="#E2453C"/><circle cx="-8" cy="-190" r="6" fill="#FFC43D"/>
</g>`;
const FLAKES = [[30, 176, 6], [118, 250, 5], [70, 360, 7], [200, 120, 5], [470, 150, 6], [440, 300, 7], [392, 96, 5], [300, 128, 4], [24, 240, 5], [482, 400, 5], [150, 404, 4], [236, 158, 6]];
const snow = () => FLAKES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('');

// 트리 둘레의 반짝임
const twinkle = (x, y, r = 9) => `<path d="M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z" fill="#FFC43D"/>`;
const twinkles = pts => pts.map(([x, y, r]) => twinkle(x, y, r)).join('');
// 찍힌 사진이 보이는 휴대폰. 장갑 낀 손이 들고 있다. (cx, cy) = 휴대폰 중심
const phone = (cx, cy) => { const c = k.id('ph'); return `<g transform="translate(${cx} ${cy}) rotate(-7)">
  <rect x="-84" y="-140" width="168" height="280" rx="22" fill="#1E2540"/>
  <clipPath id="${c}"><rect x="-72" y="-128" width="144" height="232" rx="12"/></clipPath>
  <g clip-path="url(#${c})"><rect x="-72" y="-128" width="144" height="232" fill="${SKY}"/>
    <g transform="translate(34 78) scale(0.5)">${tree(0, 0)}</g>
    <g transform="translate(-66 -62) scale(0.56)">${penguinFront({ bag: { expr: 'happy' } })}</g>
    <rect x="-72" y="84" width="144" height="20" fill="#fff"/></g>
  <circle cx="0" cy="121" r="10" fill="#fff"/>
  <g transform="translate(-74 110) rotate(40)"><rect x="-26" y="30" width="52" height="320" rx="26" fill="${C.sleeve}"/><ellipse cx="0" cy="0" rx="31" ry="37" fill="#E2453C"/><ellipse cx="30" cy="-6" rx="12" ry="19" fill="#E2453C" transform="rotate(32 30 -6)"/><rect x="-30" y="28" width="60" height="22" rx="10" fill="#FFF6E6"/></g>
</g>`; };

const px = cx => cx - 120 * P;

k.write(__dirname, 2, FOOTER, lang => {
  const t = T[lang];
  return [
    // 1: 트리를 본다
    panel(0, `${glow(BOKEH.slice(0, 4))}${glow([[408, 300, 110, 0.32, '#FFD98A']])}${tree(408, COUNTER_Y + 4, 1.12)}${twinkles([[316, 214, 11], [498, 250, 9], [330, 330, 8], [470, 150, 8]])}${place(penguinFront({ pupil: [6, -3], bag: { expr: 'happy', rot: -36 } }), px(190), 150, P)}${snowbank()}
      ${caption(t[0].c, CAP)}${pengBubble(t[0].p, 96, 190, [150, 290])}${sardBubble(t[0].s, t[0].sub, 250, 548, [308, 404])}`, SKY),
    // 2: 지나가던 사람에게 부탁한다
    panel(1, `${glow(BOKEH)}${glow([[478, 330, 84, 0.32, '#FFD98A']])}${tree(478, COUNTER_Y + 4, 0.9)}${place(penguinFront({ pupil: [-6, 0], bag: { expr: 'polite', flip: true, rot: 28 } }), px(310), 150, P)}${snowbank()}${mittenArm(70, 392, 62)}
      ${caption(t[1].c, CAP)}${sardBubble(t[1].s, t[1].sub, 250, 552, [400, 412])}`, SKY),
    // 3: 찍힌 사진. 눈이 반쯤 감겨 있다 (원래 그렇다)
    panel(2, `${glow(BOKEH.slice(3))}${glow([[486, 330, 84, 0.32, '#FFD98A']])}${snow()}${tree(486, COUNTER_Y + 4, 0.9)}${place(penguinFront({ pupil: [-5, 2], bag: { expr: 'polite' } }), px(356), 150, P)}${snowbank()}${phone(112, 320)}
      ${caption(t[2].c, CAP)}${sardBubble(t[2].s, t[2].sub, 300, 552, [468, 404])}`, SKY),
    // 4: 인사하고 헤어진다
    panel(3, `${glow(BOKEH)}${glow([[478, 330, 84, 0.32, '#FFD98A']])}${snow()}${tree(478, COUNTER_Y + 4, 0.9)}${place(penguinFront({ pupil: [-5, 0], bag: { expr: 'happy', flip: true, rot: 28 } }), px(310), 150, P)}${snowbank()}${mittenArm(64, 316, 14, true)}
      ${caption(t[3].c, CAP)}${pengBubble(t[3].p, 140, 190, [222, 284])}${sardBubble(t[3].s, t[3].sub, 262, 552, [400, 412])}`, SKY)
  ];
});
