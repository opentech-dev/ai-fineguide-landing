// @ts-check
/**
 * The quality gate for the programmatic pages (the rules: the content spec the records are written to). A record
 * that breaks a rule is never rendered; the build log and `npm run check:pseo` name it with every reason. Checks:
 *
 * - required fields and their shapes (title ≤ 60 characters, description 120–160, answer ≤ 70 words, 3–5 takeaways,
 *   3–6 questions, 3–8 related links, every source with its address, title and the date it was read);
 * - enough words of its own (answer + sections + questions and answers; tables and code do not count), per set;
 * - not a near-copy: more than 30% of its five-word runs ("shingles") found in another page of the same set refuses
 *   the later page (the earlier `updated`, then the slug, keeps its place);
 * - banned words: the owner's other products, AI attribution ("made with AI"), the company placed in the wrong country;
 *   the assistant answering email (removed 2026-12-03);
 *   prices on alternatives and vs pages; headings that list Fineguide's limits ("when not to use", "is stronger");
 *   raw HTML in the Markdown;
 * - alternatives and vs: a table and a "Which should you pick?" section, and sources; guides: their steps and at least
 *   three screens of the app;
 * - Romanian and Russian records (src/pseo/lang.mjs): only in the sets that have them, the same rules in their own
 *   language (the "which should you pick" heading, headings that list limits, banned words, no money amounts at all),
 *   related links only to pages in the same language, and near-copies compared within the same language;
 * - every related link is a page of this site that exists (another programmatic page counts only if it passes too);
 * - every screenshot it uses is in the site (public/images/pseo/screens/);
 * - every source answers (from the cache the check command keeps; src/pseo/sources.mjs).
 */
import { createHash } from 'node:crypto';
import { SETS, addressParts, recordId, recordPath } from './config.mjs';
import { checkMcpRecord } from './mcp-tools/set.mjs';
import { informalHits } from './register.mjs';
import { BANNED_LOCAL, LOCAL_SETS, NEGATIVE_HEADING as NEGATIVE_LOCAL, PICK_HEADING, PRICE_LOCAL, splitLang, undefinedRobotTelefonic } from './lang.mjs';

/** @typedef {{ ok: boolean, status?: number, note?: string }} SourceAnswer */
/**
 * @typedef {{
 *   sitePaths: Set<string>,
 *   blogKnown: boolean,
 *   source: (url: string) => 'ok' | 'blocked' | 'dead' | 'unknown',
 *   screenExists: (file: string) => boolean,
 *   held?: Record<string, string>,
 * }} GateContext
 */
/** @typedef {{ id: string, file: string, set: string, reasons: string[] }} Refusal */

