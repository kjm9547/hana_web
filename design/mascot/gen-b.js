// Hana 펭귄 B안: 더 동글·멍청·과장된 표정 (듀오링고 톤). 색은 A안과 같음.
const fs = require('fs');
const c = { body: '#2B3456', shade: '#1E2540', belly: '#FFF6E6', beak: '#FFC43D', mouth: '#F08A24', feet: '#FFB627', scarf: '#E2453C', scarfS: '#B8322B' };
const BODY = 'M120 30C180 30 224 94 224 172C224 234 180 266 120 266C60 266 16 234 16 172C16 94 60 30 120 30Z';
const EYE = { L: [86, 94, 31, 34], R: [155, 92, 35, 38] }; // 일부러 짝짝이
const BEAK = 'M96 122Q122 106 150 122Q144 138 123 139Q102 138 96 122Z';

function eye(id, [cx, cy, rx, ry], { lid = 0, p = [0, 0], pr = 0.56, look = 'open' }) {
  const s = (rx * 0.34).toFixed(1);
  if (look === 'happy') return `<path d="M${cx - rx * 0.75} ${cy + 8}Q${cx} ${cy - ry * 0.95} ${cx + rx * 0.75} ${cy + 8}" fill="none" stroke="${c.belly}" stroke-width="${s}" stroke-linecap="round"/>`;
  if (look === 'closed') return `<path d="M${cx - rx * 0.7} ${cy}Q${cx} ${cy + ry * 0.6} ${cx + rx * 0.7} ${cy}" fill="none" stroke="${c.belly}" stroke-width="${s}" stroke-linecap="round"/>`;
  if (look === 'x') { const d = rx * 0.45; return `<path d="M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}" stroke="${c.belly}" stroke-width="${s}" stroke-linecap="round"/>`; }
  const r = rx * pr;
  return `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/>
  <g clip-path="url(#${id})">
    <circle cx="${cx + p[0]}" cy="${cy + p[1]}" r="${r.toFixed(1)}" fill="#1A1F2E"/>
    <circle cx="${cx + p[0] + r * 0.38}" cy="${cy + p[1] - r * 0.38}" r="${(r * 0.32).toFixed(1)}" fill="#fff"/>
    <circle cx="${cx + p[0] - r * 0.35}" cy="${cy + p[1] + r * 0.4}" r="${(r * 0.13).toFixed(1)}" fill="#fff"/>
    ${lid ? `<rect x="${cx - rx - 2}" y="${cy - ry - 2}" width="${rx * 2 + 4}" height="${lid + 2}" fill="${c.body}"/>` : ''}
  </g>`;
}

// 부리: closed 다문 입 · blep 혀 빼꼼 · open 활짝(혀) · o 동그랗게 · grin 이 악문 듯
function beak(id, m) {
  const upper = `<path d="${BEAK}" fill="${c.beak}"/>`;
  if (m === 'open') return `<clipPath id="${id}m"><path d="M103 127Q123 186 143 127Z"/></clipPath>
  <path d="M95 124Q123 198 151 124Z" fill="${c.mouth}"/>
  <path d="M103 127Q123 186 143 127Z" fill="${c.shade}"/>
  <ellipse cx="123" cy="160" rx="15" ry="10" fill="${c.scarf}" clip-path="url(#${id}m)"/>${upper}`;
  if (m === 'o') return `<ellipse cx="123" cy="142" rx="13" ry="15" fill="${c.mouth}"/><ellipse cx="123" cy="143" rx="7" ry="9" fill="${c.shade}"/>
  <path d="M102 120Q123 108 144 120Q139 131 123 132Q107 131 102 120Z" fill="${c.beak}"/>`;
  const lower = `<path d="M106 133Q123 146 140 133Q136 140 123 141Q110 140 106 133Z" fill="${c.mouth}"/>`;
  if (m === 'blep') return `${lower}<path d="M124 136h12v8a6 6 0 0 1-12 0Z" fill="${c.scarf}"/>${upper}`;
  return lower + upper;
}

