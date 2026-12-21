/**
 * The programmatic pages as the site renders them: the records in src/data/pseo that pass the quality gate
 * (src/pseo/gate.mjs; sources from the committed cache, which `npm run build` refreshes first through
 * `check:pseo --build`), their labels, groups and the links between them and the rest of the site.
 */
import { runGate } from './load.mjs';
import { SETS, SITE, humanize, addressParts, categoryOf } from './config.mjs';
import { COMPARE_PAGES } from '../data/compare';
import { BEST_GUIDES } from '../data/best';
import { blogPosts } from '../blog';
import { renderMarkdown } from '../blog';
import { GROUP_NAMES, SET_COPY, UI, splitLang } from './lang.mjs';
import { solution } from '../data/solutions';

export type SetId = 'integrations' | 'alternatives' | 'vs' | 'industries' | 'templates' | 'guides';
/** The languages a programmatic page is written in (src/pseo/lang.mjs). */
export type PseoLang = 'en' | 'ro' | 'ru';
export interface PseoRecord {
  set: SetId;
  slug: string;
  lang: PseoLang;
  title: string;
  description: string;
  h1: string;
  target_phrase: string;
  answer: string;
  takeaways: string[];
  sections: Array<{ h2: string; md: string }>;
  table?: { caption?: string; columns: string[]; rows: string[][] };
  steps?: Array<{ name: string; text: string; screen?: string }>;
  faq: Array<{ q: string; a: string }>;
  related: string[];
  sources?: Array<{ url: string; title: string; read: string }>;
  screens?: string[];
  template?: string | { title?: string; md?: string; intro?: string };
  category?: string;
  kind?: string;
  industry?: string;
  solution?: string;
  updated: string;
  /** Set by the gate: the page's address and its file. */
  path: string;
  file: string;
}

let cache: ReturnType<typeof load> | null = null;
async function load() {
  const r = await runGate({ refresh: 'none' });
  const records = r.accepted as unknown as PseoRecord[];
  if (r.refused.length) console.log(`[pseo] ${records.length} page(s) rendered, ${r.refused.length} record(s) skipped (npm run check:pseo lists why)`);
  return { records, refused: r.refused };
}
/** Every record in one language (English unless asked) that passed the gate, by address. */
export async function pseoRecords(set?: SetId, lang: PseoLang = 'en'): Promise<PseoRecord[]> {
  cache ??= load();
  const { records } = await cache;
  return records.filter((r) => (r.lang ?? 'en') === lang && (!set || r.set === set));
}

/** Every record that passed the gate, in every language. */
async function allRecords(): Promise<PseoRecord[]> {
  cache ??= load();
  return (await cache).records;
}

/**
 * A page's copies in the other languages that passed the gate, English first: [lang, path] pairs for hreflang and the
 * language switch. Twins share the set and the slug.
 */
export async function twins(r: PseoRecord): Promise<Array<[PseoLang, string]>> {
  const key = `${r.set}:${parts(r).join('/')}`;
  const order: PseoLang[] = ['en', 'ro', 'ru'];
  return (await allRecords())
    .filter((x) => `${x.set}:${parts(x).join('/')}` === key)
    .map((x): [PseoLang, string] => [x.lang ?? 'en', x.path])
    .sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
}

/** The languages a set's hub exists in (English always; Romanian and Russian once the set has a page in them). */
export async function hubLangs(set: SetId): Promise<PseoLang[]> {
  const rs = await allRecords();
  return (['en', 'ro', 'ru'] as PseoLang[]).filter((l) => l === 'en' || rs.some((r) => r.set === set && r.lang === l));
}

/** A set's names and hub copy in a language: the English ones from SETS, the others from src/pseo/lang.mjs. */
export function setCopy(set: SetId, lang: PseoLang) {
  const S = SETS[set];
  if (lang === 'en') return { label: S.label, singular: S.singular, base: S.base, ...S.hub };
  const c = (SET_COPY as any)[lang][set];
  return { ...S.hub, ...c, base: `/${lang}${S.base}` };
}

