// @ts-check
/**
 * Writes the made languages (src/i18n/languages.mjs) after the build: every English site page, again under
 * /<language>/, its text from that language's catalog (src/i18n/catalog/<path>.json, English unit → translation,
 * src/integrations/page-text.mjs).
 *
 * On each copy: <html lang>, og:locale, the canonical and og:url name the copy; links to the site's own pages lead to
 * the same language (the blog, files and other languages' links are left as they are); JSON-LD's `inLanguage` is the
 * language and its page addresses the copy's; the language switch marks the language as the current one; a legal
 * page opens with a note that the English text prevails.
 *
 * A unit a catalog lacks stays in English, and a translation whose tags do not match its English is not used: the
 * build log names how many of each per language, and `.i18n/missing-<path>.json` lists them, so a new English
 * sentence never breaks a build. Only languages with a catalog are written (`publishedMadeLanguages`).
 */
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parsePage, scriptJson, serializePage, translateTree } from './page-text.mjs';
import { LEGAL_NOTICE } from './legal-notice.mjs';
import { publishedMadeLanguages, loadCatalog } from '../i18n/published.mjs';
import { englishPages, LEGAL_PAGES } from './english-pages.mjs';

const SITE = 'https://fineguide.ai';

/** @typedef {import('./page-text.mjs').HNode} HNode */
/** @typedef {{ type: string, tagName?: string, value?: string, properties?: Record<string, any>, children?: HNode[] }} Node */

/** @param {Node} n @param {(n: Node) => void} f */
function each(n, f) {
  f(n);
  for (const c of n.children ?? []) each(c, f);
}

/** @param {Node} root @param {string} tag */
const find = (root, tag) => {
  /** @type {Node | undefined} */
  let hit;
  each(root, (n) => {
    if (!hit && n.type === 'element' && n.tagName === tag) hit = n;
  });
  return hit;
};

/**
 * The same address in a language, when it is one of the site's pages; otherwise the address as it was.
 * @param {string} href
 * @param {string} prefix
 * @param {Set<string>} pages
 */
