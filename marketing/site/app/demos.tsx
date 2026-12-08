'use client';

import { cn } from 'cn';
import { ArrowRight, Check, Mic, PhoneOff } from 'lucide-react';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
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

// 폰 세 대: [화면 번호, 위치(--tx, 좁은 화면은 ±150px), 크기·높이, 솟는 지연, 시차 깊이]
const PHONES = [
  [3, '[--tx:calc(-1*clamp(200px,23vw,300px))] max-[520px]:[--tx:-150px]', 'top-[22%] z-1 w-[clamp(200px,22vw,290px)] max-[860px]:opacity-90', '.45s', 18],
  [1, '[--tx:0px]', 'top-[9%] z-2 w-[clamp(230px,26vw,340px)]', '.3s', 10],
  [4, '[--tx:clamp(200px,23vw,300px)] max-[520px]:[--tx:150px]', 'top-[22%] z-1 w-[clamp(200px,22vw,290px)] max-[860px]:opacity-90', '.55s', 18],
] as const;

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
    <div className="relative mx-auto mt-[clamp(72px,9vw,120px)] max-w-[1240px] px-5" ref={ref}>
      {/* 펭귄: 무대 뒤에 있다가 고개를 내민다 (무대가 몸을 가린다) */}
      <div className="peek absolute top-0 right-[14%] w-[clamp(120px,15vw,200px)] animate-peek [transform:translateY(-58%)] *:block *:h-auto *:w-full" ref={peek}>
        <Penguin />
      </div>
      <div className="relative z-1 h-[clamp(420px,52vw,680px)] overflow-hidden rounded-[clamp(28px,3vw,40px)] bg-primary">
        {PHONES.map(([n, tx, size, delay, depth]) => (
          <div
            key={n}
            className={cn('absolute left-1/2 drop-shadow-[0_30px_50px_rgba(5,40,80,.35)] transition-[translate] duration-900 ease-expo', tx, size)}
            // 폰 위치(--tx) + 마우스 시차(--mx/--my × 깊이). 솟아오르는 건 안의 img가 따로 맡는다
            style={{ '--depth': depth, translate: 'calc(-50% + var(--tx) + var(--mx, 0) * var(--depth) * 1px) calc(var(--my, 0) * var(--depth) * 1px)' } as CSSProperties}>
            <img className="w-full animate-rise" style={{ animationDelay: delay }} src={`/img/${lang}-${n}.png`} alt="" width={1000} height={2066} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ───────────── 인연이 되기까지: 왼쪽 단계가 지나가면 오른쪽 폰 화면이 바뀐다 ─────────────
const SCREEN = [3, 1, 2, 4, 5]; // 단계별 앱 화면 번호 (store/shots.html)
const PHONE_SHADOW = 'drop-shadow-[0_30px_50px_rgba(25,31,40,.16)]';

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
    <section className="wrap pt-[clamp(120px,14vw,200px)]">
      <h2 className="reveal text-center text-[clamp(34px,5vw,60px)] leading-[1.18] font-bold tracking-[-0.04em]">{d.story}</h2>
      <div className="mt-[clamp(24px,4vw,48px)] grid grid-cols-[1fr_minmax(280px,360px)] gap-[clamp(40px,7vw,120px)] max-[860px]:grid-cols-1">
        <div className="pb-[14vh] max-[860px]:pb-0">
          {d.steps.map((title, i) => (
            <div
              key={i}
              ref={(el) => { steps.current[i] = el; }}
              data-i={i}
              data-on={active === i}
              // 모바일: 고정 폰 대신 단계마다 폰을 넣고, 흐리게 하지 않는다
              className="flex min-h-[88vh] flex-col justify-center opacity-30 transition-opacity duration-500 ease-expo data-[on=true]:opacity-100 max-[860px]:min-h-0 max-[860px]:py-14 max-[860px]:opacity-100">
              <span className="text-[15px] font-bold text-primary tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-[clamp(30px,3.4vw,46px)] leading-[1.24] font-bold tracking-[-0.04em]">{title}</h3>
              <div className="mt-9 max-w-[520px] max-[860px]:max-w-none">{demos[i]}</div>
              <img className={cn('mx-auto mt-10 hidden w-[min(280px,72%)] max-[860px]:block', PHONE_SHADOW)} src={`/img/${lang}-${SCREEN[i]}.png`} alt="" loading="lazy" width={1000} height={2066} />
            </div>
          ))}
        </div>
        <div className="sticky top-16 flex h-[calc(100vh-64px)] flex-col items-center justify-center gap-6 self-start max-[860px]:hidden" aria-hidden>
          <div className="relative aspect-[1000/2066] max-h-[76vh] w-full">
            {SCREEN.map((n, i) => (
              <img
                key={i}
                data-on={active === i}
                className={cn('absolute inset-0 size-full translate-y-6 scale-96 object-contain opacity-0 transition-[opacity,translate,scale] duration-700 ease-expo data-[on=true]:translate-y-0 data-[on=true]:scale-100 data-[on=true]:opacity-100', PHONE_SHADOW)}
                src={`/img/${lang}-${n}.png`}
                alt=""
                width={1000}
                height={2066}
              />
            ))}
          </div>
          <div className="flex gap-1.5">
            {SCREEN.map((_, i) => (
              <i key={i} data-on={active === i} className="h-1.5 w-1.5 rounded-full bg-grey-300 transition-all duration-400 ease-expo data-[on=true]:w-5 data-[on=true]:bg-primary" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type Copy = (typeof D)['ko'];

// 체험 상자: 앱 화면처럼 둥근 면. 파란 면(랜덤 통화)과 남색 면(오늘의 표현)은 안의 요소가 하나씩 떠오른다
const PANEL = 'rounded-[28px] p-8 max-[520px]:px-5 max-[520px]:py-7';

/** 01 관심사 고르기 */
function Interests({ d }: { d: Copy }) {
  const [picked, setPicked] = useState(() => new Set([0, 3]));
  const toggle = (i: number, on: boolean) =>
    setPicked((p) => { const n = new Set(p); if (on) n.add(i); else n.delete(i); return n; });
  return (
    <div className="flex flex-wrap gap-2">
      {d.interests.map((name, i) => (
        <Toggle key={i} variant="chip" size="chip" pressed={picked.has(i)} onPressedChange={(on) => toggle(i, on)}>
          {picked.has(i) && <Check className="animate-pop" />}
          {name}
        </Toggle>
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
  const name = <b className="text-[22px] font-bold">{m.name}</b>;
  const muted = 'text-[15px] text-white/72 tabular-nums';
  return (
    <div className={cn(PANEL, 'flex min-h-[340px] flex-col items-center justify-center gap-2 bg-primary text-center text-white *:animate-[fade-up_.5s_var(--ease-expo)_both]')}>
      {st === 'idle' && <Button variant="white" size="lg" onClick={() => setSt('search')}>{m.start}</Button>}
      {st === 'search' && (
        <>
          <img className="mb-1 w-24 animate-seek" src="/img/face-sideeye.svg" alt="" />
          <b className="text-[22px] font-bold">{m.waiting}</b>
          <span className={muted}>{mmss(t)}</span>
          <Button variant="glass" size="lg" className="mt-2" onClick={() => setSt('idle')}>{m.stop}</Button>
        </>
      )}
      {(st === 'found' || st === 'connect') && (
        <>
          <span className="mb-2 text-sm font-bold text-white/80">{m.matched}</span>
          <img className="mb-1 w-24" src="/img/face-hello.svg" alt="" />
          {name}
          <span className={muted}>{m.meta}</span>
          <div className="mt-1.5 mb-2.5 flex gap-1.5">
            {m.likes.map((l) => <Badge key={l} className="bg-white/16 px-[11px] py-[5px] text-[13px] font-semibold text-white">{l}</Badge>)}
          </div>
          {st === 'found' ? (
            <div className="mt-2 flex gap-2.5">
              <Button variant="glass" size="lg" className="min-w-[110px]" onClick={() => setSt('idle')}>{m.decline}</Button>
              <Button variant="white" size="lg" className="min-w-[110px]" onClick={() => setSt('connect')}>{m.accept}</Button>
            </div>
          ) : <span className={cn(muted, 'animate-pulse-soft!')}>{m.connecting}</span>}
        </>
      )}
      {st === 'call' && (
        <>
          <img className="mb-1 w-24" src="/img/face-hello.svg" alt="" />
          {name}
          <span className={muted}>{mmss(t)}</span>
          <div className="mt-2 flex gap-2.5">
            <span className="inline-flex size-[60px] items-center justify-center rounded-full bg-white/16"><Mic className="size-[22px]" /></span>
            <Button variant="destructive" size="icon" aria-label={m.hangUp} onClick={() => setSt('idle')}><PhoneOff /></Button>
          </div>
        </>
      )}
    </div>
  );
}

/** 03 오늘의 표현: 눌러서 넘기고, 이 단계에 있으면 저절로 넘어간다 (남색은 오늘의 표현에만) */
function Phrase({ d, on }: { d: Copy; on: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setI((v) => (v + 1) % d.phrases.length), 3500);
    return () => clearInterval(id);
  }, [on, d.phrases.length, i]);
  const [big, small] = d.phrases[i];
  return (
    <div className={cn(PANEL, 'flex min-h-[260px] flex-col bg-navy text-white')}>
      <span className="text-sm font-bold text-white/70">{d.phraseLabel}</span>
      <div key={i} className="mt-7 mb-8 flex animate-[fade-up_.6s_var(--ease-expo)_both] flex-col gap-2.5">
        <b className="text-[clamp(26px,2.8vw,34px)] leading-[1.3] font-bold tracking-[-0.03em]">{big}</b>
        <span className="text-[17px] text-white/72">{small}</span>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <div className="flex gap-1">
          {d.phrases.map((_, k) => <i key={k} data-on={k === i} className="h-1 w-4 rounded-sm bg-white/24 transition-colors data-[on=true]:bg-white" />)}
        </div>
        <Button variant="glass" size="sm" className="gap-1 pr-3.5" onClick={() => setI((v) => (v + 1) % d.phrases.length)}>
          {d.next}<ArrowRight className="size-4" />
        </Button>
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
  const bubble = 'max-w-[82%] animate-bubble rounded-[20px] px-4 py-3 text-base leading-[1.45]';
  return (
    <div className="flex min-h-[300px] flex-col justify-end gap-2 rounded-[28px] bg-grey-100 p-6">
      {d.chat.slice(0, n).map(([who, text], i) => (
        <div key={i} className={cn(bubble, who === 'me' ? 'self-end rounded-br-md bg-primary text-white' : 'self-start rounded-bl-md bg-white')}>{text}</div>
      ))}
      {typing && (
        <div className={cn(bubble, 'flex gap-1 self-start rounded-bl-md bg-white px-[18px] py-4')}>
          {[0, 0.15, 0.3].map((delay) => <i key={delay} className="size-[7px] animate-dot rounded-full bg-grey-300" style={{ animationDelay: `${delay}s` }} />)}
        </div>
      )}
    </div>
  );
}

/** 05 단어 카드: 눌러서 뒤집고, 외웠어요 표시 */
function Words({ d }: { d: Copy }) {
  const [flipped, setFlipped] = useState<number | null>(null);
  const [learned, setLearned] = useState(() => new Set([0]));
  const face = 'absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-[22px] p-3 backface-hidden';
  return (
    <div className="grid grid-cols-3 gap-3 max-[520px]:gap-2">
      {d.words.map(([word, reading, meaning], i) => (
        <div key={i} className="group perspective-[900px]">
          <button
            type="button"
            aria-label={d.flip}
            onClick={() => setFlipped((f) => (f === i ? null : i))}
            className={cn('relative block h-[170px] w-full cursor-pointer transition-transform duration-700 ease-expo transform-3d max-[520px]:h-[150px]', flipped === i ? 'rotate-y-180' : 'group-hover:-rotate-y-8')}>
            <span className={cn(face, 'bg-grey-100')}>
              <b className="text-[clamp(17px,1.7vw,21px)] leading-[1.3] font-bold">{word}</b>
              <small className="text-xs font-semibold text-grey-500">{d.flip}</small>
            </span>
            <span className={cn(face, 'rotate-y-180 bg-primary-soft text-primary-strong')}>
              <b className="text-[clamp(17px,1.7vw,21px)] leading-[1.3] font-bold">{meaning}</b>
              <small className="text-xs font-semibold text-grey-500">{reading}</small>
            </span>
          </button>
          <Toggle
            pressed={learned.has(i)}
            onPressedChange={(on) => setLearned((p) => { const s = new Set(p); if (on) s.add(i); else s.delete(i); return s; })}
            className="mt-2 h-9 w-full gap-1 rounded-full text-[13px] font-semibold text-grey-500 shadow-[inset_0_0_0_1px_var(--color-grey-200)] hover:bg-grey-50 hover:text-grey-500 data-[state=on]:bg-primary-soft data-[state=on]:text-primary data-[state=on]:shadow-none">
            <Check className="size-3.5" />{d.learned}
          </Toggle>
        </div>
      ))}
    </div>
  );
}
