// 정어리(앱 포인트) 그림. 앱 app/src/ui/iwashi.tsx를 웹 SVG로 옮긴 것 — 색·모양은 원본과 같다 (오른쪽을 본다)
const TAIL = 'M13 24 3 14.5Q1.5 14 2.3 15.8L6 24 2.3 32.2Q1.5 34 3 33.5Z';
const FIN = 'M22 13.6 26 8.8Q27 8 27.4 9.1L29.8 12.9Z';
const BODY = 'M10 24C14 15.5 22.5 12.5 31 12.5C39 12.5 44 18 46.5 24C44 30 39 35.5 31 35.5C22.5 35.5 14 32.5 10 24Z';
const BELLY = 'M8 25.5C18 28.8 32 28.8 48 24.5V42H8Z';
const SPOTS = [[18.5, 29.6], [23.2, 30.4], [28, 30.6]];
const BACK = '#0979C5';
const DARK = '#075E99';
const LIGHT = '#DCEEFB';

/** 꾸밈 그림이라 읽어 주지 않는다. id는 한 페이지에 여러 마리를 그릴 때 겹치지 않게 */
export function Iwashi({ id, className, style }: { id: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <defs><clipPath id={`iw-${id}`}><path d={BODY} /></clipPath></defs>
      <g fill="#fff" stroke="#fff" strokeWidth={3.4} strokeLinejoin="round"><path d={TAIL} /><path d={FIN} /><path d={BODY} /></g>
      <path d={TAIL} fill={DARK} />
      <path d={FIN} fill={DARK} />
      <path d={BODY} fill={BACK} />
      <g clipPath={`url(#iw-${id})`}><path d={BELLY} fill={LIGHT} /></g>
      <path d="M16 19.4Q25.5 15.6 34 16.2" fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.7} strokeLinecap="round" />
      {SPOTS.map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r={1.15} fill={DARK} />)}
      <circle cx={39.4} cy={21.6} r={4.2} fill="#fff" />
      <circle cx={40.2} cy={22} r={2.4} fill="#191F28" />
      <circle cx={40.9} cy={21.2} r={0.84} fill="#fff" />
    </svg>
  );
}
