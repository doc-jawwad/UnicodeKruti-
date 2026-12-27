import ChanakyaPage, { chanakyaMetadata } from '@/components/pages/chanakya/ChanakyaPage';
import { EncodeArticle } from '@/components/pages/chanakya/ChanakyaEditorial';
const page = {"title": "Unicode to Chanakya Converter for Hindi DTP Text", "description": "Convert Unicode to Chanakya for Hindi DTP. See which font version your file needs, how to apply it, and what to proofread before you print.", "h1": "Unicode to Chanakya Converter for Hindi DTP Work", "intro": "Convert Unicode to Chanakya for Hindi DTP using Walkman-Chanakya 901. Paste your Mangal text below, then proofread in your matching font.", "path": "/unicode-to-chanakya-converter", "direction": "encode"} as const;
export const metadata = chanakyaMetadata(page);
export default function Page(){return <ChanakyaPage page={page}><EncodeArticle /></ChanakyaPage>;}
