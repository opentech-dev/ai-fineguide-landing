// @ts-check
/**
 * The text of a built page, as translatable units, and the same page written again in another language.
 *
 * A unit is what a translator needs whole to translate well: the inside of a paragraph, a heading, a list item, a
 * button, a table cell (the inline run of text and inline elements under one block), an attribute a reader sees or
 * hears (alt, title, aria-label, placeholder, the text the page's scripts show from data-*), the page title and
 * description, and the readable strings of its JSON-LD.
 *
 * Inline elements inside a unit travel as numbered tags so the translator can move them where its grammar puts them:
 * `Read <g1>the guide</g1> first<x2/>` — `<gN>…</gN>` wraps text (a link, bold), `<xN/>` stands for something with no
 * text of its own (an icon, a line break). The real elements, with their attributes, are put back from the page, so
 * an address or a class never passes through a translation. `&`, `<` and `>` in the text travel as `&amp;`, `&lt;`
 * and `&gt;`.
 *
 * The unit's English (whitespace collapsed) is its key in a language's catalog, so a sentence shared by many pages
 * (the menu, the footer) is translated once.
 */
import { fromHtml } from 'hast-util-from-html';
import { toHtml } from 'hast-util-to-html';

/** @typedef {{ type: string, tagName?: string, value?: string, properties?: Record<string, any>, children?: HNode[] }} HNode */

/** Never translated, nor anything inside them. */
const SKIP = new Set(['script', 'style', 'noscript', 'template', 'svg', 'math', 'pre', 'textarea', 'canvas', 'iframe', 'object', 'video', 'audio']);
/** Elements that sit inside a line of text. */
const INLINE = new Set([
  'a', 'abbr', 'b', 'bdi', 'bdo', 'br', 'cite', 'code', 'data', 'dfn', 'em', 'i', 'img', 'kbd', 'mark', 'q', 's',
  'samp', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var', 'wbr', 'svg', 'del', 'ins', 'label', 'picture',
  'source',
]);
/** Attributes a reader sees or hears. */
const TEXT_ATTRIBUTES = ['alt', 'title', 'ariaLabel', 'placeholder'];
/** Meta tags whose content is the page's text. */
const META_TEXT = new Set(['description', 'og:title', 'og:description', 'og:image:alt', 'twitter:title', 'twitter:description', 'twitter:image:alt']);
/** JSON-LD keys whose string values are prose. */
const LD_TEXT = new Set(['name', 'description', 'text', 'headline', 'alternativeHeadline', 'abstract', 'caption', 'disambiguatingDescription', 'jobTitle', 'reviewBody', 'featureList']);
/** JSON-LD objects whose `name` is a proper name and stays as it is. */
const LD_PROPER = new Set(['Organization', 'Corporation', 'Person', 'WebSite', 'ImageObject', 'PostalAddress', 'Country', 'Brand', 'ContactPoint']);

