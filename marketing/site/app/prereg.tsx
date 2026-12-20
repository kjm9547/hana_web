'use client';

import { CircleCheck } from 'lucide-react';
import Link from 'next/link';
import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Lang } from './landing';
import { Turnstile, TURNSTILE_SITE_KEY, type TurnstileHandle } from './turnstile';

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
    // 광고성 정보 수신 동의 (정보통신망법 제50조): 필수 동의와 따로, 선택으로
    notify: '[선택] 출시 소식 받기 (광고성 정보 수신 동의)',
    notifyTitle: '출시 소식 수신 동의 안내',
    notifyTerms: [
      ['보내는 내용', 'Hana 출시 소식과 사전예약 보상 안내 (광고성 정보)'],
      ['받는 방법', '사전예약한 이메일'],
      ['보관 기간', '수신 거부할 때까지, 늦어도 앱 출시 후 6개월이 지나면 삭제'],
      ['거부할 권리', '동의하지 않아도 사전예약과 보상에는 영향이 없어요. 동의한 뒤에도 언제든 수신 거부할 수 있어요'],
    ],
    done: '예약됐어요! 출시 후 이 이메일로 가입하면 정어리 20마리를 더 드려요.',
    doneNotify: '출시 소식 받기는 확인 메일의 링크를 누르면 완료돼요.',
    fail: '잠시 후 다시 시도해 주세요.',
    closed: '사전예약이 마감됐어요.',
    captcha: '확인이 만료됐어요. 다시 확인해 주세요.',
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
    // 広告宣伝メールの受信同意（特定電子メール法）: 必須の同意とは別に任意で
    notify: '［任意］リリースのお知らせを受け取る（広告メールの受信に同意）',
    notifyTitle: 'リリースのお知らせの受信について',
    notifyTerms: [
      ['お送りする内容', 'Hanaのリリースのお知らせと事前登録特典のご案内（広告宣伝メール）'],
      ['お送りする方法', '事前登録したメールアドレス'],
      ['保存期間', '配信停止まで。遅くともアプリのリリースから6か月後に削除'],
      ['同意しない権利', '同意しなくても事前登録と特典には影響ありません。同意した後もいつでも配信を停止できます'],
    ],
    done: '登録しました！リリース後にこのメールで登録すると、イワシ20匹をプレゼントします。',
    doneNotify: 'リリースのお知らせは、確認メールのリンクを押すと受信が完了します。',
    fail: 'しばらくしてからもう一度お試しください。',
    closed: '事前登録は締め切りました。',
    captcha: '確認の有効期限が切れました。もう一度確認してください。',
  },
};

/**
 * 사전예약 폼 (서버 POST /preregistrations). 이미 예약한 이메일이어도 서버는 똑같이 성공을 돌려준다.
 * 입력 → [필수] 개인정보 동의 → [선택] 출시 소식 받기(광고성 정보) → Turnstile(봇 확인) → 파란 버튼.
 * 필수에 동의하고 Turnstile 토큰을 받아야 버튼이 눌린다 (서버도 agree: true와 토큰만 받는다). 사이트 키가 없는 빌드(로컬)는 위젯 없이 보낸다
 * 마감일이 지나면 서버가 410, 토큰이 만료·재사용이면 403 { code: 'captcha' } → 위젯을 리셋하고 다시 확인을 받는다
 */
export function Prereg({ lang, privacy }: { lang: Lang; privacy: string }) {
  const t = T[lang];
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'fail' | 'closed' | 'captcha'>('idle');
  const [agree, setAgree] = useState(false);
  const [notify, setNotify] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const turnstile = useRef<TurnstileHandle | null>(null);
  const needToken = Boolean(TURNSTILE_SITE_KEY);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    setState('sending');
    try {
      const res = await fetch(`${API}/preregistrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang, agree, notify, ...(token && { turnstileToken: token }) }),
      });
      if (res.status === 403) {
        // 토큰은 한 번만 쓸 수 있다. 새로 받는다
        turnstile.current?.reset();
        setState('captcha');
        return;
      }
      setState(res.ok ? 'done' : res.status === 410 ? 'closed' : 'fail');
    } catch {
      setState('fail');
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="mt-8 flex items-start gap-3 rounded-2xl bg-primary-soft p-5 text-primary-strong">
        <CircleCheck className="mt-0.5 size-6 shrink-0 animate-pop" />
        <p className="text-[17px] leading-normal font-semibold">
          {t.done}
          {notify && ` ${t.doneNotify}`}
        </p>
      </div>
    );
  }
  return (
    <form className="mt-8 flex flex-col gap-3" onSubmit={submit}>
      <Input type="email" name="email" required placeholder={t.email} aria-label={t.email} autoComplete="email" />
      <div className="flex flex-col py-1">
        <Consent id="prereg-agree" label={t.agree} checked={agree} onChange={setAgree} more={t.more} title={t.termsTitle} terms={t.terms} close={t.close}>
          <Link href={privacy} className="w-fit text-sm text-primary underline underline-offset-4">
            {t.policy}
          </Link>
        </Consent>
        <Consent id="prereg-notify" label={t.notify} checked={notify} onChange={setNotify} more={t.more} title={t.notifyTitle} terms={t.notifyTerms} close={t.close} />
      </div>
      {needToken && <Turnstile lang={lang} onToken={setToken} handle={turnstile} />}
      <Button type="submit" size="lg" disabled={!agree || (needToken && !token) || state === 'sending'} className="w-full">
        {t.submit}
      </Button>
      {(state === 'fail' || state === 'closed' || state === 'captcha') && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {state === 'closed' ? t.closed : state === 'captcha' ? t.captcha : t.fail}
        </p>
      )}
    </form>
  );
}

/** 동의 한 줄: 체크박스 + 문구 + '보기'(모달에 항목·목적·보관 기간·거부할 권리. 개인정보 보호법 제15조, 정보통신망법 제50조) */
function Consent({
  id,
  label,
  checked,
  onChange,
  more,
  title,
  terms,
  close,
  children,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  more: string;
  title: string;
  terms: string[][];
  close: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 py-1.5 pl-1">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(v) => onChange(v === true)}
        className="size-5 shrink-0 rounded-md border-grey-300 shadow-none data-[state=checked]:border-primary"
      />
      <Label htmlFor={id} className="flex-1 cursor-pointer text-[15px] leading-snug font-medium text-grey-700">
        {label}
      </Label>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="link" className="text-sm font-medium text-grey-500">
            {more}
          </Button>
        </DialogTrigger>
        <DialogContent className="gap-5 rounded-3xl border-0 p-7 sm:max-w-md [&:lang(ja)]:[word-break:normal]">
          <DialogHeader className="text-left">
            <DialogTitle className="text-xl font-bold">{title}</DialogTitle>
          </DialogHeader>
          <dl className="grid gap-3 text-[15px] leading-relaxed">
            {terms.map(([k, val]) => (
              <div key={k}>
                <dt className="text-[13px] font-semibold text-grey-500">{k}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>
          {children}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary" size="lg" className="w-full">
                {close}
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
