'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import type { Lang } from './landing';

const KEY = 'hana-lang';

/**
 * 한국어(/)·일본어(/ja/) 전환. path = 같은 페이지의 경로 ('' = 홈, 'prereg/').
 * 처음 온 사람은 브라우저 언어가 일본어면 /ja/로 보낸다 (직접 고르면 그 뒤로는 안 보냄)
 */
export function LangSwitch({ lang, path = '' }: { lang: Lang; path?: string }) {
  useEffect(() => {
    try {
      if (lang === 'ko' && !localStorage.getItem(KEY) && navigator.language.startsWith('ja')) location.replace(`/ja/${path}`);
    } catch {}
  }, [lang, path]);

  const pick = (l: Lang) => () => {
    try { localStorage.setItem(KEY, l); } catch {}
  };

  const link = 'px-3 text-grey-500 hover:text-grey-500 aria-[current=page]:text-grey-900 max-[860px]:px-2';
  return (
    <div className="flex">
      <Button asChild variant="ghost" size="sm" className={link}>
        <a href={`/${path}`} onClick={pick('ko')} aria-current={lang === 'ko' ? 'page' : undefined}>한국어</a>
      </Button>
      <Button asChild variant="ghost" size="sm" className={link}>
        <a href={`/ja/${path}`} onClick={pick('ja')} aria-current={lang === 'ja' ? 'page' : undefined}>日本語</a>
      </Button>
    </div>
  );
}
