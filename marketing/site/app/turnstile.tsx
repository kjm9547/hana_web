'use client';

import { type RefObject, useEffect, useRef } from 'react';
import type { Lang } from './landing';

// 사이트 키. 빌드할 때 NEXT_PUBLIC_TURNSTILE_SITE_KEY= 로 넣는다. 없으면 위젯을 그리지 않는다 (로컬 개발)
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      language: string;
      size: 'flexible';
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** 스크립트를 한 번만 넣고, turnstile 전역이 생길 때까지 기다린다 */
let loading: Promise<TurnstileApi> | null = null;
function loadTurnstile() {
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing')));
    script.onerror = () => reject(new Error('turnstile script failed'));
    document.head.append(script);
  });
  return loading;
}

export type TurnstileHandle = { reset: () => void };

/**
 * Cloudflare Turnstile 위젯. 사람인지 확인되면 onToken(토큰), 만료·오류면 onToken(null).
 * 토큰은 한 번만 쓸 수 있으니 서버가 거부하면 handle.reset()으로 새로 받는다
 */
export function Turnstile({ lang, onToken, handle }: { lang: Lang; onToken: (token: string | null) => void; handle: RefObject<TurnstileHandle | null> }) {
  const box = useRef<HTMLDivElement>(null);
  const latest = useRef(onToken);
  latest.current = onToken;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let widgetId: string | null = null;
    let cancelled = false;
    loadTurnstile()
      .then((api) => {
        if (cancelled) return;
        widgetId = api.render(el, {
          sitekey: TURNSTILE_SITE_KEY,
          language: lang,
          size: 'flexible',
          callback: (token) => latest.current(token),
          'expired-callback': () => latest.current(null),
          'error-callback': () => latest.current(null),
        });
        handle.current = {
          reset: () => {
            if (widgetId) api.reset(widgetId);
            latest.current(null);
          },
        };
      })
      .catch(() => latest.current(null));
    return () => {
      cancelled = true;
      handle.current = null;
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, [lang, handle]);

  return <div ref={box} className="min-h-[65px]" />;
}