/** The fixed wording of a Romanian or Russian programmatic page (src/pseo/lang.mjs UI). */
export const ui = (lang: 'ro' | 'ru') => (UI as any)[lang] as Record<string, any>;

/** The two parts of a two-level address (industry + solution, kind + slug). */
export const parts = (r: PseoRecord): string[] => addressParts(r) ?? [];

/** The group a record is listed under on its hub (in the record's language). */
export function groupOf(r: PseoRecord): string {
  let g: string;
  if (r.set === 'industries') g = humanize(parts(r)[0] ?? 'other');
  else if (r.set === 'templates') g = humanize(parts(r)[0] ?? 'other');
  else g = categoryOf(r);
  const lang = r.lang ?? 'en';
  return lang === 'en' ? g : ((GROUP_NAMES as any)[lang][g] ?? g);
}

/** The record's name in a list: its title without a trailing "| Fineguide". */
export const listName = (r: PseoRecord): string => r.title.replace(/\s*[|·–-]\s*Fine\s?guide(\.ai)?\s*$/i, '').trim();

// ── labels for the site's own pages, for "related" links ─────────────────────────────────────────────────────
const PAGE_LABELS: Record<string, string> = {
  '/': 'Fineguide home',
  '/ai-assistants/': 'AI Assistants',
  '/crm/': 'AI CRM',
  '/messages/': 'Messages & Inbox',
  '/call-scoring/': 'Voice QA: call scoring',
  '/voice-ai/': 'AI Telephony',
  '/campaigns/': 'Outbound call campaigns',
  '/workspace/': 'Workspace',
  '/automations/': 'Automations',
  '/mcp/': 'MCP server',
  '/pricing/': 'Pricing',
  '/business-automation/': 'AI business automation',
  '/omnichannel-chatbot/': 'Omnichannel AI chatbot',
  '/ai-customer-service/': 'AI customer service',
  '/ai-call-center/': 'AI call center software',
  '/help-desk/': 'Help desk',
  '/knowledge-base/': 'AI knowledge base',
  '/website-ai-chatbot/': 'Website AI chatbot',
  '/whatsapp-ai-chatbot/': 'WhatsApp AI chatbot',
  '/telegram-ai-bot/': 'Telegram AI bot',
  '/instagram-ai-chatbot/': 'Instagram AI chatbot',
  '/messenger-ai-chatbot/': 'Messenger AI chatbot',
  '/jivochat-ai-bot/': 'JivoChat AI bot',
  '/ai-email-assistant/': 'AI email assistant',
  '/industries/real-estate/': 'Fineguide for real estate',
  '/industries/ecommerce/': 'Fineguide for online stores',
  '/industries/clinics/': 'Fineguide for clinics and services',
  '/industries/education/': 'Fineguide for education',
  '/industries/hotels-travel/': 'Fineguide for hotels and travel',
  '/enterprise/': 'Fineguide for enterprise',
  '/partners/': 'Partner program',
  '/about/': 'About Fineguide',
  '/facts/': 'Fineguide at a glance',
  '/contact/': 'Contact',
  '/schedule-demo/': 'Book a demo',
  '/compare/': 'All Fineguide comparisons',
  '/best/': 'Software guides',
  '/blog/': 'Blog',
  '/changelog/': 'What’s new in Fineguide',
  '/integrations/': 'All integrations',
  '/alternatives/': 'Software alternatives',
  '/vs/': 'X vs Y comparisons',
  '/templates/': 'Templates',
  '/industries/': 'Fineguide by industry',
  '/guides/': 'How-to guides',
  '/docs/': 'Developer docs',
};

