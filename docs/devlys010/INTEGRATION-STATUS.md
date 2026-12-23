# DevLys 010 integration status

**DRAFT BRANCH / NOINDEX EVALUATION ROUTES / NOT PRODUCTION-SUPPORTED**

## Validated engineering subset

- The dedicated profile now supplies longest-match mapping overrides to the shared Remington cluster pipeline. No PUA placeholder masking; profile aliases participate in ikar and reph movement. The original KrutiDev entry points and mapping tables remain untouched.
- Supplied font: DevLys010.ttf, 62,308 bytes; SHA-256 `2054a3a013d0c00d2e9628ff5d401f843c7ad6721a698e56dbc3cc1f7a9757eb`. Privately rendered alongside Noto Sans Devanagari; no font bytes in this branch.
- The visual comparison distinguished `pS` (चै) from `pkS` (चौ), `«;` (त्र्य) from `R;Z` (र्त्य), and `Üz;` (श्र्य) from `Üz` (श्र्). These intentionally differ from existing KrutiDev competitor-compatibility choices.
- Exact decomposed contours and advances confirmed `¨`/`®`, `Ÿ`/`Ù`, `“`/`Ò`, `ø`/`¿`, and `õ`/`›`. Visual comparison of dõ/d› with dSaZ shows the anusvara as well as ai-matra and reph; dSZ lacks anusvara. The two former candidate fixtures were corrected accordingly.
- Local native Node validation: 52 decode assertions, 28 exact reverse golden encodings plus corresponding decodes, 32 whole-text NFC round trips, normalization/warning and KrutiDev isolation assertions passed. This is a finite reviewed subset, not an accuracy percentage or comprehensive corpus.
- Expanded paragraph tests caught an ikar/reph ordering issue (निर्धारित); moving reph before ikar in profile encoding fixes it. Existing 99-case KrutiDev Unicode-input corpus was also probed locally against the DevLys round trip: 97 non-mixed cases pass; both mixed English cases are intentionally documented as non-round-trippable and warn.
- A repeated 75K+ character Hindi-only sample is included as a bulk conversion correctness regression; this is not an advertised size limit or performance guarantee.

## Explicit remaining limitations

- Both preview routes have a mount and metadata; they remain out of production navigation and discovery. Dedicated analytics is deliberately not wired yet.
- More complex conjuncts, unreviewed extended glyph slots and unusual legacy ordering (including RZ;) still require independent document fixtures; a font glyph alone is not an exhaustive oracle for contextual encoding.
- Latin letters share legacy slots with Hindi. Plain text has no font-run metadata; mixed English is inherently ambiguous and is not guaranteed to round-trip. Explicit warning helpers are wired into the DevLys preview UI. Convert separately formatted runs.
- Straight quotes normalize to typographic quote glyphs. The colon is represented by spaced percent/visarga slot; extra punctuation, unsupported characters, Unicode joiners, nonbreaking spaces, and malformed sequences require review. Common supported punctuation and digits tested.
- Font redistribution/embedding rights remain unresolved. No supplied font is shipped.
- Production dependency vulnerability audit is separate from converter correctness; do not release on a green converter test alone.

## Next implementation chunk

1. Expand real-document fixtures and visually check common paragraph outputs; resolve unknown slots or explicitly report them. Verify warning behavior and character handling.
2. Verify the staged separate DevLys profile UI with guarded modes and copy behavior, warnings, and no unlicensed font distribution.
3. Verify both staged directional SEO routes, including distinct ownership, metadata, schema, links, accessibility, mobile, production build, and browser/network/privacy. Add discovery links only at authorized G5.
4. Review production dependency audit and obtain explicit G5 production authorization. Until then this is a draft PR; no merging or deployment.

No production release is authorized.

## Directional preview implementation — 23 December 2026

Both intended paths are implemented as **noindex, nofollow evaluation routes in this draft branch**. They are excluded from the live navigation, XML/HTML sitemaps and llms.txt. No merge, deploy or public indexing is authorized.

