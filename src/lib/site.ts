export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://unicodekruti.com';
export const SITE_NAME = 'UnicodeKruti';

/** Primary nav — matches backup theme fallback menu (depth 2 KrutiDev Tools). */
export const NAV_LINKS = [
  { href: '/', label: 'Unicode to KrutiDev' },
  { href: '/krutidev-to-unicode-converter/', label: 'KrutiDev to Unicode' },
] as const;

export const NAV_VERSIONS = [
  { href: '/kruti-dev-typing-test/', label: 'Kruti Dev Typing Test' },
  { href: '/unicode-to-chanakya-converter/', label: 'Unicode to Chanakya Converter' },
  { href: '/chanakya-to-unicode-converter/', label: 'Chanakya to Unicode Converter' },
  { href: '/devlys-to-unicode-converter/', label: 'DevLys to Unicode Converter' },
  { href: '/unicode-to-devlys-converter/', label: 'Unicode to DevLys Converter' },
  {
    href: '/krutidev-10-to-unicode-converter/',
    label: 'KrutiDev 10 to Unicode Converter',
  },
  {
    href: '/unicode-to-krutidev-10-converter/',
    label: 'Unicode to KrutiDev 10 Converter',
  },
  {
    href: '/updesh-converter/',
    label: 'Updesh Converter',
  },
  {
    href: '/nirmala-ui-to-krutidev-converter/',
    label: 'Nirmala UI to KrutiDev Converter',
  },
] as const;

export const FONT_DOWNLOAD_PAGE = '/font-download/';
/** Actual TTF asset — only use on the font-download page download button. */
export const FONT_FILES = {
  '010': '/fonts/KRDEV010.ttf',
  '011': '/fonts/KRDEV011.ttf',
  '016': '/fonts/KRDEV016.ttf',
  '055': '/fonts/KRDEV055.ttf',
} as const;

/** All downloadable font files shown above the fold on /font-download.
 * `sort` = numeric order; Bold variants sort just after their base number.
 * `sample` = KrutiDev-encoded ASCII that renders as Hindi when the TTF is applied.
 */
export const FONT_PACK = [
  {
    file: 'KRDEV010.ttf',
    name: 'Kruti Dev 010',
    note: 'Useful starting point',
    sort: 10,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'KRDEV011.ttf',
    name: 'Kruti Dev 011',
    note: 'Bold weight value',
    sort: 11,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'Kruti-Dev-012.ttf',
    name: 'Kruti Dev 012',
    note: 'Italic',
    sort: 12,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'Kruti-Dev-013.ttf',
    name: 'Kruti Dev 013',
    note: 'Bold Italic',
    sort: 13,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'Kruti-Dev-014.ttf',
    name: 'Kruti Dev 014',
    note: 'Condensed',
    sort: 14,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'KRDEV016.ttf',
    name: 'Kruti Dev 016',
    note: 'Thin',
    sort: 16,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'KRDEV020.ttf',
    name: 'Kruti Dev 020',
    note: 'Bold',
    sort: 20,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'Kruti-Dev-021.ttf',
    name: 'Kruti Dev 021',
    note: 'Bold',
    sort: 21,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'Kruti-Dev-022.ttf',
    name: 'Kruti Dev 022',
    note: 'Italic',
    sort: 22,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'KRDEV030.ttf',
    name: 'Kruti Dev 030',
    note: 'Regular',
    sort: 30,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'KRDEV030-BOLD.ttf',
    name: 'Kruti Dev 030 Bold',
    note: 'Bold',
    sort: 30.5,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'KRDEV055.ttf',
    name: 'Kruti Dev 055',
    note: 'Often searched with Marathi',
    sort: 55,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'K24.ttf',
    name: 'Kruti Dev 024',
    note: 'Condensed',
    sort: 124,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'K25.ttf',
    name: 'Kruti Dev 025',
    note: 'Wide',
    sort: 125,
    sample: 'ueLrs Hkkjr',
  },
  {
    file: 'K26.ttf',
    name: 'Kruti Dev 026',
    note: 'Thin',
    sort: 126,
    sample: 'ueLrs Hkkjr',
  },
] as const;

/** Stable CSS family id for a pack file (used in @font-face + sample). */
export function fontPackFamily(file: string): string {
  return `KrutiPack-${file.replace(/[^a-zA-Z0-9]/g, '-')}`;
}

