import assert from 'node:assert/strict';
import { devlysToUnicode, unicodeToDevlys, devlysExamples } from '../src/content/devlys';
import { KEYWORD_MAP, findPrimaryKwCollisions } from '../src/content/keyword-map';
import { DevLys010ExperimentalConverter as d } from '../src/lib/converter/devlys010-profile.experimental';
import { ALL_ROUTES, SITEMAP_ROUTES, NAV_LINKS, NAV_VERSIONS, FOOTER } from '../src/lib/site';

assert.deepEqual(findPrimaryKwCollisions(), []);
const published = [...ALL_ROUTES, ...SITEMAP_ROUTES, ...NAV_LINKS, ...NAV_VERSIONS, ...FOOTER.pages].map(x => x.href.replace(/\/$/, ''));
for (const page of [devlysToUnicode, unicodeToDevlys]) {
  assert.ok(published.includes(page.path.replace(/\/$/, '')), 'release route must be discoverable');
  for (const group of [ALL_ROUTES, SITEMAP_ROUTES, NAV_VERSIONS, FOOTER.pages]) assert.equal(group.filter(x => x.href.replace(/\/$/, '') === page.path.replace(/\/$/, '')).length, 1);
  const owner = KEYWORD_MAP.find(row => row.path === page.path);
  assert.equal(owner?.title, page.title);
  assert.equal(owner?.h1, page.h1);
  const table = page.blocks.find(b => b.kind === 'table');
  assert.ok(table, 'missing examples table');
  assert.equal(table.rows.length, 8);
  for (const [i, example] of devlysExamples.entries()) {
    assert.equal(d.toUnicode(example.legacy), example.unicode);
    assert.equal(d.toDevLysCandidate(example.unicode), example.legacy);
    assert.deepEqual(table.rows[i + 1].slice(0, 2), page.direction === 'legacy-to-unicode' ? [example.legacy, example.unicode] : [example.unicode, example.legacy]);
  }
  const ids = page.blocks.flatMap(b => b.kind === 'heading' || b.kind === 'faq' ? [b.id] : []);
  assert.equal(new Set(ids).size, ids.length);
  assert.doesNotMatch(JSON.stringify(page), /\[(EXAMPLE-|CTA:|MEDIA:|TOOL-CHECK-)/);
  console.log('PASS', page.path, '7 verified example rows; unique keyword ownership; release discovery');
}

// Synthetic office samples independently visually compared in Writer and
// Calc against the Unicode reference using the supplied font; no font bytes
// or office/PDF artifacts are redistributed.
const officeSamples = [
  ['निर्धारित', 'fu/kkZfjr'],
  ['कृपया संलग्न आवेदन पत्र देखें।', '—i;k layXu vkosnu i= ns[ksaA'],
  ['विद्यार्थियों के लिए आवश्यक सूचना।', "fo|kfFkZ;ksa ds fy, vko';d lwpukA"],
  ['कार्यालय में प्रार्थना पत्र प्रस्तुत करें।', 'dk;kZy; esa çkFkZuk i= çLrqr djsaA'],
  ['विद्यालय का वार्षिक कार्यक्रम निश्चित है।', `fo|ky; dk okf"kZd dk;ZØe fuf'pr gSA`],
  ['राष्ट्र की प्रगति ज्ञान और शिक्षा पर निर्भर है।', `jk"Vª dh çxfr Kku vkSj f'k{kk ij fuHkZj gSA`],
] as const;
for (const [unicode, legacy] of officeSamples) {
  assert.equal(d.toDevLysCandidate(unicode), legacy);
  assert.equal(d.toUnicode(legacy), unicode);
}
console.log('PASS 6 additional visually checked office fixtures, both directions');