- Existing site header/footer, breadcrumb, converter styling and SSR article conventions retained. The widget is deliberately a separate DevLys-only client component, not an accidental KrutiDev variant: no PDF/Word export, file upload, sharing, local storage, history, font download, or DevLys font embedding. It accepts pasted plain text, explicit conversion, copy, clear and example; the source is not truncated at the 96,000 UTF-16 unit guard. Raw legacy codes are displayed until the user applies their own installed font. Mixed-script/rare-glyph warnings are surfaced and output is cleared on source edits.
- Seven paired example strings were generated from the validated profile and individually compared by rendering the user-supplied TTF against Unicode Hindi; the tests verify all 14 table cells against the actual engine. The supplied font remains private and is not redistributed.
- The G4 article content was read from the latest saved directional drafts. Selected metadata, H1/H2/H3 order and FAQ questions/answers are preserved. Only example placeholders and obsolete diagnostic/visual wording were replaced; redundant wording shortened to preserve the locked density targets. Local checker extraction: page 1 1,741 words, primary 11/0.632%, secondaries 7/0.402% each; page 2 1,448 words, primary 10/0.691%, each secondary 6/0.414%. Source drafts in Library were not overwritten.
- The three media markers now have original accessible workflow illustrations, not fabricated screenshots. Real Word/Excel/PDF/design-app compatibility and actual screenshots remain unverified. No reviewer endorsement or publication date is invented. Both page metadata and schema use the existing helpers and distinct canonical paths; keyword map collision check passed.
- PR-only workflow now runs the real Cloudflare static-export build, then local Chromium checks for both staged pages and privacy-related behavior. Those checks must pass on the exact head; no Cloudflare deployment occurs.

## Production dependency exposure review

The actual apex Cloudflare custom domain is attached to Worker `unicodekruti-recovery`. Its observed Worker settings have no bindings/compatibility flags; repository `wrangler.recovery.jsonc` declares static assets only, and `scripts/build-cloudflare.sh` converts the Next source to a static export, removing middleware and Next runtime headers/redirects. Thus the npm audit's Next server advisories are **not evidence of a running Next server on the apex**. That does not resolve build-time/transitive risks or other environments. Existing PDF parsing is client-side, so `pdfjs-dist` and its paired versioned worker require special attention; existing HTML-to-PDF and PWA dependencies also require scope review. The new DevLys widget does not call any PDF/HTML export functionality.

Baseline `npm audit --omit=dev` from CI run 51245059160: 22 findings (7 moderate, 14 high, 1 critical). Same-major remediation suggestions at that run were Next 16.5.3 and pdfjs-dist 6.5.438; the recommended next-pwa and critters changes were breaking-version downgrades. Do not force those. A separate PR-only disposable candidate-resolution job produces the before/after audit and candidate lockfile without changing the checkout's committed dependencies. Review and test the candidate, including exact installed PDF worker pairing, before accepting changes. No upgrades are claimed until tested and committed.

**Important:** actual `.github/workflows/cloudflare-recovery-trial.yml` deploys after a push to main, despite older recovery documentation describing separate authorization. Keep this branch unmerged. No production credentials or deployment are used by DevLys QA. G5 remains HOLD pending candidate review, full preview and owner release approval.

## 23 December — static preview, office compatibility and candidate QA

Run 51248206811 passed DevLys fixtures, all existing converter regressions, page ownership/examples, TypeScript, scoped lint, actual Cloudflare static export and Chromium checks (both evaluation routes, clipboard, clear/example, size guard, mobile converter bounds, synthetic mixed-script warning; isolation test blocked external requests and SW). No deployment. The diagnostic audit is not a pass.

Private local compatibility checks used LibreOffice Writer and Calc with the supplied DevLys 010 and Noto Sans Devanagari, both installed/selected in an isolated font configuration. Thirteen synthetic samples (seven existing example rows, determined-word fixture and five authored office-style sentences) preserved both text fields through DOCX/XLSX serialization; compared the two renderings visually in both exported PDFs. Extraction by font span from each PDF recovered all 13 legacy code strings exactly. Unicode reference extraction was exact for 9/13; in 4/13 a ya glyph was duplicated despite correct visual output. This is an actual observed PDF extraction limitation, not a converter failure. Six extra exact pairs are now checked in the directional regression. This does not establish Microsoft Word, Excel, CorelDRAW, Adobe or heterogeneous PDF compatibility. Private files/font and exported PDFs are not distributed; font embedding/redistribution rights are not established.

