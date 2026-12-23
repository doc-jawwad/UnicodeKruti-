/**
 * Experimental DevLys profile smoke runner.
 *
 * Run only inside a full checkout after dependencies are installed:
 *   npx tsx scripts/test-devlys010-experimental.ts
 *
 * These are candidate fixtures, not an approved production accuracy corpus.
 * Reverse output is intentionally not asserted until rendered in the supplied
 * DevLys 010 font and checked against golden visual fixtures.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DevLys010ExperimentalConverter } from '../src/lib/converter/devlys010-profile.experimental';

type Fixture = {
  id: string;
  input: string;
  expected: string;
  category: string;
  status: string;
};

const fixtures = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/devlys010/aliases.experimental.json'), 'utf8'),
) as Fixture[];

let failures = 0;
for (const fixture of fixtures) {
  const actual = DevLys010ExperimentalConverter.toUnicode(fixture.input);
  if (actual !== fixture.expected) {
    failures += 1;
    console.error(
      `${fixture.id} FAIL: expected ${JSON.stringify(fixture.expected)}, got ${JSON.stringify(actual)}`,
    );
  }
}


const wholeText = 'यह हिंदी दस्तावेज़ DevLys 010 फ़ॉन्ट में तैयार किया गया है। इसमें संयुक्त अक्षर, मात्राएँ और सामान्य विराम-चिह्न शामिल हैं।';
const legacyCandidate = DevLys010ExperimentalConverter.toDevLysCandidate(wholeText);
const roundTrip = DevLys010ExperimentalConverter.toUnicode(legacyCandidate);
if (roundTrip !== wholeText) {
  failures += 1;
  console.error(
    `WHOLE01 FAIL: expected ${JSON.stringify(wholeText)}, got ${JSON.stringify(roundTrip)}`,
  );
} else {
  console.log('PASS WHOLE01 shared-base whole-paragraph round-trip');
}

if (failures > 0) {
  throw new Error(`Experimental DevLys 010 aliases: ${failures}/${fixtures.length} failed`);
}

console.log(
  `Experimental DevLys 010 aliases: ${fixtures.length}/${fixtures.length} candidate assertions passed`,
);
console.log('NOTICE: This does not establish reverse-direction accuracy or production support.');
