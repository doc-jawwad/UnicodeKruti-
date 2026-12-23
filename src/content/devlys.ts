/** G4-approved directional content, with verified DevLys examples and preview-only copy adjustments. */
export type DevLysDirection = 'legacy-to-unicode' | 'unicode-to-legacy';
export type DevLysBlock =
  | { kind: 'heading'; level: 2 | 3; text: string; id: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; ordered: boolean; items: string[] }
  | { kind: 'table'; rows: string[][]; codeColumn: number | null }
  | { kind: 'faq'; id: string; question: string; answer: string }
  | { kind: 'figure'; id: string };
export type DevLysPageContent = {
  title: string; description: string; path: string; h1: string; intro: string;
  direction: DevLysDirection; button: string; copy: string; blocks: DevLysBlock[];
};

export const devlysExamples = [
  {
    "unicode": "नमस्ते भारत",
    "legacy": "ueLrs Hkkjr"
  },
  {
    "unicode": "विभाग",
    "legacy": "foHkkx"
  },
  {
    "unicode": "धर्म",
    "legacy": "/keZ"
  },
  {
    "unicode": "कार्य",
    "legacy": "dk;Z"
  },
  {
    "unicode": "कृषि",
    "legacy": "—f\"k"
  },
  {
    "unicode": "क्षत्रिय",
    "legacy": "{kf=;"
  },
  {
    "unicode": "ज्ञान",
    "legacy": "Kku"
  }
];

