import type { NextConfig } from 'next';

// 정적 빌드: `npm run build` → out/ 폴더를 아무 정적 호스팅에 올린다
// Tailwind(shadcn/ui 컴포넌트용)는 Turbopack 로더로 붙인다
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  turbopack: { rules: { '*.css': { loaders: ['@tailwindcss/turbopack'] } } },
};
export default config;