const flip = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="42" fill="${c.shade}" transform="rotate(${r} ${x} ${y})"/>`;
const FLIPS = {
  down: [flip(22, 182, 22), flip(218, 182, -22)],
  up: [flip(26, 106, 150), flip(214, 106, -150)],
  wave: [flip(22, 182, 22), flip(216, 104, -152)],
  out: [flip(14, 150, 60), flip(226, 150, -60)],
};
const z = (x, y, s) => `<path d="M${x} ${y}h${s}l-${s} ${s}h${s}" fill="none" stroke="${c.body}" stroke-width="${s * 0.28}" stroke-linecap="round" stroke-linejoin="round"/>`;
const EXTRA = {
  blush: `<ellipse cx="54" cy="134" rx="15" ry="8" fill="${c.scarf}" opacity=".35"/><ellipse cx="188" cy="132" rx="15" ry="8" fill="${c.scarf}" opacity=".35"/>`,
  zzz: z(180, 18, 22) + z(210, 0, 14),
  bubble: `<circle cx="158" cy="146" r="17" fill="#fff" opacity=".55"/><circle cx="164" cy="139" r="4.5" fill="#fff"/>`,
  sweat: `<path d="M206 58Q216 74 206 82Q196 74 206 58Z" fill="#0979C5" opacity=".5"/>`,
};

function penguin(id, f = {}) {
  const { L = {}, R = {}, mouth = 'closed', flips = 'down', extra = [], scale = 1 } = f;
  const sc = (e) => [e[0], e[1], e[2] * scale, e[3] * scale];
  const [fl, fr] = FLIPS[flips];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280" width="240" height="280">
  <defs><clipPath id="${id}b"><path d="${BODY}"/></clipPath></defs>
  <ellipse cx="80" cy="266" rx="35" ry="13" fill="${c.feet}"/>
  <ellipse cx="160" cy="266" rx="35" ry="13" fill="${c.feet}"/>
  ${fl}${fr}
  <path d="${BODY}" fill="${c.body}"/>
  <g clip-path="url(#${id}b)">
    <ellipse cx="246" cy="180" rx="60" ry="140" fill="${c.shade}"/>
    <ellipse cx="120" cy="212" rx="80" ry="66" fill="${c.belly}"/>
  </g>
  <path d="M110 36C96 16 110 2 132 8C118 12 116 24 122 36Z" fill="${c.body}"/>
  ${eye(id + 'L', sc(EYE.L), L)}
  ${eye(id + 'R', sc(EYE.R), R)}
  ${extra.includes('blush') ? EXTRA.blush : ''}
  <g transform="rotate(8 82 156)">
    <rect x="68" y="156" width="30" height="72" rx="9" fill="${c.scarf}"/>
    <rect x="68" y="206" width="30" height="5" fill="${c.belly}"/>
    <rect x="68" y="216" width="30" height="5" fill="${c.belly}"/>
  </g>
  <path d="M30 150Q120 188 210 150" fill="none" stroke="${c.scarfS}" stroke-width="30" stroke-linecap="round" transform="translate(0 4)"/>
  <path d="M30 150Q120 188 210 150" fill="none" stroke="${c.scarf}" stroke-width="30" stroke-linecap="round"/>
  ${beak(id, mouth)}
  ${extra.filter((e) => e !== 'blush').map((e) => EXTRA[e]).join('')}
</svg>`;
}

const POSES = {
  idle: ['멍 · 혀 빼꼼', { L: { p: [-7, 5] }, R: { p: [7, 2] }, mouth: 'blep' }],
  hello: ['인사', { L: { p: [3, -2] }, R: { p: [3, -2] }, mouth: 'open', flips: 'wave', extra: ['blush'] }],
  sleep: ['잠 · 콧방울', { L: { look: 'closed' }, R: { look: 'closed' }, extra: ['blush', 'zzz', 'bubble'] }],
  surprised: ['깜짝', { L: { pr: 0.3 }, R: { pr: 0.3 }, scale: 1.12, mouth: 'o', flips: 'out', extra: ['sweat'] }],
  dizzy: ['어질 · 오류', { L: { look: 'x' }, R: { look: 'x' }, mouth: 'blep', extra: ['sweat'] }],
};

const out = __dirname + '/svg-b';
fs.mkdirSync(out, { recursive: true });
for (const [p, [, f]] of Object.entries(POSES)) {
  const svg = penguin(`b${p}`, f);
  fs.writeFileSync(`${out}/${p}.svg`, svg);
  if (p !== 'sleep') fs.writeFileSync(`${out}/face-${p}.svg`, svg.replace('viewBox="0 0 240 280" width="240" height="280"', 'viewBox="6 0 228 228" width="228" height="228"'));
}
console.log(fs.readdirSync(out).join(' '));
