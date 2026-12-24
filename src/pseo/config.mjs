// @ts-check
/**
 * The programmatic pages ("pseo"): one JSON record per page in src/data/pseo/<set>/, imported from the content
 * helpers' folder (src/pseo/import.mjs), checked by the quality gate (src/pseo/gate.mjs) and rendered by
 * src/components/pseo/. This file is what every part agrees on: the sets, their addresses, their minimums, and which
 * addresses are English-only (no Romanian, Russian or made-language copy, so no language switch to one, no made copy
 * after the build, no alternates in the sitemap).
 */

import { MCP_TOOLS_SET } from './mcp-tools/set.mjs';
import { splitLang } from './lang.mjs';

export const SITE = 'https://fineguide.ai';

/** Where the records live in the repo (the source of truth once imported). */
export const DATA_DIR = 'src/data/pseo';
/** Where the screenshots the records use are copied to (`media/screens/<file>` → `/images/pseo/screens/<file>`). */
export const SCREENS_DIR = 'public/images/pseo/screens';
export const SCREENS_URL = '/images/pseo/screens';
/** The sources' last answers, kept in the repo so a build checks only the addresses it has never seen. */
export const SOURCE_CACHE = 'src/data/pseo/_source-check.json';

/**
 * @typedef {{
 *   id: 'integrations' | 'alternatives' | 'vs' | 'industries' | 'templates' | 'guides',
 *   base: string,
 *   levels: 1 | 2,
 *   minWords: number,
 *   label: string,
 *   singular: string,
 *   table?: boolean,
 *   pick?: boolean,
 *   noPrices?: boolean,
 *   sources?: boolean,
 *   og: string,
 *   steps?: number,
 *   screens?: number,
 *   hub: { title: string, description: string, h1: string, h1Accent: string, intro: string, groupBy: string, groups?: string[] },
 * }} SetConfig
 */

/** @type {Record<string, SetConfig>} */
export const SETS = {
  integrations: {
    id: 'integrations',
    base: '/integrations/',
    levels: 1,
    minWords: 700,
    label: 'Integrations',
    singular: 'Integration',
    og: '/images/og/pseo-integrations.png',
    hub: {
      title: 'Fineguide integrations: channels, CRMs and tools',
      description:
        'Every channel, CRM and tool Fineguide connects to, one page each: what the connection does, how to set it up in the app, and what the AI assistant does there.',
      h1: 'Integrations:',
      h1Accent: ' every channel and tool Fineguide connects to',
      intro:
        'One page per connection that exists in the Fineguide app today: what it does, the setup steps as the app names them, what the AI assistant does on that channel, and the questions people ask before they connect it.',
      groupBy: 'Kind of connection',
    },
  },
  alternatives: {
    id: 'alternatives',
    base: '/alternatives/',
    levels: 1,
    minWords: 1400,
    label: 'Alternatives',
    singular: 'Alternatives',
    table: true,
    pick: true,
    noPrices: true,
    sources: true,
    og: '/images/og/pseo-alternatives.png',
    hub: {
      title: 'Software alternatives, compared with sources',
      description:
        'Alternatives to the chat, CRM, help desk, voice and call-center tools people use: what each does well, who it suits, every outside fact linked and dated.',
      h1: 'Alternatives:',
      h1Accent: ' what else to look at, and who each tool suits',
      intro:
        'Each page starts from one product people already use or consider, says what it does well, and lays out four to six alternatives, Fineguide among them, with a capability table and who each one fits. Every fact about another product links to that vendor’s own page with the date it was read. No prices: they change too often to compare fairly.',
      groupBy: 'Category',
    },
  },
  vs: {
    id: 'vs',
    base: '/vs/',
    levels: 1,
    minWords: 1400,
    label: 'Comparisons',
    singular: 'Comparison',
    table: true,
    pick: true,
    noPrices: true,
    sources: true,
    og: '/images/og/pseo-vs.png',
    hub: {
      title: 'Software head-to-heads: X vs Y, with sources',
      description:
        'Two tools people weigh against each other, side by side: what each does well, a capability table, who should pick which, every fact linked to the vendor and dated.',
      h1: 'X vs Y:',
      h1Accent: ' two tools side by side, then a third option',
      intro:
        'Head-to-head pages for tools that are often compared with each other: a capability table from each vendor’s own pages, who each one suits, and Fineguide as a third option at the end. For Fineguide against one tool, see the comparisons at /compare/.',
      groupBy: 'Category',
    },
  },
  industries: {
    id: 'industries',
    base: '/industries/',
    levels: 2,
    minWords: 900,
    label: 'Industries',
    singular: 'Industry',
    og: '/images/og/pseo-industries.png',
    hub: {
      title: 'Fineguide by industry: AI receptionist, chat, call scoring',
      description:
        'How businesses in each industry use Fineguide: an AI receptionist, a website chatbot, call scoring, a WhatsApp assistant or a CRM, with example questions, rules and workflows.',
      h1: 'Industries:',
      h1Accent: ' what Fineguide does for your kind of business',
      intro:
        'For each industry, the solutions that fit it: the questions its customers ask, an example FAQ set, example call-scoring rules, a workflow and the numbers to watch.',
      groupBy: 'Industry',
    },
  },
  templates: {
    id: 'templates',
    base: '/templates/',
    levels: 2,
    minWords: 600,
    label: 'Templates',
    singular: 'Template',
    og: '/images/og/pseo-templates.png',
    hub: {
      title: 'Free templates: call scorecards, FAQs, scripts, workflows',
      description:
        'Ready-to-use templates: call-quality scorecards with rules and weights, assistant FAQ and persona starters, workflow templates and call scripts, each explained.',
      h1: 'Templates:',
      h1Accent: ' scorecards, FAQs, scripts and workflows to copy',
      intro:
        'Templates you can use as they are or adapt: call-quality scorecards with their rules and weights, FAQ and persona starters for an AI assistant, workflow templates and call scripts. Each page explains how to use it, in Fineguide or anywhere else.',
      groupBy: 'Kind',
    },
  },
  guides: {
    id: 'guides',
    base: '/guides/',
    levels: 1,
    minWords: 900,
    label: 'How-to guides',
    singular: 'How-to guide',
    // A guide is a job done in the app: its steps (with the app's own screens) are what the page is for.
    steps: 3,
    screens: 3,
    og: '/images/og/pseo-guides.png',
    hub: {
      title: 'Fineguide how-to guides: one job, step by step',
      description:
        'How to do one job at a time with Fineguide, step by step with the app’s own screens: website chat, knowledge, WhatsApp and the team, phone, call scoring, CRM.',
      h1: 'How-to guides:',
      h1Accent: ' one job at a time, step by step in the app',
      intro:
        'Each guide takes one job, such as answering WhatsApp messages automatically or scoring every sales call, and walks through it in the Fineguide app with the menu names the app shows and real screenshots, then a worked example, the mistakes to avoid while doing it and how to check that it works.',
      groupBy: 'Area',
      groups: ['Website chat', 'Knowledge and answers', 'Messaging and the team', 'Phone', 'Call scoring', 'CRM', 'Automation and developers'],
    },
  },
};
// The MCP tools pages (/mcp/tools/<group>/ and /mcp/tools/<group>/<action>/): src/pseo/mcp-tools/set.mjs.
Object.assign(SETS, { 'mcp-tools': MCP_TOOLS_SET });