const LETTERS = /\p{L}{2,}/u;
const collapse = (/** @type {string} */ s) => s.replace(/\s+/g, ' ').trim();
const escapeText = (/** @type {string} */ s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unescapeText = (/** @type {string} */ s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** @param {HNode} n */
const isElement = (n) => n.type === 'element';
/** @param {HNode} n */
const noTranslate = (n) =>
  n.properties?.translate === 'no' || (n.properties?.className ?? []).includes('notranslate');

/** @param {HNode} n @returns {boolean} */
function hasLetters(n) {
  if (n.type === 'text') return LETTERS.test(n.value ?? '');
  if (!isElement(n) || SKIP.has(n.tagName ?? '') || noTranslate(n)) return false;
  return (n.children ?? []).some(hasLetters);
}

/** A node that belongs in a line of text: text, a comment, or an inline element holding only such nodes. */
/** @param {HNode} n @returns {boolean} */
function isInlineNode(n) {
  if (n.type === 'text' || n.type === 'comment') return true;
  if (!isElement(n)) return false;
  if (!INLINE.has(n.tagName ?? '')) return false;
  if (SKIP.has(n.tagName ?? '') || noTranslate(n)) return true;
  return (n.children ?? []).every(isInlineNode);
}

/**
 * The tagged string for a run of inline nodes, and the elements its tags stand for.
 * @param {HNode[]} nodes
 * @returns {{ text: string, elements: HNode[] }}
 */
function encodeRun(nodes) {
  /** @type {HNode[]} */
  const elements = [];
  /** @param {HNode[]} list @returns {string} */
  const enc = (list) =>
    list
      .map((n) => {
        if (n.type === 'text') return escapeText(n.value ?? '');
        if (n.type === 'comment' || !isElement(n)) return '';
        elements.push(n);
        const id = elements.length;
        if (SKIP.has(n.tagName ?? '') || noTranslate(n) || !hasLetters(n)) return `<x${id}/>`;
        return `<g${id}>${enc(n.children ?? [])}</g${id}>`;
      })
      .join('');
  return { text: enc(nodes), elements };
}

/** The key a unit is kept under: its tagged text with whitespace collapsed. */
const keyOf = (/** @type {string} */ text) => collapse(text);

/**
 * Nodes back from a translated tagged string, the run's own elements put back where its tags say.
 * Null when the tags do not match the English (one missing, repeated, invented or badly nested).
 * @param {string} translated
 * @param {HNode[]} elements
 * @returns {HNode[] | null}
 */
function decodeRun(translated, elements) {
  const re = /<g(\d+)>|<\/g(\d+)>|<x(\d+)\/>/g;
  /** @type {{ children: HNode[], id: number }[]} */
  const stack = [{ children: [], id: 0 }];
  const used = new Set();
  let last = 0;
  let m;
  const pushText = (/** @type {string} */ s) => {
    if (!s) return;
    if (/[<>]/.test(s)) throw new Error('stray angle bracket');
    stack[stack.length - 1].children.push({ type: 'text', value: unescapeText(s) });
  };
  try {
    while ((m = re.exec(translated))) {
      pushText(translated.slice(last, m.index));
      last = re.lastIndex;
      const open = m[1], close = m[2], atom = m[3];
      const id = Number(open ?? close ?? atom);
      const el = elements[id - 1];
      if (!el) return null;
      if (open || atom) {
        if (used.has(id)) return null;
        used.add(id);
      }
      if (atom) {
        if (hasLetters(el) && !SKIP.has(el.tagName ?? '') && !noTranslate(el)) return null;
        stack[stack.length - 1].children.push(structuredClone(el));
      } else if (open) {
        if (!hasLetters(el) || SKIP.has(el.tagName ?? '') || noTranslate(el)) return null;
        stack.push({ children: [], id });
      } else {
        const top = stack.pop();
        if (!top || top.id !== id) return null;
        stack[stack.length - 1].children.push({ ...el, children: top.children });
      }
    }
    pushText(translated.slice(last));
  } catch {
    return null;
  }
  if (stack.length !== 1 || used.size !== elements.length) return null;
  return stack[0].children;
}

/**
 * Every unit of a page, in reading order, each with a way to put its translation back.
 * @param {HNode} tree
 * @returns {{ key: string, kind: 'text' | 'attr' | 'ld', apply: (translated: string) => boolean }[]}
 */
function unitsOf(tree) {
  /** @type {{ key: string, kind: 'text' | 'attr' | 'ld', apply: (translated: string) => boolean }[]} */
  const units = [];

  /** @param {HNode} el @param {string} prop */
  const attrUnit = (el, prop) => {
    const v = el.properties?.[prop];
    if (typeof v !== 'string' || !LETTERS.test(v)) return;
    const key = collapse(escapeText(v));
    units.push({
      key,
      kind: 'attr',
      apply: (t) => {
        if (/<[gx]\d/.test(t)) return false;
        /** @type {Record<string, any>} */ (el.properties)[prop] = unescapeText(t);
        return true;
      },
    });
  };

  /** @param {HNode[]} run @param {HNode} parent @param {number} start */
  const runUnit = (run, parent, start) => {
    if (!run.some(hasLetters)) return;
    // Whitespace at the run's edges stays where it is.
    const first = run[0], lastNode = run[run.length - 1];
    const lead = first.type === 'text' ? (first.value ?? '').match(/^\s*/)?.[0] ?? '' : '';
    const trail = lastNode.type === 'text' ? (lastNode.value ?? '').match(/\s*$/)?.[0] ?? '' : '';
    const { text, elements } = encodeRun(run);
    const key = keyOf(text);
    if (!key) return;
    units.push({
      key,
      kind: 'text',
      apply: (t) => {
        const nodes = decodeRun(t, elements);
        if (!nodes) return false;
        const out = [...(lead ? [{ type: 'text', value: lead }] : []), ...nodes, ...(trail ? [{ type: 'text', value: trail }] : [])];
        parent.children?.splice(parent.children.indexOf(run[0]), run.length, ...out);
        return true;
      },
    });
    // Attributes on the run's own elements (an image's alt, a link's title). They are listed after the run, and units
    // are applied last to first, so they are translated before the run copies its elements back.
    for (const el of elements) if (!SKIP.has(el.tagName ?? '')) attributesOf(el);
    void start;
  };

  /** The attributes of one element a reader sees or hears. @param {HNode} el */
  const attributesOf = (el) => {
    for (const prop of TEXT_ATTRIBUTES) attrUnit(el, prop);
    for (const prop of Object.keys(el.properties ?? {})) {
      // Text the page's scripts show later: data-* holding a sentence or a label (not an id, a class, a number).
      if (prop.startsWith('data') && prop !== 'dataLangSwitch') {
        const v = el.properties?.[prop];
        if (typeof v === 'string' && /\p{L}{2,}/u.test(v) && /\s|^\p{Lu}\p{Ll}+$/u.test(v) && !/^[\w-]+$|https?:|\/|[{}=]/.test(v)) attrUnit(el, prop);
      }
    }
  };

  /** @param {HNode} el */
  const walk = (el) => {
    if (!isElement(el)) return;
    const tag = el.tagName ?? '';
    if (tag === 'script' && el.properties?.type === 'application/ld+json') return ldUnits(el);
    if (tag === 'title') {
      const t = el.children?.[0];
      if (t?.type === 'text' && LETTERS.test(t.value ?? '')) {
        units.push({ key: collapse(escapeText(t.value ?? '')), kind: 'attr', apply: (tr) => ((t.value = unescapeText(tr)), true) });
      }
      return;
    }
    if (tag === 'meta') {
      const name = el.properties?.name ?? el.properties?.property;
      if (META_TEXT.has(name)) attrUnit(el, 'content');
      return;
    }
    if (SKIP.has(tag) || noTranslate(el)) return;
    attributesOf(el);
    const kids = [...(el.children ?? [])];
    /** @type {HNode[]} */
    let run = [];
    const flush = () => {
      if (run.length) runUnit(run, el, 0);
      run = [];
    };
    for (const c of kids) {
      if (isInlineNode(c)) run.push(c);
      else {
        flush();
        walk(c);
      }
    }
    flush();
  };

  /** @param {HNode} el */
  const ldUnits = (el) => {
    const raw = el.children?.[0]?.value;
    if (!raw) return;
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return;
    }
    /** @type {{ obj: any, k: string | number }[]} */
    const slots = [];
    /** @param {any} v @param {string | null} type */
    const visit = (v, type) => {
      if (Array.isArray(v)) return v.forEach((x) => visit(x, type));
      if (!v || typeof v !== 'object') return;
      const t = typeof v['@type'] === 'string' ? v['@type'] : type;
      for (const [k, val] of Object.entries(v)) {
        if (LD_TEXT.has(k) && !(k === 'name' && LD_PROPER.has(t ?? ''))) {
          if (typeof val === 'string' && LETTERS.test(val) && !/^https?:/.test(val)) slots.push({ obj: v, k });
          else if (Array.isArray(val)) val.forEach((x, i) => typeof x === 'string' && LETTERS.test(x) && slots.push({ obj: val, k: i }));
        } else if (typeof val === 'object') visit(val, t);
      }
    };
    visit(data, null);
    for (const s of slots) {
      units.push({
        key: collapse(escapeText(s.obj[s.k])),
        kind: 'ld',
        apply: (tr) => {
          if (/<[gx]\d/.test(tr)) return false;
          // Markup has no place in structured data, and a translation must never be able to end the script.
          if (/[<>]/.test(unescapeText(tr))) return false;
          s.obj[s.k] = unescapeText(tr);
          /** @type {any} */ (el.children)[0].value = scriptJson(data);
          return true;
        },
      });
    }
  };

  for (const c of tree.children ?? []) walk(c);
  return units;
}

/** @param {string} html */
export function parsePage(html) {
  return /** @type {HNode} */ (/** @type {unknown} */ (fromHtml(html)));
}

/** @param {HNode} tree */
export function serializePage(tree) {
  return toHtml(/** @type {any} */ (tree), { allowDangerousHtml: true, allowDangerousCharacters: true });
}

/**
 * The keys of a page's units, in reading order, each once.
 * @param {string} html
 */
export function pageKeys(html) {
  return treeKeys(parsePage(html));
}

/**
 * The keys of a parsed page's units, in reading order, each once.
 * @param {HNode} tree
 */
export function treeKeys(tree) {
  const seen = new Set();
  /** @type {string[]} */
  const keys = [];
  for (const u of unitsOf(tree)) {
    if (!seen.has(u.key)) {
      seen.add(u.key);
      keys.push(u.key);
    }
  }
  return keys;
}

/**
 * Puts a catalog's translations into a parsed page. Answers the keys it had no (usable) translation for.
 * @param {HNode} tree
 * @param {Record<string, string>} catalog
 * @returns {{ missing: string[], broken: string[] }}
 */
export function translateTree(tree, catalog) {
  /** @type {string[]} */
  const missing = [];
  /** @type {string[]} */
  const broken = [];
  // Units are applied last to first, so a run spliced into its parent does not move the runs before it.
  const units = unitsOf(tree);
  for (const u of units.reverse()) {
    const t = catalog[u.key];
    if (t === undefined) missing.push(u.key);
    else if (!u.apply(t)) broken.push(u.key);
  }
  return { missing: [...new Set(missing)], broken: [...new Set(broken)] };
}

/**
 * Checks a translation's tags against its English: the same tags, each once, nested properly.
 * @param {string} english
 * @param {string} translated
 * @returns {string | null} what is wrong, or null
 */
export function tagProblem(english, translated) {
  const tags = (/** @type {string} */ s) => (s.match(/<\/?g\d+>|<x\d+\/>/g) ?? []).sort().join(' ');
  if (tags(english) !== tags(translated)) return `tags differ: English has [${tags(english)}], translation has [${tags(translated)}]`;
  const stack = [];
  for (const m of translated.matchAll(/<(\/?)g(\d+)>/g)) {
    if (!m[1]) stack.push(m[2]);
    else if (stack.pop() !== m[2]) return 'tags are not nested as in the English';
  }
  const bare = translated.replace(/<\/?g\d+>|<x\d+\/>/g, '');
  if (/[<>]/.test(bare)) return 'a < or > outside a tag; write &lt; or &gt;';
  if (!translated.trim()) return 'empty';
  return null;
}

/** JSON for a <script> element: `<` written as \u003c, so no value can close the element or open a comment. */
export function scriptJson(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