// ── text ─────────────────────────────────────────────────────────────────────────────────────────────────────────
/** Markdown as plain words: no code, tables, link targets, images or markup. @param {string} md */
export function plain(md) {
  return String(md ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .split('\n')
    .filter((l) => !/^\s*\|/.test(l))
    .join('\n')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`[^`]*`/g, ' ')
    .replace(/<https?:[^>]+>/g, ' ')
    .replace(/[#>*_~]+/g, ' ');
}

/** @param {string} text */
export const words = (text) => text.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? [];

/** The page's own prose: the answer, the sections and the questions and answers. @param {any} r */
export function prose(r) {
  return [
    r.answer ?? '',
    ...(Array.isArray(r.sections) ? r.sections.map((s) => `${s?.h2 ?? ''}\n${plain(s?.md ?? '')}`) : []),
    ...(Array.isArray(r.faq) ? r.faq.map((f) => `${f?.q ?? ''}\n${f?.a ?? ''}`) : []),
    // The example requests of the MCP tools pages, which are the page's own words too.
    ...(Array.isArray(r.examples) ? r.examples.map((e) => `${e?.ask ?? ''}\n${e?.does ?? ''}`) : []),
  ].join('\n');
}

/** Five-word runs. @param {string[]} w */
export function shingles(w, n = 5) {
  const out = new Set();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '));
  return out;
}

/** Every string a reader sees, one per line (for scans that must tell quoted text apart). @param {any} v @returns {string[]} */
function strings(v) {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === 'object') return Object.values(v).flatMap(strings);
  return [];
}

/** Everything a reader sees, for the banned-word scan. @param {any} r */
function visible(r) {
  return JSON.stringify([r.title, r.description, r.h1, r.answer, r.takeaways, r.sections, r.table, r.steps, r.faq, r.template, r.category, r.examples]);
}

// ── rules ────────────────────────────────────────────────────────────────────────────────────────────────────────
/**
 * The owner's other products and companies, which a Fineguide page never names. Kept as hashes (first 16 hex of the
 * SHA-256 of the lower-case name with no spaces) so this repo does not name them either; a word, or two words run
 * together, that hashes to one of them refuses the page.
 */
const OTHER_PRODUCTS = new Set(['7a6e40d491b969f0', 'a1b28e1099316c6e', 'abafa71752594103', '931001ab54881b1e', '84004f9d7d3dd47c', '22d2084f01936c56', '9276a7a8082b21ad']);
const h16 = (/** @type {string} */ w) => createHash('sha256').update(w).digest('hex').slice(0, 16);
/** The first word (or two words) of the text that name another product of the owner, or ''. @param {string} text */
export function otherProduct(text) {
  const w = text.toLowerCase().match(/[a-z]+/g) ?? [];
  for (let i = 0; i < w.length; i++) {
    if (OTHER_PRODUCTS.has(h16(w[i]))) return w[i];
    if (i + 1 < w.length && OTHER_PRODUCTS.has(h16(w[i] + w[i + 1]))) return `${w[i]} ${w[i + 1]}`;
  }
  return '';
}

/** [pattern, reason]: AI attribution, internal products, the company's location and phone. */
export const BANNED = [
  [/\bfine\s?guide\s+personal\s+agent\b/i, 'names an internal product (Personal Agent)'],
  [/\bmade (with|by) (ai|chatgpt|claude|gpt|an ai)\b/i, 'AI attribution ("made with AI")'],
  // Attribution of the page itself; a product feature ("reports can be created with AI") is not one.
  [/\b(this|the) (page|article|guide|content|text|post|comparison|template) (is|was) (ai|machine)[- ]generated\b/i, 'AI attribution ("AI-generated")'],
  [/\b(this|the) (page|article|guide|content|text|post|comparison|template) (is|was) (written|generated|created) (with|by) (ai|chatgpt|claude|gpt-?\d*|an ai|a language model)\b/i, 'AI attribution'],
  [/\+\s?373\b/, 'a Moldovan phone number (the company phone is +1 408 313 8452)'],
  [/\b(based|headquartered|located) in (moldova|chi[sș]in[aă]u)\b/i, 'places the company in Moldova (HQ is Delaware, USA)'],
  [/\b(private|secure|confidential)\s+(per[- ]user\s+)?(knowledge|learning)\s+context/i, 'calls per-user knowledge private or secure'],
  [/\banswers?\s+(whatsapp|whats app)[^.]{0,40}\binside\s+kommo\b/i, 'claims Fineguide answers WhatsApp inside Kommo'],
  // The assistant no longer drafts or sends email replies (removed 2026-12-03): email lands in the shared inbox and
  // people answer it. Refuses "the assistant answers WhatsApp, Telegram and email" and "assistants that answer email";
  // "collects name, email and phone" and "email lands in the same inbox" pass.
  [/\b(?:fine\s?guide(?:['’]s)?|assistants?)\b[^.;!?"\\\n]{0,60}?\b(?:answer(?:s|ing)?|repl(?:y|ies|ying)|respond(?:s|ing)?|handl(?:e|es|ing)|draft(?:s|ing)?|works? on|covers?|across)\b[^.;!?"\\\n]{0,160}?\b(?:whats\s?app|telegram|instagram|messenger|slack|chat|widget|website|sms)\b[^.;!?"\\\n]{0,60}?(?<!\b(?:name|phone|number)\s?)(?:,|\band\b|\bor\b)\s+e-?mails?\b(?!\s+(?:lands|arrives|comes|goes|from|in\b|into))/i, 'claims the Fineguide assistant answers email (it lands in the shared inbox for people to answer)'],
  [/\b(?:fine\s?guide(?:['’]s)?|assistants?)\b[^.;!?"\\\n]{0,60}?\b(?:answer(?:s|ing)?|repl(?:y|ies|ying)|respond(?:s|ing)?|draft(?:s|ing)?|handl(?:e|es|ing))\s+(?:on\s+|to\s+)?e-?mails?\b/i, 'claims the Fineguide assistant answers email (it lands in the shared inbox for people to answer)'],
];
/** Headings that list Fineguide's misses or limits (marketing promotes; fairness is said positively). */
const NEGATIVE_HEADING = /\bwhen not to\b|\bnot (the )?right (choice|fit)\b|\bis stronger\b|\bstronger than\b|\blimitations?\b|\bdrawbacks?\b|\bweakness(es)?\b|\bdownsides?\b|\bpros and cons\b|\bcons\b|\bwhere [^?]* (falls short|lacks)\b/i;
/** A price: a currency sign or code next to a number, or "per user per month" money talk. */
const PRICE = /(?:[$€£¥₹]\s?\d)|(?:\d[\d.,]*\s?(?:USD|EUR|GBP|usd|eur|dollars?|euros?)\b)|(?:\bper (?:user|seat|agent|month)\s*(?:\/|per)\s*(?:month|mo|year)\b)|(?:\/\s?(?:user|seat|agent)\s?\/\s?(?:mo|month)\b)/;
const RAW_HTML = /<\/?[a-z][a-z0-9-]*(?:\s[^<>]*)?\/?>/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** @param {unknown} v */
const str = (v) => typeof v === 'string' && v.trim().length > 0;
/** @param {string} p */
export const normPath = (p) => {
  const base = p.split('#')[0].split('?')[0];
  return base.endsWith('/') ? base : `${base}/`;
};

/**
 * The checks one record can fail on its own (everything but uniqueness and links to other programmatic pages).
 * @param {any} r
 * @param {GateContext} ctx
 * @returns {{ errors: string[], warnings: string[], words: number }}
 */
export function checkRecord(r, ctx) {
  const errors = [];
  const warnings = [];
  const set = SETS[r?.set];
  if (!set) return { errors: [`unknown set "${r?.set}" (one of ${Object.keys(SETS).join(', ')})`], warnings, words: 0 };
  if (!addressParts(r)) {
    errors.push(
      set.levels === 1
        ? `slug "${r.slug}" is not a lower-case-hyphen slug`
        : `slug "${r.slug}" does not give /${set.id}/<a>/<b>/: write it as "a/b"${set.id === 'industries' ? ' (industry/solution)' : ' (kind/slug)'}`,
    );
  }
  const lang = r.lang;
  const local = lang === 'ro' || lang === 'ru';
  if (local && !LOCAL_SETS.includes(set.id)) errors.push(`lang is "${lang}"; ${set.id} pages are English only`);
  else if (lang !== 'en' && !local) errors.push(`lang is "${lang}" (en, ro or ru)`);

  // Fields.
  if (!str(r.title)) errors.push('title is missing');
  else if (r.title.length > 60) errors.push(`title is ${r.title.length} characters (60 at most)`);
  if (!str(r.description)) errors.push('description is missing');
  else if (r.description.length < 120 || r.description.length > 160) errors.push(`description is ${r.description.length} characters (120–155)`);
  else if (r.description.length > 155) warnings.push(`description is ${r.description.length} characters (aim for 120–155)`);
  if (!str(r.h1)) errors.push('h1 is missing');
  if (!str(r.target_phrase)) errors.push('target_phrase is missing');
  if (!str(r.answer)) errors.push('answer is missing');
  else if (words(r.answer).length > 70) errors.push(`answer is ${words(r.answer).length} words (70 at most)`);
  if (!Array.isArray(r.takeaways) || r.takeaways.length < 3 || r.takeaways.length > 5 || !r.takeaways.every(str)) errors.push('takeaways: 3–5 sentences');
  if (!Array.isArray(r.sections) || !r.sections.length) errors.push('sections are missing');
  else if (!r.sections.every((s) => str(s?.h2) && str(s?.md))) errors.push('every section needs h2 and md');
  if (!Array.isArray(r.faq) || r.faq.length < 3 || r.faq.length > 6) errors.push(`faq: 3–6 questions (has ${Array.isArray(r.faq) ? r.faq.length : 0})`);
  else if (!r.faq.every((f) => str(f?.q) && str(f?.a))) errors.push('every faq item needs q and a');
  if (!Array.isArray(r.related) || r.related.length < 3 || r.related.length > 8) errors.push(`related: 3–8 links (has ${Array.isArray(r.related) ? r.related.length : 0})`);
  if (!str(r.updated) || !DATE.test(r.updated)) errors.push('updated must be YYYY-MM-DD');
  if (r.sources !== undefined && !Array.isArray(r.sources)) errors.push('sources must be a list');
  const sources = Array.isArray(r.sources) ? r.sources : [];
  sources.forEach((s, i) => {
    if (!str(s?.url) || !/^https:\/\//.test(s.url)) errors.push(`source ${i + 1}: url must be https://…`);
    if (!str(s?.title)) errors.push(`source ${i + 1}: title is missing`);
    if (!str(s?.read) || !DATE.test(s.read)) errors.push(`source ${i + 1} (${s?.url ?? '?'}): "read" date (YYYY-MM-DD) is missing — every outside fact is dated`);
  });
  if (set.sources && !sources.length) errors.push('no sources: every fact about another product needs its official page');
  if (r.table !== undefined) {
    const t = r.table;
    if (!Array.isArray(t?.columns) || !t.columns.length || !Array.isArray(t?.rows) || !t.rows.length) errors.push('table needs columns and rows');
    else if (!t.rows.every((row) => Array.isArray(row) && row.length === t.columns.length)) errors.push(`every table row needs ${t.columns.length} cells`);
  } else if (set.table) errors.push('a capability table is required on this set');
  const pick = local ? PICK_HEADING[lang] : PICK_HEADING.en;
  if (set.pick && Array.isArray(r.sections) && !r.sections.some((s) => pick.test(s?.h2 ?? ''))) {
    errors.push(`a "Which should you pick?" section is required on this set${local ? ` (${lang === 'ro' ? '"Pe care să-l alegeți?"' : '"Что выбрать?"'})` : ''}`);
  }
  if (r.steps !== undefined) {
    if (!Array.isArray(r.steps) || !r.steps.length || !r.steps.every((s) => str(s?.name) && str(s?.text))) errors.push('every step needs name and text');
  }
  if (set.steps && (!Array.isArray(r.steps) || r.steps.length < set.steps)) errors.push(`steps are required on ${set.id} pages (${set.steps} at least, has ${Array.isArray(r.steps) ? r.steps.length : 0})`);
  if (!Array.isArray(r.facts_from_code) || !r.facts_from_code.length) warnings.push('facts_from_code is empty (the audit trail for Fineguide claims)');

  // Words of its own.
  const n = words(prose(r)).length;
  const min = /** @type {any} */ (set).minWordsDeep && addressParts(r)?.length === 2 ? /** @type {any} */ (set).minWordsDeep : set.minWords;
  if (n < min) errors.push(`${n} words of prose (${min} at least for ${set.id}${min !== set.minWords ? ' action pages' : ''})`);
  if (set.id === 'mcp-tools') errors.push(...checkMcpRecord(r));

  // Banned words, headings, prices, raw HTML.
  const seen = visible(r);
  const other = otherProduct(seen);
  if (other) errors.push(`names another product of the owner ("${other}")`);
  for (const [re, why] of BANNED) {
    const m = /** @type {RegExp} */ (re).exec(seen);
    if (m) errors.push(`${why}: "${m[0]}"`);
  }
  if (local) {
    for (const [re, why] of BANNED_LOCAL) {
      const m = re.exec(seen);
      if (m) errors.push(`${why}: "${m[0]}"`);
    }
    if (lang === 'ro' && undefinedRobotTelefonic(seen)) errors.push('"robot telefonic" without defining it as "robot telefonic AI (un agent vocal care …)": read alone it means an answering machine');
    if (seen.includes('\uFFFD')) errors.push('a broken character (U+FFFD)');
    // Fineguide uses the formal "you" (RO "dumneavoastră", RU «вы»), quotes of customers and bots aside (register.mjs).
    const informal = informalHits(strings([r.title, r.description, r.h1, r.answer, r.takeaways, r.sections, r.table, r.steps, r.faq]).join('\n'), lang, 5);
    const sure = informal.filter((h) => h.sure);
    if (sure.length) errors.push(`informal "you" (${lang === 'ro' ? 'use "dumneavoastră" and 2nd-person plural verbs' : 'use «вы» and plural verbs'}): ${sure.map((h) => `"${h.word}" in "…${h.context}…"`).join('; ')}`);
    for (const h of informal.filter((x) => !x.sure)) warnings.push(`may be an informal imperative, read it: "${h.word}" in "…${h.context}…"`);
  }
  for (const s of Array.isArray(r.sections) ? r.sections : []) {
    if (local && NEGATIVE_LOCAL[lang].test(s?.h2 ?? '')) errors.push(`heading lists limits ("${s.h2}"): say what each product does well and who it suits`);
    if (NEGATIVE_HEADING.test(s?.h2 ?? '')) errors.push(`heading lists limits ("${s.h2}"): say what each product does well and who it suits`);
    if (RAW_HTML.test(String(s?.md ?? '').replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '').replace(/<https?:[^>]+>/g, ''))) errors.push(`raw HTML in section "${s?.h2}" (Markdown only)`);
  }
  const price = PRICE.exec(seen) ?? (local ? PRICE_LOCAL.exec(seen) : null);
  if (price && local) errors.push(`a money amount ("${price[0]}"): no prices or amounts on Romanian and Russian pages (link /${lang}/pricing/ for ours)`);
  else if (price) {
    if (set.noPrices) errors.push(`a price ("${price[0]}"): no prices on ${set.id} pages (link https://fineguide.ai/pricing/ for ours)`);
    else warnings.push(`looks like a price ("${price[0]}"): never a competitor's price`);
  }

  // Screenshots.
  const screens = [...new Set([...(Array.isArray(r.screens) ? r.screens : []), ...(Array.isArray(r.steps) ? r.steps.map((s) => s?.screen).filter(Boolean) : [])])];
  if (set.screens && screens.length < set.screens) errors.push(`${screens.length} screen(s) of the app (${set.screens} at least on ${set.id} pages)`);
  for (const s of screens) {
    const file = String(s).replace(/^\/?(?:media\/screens\/|images\/pseo\/screens\/)/, '');
    if (!/^[a-z0-9][a-z0-9._-]*\.(png|jpg|jpeg|webp)$/i.test(file) || !ctx.screenExists(file)) errors.push(`screen "${s}" is not in the site (npm run pseo:import copies the library's screens)`);
  }

  // Sources answer.
  for (const s of sources) {
    if (!str(s?.url)) continue;
    const a = ctx.source(s.url);
    if (a === 'dead') errors.push(`source does not answer: ${s.url}`);
    else if (a === 'unknown') warnings.push(`source not checked yet: ${s.url}`);
  }

  // Related links (other programmatic pages are checked after, in gate()).
  for (const l of Array.isArray(r.related) ? r.related : []) {
    if (typeof l !== 'string' || !l.startsWith('/') || l.startsWith('//')) {
      errors.push(`related "${l}" is not a site path`);
      continue;
    }
    const p = normPath(l);
    // A Romanian or Russian page links pages in its own language; an English page, English pages.
    if (splitLang(p).lang !== (local ? lang : 'en') && !p.startsWith('/blog/')) {
      errors.push(`related ${p} is in another language than the page (${local ? lang : 'en'})`);
      continue;
    }
    if (ctx.sitePaths.has(p) || isProgrammatic(p)) continue;
    if (p.startsWith('/blog/') && !ctx.blogKnown) {
      warnings.push(`related ${p}: the blog's posts could not be read, not checked`);
      continue;
    }
    errors.push(`related ${p} is not a page of the site`);
  }
  return { errors, warnings, words: n };
}

