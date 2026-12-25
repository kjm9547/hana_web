// 4화 "주문" — 식당에서 주문하기. 부품은 ../kit.js
const k = require('../kit.js');
const { PW, P, C, COUNTER_Y, penguinFront, counter, armResting, emptyBowl, caption, pengBubble, sardBubble, panel, place } = k;

const FOOTER = { ko: '4화 · 주문', ja: '第4話 · 注文' };
const T = {
  ko: [
    { c: ['뭘 시킬지 모르겠다.', '고르는 것도 귀찮다.'], p: '꾸왁.', s: ['おすすめは 何ですか。'], sub: '추천 메뉴가 뭐예요?' },
    { c: ['점원이 하나를 가리켰다.'], p: '꾸왁.', s: ['じゃあ、それを ください。'], sub: '그럼 그걸로 주세요' },
    { c: ['나왔다.'], s: ['お水も ください。'], sub: '물도 주세요' },
    { c: ['다 먹었다.'], p: '꾸왁.', s: ['もうひとつ ください。'], sub: '하나 더 주세요' }
  ],
  ja: [
    { c: ['何を頼めばいいかわからない。', '選ぶのもめんどくさい。'], p: 'クワッ。', s: ['추천 메뉴가 뭐예요?'], sub: 'おすすめは何ですか' },
    { c: ['店員さんがひとつ指さした。'], p: 'クワッ。', s: ['그럼 그걸로 주세요.'], sub: 'じゃあ、それをください' },
    { c: ['来た。'], s: ['물도 주세요.'], sub: 'お水もください' },
    { c: ['完食。'], p: 'クワッ。', s: ['하나 더 주세요.'], sub: 'もうひとつください' }
  ]
};

const Y = COUNTER_Y;
// 메뉴판: 글자 없이 그릇 그림 세 개
const menuCard = cx => `<g transform="translate(${cx} ${Y + 8})">
  <rect x="-52" y="-178" width="104" height="178" rx="10" fill="#fff"/>
  ${[['#F3D9A4', -146], ['#E9A27C', -92], ['#C9DAE8', -38]].map(([f, y]) => `<circle cx="-22" cy="${y}" r="17" fill="${f}"/><rect x="6" y="${y - 9}" width="32" height="7" rx="3.5" fill="#D5DAE0"/><rect x="6" y="${y + 4}" width="22" height="7" rx="3.5" fill="#E5E8EB"/>`).join('')}
</g>`;
// 가리키는 손: 왼쪽 가장자리에서 나와 오른쪽을 가리킨다. (x, y) = 손가락 끝
const pointHand = (x, y) => `<g transform="translate(${x} ${y}) scale(-1 1)">
  <rect x="78" y="-22" width="${PW}" height="50" rx="25" fill="${C.sleeve}"/>
  <rect x="34" y="-20" width="58" height="46" rx="20" fill="${C.skin}"/>
  <rect x="0" y="-13" width="56" height="20" rx="10" fill="${C.skin}"/>
</g>`;
const fullBowl = cx => `<g>
  <path d="M${cx - 22} ${Y - 92}q-10 -12 0 -24q10 -12 0 -24M${cx + 14} ${Y - 92}q-10 -12 0 -24q10 -12 0 -24" fill="none" stroke="#EAD3B4" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="${cx}" cy="${Y - 56}" rx="52" ry="20" fill="#F3D9A4"/>
  <circle cx="${cx - 18}" cy="${Y - 66}" r="10" fill="#E9A27C"/><circle cx="${cx + 16}" cy="${Y - 68}" r="9" fill="#7FB98F"/>
  <path d="M${cx - 64} ${Y - 50} L${cx + 64} ${Y - 50} Q${cx + 56} ${Y + 6} ${cx} ${Y + 8} Q${cx - 56} ${Y + 6} ${cx - 64} ${Y - 50}Z" fill="${C.bowl}"/>
  <path d="M${cx - 64} ${Y - 50} L${cx + 64} ${Y - 50} L${cx + 62} ${Y - 38} L${cx - 62} ${Y - 38}Z" fill="${C.bowlShade}"/>
</g>`;
const glass = cx => `<g transform="translate(${cx} ${Y + 10})">
  <path d="M-19 -62h38l-4 62h-30z" fill="#EAF5FC"/><path d="M-17 -40h34l-2.5 40h-29z" fill="#BFE0F7"/>
</g>`;
const px = cx => cx - 120 * P;

k.write(__dirname, 4, FOOTER, lang => {
  const t = T[lang];
  return [
    // 1: 추천을 묻는다
    panel(0, `${place(penguinFront({ pupil: [-3, 0], bag: { expr: 'polite' } }), px(300), 150, P)}${counter()}${armResting()}
      ${caption(t[0].c)}${pengBubble(t[0].p, 150, 200, [250, 314])}${sardBubble(t[0].s, t[0].sub, 196, 556, [420, 404])}`),
    // 2: 점원이 메뉴 하나를 가리킨다
    panel(1, `${place(penguinFront({ pupil: [-6, 3], bag: { expr: 'happy', rot: -10 } }), px(350), 150, P)}${counter()}${menuCard(176)}${pointHand(146, Y - 84)}
      ${caption(t[1].c)}${pengBubble(t[1].p, 130, 170, [286, 300])}${sardBubble(t[1].s, t[1].sub, 250, 548, [462, 408])}`),
    // 3: 음식이 나왔다. 물도
    panel(2, `${place(penguinFront({ pupil: [-6, 5], bag: { expr: 'polite', rot: -36 } }), px(330), 150, P)}${counter()}${fullBowl(140)}${glass(40)}
      ${caption(t[2].c)}${sardBubble(t[2].s, t[2].sub, 290, 548, [440, 400])}`),
    // 4: 빈 그릇
    panel(3, `${place(penguinFront({ eyes: 'squint', pupil: [0, 2], bag: { expr: 'happy', rot: -36 } }), px(320), 156, P, 'rotate(-5 120 140)')}${counter()}${emptyBowl(130)}
      ${caption(t[3].c)}${pengBubble(t[3].p, 140, 210, [252, 316])}${sardBubble(t[3].s, t[3].sub, 300, 548, [432, 400])}`)
  ];
});
