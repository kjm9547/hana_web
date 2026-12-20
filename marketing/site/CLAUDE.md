@AGENTS.md

# Hana 홈페이지 (Next.js 정적 사이트)

hanameets.com. 홈(`/`, `/ja/`)과 사전예약(`/prereg/`)은 Next, 약관·방침은 `public/`의 정적 HTML(`/privacy` `/terms` `/location-terms` `/account-deletion`과 `/ja/` 버전, 스토어·앱이 쓰는 주소라 바꾸지 않는다. 원래 hana_server `site/`에 있던 문서).

배포 (Cloudflare Workers `hanameets`, `wrangler.jsonc`):
```
NEXT_PUBLIC_API_URL=https://api.hanameets.com SITE_URL=https://hanameets.com NEXT_PUBLIC_TURNSTILE_SITE_KEY=<Turnstile 사이트 키> npx next build && npx wrangler deploy
```
보안 헤더(CSP)는 `public/_headers`. 외부 글꼴이나 새 API 주소를 쓰면 같이 고친다.
사전예약 폼의 봇 확인은 Cloudflare Turnstile (`app/turnstile.tsx`). 사이트 키는 Cloudflare 대시보드 > Turnstile > 위젯(hanameets.com)에서,
비밀 키는 hana_server `.env`의 `TURNSTILE_SECRET_KEY`. 사이트 키 없이 빌드하면 위젯이 안 나오고 서버가 키를 요구하면 403이 난다 (로컬 개발은 둘 다 비운다).

## UI 규칙 (기본)

- **화면은 shadcn/ui 컴포넌트 + Tailwind 클래스로만 만든다.** 새 CSS 클래스를 만들거나 `style`로 꾸미지 않는다.
  - 버튼·입력·체크박스·모달·뱃지·토글·구분선은 `components/ui/`에 있는 것을 쓴다. 손으로 `<button className="...">`을 새로 꾸미지 않는다
  - 없는 부품은 `npx shadcn@latest add <이름> -y`로 받고, 받은 파일을 Hana에 맞게 고친다 (복사해 온 순간 우리 코드다. 앱의 React Native Reusables와 같은 방식)
  - Button 변형: `default`(파랑) · `secondary`(회색) · `dark`(검정) · `white`/`glass`(파란 면 위) · `destructive` · `ghost` · `link`, 크기: `sm` · `default` · `lg`(56) · `icon`(60 원)
  - Input은 높이 56, 테두리 없는 회색 면 (앱과 같다). Toggle `variant="chip"`은 관심사 칩
- **색·글꼴·애니메이션 이름은 `app/ui.css`의 토큰만 쓴다.** Tailwind 기본 팔레트는 꺼 뒀다 (`bg-blue-500` 같은 건 안 나온다)
  - 색 값은 앱(`app/src/global.css`)과 같게 둔다. 바꾸면 둘 다 고친다
  - `ui.css`에는 토큰과 Tailwind로 쓰기 어려운 것(펭귄 눈 움직임, 스크롤 연동 애니메이션, keyframes)만 둔다
  - `style`은 계산된 값(지연 시간, 마우스 시차 같은 CSS 변수)에만 쓴다
- 아이콘은 `lucide-react`. 스토어 로고처럼 lucide에 없는 것만 SVG path로 둔다
- 페이지 가로 폭은 `wrap` 유틸리티 (1200 + 좌우 20)

## 디자인 규칙 (Hana 공통)

- **제목 아래 작은 설명글을 넣지 않는다.** 화면·섹션·모달 제목 아래 부제·보조 설명 금지. 꼭 알려야 하는 말은 버튼, 입력 칸 안내, 완료 문구, 모달 내용으로 옮긴다
- 펭귄 색은 바꾸지 않는다. 펭귄 뒤에 원·판·카드 같은 받침을 깔지 않는다
- 포인트 색은 스카이 딥(`primary`) 하나. 남색(`navy`)은 오늘의 표현, 레드(`destructive`)는 위험 동작에만
- 토스처럼 흰 바탕, 여백, 큰 제목. 카드·그라데이션을 늘어놓지 않는다

## 문구

- 화면 글은 한국어(`ko`)·일본어(`ja`) 둘 다 쓴다. 한쪽만 넣지 않는다
- 일본어는 띄어쓰기가 없어서 `word-break: keep-all`이면 줄이 안 바뀐다. 일본어 페이지는 `ui.css`에서 `normal`로 바꿔 두었다

## 설정 메모

- 이 Next.js는 Tailwind를 PostCSS가 아니라 `@tailwindcss/turbopack` 로더로 붙인다 (`next.config.ts`). 문서는 `node_modules/next/dist/docs/`
- 서버 주소는 빌드할 때 `NEXT_PUBLIC_API_URL`, 배포 도메인은 `SITE_URL`

## 확인

- 바꾼 화면은 데스크톱(1280)과 모바일(390) 둘 다 띄워서 본다. 모달·펼침처럼 눌러야 보이는 것도 열어서 본다
- 끝내기 전에 `npx tsc --noEmit`, `npx next build`
