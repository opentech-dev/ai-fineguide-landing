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

export type SetId = 'integrations' | 'alternatives' | 'vs' | 'industries' | 'templates' | 'guides';
export interface PseoRecord {
  set: SetId;
  slug: string;
  lang: 'en';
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
/** Every record that passed the gate, by address. */
export async function pseoRecords(set?: SetId): Promise<PseoRecord[]> {
  cache ??= load();
  const { records } = await cache;
  return set ? records.filter((r) => r.set === set) : records;
}

/** The two parts of a two-level address (industry + solution, kind + slug). */
export const parts = (r: PseoRecord): string[] => addressParts(r) ?? [];

/** The group a record is listed under on its hub. */
export function groupOf(r: PseoRecord): string {
  if (r.set === 'industries') return humanize(parts(r)[0] ?? 'other');
  if (r.set === 'templates') return humanize(parts(r)[0] ?? 'other');
  return categoryOf(r);
}

/** The record's name in a list: its title without a trailing "| Fineguide". */
export const listName = (r: PseoRecord): string => r.title.replace(/\s*[|·–-]\s*Fine\s?guide(\.ai)?\s*$/i, '').trim();

// ── labels for the site's own pages, for "related" links ─────────────────────────────────────────────────────
const PAGE_LABELS: Record<string, string> = {
  '/': 'Fineguide home',
  '/ai-assistants/': 'AI Assistants',
  '/crm/': 'AI CRM',
  '/messages/': 'Messages & Inbox',
  '/voice-qa/': 'Voice QA: call scoring',
  '/voice-ai/': 'AI Telephony',
  '/campaigns/': 'Outbound call campaigns',
  '/workspace/': 'Workspace',
  '/automations/': 'Automations',
  '/mcp/': 'MCP server',
  '/pricing/': 'Pricing',
  '/business-automation/': 'AI business automation',
  '/omnichannel-chatbot/': 'Omnichannel AI chatbot',
  '/ai-customer-service/': 'AI customer service',
  '/call-center/': 'AI call center software',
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

/** A site path's name for a link. */
export async function pageLabel(path: string): Promise<string> {
  const p = path.split('#')[0].endsWith('/') ? path.split('#')[0] : `${path.split('#')[0]}/`;
  const rec = (await pseoRecords()).find((r) => r.path === p);
  if (rec) return listName(rec);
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
  return (await pseoRecords())
    .filter((r) => !sets || sets.includes(r.set))
    .filter((r) => r.path !== p && r.related.some((l) => (l.split('#')[0].endsWith('/') ? l.split('#')[0] : `${l.split('#')[0]}/`) === p))
    .sort((a, b) => order.indexOf(a.set) - order.indexOf(b.set) || a.path.localeCompare(b.path))
    .slice(0, limit);
}

/** Markdown as the page's HTML (sanitised like the blog's). */
export const md = async (text: string): Promise<string> => (await renderMarkdown(text)).html;

/** "10 December 2026". */
export const longDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));

export { SETS, SITE };
