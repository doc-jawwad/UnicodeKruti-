import ChanakyaPage, { chanakyaMetadata } from '@/components/pages/chanakya/ChanakyaPage';
import { DecodeArticle } from '@/components/pages/chanakya/ChanakyaEditorial';
const page = {"title": "Chanakya to Unicode Converter for Old Hindi Text", "description": "Convert Chanakya to Unicode so old Hindi text can be read, searched and edited. Check your font version and proofread names, numbers and matras.", "h1": "Chanakya to Unicode Converter for Old Hindi Text", "intro": "Convert Chanakya to Unicode for searchable, editable Hindi. Paste Walkman-Chanakya 901 text below and check it against the original.", "path": "/chanakya-to-unicode-converter", "direction": "decode"} as const;
export const metadata = chanakyaMetadata(page);
export default function Page(){return <ChanakyaPage page={page}><DecodeArticle /></ChanakyaPage>;}
