/**
 * Keyword cannibalization prevention map (authoritative).
 *
 * Rules from strategy / remediation:
 * - Home owns generic Unicode → KrutiDev (defaults to 010)
 * - K2U owns generic KrutiDev → Unicode (hub for all KD→Unicode)
 * - K10 owns “KrutiDev 10 / Kurtidev10 → Unicode” naming searches
 * - K2U also owns 010-specific reverse searches; the retired K010 URL redirects to K2U
 * - U2K10 owns “Unicode → KrutiDev 10” (reverse of K10)
 * - Nirmala UI page owns “Nirmala UI → KrutiDev” (Windows font-intent; output 010)
 * - Font owns “KrutiDev font download”
 *
 * No two rows may share the same primaryKw.
 * Secondary KWs may overlap across pages; primaries must not.
 */
export type KeywordPage = {
  path: string;
  primaryKw: string;
  secondaryKws: string[];
  title: string;
  h1: string;
  intent: string;
};

export const KEYWORD_MAP: KeywordPage[] = [
  {
    path: '/',
    primaryKw: 'unicode to krutidev converter',
    secondaryKws: [
      // Same-intent supporting variants, not independent density targets.
      'unicode to krutidev 010',
      'hindi unicode to krutidev',
      'convert unicode to krutidev',
    ],
    title: 'Unicode to KrutiDev Converter – Kruti Dev 010 | UnicodeKruti',
    h1: 'Unicode to KrutiDev Converter — Free Online Tool',
    intent: 'Unicode → KrutiDev 010 (generic forward conversion)',
  },
  {
    path: '/krutidev-to-unicode-converter',
    primaryKw: 'krutidev to unicode converter',
    secondaryKws: [
      // Same-intent variants/supporting concepts; no independent exact quota targets proposed.
      'krutidev to unicode',
      'kruti dev to unicode',
      'convert krutidev to unicode',
      'kruti to unicode',
      'krutidev to unicode converter online',
      'krutidev to mangal',
      'krutidev 010 to unicode',
      'krutidev 010 to unicode converter',
      'kruti dev 010 to unicode',
      'krutidev 010 to mangal',
    ],
    title: 'KrutiDev to Unicode Converter – Free Online | UnicodeKruti',
    h1: 'KrutiDev to Unicode Converter — Free Online Tool',
    intent: 'Generic and 010-labelled legacy Hindi → Unicode (supported 010/10 mapping; route 10-naming intent to K10)',
  },
  {
    path: '/krutidev-10-to-unicode-converter',
    primaryKw: 'kurtidev10 to unicode',
    secondaryKws: [
      // Same-intent variants and supporting concepts, not independent exact quota targets.
      'kurtidev10 to unicode converter',
      'krutidev 10 to unicode converter',
      'kruti dev 10 to unicode',
      'k10 to unicode',
      'kurti dev10 to unicode',
      'kurtidev10 to mangal',
    ],
    title: 'Kurtidev10 to Unicode Converter | UnicodeKruti',
    h1: 'Kurtidev10 to Unicode Converter — Kruti Dev 10',
    intent: 'Identify and convert supported Kruti Dev 10 legacy Hindi; naming/source-label workflow, shared 10/010 mapping',
  },
  {
    path: '/unicode-to-krutidev-10-converter',
    primaryKw: 'unicode to krutidev 10 converter',
    secondaryKws: [
      'mangal to krutidev 10',
      'unicode to kurtidev10',
      'google input tools to krutidev 10',
    ],
    title: 'Unicode to KrutiDev 10 — CPCT & DTP | UnicodeKruti',
    h1: 'Convert Unicode Hindi Text to KrutiDev 10 — Free Online Tool',
    intent: 'Unicode → KrutiDev 10 (exam / Remington practice direction)',
  },
  {
    path: '/font-download',
    primaryKw: 'kruti dev font download',
    secondaryKws: ['kruti dev 010 font'],
    title: 'Kruti Dev Font Download: 010, 011, 016 & 055 Hindi TTF',
    h1: 'Kruti Dev Font Download – Free Hindi TTF Fonts (010, 011 & More)',
    intent: 'TTF file download and installation, including MS Word, PC, and qualified Android use; not conversion or keyboard chart intent',
  },
  {
    path: '/updesh-converter',
    primaryKw: 'updesh font converter',
    secondaryKws: ['updesh converter'],
    title: 'Updesh Font Converter – Updesh to Unicode Online',
    h1: 'Updesh Font Converter – Updesh to Unicode and Back',
    intent: 'Updesh / Updes-labelled bidirectional conversion using the supported KrutiDev 010 mapping; not an official UPDES service',
  },
  {
    path: '/nirmala-ui-to-krutidev-converter',
    primaryKw: 'nirmala ui to krutidev converter',
    secondaryKws: [
      'nirmala ui to krutidev 010',
      'nirmala to krutidev',
      'kokila to krutidev',
      'windows nirmala to krutidev',
    ],
    title: 'Nirmala UI to KrutiDev Converter — Free Online Tool',
    h1: 'Nirmala UI to KrutiDev Converter — Free Online Tool',
    intent: 'Nirmala UI (Windows Unicode) → KrutiDev 010; also Mangal/Kokila via same code points',
  },
  {
    path: '/mangal-to-krutidev-converter',
    primaryKw: 'mangal to krutidev converter',
    secondaryKws: [
      'mangal to kruti dev',
      'mangal to krutidev 010',
      'mangal font to krutidev',
      'convert mangal to kruti dev 010',
    ],
    title: 'Mangal to KrutiDev Converter: Free Online, Kruti Dev 010',
    h1: 'Mangal to KrutiDev Converter — Free Online (Kruti Dev 010)',
    intent: 'Mangal / phone Unicode → KrutiDev 010 for Word and DTP; examples and fixes',
  },
  {
    path: '/krutidev-keyboard-layout',
    primaryKw: 'kruti dev keyboard',
    secondaryKws: ['kruti dev keyboard layout'],
    title: 'Kruti Dev Keyboard Layout: Hindi Typing Chart & 010 PDF',
    h1: 'Kruti Dev Keyboard Layout — Hindi Typing Chart & Free PDF',
    intent: 'Hindi typing chart and key reference: Normal/Shift keys, stored character codes, matras, conjuncts, punctuation, printable 010 A4 PDF; not font installation, unverified Alt-code lists or a typing-test app',
  },
  // Reserved for noindex DevLys evaluation routes; no nav/sitemap until G5.
  {
    path: '/devlys-to-unicode-converter',
    primaryKw: 'devlys to unicode',
    secondaryKws: ['devlys to mangal', 'devlys 010 to unicode'],
    title: 'DevLys to Unicode Converter Online | DevLys 010',
    h1: 'DevLys to Unicode Converter for DevLys 010 Hindi Text',
    intent: 'DevLys 010 legacy Hindi to Unicode; Mangal is the display font',
  },
  {
    path: '/unicode-to-devlys-converter',
    primaryKw: 'unicode to devlys',
    secondaryKws: ['unicode to devlys 010', 'mangal to devlys'],
    title: 'Unicode to DevLys Converter | Mangal to DevLys 010',
    h1: 'Unicode to DevLys Converter for DevLys 010 Text',
    intent: 'Unicode Hindi (including Mangal) to DevLys 010 legacy codes',
  },
  // Walkman 901 beta directional ownership.
  {
    path: '/unicode-to-chanakya-converter',
    primaryKw: 'unicode to chanakya',
    secondaryKws: ['unicode to chanakya converter'],
    title: 'Unicode to Chanakya Converter for Hindi DTP Text',
    h1: 'Unicode to Chanakya Converter for Hindi DTP Work',
    intent: 'Unicode Hindi to legacy Chanakya DTP; Walkman 901 beta',
  },
  {
    path: '/chanakya-to-unicode-converter',
    primaryKw: 'chanakya to unicode',
    secondaryKws: ['chanakya to unicode converter'],
    title: 'Chanakya to Unicode Converter for Old Hindi Text',
    h1: 'Chanakya to Unicode Converter for Old Hindi Text',
    intent: 'Legacy Chanakya Hindi to Unicode; Walkman 901 beta',
  },
];

/** Returns duplicate primary keywords if any (should always be empty). */
export function findPrimaryKwCollisions(): { primaryKw: string; paths: string[] }[] {
  const byKw = new Map<string, string[]>();
  for (const row of KEYWORD_MAP) {
    const key = row.primaryKw.toLowerCase().trim();
    if (!byKw.has(key)) byKw.set(key, []);
    byKw.get(key)!.push(row.path);
  }
  return [...byKw.entries()]
    .filter(([, paths]) => paths.length > 1)
    .map(([primaryKw, paths]) => ({ primaryKw, paths }));
}