// The same for the Romanian and Russian pages the programmatic pages link to.
const PAGE_LABELS_LOCAL: Record<'ro' | 'ru', Record<string, string>> = {
  ro: {
    '/': 'Fineguide: pagina principală',
    '/ai-assistants/': 'Asistenți AI',
    '/crm/': 'CRM cu AI',
    '/messages/': 'Mesaje și inbox comun',
    '/call-scoring/': 'Voice QA: evaluarea apelurilor',
    '/voice-ai/': 'Telefonie AI: agent vocal',
    '/campaigns/': 'Campanii de apeluri AI',
    '/workspace/': 'Spațiu de lucru',
    '/automations/': 'Automatizări',
    '/mcp/': 'Server MCP',
    '/pricing/': 'Prețuri',
    '/business-automation/': 'Automatizarea afacerii cu AI',
    '/omnichannel-chatbot/': 'Chatbot AI omnicanal',
    '/ai-customer-service/': 'Serviciu clienți cu AI',
    '/ai-call-center/': 'Software AI pentru call center',
    '/help-desk/': 'Help desk',
    '/knowledge-base/': 'Bază de cunoștințe AI',
    '/website-ai-chatbot/': 'Chatbot AI pentru site',
    '/whatsapp-ai-chatbot/': 'Chatbot AI pentru WhatsApp',
    '/telegram-ai-bot/': 'Bot AI pentru Telegram',
    '/instagram-ai-chatbot/': 'Chatbot AI pentru Instagram',
    '/messenger-ai-chatbot/': 'Chatbot AI pentru Messenger',
    '/jivochat-ai-bot/': 'Bot AI pentru JivoChat',
    '/ai-email-assistant/': 'Asistent AI pentru email',
    '/enterprise/': 'Fineguide pentru companii mari',
    '/partners/': 'Program de parteneri',
    '/about/': 'Despre Fineguide',
    '/facts/': 'Fineguide pe scurt',
    '/contact/': 'Contact',
    '/schedule-demo/': 'Programați un demo',
    '/compare/': 'Toate comparațiile Fineguide',
    '/best/': 'Ghiduri de software',
  },
  ru: {
    '/': 'Fineguide: главная',
    '/ai-assistants/': 'ИИ-ассистенты',
    '/crm/': 'CRM с ИИ',
    '/messages/': 'Сообщения и общий inbox',
    '/call-scoring/': 'Voice QA: оценка звонков',
    '/voice-ai/': 'ИИ-телефония: голосовой бот',
    '/campaigns/': 'ИИ-обзвоны',
    '/workspace/': 'Рабочее пространство',
    '/automations/': 'Автоматизации',
    '/mcp/': 'MCP-сервер',
    '/pricing/': 'Тарифы',
    '/business-automation/': 'Автоматизация бизнеса с ИИ',
    '/omnichannel-chatbot/': 'Омниканальный ИИ чат-бот',
    '/ai-customer-service/': 'ИИ для обслуживания клиентов',
    '/ai-call-center/': 'ИИ-софт для колл-центра',
    '/help-desk/': 'Хелпдеск',
    '/knowledge-base/': 'ИИ база знаний',
    '/website-ai-chatbot/': 'ИИ чат-бот для сайта',
    '/whatsapp-ai-chatbot/': 'ИИ чат-бот для WhatsApp',
    '/telegram-ai-bot/': 'ИИ-бот для Telegram',
    '/instagram-ai-chatbot/': 'ИИ чат-бот для Instagram',
    '/messenger-ai-chatbot/': 'ИИ чат-бот для Messenger',
    '/jivochat-ai-bot/': 'ИИ-бот для JivoChat',
    '/ai-email-assistant/': 'ИИ-ассистент для почты',
    '/enterprise/': 'Fineguide для крупных компаний',
    '/partners/': 'Партнёрская программа',
    '/about/': 'О Fineguide',
    '/facts/': 'Fineguide в фактах',
    '/contact/': 'Контакты',
    '/schedule-demo/': 'Записаться на демо',
    '/compare/': 'Все сравнения Fineguide',
    '/best/': 'Обзоры программ',
  },
};

