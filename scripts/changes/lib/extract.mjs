// @ts-check
/**
 * A page's main content as sections, for the weekly source check (scripts/changes/check.mjs). No model involved: the
 * same HTML always gives the same sections and the same hashes.
 *
 * 1. Parse the HTML (hast-util-from-html) and drop what is not the page's own content: scripts, styles, menus, headers
 *    and footers outside the main content, cookie and consent banners, pop-ups, forms, hidden elements.
 * 2. Take <main> (or role="main", or the one <article>), else <body>.
 * 3. Cut the text at h1–h3 into sections (heading + text); text before the first heading is the section "(top)".
 * 4. Normalise each section for hashing: whitespace, and the parts that change by themselves (dates, times, "3 days
 *    ago", copyright years, long ids, view and review counters). The excerpts keep the readable text.
 */
import { createHash } from 'node:crypto';
import { fromHtml } from 'hast-util-from-html';

const DROP_TAGS = new Set([
  'script', 'style', 'noscript', 'template', 'svg', 'math', 'iframe', 'canvas', 'video', 'audio', 'object', 'embed', 'map',
  'nav', 'aside', 'form', 'button', 'select', 'option', 'input', 'textarea', 'dialog', 'img', 'picture', 'source', 'link', 'meta',
]);
const DROP_ROLES = new Set(['navigation', 'banner', 'contentinfo', 'dialog', 'alertdialog', 'complementary', 'search', 'menu', 'menubar', 'toolbar']);
// Class or id words of the parts around the content: a class token that is one of these words or starts with it
// ("cookie-banner", "sidebar__inner"), and the consent managers by name anywhere in a class or id.
const NOISE_WORDS = [
  'cookie', 'cookies', 'consent', 'gdpr', 'ccpa', 'announcement', 'announcement-bar', 'newsletter', 'modal', 'popup', 'pop-up', 'toast',
  'skip-link', 'skip-to-content', 'breadcrumb', 'breadcrumbs', 'share-buttons', 'social-share', 'sidebar', 'feedback', 'was-this-helpful',
  'related-articles', 'navbar', 'site-header', 'site-footer', 'global-header', 'global-footer', 'mega-menu', 'chat-widget',
];
const CONSENT_TOOLS = /onetrust|optanon|didomi|truste|osano|cookiebot|usercentrics|cookieyes|cky-consent|termly|iubenda|hs-cookie/i;
/** @param {string} value */
function noisy(value) {
  if (!value) return false;
  if (CONSENT_TOOLS.test(value)) return true;
  return value.toLowerCase().split(/\s+/).some((t) => NOISE_WORDS.some((w) => t === w || t.startsWith(`${w}-`) || t.startsWith(`${w}_`)));
}
const BLOCK = new Set([
  'p', 'div', 'section', 'article', 'main', 'header', 'footer', 'li', 'ul', 'ol', 'dl', 'dt', 'dd', 'table', 'thead', 'tbody', 'tr', 'td', 'th',
  'blockquote', 'pre', 'figure', 'figcaption', 'details', 'summary', 'br', 'hr', 'h4', 'h5', 'h6', 'caption', 'address',
]);
const HEADING = /^h[1-3]$/;

/** @param {any} n @param {string} name @returns {string} */
const attr = (n, name) => {
  const v = n.properties?.[name];
  return Array.isArray(v) ? v.join(' ') : v == null ? '' : String(v);
};

/** Whether an element is page furniture, not content. @param {any} n @param {boolean} insideMain */
function furniture(n, insideMain) {
  if (DROP_TAGS.has(n.tagName)) return true;
  if (!insideMain && (n.tagName === 'header' || n.tagName === 'footer')) return true;
  if (n.tagName === 'footer') return true;
  if (DROP_ROLES.has(attr(n, 'role').toLowerCase())) return true;
  if (attr(n, 'ariaHidden') === 'true' || n.properties?.hidden != null && n.properties.hidden !== false) return true;
  if (noisy(attr(n, 'className')) || noisy(attr(n, 'id'))) return true;
  return false;
}

/** @param {any} n @param {(n: any) => boolean} test @returns {any[]} */
function findAll(n, test, out = /** @type {any[]} */ ([])) {
  if (n.type === 'element' && test(n)) out.push(n);
  for (const c of n.children ?? []) findAll(c, test, out);
  return out;
}

