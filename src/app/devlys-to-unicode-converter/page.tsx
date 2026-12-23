import type { Metadata } from 'next';
import { devlysToUnicode } from '@/content/devlys';
import DevLysPage, { devlysPreviewMetadata } from '@/components/pages/devlys/DevLysPage';

export const metadata: Metadata = devlysPreviewMetadata(devlysToUnicode);
export default function Page() { return <DevLysPage page={devlysToUnicode} />; }
