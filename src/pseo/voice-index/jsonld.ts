/** JSON-LD for the Voice AI index pages: a Dataset on every data page, FAQPage where there are questions. */
import { BASE, DOWNLOADS, SITE, type VoiceIndexData } from './data';
import type { Faq } from './content';

export function datasetLd(d: VoiceIndexData, p: { name: string; description: string; path: string; variables: string[]; keywords: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: p.name,
    description: p.description,
    url: `${SITE}${p.path}`,
    inLanguage: 'en',
    isAccessibleForFree: true,
    license: d.testSet.licenseUrl || 'https://creativecommons.org/licenses/by/4.0/',
    creator: { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Fineguide.AI', url: `${SITE}/` },
    publisher: { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Fineguide.AI', url: `${SITE}/` },
    ...(d.lastDay ? { dateModified: d.lastDay } : {}),
    ...(d.firstDay && d.lastDay ? { temporalCoverage: `${d.firstDay}/${d.lastDay}` } : {}),
    measurementTechnique: `Daily requests to each provider's API with the Google FLEURS test set; word/character error rate after normalisation; timings from request to first and last byte. ${SITE}${BASE}method/`,
    variableMeasured: p.variables,
    keywords: p.keywords,
    // A Dataset needs its own description (Google: 50 to 5,000 characters), the nested one too.
    isBasedOn: {
      '@type': 'Dataset',
      name: 'FLEURS',
      description: 'Google’s FLEURS speech data set: the same FLoRes-101 sentences read aloud in 102 languages, with their transcripts. Its test split is the fixed test material of this index.',
      url: d.testSet.sourceUrl,
      license: 'https://creativecommons.org/licenses/by/4.0/',
    },
    // The downloads are written once a language has its page (src/pages/voice-ai-index/data/[file].ts): until then
    // the Dataset names no file, so no contentUrl answers 404.
    ...(d.pages.languages.length
      ? {
          distribution: [
            { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE}${DOWNLOADS.csv}` },
            { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE}${DOWNLOADS.json}` },
          ],
        }
      : {}),
  };
}

export const faqLd = (faq: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'en',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
