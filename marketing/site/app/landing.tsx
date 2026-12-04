import type { CSSProperties } from 'react';
import { HeroStage, Icon, Story } from './demos';
import { LangSwitch } from './lang-switch';

// 스토어 주소: 출시하면 채운다. 비어 있으면 '곧 출시'로 보인다
const STORE = { ios: '', android: '' };

export type Lang = 'ko' | 'ja';

export const T = {
  ko: {
    title: 'Hana - 한일 언어교환 & 여행',
    description: '한국·일본을 좋아하는 사람끼리 랜덤 통화와 채팅으로 만나는 앱, Hana',
    download: '앱 다운로드',
    hero: '한 번의 통화가\n인연이 되다',
    safety: '안심하고\n이야기하도록',
    safe: ['위치 대신 대략적인\n거리만 보여요', '통화 중에도\n바로 신고·차단', '비공개 사진은 서로\n공개해야 보여요'],
    ichigoLabel: '평생 단 한 번의 만남처럼',
    likes: '좋아하는 게 같으면,\n언어는 상관없어',
    cta: '오늘, 첫 통화를\n걸어 보세요', soon: '곧 출시', terms: '이용약관', privacy: '개인정보처리방침', contact: '문의',
  },
  ja: {
    title: 'Hana - 日韓ランゲージ交換 & 旅行',
    description: '韓国・日本が好きな人同士がランダム通話とチャットで出会えるアプリ、Hana',
    download: 'アプリをダウンロード',
    hero: 'ひとつの通話が\nご縁になる',
    safety: '安心して\n話せるように',
    safe: ['位置ではなく\nおおよその距離だけ', '通話中でも\nすぐに通報・ブロック', '非公開の写真は\nお互い公開したときだけ'],
    ichigoLabel: '一生に一度の出会いのように',
    likes: '好きが同じなら、\n言葉は関係ない',
    cta: '今日、はじめての\n通話をしてみよう', soon: '近日公開', terms: '利用規約', privacy: 'プライバシーポリシー', contact: 'お問い合わせ',
  },
};

// 관심사 한·일 짝 (이름은 앱 app/src/i18n과 같게). 두 언어 페이지에 똑같이 보인다
const WORDS = [['여행', '旅行'], ['온천', '温泉'], ['맛집', 'グルメ'], ['카페', 'カフェ'], ['애니', 'アニメ'], ['드라마', 'ドラマ'], ['노래방', 'カラオケ'], ['사진', '写真'], ['음악', '音楽'], ['캠핑', 'キャンプ']];

const APPLE = 'M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.9-1.1-2.9-4.2zM13.9 5.2c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z';
const PLAY = 'M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2l10-10.2-10-10.2zm11.1 11.3 2.8 2.8-11.6 6.6 8.8-9.4zm3.9-3.5 3 1.7c.9.5.9 1.3 0 1.8l-3.1 1.8-3-3 3.1-2.3zM5.9 1.5l11.6 6.6-2.8 2.8-8.8-9.4z';

/** CSS 변수(--i 순서)를 style로 넘긴다 */
const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Stores({ lang, tone }: { lang: Lang; tone: 'dark' | 'light' }) {
  return (
    <div className={`stores ${tone}`}>
      {([['ios', APPLE, 'App Store'], ['android', PLAY, 'Google Play']] as const).map(([k, icon, name]) => (
        <a key={k} className="store" href={STORE[k] || undefined} aria-disabled={!STORE[k] || undefined}>
          <svg viewBox="0 0 24 24"><path d={icon} /></svg>
          <span>{name}</span>
          {!STORE[k] && <em>{T[lang].soon}</em>}
        </a>
      ))}
    </div>
  );
}

// 안심 기능 아이콘 (lucide: map-pin, shield-check, lock-keyhole)
const SAFE = [
  '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
];

export function Landing({ lang }: { lang: Lang }) {
  const t = T[lang];
  const lines = (s: string) => s.split('\n').map((l, i) => <span key={i} style={v({ '--i': i })}>{l}</span>);
  return (
    <>
      <nav className="nav">
        <div className="wrap">
          <a className="logo" href={lang === 'ko' ? '/' : '/ja/'}>Hana</a>
          <div className="lang"><LangSwitch lang={lang} /></div>
          <a className="pill" href="#download">{t.download}</a>
        </div>
      </nav>

      {/* 히어로: 큰 제목 → 파란 무대 위로 폰 세 대가 솟고, 펭귄이 무대 뒤에서 고개를 내민다 */}
      <header className="hero">
        <h1>{lines(t.hero)}</h1>
        <Stores lang={lang} tone="dark" />
        <HeroStage lang={lang} />
      </header>

      {/* 인연이 되기까지: 단계마다 직접 눌러 보는 체험 + 따라 바뀌는 폰 화면 */}
      <Story lang={lang} />

      {/* 안심 기능: 앱에 있는 것만 */}
      <section className="safety wrap">
        <h2 className="sec-title reveal">{t.safety}</h2>
        <div className="safe-grid">
          {t.safe.map((s, i) => (
            <div key={i} className="safe reveal"><Icon d={SAFE[i]} size={32} /><h3>{s}</h3></div>
          ))}
        </div>
      </section>

      {/* 철학: 一期一会 */}
      <section className="ichigo">
        <p className="reveal">{t.ichigoLabel}</p>
        <h2 lang="ja">一期一会</h2>
      </section>

      {/* 관심사: 한·일 단어 짝이 천천히 흐른다 */}
      <section className="words">
        <h2 className="sec-title reveal">{t.likes}</h2>
        <div className="marquee" aria-hidden>
          <div>
            {[...WORDS, ...WORDS].map(([ko, ja], i) => (
              <span key={i} className="w"><b>{ko}</b><i>{ja}</i></span>
            ))}
          </div>
        </div>
      </section>

      <section id="download" className="wrap">
        <div className="cta reveal">
          <h2>{lines(t.cta)}</h2>
          <Stores lang={lang} tone="light" />
          <img className="wave" src="/img/hello.svg" alt="" />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span className="logo">Hana</span>
          {/* 스토어 등록에 개인정보처리방침 URL이 필요하다. 문서가 생기면 주소를 바꾼다 */}
          <a href="#">{t.terms}</a>
          <a href="#">{t.privacy}</a>
          <a href="mailto:hello@example.com">{t.contact}</a>
          <small>© 2026 Hana</small>
        </div>
      </footer>
    </>
  );
}