export const FOOTER = {
  blurb:
    'UnicodeKruti.com — free browser-based tools for Unicode ↔ KrutiDev conversion, keyboard layout references, version guides, and Hindi font resources.',
  pages: [
    { href: '/kruti-dev-typing-test/', label: 'Kruti Dev Typing Test' },
  { href: '/unicode-to-chanakya-converter/', label: 'Unicode to Chanakya Converter' },
  { href: '/chanakya-to-unicode-converter/', label: 'Chanakya to Unicode Converter' },
  { href: '/devlys-to-unicode-converter/', label: 'DevLys to Unicode Converter' },
  { href: '/unicode-to-devlys-converter/', label: 'Unicode to DevLys Converter' },
    { href: '/', label: 'Unicode to KrutiDev Converter' },
    { href: '/krutidev-to-unicode-converter/', label: 'KrutiDev to Unicode Converter' },
    { href: '/krutidev-10-to-unicode-converter/', label: 'KrutiDev 10 to Unicode' },
    { href: '/unicode-to-krutidev-10-converter/', label: 'Unicode to KrutiDev 10' },
    { href: '/updesh-converter/', label: 'Updesh Converter' },
    { href: '/nirmala-ui-to-krutidev-converter/', label: 'Nirmala UI to KrutiDev' },
  ],
  legal: [
    { href: '/about-us/', label: 'About Us' },
    { href: '/contact-us/', label: 'Contact Us' },
    { href: '/privacy-policy/', label: 'Privacy Policy' },
  ],
  bottomLegal: [
    { href: '/cookie-policy/', label: 'Cookie Policy' },
    { href: '/disclaimer/', label: 'Disclaimer' },
    { href: '/dmca-policy/', label: 'DMCA Policy' },
    { href: '/terms-conditions/', label: 'Terms & Conditions' },
    { href: '/sitemap/', label: 'Sitemap' },
  ],
  social: [
    {
      href: 'https://www.instagram.com/unikrutidev/',
      label: 'Follow UnicodeKruti on Instagram',
      network: 'instagram' as const,
    },
    {
      href: 'https://www.youtube.com/channel/UCEUKUmIuXLloClmfwQfer4Q',
      label: 'Follow UnicodeKruti on YouTube',
      network: 'youtube' as const,
    },
    {
      href: 'https://www.x.com/UnicodeKruti',
      label: 'Follow UnicodeKruti on X (Twitter)',
      network: 'x' as const,
    },
    {
      href: 'https://www.pinterest.com/ukrutidev/_pins/',
      label: 'Follow UnicodeKruti on Pinterest',
      network: 'pinterest' as const,
    },
    {
      href: 'https://medium.com/@unikrutidev',
      label: 'Follow UnicodeKruti on Medium',
      network: 'medium' as const,
    },
    {
      href: 'https://www.reddit.com/user/krutidev/',
      label: 'Follow UnicodeKruti on Reddit',
      network: 'reddit' as const,
    },
    {
      href: 'https://www.quora.com/profile/Uni-Krutidev',
      label: 'Follow UnicodeKruti on Quora',
      network: 'quora' as const,
    },
  ],
  fontDownloadHref: FONT_DOWNLOAD_PAGE,
};

