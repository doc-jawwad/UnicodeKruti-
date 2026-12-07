/**
 * Copy shared by the /krutidev-keyboard-layout page, its JSON-LD and the PDF.
 * Visible FAQ reads `keyboardLayoutFaqs` (no FAQPage JSON-LD on this page).
 */

export const KEYBOARD_LAYOUT_PATH = '/krutidev-keyboard-layout';

export const KEYBOARD_PDF_PATH = '/downloads/kruti-dev-010-keyboard-layout-a4.pdf';

export const keyboardLayoutMeta = {
  title: 'Kruti Dev Keyboard Layout: Hindi Typing Chart & 010 PDF',
  description:
    'Use the Kruti Dev Hindi typing chart to find Normal and Shift keys, search Hindi characters, and download the free Kruti Dev 010 keyboard PDF for A4 printing.',
  h1: 'Kruti Dev Keyboard Layout — Hindi Typing Chart & Free PDF',
  breadcrumbLabel: 'Kruti Dev Keyboard Layout',
  tldr: 'Use this Kruti Dev keyboard layout to find Normal and Shift keys, matras and half letters. Search for a Hindi character or download the printable A4 chart. The map is decoder-derived; physical typing in Word has not yet been verified.',
  /**
   * Draft / preview content dates (ISO). PDF footer generation label stays in
   * `MAPPING_META.generated` / `generatedLabel` (real PDF build date — do not invent).
   * At production publication, update `datePublished` (first live ship) and
   * `dateModified` to the actual release calendar dates — do not invent a ship date here.
   */
  datePublished: '2026-10-19',
  dateModified: '2026-12-07',
} as const;

export type KeyboardFaq = { question: string; answer: string };

export const keyboardLayoutFaqs: KeyboardFaq[] = [
  {
    question: 'Where can I download the Kruti Dev 010 keyboard PDF?',
    answer: 'Use Download PDF in the PDF section and print the chart on A4. It shows the Normal and Shift layers; it does not install a font or keyboard software.',
  },
  {
    question: 'Which key types ि?',
    answer:
      "By the converter's rules, f is the stored character for it, and it comes before the consonant. A physical keyboard test is pending.",
  },
  {
    question: 'How do I see Shift keys and half letters?',
    answer:
      'Hold Shift while pressing the key. The Shift table above lists the half letters we have so far.',
  },
  {
    question: 'Is it the same as CPCT Remington (Gail)?',
    answer:
      'Do not assume so. CPCT lists Remington (Gail) and InScript in Unicode, while Kruti Dev 010 is a legacy font.',
  },
  {
    question: 'Can I use the KrutiDev keyboard chart on my phone?',
    answer:
      "Yes. The Kruti Dev keyboard layout tables are ordinary page text, so you can read them on a phone and use Find in page or the Hindi character search.",
  },
  {
    question: 'Do I need the font installed?',
    answer:
      'Yes, if you want reliable Hindi shapes in your own document. Without Kruti Dev installed, apps may show Latin letters or substitute another font, so the text can look wrong or incomplete.',
  },
  {
    question: 'Do Alt codes work without a numeric keypad?',
    answer:
      "Microsoft's method needs the numeric keypad, so the number row does not work. See the Alt-code section above.",
  },
];

export const KEYBOARD_REFERENCES = {
  microsoft:
    'https://support.microsoft.com/en-us/office/insert-ascii-or-unicode-latin-based-symbols-and-characters-d13f58d3-7bcb-44a7-a4d5-972ee12e50e0',
  unicodeCh12: 'https://www.unicode.org/versions/Unicode15.1.0/ch12.pdf',
  cpctFaq: 'https://www.cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/FAQ.html',
  notoDevanagari: 'https://github.com/notofonts/devanagari',
} as const;
