import assert from 'node:assert/strict';
import { devlysToUnicode, unicodeToDevlys, devlysExamples } from '../src/content/devlys';
import { KEYWORD_MAP, findPrimaryKwCollisions } from '../src/content/keyword-map';
import { DevLys010ExperimentalConverter as d } from '../src/lib/converter/devlys010-profile.experimental';
import { ALL_ROUTES, SITEMAP_ROUTES, NAV_LINKS, NAV_VERSIONS, FOOTER } from '../src/lib/site';

assert.deepEqual(findPrimaryKwCollisions(), []);
const published = [...ALL_ROUTES, ...SITEMAP_ROUTES, ...NAV_LINKS, ...NAV_VERSIONS, ...FOOTER.pages].map(x => x.href.replace(/\/$/, ''));
for (const page of [devlysToUnicode, unicodeToDevlys]) {
  assert.ok(!published.includes(page.path), 'draft routes must remain outside public discovery');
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
  console.log('PASS', page.path, '7 verified example rows; unique keyword ownership; noindex-discovery isolation');
}
