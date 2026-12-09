export const u2k10Meta = {
  title: 'KrutiDev 10 Legacy Text Converter',
  description:
    'Use legacy KrutiDev 10 only when an older Hindi document or DTP workflow requires it. Convert supported Unicode text and test the output with a compatible font.',
  path: '/unicode-to-krutidev-10-converter',
  datePublished: '2026-07-27',
  dateModified: '2026-12-09',
};

/** Longer SoftwareApplication description for JSON-LD. */
export const u2k10AppDescription =
  'Browser-based utility for converting supported Unicode Devanagari into legacy KrutiDev 10 text when an existing document or DTP workflow explicitly requires that encoding.';

export const u2k10WebPageDescription =
  'Guidance for checking when legacy KrutiDev 10 text is needed in older Hindi documents and DTP workflows. Includes a browser-based converter for supported Unicode input and steps to review output with a compatible font.';

export const u2k10HowToDescription =
  'A cautious workflow for checking the receiving format, converting a short Unicode sample and testing KrutiDev 10 output in the destination application.';

export const u2k10AlternateNames = [
  'KrutiDev 10 Legacy Document Tool',
  'KrutiDev 10 DTP Workflow Tool',
] as const;

export const u2k10Toc = [
  { id: 'about-the-tool', label: 'About this tool' },
  { id: 'how-to-use', label: 'Check and Prepare KrutiDev 10 Text for a Legacy Document' },
  { id: 'what-it-does', label: 'When Does a Document Need KrutiDev 10?' },
  { id: 'who-uses', label: 'Who Still Uses KrutiDev 10 Legacy Text?' },
  { id: 'exam-workflow', label: 'Using KrutiDev 10 in a Legacy Document Workflow' },
  { id: 'vs-010', label: 'KrutiDev 10 and KrutiDev 010 — Are They the Same?' },
  { id: 'unicode-sources', label: 'Which Unicode Sources Work as Input?' },
  { id: 'key-takeaways', label: 'Key Takeaways' },
  { id: 'faq', label: 'Frequently Asked Questions' },
  { id: 'faq-hindi', label: 'हिंदी में प्रश्न' },
  { id: 'related-resources', label: 'Related Tools and Resources' },
  { id: 'references', label: 'References' },
];

/** HowTo steps — must match visible #how-to-use in U2K10PageBody.tsx */
export const u2k10HowToSteps = [
  {
    name: 'Confirm the destination requires legacy text',
    text: 'Check the receiving document or application before converting. If it accepts Unicode Hindi, keep the original text. If it specifically requires KrutiDev 10, continue with a short sample.',
  },
  {
    name: 'Keep an original copy of the Unicode source',
    text: 'Copy supported Unicode Devanagari from the source application and retain an unchanged copy for comparison. The font name alone does not determine the stored encoding.',
  },
  {
    name: 'Convert a short sample and check the label',
    text: 'Paste a short sample into the tool. This page labels the output KrutiDev 10; on this website, KrutiDev 10 and 010 use the same conversion mode. Confirm the destination’s expected font and format before converting a longer document.',
  },
  {
    name: 'Test the sample in the receiving application',
    text: 'Paste the output into the destination and apply a compatible KrutiDev font. Compare matras, conjuncts, punctuation, numerals and names against the original before converting a longer document.',
  },
];