function localize(href, prefix, pages) {
  const abs = href.startsWith(SITE + '/') ? href.slice(SITE.length) : href;
  if (!abs.startsWith('/') || abs.startsWith('//')) return href;
  const [, base, rest] = /** @type {RegExpMatchArray} */ (abs.match(/^([^?#]*)(.*)$/));
  const withSlash = base.endsWith('/') ? base : `${base}/`;
  if (!pages.has(withSlash)) return href;
  const out = `/${prefix}${withSlash}${rest}`;
  return href.startsWith(SITE) ? SITE + out : out;
}

/**
 * An English page parsed, ready to translate: a legal page gets, under its heading, the note that the English text
 * prevails (in English here; its sentence is translated with the rest, and the extraction reads pages through this
 * same function, so the note is in every catalog).
 * @param {string} html
 * @param {string} pagePath
 * @returns {Node}
 */
export function prepareTree(html, pagePath) {
  const tree = /** @type {Node} */ (parsePage(html));
  // A block marked data-english-only (links to the English-only pages: src/pseo/config.mjs) is not on the made copies.
  each(tree, (n) => {
    if (n.children?.length) n.children = n.children.filter((c) => c.type !== 'element' || c.properties?.dataEnglishOnly === undefined);
  });
  const main = find(tree, 'main');
  const h1 = main && find(main, 'h1');
  if (LEGAL_PAGES.has(pagePath) && h1) {
    /** @type {Node | undefined} */
    let parent;
    each(/** @type {Node} */ (main), (n) => {
      if (n.children?.includes(h1)) parent = n;
    });
    parent?.children?.splice(parent.children.indexOf(h1) + 1, 0, {
      type: 'element',
      tagName: 'p',
      properties: { className: ['legal-translation-note', 'mt-4', 'text-sm', 'text-[var(--color-muted)]'], role: 'note' },
      children: [
        { type: 'text', value: LEGAL_NOTICE[0] + ' ' },
        { type: 'element', tagName: 'a', properties: { href: pagePath, hrefLang: 'en', className: ['underline'] }, children: [{ type: 'text', value: LEGAL_NOTICE[1] }] },
      ],
    });
  }
  return tree;
}

/**
 * One English page in a language.
 * @param {string} html
 * @param {string} pagePath
 * @param {import('../i18n/languages.mjs').SiteLanguage} lang
 * @param {Record<string, string>} catalog
 * @param {Set<string>} pages
 */
export function translatePage(html, pagePath, lang, catalog, pages) {
  const tree = prepareTree(html, pagePath);
  const result = translateTree(/** @type {any} */ (tree), catalog);

  const ogLocales = new Set();
  each(tree, (n) => {
    if (n.type !== 'element') return;
    const p = n.properties ?? {};
    if (n.tagName === 'html') p.lang = lang.tag;
    if (n.tagName === 'link' && (p.rel ?? []).includes('canonical')) p.href = localize(p.href, lang.path, pages);
    if (n.tagName === 'meta' && p.property === 'og:url') p.content = localize(p.content, lang.path, pages);
    if (n.tagName === 'meta' && p.property === 'og:locale') {
      p.content = lang.og;
      ogLocales.add(n);
    }
    // The language switch: this language is the current one now, English one of the others.
    if (p.dataLangSwitch !== undefined) {
      if (p.dataLangSwitch === lang.path) p.ariaCurrent = 'true';
      else delete p.ariaCurrent;
      return;
    }
    // Links to the site's own pages stay in the language (not the hreflang alternates, which name every language).
    if (n.tagName === 'a' && typeof p.href === 'string' && p.hrefLang === undefined) p.href = localize(p.href, lang.path, pages);
    if (n.tagName === 'form' && typeof p.action === 'string') p.action = localize(p.action, lang.path, pages);
    if (n.tagName === 'script' && p.type === 'application/ld+json' && n.children?.[0]) {
      try {
        const data = JSON.parse(n.children[0].value ?? '');
        /** @param {any} v */
        const fix = (v) => {
          if (Array.isArray(v)) return v.forEach(fix);
          if (!v || typeof v !== 'object') return;
          const proper = ['Organization', 'WebSite', 'Person', 'ImageObject'].includes(v['@type']);
          for (const [k, val] of Object.entries(v)) {
            if (k === 'inLanguage') v[k] = lang.tag;
            else if ((k === 'item' || (k === 'url' && !proper)) && typeof val === 'string') v[k] = localize(val, lang.path, pages);
            else if (typeof val === 'object') fix(val);
          }
        };
        fix(data);
        n.children[0].value = scriptJson(data);
      } catch {
        /* left as it is */
      }
    }
  });
  return { html: serializePage(/** @type {any} */ (tree)), ...result };
}

/**
 * Every page of a language's blog in a built dist/ (index.html files), none when the language has no blog.
 * @param {string} dir
 * @returns {Promise<string[]>}
 */
async function blogPagesIn(dir) {
  if (!existsSync(dir)) return [];
  /** @type {string[]} */
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true, recursive: true })) {
    if (e.isFile() && e.name === 'index.html') out.push(join(e.parentPath ?? e.path, e.name));
  }
  return out;
}

/** @returns {import('astro').AstroIntegration} */
export default function translatePages() {
  return {
    name: 'translate-pages',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const languages = publishedMadeLanguages();
        if (!languages.length) return;
        const paths = await englishPages(dist);
        const pages = new Set(paths);
        const sources = new Map(await Promise.all(paths.map(async (p) => /** @type {[string, string]} */ ([p, await readFile(join(dist, p, 'index.html'), 'utf8')]))));
        await mkdir('.i18n', { recursive: true });
        for (const lang of languages) {
          const catalog = await loadCatalog(lang.path);
          // The menu's blog link leads to this language's own blog once it has one (/es/blog/). A link naming its
          // language (the language switch, whose English item on a blog page is /blog/) is left alone: rewritten, the
          // English item led back to the page it was on.
          const ownBlog = existsSync(join(dist, lang.path, 'blog', 'index.html'));
          /** @param {string} html */
          const withBlog = (html) =>
            ownBlog
              ? html.replace(/<a\b[^>]*\bhref="\/blog\/"[^>]*>/g, (tag) =>
                  /\b(hreflang|data-lang-switch)=/i.test(tag) ? tag : tag.replace('href="/blog/"', `href="/${lang.path}/blog/"`),
                )
              : html;
          const missing = new Set(), broken = new Set();
          for (const p of paths) {
            const out = translatePage(/** @type {string} */ (sources.get(p)), p, lang, catalog, pages);
            out.missing.forEach((k) => missing.add(k));
            out.broken.forEach((k) => broken.add(k));
            const file = join(dist, lang.path, p, 'index.html');
            await mkdir(dirname(file), { recursive: true });
            await writeFile(file, withBlog(out.html));
          }
          // The blog's pages in this language (/<lang>/blog/, src/pages/[lang]/blog/) are built in it, menu and footer
          // in English: those are translated in place, the same way, and the language switch marked. The article is
          // the language's own text already, so its sentences are not counted as missing.
          for (const file of await blogPagesIn(join(dist, lang.path, 'blog'))) {
            const p = `/${file.slice(dist.length + 1).replace(/index\.html$/, '')}`;
            const out = translatePage(await readFile(file, 'utf8'), p, lang, catalog, pages);
            await writeFile(file, withBlog(out.html));
          }
          const report = { missing: [...missing], broken: [...broken] };
          await writeFile(join('.i18n', `missing-${lang.path}.json`), JSON.stringify(report, null, 1));
          const note = missing.size || broken.size ? ` — ${missing.size} not translated, ${broken.size} not usable (.i18n/missing-${lang.path}.json)` : '';
          logger.info(`${lang.path}: ${paths.length} pages${note}`);
        }
      },
    },
  };
}
