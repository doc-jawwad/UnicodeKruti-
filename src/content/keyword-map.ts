/**
 * Keyword cannibalization prevention map (authoritative).
 *
 * Rules from strategy / remediation:
 * - Home owns generic Unicode → KrutiDev (defaults to 010)
 * - K2U owns generic KrutiDev → Unicode (hub for all KD→Unicode)
 * - K10 owns “KrutiDev 10 / Kurtidev10 → Unicode” naming searches
 * - K010 owns “KrutiDev 010 → Unicode” government-standard searches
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
    ],
    title: 'KrutiDev to Unicode Converter – Free Online | UnicodeKruti',
    h1: 'KrutiDev to Unicode Converter — Free Online Tool',
    intent: 'Generic legacy Hindi → Unicode (supported 010/10 mapping; route version-specific intent)',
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
    path: '/krutidev-010-to-unicode-converter',
    primaryKw: 'krutidev 010 to unicode converter',
    secondaryKws: [
      'krutidev 010 to mangal',
      'cpct krutidev 010 to unicode',
      'government krutidev 010 converter',
    ],
    title: 'KrutiDev 010 to Unicode Converter — Free Online Tool',
    h1: 'KrutiDev 010 to Unicode Converter',
    intent: 'Official KrutiDev 010 government standard → Unicode',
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
    primaryKw: 'krutidev font download',
    secondaryKws: [
      'krutidev 010 download',
      'kruti dev 010 ttf',
      'download krutidev font windows',
      'krutidev 055 download',
    ],
    title: 'KrutiDev Font Download Free — 010, 055, Windows & Mac TTF',
    h1: 'Download KrutiDev Font Free — TTF Files for Windows and Mac',
    intent: 'TTF install / font file downloads (not conversion)',
  },
  {
    path: '/updesh-converter',
    primaryKw: 'updesh font converter',
    secondaryKws: [
      'updes to unicode',
      'updesh to unicode',
      'updesh to krutidev',
      'up government updesh converter',
    ],
    title: 'Updesh Font Converter | Updesh to Unicode Free Online',
    h1: 'Updesh Converter: Turn Garbled Hindi Text Into Unicode',
    intent: 'Updesh / Updes ↔ Unicode (UP govt Remington layout; same map as KD 010)',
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
    secondaryKws: [
      'kruti dev keyboard layout',
      'kruti dev hindi typing chart',
      'krutidev keyboard chart',
      'kruti dev 010 keyboard layout',
      'kruti dev keyboard layout pdf',
    ],
    title: 'Kruti Dev Keyboard: Interactive Hindi Typing Chart & Free PDF',
    h1: 'Kruti Dev Keyboard Layout — Hindi Typing Chart & Free PDF',
    intent: 'Which key types which character: Normal/Shift keys, matras, half letters, reph; printable A4 chart (reference, not a converter)',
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