export const ALL_ROUTES = [
  { href: '/kruti-dev-typing-test/', title: 'Kruti Dev Typing Test', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-29' },
  { href: '/unicode-to-chanakya-converter/', title: 'Unicode to Chanakya Converter', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-27' },
  { href: '/chanakya-to-unicode-converter/', title: 'Chanakya to Unicode Converter', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-27' },
  { href: '/devlys-to-unicode-converter/', title: 'DevLys to Unicode Converter', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-23' },
  { href: '/unicode-to-devlys-converter/', title: 'Unicode to DevLys Converter', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-23' },
  {
    href: '/',
    title: 'Unicode to KrutiDev Converter',
    priority: 1.0,
    changeFrequency: 'weekly' as const,
    lastModified: '2026-12-06',
  },
  {
    href: '/krutidev-to-unicode-converter/',
    title: 'KrutiDev to Unicode Converter',
    priority: 0.9,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-06',
  },
  {
    href: '/krutidev-10-to-unicode-converter/',
    title: 'KrutiDev 10 to Unicode Converter',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-06',
  },
  {
    href: '/unicode-to-krutidev-10-converter/',
    title: 'Unicode to KrutiDev 10 Converter',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-07-27',
  },
  {
    href: '/updesh-converter/',
    title: 'Updesh Font Converter',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-07',
  },
  {
    href: '/mangal-to-krutidev-converter/',
    title: 'Mangal to KrutiDev Converter',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-09',
  },
  {
    href: '/nirmala-ui-to-krutidev-converter/',
    title: 'Nirmala UI to KrutiDev Converter',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-07',
  },
  {
    href: '/font-download/',
    title: 'KrutiDev Font Download',
    priority: 0.9,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-07',
  },
  {
    href: '/krutidev-keyboard-layout/',
    title: 'Kruti Dev Keyboard Layout',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-07',
  },
  {
    href: '/about-us/',
    title: 'About UnicodeKruti — Akshay Verma',
    priority: 0.6,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-07-27',
  },
  {
    href: '/contact-us/',
    title: 'Contact Us',
    priority: 0.7,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-07-27',
  },
  {
    href: '/privacy-policy/',
    title: 'Privacy Policy',
    priority: 0.5,
    changeFrequency: 'yearly' as const,
    lastModified: '2026-07-27',
  },
  {
    href: '/cookie-policy/',
    title: 'Cookie Policy',
    priority: 0.4,
    changeFrequency: 'yearly' as const,
    lastModified: '2026-07-27',
  },
  {
    href: '/disclaimer/',
    title: 'Disclaimer',
    priority: 0.4,
    changeFrequency: 'yearly' as const,
    lastModified: '2026-07-27',
  },
  {
    href: '/dmca-policy/',
    title: 'DMCA Policy',
    priority: 0.4,
    changeFrequency: 'yearly' as const,
    lastModified: '2026-07-27',
  },
  {
    href: '/terms-conditions/',
    title: 'Terms & Conditions',
    priority: 0.4,
    changeFrequency: 'yearly' as const,
    lastModified: '2026-07-27',
  },
  {
    href: '/sitemap/',
    title: 'Sitemap',
    priority: 0.3,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-07-27',
  },
] as const;

/**
 * Indexable routes for /sitemap.xml — tools + About + Contact.
 * Legal/utility pages stay in ALL_ROUTES (HTML sitemap) but are noindex and excluded here.
 */
export const SITEMAP_ROUTES = [
  { href: '/kruti-dev-typing-test/', title: 'Kruti Dev Typing Test', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-29' },
  { href: '/unicode-to-chanakya-converter/', title: 'Unicode to Chanakya Converter', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-27' },
  { href: '/chanakya-to-unicode-converter/', title: 'Chanakya to Unicode Converter', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-27' },
  { href: '/devlys-to-unicode-converter/', title: 'DevLys to Unicode Converter', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-23' },
  { href: '/unicode-to-devlys-converter/', title: 'Unicode to DevLys Converter', priority: 0.8, changeFrequency: 'monthly' as const, lastModified: '2026-12-23' },
  {
    href: '/',
    title: 'Unicode to KrutiDev Converter',
    priority: 1.0,
    changeFrequency: 'weekly' as const,
    lastModified: '2026-12-06',
  },
  {
    href: '/mangal-to-krutidev-converter/',
    title: 'Mangal to KrutiDev Converter',
    lastModified: '2026-12-09',
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  },
  {
    href: '/nirmala-ui-to-krutidev-converter/',
    title: 'Nirmala UI to KrutiDev Converter',
    lastModified: '2026-12-08',
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  },
  {
    href: '/krutidev-to-unicode-converter',
    title: 'KrutiDev to Unicode Converter',
    priority: 0.9,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-06',
  },
  {
    href: '/krutidev-10-to-unicode-converter',
    title: 'KrutiDev 10 to Unicode Converter',
    priority: 0.9,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-06',
  },
  {
    href: '/unicode-to-krutidev-10-converter/',
    title: 'Unicode to KrutiDev 10 Converter',
    priority: 0.9,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-09-10',
  },
  {
    href: '/updesh-converter',
    title: 'Updesh Font Converter',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-07',
  },
  {
    href: '/font-download',
    title: 'KrutiDev Font Download',
    priority: 0.9,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-07',
  },
  {
    href: '/krutidev-keyboard-layout/',
    title: 'Kruti Dev Keyboard Layout',
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-12-07',
  },
  {
    href: '/about-us',
    title: 'About UnicodeKruti — Akshay Verma',
    priority: 0.7,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-09-10',
  },
  {
    href: '/contact-us',
    title: 'Contact Us',
    priority: 0.6,
    changeFrequency: 'monthly' as const,
    lastModified: '2026-09-10',
  },
] as const;
