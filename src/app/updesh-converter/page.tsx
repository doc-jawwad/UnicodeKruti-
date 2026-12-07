import type { Metadata } from 'next';
import Link from 'next/link';
import UpdeshConverterLazy from '@/components/UpdeshConverterLazy';
import AboutTheTool from '@/components/seo/AboutTheTool';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import RelatedTools from '@/components/seo/RelatedTools';
import { TOOL_ABOUT } from '@/content/tool-about';
import { updeshJsonLdSchemas } from '@/content/updesh-schemas';
import { uiBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildPageMetadata } from '@/lib/seo/metadata';

const UPDESH_PATH = '/updesh-converter';
const UPDESH_CRUMB_LABEL = 'Updesh Converter';

export function generateMetadata(): Metadata {
  const title = 'Updesh Font Converter – Updesh to Unicode Online';
  const description =
    'Convert Updesh or Updes-labelled Hindi text using the KrutiDev 010 mapping. Switch between legacy text and Unicode, check the output, copy or download.';

  const pageMetadata = buildPageMetadata({
    title,
    description,
    path: UPDESH_PATH,
    hreflangHi: true,
  });

  // Bypass root layout `%s | UnicodeKruti` template so the title matches the brief exactly.
  return {
    ...pageMetadata,
    title: { absolute: title },
    twitter: {
      ...pageMetadata.twitter,
      card: 'summary_large_image',
      images: [{ url: 'https://unicodekruti.com/og/updesh-converter.webp', alt: 'UnicodeKruti — Free Updesh Font Converter' }],
    },
  };
}

