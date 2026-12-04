'use client';

import { useEffect } from 'react';
import type { Lang } from './landing';

const KEY = 'hana-lang';

/** 한국어(/)·일본어(/ja/) 전환. 처음 온 사람은 브라우저 언어가 일본어면 /ja/로 보낸다 (직접 고르면 그 뒤로는 안 보냄) */
export function LangSwitch({ lang }: { lang: Lang }) {
  useEffect(() => {
    try {
      if (lang === 'ko' && !localStorage.getItem(KEY) && navigator.language.startsWith('ja')) location.replace('/ja/');
    } catch {}
  }, [lang]);

  const pick = (l: Lang) => () => {
    try { localStorage.setItem(KEY, l); } catch {}
  };

  return (
    <>
      <a href="/" onClick={pick('ko')} aria-current={lang === 'ko' ? 'page' : undefined}>한국어</a>
      <a href="/ja/" onClick={pick('ja')} aria-current={lang === 'ja' ? 'page' : undefined}>日本語</a>
    </>
  );
}
