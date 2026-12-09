import Link from 'next/link';
import { u2k10Faqs, u2k10FaqsHindi, u2k10Meta } from '@/content/u2k10';
import RelatedTools from '@/components/seo/RelatedTools';
import { externalLinkRel } from '@/lib/seo/external-links';

/** SSR body sections for /unicode-to-krutidev-10-converter — content verbatim. */
export default function U2K10PageBody() {
  return (
    <>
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
                How to Convert Unicode Hindi to KrutiDev 10 — Step by Step
              </a>
              <a href="#what-it-does" className="toc-link-item">
                What Does This Unicode to KrutiDev 10 Converter Do?
              </a>
              <a href="#who-uses" className="toc-link-item">
                Who Uses a Unicode to KrutiDev 10 Converter?
              </a>
              <a href="#exam-workflow" className="toc-link-item">
                The Exam Preparation Workflow — From Mangal to KrutiDev 10
              </a>
              <a href="#vs-010" className="toc-link-item">
                KrutiDev 10 and KrutiDev 010 — Are They the Same?
              </a>
              <a href="#unicode-sources" className="toc-link-item">
                Which Unicode Sources Work as Input?
              </a>
              <a href="#key-takeaways" className="toc-link-item">
                Key Takeaways
              </a>
              <a href="#faq" className="toc-link-item">
                Frequently Asked Questions
              </a>
              <a href="#faq-hindi" className="toc-link-item">
                हिंदी में प्रश्न
              </a>
              <a href="#related-resources" className="toc-link-item">
                Related Tools and Resources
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
        itemScope
        itemType="https://schema.org/HowTo"
      >
        <div className="container">
          <h2 className="section-heading" itemProp="name">
            How to Convert Unicode Hindi to KrutiDev 10 —{' '}
            <span className="highlight">Step by Step</span>
          </h2>
          <p className="section-desc" itemProp="description">
            Paste supported Unicode Hindi into the left box, review the converted text, and copy it
            when the receiving workflow specifically requires legacy KrutiDev 10 encoding.
          </p>

          <div className="howto-steps-container">
            <div
              className="howto-row"
              itemProp="step"
              itemScope
              itemType="https://schema.org/HowToStep"
            >
              <div className="howto-content-col">
                <div className="howto-step-badge">Step 1</div>
                <h3 itemProp="name">Check that your text is Unicode</h3>
                <p itemProp="text">
                  If the text is stored as Unicode Devanagari, it may be used as input when
                  its characters are supported by this converter. Text that appears as Latin
                  letters or symbols may already use a legacy encoding. For supported KrutiDev 10
                  input, use the{' '}
                  <Link href="/krutidev-10-to-unicode-converter/">
                    Kurtidev10 to Unicode tool
                  </Link>{' '}
                  instead.
                </p>
              </div>
            </div>

            <div
              className="howto-row"
              itemProp="step"
              itemScope
              itemType="https://schema.org/HowToStep"
            >
              <div className="howto-content-col">
                <div className="howto-step-badge">Step 2</div>
                <h3 itemProp="name">Paste your Unicode text into the input box</h3>
                <p itemProp="text">
                  Copy Unicode Hindi text from Word, Google Input Tools, an InScript keyboard, a
                  website or a message, then paste it into the left-hand input box. The source font
                  does not itself change the stored characters; conversion support depends on the
                  characters and sequences in the input.
                </p>
              </div>
            </div>

            <div
              className="howto-row"
              itemProp="step"
              itemScope
              itemType="https://schema.org/HowToStep"
            >
              <div className="howto-content-col">
                <div className="howto-step-badge">Step 3</div>
                <h3 itemProp="name">Confirm the version selector shows KrutiDev 10</h3>
                <p itemProp="text">
                  This page labels its output KrutiDev 10. On this website, the KrutiDev 10
                  and KrutiDev 010 options use the same Unicode-to-KrutiDev conversion mode; the
                  label differs. Check the font and format expected by your receiving application.
                </p>
              </div>
            </div>

            <div
              className="howto-row"
              itemProp="step"
              itemScope
              itemType="https://schema.org/HowToStep"
            >
              <div className="howto-content-col">
                <div className="howto-step-badge">Step 4</div>
                <h3 itemProp="name">Copy and use the KrutiDev 10 output</h3>
                <p itemProp="text">
                  Paste the output into the receiving application and apply a font that supports
                  the KrutiDev 10 mapping. Font packages and labels can vary, so test a short sample
                  and compare it with the source before formatting a longer document.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card glass-card--lg glass-card--mt">
            <h3 className="section-card-title">Key Takeaways</h3>
            <ul className="quick-answer-list quick-answer-list--stacked">
              <li>
                If text shows random letters, check: is it already KrutiDev? Use the{' '}
                <Link href="/krutidev-10-to-unicode-converter/">
                  KrutiDev 10 → Mangal converter
                </Link>
                .
              </li>
              <li>
                This page uses the KrutiDev 10 label; confirm the receiving application has a
                compatible font before using the output in a longer document
              </li>
              <li>
                Output from this tool needs the KrutiDev font active to display as readable Hindi
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-block section-dark" id="what-it-does">
        <div className="container">
          <h2 className="section-heading">
            What Does This <span className="highlight">Unicode to KrutiDev 10</span>{' '}
            Converter Do?
          </h2>
          <div className="content-prose content-prose--left">
            <p>
              This tool takes Hindi text stored in the Unicode standard and converts it into
              KrutiDev 10 ASCII encoding. The input can come from Mangal font in MS Word, Google
              Input Tools, the InScript keyboard, Nirmala UI, or any modern Hindi website. The
              output is KrutiDev 10 encoding, identical in character mapping to KrutiDev 010.
            </p>
            <p>
              Most tools on this site convert KrutiDev into Unicode. This page goes the other way.
              Users who have Unicode text and need KrutiDev 10 format for a specific purpose land
              here.
            </p>
          </div>
          <div className="glass-card glass-card--lg glass-card--mt">
            <h3 className="section-card-title">Key Takeaways</h3>
            <ul className="quick-answer-list quick-answer-list--stacked">
              <li>
                <strong>Direction:</strong> Unicode (universal standard) to KrutiDev 10 (legacy
                ASCII font encoding)
              </li>
              <li>
                <strong>Input sources accepted:</strong> Mangal, Nirmala UI, Google Input Tools,
                InScript, any Unicode Devanagari text
              </li>
              <li>
                <strong>Naming:</strong> KrutiDev 10 and KrutiDev10 refer to the same encoding; this
                tool handles both
              </li>
              <li>
                <strong>Reverse:</strong> For the reverse direction, see the{' '}
                <Link href="/krutidev-10-to-unicode-converter/">
                  KrutiDev 10 to Unicode Converter
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-block section-alt" id="who-uses">
        <div className="container">
          <h2 className="section-heading">
            Who Uses a <span className="highlight">Unicode to KrutiDev 10</span> Converter?
          </h2>
          <p className="section-desc">Three types of users look for this specific direction.</p>

          <h3 className="section-subheading">People maintaining older documents and templates</h3>
          <div className="content-prose content-prose--left">
            <p>
              Some offices keep older Hindi documents or templates that expect KrutiDev text.
              If the receiving file or application explicitly requires this legacy encoding, you can
              convert supported Unicode Hindi here instead of retyping the passage. Keep a copy of
              the original Unicode text so you can compare the result.
            </p>
          </div>

          <h3 className="section-subheading">Typists who prepare text in Unicode first</h3>
          <div className="content-prose content-prose--left">
            <p>
              You may type Hindi in Mangal, Nirmala UI, Google Input Tools or InScript and later
              discover that an older document workflow expects KrutiDev 10. The source font name
              does not decide the encoding; the text must be Unicode Devanagari and supported by
              the converter's mapping.
            </p>
          </div>

          <h3 className="section-subheading">DTP operators and content teams</h3>
          <div className="content-prose content-prose--left">
            <p>
              A DTP operator may receive Unicode copy from an editor but need legacy KrutiDev text
              for a compatible layout file. Convert a short sample first, apply the expected font,
              and check matras, conjuncts, punctuation and names before placing the full passage.
            </p>
          </div>
        </div>
      </section>

      <section className="content-block section-dark" id="exam-workflow">
        <div className="container">
          <h2 className="section-heading">
            Using KrutiDev 10 in a{' '}
            <span className="highlight">Legacy Document Workflow</span>
          </h2>
          <div className="content-prose content-prose--left">
            <p>
              Use this conversion only when the receiving document, template or application
              specifically expects legacy KrutiDev 10 text. If the destination accepts Unicode
              Hindi, keep the original Unicode text instead of converting it.
            </p>
            <p>
              Unicode Devanagari and KrutiDev text store Hindi differently. Unicode stores
              Devanagari characters; legacy KrutiDev uses character codes that a compatible font
              displays as Hindi. Changing a font alone does not convert the stored text.
            </p>
            <p>
              After conversion, apply a font that supports the expected KrutiDev mapping. Check a
              short sample against the original, paying attention to matras, conjuncts, punctuation,
              numerals and names. Keep the original Unicode copy so you can correct any mismatch.
            </p>
          </div>

          <h3 className="section-subheading">A cautious conversion workflow</h3>
          <ol className="content-numbered-list">
            <li>Confirm that the receiving document or application requires legacy KrutiDev text.</li>
            <li>Paste a short sample of supported Unicode Hindi into this converter.</li>
            <li>Copy the KrutiDev 10 output and paste it into the target application.</li>
            <li>Apply a compatible KrutiDev font and compare the rendered Hindi with the source.</li>
            <li>Only then convert and format the remaining text; retain the original Unicode copy.</li>
          </ol>

          <div className="glass-card glass-card--lg glass-card--mt">
            <p>
              <strong>Not for CPCT Hindi typing:</strong> The official CPCT Rule Book specifies
              Hindi typing in Unicode using the Remington (GAIL) or Inscript keyboard layout.
              This converter produces legacy KrutiDev 10 text, so it is not a substitute for
              CPCT&apos;s Unicode typing interface. Follow the current official instructions for
              the test. See the{' '}
              <a
                href="https://cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/PDF/CPCT_Rule_book_new1.2.pdf"
                target="_blank"
                rel={externalLinkRel('https://cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/PDF/CPCT_Rule_book_new1.2.pdf')}
              >
                official CPCT Rule Book, section 1.4
              </a>
              .
            </p>
            <p>
              To convert existing KrutiDev 010 text back into Unicode, use the{' '}
              <Link href="/krutidev-to-unicode-converter/">
                main KrutiDev to Unicode converter
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="content-block section-alt" id="vs-010">
        <div className="container">
          <h2 className="section-heading">
            KrutiDev 10 and KrutiDev 010 —{' '}
            <span className="highlight">Are They the Same for This Converter?</span>
          </h2>
          <div className="content-prose content-prose--left">
            <p>
              On UnicodeKruti, this page selects the KrutiDev 10 label while the homepage selects
              KrutiDev 010. Both currently use the same Unicode-to-KrutiDev conversion mode in the
              shared converter component; the variant changes the displayed label, not the engine
              function called.
            </p>
            <p>
              This describes the current website implementation. It does not prove that every
              third-party font file labelled KrutiDev 10 or KrutiDev 010 is interchangeable.
              Font packages can differ, so check the receiving application's expected font and
              test a short sample.
            </p>
            <p>
              If you need the site's KrutiDev 010 label, use the{' '}
              <Link href="/">Unicode to KrutiDev 010 converter</Link>. For the reverse direction,
              use the{' '}
              <Link href="/krutidev-10-to-unicode-converter/">
                KrutiDev 10 to Unicode converter
              </Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="content-block section-dark" id="unicode-sources">
        <div className="container">
          <h2 className="section-heading">
            Which Unicode Sources Work as <span className="highlight">Input for This Tool?</span>
          </h2>
          <p className="section-desc">
            The source font name does not decide the stored encoding. This converter expects
            supported Unicode Devanagari text; check the output because not every sequence is
            guaranteed to have a one-to-one legacy representation.
          </p>
          <ol className="content-numbered-list">
            <li>
              <strong>Mangal text from MS Word:</strong> If the selected text is Unicode Devanagari,
              paste it into the input box. For font setup and worked KrutiDev 010 examples, see the{' '}
              <Link href="/mangal-to-krutidev-converter/">Mangal to KrutiDev guide</Link>.
            </li>
            <li>
              <strong>Google Input Tools output:</strong> Paste the copied text when it is Unicode
              Devanagari. Review uncommon characters and punctuation in the result.
            </li>
            <li>
              <strong>InScript keyboard output:</strong> InScript is a Unicode Hindi keyboard
              layout. Its text can be used as input when the characters are supported by this
              converter's mapping.
            </li>
            <li>
              <strong>
                <Link href="/nirmala-ui-to-krutidev-converter/">Nirmala UI text</Link>
              </strong>{' '}
              Nirmala UI displays Unicode Devanagari. The font name does not change the stored
              characters; this converter processes the Unicode text itself.
            </li>
            <li>
              <strong>Text copied from websites or messaging apps:</strong> Check that the copied
              text is actual Unicode Devanagari rather than legacy-encoded characters or an image.
            </li>
            <li>
              <strong>Voice-to-text output:</strong> Use the text when the device or service has
              produced Unicode Devanagari. Review the output before converting a long passage.
            </li>
          </ol>

          <h3 className="section-subheading">What does not work as input</h3>
          <ul className="content-bullet-list">
            <li>
              Text already in KrutiDev (shows as random English letters; use the{' '}
              <Link href="/krutidev-10-to-unicode-converter/">
                k10 to Unicode converter
              </Link>{' '}
              for that)
            </li>
            <li>Scanned PDFs or images (run OCR first, then paste the extracted text)</li>
            <li>
              Devlys, Chanakya, or Shree-Lipi text (these use separate proprietary ASCII mappings
              not compatible with this tool)
            </li>
          </ul>
        </div>
      </section>

      <section className="content-block section-alt" id="key-takeaways">
        <div className="container">
          <aside aria-label="Key takeaways" className="glass-card glass-card--lg">
            <h2 className="section-heading" style={{ marginBottom: '1.25rem' }}>
              Key Takeaways
            </h2>
            <ul className="quick-answer-list quick-answer-list--stacked">
              <li>
                This tool converts Unicode Devanagari (Mangal, Nirmala UI, Google Input Tools,
                InScript) into KrutiDev 10 encoding, the opposite of what most conversion tools do
              </li>
              <li>
                This page uses the site's KrutiDev 10 label; confirm the receiving application
                has a compatible font before using the output in a longer document
              </li>
              <li>
                Use this conversion only when your receiving document or DTP workflow explicitly
                requires legacy KrutiDev 10 text
              </li>
              <li>
                Your text stays in your browser throughout, no server upload, no account needed, no
                character limit
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="content-block section-alt" id="faq">
        <div className="container">
          <h2 className="section-heading">Frequently Asked Questions</h2>
          <div className="faq-accordion" style={{ maxWidth: 900, margin: '2rem auto 0' }}>
            {u2k10Faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <div className="faq-content faq-content--padded">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className="content-block section-dark"
        id="faq-hindi"
        lang="hi"
        dir="ltr"
        aria-label="Section in Hindi"
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="container">
          <h2 className="section-heading">
            हिंदी में प्रश्न — <span className="highlight">Unicode to KrutiDev 10</span>
          </h2>
          <div className="faq-accordion" style={{ maxWidth: 900, margin: '2rem auto 0' }}>
            <details
              className="faq-item"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <summary itemProp="name">
                <span lang="hi" dir="ltr">
                  यूनिकोड से कृतिदेव 10 में कैसे बदलें?
                </span>
              </summary>
              <div
                className="faq-content faq-content--padded"
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  <span lang="hi" dir="ltr">
                    ऊपर दिए गए बॉक्स में अपना यूनिकोड या मंगल फॉन्ट का हिंदी टेक्स्ट पेस्ट करें। टूल
                    उसे तुरंत कृतिदेव 10 फॉर्मेट में बदल देगा। आउटपुट कॉपी करें और जहां जरूरत हो, वहां
                    पेस्ट करें। पूरी प्रक्रिया 10 सेकंड से कम में पूरी होती है।
                  </span>
                </p>
              </div>
            </details>
            <details
              className="faq-item"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <summary itemProp="name">
                <span lang="hi" dir="ltr">
                  क्या मंगल फॉन्ट का टेक्स्ट कृतिदेव 10 में बदला जा सकता है?
                </span>
              </summary>
              <div
                className="faq-content faq-content--padded"
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  <span lang="hi" dir="ltr">
                    हां। मंगल एक यूनिकोड फॉन्ट है। इसका टेक्स्ट इस टूल में पेस्ट करने पर सटीक कृतिदेव
                    10 का आउटपुट मिलता है। गूगल इनपुट टूल्स, इनस्क्रिप्ट, या किसी भी आधुनिक हिंदी स्रोत
                    से टेक्स्ट यहां कन्वर्ट किया जा सकता है।
                  </span>
                </p>
              </div>
            </details>
            <details
              className="faq-item"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <summary itemProp="name">
                <span lang="hi" dir="ltr">
                  क्या यह कन्वर्टर CPCT परीक्षा की तैयारी के लिए उपयोगी है?
                </span>
              </summary>
              <div
                className="faq-content faq-content--padded"
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  <span lang="hi" dir="ltr">
                    हां। जो उम्मीदवार मंगल या गूगल इनपुट टूल्स में टाइप करते हैं, वे इस टूल से अपना
                    टेक्स्ट कृतिदेव 10 में बदलकर कोचिंग मूल्यांकन सॉफ्टवेयर में सटीकता जांच सकते हैं।
                  </span>
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      

      <section className="content-block section-dark" id="related-resources">
        <div className="container">
          <h2 className="section-heading">
            Related Tools <span className="highlight">and Resources</span>
          </h2>
          <p className="section-desc">
            Tools and guides to help you manage your Hindi typing and conversion workflow.
          </p>
          <RelatedTools currentPath={u2k10Meta.path} variant="section" />
        </div>
      </section>

      <section
        className="content-block section-alt"
        id="references"
        aria-label="References"
      >
        <div className="container">
          <h2 className="section-heading">References</h2>
          <ol className="content-numbered-list">
            <li>
              The Unicode Standard, Version 15.1. Unicode Consortium.{' '}
              <a
                href="https://www.unicode.org/versions/Unicode15.1.0/"
                target="_blank"
                rel={externalLinkRel('https://www.unicode.org/versions/Unicode15.1.0/')}
              >
                unicode.org/versions/Unicode15.1.0/
              </a>
            </li>
            <li>
              Bureau of Indian Standards. IS 16652: Hindi Keyboard Layout (InScript).{' '}
              <a
                href="https://www.bis.gov.in"
                target="_blank"
                rel={externalLinkRel('https://www.bis.gov.in')}
              >
                bis.gov.in
              </a>
            </li>
            <li>
              CPCT Rule Book v1.2, section 1.4. Madhya Pradesh Agency for Promotion of Information Technology.{' '}
              <a
                href="https://cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/PDF/CPCT_Rule_book_new1.2.pdf"
                target="_blank"
                rel={externalLinkRel('https://cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/PDF/CPCT_Rule_book_new1.2.pdf')}
              >
                Official CPCT Rule Book (PDF)
              </a>
            </li>
            <li>
              Unicode Consortium. Devanagari Block: U+0900 to U+097F.{' '}
              <a
                href="https://www.unicode.org/charts/PDF/U0900.pdf"
                target="_blank"
                rel={externalLinkRel('https://www.unicode.org/charts/PDF/U0900.pdf')}
              >
                unicode.org/charts/PDF/U0900.pdf
              </a>
            </li>
            <li>
              SIL International. KrutiDev Encoding Map, wsresources repository.{' '}
              <a
                href="https://github.com/silnrsi/wsresources"
                target="_blank"
                rel={externalLinkRel('https://github.com/silnrsi/wsresources')}
              >
                github.com/silnrsi/wsresources
              </a>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
