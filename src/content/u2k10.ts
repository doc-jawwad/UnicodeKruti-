export const u2k10Meta = {
  title: 'Unicode to KrutiDev 10 Converter | Free Online',
  description:
    'Convert Unicode Hindi to legacy KrutiDev 10 text in your browser. Copy the output for compatible fonts and older document workflows. No signup.';
  path: '/unicode-to-krutidev-10-converter',
  datePublished: '2026-07-27',
  dateModified: '2026-12-09',
};

/** Longer SoftwareApplication description for JSON-LD. */
export const u2k10AppDescription =
  'Browser-based tool that converts supported Unicode Devanagari text into legacy KrutiDev 10 (Kurtidev10) encoding for compatible documents and DTP workflows.';

export const u2k10WebPageDescription =
  'Convert supported Unicode Hindi text to legacy KrutiDev 10 format in your browser. Copy the output for use with a compatible font in an older document or DTP workflow.';

export const u2k10HowToDescription =
  'Step-by-step guide to convert supported Unicode Hindi text into KrutiDev 10 (Kurtidev10) encoding using the browser-based tool at unicodekruti.com.';

export const u2k10AlternateNames = [
  'Unicode to Kurtidev10 Converter',
  'Convert Unicode to Kruti Dev 10',
] as const;

export const u2k10Toc = [
  { id: 'about-the-tool', label: 'About this tool' },
  { id: 'how-to-use', label: 'How to Convert Unicode Hindi to KrutiDev 10 — Step by Step' },
  { id: 'what-it-does', label: 'What Does This Unicode to KrutiDev 10 Converter Do?' },
  { id: 'who-uses', label: 'Who Uses a Unicode to KrutiDev 10 Converter?' },
  { id: 'exam-workflow', label: 'Using KrutiDev 10 in a Legacy Workflow' },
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
    name: 'Check that your text is Unicode',
    text: 'If the text is stored as Unicode Devanagari, it can be used as input when its characters are supported by this converter. Text that appears as Latin letters or symbols may already use a legacy encoding; for supported KrutiDev 10 input, use the Kurtidev10 to Unicode tool instead.',
  },
  {
    name: 'Paste your Unicode text into the input box',
    text: 'Copy Unicode Hindi text from Word, Google Input Tools, an InScript keyboard, a website or a message, then paste it into the input box. The source font does not itself change the stored characters; conversion support depends on the characters and sequences in the input.',
  },
  {
    name: 'Confirm the version selector shows KrutiDev 10',
    text: 'This page labels its output KrutiDev 10. On this website, the KrutiDev 10 and KrutiDev 010 options use the same Unicode-to-KrutiDev conversion mode; the label differs. Check the font and format expected by your receiving application.',
  },
  {
    name: 'Copy and use the KrutiDev 10 output',
    text: 'Paste the output into the receiving application and apply a font that supports the KrutiDev 10 mapping. Font packages and labels can vary, so test a short sample and compare it with the source before formatting a longer document.',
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
    question:
      'Can I type in Unicode Mangal and then convert to KrutiDev 10 for printing or DTP?',
    answer:
      'Yes. Paste your Mangal or Google Input Tools output into this converter. Copy the KrutiDev 10 output. Paste into PageMaker, CorelDRAW, or MS Word with the KrutiDev 010 font active. The text displays as correct Devanagari Hindi immediately. Coaching institutes use this path so students type in Unicode first, then match the exact KrutiDev 10 encoding required by printers.',
  },
  {
    question: 'Does the font used to type Hindi affect conversion?',
    answer:
      'The source font name does not determine the stored text. This converter expects supported Unicode Devanagari characters; it does not convert text that is already encoded with an unrelated legacy font mapping. Review the result for uncommon conjuncts, joiner sequences, punctuation and mixed-script text.',
  },
  {
    question: 'How do I know if my text is Unicode or KrutiDev before converting?',
    answer:
      'If your Hindi text reads correctly on a mobile phone without any special font installed, it is Unicode. If it shows as random English letters on another device, it is already in KrutiDev encoding. For KrutiDev text that needs to become Unicode, use the Kurtidev10 to Unicode tool at unicodekruti.com/krutidev-10-to-unicode-converter.',
  },
  {
    question: 'Can I use this Unicode to KrutiDev 10 converter on Android or iPhone?',
    answer:
      'The converter runs in a web browser and does not require an app installation or account. Browser behaviour can vary by device; if the input or copy controls do not work as expected, try a current browser and check the copied text before using it.',
  },
  {
    question:
      'Does this converter handle matras and half-characters in the Unicode to KrutiDev 10 direction?',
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
    question: 'यूनिकोड से कृतिदेव 10 में कैसे बदलें?',
    answer:
      'ऊपर दिए गए बॉक्स में अपना यूनिकोड या मंगल फॉन्ट का हिंदी टेक्स्ट पेस्ट करें। टूल उसे तुरंत कृतिदेव 10 फॉर्मेट में बदल देगा। आउटपुट कॉपी करें और जहां जरूरत हो, वहां पेस्ट करें। पूरी प्रक्रिया 10 सेकंड से कम में पूरी होती है।',
  },
  {
    question: 'क्या मंगल फॉन्ट का टेक्स्ट कृतिदेव 10 में बदला जा सकता है?',
    answer:
      'हां। मंगल एक यूनिकोड फॉन्ट है। इसका टेक्स्ट इस टूल में पेस्ट करने पर सटीक कृतिदेव 10 का आउटपुट मिलता है। गूगल इनपुट टूल्स, इनस्क्रिप्ट, या किसी भी आधुनिक हिंदी स्रोत से टेक्स्ट यहां कन्वर्ट किया जा सकता है।',
  },
  {
    question: 'क्या कृतिदेव 10 का आउटपुट CPCT हिंदी टाइपिंग में इस्तेमाल किया जा सकता है?',
    answer:
      'नहीं। आधिकारिक CPCT नियम पुस्तिका में हिंदी टाइपिंग के लिए Unicode के साथ Remington (GAIL) या Inscript कीबोर्ड लेआउट दिया गया है। यह टूल legacy KrutiDev 10 टेक्स्ट बनाता है, इसलिए इसे CPCT के Unicode टाइपिंग इंटरफ़ेस के विकल्प के रूप में इस्तेमाल न करें। परीक्षा के लिए मौजूदा आधिकारिक निर्देश देखें।',
  },
];