/** @param {string} s */
const clean = (s) => s.replace(/[  -​  　]/g, ' ').replace(/[ \t\f\v\r]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();

/**
 * The page's text as blocks: headings (h1–h3) and text, in reading order.
 * @param {any} root
 * @param {boolean} insideMain
 */
function blocks(root, insideMain) {
  /** @type {Array<{ heading: boolean, text: string }>} */
  const out = [];
  let buf = '';
  const flush = () => {
    const t = clean(buf);
    if (t) out.push({ heading: false, text: t });
    buf = '';
  };
  /** @param {any} n */
  const walk = (n) => {
    if (n.type === 'text') {
      buf += n.value;
      return;
    }
    if (n.type !== 'element' && n.type !== 'root') return;
    if (n.type === 'element' && n !== root && furniture(n, insideMain)) return;
    if (n.type === 'element' && HEADING.test(n.tagName)) {
      flush();
      const saved = buf;
      buf = '';
      for (const c of n.children ?? []) walk(c);
      const t = clean(buf).replace(/\n/g, ' ');
      buf = saved;
      if (t) out.push({ heading: true, text: t });
      return;
    }
    const block = n.type === 'element' && BLOCK.has(n.tagName);
    if (block) buf += '\n';
    for (const c of n.children ?? []) walk(c);
    if (block) buf += '\n';
  };
  walk(root);
  flush();
  return out;
}

const MONTHS = '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?';
const VOLATILE = [
  new RegExp(`\\b${MONTHS}\\s+\\d{1,2}(?:st|nd|rd|th)?,?\\s+\\d{4}\\b`, 'gi'), // December 10, 2026
  new RegExp(`\\b\\d{1,2}(?:st|nd|rd|th)?\\s+${MONTHS},?\\s+\\d{4}\\b`, 'gi'), // 10 December 2026
  new RegExp(`\\b${MONTHS}\\s+\\d{4}\\b`, 'gi'), // December 2026
  /\b\d{4}-\d{2}-\d{2}(?:[t ]\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?(?:z|[+-]\d{2}:?\d{2})?)?\b/gi,
  /\b\d{1,2}[./]\d{1,2}[./]\d{2,4}\b/g,
  /\b\d{1,2}:\d{2}(?::\d{2})?\s?(?:am|pm)?\b/gi,
  /\b(?:a|an|\d+)\s+(?:seconds?|minutes?|mins?|hours?|hrs?|days?|weeks?|months?|years?)\s+ago\b/gi,
  /\b(?:yesterday|today)\b/gi,
  /(?:©|\(c\)|copyright)\s*(?:\d{4}\s*[-–]\s*)?\d{4}/gi,
  /\b[0-9a-f]{16,}\b/gi,
  /\b\d[\d,.]*\s*(?:k|m)?\s+(?:views?|reads?|reviews?|ratings?|comments?|likes?|followers?|stars?|downloads?|installs?|votes?|upvotes?|people found this helpful)\b/gi,
  /\b\d+\s*(?:min(?:ute)?s?)\s+read\b/gi,
];

/** A section's text as it is hashed. @param {string} s */
export function normalise(s) {
  let t = s.normalize('NFKC');
  for (const re of VOLATILE) t = t.replace(re, ' ');
  return t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
}

/** @param {string} s */
export const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 20);

/**
 * @typedef {{ key: string, heading: string, text: string, hash: string }} Section
 * @typedef {{ kind: 'html' | 'text' | 'file', title: string, sections: Section[], hash: string, length: number }} Extracted
 */

/** Sections with keys that stay the same across runs: the heading, numbered when it repeats. @param {Array<{ heading: string, text: string }>} raw @returns {Section[]} */
function keyed(raw) {
  /** @type {Map<string, number>} */
  const seen = new Map();
  return raw
    .filter((s) => s.text || s.heading !== '(top)')
    .map((s) => {
      const base = normalise(s.heading).toLowerCase().slice(0, 120) || '(untitled)';
      const n = (seen.get(base) ?? 0) + 1;
      seen.set(base, n);
      return { key: n > 1 ? `${base} #${n}` : base, heading: s.heading, text: s.text, hash: sha(normalise(`${s.heading}\n${s.text}`)) };
    });
}

/** @param {Section[]} sections */
const whole = (sections) => sha(sections.map((s) => `${s.key}=${s.hash}`).join('\n'));

/**
 * The main content of an HTML page.
 * @param {string} html
 * @returns {Extracted}
 */
export function extractHtml(html) {
  const tree = fromHtml(html);
  const title = clean(findAll(tree, (n) => n.tagName === 'title')[0]?.children?.map((/** @type {any} */ c) => c.value ?? '').join('') ?? '').replace(/\n/g, ' ');
  const body = findAll(tree, (n) => n.tagName === 'body')[0] ?? tree;
  const textLen = (/** @type {any} */ n) => blocks(n, true).reduce((a, b) => a + b.text.length, 0);
  let root = body;
  let insideMain = false;
  const mains = findAll(body, (n) => n.tagName === 'main' || attr(n, 'role').toLowerCase() === 'main');
  const main = mains.find((m) => textLen(m) >= 200);
  if (main) {
    root = main;
    insideMain = true;
  } else {
    const articles = findAll(body, (n) => n.tagName === 'article');
    if (articles.length === 1 && textLen(articles[0]) >= 200) {
      root = articles[0];
      insideMain = true;
    }
  }
  /** @type {Array<{ heading: string, text: string }>} */
  const raw = [{ heading: '(top)', text: '' }];
  for (const b of blocks(root, insideMain)) {
    if (b.heading) raw.push({ heading: b.text, text: '' });
    else raw[raw.length - 1].text = raw[raw.length - 1].text ? `${raw[raw.length - 1].text}\n${b.text}` : b.text;
  }
  const sections = keyed(raw);
  return { kind: 'html', title, sections, hash: whole(sections), length: sections.reduce((a, s) => a + s.text.length + s.heading.length, 0) };
}