export const SET_IDS = /** @type {Array<keyof typeof SETS>} */ (Object.keys(SETS));

/** The sitemaps of their own (/sitemaps/<name>.xml), listed in /sitemap-index.xml; pseo-ro and pseo-ru list the
 *  Romanian and Russian programmatic pages and their hubs (src/pseo/lang.mjs). */
export const SITEMAP_SETS = ['integrations', 'alternatives', 'vs', 'industries', 'templates', 'guides', 'changelog', 'changes', 'pseo-ro', 'pseo-ru'];

/** Solutions an industry page can be about (the second part of /industries/<industry>/<solution>/). */
export const INDUSTRY_SOLUTIONS = ['ai-receptionist', 'website-chatbot', 'call-scoring', 'whatsapp-assistant', 'crm'];

const PART = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * The parts of a record's address under its set: one for integrations/alternatives/vs, two for industries
 * (industry, solution) and templates (kind, slug). A two-part address comes from `slug` written as "a/b", from
 * explicit fields (`industry` + `solution`, `kind`), or, for industries, from a slug that ends in a known solution
 * ("dental-clinics-ai-receptionist"). Null when it cannot be worked out.
 * @param {any} r
 * @returns {string[] | null}
 */
export function addressParts(r) {
  const set = SETS[r?.set];
  if (!set || typeof r.slug !== 'string') return null;
  const slug = r.slug.trim().replace(/^\/+|\/+$/g, '');
  /** @type {string[]} */
  let parts;
  if (/** @type {any} */ (set).deep && slug.includes('/')) parts = slug.split('/');
  else if (set.levels === 1) parts = [slug];
  else if (slug.includes('/')) parts = slug.split('/');
  else if (set.id === 'industries') {
    if (r.industry && r.solution) parts = [String(r.industry), String(r.solution)];
    else {
      const sol = INDUSTRY_SOLUTIONS.find((s) => slug.endsWith(`-${s}`));
      parts = sol ? [slug.slice(0, -sol.length - 1), sol] : [];
    }
  } else parts = r.kind ? [String(r.kind), slug] : [];
  if ((/** @type {any} */ (set).deep ? parts.length > 2 : parts.length !== set.levels) || !parts.every((p) => PART.test(p))) return null;
  return parts;
}

