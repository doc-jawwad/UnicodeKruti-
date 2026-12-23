import type { Metadata } from 'next';
import { unicodeToDevlys } from '@/content/devlys';
import DevLysPage, { devlysPreviewMetadata } from '@/components/pages/devlys/DevLysPage';

export const metadata: Metadata = devlysPreviewMetadata(unicodeToDevlys);
export default function Page() { return <DevLysPage page={unicodeToDevlys} />; }
