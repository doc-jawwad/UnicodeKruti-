import Link from 'next/link';
import { nirmalaUiFaqs, nirmalaUiFaqsHindi, nirmalaUiHowToDescription, nirmalaUiHowToSteps, nirmalaUiMeta } from '@/content/nirmala-ui';
import RelatedTools from '@/components/seo/RelatedTools';
import { externalLinkRel } from '@/lib/seo/external-links';

/** SSR body sections for /nirmala-ui-to-krutidev-converter */
export default function NirmalaUiPageBody() {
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
              <a href="#what-is-nirmala-ui" className="toc-link-item">
                What Is Nirmala UI?
              </a>
              <a href="#how-to-convert" className="toc-link-item">
                How to Convert Nirmala UI to KrutiDev
              </a>
              <a href="#does-font-matter" className="toc-link-item">
                Does the Source Font Matter?
              </a>
              <a href="#who-uses" className="toc-link-item">
                Who Uses This Tool?
              </a>
              <a href="#expert-validation" className="toc-link-item">
                Conversion Method
              </a>
              <a href="#common-errors" className="toc-link-item">
                Common Errors and Fixes
              </a>
              <a href="#faq" className="toc-link-item">
                Frequently Asked Questions
              </a>
            </div>
          </details>
        </div>
      </section>

      <section className="content-block section-alt" id="what-is-nirmala-ui">
        <div className="container">
          <h2 className="section-heading">
            What Is <span className="highlight">Nirmala UI?</span>
          </h2>
          <div className="content-prose content-prose--left">
            <p>
              Nirmala UI is a Microsoft font family with Devanagari support.
              Microsoft lists it among fonts supplied with Windows 10 and 11
              and available in Office applications.
            </p>
            <p>
              Hindi text copied from a website, WhatsApp, Google Docs or Excel
              may use Nirmala UI or another Unicode font. The displayed font
              depends on your application and settings.
            </p>
            <p>
              Nirmala UI displays Hindi text whose characters are represented
              using Unicode. The font controls how those characters look on
              screen; it does not create a separate Nirmala-only text encoding.
            </p>
            <p>
              KrutiDev does not use Unicode. It maps Hindi letters onto ASCII
              positions in its own encoding. That is why you cannot just switch
              the font to KrutiDev in MS Word and expect it to work. A font
              change alone does not convert the underlying character codes.
            </p>
            <p>
              This converter re-encodes supported Unicode Hindi as legacy
              KrutiDev 010. Conversion takes place locally in your browser.
            </p>
          </div>
        </div>
      </section>

      <section
        className="howto-section section-dark"
        id="how-to-convert"
        itemScope
        itemType="https://schema.org/HowTo"
      >
        <div className="container">
          <h2 className="section-heading" itemProp="name">
            How to Convert Nirmala UI to{' '}
            <span className="highlight">KrutiDev</span>
          </h2>
          <p className="section-desc" itemProp="description">
            {nirmalaUiHowToDescription}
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
                <h3 itemProp="name">Copy your Nirmala UI text</h3>
                <p itemProp="text">
                  {nirmalaUiHowToSteps[0].text}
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
                <h3 itemProp="name">Paste into the converter</h3>
                <p itemProp="text">
                  {nirmalaUiHowToSteps[1].text}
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
                <h3 itemProp="name">Copy the KrutiDev 010 output</h3>
                <p itemProp="text">
                  {nirmalaUiHowToSteps[2].text}
                </p>
              </div>
            </div>
          </div>


        </div>
      </section>

      <section className="content-block section-alt" id="does-font-matter">
        <div className="container">
          <h2 className="section-heading">
            Does the Source Font <span className="highlight">Matter?</span>
          </h2>
          <div className="content-prose content-prose--left">
            <p>
              Usually, no. The source font controls how Unicode text looks,
              not which Unicode characters are stored.
            </p>
            <p>
              Nirmala UI, Mangal, Kokila, Arial Unicode MS, Aparajita, and Gargi
              can display Unicode Devanagari. For identical supported Unicode
              Hindi text, the converter receives the same character sequence
              regardless of which font displays it.
            </p>
            <p>
              When the underlying text is Unicode, changing its display font
              changes its appearance, not its character codes.
            </p>
            <p>
              For the Nirmala UI to KrutiDev conversion, paste the text
              rather than changing its font name. The{' '}
              <Link href="/">Unicode to KrutiDev converter</Link> on our homepage
              uses the same 010 mapping.
            </p>
            <p>
              Starting from a Mangal document instead? Use the{' '}
              <Link href="/mangal-to-krutidev-converter/">
                Mangal to KrutiDev converter
              </Link>.
            </p>
          </div>

          <div className="table-wrapper glass-card glass-card--lg glass-card--mt">
            <table className="data-table compare-table">
              <caption className="screen-reader-text">
                Which fonts convert on this Nirmala UI to KrutiDev tool
              </caption>
              <thead>
                <tr>
                  <th scope="col">Font</th>
                  <th scope="col">Type</th>
                  <th scope="col">Converts Here?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Nirmala UI</strong>
                  </td>
                  <td>Unicode — Microsoft font family</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td>
                    <strong>Mangal</strong>
                  </td>
                  <td>Unicode Devanagari font</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td>
                    <strong>Kokila</strong>
                  </td>
                  <td>Unicode Devanagari font</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td>
                    <strong>Arial Unicode MS</strong>
                  </td>
                  <td>Unicode font; installation varies</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td>
                    <strong>Aparajita</strong>
                  </td>
                  <td>Unicode</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td>
                    <strong>KrutiDev</strong>
                  </td>
                  <td>Non-Unicode — ASCII-based</td>
                  <td>
                    Use{' '}
                    <Link href="/krutidev-to-unicode-converter/">
                      reverse tool
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Devlys</strong>
                  </td>
                  <td>Non-Unicode — ASCII-based</td>
                  <td>Different encoding</td>
                </tr>
                <tr>
                  <td>
                    <strong>Chanakya</strong>
                  </td>
                  <td>Non-Unicode — ASCII-based</td>
                  <td>Different encoding</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="content-prose content-prose--left glass-card glass-card--lg glass-card--mt">
            <p>
              <strong>Simple check:</strong> if pasted Hindi remains readable in
              a Unicode-aware app without the legacy font installed, that is a
              useful clue it is Unicode. If unsure, test a short sample first.
            </p>
          </div>
        </div>
      </section>

      <section className="content-block section-dark" id="who-uses">
        <div className="container">
          <h2 className="section-heading">
            Who Uses <span className="highlight">This Tool?</span>
          </h2>

          <h3 className="section-subheading">
            Government typists and Rajbhasha officials
          </h3>
          <div className="content-prose content-prose--left">
            <p>
              Some older office templates and publishing systems require legacy
              KrutiDev text. Check the specific recipient's required encoding
              before converting a document.
            </p>
            <p>
              For supported Updesh-labelled text, see the{' '}
              <Link href="/updesh-converter/">Updesh converter</Link>. For other
              Unicode sources, use the{' '}
              <Link href="/">Unicode to KrutiDev converter</Link> on the homepage.
            </p>
          </div>

          <h3 className="section-subheading">
            CPCT and UPSSSC exam candidates
          </h3>
          <div className="content-prose content-prose--left">
            <p>
              The official{' '}
              <Link href="https://cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/PDF/CPCT_Rule_book_new1.2.pdf">
                CPCT rule book (section 1.4)
              </Link>{' '}specifies Unicode Hindi typing using Remington (GAIL)
              or InScript. This tool produces legacy KrutiDev output, not the
              Unicode input required for CPCT.
            </p>
            <p>
              For UPSSSC or RPSC typing tests, check the official notice for
              your specific recruitment before choosing a font or keyboard.
              This converter does not simulate exam software.
            </p>
            <p>
              Need KrutiDev 10 for legacy practice material? Use the{' '}
              <Link href="/unicode-to-krutidev-10-converter/">
                Unicode to KrutiDev 10 converter
              </Link>. To read supported legacy practice files in Unicode, use the{' '}
              <Link href="/krutidev-to-unicode-converter/">
                KrutiDev 010 to Unicode
              </Link>{' '}page.
            </p>
          </div>

          <h3 className="section-subheading">
            DTP operators and Hindi publishers
          </h3>
          <div className="content-prose content-prose--left">
            <p>
              Some legacy PageMaker and CorelDRAW workflows still request
              KrutiDev 010 text. Confirm the recipient's required encoding before
              converting; this tool changes supported Unicode Hindi into that
              legacy format.
            </p>
          </div>

          <h3 className="section-subheading">MS Word and Excel users</h3>
          <div className="content-prose content-prose--left">
            <p>
              If your Word or Excel document uses Nirmala UI for Unicode Hindi,
              copy the text into this tool. Paste the result back, apply KrutiDev
              010, and check the text and formatting.
            </p>
          </div>
        </div>
      </section>

      <section className="content-block section-alt" id="expert-validation">
        <div className="container">
          <h2 className="section-heading">
            Conversion <span className="highlight">Method</span>
          </h2>
          <div className="content-prose content-prose--left">
            <p>
              The shared 010 engine handles supported Hindi sequences, including
              matras and conjuncts. Try a short sample first and compare the
              result with the original document.
            </p>
          </div>

        </div>
      </section>

      <section className="content-block section-dark" id="common-errors">
        <div className="container">
          <h2 className="section-heading">
            Common Errors and <span className="highlight">Fixes</span>
          </h2>

          <div className="myth-card-list">
            <div className="glass-card glass-card--myth">
              <h3 className="myth-card-title">
                Output shows random English letters in MS Word
              </h3>
              <p className="myth-card-text">
                You pasted the converted text but did not apply the KrutiDev 010
                font. Select all pasted text in Word, open the font dropdown, and
                choose KrutiDev 010. The Hindi will appear correctly. Need the
                file?{' '}
                <Link href="/font-download/">Download KrutiDev 010</Link>.
              </p>
            </div>

            <div className="glass-card glass-card--myth glass-card--myth-mid">
              <h3 className="myth-card-title">
                Half-letters or matras look broken
              </h3>
              <p className="myth-card-text">
                Your source may include joining characters or unusual sequences.
                Try a short freshly typed Unicode sample and compare it with the
                original. Check the result before using it.
              </p>
            </div>

            <div className="glass-card glass-card--myth glass-card--myth-deep">
              <h3 className="myth-card-title">
                Conjuncts like क्ष or ज्ञ are wrong
              </h3>
              <p className="myth-card-text">
                KrutiDev to Nirmala UI is the reverse direction. If your
                input looks like Latin letters or symbols rather than Hindi,
                it may already use a legacy encoding. This page converts
                Unicode Hindi to KrutiDev, so use the{' '}
                <Link href="/krutidev-to-unicode-converter/">
                  KrutiDev to Unicode Converter
                </Link>{' '}for supported KrutiDev 010/10 input. Devlys and
                Chanakya use different mappings and are not guaranteed here.
              </p>
            </div>

            <div className="glass-card glass-card--myth">
              <h3 className="myth-card-title">PDF text pastes as symbols</h3>
              <p className="myth-card-text">
                A scanned PDF may have no selectable text. Use OCR if needed,
                check the extracted Hindi, then paste it here. Text-based PDFs
                can also have broken character mappings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-block section-alt" id="faq">
        <div className="container">
          <h2 className="section-heading">Frequently Asked Questions</h2>
          <div className="faq-accordion" style={{ maxWidth: 900, margin: '2rem auto 0' }}>
            {nirmalaUiFaqs.map((faq) => (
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
        className="content-block section-alt"
        id="faq-hindi"
        lang="hi"
        dir="ltr"
        aria-label="Section in Hindi"
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="container">
          <h2 className="section-heading">
            अक्सर पूछे जाने वाले{' '}
            <span className="highlight">सवाल</span>
          </h2>
          <div className="faq-accordion" style={{ maxWidth: 900, margin: '2rem auto 0' }}>
            {nirmalaUiFaqsHindi.map((faq) => (
              <details
                className="faq-item"
                key={faq.question}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <summary itemProp="name">
                  <span lang="hi" dir="ltr">
                    {faq.question}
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
                      {faq.answer}
                    </span>
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="content-block section-dark" id="key-facts">
        <div className="container">
          <aside
            id="key-takeaways"
            aria-label="Key facts"
            className="glass-card glass-card--lg"
          >
            <h2 className="section-heading" style={{ marginBottom: '1.25rem' }}>
              Key Facts
            </h2>
            <ul className="quick-answer-list quick-answer-list--stacked">
              <li>
                Microsoft lists Nirmala UI for Windows 10 and Windows 11
                (Source:{' '}
                <a
                  href="https://learn.microsoft.com/en-us/typography/font-list/nirmala-ui"
                  target="_blank"
                  rel={externalLinkRel(
                    'https://learn.microsoft.com/en-us/typography/font-list/nirmala-ui'
                  )}
                >
                  Microsoft Typography
                </a>
                )
              </li>
              <li>
                The main Devanagari Unicode block spans U+0900 to U+097F
                (Source:{' '}
                <a
                  href="https://www.unicode.org/Public/18.0.0/charts/nameslist/0900/"
                  target="_blank"
                  rel={externalLinkRel(
                    'https://www.unicode.org/Public/18.0.0/charts/nameslist/0900/'
                  )}
                >
                  Unicode Consortium, Unicode 18.0 Devanagari
                </a>
                )
              </li>
              <li>
                CPCT specifies Unicode Hindi typing with Remington (GAIL) or
                InScript. Check the relevant recruitment notice for other exams.
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="content-block section-alt" id="related-resources">
        <div className="container">
          <h2 className="section-heading">
            Related Tools <span className="highlight">and Resources</span>
          </h2>
          <p className="section-desc">
            Use the Nirmala UI to KrutiDev converter for supported legacy Hindi
            output. Check the required encoding before choosing a related tool.
          </p>
          <RelatedTools currentPath={nirmalaUiMeta.path} variant="section" />
        </div>
      </section>

      <section
        className="content-block section-dark"
        id="references"
        aria-label="References"
      >
        <div className="container">
          <h2 className="section-heading">References</h2>
          <ol className="content-numbered-list">
            <li>
              Unicode 18.0 Devanagari names list. Unicode Consortium.{' '}
              <a
                href="https://www.unicode.org/Public/18.0.0/charts/nameslist/0900/"
                target="_blank"
                rel={externalLinkRel('https://www.unicode.org/Public/18.0.0/charts/nameslist/0900/')}
              >
                unicode.org/Public/18.0.0/charts/nameslist/0900/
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
              Microsoft Typography. Nirmala UI — Devanagari UI font for Windows.{' '}
              <a
                href="https://learn.microsoft.com/en-us/typography/font-list/nirmala-ui"
                target="_blank"
                rel={externalLinkRel(
                  'https://learn.microsoft.com/en-us/typography/font-list/nirmala-ui'
                )}
              >
                learn.microsoft.com/typography/font-list/nirmala-ui
              </a>
            </li>
            <li>
              Bureau of Indian Standards. IS 16652: Hindi Keyboard Layout
              (InScript).{' '}
              <a
                href="https://www.bis.gov.in"
                target="_blank"
                rel={externalLinkRel('https://www.bis.gov.in')}
              >
                bis.gov.in
              </a>
            </li>
            <li>
              CPCT rulebook, section 1.4. Madhya Pradesh Agency for Promotion
              of Information Technology.{' '}
              <a href="https://cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/PDF/CPCT_Rule_book_new1.2.pdf" target="_blank"
                rel={externalLinkRel('https://cpct.mp.gov.in/per/g01/pub/1172/ASM/WebPortal/1/PDF/CPCT_Rule_book_new1.2.pdf')}>
                CPCT rulebook (PDF)
              </a>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
