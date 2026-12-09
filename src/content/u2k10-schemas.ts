import { buildConverterSchema } from '@/components/seo/schema';
import {
  u2k10AlternateNames,
  u2k10AppDescription,
  u2k10Faqs,
  u2k10FaqsHindi,
  u2k10HowToDescription,
  u2k10HowToSteps,
  u2k10Meta,
  u2k10Toc,
  u2k10WebPageDescription,
} from '@/content/u2k10';
import { schemaBreadcrumbs } from '@/lib/seo/breadcrumbs';

const U2K10_CRUMB = 'KrutiDev 10 Legacy Text Converter';

/** Unified @graph schema for /unicode-to-krutidev-10-converter */
export const u2k10JsonLdSchemas = buildConverterSchema({
  path: u2k10Meta.path,
  pageName: u2k10Meta.title,
  pageDescription: u2k10WebPageDescription,
  appName: 'KrutiDev 10 Legacy Text Converter',
  appDescription: u2k10AppDescription,
  howToName: 'Check and Prepare KrutiDev 10 Text for a Legacy Document',
  howToDescription: u2k10HowToDescription,
  toc: u2k10Toc,
  faqs: u2k10Faqs,
  faqsHindi: u2k10FaqsHindi,
  howToSteps: u2k10HowToSteps,
  howToTotalTime: null,
  alternateNames: [...u2k10AlternateNames],
  datePublished: u2k10Meta.datePublished,
  dateModified: u2k10Meta.dateModified,
  breadcrumbs: schemaBreadcrumbs(U2K10_CRUMB, u2k10Meta.path),
});
