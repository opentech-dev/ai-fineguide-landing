/**
 * The fixed wording of the comparison pages, in the three languages they are published in. The facts live
 * in src/data/compare.ts; each page's own copy lives in its page file.
 */
import type { CompareLang, RowKey } from '../../data/compare';

export interface CompareLabels {
  eyebrow: string;
  hubEyebrow: string;
  checkedOn: string;
  /** The same, without the date: the date comes from the competitors' `checked` (checkedLine below). */
  checkedPrefix: string;
  categories: Record<'crm' | 'live-chat' | 'help-desk' | 'automation' | 'call-center', string>;
  shortAnswer: string;
  rows: Record<RowKey, string>;
  notStated: string;
  tableNote: string;
  /** The one line about Fineguide's own plans, under the table and on the hub: `price` is "€100". */
  fgPlans: { text: (price: string) => string; link: string };
  sourcesHeading: string;
  faqHeading: string;
  keepReading: string;
  productPages: string;
  otherComparisons: string;
  readComparison: string;
  correction: string;
  ctaPrimary: string;
  ctaSecondary: string;
  links: { pricing: string; assistants: string; crm: string; voiceQa: string; contact: string };
  crumb: string;
}

export const LABELS: Record<CompareLang, CompareLabels> = {
  en: {
    eyebrow: 'Comparison',
    hubEyebrow: 'Compare',
    checkedOn: 'Checked on vendor pages, 21 October 2026',
    checkedPrefix: 'Checked on vendor pages,',
    categories: { crm: 'CRMs', 'live-chat': 'Live chat and AI chatbots', 'help-desk': 'Help desks and customer support', automation: 'Business automation', 'call-center': 'Call center, voice AI and speech analytics' },
    shortAnswer: 'Short answer',
    rows: {
      ai: 'AI agent',
      channels: 'Messaging channels',
      phone: 'Phone calls',
      callScoring: 'Call-quality scoring',
      languages: 'Languages',
      data: 'Data and deployment',
    },
    notStated: 'Not stated on the vendor pages we checked.',
    tableNote:
      'Competitor facts come from each vendor’s own pages, read on 21 October 2026. Vendors change their products often, so check the linked page before you decide. Numbers in brackets point to the sources at the bottom of this page.',
    fgPlans: {
      text: (price) => `Fineguide’s plans: Free, then from ${price} a month for the whole organization —`,
      link: 'see pricing',
    },
    sourcesHeading: 'Sources (checked 2026-10-21)',
    faqHeading: 'Questions people ask',
    keepReading: 'Keep reading',
    productPages: 'Fineguide, module by module',
    otherComparisons: 'Other comparisons',
    readComparison: 'Read the comparison',
    correction: 'Spotted something out of date? Write to contact@fineguide.ai and we will correct it.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Schedule a demo',
    links: {
      pricing: 'Pricing and credits',
      assistants: 'AI assistants',
      crm: 'CRM',
      voiceQa: 'Voice QA call scoring',
      contact: 'Contact the team',
    },
    crumb: 'Compare',
  },
  ro: {
    eyebrow: 'Comparație',
    hubEyebrow: 'Comparații',
    checkedOn: 'Verificat pe paginile oficiale, 21 octombrie 2026',
    checkedPrefix: 'Verificat pe paginile oficiale,',
    categories: { crm: 'CRM-uri', 'live-chat': 'Chat live și chatboți AI', 'help-desk': 'Helpdesk și suport clienți', automation: 'Automatizarea afacerii', 'call-center': 'Call center, AI vocal și analiza apelurilor' },
    shortAnswer: 'Pe scurt',
    rows: {
      ai: 'Agent AI',
      channels: 'Canale de mesagerie',
      phone: 'Apeluri telefonice',
      callScoring: 'Evaluarea calității apelurilor',
      languages: 'Limbi',
      data: 'Date și instalare',
    },
    notStated: 'Nu apare pe paginile oficiale pe care le-am verificat.',
    tableNote:
      'Datele despre concurenți vin de pe paginile oficiale ale fiecărui furnizor, citite pe 21 octombrie 2026. Furnizorii își schimbă des produsele, așa că verificați pagina indicată înainte să decideți. Numerele din paranteze trimit la sursele de la finalul paginii.',
    fgPlans: {
      text: (price) => `Planurile Fineguide: Free, apoi de la ${price} pe lună pentru toată organizația —`,
      link: 'vedeți prețurile',
    },
    sourcesHeading: 'Surse (verificate pe 2026-10-21)',
    faqHeading: 'Întrebări frecvente',
    keepReading: 'Citiți mai departe',
    productPages: 'Fineguide, modul cu modul',
    otherComparisons: 'Alte comparații',
    readComparison: 'Citiți comparația',
    correction: 'Ați găsit ceva depășit? Scrieți-ne la contact@fineguide.ai și corectăm.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați un demo',
    links: {
      pricing: 'Prețuri și credite',
      assistants: 'Asistenți AI',
      crm: 'CRM',
      voiceQa: 'Voice QA, evaluarea apelurilor',
      contact: 'Scrieți-ne',
    },
    crumb: 'Comparații',
  },
  ru: {
    eyebrow: 'Сравнение',
    hubEyebrow: 'Сравнения',
    checkedOn: 'Проверено по официальным страницам 21 октября 2026',
    checkedPrefix: 'Проверено по официальным страницам',
    categories: { crm: 'CRM', 'live-chat': 'Онлайн-чаты и ИИ-чат-боты', 'help-desk': 'Хелпдески и поддержка клиентов', automation: 'Автоматизация бизнеса', 'call-center': 'Колл-центр, голосовой ИИ и речевая аналитика' },
    shortAnswer: 'Коротко',
    rows: {
      ai: 'ИИ-агент',
      channels: 'Мессенджеры и каналы',
      phone: 'Телефонные звонки',
      callScoring: 'Оценка качества звонков',
      languages: 'Языки',
      data: 'Данные и размещение',
    },
    notStated: 'Не указано на проверенных нами страницах вендора.',
    tableNote:
      'Данные о конкурентах взяты с официальных страниц каждого вендора 21 октября 2026 года. Вендоры часто меняют свои продукты, поэтому, прежде чем решать, проверьте страницу по ссылке. Числа в скобках ведут к источникам внизу страницы.',
    fgPlans: {
      text: (price) => `Тарифы Fineguide: Free, затем от ${price} в месяц за всю организацию —`,
      link: 'подробнее о ценах',
    },
    sourcesHeading: 'Источники (проверено 2026-10-21)',
    faqHeading: 'Частые вопросы',
    keepReading: 'Читайте также',
    productPages: 'Fineguide по модулям',
    otherComparisons: 'Другие сравнения',
    readComparison: 'Читать сравнение',
    correction: 'Нашли устаревшие данные? Напишите на contact@fineguide.ai — исправим.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    links: {
      pricing: 'Цены и кредиты',
      assistants: 'ИИ-ассистенты',
      crm: 'CRM',
      voiceQa: 'Voice QA: оценка звонков',
      contact: 'Связаться с командой',
    },
    crumb: 'Сравнения',
  },
};

/** "Checked on vendor pages, 25 November 2026" in the page's language, from an ISO date. */
export function checkedLine(lang: 'en' | 'ro' | 'ru', iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  const date = new Intl.DateTimeFormat({ en: 'en-GB', ro: 'ro-RO', ru: 'ru-RU' }[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
  return `${LABELS[lang].checkedPrefix} ${date}`;
}
