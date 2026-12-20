import { cn } from 'cn';
import { LockKeyhole, MapPin, ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { HeroStage, Story } from './demos';
import { Iwashi } from './iwashi';
import { LangSwitch } from './lang-switch';
import { Prereg } from './prereg';

// 스토어 주소: 출시하면 채운다. 비어 있으면 '곧 출시'로 보인다
const STORE = { ios: '', android: '' };
// 스토어 주소가 없는 동안은 사전예약을 받는다
const LAUNCHED = !!(STORE.ios || STORE.android);
// 하단 '문의'. 약관·방침(public/*.html)에 적힌 주소와 같다
const CONTACT = 'support@hanameets.com';

export type Lang = 'ko' | 'ja';

export const T = {
  ko: {
    title: 'Hana - 한일 언어교환 & 여행',
    description: '한국·일본을 좋아하는 사람끼리 랜덤 통화와 채팅으로 만나는 앱, Hana',
    download: '앱 다운로드', prereg: '사전예약',
    preregTitle: '사전예약 · Hana',
    preregHead: '사전예약하고\n정어리 20마리 더',
    // 링크 미리보기 설명 (화면에는 안 나온다)
    preregDesc: '출시 후 같은 이메일로 가입하면 가입 선물에 정어리 20마리를 더 드려요.',
    preregGo: '사전예약하기',
    rewardBase: '가입 선물 20마리', rewardPrereg: '사전예약 20마리',
    // 사전예약 유의사항 (서버 동작 그대로: src/promo — 같은 이메일로 가입할 때 한 번, 소셜은 이메일을 받았을 때만)
    notesTitle: '유의사항',
    notes: [
      '출시 후 사전예약한 이메일과 같은 이메일로 가입해야 정어리를 받을 수 있어요.',
      '정어리는 가입하면 바로 들어와요.',
      '사전예약 보상은 한 사람당 한 번만 받을 수 있어요.',
      '카카오·LINE·Google로 가입할 때는 이메일 제공에 동의해야 받을 수 있어요.',
    ],
    hero: '한 번의 통화가\n인연이 되다',
    safety: '안심하고\n이야기하도록',
    safe: ['위치 대신 대략적인\n거리만 보여요', '통화 중에도\n바로 신고·차단', '비공개 사진은 서로\n공개해야 보여요'],
    ichigoLabel: '평생 단 한 번의 만남처럼',
    likes: '좋아하는 게 같으면,\n언어는 상관없어',
    cta: '오늘, 첫 통화를\n걸어 보세요', soon: '곧 출시', terms: '이용약관', privacy: '개인정보처리방침', locationTerms: '위치기반서비스 이용약관', deletion: '계정 삭제 안내', contact: '문의',
  },
  ja: {
    title: 'Hana - 日韓ランゲージ交換 & 旅行',
    description: '韓国・日本が好きな人同士がランダム通話とチャットで出会えるアプリ、Hana',
    download: 'アプリをダウンロード', prereg: '事前登録',
    preregTitle: '事前登録 · Hana',
    preregHead: '事前登録で\nイワシ20匹\nプレゼント',
    preregDesc: 'リリース後に同じメールで登録すると、登録特典にイワシ20匹を追加でプレゼント。',
    preregGo: '事前登録する',
    rewardBase: '登録特典 20匹', rewardPrereg: '事前登録 20匹',
    notesTitle: 'ご注意',
    notes: [
      'リリース後、事前登録と同じメールアドレスで登録するとイワシを受け取れます。',
      'イワシは登録するとすぐに届きます。',
      '事前登録特典はお一人様1回までです。',
      'カカオ・LINE・Googleで登録する場合は、メールアドレスの提供に同意したときのみ対象です。',
    ],
    hero: 'ひとつの通話が\nご縁になる',
    safety: '安心して\n話せるように',
    safe: ['位置ではなく\nおおよその距離だけ', '通話中でも\nすぐに通報・ブロック', '非公開の写真は\nお互い公開したときだけ'],
    ichigoLabel: '一生に一度の出会いのように',
    likes: '好きが同じなら、\n言葉は関係ない',
    cta: '今日、はじめての\n通話をしてみよう', soon: '近日公開', terms: '利用規約', privacy: 'プライバシーポリシー', locationTerms: '位置情報サービス利用規約', deletion: 'アカウント削除のご案内', contact: 'お問い合わせ',
  },
};

// 관심사 한·일 짝 (이름은 앱 app/src/i18n과 같게). 두 언어 페이지에 똑같이 보인다
const WORDS = [['여행', '旅行'], ['온천', '温泉'], ['맛집', 'グルメ'], ['카페', 'カフェ'], ['애니', 'アニメ'], ['드라마', 'ドラマ'], ['노래방', 'カラオケ'], ['사진', '写真'], ['음악', '音楽'], ['캠핑', 'キャンプ']];

const APPLE = 'M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.9-1.1-2.9-4.2zM13.9 5.2c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z';
const PLAY = 'M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2l10-10.2-10-10.2zm11.1 11.3 2.8 2.8-11.6 6.6 8.8-9.4zm3.9-3.5 3 1.7c.9.5.9 1.3 0 1.8l-3.1 1.8-3-3 3.1-2.3zM5.9 1.5l11.6 6.6-2.8 2.8-8.8-9.4z';

// 섹션 큰 제목 (스크롤하면 떠오른다)
const SEC_TITLE = 'reveal text-center text-[clamp(34px,5vw,60px)] leading-[1.18] font-bold tracking-[-0.04em]';
const SECTION_GAP = 'pt-[clamp(120px,14vw,200px)]';

/** 줄마다 span. animate면 한 줄씩 떠오른다 (히어로) */
const lines = (s: string, animate = false) =>
  s.split('\n').map((l, i) => (
    <span key={i} className={cn('block', animate && 'animate-fade-up')} style={animate ? { animationDelay: `${i * 120 + 100}ms` } : undefined}>
      {l}
    </span>
  ));

/**
 * 스토어 버튼 둘. tone = 놓이는 바탕 (dark: 흰 바탕의 검정 버튼, white: 파란 면 위, grey: 흰 바탕의 회색 버튼).
 * compact = 좁은 칸에 나란히: 실제 스토어 배지처럼 '곧 출시'를 이름 위 작은 글씨로
 */
function Stores({ lang, tone, compact, className }: { lang: Lang; tone: 'dark' | 'white' | 'grey'; compact?: boolean; className?: string }) {
  const variant = tone === 'grey' ? 'secondary' : tone;
  return (
    <div className={cn(compact ? 'grid grid-cols-2 gap-2' : 'flex flex-wrap gap-2.5', className)}>
      {([['ios', APPLE, 'App Store'], ['android', PLAY, 'Google Play']] as const).map(([k, icon, name]) => (
        <Button key={k} asChild variant={variant} size="lg" className={cn('relative z-1 transition-[translate,background-color] duration-300 hover:-translate-y-0.5', compact ? 'gap-2 px-3' : 'gap-2.5 pr-[22px] pl-[18px]')}>
          <a href={STORE[k] || undefined} aria-disabled={!STORE[k] || undefined}>
            <svg viewBox="0 0 24 24" className="fill-current"><path d={icon} /></svg>
            {compact ? (
              <span className="flex flex-col items-start gap-0.5 leading-none">
                {!STORE[k] && <small className="text-[11px] font-medium opacity-65">{T[lang].soon}</small>}
                <span className="text-[15px] font-bold">{name}</span>
              </span>
            ) : name}
            {!compact && !STORE[k] && (
              <Badge className={cn('rounded-[10px] px-2 py-[3px] font-semibold', tone === 'dark' ? 'bg-white/16 text-white' : tone === 'white' ? 'bg-grey-100 text-grey-700' : 'bg-white text-grey-700')}>
                {T[lang].soon}
              </Badge>
            )}
          </a>
        </Button>
      ))}
    </div>
  );
}

export const home = (lang: Lang) => (lang === 'ko' ? '/' : '/ja/');

/** 상단바: 고정 + 반투명, 스크롤하면 아래 선. path = 언어 전환 때 같은 페이지로 가기 위한 경로 ('' = 홈, 'prereg/') */
export function Nav({ lang, path = '', children }: { lang: Lang; path?: string; children?: ReactNode }) {
  return (
    <nav className="nav-line sticky top-0 z-10 bg-white/72 backdrop-blur-xl backdrop-saturate-[1.8]">
      <div className="wrap flex h-16 items-center gap-2">
        <a className="mr-auto text-2xl font-bold tracking-[-0.04em] text-primary" href={home(lang)}>Hana</a>
        <LangSwitch lang={lang} path={path} />
        {children}
      </div>
    </nav>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <footer className="mt-[clamp(72px,8vw,120px)] border-t border-grey-200 pt-8 pb-14 text-sm text-grey-500">
      <div className="wrap flex flex-wrap items-center gap-6">
        <span className="mr-auto text-xl font-bold tracking-[-0.04em] text-grey-900">Hana</span>
        <a className="hover:text-grey-900" href={`${home(lang)}terms`}>{t.terms}</a>
        <a className="font-semibold text-grey-700 hover:text-grey-900" href={`${home(lang)}privacy`}>{t.privacy}</a>
        <a className="hover:text-grey-900" href={`${home(lang)}location-terms`}>{t.locationTerms}</a>
        <a className="hover:text-grey-900" href={`${home(lang)}account-deletion`}>{t.deletion}</a>
        <a className="hover:text-grey-900" href={`mailto:${CONTACT}`}>{t.contact}</a>
        <small className="text-[13px]">© 2026 Hana</small>
      </div>
    </footer>
  );
}

// 사전예약 색 면에서 펭귄 쪽으로 헤엄치는 정어리 떼: [위치, 크기, 지연]
const SCHOOL = [
  ['top-[62%] left-[8%]', 'w-[clamp(36px,4vw,48px)]', '0s'],
  ['top-[74%] left-[28%]', 'w-[clamp(28px,3vw,36px)]', '.8s'],
  ['top-[85%] left-[12%]', 'w-[clamp(24px,2.6vw,30px)]', '1.6s'],
] as const;

/**
 * 사전예약 페이지 (/prereg/, /ja/prereg/). SNS 글의 링크가 여기로 온다.
 * 왼쪽(모바일은 위) 파란 색 면에 큰 제목 + 손 흔드는 펭귄 + 펭귄 쪽으로 헤엄치는 정어리 (앱의 '순간 화면'처럼 면 전체가 색),
 * 오른쪽에 보상 한 줄 → 폼 → 스토어. 제목 아래 설명글은 두지 않는다 (디자인 규칙)
 */
export function PreregPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <>
      <Nav lang={lang} path="prereg/" />
      <main className="mx-auto max-w-260 px-5 pt-[clamp(12px,3vw,48px)]">
        <div className="grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-[1.05fr_1fr]">
          <div className="relative h-[clamp(320px,44vw,540px)] overflow-hidden rounded-[clamp(28px,3vw,40px)] bg-primary p-[clamp(28px,4vw,48px)] text-white">
            <h1 className="relative z-1 text-[clamp(34px,4.4vw,52px)] leading-[1.2] font-bold tracking-[-0.04em]">{lines(t.preregHead)}</h1>
            {SCHOOL.map(([pos, size, delay], i) => (
              <Iwashi key={i} id={`school-${i}`} className={cn('absolute animate-swim', pos, size)} style={{ animationDelay: delay }} />
            ))}
            <img src="/img/hello.svg" alt="" width={240} height={280} className="absolute -right-2 -bottom-[64px] w-[clamp(210px,24vw,290px)] origin-bottom animate-wave" />
          </div>
          <div>
            {/* 받는 정어리: 가입 선물 + 사전예약 */}
            <div className="flex items-center gap-3 rounded-2xl bg-primary-soft px-5 py-4 text-[15px] font-semibold text-grey-700">
              <Iwashi id="reward" className="size-9 shrink-0" />
              <span>
                {t.rewardBase} <span className="text-grey-500">+</span> <b className="font-bold text-primary">{t.rewardPrereg}</b>
              </span>
            </div>
            <Prereg lang={lang} privacy={`${home(lang)}privacy`} />
            <Separator className="my-8 bg-grey-200" />
            <Stores lang={lang} tone="dark" compact />
            <section className="mt-8">
              <h2 className="text-sm font-bold text-grey-700">{t.notesTitle}</h2>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-grey-500 marker:text-grey-300">
                {t.notes.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}

const SAFE_ICONS = [MapPin, ShieldCheck, LockKeyhole];

export function Landing({ lang }: { lang: Lang }) {
  const t = T[lang];
  const prereg = `${home(lang)}prereg/`;
  return (
    <>
      <Nav lang={lang}>
        <Button asChild variant="secondary" size="sm" className="max-[520px]:hidden">
          <a href={LAUNCHED ? '#download' : prereg}>{LAUNCHED ? t.download : t.prereg}</a>
        </Button>
      </Nav>

      {/* 히어로: 큰 제목 → 파란 무대 위로 폰 세 대가 솟고, 펭귄이 무대 뒤에서 고개를 내민다 */}
      <header className="pt-[clamp(56px,8vw,104px)] text-center">
        <h1 className="text-[clamp(44px,7.4vw,92px)] leading-[1.12] font-bold tracking-[-0.045em]">{lines(t.hero, true)}</h1>
        <Stores lang={lang} tone="dark" className="mt-9 animate-fade-up justify-center [animation-delay:.4s]" />
        <HeroStage lang={lang} />
      </header>

      {/* 인연이 되기까지: 단계마다 직접 눌러 보는 체험 + 따라 바뀌는 폰 화면 */}
      <Story lang={lang} />

      {/* 안심 기능: 앱에 있는 것만 */}
      <section className={cn('wrap', SECTION_GAP)}>
        <h2 className={SEC_TITLE}>{t.safety}</h2>
        <div className="mt-[clamp(48px,6vw,72px)] grid grid-cols-3 gap-[clamp(20px,3vw,40px)] max-[860px]:grid-cols-1">
          {t.safe.map((s, i) => {
            const SafeIcon = SAFE_ICONS[i];
            return (
              <div key={i} className="reveal">
                <Separator className="bg-grey-200" />
                <SafeIcon className="mt-8 size-8 text-primary" strokeWidth={2} />
                <h3 className="mt-6 text-[clamp(22px,2.2vw,28px)] leading-[1.35] font-bold tracking-[-0.035em]">{s}</h3>
              </div>
            );
          })}
        </div>
      </section>

      {/* 철학: 一期一会 */}
      <section className="mt-[clamp(120px,14vw,200px)] bg-ink px-5 py-[clamp(120px,14vw,180px)] text-center text-white">
        <p className="reveal text-[clamp(17px,1.8vw,22px)] font-semibold text-white/60">{t.ichigoLabel}</p>
        <h2 lang="ja" className="spread mt-5 font-serif text-[clamp(72px,14vw,184px)] leading-none font-semibold tracking-[.02em]">一期一会</h2>
      </section>

      {/* 관심사: 한·일 단어 짝이 천천히 흐른다 */}
      <section className={cn('overflow-hidden', SECTION_GAP)}>
        <h2 className={SEC_TITLE}>{t.likes}</h2>
        <div className="mt-[clamp(40px,5vw,64px)] flex [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" aria-hidden>
          <div className="flex flex-none animate-slide">
            {[...WORDS, ...WORDS].map(([ko, ja], i) => (
              <span key={i} className="inline-flex items-baseline gap-3.5 px-[clamp(24px,3vw,40px)] text-[clamp(36px,5vw,64px)] font-bold tracking-[-0.03em] whitespace-nowrap after:ml-[clamp(24px,3vw,40px)] after:text-grey-300 after:content-['·']">
                <b>{ko}</b>
                <i className="text-grey-300 not-italic">{ja}</i>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="download" className={cn('wrap scroll-mt-10', SECTION_GAP)}>
        <div className="reveal relative min-h-[440px] overflow-hidden rounded-[clamp(28px,3vw,40px)] bg-primary px-[clamp(28px,6vw,80px)] py-[clamp(56px,7vw,96px)] text-white max-[860px]:min-h-[520px]">
          <h2 className="text-[clamp(34px,4.6vw,56px)] leading-[1.2] font-bold tracking-[-0.04em]">{lines(t.cta)}</h2>
          {!LAUNCHED && (
            <Button asChild variant="white" size="lg" className="relative z-1 mt-7 px-7 text-[17px] font-bold">
              <a href={prereg}>{t.preregGo}</a>
            </Button>
          )}
          <Stores lang={lang} tone="white" className="mt-9" />
          <img className="absolute right-[clamp(-20px,4vw,80px)] -bottom-[70px] w-[clamp(200px,24vw,300px)] origin-bottom animate-wave max-[860px]:-right-[30px] max-[860px]:-bottom-[60px] max-[860px]:w-[200px]" src="/img/hello.svg" alt="" />
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}