/** A site path's name for a link (in the path's language). */
export async function pageLabel(path: string): Promise<string> {
  const p = path.split('#')[0].endsWith('/') ? path.split('#')[0] : `${path.split('#')[0]}/`;
  const rec = (await allRecords()).find((r) => r.path === p);
  if (rec) return listName(rec);
  const { lang, path: base } = splitLang(p);
  if (lang === 'ro' || lang === 'ru') {
    const L = lang as 'ro' | 'ru';
    if (PAGE_LABELS_LOCAL[L][base]) return PAGE_LABELS_LOCAL[L][base];
    const hub = /^\/(integrations|alternatives|vs|industries|guides)\/$/.exec(base);
    if (hub) return setCopy(hub[1] as SetId, L).label;
    const c = /^\/compare\/([^/]+)\/$/.exec(base);
    const cp = c && COMPARE_PAGES.find((x) => x.slug === c[1]);
    if (cp) return `Fineguide vs ${(cp.label as any)[L] ?? cp.label.en}`;
    const b = /^\/best\/([^/]+)\/$/.exec(base);
    const bg = b && BEST_GUIDES.find((x) => x.slug === b[1]);
    if (bg) return (bg.copy as any)[L]?.crumb ?? bg.copy.en.crumb;
    const ind = /^\/industries\/([^/]+)\/$/.exec(base);
    if (ind) {
      try {
        return solution(`industries/${ind[1]}`).copy[L].meta.title.replace(/\s*\|\s*Fineguide.*$/, '');
      } catch {}
    }
    return humanize(base.split('/').filter(Boolean).pop() ?? '');
  }
  if (PAGE_LABELS[p]) return PAGE_LABELS[p];
  const cmp = /^\/compare\/([^/]+)\/$/.exec(p);
  const page = cmp && COMPARE_PAGES.find((c) => c.slug === cmp[1]);
  if (page) return `Fineguide vs ${page.label.en}`;
  const best = /^\/best\/([^/]+)\/$/.exec(p);
  const g = best && BEST_GUIDES.find((x) => x.slug === best[1]);
  if (g) return g.copy.en.crumb;
  if (p.startsWith('/blog/')) {
    const post = (await blogPosts()).find((x) => x.path === p);
    if (post) return post.title;
  }
  const last = p.split('/').filter(Boolean).pop() ?? '';
  return humanize(last);
}

/** The programmatic pages that link to a page of the site (its "related" names it), for the links back; only those of `sets` when given. */
export async function pagesLinkingTo(path: string, limit = 8, sets?: SetId[]): Promise<PseoRecord[]> {
  const order: SetId[] = ['integrations', 'industries', 'alternatives', 'vs', 'templates', 'guides'];
  const p = path.endsWith('/') ? path : `${path}/`;
  return (await pseoRecords(undefined, splitLang(p).lang as PseoLang))
    .filter((r) => !sets || sets.includes(r.set))
    .filter((r) => r.path !== p && r.related.some((l) => (l.split('#')[0].endsWith('/') ? l.split('#')[0] : `${l.split('#')[0]}/`) === p))
    .sort((a, b) => order.indexOf(a.set) - order.indexOf(b.set) || a.path.localeCompare(b.path))
    .slice(0, limit);
}

/** Markdown as the page's HTML (sanitised like the blog's). */
export const md = async (text: string): Promise<string> => (await renderMarkdown(text)).html;

/** "10 December 2026" ("10 decembrie 2026", "10 декабря 2026 г." in Romanian and Russian). */
export const longDate = (iso: string, lang: PseoLang = 'en'): string =>
  new Intl.DateTimeFormat({ en: 'en-GB', ro: 'ro-RO', ru: 'ru-RU' }[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));

export { SETS, SITE };