/** @param {string} p */
const isPseoPath = (p) => /^(\/(ro|ru))?\/(integrations|alternatives|vs|templates|guides)\/./.test(p) || /^(\/(ro|ru))?\/industries\/[^/]+\/[^/]+\/$/.test(p);
/** A programmatic page's address, the MCP tools pages (/mcp/tools/…) included. @param {string} p */
const isProgrammatic = (p) => isPseoPath(p) || /^\/mcp\/tools\/./.test(p);

/**
 * The whole gate over every record: each record's own checks, then uniqueness within its set, then links between
 * programmatic pages (repeated until no refusal takes another page's link away).
 * @param {Array<{ file: string, record: any }>} items
 * @param {GateContext} ctx
 */
export function gate(items, ctx) {
  /** @type {Map<string, Refusal>} */
  const refused = new Map();
  /** @type {Array<{ id: string, file: string, warnings: string[] }>} */
  const warned = [];
  const refuse = (/** @type {string} */ id, /** @type {string} */ file, /** @type {string} */ set, /** @type {string[]} */ reasons) => {
    const prev = refused.get(file);
    if (prev) prev.reasons.push(...reasons);
    else refused.set(file, { id, file, set, reasons: [...reasons] });
  };

  /** @type {Array<{ id: string, path: string, file: string, record: any, shingles: Set<string> }>} */
  let ok = [];
  for (const { file, record } of items) {
    const id = recordId(record);
    const { errors, warnings } = checkRecord(record, ctx);
    // Held by hand (src/data/pseo/_held.json): a claim waits for a live test or an approval.
    const held = ctx.held?.[recordPath(record) ?? ''];
    if (held) errors.unshift(held);
    if (warnings.length) warned.push({ id, file, warnings });
    if (errors.length) refuse(id, file, record?.set, errors);
    else ok.push({ id, path: /** @type {string} */ (recordPath(record)), file, record, shingles: shingles(words(prose(record))) });
  }

  // One page per address.
  const byPath = new Map();
  ok = ok.filter((x) => {
    const first = byPath.get(x.path);
    if (first) {
      refuse(x.id, x.file, x.record.set, [`the same address as ${first.file}`]);
      return false;
    }
    byPath.set(x.path, x);
    return true;
  });

  // Near-copies within a set: the earlier page keeps its place.
  ok.sort((a, b) => String(a.record.updated).localeCompare(String(b.record.updated)) || a.path.localeCompare(b.path));
  /** @type {typeof ok} */
  const kept = [];
  for (const x of ok) {
    let worst = { share: 0, other: '' };
    for (const y of kept) {
      if (y.record.set !== x.record.set || y.record.lang !== x.record.lang || !x.shingles.size) continue;
      let common = 0;
      for (const s of x.shingles) if (y.shingles.has(s)) common++;
      const share = common / x.shingles.size;
      if (share > worst.share) worst = { share, other: y.path };
    }
    if (worst.share > 0.3) refuse(x.id, x.file, x.record.set, [`${Math.round(worst.share * 100)}% of its five-word runs are also on ${worst.other} (30% at most)`]);
    else kept.push(x);
  }

  // Links to other programmatic pages must point at pages that are published. One that is not (skipped, held, not
  // written yet) is left off the page, so no page links a missing one; a page left with fewer than 3 links is skipped.
  // Repeated until nothing changes, since a skip can take another page's link away.
  let live = kept;
  /** @type {Map<string, string[]>} */
  let dropped = new Map();
  for (;;) {
    const paths = new Set(live.map((x) => x.path));
    const next = [];
    dropped = new Map();
    for (const x of live) {
      const all = (x.record.related ?? []).map(normPath);
      const bad = all.filter((p) => isProgrammatic(p) && !paths.has(p) && !ctx.sitePaths.has(p));
      if (all.length - bad.length < 3) refuse(x.id, x.file, x.record.set, [`only ${all.length - bad.length} related link(s) left once unpublished pages are taken out (${bad.join(', ')}); 3 at least`]);
      else {
        if (bad.length) dropped.set(x.file, bad);
        next.push(x);
      }
    }
    if (next.length === live.length) break;
    live = next;
  }
  for (const [file, bad] of dropped) {
    const x = live.find((y) => y.file === file);
    if (!x) continue;
    x.record = { ...x.record, related: x.record.related.filter((/** @type {string} */ l) => !bad.includes(normPath(l))) };
    const w = warned.find((y) => y.file === file);
    const note = `related link(s) left off until published: ${bad.join(', ')}`;
    if (w) w.warnings.push(note);
    else warned.push({ id: x.id, file, warnings: [note] });
  }

  live.sort((a, b) => a.path.localeCompare(b.path));
  return {
    accepted: live.map((x) => ({ ...x.record, path: x.path, file: x.file })),
    refused: [...refused.values()].sort((a, b) => a.file.localeCompare(b.file)),
    warnings: warned,
  };
}
