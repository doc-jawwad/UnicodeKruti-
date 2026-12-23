/** Experimental profile accuracy and isolation tests; run from repo root. */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  DevLys010ExperimentalConverter as devlys,
  getDevLysUnicodeInputWarnings,
  getDevLysLegacyInputWarnings,
} from '../src/lib/converter/devlys010-profile.experimental';
import { KrutiDevConverter as kruti } from '../src/lib/converter/engine';

type Fixture = { id: string; input: string; expected: string; category: string; status: string };
const fixtures = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/devlys010/aliases.experimental.json'), 'utf8')) as Fixture[];
for (const fixture of fixtures) {
  assert.equal(devlys.toUnicode(fixture.input).normalize('NFC'), fixture.expected.normalize('NFC'), fixture.id);
}
console.log(`PASS: ${fixtures.length} DevLys decode fixtures`);

// Exact legacy strings independently reviewed in the supplied TTF. A
// round-trip alone would not catch a visually wrong but symmetric map.
const visualEncode: [string, string][] = [
  ['चै', 'pS'], ['चौ', 'pkS'], ['चौक', 'pkSd'], ['चौबीस', 'pkSchl'],
  ['त्र्य', '«;'], ['त्र्या', '«;k'], ['त्र्यंबक', '«;acd'],
  ['श्र्य', 'Üz;'], ['श्व', 'Üo'], ['श्वास', 'Üokl'],
  ['ख्र', '£'], ['ठ्ठ', 'ð'], ['द्भ', 'ö'], ['स्त्र', 'ó'], ['द्म', 'ù'],
  ['र्कै', 'dSZ'], ['र्कैं', 'dSaZ'], ['र्क', 'dZ'], ['र्कि', 'fdZ'],
  ['भि', 'fHk'], ['त्ति', 'fÙk'], ['ईं', 'bZa'],
  ['“क”', 'Þdß'], ['‘क’', '^d*'], ['कः', 'd%'], ['को', 'dks'], ['कौ', 'dkS'],
];
for (const [unicode, expectedLegacy] of visualEncode) {
  assert.equal(devlys.toDevLysCandidate(unicode), expectedLegacy, unicode);
  assert.equal(devlys.toUnicode(expectedLegacy).normalize('NFC'), unicode.normalize('NFC'), unicode);
}
console.log(`PASS: ${visualEncode.length} golden reverse encodings and decodes`);

const wholeTexts = [
  'यह हिंदी पाठ तैयार है। इसमें संयुक्त अक्षर और मात्राएँ शामिल हैं।',
  'पहली पंक्ति।\nदूसरी पंक्ति।',
  'दस्तावेज़ फ़ॉन्ट 123 १२३',
  'कर्म राष्ट्र प्रार्थना दृष्टि ज्ञान अक्षर संस्कृत श्रद्धा कृतज्ञ क्षेत्र',
  'चौक चौबीस चैत्र चौथा त्र्यंबक श्वास',
  'सद् भाव हिन्दी निर्यात न्याय',
  'श्री कार्य धर्म सत्कार',
  'र्क र्कि र्कैं र्श्य र्त्य',
  'क: कः, प्रश्न? (उत्तर) “हिंदी”।',
  'क  ख\tग\nघ',
  '',
];
for (const unicode of wholeTexts) {
  assert.equal(devlys.toUnicode(devlys.toDevLysCandidate(unicode)).normalize('NFC'), unicode.normalize('NFC'), unicode);
}
console.log(`PASS: ${wholeTexts.length} whole-text round-trips`);

// Explicit normalization policy and warnings, not a false byte-equivalence claim.
assert.equal(devlys.toUnicode(devlys.toDevLysCandidate('"क"')), '“क”');
assert.equal(devlys.toUnicode(devlys.toDevLysCandidate("'क'")), '‘क’');
assert.equal(devlys.toUnicode(devlys.toDevLysCandidate('क्‍ष')), 'क्ष');
assert.ok(getDevLysUnicodeInputWarnings('"क"').length);
assert.ok(getDevLysUnicodeInputWarnings('क्‍ष').length);
assert.ok(getDevLysUnicodeInputWarnings('क%').length);
const mixed = 'यह हिंदी दस्तावेज़ DevLys 010 फ़ॉन्ट में तैयार किया गया है।';
assert.ok(getDevLysUnicodeInputWarnings(mixed).length);
assert.notEqual(devlys.toUnicode(devlys.toDevLysCandidate(mixed)), mixed);
assert.deepEqual(getDevLysUnicodeInputWarnings('सही हिंदी पाठ।'), []);
assert.ok(getDevLysLegacyInputWarnings('RZ;').length);
assert.ok(getDevLysLegacyInputWarnings('\u0081').length);
assert.ok(getDevLysLegacyInputWarnings('DevLys').length);
assert.deepEqual(getDevLysLegacyInputWarnings('£ðöóù'), []);
// Existing KrutiDev compatibility must never inherit the DevLys overrides.
assert.equal(kruti.toUnicode('pkS'), 'चै');
assert.equal(kruti.toKrutiDev('चै'), 'pkS');
assert.equal(kruti.toUnicode('R;Z'), 'त्र्य');
assert.equal(kruti.toKrutiDev('त्र्य'), 'R;Z');
assert.equal(kruti.toUnicode('d®'), 'कैं');
console.log('PASS: normalization, mixed-script warning, and KrutiDev isolation');
console.log('NOTICE: experimental subset only; not production-supported.');