export const devlysToUnicode: DevLysPageContent = {
  "title": "DevLys to Unicode Converter Online | DevLys 010",
  "description": "Convert DevLys 010 Hindi text to Unicode. Copy readable Devanagari for Word, email and websites, then check matras, reph and punctuation.",
  "path": "/devlys-to-unicode-converter",
  "h1": "DevLys to Unicode Converter for DevLys 010 Hindi Text",
  "intro": "Old DevLys files often turn into Latin letters when they leave the computer that made them. Paste your DevLys 010 text into the tool below to convert DevLys to Unicode, then copy the result as editable Hindi. Conversion changes how the text is stored, not what it says. Proofread names, dates and figures before you send the document to anyone.",
  "direction": "legacy-to-unicode",
  "button": "Convert to Unicode",
  "copy": "Copy Hindi text",
  "blocks": [
    {
      "kind": "heading",
      "level": 2,
      "text": "How to use the DevLys to Unicode converter online",
      "id": "how-to-use-the-devlys-to-unicode-converter-online"
    },
    {
      "kind": "paragraph",
      "text": "You need only the text and a minute to check the result."
    },
    {
      "kind": "list",
      "ordered": true,
      "items": [
        "**Paste the source text.** Copy the DevLys passage from its original file and paste it into the input box. It may look like a jumble of English letters and symbols. That is normal for this kind of font.",
        "**Convert it.** Select Convert to Unicode and read the Hindi in the output box.",
        "**Copy and check.** Copy the output into your document, then compare it with the original page by page."
      ]
    },
    {
      "kind": "paragraph",
      "text": "Use DevLys to Unicode online for passages you can proofread in one sitting. For a long file, work section by section, so that an error is easy to trace."
    },
    {
      "kind": "paragraph",
      "text": "Keep the original file unchanged. This devlys font converter online gives you a new copy of the words, and the source remains your reference if something looks wrong. A printout of the original, or a PDF made on a computer that has the font, makes comparison much easier."
    },
    {
      "kind": "paragraph",
      "text": "Before you paste, remove page numbers, running headers and other repeated lines that you do not want in the new document. It is quicker to drop them once than to find them again in the Hindi output."
    },
    {
      "kind": "paragraph",
      "text": "Check any rare-glyph or mixed-text warning before copying."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "DevLys 010 to Unicode with worked examples",
      "id": "devlys-010-to-unicode-with-worked-examples"
    },
    {
      "kind": "paragraph",
      "text": "A correctly mapped conversion should preserve the words in Unicode, including matras, half forms and conjuncts. A DevLys 010 to Unicode conversion may need more than a direct character swap. The short-i matra is a clear example: you see it to the left of its consonant, but Unicode stores it after that consonant ([Unicode Core Specification, Chapter 12](https://www.unicode.org/versions/latest/core-spec/chapter-12/)). A legacy mapping may need to reorder it."
    },
    {
      "kind": "paragraph",
      "text": "Check reph (the small hooked r above a letter) against your original text."
    },
    {
      "kind": "table",
      "rows": [
        [
          "DevLys input",
          "Expected Unicode",
          "What to check"
        ],
        [
          "ueLrs Hkkjr",
          "नमस्ते भारत",
          "Half form in the first word"
        ],
        [
          "foHkkx",
          "विभाग",
          "Short-i sits before व on screen"
        ],
        [
          "/keZ",
          "धर्म",
          "Reph sits above म"
        ],
        [
          "dk;Z",
          "कार्य",
          "Reph and aa matra together"
        ],
        [
          "—f\"k",
          "कृषि",
          "Vocalic r under क"
        ],
        [
          "{kf=;",
          "क्षत्रिय",
          "Two conjuncts in one word"
        ],
        [
          "Kku",
          "ज्ञान",
          "The ज्ञ conjunct"
        ]
      ],
      "codeColumn": 0
    },
    {
      "kind": "figure",
      "id": "ikar"
    },
    {
      "kind": "paragraph",
      "text": "Test a short sample of your own before converting a whole file. Pick lines with names, half letters and punctuation, because they can reveal a mismatched DevLys font to Unicode mapping faster than plain words do. A DevLys 010 to Unicode converter should be checked with the exact font file used by the source document."
    },
    {
      "kind": "paragraph",
      "text": "Before processing a full file, test a second DevLys 010 to Unicode sample with matras and conjuncts. When assessing a DevLys 010 font to Unicode converter, check whether it warns about unreviewed characters rather than assuming every character can be mapped."
    },
    {
      "kind": "paragraph",
      "text": "A DevLys font converter to Unicode should be checked against the exact source font version."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "DevLys to Mangal and what changes",
      "id": "devlys-to-mangal-and-what-changes"
    },
    {
      "kind": "paragraph",
      "text": "Mangal is a Unicode font, so there is no second conversion after you have Unicode Hindi. Microsoft describes Mangal as an OpenType Devanagari font based on Unicode ([Microsoft font documentation](https://learn.microsoft.com/en-us/typography/font-list/mangal)). The converted text carries the words. The font only decides how those words look."
    },
    {
      "kind": "paragraph",
      "text": "A DevLys to Mangal converter therefore does the encoding work once, and you then choose Mangal as the display font. This also explains why a DevLys 010 to Mangal converter and a Unicode converter can produce the same characters. If an office asks for a file \"in Mangal\", it usually wants Unicode text shown in that font."
    },
    {
      "kind": "paragraph",
      "text": "Changing only the font menu will not help. Applying Mangal to old DevLys key codes does not turn them into Unicode. First convert the text, then select Mangal. To convert DevLys to Mangal, convert the text and then format it. Think of it as a DevLys to Mangal font converter step followed by ordinary formatting. You can later switch to another Devanagari font without converting again."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "DevLys to Mangal inside MS Word",
      "id": "devlys-to-mangal-inside-ms-word"
    },
    {
      "kind": "paragraph",
      "text": "Paste the converted Hindi into Word, select it and choose Mangal from the font list. If the look does not change, check that Mangal is applied to the selected Hindi text and is not overridden by a paragraph or character style."
    },
    {
      "kind": "paragraph",
      "text": "Is a DevLys to Mangal converter online enough for Word? It handles the text, but headings, spacing and styles stay your job. Searching for a DevLys 010 to Mangal font converter online often hides that second step."
    },
    {
      "kind": "paragraph",
      "text": "Check the DevLys to Mangal result at the same zoom level as your original, and watch for changed line breaks, because Mangal and DevLys do not take up the same space."
    },
    {
      "kind": "figure",
      "id": "mangal"
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Convert DevLys font to Unicode from Word, Excel and PDF",
      "id": "convert-devlys-font-to-unicode-from-word-excel-and-pdf"
    },
    {
      "kind": "paragraph",
      "text": "The method depends on where the text lives, because each program hands over different things when you copy. A devlys to unicode font converter works with characters, not with page design."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "How can I convert DevLys to Unicode in MS Word?",
      "id": "how-can-i-convert-devlys-to-unicode-in-ms-word"
    },
    {
      "kind": "paragraph",
      "text": "Select the DevLys passage, copy it, paste it into the converter and convert. Paste the Hindi back into a new document and apply a Devanagari font. Work on a copy, and leave English words, email addresses and file names out of the selection."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "Can I convert DevLys 010 to Unicode without losing Word table formatting?",
      "id": "can-i-convert-devlys-010-to-unicode-without-losing-word-table-formatting"
    },
    {
      "kind": "paragraph",
      "text": "Do not assume so. A text converter handles characters; it does not promise to retain borders, merged cells or styles. Work on a duplicate, convert one cell or column at a time, then paste each result back into the copy."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "Can I convert DevLys data in Excel or tables?",
      "id": "can-i-convert-devlys-data-in-excel-or-tables"
    },
    {
      "kind": "paragraph",
      "text": "Yes, as text. Copy one Hindi column, convert it and paste it beside the original column. Check that the row count matches and that no cell has split into two before you delete anything."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "Can I convert Hindi text copied from a PDF?",
      "id": "can-i-convert-hindi-text-copied-from-a-pdf"
    },
    {
      "kind": "paragraph",
      "text": "Only if the PDF holds selectable text. A scanned page is a picture, and this tool does not read pictures. Copying from a PDF may introduce missing spaces, broken lines or characters that differ from the page, so compare the pasted text with the original."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "Does the converted Unicode text work on a phone, email or website?",
      "id": "does-the-converted-unicode-text-work-on-a-phone-email-or-website"
    },
    {
      "kind": "paragraph",
      "text": "Unicode Hindi can display on phones, email services and websites that support Devanagari. Check the recipient's app if the text is important, because font support still affects how characters appear."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Check DevLys to Unicode Hindi output",
      "id": "check-devlys-to-unicode-hindi-output"
    },
    {
      "kind": "paragraph",
      "text": "Recheck every converted document, since one wrong mark can change a name or an amount. Research on converting legacy Indian scripts describes the extra work needed when encoded text follows visual order rather than Unicode character order ([Hardie, 2007](https://eprints.lancs.ac.uk/id/eprint/1075))."
    },
    {
      "kind": "list",
      "ordered": false,
      "items": [
        "Short-i matras sit with the correct consonant.",
        "Reph is above the right letter.",
        "Half letters have not become a full letter with a visible halant.",
        "Nukta, anusvara and chandrabindu are still present.",
        "Dates, amounts, brackets and quotation marks match the source."
      ]
    },
    {
      "kind": "paragraph",
      "text": "Read numbers aloud against the original, and ask a second reader to check legal or official pages. The DevLys font converter Unicode output is only as reliable as this comparison."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "What happens to mixed English, Hindi, punctuation and numbers?",
      "id": "what-happens-to-mixed-english-hindi-punctuation-and-numbers"
    },
    {
      "kind": "paragraph",
      "text": "Legacy Hindi fonts place Devanagari on Latin keys, so English words can be read as Hindi codes. Convert the Hindi runs only, and add English words afterwards. For example, keep a label such as \"Office\" outside the selection. Then check every comma, full stop, percentage and digit."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "Will Hindi sorting work after conversion?",
      "id": "will-hindi-sorting-work-after-conversion"
    },
    {
      "kind": "paragraph",
      "text": "Unicode stores the Hindi characters in a standard form, but the sort order depends on the app and its language settings. Sort a small list first and confirm it follows the order you expect."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Which DevLys version does this converter support?",
      "id": "which-devlys-version-does-this-converter-support"
    },
    {
      "kind": "paragraph",
      "text": "This page is for DevLys 010 only. Treat it as a DevLys 010 font converter, not as a tool for the whole DevLys family. Other versions, such as 020, 030 and 040, have not been verified here, so do not rely on the output for them."
    },
    {
      "kind": "paragraph",
      "text": "A devlys unicode mapping is tied to the exact font that typed the text. Look at the font name in your source file before you start. If you searched for a DevLys 010 to Unicode converter online and your file names another font, stop and test a sample first. Mixed documents can use different fonts in headings and body text, so check both."
    },
    {
      "kind": "faq",
      "id": "f-s6",
      "question": "Is DevLys the same as Kruti Dev?",
      "answer": "They are separate font families. Similar key positions do not guarantee identical output, so test a sample with the matching tool."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Need the reverse direction?",
      "id": "need-the-reverse-direction"
    },
    {
      "kind": "paragraph",
      "text": "Some print shops and older office systems still ask for DevLys. In that case, [convert Hindi back to DevLys](/unicode-to-devlys-converter/). Together the two pages work as a devlys to unicode and unicode to devlys hindi font converter, with one clear direction on each."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "More questions",
      "id": "more-questions"
    },
    {
      "kind": "faq",
      "id": "f-s8-1",
      "question": "How can I convert DevLys 10 to Unicode?",
      "answer": "A file labelled \"DevLys 10\" is not automatically verified as DevLys 010. This tool is intended for DevLys 010, so check the exact font name and convert a short sample before processing the full text."
    },
    {
      "kind": "faq",
      "id": "f-s8-2",
      "question": "Why does Hindi from an older font appear as English letters after copy-paste?",
      "answer": "The file stores Latin key codes that the DevLys font displays as Hindi. Without that font, you may see Latin characters. Installing DevLys changes how old codes look; a DevLys to Unicode converter changes the text into standard Devanagari that other apps can read. Neither step repairs damaged source text."
    },
    {
      "kind": "faq",
      "id": "f-s8-3",
      "question": "How can I translate DevLys Hindi text to English?",
      "answer": "Use DevLys to Unicode conversion first, then send the Hindi text to a translator. Conversion changes encoding; translation changes language. Check the English meaning yourself. If the source uses Kruti Dev, use the [Kruti Dev to Unicode converter](/krutidev-to-unicode-converter/)."
    },
    {
      "kind": "paragraph",
      "text": "In Hindi, this job is often described as \"देवलिस से यूनिकोड\" conversion: देवलिस is the old font, and यूनिकोड is the standard that replaces its key codes. To finish, paste a sample, run the DevLys to Unicode conversion and read it against your source. When the sample is right, convert DevLys 010 to Unicode section by section and save the result as a new file."
    }
  ]
};

