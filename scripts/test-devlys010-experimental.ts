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
  ['भि', 'fHk'], ['त्ति', 'fÙk'], ['ईं', 'bZa'], ['निर्धारित', 'fu/kkZfjr'],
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
  'भारत सरकार ने सभी विभागों को आवश्यक दस्तावेज़ समय पर तैयार करने के निर्देश दिए हैं।',
  'कृपया संलग्न प्रपत्र को ध्यानपूर्वक पढ़ें और निर्धारित तिथि तक अपना आवेदन जमा करें।',
  'मध्य प्रदेश के छात्र प्रतियोगी परीक्षा की तैयारी के लिए प्रतिदिन हिंदी का अभ्यास करते हैं।',
  'राष्ट्र का विकास शिक्षा, स्वास्थ्य और विज्ञान के क्षेत्र में निरंतर प्रगति पर निर्भर करता है।',
  'कर्मचारी भविष्य निधि, प्रशिक्षण, वित्तीय वर्ष और प्रबंधकीय निर्णय का पूर्ण विवरण प्रस्तुत करें।',
  'राजस्थान में चौबीस घंटे बिजली उपलब्ध रहने की सूचना प्राप्त हुई।',
  'केंद्र विद्यालय में संस्कृत, गणित, हिंदी एवं विज्ञान की कक्षाएँ संचालित हैं।',
  'स्वच्छता, श्रद्धा, दायित्व, व्यक्तित्व, पर्याप्त, स्वतंत्रता, ब्रह्मांड, चिह्न और महत्त्व।',
  'दुःख, दुःस्वप्न, पुनः, प्रातः, निःशुल्क, अहंकार, हँसी, आँसू, चाँद, माँ, गाँव।',
  'प्रपत्र क्रमांक: १२३४५।\nदिनांक: 23/12/2026।\nस्थान: नई दिल्ली।',
  'क़लम, ख़बर, ग़ज़ल, ज़मीन, लड़का, पढ़ाई, फ़ाइल और फ़ैसला।',
  'संविधान की प्रस्तावना के अनुसार हम भारत के लोग न्याय, स्वतंत्रता, समता और बंधुता के प्रति प्रतिबद्ध हैं।',
  'शिक्षार्थियों को त्र्यंबक, चौक, चैत्र एवं चौबीस शब्द सही ढंग से लिखने चाहिए।',
  'यूनिकोड एक कैरेक्टर एन्कोडिंग मानक है। देवलीस एक लेगेसी हिंदी फ़ॉन्ट है।',
  'वह अगले वर्ष गाँव लौटकर पूर्व विद्यालय में अध्यापन करेगा।',
  'श्रृंखला, श्रृंगार, श्रृंगी, ऋषि, रुचि, रूढ़ि, दृष्टिकोण, कृतज्ञता, व्याकरण।',
  'उद्घाटन, दिग्दर्शन, विज्ञप्ति, छायाचित्र, हृदय, विह्वल, चट्टान, कठ्ठा और सद्भाव।',
  'मैंने कहा, “आपका कार्य पूर्ण हुआ?” उसने उत्तर दिया, ‘हाँ।’',
  'प्रत्येक अभ्यर्थी अपने फ़ॉर्म की प्रतिलिपि संभालकर रखे।',
  'निम्नलिखित विवरण पढ़िए:  मात्रा  २, मूल्य  ५०।',
  'निर्धारित, निर्विघ्न, निर्भीक, दुर्व्यवहार, अर्थशास्त्र, धर्मनिर्पेक्ष।',
  '',
];
for (const unicode of wholeTexts) {
  assert.equal(devlys.toUnicode(devlys.toDevLysCandidate(unicode)).normalize('NFC'), unicode.normalize('NFC'), unicode);
}
console.log(`PASS: ${wholeTexts.length} whole-text round-trips`);
const bulk = wholeTexts.filter(Boolean).join('\n').repeat(50);
assert.equal(devlys.toUnicode(devlys.toDevLysCandidate(bulk)).normalize('NFC'), bulk.normalize('NFC'), 'bulk Hindi text');
console.log(`PASS: bulk ${bulk.length}-character Hindi text round-trip`);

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
