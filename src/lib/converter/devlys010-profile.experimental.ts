/**
 * DevLys 010 experimental profile. Not wired into public routes.
 * Font evidence: supplied DevLys010.ttf, SHA-256
 * 2054a3a013d0c00d2e9628ff5d401f843c7ad6721a698e56dbc3cc1f7a9757eb.
 *
 * The shared Remington engine performs longest-match decoding before ikar
 * and reph movement. No placeholder characters are injected into user text.
 */
import { createRemingtonProfileConverter, KrutiDevConverter } from './engine';

export const DEVLYS010_DECODE_OVERRIDES: Readonly<Record<string, string | null>> = {
  'Üo': 'श्व',
  'Üz': 'श्र्',
  'Üz;': 'श्र्य',
  '£': 'ख्र',
  'ð': 'ठ्ठ',
  'ö': 'द्भ',
  '˜': 'द्भ',
  'ó': 'स्त्र',
  'ù': 'द्म',
  '¢': 'े',
  '¨': 'ो',
  '®': 'ो',
  '©': 'ौ',
  'Ÿ': 'त्त्',
  'Ÿk': 'त्त',
  'ø': '{',
  '’': 'श्',
  '’k': 'श',
  '“': 'भ',
  // These are visible DevLys glyphs, not competitor clipboard spellings.
  'pkS': 'चौ',
  'R;Z': null,
  'R;kZ': null,
  'RZ;': null,
  "';Z": null,
};

const converter = createRemingtonProfileConverter({
  decodeOverrides: DEVLYS010_DECODE_OVERRIDES,
  encodeOverrides: {
    'चै': 'pS',
    'चौ': 'pkS',
    'त्र्य': '«;',
    'त्र्या': '«;k',
    'श्र्य': 'Üz;',
    'श्व': 'Üo',
    'ख्र': '£',
    'ठ्ठ': 'ð',
    'द्भ': 'ö',
    'स्त्र': 'ó',
    'द्म': 'ù',
    // Quote slots render as quotes, unlike ASCII apostrophes/double quotes.
    ':': ' %',
  },
  // õ and › share an identical contour and advance. Both carry an ai
  // matra, anusvara and reph (visually compare dSaZ, not dSZ).
  prepareLegacy: (text) => text.replace(/[õ›]/g, 'SaZ'),
  prepareUnicode: (text) => {
    // Normalize straight quotes to typographic quotes in their visible
    // legacy glyph slots. Straight quote bytes are not retained on decode.
    return text
      .replace(/(^|[\s([{])"/g, '$1“').replace(/"/g, '”')
      .replace(/(^|[\s([{])'/g, '$1‘').replace(/'/g, '’');
  },
});

/** Diagnostics are a release requirement; legacy Latin letters are ambiguous. */
export function getDevLysUnicodeInputWarnings(input: string): string[] {
  const warnings: string[] = [];
  if (/[A-Za-z]/.test(input)) warnings.push('Latin letters cannot be distinguished from DevLys glyph positions in plain legacy text.');
  if (/["']/.test(input)) warnings.push('Straight quotes are normalized to typographic quotes.');
  if (/[\u200c\u200d\uFEFF\u00a0]/.test(input)) warnings.push('Invisible joiners, BOM and non-breaking spaces are normalized.');
  if (/[\[\]*@&#%~<>|_]/.test(input)) warnings.push('Some ASCII symbols occupy Hindi glyph positions and cannot round-trip reliably.');
  if (/[\u0900-\u097f]/.test(converter.toLegacy(input))) warnings.push('Some Devanagari characters are outside the reviewed legacy mapping.');
  return warnings;
}

/**
 * The legacy encoding has no script metadata. Unreviewed slots are preserved
 * by the conversion pipeline where possible; report them rather than claim
 * the full font has been mapped. A blank C1 control must not be silently lost.
 */
export function getDevLysLegacyInputWarnings(input: string): string[] {
  const warnings: string[] = [];
  if (/[A-Za-z]/.test(input)) warnings.push('Plain DevLys text cannot reliably distinguish English from Hindi; convert separately formatted runs.');
  if (/[\u0080-\u009f\u00a4\u00a6\u00a7\u00ac\u00ad\u00b0\u00b2\u00b9\u00bb\u00c2\u00d0\u00d5\u00d7\u00da\u00db\u00f2\u0153\u0161\u2018\u201d]/.test(input) || input.includes('RZ;')) {
    warnings.push('This input contains rare or unreviewed glyph combinations. Compare the result with the original document.');
  }
  return warnings;
}

export const DevLys010ExperimentalConverter = {
  toUnicode: converter.toUnicode,
  toDevLysCandidate: converter.toLegacy,
  isValidUnicodeOutput: KrutiDevConverter.isValidUnicodeOutput,
};
