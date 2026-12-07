// Isolated Updesh draft. Existing author attribution preserved pending issue #43; do not publish this draft until resolved.
export const updeshJsonLdSchemas = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://unicodekruti.com/updesh-converter/#webpage",
      "name": "Updesh Font Converter – Updesh to Unicode and Back",
      "url": "https://unicodekruti.com/updesh-converter/",
      "description": "Convert Updesh or Updes-labelled Hindi text using the KrutiDev 010 mapping. Switch between legacy text and Unicode, check the output, copy or download.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://unicodekruti.com/#website"
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://unicodekruti.com/updesh-converter/#webapp",
      "name": "Updesh Font Converter",
      "alternateName": [
        "Updes Converter",
        "Updesh Unicode Converter"
      ],
      "url": "https://unicodekruti.com/updesh-converter/",
      "applicationCategory": "UtilityApplication",
      "operatingSystem": "Web Browser",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR"
      },
      "description": "Convert Updesh or Updes-labelled Hindi text using the KrutiDev 010 mapping. Switch between legacy text and Unicode, check the output, copy or download.",
      "author": {
        "@type": "Person",
        "name": "Akshay Verma",
        "jobTitle": "Software Developer and Hindi Typing Expert",
        "url": "https://unicodekruti.com/about-us/"
      }
    },
    {
      "@type": "HowTo",
      "@id": "https://unicodekruti.com/updesh-converter/#howto",
      "name": "How to Use the Updesh Converter in 3 Steps",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Choose the Direction and Paste Your Text",
          "text": "Choose Updesh to Unicode for supported legacy text, or switch to Unicode to Updesh. Paste your text into the left input box in either direction. You can upload a TXT file or try a PDF containing selectable text. The right box is the output."
        },
        {
          "@type": "HowToStep",
          "name": "Read the Converted Output",
          "text": "The converter uses the KrutiDev 010 mapping, including supported short-i matra sequences. Output updates as you type or paste. Try d → क in legacy-to-Unicode mode, or क → d in the opposite direction. For a longer example, paste ueLrs Hkkjr in legacy-to-Unicode mode to get नमस्ते भारत."
        },
        {
          "@type": "HowToStep",
          "name": "Copy and Use the Output",
          "text": "Review and copy the result into your target application. Use a Unicode-capable font for Unicode output or the matching KrutiDev 010 font for legacy output. Download TXT, Word or PDF if useful. Check the result and formatting in your document before sending it."
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://unicodekruti.com/updesh-converter/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the Updesh font converter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Updesh font converter uses the KrutiDev 010 mapping for supported legacy Hindi text and Unicode in both directions."
          }
        },
        {
          "@type": "Question",
          "name": "Is Updes the same as Updesh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Updes and Updesh appear in related searches. This tool uses the KrutiDev 010 mapping, but the names alone do not establish an independent encoding or official equivalence."
          }
        },
        {
          "@type": "Question",
          "name": "Is Updesh the same as KrutiDev 010?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "This implementation calls our KrutiDev 010 engine. Check the source font; not every document labelled Updesh is necessarily compatible."
          }
        },
        {
          "@type": "Question",
          "name": "How do I convert Updesh text to Unicode online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Select Updesh to Unicode, paste supported legacy text into the left box, review the right box and copy the result."
          }
        },
        {
          "@type": "Question",
          "name": "Can I convert Unicode Hindi to Updesh using this tool?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Switch to Unicode to Updesh, paste Unicode Hindi on the left, review the result and apply KrutiDev 010 in your target document."
          }
        },
        {
          "@type": "Question",
          "name": "What is the UPDES NIC font converter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "UPDES is a government-related search target. This independent tool is not the UPDES government service. We could not verify the current official converter's exact mapping."
          }
        },
        {
          "@type": "Question",
          "name": "Why does my converted text show as random letters in MS Word?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Legacy output may look like Latin characters until the matching font is applied. If Unicode output looks wrong, check your source font and direction."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to download anything to use this converter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No conversion software installation is needed. If you need a legacy font for display, use the KrutiDev font download page."
          }
        },
        {
          "@type": "Question",
          "name": "Does this Updesh converter work on mobile?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Updesh converter is browser-based. Desktop and mobile Chromium viewports passed our synthetic tests; compatibility can vary by browser."
          }
        },
        {
          "@type": "Question",
          "name": "Is my text sent to a server when I use this tool?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Conversion is processed in the browser. Recent snippets stay in current-page memory. Choosing Gmail or WhatsApp sharing opens an external service with the selected output."
          }
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Updesh Font Converter – Updesh to Unicode and Back",
      "description": "Convert Updesh or Updes-labelled Hindi text using the KrutiDev 010 mapping. Switch between legacy text and Unicode, check the output, copy or download.",
      "url": "https://unicodekruti.com/updesh-converter/",
      "inLanguage": "en-IN",
      "datePublished": "2026-09-03",
      "dateModified": "2026-09-03",
      "author": {
        "@type": "Person",
        "name": "Akshay Verma",
        "jobTitle": "Software Developer and Hindi Typing Expert",
        "url": "https://unicodekruti.com/about-us/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "UnicodeKruti",
        "url": "https://unicodekruti.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://unicodekruti.com/images/logo.webp"
        }
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://unicodekruti.com/updesh-converter/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://unicodekruti.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Updesh Converter",
          "item": "https://unicodekruti.com/updesh-converter/"
        }
      ]
    }
  ]
} as const;
