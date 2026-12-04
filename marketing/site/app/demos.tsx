'use client';

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import type { Lang } from './landing';
import { Penguin } from './penguin';

// 체험 문구. 앱 화면 문구(app/src/i18n)와 같은 말은 그대로 가져왔다
const D = {
  ko: {
    story: '인연이 되기까지',
    steps: ['좋아하는 게 같은\n사람을 찾아요', '버튼 하나로\n랜덤 통화', '통화하며\n오늘의 표현 한 마디', '마음이 맞으면\n대화를 이어가요', '다음 대화는\n단어장으로 준비해요'],
    interests: ['여행', '온천', '맛집', '카페', '애니', '드라마', '노래방', '사진', '캠핑', 'K-POP'],
    match: { start: '랜덤 통화 시작', waiting: '상대를 찾고 있어요', stop: '그만 찾기', matched: '인연을 찾았어요', accept: '수락', decline: '거절', connecting: '연결하는 중…', hangUp: '끊기', name: '유키', meta: '일본어 · 26세', likes: ['여행', '카페', '온천'] },
    phraseLabel: '오늘의 표현', next: '다음 표현',
    // [크게 보일 말(상대 언어), 내 언어 뜻]
    phrases: [['お会いできて嬉しいです', '만나서 반가워요'], ['どこから来ましたか？', '어디에서 왔어요?'], ['おすすめを教えてください', '추천해 주세요'], ['また話しましょう', '또 이야기해요'], ['楽しかったです', '즐거웠어요']],
    chat: [['them', '안녕하세요! 오사카에 살아요 😊'], ['me', 'こんにちは！ 다음 달에 오사카 가요'], ['them', 'ほんとに？ 맛집 알려 줄게요 🍜'], ['me', '좋아요! 이따 전화해요 📞']],
    learned: '외웠어요', flip: '눌러서 뒤집기',
    words: [['はじめまして', '하지메마시테', '처음 뵙겠습니다'], ['おすすめ', '오스스메', '추천'], ['楽しかった', '타노시캇타', '즐거웠어']],
  },
  ja: {
    story: 'ご縁になるまで',
    steps: ['好きが同じ人を\n見つけよう', 'ボタンひとつで\nランダム通話', '通話しながら\n今日のフレーズ', '気が合えば\nトークを続けよう', '次の会話は\n単語帳で準備'],
    interests: ['旅行', '温泉', 'グルメ', 'カフェ', 'アニメ', 'ドラマ', 'カラオケ', '写真', 'キャンプ', 'K-POP'],
    match: { start: 'ランダム通話をはじめる', waiting: '相手を探しています', stop: '探すのをやめる', matched: 'ご縁が見つかりました', accept: '承諾', decline: '断る', connecting: '接続しています…', hangUp: '終了', name: 'ジウ', meta: '韓国語 · 25歳', likes: ['旅行', 'カフェ', '温泉'] },
    phraseLabel: '今日のフレーズ', next: '次のフレーズ',
    phrases: [['만나서 반가워요', 'お会いできて嬉しいです'], ['어디에서 왔어요?', 'どこから来ましたか？'], ['추천해 주세요', 'おすすめを教えてください'], ['또 이야기해요', 'また話しましょう'], ['즐거웠어요', '楽しかったです']],
    chat: [['them', 'こんにちは！ソウルに住んでます 😊'], ['me', '안녕하세요！ 来月ソウルに行きます'], ['them', '진짜요？ おすすめのカフェ教えますね ☕'], ['me', 'ありがとう！ 後で電話しましょう 📞']],
    learned: '覚えた', flip: 'タップで裏返す',
    words: [['처음 뵙겠습니다', 'チョウム ペッケッスムニダ', 'はじめまして'], ['추천', 'チュチョン', 'おすすめ'], ['즐거웠어', 'チュルゴウォッソ', '楽しかった']],
  },
};

const ICON = {
  mic: '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
  phoneOff: '<path d="M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272"/><path d="M22 2 2 22"/><path d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
};
export const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg className="ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
);

