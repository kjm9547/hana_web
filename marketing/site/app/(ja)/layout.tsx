import type { ReactNode } from 'react';
import { meta, Shell } from '../shell';

export const metadata = meta('ja');

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="ja">{children}</Shell>;
}