export default function UpdeshConverterPage() {
  return (
    <>
      <JsonLd id="updesh-json-ld" data={updeshJsonLdSchemas} />

      <div className="container">
        <Breadcrumbs items={uiBreadcrumbs(UPDESH_CRUMB_LABEL)} />
      </div>

      <section className="hero-section section-dark" id="hero">
        <div className="orb orb-saffron orb-1" />
        <div className="orb orb-gold orb-2" />
        <div className="container hero-container">
          <div className="hero-content">
            <h1>Updesh Font Converter – Updesh to Unicode and Back</h1>

            <p
              id="tldr-block"
              itemProp="speakable"
              role="note"
              aria-label="Quick summary"
              className="hero-subtitle"
            >
              Use this Updesh font converter to change supported KrutiDev 010 text into readable Unicode Hindi, or convert Unicode back into the legacy mapping. Choose a direction and paste into the left box.
            </p>
            <p className="hero-subtitle">Review the result before copying or downloading. No account is required.</p>
          </div>

          <div className="hero-tool-row">
            <RelatedTools currentPath={UPDESH_PATH} variant="compact" />

            <div className="tool-wrapper glass-card">
              <UpdeshConverterLazy />
            </div>
          </div>

          <div className="verification-banner glass-card">
            <div className="verification-banner__headline">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <strong className="verification-banner__title">
                Verified by{' '}
                <Link href="/about-us/">Akshay Verma</Link>, Software Developer
                and Hindi Typing Expert.
              </strong>
            </div>
            <p className="verification-banner__text">
              This tool uses the same KrutiDev 010 mapping as our main converters. It does not implement a separate Updesh encoding.
            </p>
            <p className="verification-banner__text">
              Repository regression checks cover vowels, matras, conjuncts, reph, rakar, nukta and punctuation. The December 7, 2026 run passed 122 assertions. This is a test-suite result, not a universal accuracy rate.
            </p>
          </div>
        </div>
      </section>

      <AboutTheTool tool={TOOL_ABOUT.updesh} />

      <section className="toc-section section-dark" id="table-of-contents">
        <div className="container">
          <details className="toc-wrapper-collapsible">
            <summary className="toc-summary-bar">
              <span>Table of Contents</span>
              <span className="toc-toggle-icon"></span>
            </summary>
            <div className="toc-content-list">
              <a href="#about-the-tool" className="toc-link-item">
                About this tool
              </a>
              <a href="#how-to-use" className="toc-link-item">
                How to Use the Updesh Converter in 3 Steps
              </a>
              <a
                href="#what-is-updesh-font-converter"
                className="toc-link-item"
              >
                What Is the Updesh Font Converter?
              </a>
              <a href="#is-updes-same-as-updesh" className="toc-link-item">
                Is Updes the Same as Updesh?
              </a>
              <a href="#what-is-updesh-font" className="toc-link-item">
                What Is Updesh Font?
              </a>
              <a href="#updesh-vs-krutidev-mangal" className="toc-link-item">
                Updesh vs KrutiDev 010 vs Mangal
              </a>
              <a href="#updesh-same-as-krutidev-010" className="toc-link-item">
                Is Updesh the Same as KrutiDev 010?
              </a>
              <a href="#who-uses-updesh" className="toc-link-item">
                Who Uses the Updesh Converter and Why
              </a>
              <a href="#how-updesh-converter-works" className="toc-link-item">
                How the Updesh Converter Works
              </a>
              <a href="#do-you-need-download" className="toc-link-item">
                Do You Need to Download the Updesh Converter?
              </a>
              <a href="#updesh-hindi" className="toc-link-item">
                अपडेश फॉन्ट कनवर्टर
              </a>
              <a href="#common-issues" className="toc-link-item">
                Common Issues When Using the Updesh Converter
              </a>
              <a href="#key-takeaways" className="toc-link-item">
                Key Takeaways
              </a>
              <a href="#related-resources" className="toc-link-item">
                Related Tools and Internal Links
              </a>
              <a href="#faq" className="toc-link-item">
                Frequently Asked Questions
              </a>
              <a href="#references" className="toc-link-item">
                References
              </a>
            </div>
          </details>
        </div>
      </section>

      <section
        className="howto-section section-alt"
        id="how-to-use"
      >
        <div className="container">
          <h2 className="section-heading">How to Use the Updesh Converter in 3 Steps</h2>
          <div className="howto-steps-container"><div className="howto-row"><div className="howto-content-col"><div className="howto-step-badge">Step 1</div><h3>Choose the Direction and Paste Your Text</h3><p>Choose Updesh to Unicode for supported legacy text, or switch to Unicode to Updesh. Paste your text into the left input box in either direction.</p><p>You can upload a TXT file or try a PDF containing selectable text. The right box is the output.</p></div></div>
<div className="howto-row"><div className="howto-content-col"><div className="howto-step-badge">Step 2</div><h3>Read the Converted Output</h3><p>The converter uses the KrutiDev 010 mapping, including supported short-i matra sequences. Output updates as you type or paste.</p><p>Try d → क in legacy-to-Unicode mode, or क → d in the opposite direction.</p><p>For a longer example, paste ueLrs Hkkjr in legacy-to-Unicode mode to get नमस्ते भारत.</p></div></div>
<div className="howto-row"><div className="howto-content-col"><div className="howto-step-badge">Step 3</div><h3>Copy and Use the Output</h3><p>Review and copy the result into your target application. Use a Unicode-capable font for Unicode output or the matching KrutiDev 010 font for legacy output.</p><p>Download TXT, Word or PDF if useful. Check the result and formatting in your document before sending it.</p></div></div></div>
        </div>
      </section>

      <section
        className="content-block section-dark"
        id="what-is-updesh-font-converter"
        aria-labelledby="what-is-updesh-font-converter-heading"
      >
        <div className="container">
          <h2
            id="what-is-updesh-font-converter-heading"
            className="section-heading"
          >
            What Is the Updesh Font Converter?
          </h2>
          <div className="content-prose content-prose--left"><p>The Updesh font converter is a browser-based tool for supported KrutiDev 010 legacy Hindi text and Unicode Devanagari. Both directions use the same mapping as our main KrutiDev converters.</p>
<p>Changing a font changes the appearance; converting changes the stored character sequence. Check the source font before converting.</p>
<p>Unicode output needs a font with Devanagari support. For legacy output, apply the matching KrutiDev 010 font in the destination document.</p></div><div className="table-wrapper glass-card glass-card--lg glass-card--mt"><table className="data-table compare-table"><thead><tr><th>Detail</th><th>Information</th></tr></thead><tbody><tr><td>Tool name</td><td>Updesh Font Converter</td></tr>
<tr><td>Search spellings</td><td>Updes converter, Updes font converter, Updes Unicode converter</td></tr>
<tr><td>Directions</td><td>Legacy to Unicode; Unicode to legacy</td></tr>
<tr><td>Supported mapping</td><td>KrutiDev 010</td></tr>
<tr><td>Input</td><td>Supported legacy text or Unicode Hindi; TXT and selectable PDF</td></tr>
<tr><td>Output</td><td>Unicode Devanagari or supported legacy character sequence</td></tr>
<tr><td>Processing</td><td>Conversion in the browser</td></tr>
<tr><td>Cost</td><td>Free; no account required</td></tr></tbody></table></div><div className="content-prose content-prose--left"><p>Verified by <Link href="/about-us/">Akshay Verma</Link>, Software Developer and Hindi Typing Expert.</p></div>
        </div>
      </section>

      <section
        className="content-block section-alt"
        id="is-updes-same-as-updesh"
        aria-labelledby="is-updes-same-as-updesh-heading"
      >
        <div className="container">
          <h2
            id="is-updes-same-as-updesh-heading"
            className="section-heading"
          >
            Is Updes the Same as Updesh?
          </h2>
          <div className="content-prose content-prose--left"><p>Updes and Updesh are spellings found in searches for Hindi font conversion. Some searches also refer to the UPDES government website.</p>
<p>This independent converter uses the KrutiDev 010 mapping. We have not established that every document labelled Updesh uses this mapping.</p></div><div className="content-prose content-prose--left"><p>If you need the government service itself, look for <a href="https://updes.up.nic.in/">updes.up.nic.in</a>. This tool is not the government service, and we could not verify the current official converter's mapping.</p></div>
        </div>
      </section>

      <section
        className="content-block section-dark"
        id="what-is-updesh-font"
        aria-labelledby="what-is-updesh-font-heading"
      >
        <div className="container">
          <h2 id="what-is-updesh-font-heading" className="section-heading">
            What Is Updesh Font?
          </h2>
          <div className="content-prose content-prose--left"><p>What people call Updesh in a font-conversion search may refer to legacy KrutiDev text. This tool does not identify an independent Updesh font encoding.</p>
<p>Open the original editable document and check the font applied to the text. If it is KrutiDev 010, test a short selection with the Updesh font converter before processing the rest.</p>
<p>Text copied from a legacy font can look like Latin keyboard characters when pasted into another application. A font change alone does not turn those characters into Unicode Hindi.</p><p>If the text already reads correctly as Unicode Hindi in another application, you may not need reverse conversion. Try a short sample first.</p></div><div className="table-wrapper glass-card glass-card--lg glass-card--mt"><table className="data-table compare-table"><thead><tr><th>Detail</th><th>What to check</th></tr></thead><tbody><tr><td>Updesh / Updes</td><td>Search or document label; not proof of a distinct encoding</td></tr>
<tr><td>Supported source</td><td>KrutiDev 010 mapping</td></tr>
<tr><td>Target</td><td>Unicode Devanagari or the supported legacy mapping</td></tr>
<tr><td>Display</td><td>Matching font needed for legacy output</td></tr>
<tr><td>Uncertain source</td><td>Compare a short converted sample with the original</td></tr></tbody></table></div>
        </div>
      </section>

      {/* CONTENT: article body continued */}

      <section
        className="content-block section-alt"
        id="updesh-vs-krutidev-mangal"
        aria-labelledby="updesh-vs-krutidev-mangal-heading"
      >
        <div className="container">
          <h2
            id="updesh-vs-krutidev-mangal-heading"
            className="section-heading"
          >
            Updesh vs KrutiDev 010 vs Mangal:{' '}
            <span className="highlight">What Is the Difference?</span>
          </h2>
          <div className="content-prose content-prose--left"><p>Mangal and Nirmala UI support Unicode Devanagari. The same underlying Unicode text can render differently in the two fonts.</p>
<p>KrutiDev 010 uses a legacy character mapping. The converter changes supported text between that mapping and Unicode.</p></div><div className="table-wrapper glass-card glass-card--lg glass-card--mt"><table className="data-table compare-table"><thead><tr><th>Item</th><th>What it is</th><th>Representation</th></tr></thead><tbody><tr><td>Updesh / Updes</td><td>Search or workflow label</td><td>Check the actual source font</td></tr>
<tr><td>KrutiDev 010</td><td>Legacy font</td><td>Supported legacy character mapping</td></tr>
<tr><td>Mangal</td><td>Unicode-capable font</td><td>Unicode Devanagari</td></tr>
<tr><td>Nirmala UI</td><td>Unicode-capable font</td><td>Unicode Devanagari</td></tr></tbody></table></div><div className="content-prose content-prose--left"><p>See Microsoft documentation for <a href="https://learn.microsoft.com/en-in/typography/font-list/mangal">Mangal</a> and <a href="https://learn.microsoft.com/typography/font-list/nirmala-ui">Nirmala UI</a>. For specifically labelled Nirmala UI documents, use the <Link href="/nirmala-ui-to-krutidev-converter/">Nirmala UI to KrutiDev converter</Link>.</p><p>A font, an encoding and a keyboard layout are different concepts. Verify the required character representation before changing any of them.</p></div>
        </div>
      </section>

      <section
        className="content-block section-dark"
        id="updesh-same-as-krutidev-010"
        aria-labelledby="updesh-same-as-krutidev-010-heading"
      >
        <div className="container">
          <h2
            id="updesh-same-as-krutidev-010-heading"
            className="section-heading"
          >
            Is Updesh the Same as KrutiDev 010?
          </h2>
          <div className="content-prose content-prose--left"><p>In this tool, Updesh conversion calls the same KrutiDev 010 engine as our main forward and reverse converters. There is no separate Updesh mapping in our implementation.</p>
<p>The Updesh font converter does not guarantee compatibility with every UPDES document or another legacy font. Verify the source first.</p></div><div className="content-prose content-prose--left"><p>For general legacy input use the <Link href="/krutidev-to-unicode-converter/">KrutiDev to Unicode converter</Link>. For specifically labelled KrutiDev 10 text, see the <Link href="/krutidev-10-to-unicode-converter/">KrutiDev 10 converter</Link>. For general Unicode input use the <Link href="/">Unicode to KrutiDev converter</Link>.</p></div>
        </div>
      </section>

      <section
        className="content-block section-alt"
        id="who-uses-updesh"
        aria-labelledby="who-uses-updesh-heading"
      >
        <div className="container">
          <h2 id="who-uses-updesh-heading" className="section-heading">
            Who Uses the Updesh Converter and Why
          </h2>
          <h3 className="section-subheading">People Working With Legacy Hindi Documents</h3><div className="content-prose content-prose--left"><p>The Updesh converter can help recover readable Unicode from supported KrutiDev 010 documents. Compare the converted sample against the original before processing a longer file.</p></div>
<h3 className="section-subheading">Administrative Document Users</h3><div className="content-prose content-prose--left"><p>Check the format required by the receiving office. The existence of a government converter does not establish certification of this independent tool.</p></div>
<h3 className="section-subheading">Hindi Typing Practice</h3><div className="content-prose content-prose--left"><p>Check the current official exam notification for the required font, keyboard layout and speed. Do not assume that all exams need the same mapping.</p></div>
<h3 className="section-subheading">Moving Text Into Modern Software</h3><div className="content-prose content-prose--left"><p>Use the Updesh font converter for a supported source, then paste the reviewed Unicode result into your document or message.</p>
<p>For confidential material, consider the temporary history and avoid external sharing. Check the destination's own privacy requirements.</p></div>
        </div>
      </section>

      <section
        className="content-block section-dark"
        id="how-updesh-converter-works"
        aria-labelledby="how-updesh-converter-works-heading"
      >
        <div className="container">
          <h2
            id="how-updesh-converter-works-heading"
            className="section-heading"
          >
            How the Updesh Converter Works
          </h2>
          <div className="content-prose content-prose--left"><p>The Updesh font converter handles supported Unicode Devanagari characters using the shared KrutiDev 010 mapping and sequence rules.</p>
<p>In Unicode, the short-i sign U+093F is stored after its consonant even though it renders to the left. Legacy sequences can require a different order.</p>
<p>The converter adjusts supported character sequences. Compare the output with the original, especially unusual conjuncts or mixed-language input.</p></div><div className="table-wrapper glass-card glass-card--lg glass-card--mt"><table className="data-table compare-table"><thead><tr><th>Input case</th><th>Handling</th></tr></thead><tbody><tr><td>Hindi consonants and vowel signs</td><td>Supported mapping and sequence rules</td></tr>
<tr><td>Halant, conjuncts, reph and nukta</td><td>Test representative samples and inspect output</td></tr>
<tr><td>Mixed Hindi and English</td><td>Latin Remington keys can become Hindi glyphs in reverse mode. Forward punctuation can change.</td></tr>
<tr><td>ZWJ/ZWNJ</td><td>Removed by the Unicode-to-legacy engine</td></tr>
<tr><td>Other legacy encodings</td><td>Not verified; use a mapping specific to the source font</td></tr></tbody></table></div><div className="content-prose content-prose--left"><p>Keep English portions separate when possible. Do not rely on an exact round trip for all punctuation, unsupported characters or shaping sequences.</p>
<p>The Updesh converter is designed for text, not an OCR or document-layout conversion service.</p></div>
        </div>
      </section>

      <section
        className="content-block section-alt"
        id="do-you-need-download"
        aria-labelledby="do-you-need-download-heading"
      >
        <div className="container">
          <h2 id="do-you-need-download-heading" className="section-heading">
            Do You Need to Download the Updesh Converter?
          </h2>
          <div className="content-prose content-prose--left"><p>You can convert text in your browser without installing conversion software. To display legacy output, you may still need the matching font installed.</p></div><div className="content-prose content-prose--left"><p>For that purpose, see the <Link href="/font-download/">KrutiDev font download page</Link>. A font file and a converter are different tools.</p><p>The tool keeps recent conversion snippets in current-page memory. Clear All removes the history. Sharing through WhatsApp or Gmail is an optional separate action.</p></div>
        </div>
      </section>

      <section
        className="content-block section-dark"
        id="updesh-hindi"
        lang="hi"
        dir="ltr"
        aria-labelledby="updesh-hindi-heading"
      >
        <div className="container">
          <h2 id="updesh-hindi-heading" className="section-heading">
            अपडेश फॉन्ट कनवर्टर
          </h2>
          <div className="content-prose content-prose--left"><p>अपडेश से यूनिकोड: KrutiDev 010 का टेक्स्ट बाएँ बॉक्स में पेस्ट करें। सही दिशा चुनें और परिणाम देखकर कॉपी करें।</p>
<p>यूनिकोड से अपडेश: दिशा बदलें और Unicode हिंदी टेक्स्ट पेस्ट करें। Legacy परिणाम देखने के लिए दस्तावेज़ में KrutiDev 010 फ़ॉन्ट लगाएँ।</p>
<p>Updesh se Unicode karne se pehle source font check karein. Galat mapping se text bigad sakta hai.</p></div>
        </div>
      </section>

      <section
        className="content-block section-alt"
        id="common-issues"
        aria-labelledby="common-issues-heading"
      >
        <div className="container">
          <h2 id="common-issues-heading" className="section-heading">Common Issues When Using the Updesh Converter</h2>
          <div className="myth-card-list"><div className="glass-card glass-card--myth"><h3 className="myth-card-title">Output Shows Latin Characters in MS Word</h3><p className="myth-card-text">If legacy output looks like keyboard characters, apply the matching KrutiDev 010 font. If Unicode output is unreadable, check the source font and direction.</p><p className="myth-card-text">Review a short sample rather than assuming every result is correct.</p></div>
<div className="glass-card glass-card--myth"><h3 className="myth-card-title">Scanned PDF Text Does Not Convert</h3><p className="myth-card-text">A scanned PDF contains an image rather than selectable text. Extract text with an OCR tool first, review the extraction, then convert the appropriate encoding.</p><p className="myth-card-text">PDF extraction can also lose character order or formatting. Keep the original document.</p><p>For Word files, copy a small selection rather than uploading the whole document. Review the converted text before restoring paragraph formatting in Word.</p></div>
<div className="glass-card glass-card--myth"><h3 className="myth-card-title">Some Devanagari Sequences Look Wrong</h3><p className="myth-card-text">The Unicode-to-legacy engine removes ZWJ and ZWNJ. These characters can affect shaping; preserve the original and compare the output.</p><p className="myth-card-text">Use a representative test sample before converting a long document.</p></div>
<div className="glass-card glass-card--myth"><h3 className="myth-card-title">Text From Another Legacy Font Looks Garbled</h3><p className="myth-card-text">The Updesh font converter implements the KrutiDev 010 mapping. KrutiDev 055, Chanakya and other legacy fonts are not verified by this mapping. Do not assume compatibility from the label.</p></div></div>
        </div>
      </section>

      <section className="content-block section-dark" id="key-takeaways"><div className="container"><aside id="key-takeaways-block" aria-label="Key takeaways" className="glass-card glass-card--lg"><h2 className="section-heading">Key Takeaways</h2><p>This Updesh font converter supports both directions using the site's KrutiDev 010 mapping. Check the source font, test a small sample and review the result before using it.</p><ul className="quick-answer-list quick-answer-list--stacked"><li>Use a Unicode-capable font for Unicode output or KrutiDev 010 for supported legacy output.</li><li>Keep a copy of the original when mixed-language text, punctuation or unusual shaping is involved.</li><li>Recent conversion snippets stay in page memory; external sharing is optional.</li></ul><p>Verified by <Link href="/about-us/">Akshay Verma</Link>, Software Developer and Hindi Typing Expert.</p></aside></div></section>

      <section className="content-block section-dark" id="related-resources">
        <div className="container">
          <h2 className="section-heading">
            Related Tools <span className="highlight">and Internal Links</span>
          </h2>
          <RelatedTools currentPath={UPDESH_PATH} variant="section" />
        </div>
      </section>

      <section className="content-block section-alt" id="faq">
        <div className="container">
          <h2 className="section-heading">Frequently Asked Questions</h2>
          <div className="faq-accordion"><details className="faq-item"><summary>What is the Updesh font converter?</summary><div className="faq-content faq-content--padded"><p>The Updesh font converter uses the KrutiDev 010 mapping for supported legacy Hindi text and Unicode in both directions.</p></div></details>
<details className="faq-item"><summary>Is Updes the same as Updesh?</summary><div className="faq-content faq-content--padded"><p>Updes and Updesh appear in related searches. This tool uses the KrutiDev 010 mapping, but the names alone do not establish an independent encoding or official equivalence.</p></div></details>
<details className="faq-item"><summary>Is Updesh the same as KrutiDev 010?</summary><div className="faq-content faq-content--padded"><p>This implementation calls our KrutiDev 010 engine. Check the source font; not every document labelled Updesh is necessarily compatible.</p></div></details>
<details className="faq-item"><summary>How do I convert Updesh text to Unicode online?</summary><div className="faq-content faq-content--padded"><p>Select Updesh to Unicode, paste supported legacy text into the left box, review the right box and copy the result.</p></div></details>
<details className="faq-item"><summary>Can I convert Unicode Hindi to Updesh using this tool?</summary><div className="faq-content faq-content--padded"><p>Yes. Switch to Unicode to Updesh, paste Unicode Hindi on the left, review the result and apply KrutiDev 010 in your target document.</p></div></details>
<details className="faq-item"><summary>What is the UPDES NIC font converter?</summary><div className="faq-content faq-content--padded"><p>UPDES is a government-related search target. This independent tool is not the UPDES government service. We could not verify the current official converter's exact mapping.</p></div></details>
<details className="faq-item"><summary>Why does my converted text show as random letters in MS Word?</summary><div className="faq-content faq-content--padded"><p>Legacy output may look like Latin characters until the matching font is applied. If Unicode output looks wrong, check your source font and direction.</p></div></details>
<details className="faq-item"><summary>Do I need to download anything to use this converter?</summary><div className="faq-content faq-content--padded"><p>No conversion software installation is needed. If you need a legacy font for display, use the KrutiDev font download page.</p></div></details>
<details className="faq-item"><summary>Does this Updesh converter work on mobile?</summary><div className="faq-content faq-content--padded"><p>The Updesh converter is browser-based. Desktop and mobile Chromium viewports passed our synthetic tests; compatibility can vary by browser.</p></div></details>
<details className="faq-item"><summary>Is my text sent to a server when I use this tool?</summary><div className="faq-content faq-content--padded"><p>Conversion is processed in the browser. Recent snippets stay in current-page memory. Choosing Gmail or WhatsApp sharing opens an external service with the selected output.</p></div></details></div>
        </div>
      </section>

      <section
        className="content-block section-dark"
        id="references"
        aria-label="References"
      >
        <div className="container">
          <h2 className="section-heading">References</h2>
          <ol className="content-numbered-list"><li><a href="https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-12/">Unicode Standard 17.0, Chapter 12: South and Central Asia</a></li><li><a href="https://learn.microsoft.com/en-in/typography/font-list/mangal">Microsoft Typography: Mangal</a></li><li><a href="https://learn.microsoft.com/typography/font-list/nirmala-ui">Microsoft Typography: Nirmala UI</a></li><li><a href="https://panchayatiraj.up.nic.in/pblc_pg/Translate/translate-krutidev-to-unicode">UP Panchayati Raj KrutiDev 010 to Unicode converter</a> (separate government service, not certification of this tool).</li></ol>
        </div>
      </section>
    </>
  );
}
