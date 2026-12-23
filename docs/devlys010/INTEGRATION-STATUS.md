# DevLys 010 integration status

**EXPERIMENTAL / NOT USER-FACING / NOT PRODUCTION-SUPPORTED**

## Validated engineering subset

- The dedicated profile now supplies longest-match mapping overrides to the shared Remington cluster pipeline. No PUA placeholder masking; profile aliases participate in ikar and reph movement. The original KrutiDev entry points and mapping tables remain untouched.
- Supplied font: DevLys010.ttf, 62,308 bytes; SHA-256 `2054a3a013d0c00d2e9628ff5d401f843c7ad6721a698e56dbc3cc1f7a9757eb`. Privately rendered alongside Noto Sans Devanagari; no font bytes in this branch.
- The visual comparison distinguished `pS` (चै) from `pkS` (चौ), `«;` (त्र्य) from `R;Z` (र्त्य), and `Üz;` (श्र्य) from `Üz` (श्र्). These intentionally differ from existing KrutiDev competitor-compatibility choices.
- Exact decomposed contours and advances confirmed `¨`/`®`, `Ÿ`/`Ù`, `“`/`Ò`, `ø`/`¿`, and `õ`/`›`. Visual comparison of dõ/d› with dSaZ shows the anusvara as well as ai-matra and reph; dSZ lacks anusvara. The two former candidate fixtures were corrected accordingly.
- Local native Node validation: 52 decode assertions, 28 exact reverse golden encodings plus corresponding decodes, 32 whole-text NFC round trips, normalization/warning and KrutiDev isolation assertions passed. This is a finite reviewed subset, not an accuracy percentage or comprehensive corpus.
- Expanded paragraph tests caught an ikar/reph ordering issue (निर्धारित); moving reph before ikar in profile encoding fixes it. Existing 99-case KrutiDev Unicode-input corpus was also probed locally against the DevLys round trip: 97 non-mixed cases pass; both mixed English cases are intentionally documented as non-round-trippable and warn.
- A repeated 75K+ character Hindi-only sample is included as a bulk conversion correctness regression; this is not an advertised size limit or performance guarantee.

## Explicit remaining limitations

- No public converter mount, routing, SEO metadata, analytics, sitemap, UI, or user-visible warnings yet.
- More complex conjuncts, unreviewed extended glyph slots and unusual legacy ordering (including RZ;) still require independent document fixtures; a font glyph alone is not an exhaustive oracle for contextual encoding.
- Latin letters share legacy slots with Hindi. Plain text has no font-run metadata; mixed English is inherently ambiguous and is not guaranteed to round-trip. Explicit warning helpers exist but must be wired into the UI. Convert separately formatted runs.
- Straight quotes normalize to typographic quote glyphs. The colon is represented by spaced percent/visarga slot; extra punctuation, unsupported characters, Unicode joiners, nonbreaking spaces, and malformed sequences require review. Common supported punctuation and digits tested.
- Font redistribution/embedding rights remain unresolved. No supplied font is shipped.
- Production dependency vulnerability audit is separate from converter correctness; do not release on a green converter test alone.

## Next implementation chunk

1. Expand real-document fixtures and visually check common paragraph outputs; resolve unknown slots or explicitly report them. Verify warning behavior and character handling.
2. Once mapping scope is accepted, integrate a separate profile into the existing browser-only UI with guarded modes and copy behavior; wire warnings and preview without unlicensed font distribution.
3. Implement both approved directional SEO routes with distinct keyword ownership and approved content; verify metadata, schema, links, sitemap, existing URLs, accessibility, mobile, production build, browser/network/privacy.
4. Review production dependency audit and obtain explicit G5 production authorization. Until then this is a draft PR; no merging or deployment.

No production release is authorized.
