// 6화 "길 묻기" — 역 가는 길 묻기. 부품은 ../kit.js
const k = require('../kit.js');
const { PW, P, C, COUNTER_Y, penguinFront, sardine, caption, pengBubble, sardBubble, panel, place, snowbank, mittenArm, snowfall } = k;

const FOOTER = { ko: '6화 · 길 묻기', ja: '第6話 · 道をたずねる' };
const T = {
  ko: [
    { c: ['길을 잃었다.', '지도 보는 것도 귀찮다.'], p: '꾸왁.', s: ['すみません、', '駅は どこですか。'], sub: '저기요, 역이 어디예요?' },
    { c: ['손이 저쪽을 가리켰다.'], s: ['ここから 遠いですか。'], sub: '여기서 멀어요?' },
    { c: ['「5分ですよ」', '5분이라고 한다.'], s: ['歩いて 行けますか。'], sub: '걸어서 갈 수 있어요?' },
    { c: ['5분도 걷기 싫다.', '택시를 탔다.'], p: '꾸왁.', s: ['駅まで お願いします。'], sub: '역까지 가 주세요' }
  ],
  ja: [
    { c: ['道に迷った。', '地図を見るのもめんどくさい。'], p: 'クワッ。', s: ['저기요,', '역이 어디예요?'], sub: 'すみません、駅はどこですか' },
    { c: ['手があっちを指さした。'], s: ['여기서 멀어요?'], sub: 'ここから遠いですか' },
    { c: ['「5분이에요.」', '5分だそうだ。'], s: ['걸어서 갈 수 있어요?'], sub: '歩いて行けますか' },
    { c: ['5分も歩きたくない。', 'タクシーに乗った。'], p: 'クワッ。', s: ['역까지 가 주세요.'], sub: '駅までお願いします' }
  ]
};

const Y = COUNTER_Y, SKY = '#CFE4F5', BAND = '#A9C4DD';
const px = cx => cx - 120 * P;
// 글자 없는 갈림길 표지판
const signpost = cx => `<g>
  <rect x="${cx - 7}" y="196" width="14" height="${Y - 180}" rx="4" fill="#A9743A"/>
  <path d="M${cx - 8} 212h78l26 24l-26 24h-78z" fill="#C8873E"/>
  <path d="M${cx + 8} 284h-78l-26 24l26 24h78z" fill="#B97B34"/>
  <ellipse cx="${cx + 32}" cy="212" rx="40" ry="7" fill="#fff"/><ellipse cx="${cx - 32}" cy="284" rx="40" ry="7" fill="#fff"/>
  <ellipse cx="${cx}" cy="196" rx="12" ry="6" fill="#fff"/>
</g>`;
// 멀리 보이는 역: 시계탑이 있는 낮은 건물. 글자·표식 없음
const station = cx => `<g>
  <rect x="${cx - 30}" y="${Y - 176}" width="60" height="90" fill="#E9DCC8"/>
  <path d="M${cx - 40} ${Y - 176}h80l-10 -20h-60z" fill="#B5563F"/>
  <ellipse cx="${cx}" cy="${Y - 196}" rx="30" ry="6" fill="#fff"/>
  <circle cx="${cx}" cy="${Y - 142}" r="19" fill="#fff"/><path d="M${cx} ${Y - 142}v-11M${cx} ${Y - 142}h8" fill="none" stroke="#1E2540" stroke-width="3" stroke-linecap="round"/>
  <rect x="${cx - 106}" y="${Y - 100}" width="212" height="120" fill="#E9DCC8"/>
  <path d="M${cx - 118} ${Y - 100}h236l-12 -22h-212z" fill="#B5563F"/>
  <ellipse cx="${cx - 60}" cy="${Y - 122}" rx="46" ry="6" fill="#fff"/><ellipse cx="${cx + 66}" cy="${Y - 122}" rx="40" ry="6" fill="#fff"/>
  <rect x="${cx - 18}" y="${Y - 58}" width="36" height="76" rx="16" fill="#7A4E26"/>
  <rect x="${cx - 84}" y="${Y - 68}" width="40" height="34" rx="6" fill="#FFE9A8"/><rect x="${cx + 44}" y="${Y - 68}" width="40" height="34" rx="6" fill="#FFE9A8"/>
</g>`;
// 글자 없는 노란 택시. 뒷창에 펭귄, 앞창에 정어리
const TY = Y - 100; // 차체 윗선
const taxi = () => `<g>
  ${place(penguinFront({ eyes: 'squint', pupil: [4, 2] }), 104, TY - 112, 0.62)}
  <rect x="226" y="${TY - 136}" width="60" height="26" rx="9" fill="#FFF1CF"/>
  <rect x="96" y="${TY - 114}" width="304" height="18" rx="9" fill="#F6C445"/>
  ${[100, 250, 384].map(x => `<rect x="${x}" y="${TY - 104}" width="13" height="112" fill="#F6C445"/>`).join('')}
  <rect x="26" y="${TY}" width="460" height="112" rx="36" fill="#F6C445"/>
  <rect x="26" y="${TY + 46}" width="460" height="16" fill="#1E2540"/>
  <rect x="270" y="${TY + 22}" width="34" height="9" rx="4.5" fill="#D9A21F"/>
  <circle cx="464" cy="${TY + 30}" r="10" fill="#FFF6D8"/>
  <g transform="translate(288 ${TY - 34}) rotate(-6) scale(0.95)">${sardine('happy')}</g>
  ${[132, 388].map(x => `<circle cx="${x}" cy="${TY + 112}" r="42" fill="#2A2E3A"/><circle cx="${x}" cy="${TY + 112}" r="17" fill="#C9D1DB"/>`).join('')}
</g>`;

k.write(__dirname, 6, FOOTER, lang => {
  const t = T[lang];
  return [
    // 1: 갈림길에서 길을 잃었다
    panel(0, `${snowfall(i => i % 2 === 0)}${signpost(436)}${place(penguinFront({ pupil: [5, -2], bag: { expr: 'polite' } }), px(176), 150, P)}${snowbank(BAND)}
      ${caption(t[0].c)}${pengBubble(t[0].p, 96, 196, [136, 292])}${sardBubble(t[0].s, t[0].sub, 262, 552, [288, 404])}`, SKY),
    // 2: 지나가던 사람이 저쪽을 가리킨다
    panel(1, `${snowfall(i => i % 2 === 1)}${place(penguinFront({ pupil: [6, -3], bag: { expr: 'happy', rot: -10 } }), px(176), 150, P)}${snowbank(BAND)}${mittenArm(396, 236, -7, { point: true })}
      ${caption(t[1].c)}${sardBubble(t[1].s, t[1].sub, 190, 552, [288, 406])}`, SKY),
    // 3: 역은 바로 저기다
    panel(2, `${snowfall(i => i % 3 === 0)}${station(398)}${place(penguinFront({ pupil: [6, -1], bag: { expr: 'happy' } }), px(180), 150, P)}${snowbank(BAND)}
      ${caption(t[2].c)}${sardBubble(t[2].s, t[2].sub, 262, 552, [290, 404])}`, SKY),
    // 4: 택시를 탔다
    panel(3, `${snowfall(i => i % 2 === 0)}${taxi()}${snowbank(BAND, Y + 46)}
      ${caption(t[3].c)}${pengBubble(t[3].p, 100, 176, [150, 252])}${sardBubble(t[3].s, t[3].sub, 300, 566, [352, TY + 14])}`, SKY)
  ];
});
