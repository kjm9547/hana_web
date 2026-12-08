'use client';

import { CircleCheck } from 'lucide-react';
import Link from 'next/link';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Lang } from './landing';

// 서버 주소. 빌드할 때 NEXT_PUBLIC_API_URL=https://api.도메인 으로 넣는다
const API = process.env.NEXT_PUBLIC_API_URL ?? '';

const T = {
  ko: {
    email: '이메일을 입력해 주세요',
    submit: '사전예약하기',
    agree: '[필수] 개인정보 수집·이용 동의',
    more: '보기',
    termsTitle: '개인정보 수집·이용 안내',
    close: '닫기',
    terms: [
      ['수집 항목', '이메일 주소'],
      ['이용 목적', '출시 후 같은 이메일로 가입하면 사전예약 보상 지급'],
      ['보관 기간', '앱 출시 후 6개월이 지나면 삭제'],
      ['거부할 권리', '동의하지 않아도 되지만, 그러면 사전예약을 할 수 없어요'],
    ],
    policy: '개인정보처리방침 전문',
    done: '예약됐어요! 출시 후 이 이메일로 가입하면 정어리 20마리를 더 드려요.',
    fail: '잠시 후 다시 시도해 주세요.',
  },
  ja: {
    email: 'メールアドレスを入力してください',
    submit: '事前登録する',
    agree: '［必須］個人情報の取得・利用への同意',
    more: '見る',
    termsTitle: '個人情報の取得・利用について',
    close: '閉じる',
    terms: [
      ['取得する情報', 'メールアドレス'],
      ['利用目的', 'リリース後、同じメールアドレスで登録した方への事前登録特典の付与'],
      ['保存期間', 'アプリのリリースから6か月後に削除'],
      ['同意しない権利', '同意は任意です。ただし同意いただけない場合は事前登録ができません'],
    ],
    policy: 'プライバシーポリシー全文',
    done: '登録しました！リリース後にこのメールで登録すると、イワシ20匹をプレゼントします。',
    fail: 'しばらくしてからもう一度お試しください。',
  },
};

/**
 * 사전예약 폼 (서버 POST /preregistrations). 이미 예약한 이메일이어도 서버는 똑같이 성공을 돌려준다.
 * 입력 → 동의(옆 '보기'는 모달) → 파란 버튼. 동의해야 버튼이 눌린다 (서버도 agree: true만 받는다)
 */
export function Prereg({ lang, privacy }: { lang: Lang; privacy: string }) {
  const t = T[lang];
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'fail'>('idle');
  const [agree, setAgree] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    setState('sending');
    try {
      const res = await fetch(`${API}/preregistrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang, agree }),
      });
      setState(res.ok ? 'done' : 'fail');
    } catch {
      setState('fail');
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="mt-8 flex items-start gap-3 rounded-2xl bg-primary-soft p-5 text-primary-strong">
        <CircleCheck className="mt-0.5 size-6 shrink-0 animate-pop" />
        <p className="text-[17px] leading-normal font-semibold">{t.done}</p>
      </div>
    );
  }
  return (
    <form className="mt-8 flex flex-col gap-3" onSubmit={submit}>
      <Input type="email" name="email" required placeholder={t.email} aria-label={t.email} autoComplete="email" />
      <div className="flex items-center gap-3 py-2 pl-1">
        <Checkbox
          id="prereg-agree"
          checked={agree}
          onCheckedChange={(v) => setAgree(v === true)}
          className="size-5 rounded-md border-grey-300 shadow-none data-[state=checked]:border-primary"
        />
        <Label htmlFor="prereg-agree" className="flex-1 cursor-pointer text-[15px] font-medium text-grey-700">
          {t.agree}
        </Label>
        {/* 개인정보 보호법 제15조: 항목·목적·보관 기간·거부할 권리를 알린다 */}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="link" className="text-sm font-medium text-grey-500">
              {t.more}
            </Button>
          </DialogTrigger>
          <DialogContent className="gap-5 rounded-3xl border-0 p-7 sm:max-w-md [&:lang(ja)]:[word-break:normal]">
            <DialogHeader className="text-left">
              <DialogTitle className="text-xl font-bold">{t.termsTitle}</DialogTitle>
            </DialogHeader>
            <dl className="grid gap-3 text-[15px] leading-relaxed">
              {t.terms.map(([k, val]) => (
                <div key={k}>
                  <dt className="text-[13px] font-semibold text-grey-500">{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
            <Link href={privacy} className="w-fit text-sm text-primary underline underline-offset-4">
              {t.policy}
            </Link>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary" size="lg" className="w-full">
                  {t.close}
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <Button type="submit" size="lg" disabled={!agree || state === 'sending'} className="w-full">
        {t.submit}
      </Button>
      {state === 'fail' && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {t.fail}
        </p>
      )}
    </form>
  );
}