export const u2k10Faqs = [
  {
    question:
      'How do I convert Unicode Hindi text for a legacy document?',
    answer:
      'Paste supported Unicode Devanagari text into the input box. The tool creates KrutiDev 10 output in your browser. Copy the result, apply a compatible KrutiDev font in the receiving application, and check a short sample against the original before using it in a longer document.',
  },
  {
    question: 'Does this website use a different conversion mapping for KrutiDev 10 and KrutiDev 010?',
    answer:
      'No. In the current UnicodeKruti implementation, both labels use the same Unicode-to-KrutiDev conversion mode; this page displays the KrutiDev 10 label. That describes this website’s converter, not every third-party font file. Check that your receiving application has a compatible font.',
  },
  {
    question: 'Should every Unicode Hindi document be converted to KrutiDev 10?',
    answer:
      'No. Convert only when the receiving document or application explicitly requires legacy KrutiDev text. If the destination accepts Unicode Hindi, keep the original Unicode text instead.',
  },
  {
    question: 'Does the font used to type Hindi affect conversion?',
    answer:
      'The source font name does not determine the stored text. This converter expects supported Unicode Devanagari characters; it does not convert text that is already encoded with an unrelated legacy font mapping. Review the result for uncommon conjuncts, joiner sequences, punctuation and mixed-script text.',
  },
  {
    question: 'How do I know if my text is Unicode or KrutiDev before converting?',
    answer:
      'Hindi text that displays as Devanagari without relying on a legacy font is usually Unicode. Text that appears as Latin letters or symbols may already be legacy-encoded. For supported KrutiDev 10 text that needs to become Unicode, use the Kurtidev10 to Unicode tool at unicodekruti.com/krutidev-10-to-unicode-converter.',
  },
  {
    question: 'Can I use this KrutiDev 10 legacy-text tool on Android or iPhone?',
    answer:
      'The tool runs in a web browser and does not require an app installation or account. Browser behaviour can vary by device; check the copied output and test a short sample in the receiving application before using it in a longer document.',
  },
  {
    question: 'Does the tool handle matras and half-characters?',
    answer:
      'The converter includes mapping rules for selected matras and halant-based combinations. The available regression fixtures cover examples, not every possible Devanagari sequence. Review output carefully, particularly for uncommon conjuncts, ZWJ-based sequences and punctuation.',
  },
  {
    question:
      'What is the difference between Unicode to KrutiDev 10 and Unicode to KrutiDev 010 conversion?',
    answer:
      'This page uses the KrutiDev 10 label. The homepage tool uses the KrutiDev 010 label, but both currently call the same Unicode-to-KrutiDev conversion mode. Choose the page that matches the label or workflow you need, and confirm the target application supports the resulting legacy text.',
  },
  {
    question: 'Can I use KrutiDev 10 output for CPCT Hindi typing?',
    answer:
      'No. The official CPCT Rule Book specifies Hindi typing in Unicode using the Remington (GAIL) or Inscript keyboard layout. This converter produces legacy KrutiDev 10 text, so it is not a substitute for CPCT’s Unicode typing interface. Follow the current official CPCT instructions for the test.',
  },
];

/** Hindi FAQ section — separate FAQPage schema with inLanguage hi-IN. */
export const u2k10FaqsHindi = [
  {
    question: 'पुराने हिंदी दस्तावेज़ में कृतिदेव 10 की ज़रूरत कब होती है?',
    answer:
      'कृतिदेव 10 का उपयोग तभी करें जब receiving document या application इस legacy encoding की मांग करे। यदि दस्तावेज़ Unicode हिंदी स्वीकार करता है, तो मूल Unicode टेक्स्ट ही रखें।',
  },
  {
    question: 'क्या फ़ॉन्ट बदलने से यूनिकोड टेक्स्ट कृतिदेव 10 बन जाता है?',
    answer:
      'नहीं। फ़ॉन्ट बदलने से टेक्स्ट की encoding नहीं बदलती। यदि receiving document को legacy कृतिदेव 10 चाहिए, तो supported Unicode टेक्स्ट को convert करें और आउटपुट को compatible font में जांचें।',
  },
  {
    question: 'क्या कृतिदेव 10 का आउटपुट CPCT हिंदी टाइपिंग में इस्तेमाल किया जा सकता है?',
    answer:
      'नहीं। आधिकारिक CPCT नियम पुस्तिका में हिंदी टाइपिंग के लिए Unicode के साथ Remington (GAIL) या Inscript कीबोर्ड लेआउट दिया गया है। यह टूल legacy KrutiDev 10 टेक्स्ट बनाता है, इसलिए इसे CPCT के Unicode टाइपिंग इंटरफ़ेस के विकल्प के रूप में इस्तेमाल न करें। परीक्षा के लिए मौजूदा आधिकारिक निर्देश देखें।',
  },
];