const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/** 1초마다 오르는 시계. on이 꺼지면 0으로 */
function useSeconds(on: boolean) {
  const [s, setS] = useState(0);
  useEffect(() => {
    setS(0);
    if (!on) return;
    const id = setInterval(() => setS((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, [on]);
  return s;
}

// ───────────── 히어로: 마우스를 따라 폰이 깊이감 있게 움직이고, 펭귄이 커서를 쳐다본다 ─────────────
export function HeroStage({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const peek = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      el.style.setProperty('--mx', String((e.clientX / innerWidth - 0.5) * 2));
      el.style.setProperty('--my', String((e.clientY / innerHeight - 0.5) * 2));
      const r = peek.current?.getBoundingClientRect();
      if (!r) return;
      // 눈동자는 펭귄 중심에서 커서 방향으로 최대 6px(SVG 좌표)
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.3);
      const k = 6 / Math.max(60, Math.hypot(dx, dy));
      peek.current!.style.setProperty('--ex', `${Math.max(-6, Math.min(6, dx * k * 1.2))}px`);
      peek.current!.style.setProperty('--ey', `${Math.max(-4, Math.min(5, dy * k))}px`);
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => removeEventListener('pointermove', onMove);
  }, []);
  return (
    <div className="stage-wrap" ref={ref}>
      <div className="peek" ref={peek}><Penguin /></div>
      <div className="stage">
        {([[3, 'ph-l', 18], [1, 'ph-c', 10], [4, 'ph-r', 18]] as const).map(([n, cls, depth]) => (
          <div key={n} className={`ph ${cls}`} style={{ '--depth': depth } as CSSProperties}>
            <img src={`/img/${lang}-${n}.png`} alt="" width={1000} height={2066} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ───────────── 인연이 되기까지: 왼쪽 단계가 지나가면 오른쪽 폰 화면이 바뀐다 ─────────────
const SCREEN = [3, 1, 2, 4, 5]; // 단계별 앱 화면 번호 (store/shots.html)

export function Story({ lang }: { lang: Lang }) {
  const d = D[lang];
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    // 화면 가운데 띠에 들어온 단계를 지금 단계로
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const demos: ReactNode[] = [
    <Interests key={0} d={d} />,
    <Match key={1} d={d} />,
    <Phrase key={2} d={d} on={active === 2} />,
    <Chat key={3} d={d} on={active === 3} />,
    <Words key={4} d={d} />,
  ];

  return (
    <section className="story wrap">
      <h2 className="sec-title reveal">{d.story}</h2>
      <div className="story-grid">
        <div className="steps">
          {d.steps.map((title, i) => (
            <div key={i} ref={(el) => { steps.current[i] = el; }} data-i={i} className={`step${active === i ? ' on' : ''}`}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <div className="demo">{demos[i]}</div>
              <img className="ph-inline" src={`/img/${lang}-${SCREEN[i]}.png`} alt="" loading="lazy" width={1000} height={2066} />
            </div>
          ))}
        </div>
        <div className="sticky" aria-hidden>
          <div className="screens">
            {SCREEN.map((n, i) => (
              <img key={i} className={active === i ? 'on' : ''} src={`/img/${lang}-${n}.png`} alt="" width={1000} height={2066} />
            ))}
          </div>
          <div className="dots">{SCREEN.map((_, i) => <i key={i} className={active === i ? 'on' : ''} />)}</div>
        </div>
      </div>
    </section>
  );
}

type Copy = (typeof D)['ko'];

/** 01 관심사 고르기 */
function Interests({ d }: { d: Copy }) {
  const [picked, setPicked] = useState(() => new Set([0, 3]));
  const toggle = (i: number) => setPicked((p) => { const n = new Set(p); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="chips">
      {d.interests.map((name, i) => (
        <button key={i} type="button" aria-pressed={picked.has(i)} className="chip" onClick={() => toggle(i)}>
          {picked.has(i) && <Icon d={ICON.check} size={16} />}{name}
        </button>
      ))}
    </div>
  );
}

/** 02 랜덤 통화: 시작 → 찾는 중 → 매칭 → 수락 → 통화 중 (앱 MATCH 화면 흐름 그대로) */
function Match({ d }: { d: Copy }) {
  const m = d.match;
  const [st, setSt] = useState<'idle' | 'search' | 'found' | 'connect' | 'call'>('idle');
  const t = useSeconds(st === 'search' || st === 'call');
  useEffect(() => {
    if (st === 'search') { const id = setTimeout(() => setSt('found'), 3200); return () => clearTimeout(id); }
    if (st === 'connect') { const id = setTimeout(() => setSt('call'), 1400); return () => clearTimeout(id); }
  }, [st]);
  return (
    <div className={`match ${st}`}>
      {st === 'idle' && <button type="button" className="btn primary" onClick={() => setSt('search')}>{m.start}</button>}
      {st === 'search' && (
        <>
          <img className="face seek" src="/img/face-sideeye.svg" alt="" />
          <b>{m.waiting}</b><span className="muted">{mmss(t)}</span>
          <button type="button" className="btn ghost" onClick={() => setSt('idle')}>{m.stop}</button>
        </>
      )}
      {(st === 'found' || st === 'connect') && (
        <>
          <span className="tag">{m.matched}</span>
          <img className="face" src="/img/face-hello.svg" alt="" />
          <b className="name">{m.name}</b><span className="muted">{m.meta}</span>
          <div className="mini-chips">{m.likes.map((l) => <span key={l}>{l}</span>)}</div>
          {st === 'found' ? (
            <div className="row">
              <button type="button" className="btn ghost" onClick={() => setSt('idle')}>{m.decline}</button>
              <button type="button" className="btn primary" onClick={() => setSt('connect')}>{m.accept}</button>
            </div>
          ) : <span className="muted pulse">{m.connecting}</span>}
        </>
      )}
      {st === 'call' && (
        <>
          <img className="face" src="/img/face-hello.svg" alt="" />
          <b className="name">{m.name}</b><span className="timer">{mmss(t)}</span>
          <div className="row">
            <span className="round mute"><Icon d={ICON.mic} size={22} /></span>
            <button type="button" className="round end" aria-label={m.hangUp} onClick={() => setSt('idle')}><Icon d={ICON.phoneOff} size={22} /></button>
          </div>
        </>
      )}
    </div>
  );
}

/** 03 오늘의 표현: 눌러서 넘기고, 이 단계에 있으면 저절로 넘어간다 */
function Phrase({ d, on }: { d: Copy; on: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setI((v) => (v + 1) % d.phrases.length), 3500);
    return () => clearInterval(id);
  }, [on, d.phrases.length, i]);
  const [big, small] = d.phrases[i];
  return (
    <div className="phrase">
      <span className="label">{d.phraseLabel}</span>
      <div key={i} className="swap"><b>{big}</b><span>{small}</span></div>
      <div className="foot">
        <div className="bars">{d.phrases.map((_, k) => <i key={k} className={k === i ? 'on' : ''} />)}</div>
        <button type="button" className="next" onClick={() => setI((v) => (v + 1) % d.phrases.length)}>{d.next}<Icon d={ICON.arrow} size={16} /></button>
      </div>
    </div>
  );
}

/** 04 채팅: 이 단계에 오면 상대가 입력 중… → 메시지가 하나씩 도착 */
function Chat({ d, on }: { d: Copy; on: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on || n >= d.chat.length) return;
    const id = setTimeout(() => setN((v) => v + 1), n === 0 ? 400 : 1300);
    return () => clearTimeout(id);
  }, [on, n, d.chat.length]);
  const typing = on && n < d.chat.length && d.chat[n][0] === 'them';
  return (
    <div className="chat">
      {d.chat.slice(0, n).map(([who, text], i) => <div key={i} className={`bubble ${who}`}>{text}</div>)}
      {typing && <div className="bubble them typing"><i /><i /><i /></div>}
    </div>
  );
}

/** 05 단어 카드: 눌러서 뒤집고, 외웠어요 표시 */
function Words({ d }: { d: Copy }) {
  const [flipped, setFlipped] = useState<number | null>(null);
  const [learned, setLearned] = useState(() => new Set([0]));
  return (
    <div className="cards">
      {d.words.map(([word, reading, meaning], i) => (
        <div key={i} className={`flip${flipped === i ? ' on' : ''}`}>
          <button type="button" className="inner" aria-label={d.flip} onClick={() => setFlipped((f) => (f === i ? null : i))}>
            <span className="front"><b>{word}</b><small>{d.flip}</small></span>
            <span className="back"><b>{meaning}</b><small>{reading}</small></span>
          </button>
          <button type="button" aria-pressed={learned.has(i)} className="learn"
            onClick={() => setLearned((p) => { const s = new Set(p); if (s.has(i)) s.delete(i); else s.add(i); return s; })}>
            <Icon d={ICON.check} size={14} />{d.learned}
          </button>
        </div>
      ))}
    </div>
  );
}
