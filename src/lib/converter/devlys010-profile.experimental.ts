/**
 * EXPERIMENTAL DevLys 010 compatibility profile.
 *
 * Not wired into the application. Do not expose as a supported converter until
 * the DevLys fixture suite, reverse visual fixtures, quote handling, and full
 * KrutiDev regression suite pass.
 *
 * The base pipeline is reused provisionally; DevLys-only aliases are masked
 * before the shared decoder runs. The reverse encoder is only a candidate
 * shared-base implementation and is NOT verified as DevLys output.
 */
import { KrutiDevConverter } from './engine';

type Alias = readonly [legacy: string, unicode: string];

export const DEVLYS010_DECODE_ALIASES: readonly Alias[] = [
  ['Üo', 'श्व'],
  ['Üz', 'श्र्'],
  ['b±', 'ईं'],
  ['£', 'ख्र'],
  ['ð', 'ठ्ठ'],
  ['ö', 'द्भ'],
  ['˜', 'द्भ'],
  ['ó', 'स्त्र'],
  ['ù', 'द्म'],
  ['¢', 'े'],
  ['¨', 'ो'],
  ['©', 'ौ'],
  ['Ÿ', 'त्त्'],
  ['Ã', 'ई'],
  ['Ä', 'घ'],
  ['Ò', 'भ'],
] as const;

const DEVLYS_REPH_AI_ALIASES = ['õ', '›'] as const;
const PUA_START = 0xe000;

function replaceAllLiteral(input: string, search: string, replacement: string): string {
  return input.split(search).join(replacement);
}

function maskDevLysAliases(input: string): { text: string; restore: Map<string, string> } {
  let text = input;
  const restore = new Map<string, string>();
  let markerCodePoint = PUA_START;

  for (const [legacy, unicode] of DEVLYS010_DECODE_ALIASES) {
    if (!text.includes(legacy)) continue;
    let marker = String.fromCharCode(markerCodePoint++);
    while (text.includes(marker) || restore.has(marker)) {
      marker = String.fromCharCode(markerCodePoint++);
    }
    text = replaceAllLiteral(text, legacy, marker);
    restore.set(marker, unicode);
  }

  for (const legacy of DEVLYS_REPH_AI_ALIASES) {
    text = replaceAllLiteral(text, legacy, 'Zै');
  }

  return { text, restore };
}

export const DevLys010ExperimentalConverter = {
  toUnicode(input: string): string {
    if (!input) return '';
    const masked = maskDevLysAliases(input);
    let output = KrutiDevConverter.toUnicode(masked.text);
    for (const [marker, unicode] of masked.restore) {
      output = replaceAllLiteral(output, marker, unicode);
    }
    return output;
  },

  /**
   * Candidate only: this uses the canonical KrutiDev encoder and has not yet
   * been proven visually equivalent when rendered in the supplied DevLys TTF.
   */
  toDevLysCandidate(input: string): string {
    if (!input) return '';
    return KrutiDevConverter.toKrutiDev(input);
  },

  isValidUnicodeOutput(output: string): boolean {
    return KrutiDevConverter.isValidUnicodeOutput(output);
  },
};
