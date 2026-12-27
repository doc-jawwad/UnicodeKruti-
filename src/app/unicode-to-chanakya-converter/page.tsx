import ChanakyaPage, { chanakyaMetadata } from '@/components/pages/chanakya/ChanakyaPage';
import { EncodeArticle } from '@/components/pages/chanakya/ChanakyaEditorial';
const page = {"title": "Unicode to Chanakya Converter for Hindi DTP Text", "description": "Convert Unicode to Chanakya for Hindi DTP. See which font version your file needs, how to apply it, and what to proofread before you print.", "h1": "Unicode to Chanakya Converter for Hindi DTP Work", "intro": "Your printer may ask for Chanakya copy, while your draft is typed in Mangal. Moving from Unicode to Chanakya changes the codes behind each letter so an older font can show your words. Paste your text in the box above, then check the result in the exact font your layout uses.", "path": "/unicode-to-chanakya-converter", "direction": "encode"} as const;
export const metadata = chanakyaMetadata(page);
export default function Page(){return <ChanakyaPage page={page}><EncodeArticle /></ChanakyaPage>;}
