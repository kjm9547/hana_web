'use client';

import { CircleCheck, CircleX } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Footer, home, type Lang, Nav } from './landing';

const API = process.env.NEXT_PUBLIC_API_URL ?? '';

const T = {
  ko: {
    title: '출시 소식 받기',
    checking: '확인하고 있어요…',
    done: '출시 소식 받기 동의가 완료됐어요. 출시되면 이 이메일로 알려 드릴게요.',
    invalid: '링크가 만료됐거나 잘못됐어요. 사전예약 페이지에서 다시 신청해 주세요.',
    fail: '잠시 후 다시 시도해 주세요.',
    prereg: '사전예약 페이지로',
    homeBtn: '홈으로',
  },
  ja: {
    title: 'リリースのお知らせ',
    checking: '確認しています…',
    done: 'リリースのお知らせの受信に同意いただきました。リリースしたらこのメールでお知らせします。',
    invalid: 'リンクの有効期限が切れているか、無効です。事前登録ページからもう一度お申し込みください。',
    fail: 'しばらくしてからもう一度お試しください。',
    prereg: '事前登録ページへ',
    homeBtn: 'ホームへ',
  },
};

/**
 * 출시 소식 수신 동의 확인 페이지 (/prereg/confirm/?t=토큰, /ja/prereg/confirm/). 확인 메일의 링크가 여기로 온다.
 * 열리면 서버 POST /preregistrations/notify/confirm에 토큰을 보내고 그때 동의가 기록된다 (더블 옵트인).
 * GET만으로는 아무 일도 없어서 메일 스캐너가 링크를 미리 열어도 동의가 되지 않는다
 */
export function ConfirmPage({ lang }: { lang: Lang }) {
  return (
    <>
      <Nav lang={lang} path="prereg/confirm/" />
      <main className="mx-auto max-w-260 px-5 pt-[clamp(24px,5vw,72px)]">
        <h1 className="text-[clamp(28px,3.6vw,40px)] leading-[1.2] font-bold tracking-[-0.04em] text-grey-900">{T[lang].title}</h1>
        {/* 정적 빌드에서 쿼리는 브라우저에서만 읽을 수 있어 Suspense 안에 둔다 */}
        <Suspense fallback={<Status lang={lang} state="checking" />}>
          <Confirm lang={lang} />
        </Suspense>
      </main>
      <Footer lang={lang} />
    </>
  );
}

type State = 'checking' | 'done' | 'invalid' | 'fail';

function Confirm({ lang }: { lang: Lang }) {
  const token = useSearchParams().get('t');
  const [state, setState] = useState<State>('checking');

  useEffect(() => {
    if (!token) return setState('invalid');
    let cancelled = false;
    fetch(`${API}/preregistrations/notify/confirm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
      .then((res) => {
        if (cancelled) return;
        setState(res.ok ? 'done' : res.status === 400 || res.status === 404 ? 'invalid' : 'fail');
      })
      .catch(() => !cancelled && setState('fail'));
    return () => {
      cancelled = true;
    };
  }, [token]);

  return <Status lang={lang} state={state} />;
}

function Status({ lang, state }: { lang: Lang; state: State }) {
  const t = T[lang];
  const ok = state === 'done';
  return (
    <div className="mt-8 max-w-xl">
      <div role="status" className={ok ? 'flex items-start gap-3 rounded-2xl bg-primary-soft p-5 text-primary-strong' : 'flex items-start gap-3 rounded-2xl bg-grey-100 p-5 text-grey-700'}>
        {ok ? <CircleCheck className="mt-0.5 size-6 shrink-0 animate-pop" /> : state !== 'checking' && <CircleX className="mt-0.5 size-6 shrink-0 text-destructive" />}
        <p className="text-[17px] leading-normal font-semibold">{t[state]}</p>
      </div>
      {state !== 'checking' && (
        <Button asChild size="lg" variant={ok ? 'default' : 'secondary'} className="mt-5 w-full">
          <a href={ok ? home(lang) : `${home(lang)}prereg/`}>{ok ? t.homeBtn : t.prereg}</a>
        </Button>
      )}
    </div>
  );
}
