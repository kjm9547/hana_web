import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { type Lang, T } from './landing';
import './ui.css';

// 언어마다 루트 레이아웃이 따로라(<html lang>이 달라서) 공통 부분을 여기 둔다
// SITE_URL: 배포 도메인 (OG 이미지 절대 주소용). 예) SITE_URL=https://hanameets.com npm run build
export const meta = (lang: Lang): Metadata => ({
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: T[lang].title,
  description: T[lang].description,
  icons: '/img/favicon.png',
  openGraph: { title: T[lang].title, description: T[lang].description, images: '/img/icon.png' },
  alternates: { languages: { ko: '/', ja: '/ja/' } },
});

/** 사전예약 페이지: 제목과 언어 짝 주소만 다르다 */
export const preregMeta = (lang: Lang): Metadata => ({
  ...meta(lang),
  title: T[lang].preregTitle,
  description: T[lang].preregDesc,
  openGraph: { title: T[lang].preregTitle, description: T[lang].preregDesc, images: '/img/icon.png' },
  alternates: { languages: { ko: '/prereg/', ja: '/ja/prereg/' } },
});

/** 출시 소식 수신 동의 확인 페이지: 메일 링크로만 오니 검색에 안 나오게 */
export const confirmMeta = (lang: Lang): Metadata => ({
  ...preregMeta(lang),
  robots: { index: false, follow: false },
  alternates: { languages: { ko: '/prereg/confirm/', ja: '/ja/prereg/confirm/' } },
});

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-jp-dynamic-subset.min.css" />
        {/* 一期一会 네 글자만 명조체로 (text= 로 그 글자만 받는다) */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600&text=%E4%B8%80%E6%9C%9F%E4%BC%9A&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