/**
 * A record's page address ('/integrations/whatsapp/'), or null. A Romanian or Russian record (src/pseo/lang.mjs) has
 * its English twin's address under the language's prefix ('/ro/integrations/whatsapp/').
 * @param {any} r
 */
export function recordPath(r) {
  const parts = addressParts(r);
  if (!parts) return null;
  const prefix = r.lang === 'ro' || r.lang === 'ru' ? `/${r.lang}` : '';
  return `${prefix}${SETS[r.set].base}${parts.join('/')}/`;
}

/** A stable id for a record: its address. @param {any} r */
export const recordId = (r) => recordPath(r) ?? `${r?.set ?? '?'}:${r?.slug ?? '?'}`;

/** The hubs and pages of their own that exist in English only. */
export const ENGLISH_ONLY_HUBS = ['/integrations/', '/alternatives/', '/vs/', '/templates/', '/industries/', '/guides/', '/changelog/', '/changes/', '/docs/'];

/**
 * Hand-written pages not translated yet: the call-scoring offer and the free call score tool. English only (no /ro/ or
 * /ru/ twin and no made-language copy, so the first-visit language redirect leaves them alone), listed in /sitemap.xml
 * with no alternates. A page leaves this list the day its Romanian and Russian copies are written.
 */
export const ENGLISH_ONLY_PAGES = ['/call-scoring/', '/call-coaching/', '/tools/call-score/'];

/**
 * Whether an address is one of the English-only pages: the set hubs, everything under /integrations/, /alternatives/,
 * /vs/, /templates/, /guides/, /changelog/ and /changes/ ("What changed"), and the industry pages two levels deep (/industries/<industry>/<solution>/). The
 * older industry pages one level deep (/industries/clinics/) are in every language and stay as they are.
 * @param {string} path
 */