/** Plain text (text/plain, Markdown): one section. @param {string} text @returns {Extracted} */
export function extractText(text) {
  const sections = keyed([{ heading: '(top)', text: clean(text) }]);
  return { kind: 'text', title: '', sections, hash: whole(sections), length: text.length };
}

/** Anything else (a PDF): the bytes' hash, no text. @param {Uint8Array} bytes @returns {Extracted} */
export function extractFile(bytes) {
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 20);
  return { kind: 'file', title: '', sections: [{ key: '(file)', heading: '(file)', text: '', hash }], hash, length: bytes.length };
}

// A bot check or a "you are blocked" page in place of the page (answered with 200 by some sites).
const CHALLENGE = [
  /<title>\s*just a moment\.\.\.\s*<\/title>/i,
  /attention required!\s*\|\s*cloudflare/i,
  /cf-browser-verification|challenge-platform|cf_chl_opt|cf-turnstile/i,
  /checking (?:if the site connection is secure|your browser before accessing)/i,
  /captcha-delivery\.com|geo\.captcha-delivery|px-captcha|perimeterx/i,
  /_incapsula_resource|request unsuccessful\. incapsula/i,
  /pardon our interruption/i,
  /verify (?:that )?you are (?:a )?human|are you a robot\?/i,
  /<title>\s*access denied\s*<\/title>|you don't have permission to access/i,
  /enable javascript and cookies to continue/i,
];

/** Whether a 200 answer is a bot check rather than the page. @param {string} html @param {Headers} [headers] */
export function isChallenge(html, headers) {
  if (headers?.get('cf-mitigated')) return true;
  const head = html.slice(0, 60000);
  return CHALLENGE.some((re) => re.test(head));
}

/** A section's lines as they are compared: normalised, empty ones left out. @param {string} heading @param {string} text */
const linesOf = (heading, text) => [heading, ...text.split('\n')].map(normalise).filter(Boolean);
/** A line's id in the list of lines that change by themselves. @param {string} line */
export const lineId = (line) => sha(line).slice(0, 12);

/**
 * @typedef {{ key: string, heading: string, change: 'changed' | 'added' | 'removed', removed: string[], added: string[] }} SectionDiff
 */

/**
 * What changed between two extractions, line by line within each section (by its key): the lines that are new and
 * the lines that are gone, without the lines known to change by themselves (`volatile`: line ids). Lines that only
 * moved are not a change. A section with nothing left is not listed.
 * @param {Section[]} before
 * @param {Section[]} after
 * @param {Set<string>} [volatile]
 * @returns {SectionDiff[]}
 */
export function diffSections(before, after, volatile = new Set()) {
  const b = new Map(before.map((s) => [s.key, s]));
  const a = new Map(after.map((s) => [s.key, s]));
  /** @type {SectionDiff[]} */
  const out = [];
  const keys = [...after.map((s) => s.key), ...before.map((s) => s.key).filter((k) => !a.has(k))];
  for (const key of keys) {
    const old = b.get(key);
    const cur = a.get(key);
    if (old && cur && old.hash === cur.hash) continue;
    const ol = old ? linesOf(old.heading, old.text) : [];
    const cl = cur ? linesOf(cur.heading, cur.text) : [];
    const os = new Set(ol);
    const cs = new Set(cl);
    const added = [...new Set(cl.filter((l) => !os.has(l) && !volatile.has(lineId(l))))];
    const removed = [...new Set(ol.filter((l) => !cs.has(l) && !volatile.has(lineId(l))))];
    if (!added.length && !removed.length) continue;
    out.push({ key, heading: (cur ?? old)?.heading ?? key, change: !old ? 'added' : !cur ? 'removed' : 'changed', removed, added });
  }
  return out;
}

/** The ids of every line that differs between two reads of the same page. @param {Section[]} one @param {Section[]} two */
export function differingLines(one, two) {
  const ids = new Set();
  for (const d of diffSections(one, two)) for (const l of [...d.added, ...d.removed]) ids.add(lineId(l));
  return ids;
}

/**
 * The changed lines of a section as two short texts, for the review list and the summary.
 * @param {SectionDiff} d
 * @param {number} [max]
 */
export function excerpt(d, max = 600) {
  const cut = (/** @type {string[]} */ lines) => {
    const t = lines.join('\n');
    return t.length > max ? `${t.slice(0, max)}…` : t;
  };
  return { before: cut(d.removed), after: cut(d.added) };
}
