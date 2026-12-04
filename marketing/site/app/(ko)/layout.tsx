import type { ReactNode } from 'react';
import { meta, Shell } from '../shell';

export const metadata = meta('ko');

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="ko">{children}</Shell>;
}
