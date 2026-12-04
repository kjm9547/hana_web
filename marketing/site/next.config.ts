import type { NextConfig } from 'next';

// 정적 빌드: `npm run build` → out/ 폴더를 아무 정적 호스팅에 올린다
const config: NextConfig = { output: 'export', trailingSlash: true };
export default config;