export function isEnglishOnly(path) {
  const p = path.endsWith('/') ? path : `${path}/`;
  if (ENGLISH_ONLY_HUBS.includes(p) || ENGLISH_ONLY_PAGES.includes(p)) return true;
  if (p.startsWith('/voice-ai-index/')) return true; // the Voice AI index (src/pseo/voice-index/)
  if (p.startsWith('/mcp/tools/')) return true; // the MCP tools pages (src/pseo/mcp-tools/)
  if (/^\/(integrations|alternatives|vs|templates|guides|changelog|changes)\//.test(p)) return true;
  return /^\/industries\/[^/]+\/[^/]+\//.test(p);
}

/**
 * Whether an address, in any language, is a programmatic page or a set's hub ('/ro/integrations/whatsapp/',
 * '/integrations/'): those have copies only where a record exists, never the made languages.
 * @param {string} path
 */
export function isPseoAddress(path) {
  const p = splitLang(path.endsWith('/') ? path : `${path}/`).path;
  return isEnglishOnly(p) && !['/changelog/', '/changes/', '/docs/', ...ENGLISH_ONLY_PAGES].includes(p) && !/^\/(changelog|changes|docs)\//.test(p) && !p.startsWith('/voice-ai-index/');
}

/**
 * The group a record is listed under on its hub when it does not name a `category`: integrations by what they
 * connect, alternatives and vs pages by the kind of tool (the first tool named in a vs slug).
 */
const CATEGORY_WORDS = /** @type {Array<[RegExp, string]>} */ ([
  [/^(whatsapp|telegram|instagram|facebook-messenger|messenger|discord|slack|email|website-chat|viber|line|sms)/, 'Messaging channels'],
  [/^(3cx|asterisk|freepbx|sip|twilio|pbx|android-call|moldcell|telnyx|vonage|zadarma|phone)/, 'Phone systems and calls'],
  [/^(amocrm|kommo|pipedrive|zendesk|helpscout|help-scout|hubspot|salesforce|google-calendar|bitrix|zoho|freshdesk|jivo)/, 'CRMs, help desks and calendars'],
  [/^(chatgpt|claude|cursor|gemini|copilot|mcp)/, 'AI apps (MCP)'],
  [/^(rest-api|webhooks|api|n8n|zapier|make|power-bi)/, 'Developers and automation'],
]);
const TOOL_KINDS = /** @type {Array<[RegExp, string]>} */ ([
  [/^(intercom|tidio|crisp|livechat|drift|jivochat|jivo|chatbase|botpress|voiceflow|landbot|manychat|respond-io|trengo|gorgias|chatfuel|wati)/, 'Chat and chatbots'],
  [/^(zendesk|freshdesk|help-scout|helpscout|gorgias|front|zoho-desk)/, 'Help desks'],
  [/^(hubspot|salesforce|pipedrive|kommo|amocrm|bitrix24|zoho|monday|close)/, 'CRMs'],
  [/^(zapier|make|n8n|pipedream|workato)/, 'Automation'],
  [/^(bland-ai|vapi|retell-ai|synthflow|goodcall|rosie|smith-ai|air-ai|aircall|talkdesk|five9|ringcentral|dialpad|callminer|observe-ai|gong|convin|my-ai-front-desk)/, 'Voice AI and call centers'],
]);
/** The how-to guides by area (the /guides/ hub's groups, in SETS.guides.hub.groups order); a guide not named here is listed under "More". */
const GUIDE_AREAS = /** @type {Record<string, string[]>} */ ({
  'Website chat': ['add-ai-chatbot-to-wordpress', 'add-ai-chatbot-to-shopify', 'add-ai-chatbot-to-wix', 'add-ai-chatbot-to-squarespace', 'put-ai-chat-on-a-qr-code', 'embed-ai-chat-in-a-help-page', 'add-voice-call-button-to-website-chat', 'collect-leads-from-website-chat'],
  'Knowledge and answers': ['keep-chatbot-answers-up-to-date', 'stop-chatbot-making-things-up', 'write-custom-instructions-for-ai-assistant', 'answer-customers-in-their-language', 'find-questions-your-chatbot-cannot-answer', 'give-one-chatbot-different-knowledge-per-location', 'let-chatbot-look-up-orders', 'let-customers-book-appointments-in-chat', 'what-is-a-conversational-ai-assistant'],
  'Messaging and the team': ['answer-whatsapp-messages-automatically', 'turn-whatsapp-chats-into-crm-leads', 'send-whatsapp-messages-from-a-workflow', 'take-over-a-chat-from-the-ai', 'set-business-hours-for-ai-assistant', 'route-chats-to-departments', 'reply-faster-with-canned-responses', 'invite-your-team-and-set-roles', 'get-notified-about-new-leads-and-requests'],
  Phone: ['answer-business-phone-after-hours', 'transfer-ai-calls-to-a-person', 'give-each-phone-number-its-own-assistant', 'confirm-appointments-by-phone', 'run-a-customer-satisfaction-survey-by-phone', 'reactivate-old-customers-with-ai-calls', 'set-calling-hours-for-ai-call-campaigns', 'make-sure-every-callback-request-is-called-back', 'call-center-phone-systems-for-small-business', 'what-is-a-contact-center'],
  'Call scoring': ['score-every-sales-call', 'find-calls-where-a-sale-was-missed', 'find-calls-that-need-a-manager-today', 'score-call-recordings-you-already-have', 'measure-call-quality-before-and-after-a-change', 'measure-first-call-resolution', 'check-agents-say-required-disclosures', 'send-call-scores-to-your-own-system', 'connect-aircall-to-voice-qa'],
  CRM: ['build-a-sales-pipeline', 'import-contacts-from-a-spreadsheet', 'tag-and-segment-contacts', 'merge-duplicate-contacts', 'track-why-deals-are-lost', 'forecast-sales-from-your-pipeline', 'track-follow-ups-on-a-task-board', 'add-custom-fields-to-deals'],
  'Automation and developers': ['manage-your-crm-from-chatgpt-or-claude', 'create-contacts-from-your-app-with-the-api', 'send-new-leads-to-your-own-system', 'extract-data-from-emails-automatically', 'test-a-workflow-before-turning-it-on', 'run-a-workflow-on-a-schedule', 'turn-chat-requests-into-support-tickets'],
});
/** @param {any} r */
export function categoryOf(r) {
  if (typeof r?.category === 'string' && r.category.trim()) return r.category.trim().charAt(0).toUpperCase() + r.category.trim().slice(1);
  const slug = String(r?.slug ?? '');
  if (r?.set === 'guides') return Object.entries(GUIDE_AREAS).find(([, slugs]) => slugs.includes(slug))?.[0] ?? 'More';
  const table = r?.set === 'integrations' ? CATEGORY_WORDS : TOOL_KINDS;
  return table.find(([re]) => re.test(slug))?.[1] ?? 'More';
}

/** Labels for words in addresses ('ai-receptionist' → 'AI receptionist'). @param {string} s */
export function humanize(s) {
  const words = s.split('-').map((w) => ({ ai: 'AI', crm: 'CRM', qa: 'QA', faq: 'FAQ', faqs: 'FAQs', sms: 'SMS', api: 'API', mcp: 'MCP', b2b: 'B2B', hr: 'HR', it: 'IT', seo: 'SEO', voip: 'VoIP', pbx: 'PBX', sip: 'SIP', whatsapp: 'WhatsApp', vs: 'vs' })[w] ?? w);
  const out = words.join(' ');
  return out.charAt(0).toUpperCase() + out.slice(1);
}