export const unicodeToDevlys: DevLysPageContent = {
  "title": "Unicode to DevLys Converter | Mangal to DevLys 010",
  "description": "Convert Unicode Hindi or Mangal text to DevLys 010 for legacy documents. Copy the output, apply the font and proofread before printing.",
  "path": "/unicode-to-devlys-converter",
  "h1": "Unicode to DevLys Converter for DevLys 010 Text",
  "intro": "Some print layouts and office templates still expect DevLys, while your Hindi is typed in Mangal or another Unicode font. Paste that text into the tool below to convert Unicode to DevLys 010. The raw result looks like English letters until you apply the font. Keep your Unicode original, because it is the easier copy to edit and search.",
  "direction": "unicode-to-legacy",
  "button": "Convert to DevLys",
  "copy": "Copy DevLys text",
  "blocks": [
    {
      "kind": "heading",
      "level": 2,
      "text": "How to use the Unicode to DevLys converter",
      "id": "how-to-use-the-unicode-to-devlys-converter"
    },
    {
      "kind": "paragraph",
      "text": "The job has two halves: converting the characters, then applying the font."
    },
    {
      "kind": "list",
      "ordered": true,
      "items": [
        "**Paste Unicode Hindi.** Copy the text from your document, message or web page into the input box.",
        "**Run the conversion.** Select Convert to DevLys. The output is made of Latin letters and symbols.",
        "**Copy the output.** Paste it into the program where the DevLys text is needed.",
        "**Apply the font.** Select the pasted text and choose DevLys 010."
      ]
    },
    {
      "kind": "paragraph",
      "text": "Do not edit raw output to fix odd letters; they are codes. Correct mistakes in the Unicode source and convert again."
    },
    {
      "kind": "paragraph",
      "text": "If you were asked to convert to DevLys 010, confirm the exact font name with the person who will use the file. A request for \"DevLys\" alone does not say which version."
    },
    {
      "kind": "paragraph",
      "text": "For long documents, convert one section at a time and match each output block to its source. Check one Unicode to DevLys 010 sample in the destination application before converting a long file."
    },
    {
      "kind": "paragraph",
      "text": "If the tool warns about unsupported characters or mixed text, correct them in the source and convert again."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Mangal to DevLys 010 conversion",
      "id": "mangal-to-devlys-010-conversion"
    },
    {
      "kind": "paragraph",
      "text": "Text correctly typed using Mangal is Unicode text, so you can paste it straight into this page. Microsoft describes Mangal as an OpenType Devanagari font based on Unicode ([Microsoft font documentation](https://learn.microsoft.com/en-us/typography/font-list/mangal)). This Mangal to DevLys converter reads the stored characters, not the look of the font."
    },
    {
      "kind": "paragraph",
      "text": "That is why text typed in another Unicode Devanagari font needs no separate step. Whether you call it the Mangal to DevLys 010 converter online or a Unicode converter, the input is the same kind of data. A Mangal font to DevLys 010 converter does not change a font file. It rewrites each Hindi character as the key codes that the DevLys font expects."
    },
    {
      "kind": "paragraph",
      "text": "For Unicode Mangal to DevLys, confirm that the source text is Unicode before converting it."
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "What is the difference between Mangal and Unicode?",
      "id": "what-is-the-difference-between-mangal-and-unicode"
    },
    {
      "kind": "paragraph",
      "text": "Unicode is the standard that gives each character a number. Mangal is one font that draws the Devanagari characters in that standard. You can change the font and keep the same Unicode text, which is not true of a legacy font such as DevLys."
    },
    {
      "kind": "paragraph",
      "text": "To change the appearance of Unicode Hindi, select the text in your document and choose Mangal or another Devanagari font. To install Mangal on a computer that lacks it, see [installing Mangal](/font-download/)."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Unicode to DevLys 010 examples",
      "id": "unicode-to-devlys-010-examples"
    },
    {
      "kind": "paragraph",
      "text": "The raw output of a Unicode to DevLys 010 converter is not meant to be read without the font. This Unicode to DevLys 010 conversion changes the stored characters, not the language. The table pairs Hindi input with the codes to expect, and names the feature each word tests."
    },
    {
      "kind": "table",
      "rows": [
        [
          "Unicode input",
          "Raw DevLys output",
          "What it tests"
        ],
        [
          "नमस्ते भारत",
          "ueLrs Hkkjr",
          "Half form"
        ],
        [
          "विभाग",
          "foHkkx",
          "Short-i order"
        ],
        [
          "धर्म",
          "/keZ",
          "Reph"
        ],
        [
          "कार्य",
          "dk;Z",
          "Reph after a matra"
        ],
        [
          "कृषि",
          "—f\"k",
          "Vocalic r"
        ],
        [
          "क्षत्रिय",
          "{kf=;",
          "Conjuncts"
        ],
        [
          "ज्ञान",
          "Kku",
          "The ज्ञ conjunct"
        ]
      ],
      "codeColumn": 1
    },
    {
      "kind": "paragraph",
      "text": "The short-i matra shows why order matters. Unicode stores it after its consonant although you see it before ([Unicode Core Specification, Chapter 12](https://www.unicode.org/versions/latest/core-spec/chapter-12/)). Some legacy mappings store the sign in a display-oriented order. The exact sequence depends on the font mapping, so check the rendered word after applying DevLys 010. A word with a short-i near a conjunct is a useful test case; compare the final word with the Unicode source."
    },
    {
      "kind": "paragraph",
      "text": "Run your own sample as well. Include a name, a date, a sentence with punctuation and any unusual letter from your document. Apply the font and compare the printed shapes with the Unicode original."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Use a Unicode to DevLys font in Word and design software",
      "id": "use-a-unicode-to-devlys-font-in-word-and-design-software"
    },
    {
      "kind": "paragraph",
      "text": "You need the DevLys 010 font installed on the computer that displays or prints the converted text. Without it, the program shows the underlying Latin codes. For a Unicode to DevLys 010 workflow, check the converted text in the destination application, apply the matching font and compare the result with the source before using it in a final layout. Test a short line with punctuation and a conjunct as well."
    },
    {
      "kind": "list",
      "ordered": true,
      "items": [
        "Run the conversion on this page and copy the output.",
        "Paste it as plain text into your destination program.",
        "Select the pasted text and apply DevLys 010.",
        "Check that automatic corrections have not changed punctuation, quotation marks or capital letters.",
        "Proofread on screen, then on a test print."
      ]
    },
    {
      "kind": "paragraph",
      "text": "Test the converter in the exact application and font version you plan to use."
    },
    {
      "kind": "paragraph",
      "text": "A Unicode to DevLys font converter changes the stored characters; copy its output and apply the font in your destination program. It does not keep page layout or font styling. Text boxes, line spacing and table layout remain your work, and you should check them after applying the font, since widths differ."
    },
    {
      "kind": "paragraph",
      "text": "Programs handle pasted text differently, so test one paragraph before moving a full layout. The short search phrase \"unicode devlys\" can refer to this reverse conversion."
    },
    {
      "kind": "figure",
      "id": "reverse"
    },
    {
      "kind": "heading",
      "level": 3,
      "text": "Why do I see boxes when changing a Hindi font in a design program?",
      "id": "why-do-i-see-boxes-when-changing-a-hindi-font-in-a-design-program"
    },
    {
      "kind": "paragraph",
      "text": "Boxes or wrong shapes mean the font and the text do not match."
    },
    {
      "kind": "table",
      "rows": [
        [
          "What you see",
          "Likely cause",
          "What to do"
        ],
        [
          "English letters and symbols",
          "DevLys codes without the DevLys font",
          "Apply DevLys 010"
        ],
        [
          "Boxes on Unicode Hindi",
          "Chosen font lacks those characters",
          "Use a Devanagari Unicode font, or convert first"
        ],
        [
          "Wrong Hindi letters",
          "Wrong font version, or edited codes",
          "Check the version and convert again"
        ]
      ],
      "codeColumn": null
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Check the output before printing",
      "id": "check-the-output-before-printing"
    },
    {
      "kind": "paragraph",
      "text": "Check the styled text, not the raw codes, against your Unicode source. Legacy fonts that store letters by visual order can need reordering as well as replacement, which is where errors hide ([Hardie, 2007](https://eprints.lancs.ac.uk/id/eprint/1075))."
    },
    {
      "kind": "list",
      "ordered": false,
      "items": [
        "Short-i matras sit before the correct consonant or cluster.",
        "Reph is above the right letter.",
        "Conjuncts and half letters are formed correctly.",
        "Nukta, anusvara and chandrabindu have not dropped out.",
        "Devanagari and English digits appear as you intended.",
        "Quotation marks, commas, brackets and percentage signs match the source.",
        "English words and email addresses still read as English."
      ]
    },
    {
      "kind": "paragraph",
      "text": "If English text is included in the same selected run, the legacy font may map those characters too. Keep English in a separate font run or add it after conversion, then test a mixed passage before using the full document."
    },
    {
      "kind": "paragraph",
      "text": "Print one page and check names, dates and amounts before a long run."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Which DevLys font should you apply?",
      "id": "which-devlys-font-should-you-apply"
    },
    {
      "kind": "paragraph",
      "text": "Apply DevLys 010, the version this page is built for. Other DevLys versions have not been verified, so the same codes may not display correctly in them."
    },
    {
      "kind": "paragraph",
      "text": "Get the font from a source that is allowed to supply it, and follow its licence. Your office or print provider may already have the approved copy, which also avoids two computers using different files under one name."
    },
    {
      "kind": "faq",
      "id": "r-s6",
      "question": "Is DevLys the same as Kruti Dev?",
      "answer": "They are separate font families. Similar key positions do not guarantee identical output, so test a sample with the matching tool."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Converting DevLys back to Unicode",
      "id": "converting-devlys-back-to-unicode"
    },
    {
      "kind": "paragraph",
      "text": "If you have old DevLys text and need editable Hindi, use the [DevLys to Unicode converter](/devlys-to-unicode-converter/). It handles that direction on its own page."
    },
    {
      "kind": "heading",
      "level": 2,
      "text": "Common questions",
      "id": "common-questions"
    },
    {
      "kind": "faq",
      "id": "r-s8-1",
      "question": "How do I convert Mangal or Unicode text back to DevLys 010?",
      "answer": "Paste the Unicode Hindi above, convert it, copy the output and apply DevLys 010. \"Back\" assumes the text began in DevLys. Compare it with the old original, because an earlier conversion may have changed details."
    },
    {
      "kind": "faq",
      "id": "r-s8-2",
      "question": "Can I convert Mangal to DevLys?",
      "answer": "Yes, for DevLys 010. Mangal text is already Unicode, so no extra step is needed before conversion. Test a sample with your own names and symbols."
    },
    {
      "kind": "faq",
      "id": "r-s8-3",
      "question": "Can I change the font online?",
      "answer": "Changing the style of text and converting its encoding are different jobs. This page converts the encoding. You then choose the font in your own program."
    },
    {
      "kind": "faq",
      "id": "r-s8-4",
      "question": "How to convert Unicode text to normal text?",
      "answer": "Unicode Hindi is already the normal, portable form. If someone says \"normal text\" and needs DevLys, use this converter. If they need plain text without styling, paste the Unicode Hindi as plain text instead, with no conversion."
    },
    {
      "kind": "paragraph",
      "text": "Start with one paragraph, apply the font and print it. Once that Unicode to DevLys sample matches, convert Mangal to DevLys 010 in sections and keep both copies: the Unicode file for editing and the DevLys file for output."
    }
  ]
};
