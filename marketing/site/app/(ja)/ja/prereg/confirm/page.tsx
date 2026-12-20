import { ConfirmPage } from '../../../../confirm';
import { confirmMeta } from '../../../../shell';

export const metadata = confirmMeta('ja');

export default function Page() {
  return <ConfirmPage lang="ja" />;
}
