// 10화 "새해" — 새해 인사와 오픈. 새벽 장면. 4컷은 오픈판과 지연판 두 가지. 부품은 ../kit.js
const k = require('../kit.js');
const { P, C, COUNTER_Y, penguinFront, penguinSide, caption, pengBubble, sardBubble, panel, place, snowbank, mittenArm, glow, envelope, zzz } = k;

const FOOTER = { ko: '10화 · 새해', ja: '第10話 · 新年' };
const T = {
  ko: [
    { c: ['1월 1일.', '펭귄은 아직 잔다.'], s: ['起きてください。'], sub: '일어나세요' },
    { c: ['새해 첫 인사.'], p: '꾸왁.', s: ['明けまして', 'おめでとうございます。'], sub: '새해 복 많이 받으세요' },
    { c: ['한 마디 더.'], s: ['今年も よろしく', 'お願いします。'], sub: '올해도 잘 부탁드립니다' },
    { c: ['Hana 오픈. 첫 배달을 나간다.', '졸리지만 간다.'], p: '꾸왁.', s: ['行ってきます!'], sub: '다녀오겠습니다!' }
  ],
  ja: [
    { c: ['1月1日。', 'ペンギンはまだ寝ている。'], s: ['일어나세요.'], sub: '起きてください' },
    { c: ['新年最初のあいさつ。'], p: 'クワッ。', s: ['새해 복 많이 받으세요.'], sub: '明けましておめでとうございます' },
    { c: ['もうひとこと。'], s: ['올해도', '잘 부탁드립니다.'], sub: '今年もよろしくお願いします' },
    { c: ['Hanaオープン。初配達に出る。', '眠いけど行く。'], p: 'クワッ。', s: ['다녀오겠습니다!'], sub: '行ってきます!' }
  ]
};
// 지연판 4컷 (오픈이 늦어질 때)
const LATE = {
  ko: { c: ['펭귄이 아직 안 일어났다.', 'Hana 오픈은 조금 늦어진다.'], s: ['もう少し 待ってください。'], sub: '조금만 기다려 주세요' },
  ja: { c: ['ペンギンがまだ起きない。', 'Hanaのオープンは少し遅れる。'], s: ['조금만 기다려 주세요.'], sub: 'もう少し待ってください' }
};

const Y = COUNTER_Y, SKY = '#F9D3BC', BAND = '#E3B4B8';
// 떠오르는 해. rise = 지평선 위로 올라온 높이
const sun = (cx, rise) => `${glow([[cx, Y - rise + 30, 120, 0.5, '#FFE2A0']])}<circle cx="${cx}" cy="${Y - rise + 40}" r="70" fill="#FFD15C"/>`;
// 우체통: 글자 없는 빨간 상자
const mailbox = cx => `<g>
  <rect x="${cx - 7}" y="${Y - 70}" width="14" height="90" fill="#6B7684"/>
  <rect x="${cx - 46}" y="${Y - 162}" width="92" height="98" rx="18" fill="#E2453C"/>
  <rect x="${cx - 28}" y="${Y - 138}" width="56" height="9" rx="4.5" fill="#1E2540"/><rect x="${cx - 22}" y="${Y - 112}" width="44" height="30" rx="6" fill="#B8322B"/>
  <ellipse cx="${cx}" cy="${Y - 162}" rx="42" ry="10" fill="#fff"/>
</g>`;
// 눈밭에 쌓인 편지
const letters = cx => [[-30, -4, -12], [26, -8, 9], [-4, -22, -3]].map(([dx, dy, r]) => envelope(cx + dx, Y + dy, r, 0.62)).join('');
const px = cx => cx - 120 * P;

const page = late => lang => {
  const t = T[lang], t4 = late ? LATE[lang] : t[3];
  const p4 = late
    // 지연판: 머리에 눈이 쌓이도록 잔다
    ? `${sun(404, 150)}${mailbox(430)}${place(penguinFront({ eyes: 'closed', bag: { expr: 'polite', rot: -8 } }), px(200), 156, P, 'rotate(6 120 140)')}<ellipse cx="216" cy="196" rx="72" ry="20" fill="#fff"/>${snowbank(BAND)}
      ${caption(t4.c)}${zzz(326, 200)}${sardBubble(t4.s, t4.sub, 300, 552, [304, 410])}`
    // 오픈판: 편지를 물고 걸어 나간다
    : `${sun(404, 150)}${mailbox(444)}${place(penguinSide({ bag: { expr: 'happy' } }), px(190), 150, P)}${envelope(px(190) + 226 * P, 150 + 128 * P, 8, 0.6)}${snowbank(BAND)}${letters(430)}
      ${caption(t4.c)}${pengBubble(t4.p, 404, 190, [322, 262])}${sardBubble(t4.s, t4.sub, 250, 552, [308, 404])}`;
  return [
    // 1: 새해 아침, 펭귄은 아직 잔다
    panel(0, `${sun(396, 60)}${place(penguinFront({ eyes: 'closed', bag: { expr: 'polite', rot: -8 } }), px(200), 156, P, 'rotate(6 120 140)')}${snowbank(BAND)}
      ${caption(t[0].c)}${zzz(326, 210)}${sardBubble(t[0].s, t[0].sub, 320, 552, [304, 410])}`, SKY),
    // 2: 눈을 반쯤 뜨고 새해 인사
    panel(1, `${sun(120, 120)}${place(penguinFront({ pupil: [0, 0], bag: { expr: 'happy' } }), px(300), 150, P)}${snowbank(BAND)}
      ${caption(t[1].c)}${pengBubble(t[1].p, 110, 176, [244, 300])}${sardBubble(t[1].s, t[1].sub, 250, 552, [412, 404])}`, SKY),
    // 3: 지나가던 사람과 인사
    panel(2, `${sun(430, 140)}${place(penguinFront({ pupil: [-5, 0], bag: { expr: 'happy', flip: true, rot: 28 } }), px(320), 150, P)}${snowbank(BAND)}${mittenArm(64, 316, 14, { waving: true, col: '#5B8DD9' })}
      ${caption(t[2].c)}${sardBubble(t[2].s, t[2].sub, 262, 552, [410, 412])}`, SKY),
    panel(3, p4, SKY)
  ];
};
k.write(__dirname, 10, FOOTER, page(false));
k.write(__dirname, '10-late', FOOTER, page(true));
