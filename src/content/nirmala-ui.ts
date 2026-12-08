export const nirmalaUiMeta = {
  title: 'Nirmala UI to KrutiDev Converter — Free Online Tool',
  description:
    'Convert Nirmala UI to KrutiDev 010 online. Paste Unicode Hindi, copy the legacy output and apply KrutiDev 010 in Word. Free, no signup.',
  path: '/nirmala-ui-to-krutidev-converter',
  datePublished: '2026-09-10',
  dateModified: '2026-12-08',
};

export const nirmalaUiAppDescription =
  'Free browser-based tool that converts supported Unicode Devanagari Hindi displayed in Nirmala UI, Mangal or Kokila to KrutiDev 010 encoding. No signup required.';

export const nirmalaUiWebPageDescription = nirmalaUiMeta.description;

export const nirmalaUiHowToDescription =
  'Convert supported Nirmala UI or other Unicode Hindi text to KrutiDev 010 encoding using this free tool. No signup required.';

export const nirmalaUiAlternateNames = [
  'Nirmala to KrutiDev Converter',
  'Nirmala UI to Kruti Dev Converter',
  'Nirmala UI Font Converter',
  'Nirmala to KrutiDev 010 Converter',
  'Unicode Nirmala UI Converter',
] as const;

export const nirmalaUiFeatureList = [
  'Real-time Nirmala UI to KrutiDev conversion',
  'No server upload — browser-only processing',
  'KrutiDev 010 output for compatible legacy workflows',
  'Accepts supported Unicode Hindi copied from Nirmala UI, Mangal, Kokila or Arial Unicode MS',
] as const;

/** Schema + visible TOC — ids must match section anchors in NirmalaUiPageBody. */
export const nirmalaUiToc = [
  { id: 'what-is-nirmala-ui', label: 'What Is Nirmala UI?' },
  { id: 'how-to-convert', label: 'How to Convert Nirmala UI to KrutiDev' },
  { id: 'does-font-matter', label: 'Does the Source Font Matter?' },
  { id: 'who-uses', label: 'Who Uses This Tool?' },
  { id: 'expert-validation', label: 'Conversion Method' },
  { id: 'common-errors', label: 'Common Errors and Fixes' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

/** HowTo steps — must match visible #how-to-convert in NirmalaUiPageBody.tsx */
export const nirmalaUiHowToSteps = [
  {
    name: 'Copy your Nirmala UI text',
    text: 'Copy Unicode Hindi text from your Word document, Excel cell, website or messaging app. Try a short sample if you are unsure of its encoding.',
  },
  {
    name: 'Paste into the converter',
    text: 'Paste your text into the left input box. The right-hand output updates as you type or paste. Check a sample before converting long documents.',
  },
  {
    name: 'Copy the KrutiDev 010 output',
    text: 'Copy the output from the right box. Paste it into MS Word, select the text and apply KrutiDev 010. Check the Hindi and formatting against the original.',
  },
];

export const nirmalaUiFaqs = [
  {
    question: 'Is Nirmala UI a Unicode font?',
    answer:
      'Yes. Nirmala UI is a Microsoft font family with Devanagari support. Microsoft lists Tiro Typeworks among its designers. Hindi text displayed in Nirmala UI is already Unicode, so a Nirmala UI to Unicode conversion is not needed. To display existing Unicode Hindi in Nirmala UI, select that font in your app.',
  },
  {
    question: 'How do I convert Nirmala UI to KrutiDev 010?',
    answer:
      'Paste your Unicode Hindi text into the converter. Copy the result into MS Word, apply KrutiDev 010 and review the output.',
  },
  {
    question:
      'Is converting Nirmala UI to KrutiDev the same as converting Mangal to KrutiDev?',
    answer:
      'Yes, for identical supported Unicode Hindi text. Nirmala UI and Mangal change the appearance, not the underlying character codes.',
  },
  {
    question: 'Can I convert Kokila or Arial Unicode to KrutiDev here?',
    answer:
      'Yes, if the pasted text is supported Unicode Hindi. For identical input, changing the display font does not change the conversion.',
  },
  {
    question: 'Does this work for CPCT and UPSSSC preparation?',
    answer:
      'CPCT requires Unicode Hindi typing using Remington (GAIL) or InScript, not the legacy output from this tool. Use the official practice resources. For UPSSSC, check your specific recruitment notice.',
  },
  {
    question: "Why can't I just change the font to KrutiDev in MS Word?",
    answer:
      'Changing the font name in Word only changes how characters look on screen. It does not re-encode the text. Nirmala UI uses Unicode code points. KrutiDev expects ASCII-mapped positions. This converter re-encodes the data correctly before you apply the font.',
  },
  {
    question: 'Can I convert Nirmala UI to Kruti Dev 10?',
    answer:
      'The 10 and 010 modes on this site use the same supported mapping. Check the required font and compare the output in your application.',
  },
  {
    question: 'Does this converter work on mobile?',
    answer:
      'The converter is browser-based and does not require an app download. Legacy Hindi display depends on whether the receiving app can use the matching KrutiDev font.',
  },
  {
    question: 'Is my text uploaded to a server?',
    answer:
      'Conversion runs locally in your browser. Recent conversions can remain in page memory. Sharing or exporting the result is a separate action.',
  },
];

/** Hindi FAQ section — separate FAQPage schema with inLanguage hi-IN. */
export const nirmalaUiFaqsHindi = [
  {
    question: 'निर्मला UI क्या है?',
    answer:
      'निर्मला UI माइक्रोसॉफ्ट का एक फॉन्ट परिवार है, जिसमें देवनागरी का समर्थन है। यह विंडोज 10 और 11 में उपलब्ध है।',
  },
  {
    question: 'क्या निर्मला UI यूनिकोड है?',
    answer:
      'हाँ। निर्मला UI देवनागरी का समर्थन करने वाला यूनिकोड फॉन्ट है। इसमें दिखने वाला हिंदी टेक्स्ट पहले से यूनिकोड होता है; उसे अलग से यूनिकोड में बदलने की ज़रूरत नहीं है।',
  },
  {
    question: 'निर्मला UI को कृतिदेव में कैसे बदलें?',
    answer:
      'ऊपर दिए गए बॉक्स में टेक्स्ट पेस्ट करें। आउटपुट कॉपी करें। MS Word में पेस्ट करके KrutiDev 010 फॉन्ट लगाएं।',
  },
  {
    question: 'क्या यह CPCT और UPSSSC के लिए काम करता है?',
    answer:
      'CPCT में यूनिकोड हिंदी टाइपिंग के लिए Remington (GAIL) या InScript की आवश्यकता है। यह टूल पुराना KrutiDev आउटपुट देता है। UPSSSC के लिए संबंधित भर्ती की आधिकारिक सूचना देखें।',
  },
  {
    question: 'क्या मोबाइल पर काम करता है?',
    answer:
      'यह ब्राउज़र में चलता है। KrutiDev टेक्स्ट सही दिखने के लिए संबंधित ऐप में उपयुक्त फॉन्ट चाहिए।',
  },
];
