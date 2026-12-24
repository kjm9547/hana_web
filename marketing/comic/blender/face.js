// 펭귄 얼굴·배 데칼(투명 배경 PNG용 HTML)을 만든다. 2D 펭귄(kit.js penguinFront)과 같은 좌표·모양.
// 사용: node face.js <name> <eyes> <dx> <dy>   eyes: bored|squint|closed|disdain|wide
const fs = require('fs');
const [name = 'bored', eyes = 'bored', dx = '0', dy = '0'] = process.argv.slice(2);
const lidB = { bored: 81, squint: 90, closed: 112, disdain: 93, wide: 40 }[eyes];
const rot = eyes === 'disdain' ? 9 : 0;
const [x, y] = [Number(dx), Number(dy)];
const BODY = 'M120 26C176 26 213 84 215 160C217 226 178 262 120 262C62 262 23 226 25 160C27 84 64 26 120 26Z';
const eye = (cx, cy, rx, ry, pr, s) => `<g clip-path="url(#lid${s})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/>
  <g clip-path="url(#e${s})"><circle cx="${cx + x}" cy="${cy + 8 + y}" r="${pr}" fill="#1A1F2E"/><circle cx="${cx + x + pr * 0.36}" cy="${cy + 8 + y - pr * 0.36}" r="${pr * 0.34}" fill="#fff"/></g></g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="2240" viewBox="0 0 240 280">
<defs><clipPath id="b"><path d="${BODY}"/></clipPath>
<clipPath id="eL"><ellipse cx="90" cy="78" rx="24" ry="27"/></clipPath><clipPath id="eR"><ellipse cx="151" cy="76" rx="27" ry="30"/></clipPath>
<clipPath id="lidL"><rect x="40" y="${lidB}" width="100" height="100" transform="rotate(${rot} 90 ${lidB})"/></clipPath>
<clipPath id="lidR"><rect x="100" y="${lidB}" width="100" height="100" transform="rotate(${-rot} 151 ${lidB})"/></clipPath></defs>
<g clip-path="url(#b)"><ellipse cx="120" cy="206" rx="68" ry="60" fill="#FFF6E6"/></g>
${eye(90, 78, 24, 27, 10.1, 'L')}${eye(151, 76, 27, 30, 11.3, 'R')}
${eyes === 'closed' ? '<path d="M70 84Q90 94 110 84M129 82Q151 93 173 82" fill="none" stroke="#12172A" stroke-width="5" stroke-linecap="round"/>' : ''}
</svg>`;
fs.writeFileSync(`${__dirname}/face-${name}.html`, `<!DOCTYPE html><html><body style="margin:0;background:transparent">${svg}</body></html>`);