Dependency candidate artifact 17628125154 contained the exact before/after audit and lock. Next 16.2.12 → 16.5.3; PDF.js 6.1.200 → 6.5.438; compatible transitive resolutions only. Findings reduced 22 → 11 (critical 1 → 0, high 14 → 5, moderate 7 → 6). Remaining advisories are dependency chains under critters (css-select, css-what, domutils, htmlparser2) and next-pwa (semver, workbox-build, workbox-webpack-plugin, @rollup/plugin-terser, serialize-javascript), both configured in the build path. The audit recommends breaking downgrades, not accepted. No claim that a reduced audit is a clean audit. A dependent isolated job now tests the exact freshly generated candidate lock with matching installed-version PDF worker, converter/analytics/keyboard/type checks, verified static export, browser checks, synthetic existing PDF import/export, and actual existing PWA service-worker activation. No dependency or worker change is accepted into the committed application yet. The route preview and release hold remain in force.

## 23 December — exact dependency candidate accepted for draft-branch QA

Run 51248852639 completed successfully, including the disposable exact candidate lock build, existing converter/analytics/keyboard regressions, both DevLys preview routes, matching PDF.js worker 6.5.438, PDF import/export and existing service-worker activation. Artifact 17627603085 carries the audited package-lock.json (SHA-256 c019b93426e1a365f465c8ce81caa4cb7f91da1b9b941b214b178de25dc344af). The branch adopts that exact lockfile, Next 16.5.3 and PDF.js 6.5.438. Added an npm prebuild/predev step that copies the installed legacy worker byte-for-byte and checks the package pin/source declaration. Retire both tracked copies of old 6.1.200 worker; on future release, clients with old cached JS may need a refresh before importing PDFs. No PDF worker is downloaded from an external CDN. New exact-branch QA includes the prebuild hook, legacy PDF import/export, existing PWA activation, analytics and keyboard checks. No production changes.

Residual audit experiment: the remaining findings under Critters and next-pwa depend on CSS/HTML and workbox build tooling, not the new paste-only converter. No waiver is inferred just because the apex serves static assets. A disposable trial (not accepted in committed application) removes Critters and switches off Next optimizeCss, and tries narrowly scoped semver 7.8.6 and serialize-javascript 7.1.3 overrides, the first fixed versions observed in advisories. These are not a forced downgrade of PWA or Critters. Evaluate real rebuilt output, rendering/performance and full as well as production audits before deciding. The approved content and discovery hold remain unchanged; G5 is not authorized.

### CI correction and keyword-sheet reconciliation

Run 51251972730 produced zero audit findings in the isolated residual experiment (both full and production-only), while the committed exact lock still reports 11 findings. The two jobs stopped at TypeScript TS2783 caused solely by duplicate viewport property names in the new evidence script; corrected the distinct viewport width field. Actual trial CSS/build/PDF/PWA/browser/visual results are still required before accepting the trial. Do not claim the committed branch is clean.

Read-only reconciliation against the official MASTER KW TRACKER and PAGE MAP confirmed 39 forward + 22 reverse planned keyword assignments and 11 forward + 6 reverse planned questions; no live usage recorded. The source contains 33/39 forward and (after one natural phrase adjustment) 19/22 reverse exact keyword strings, not a claim that all 61 are exact matches. The other nine word-order phrases require natural variant/semantic rather than artificial exact-string insertion. All 17 question intents are covered, 16 verbatim (the proofreading question is covered by the locked "Check DevLys to Unicode Hindi output" section). The added reverse phrase "Unicode to DevLys font converter" appears in ordinary application-workflow prose, without changing headings, meaning or ownership. CL030 checker over render-ready draft text gives forward 1745 counted words (primary 11/0.630%, both secondary 7/0.401%) and reverse 1454 counted words (primary 11/0.757%, both secondary 6/0.413%); all density requirements still pass. No official sheet status changed: the pages are not live, the PAGE MAP explicitly holds release, and no live usage may be marked before verification.
