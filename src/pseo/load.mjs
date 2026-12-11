// @ts-check
/**
 * Reads the records and everything the gate checks them against, from the project folder (process.cwd()): the site's
 * own pages (src/pages), the blog's posts, the screenshots in public/, the sources' cached answers. Shared by the
 * check command (src/pseo/check.mjs) and the pages (src/pseo/site.ts), so both decide the same.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { DATA_DIR, SCREENS_DIR, SETS, SET_IDS, SOURCE_CACHE } from './config.mjs';
import { LOCAL_SETS } from './lang.mjs';
import { gate } from './gate.mjs';
import { lookup, readCache, refreshSources, writeCache } from './sources.mjs';

const root = () => process.cwd();

/**
 * Every record file under a folder of sets (<dir>/<set>/**.json), parsed. A file that is not JSON is reported.
 * @param {string} dir
 * @returns {{ items: Array<{ file: string, record: any }>, broken: Array<{ file: string, reason: string }> }}
 */
export function readRecords(dir) {
  /** @type {Array<{ file: string, record: any }>} */
  const items = [];
  /** @type {Array<{ file: string, reason: string }>} */
  const broken = [];
  for (const set of SET_IDS) {
    const base = join(dir, set);
    if (!existsSync(base)) continue;
    const walk = (/** @type {string} */ d) => {
      for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        if (e.name.startsWith('.') || e.name.startsWith('_')) continue;
        const f = join(d, e.name);
        if (e.isDirectory()) walk(f);
        else if (e.name.endsWith('.json')) {
          const file = relative(root(), f).startsWith('..') ? f : relative(root(), f);
          try {
            const record = JSON.parse(readFileSync(f, 'utf8'));
            if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('not a JSON object');
            // A record filed under a set says so; one that names another set is reported by the gate.
            if (record.set === undefined) record.set = set;
            else if (record.set !== set) broken.push({ file, reason: `filed under ${set}/ but says "set": "${record.set}"` });
            items.push({ file, record });
          } catch (e) {
            broken.push({ file, reason: `not valid JSON: ${/** @type {Error} */ (e).message}` });
          }
        }
      }
    };
    walk(base);
  }
  return { items: items.filter((i) => !broken.some((b) => b.file === i.file)), broken };
}

/** The addresses of the site's own pages (src/pages/**.astro without parameters), as the sitemap names them. */
export function staticPaths() {
  const pages = join(root(), 'src', 'pages');
  /** @type {Set<string>} */
  const out = new Set();
  const walk = (/** @type {string} */ d, /** @type {string} */ rel) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) {
        if (!e.name.includes('[')) walk(join(d, e.name), `${rel}${e.name}/`);
      } else if (e.name.endsWith('.astro') && !e.name.includes('[') && e.name !== '404.astro') {
        const name = e.name.replace(/\.astro$/, '');
        out.add(name === 'index' ? `/${rel}` : `/${rel}${name}/`);
      }
    }
  };
  walk(pages, '');
  // The blog's own index and feed; the hubs of the sets are pages even before they have records.
  for (const p of ['/blog/', '/blog/rss.xml/', '/changelog/', '/integrations/', '/alternatives/', '/vs/', '/templates/', '/industries/', '/guides/']) out.add(p);
  // The Romanian and Russian hubs of the sets that have pages in those languages (src/pages/[lang]/<set>/index.astro).
  for (const lang of ['ro', 'ru']) for (const set of LOCAL_SETS) out.add(`/${lang}${SETS[set].base}`);
  return out;
}

/** @type {Promise<{ paths: string[], known: boolean }> | null} */
let blogCache = null;
/** The blog's post addresses: from .blog-posts.json (the image build) or the API. */
export function blogPaths() {
  blogCache ??= (async () => {
    try {
      const file = join(root(), '.blog-posts.json');
      /** @type {Array<{ slug: string }>} */
      let posts;
      if (!process.env.FINEGUIDE_API && existsSync(file)) posts = JSON.parse(readFileSync(file, 'utf8'));
      else {
        const api = (process.env.FINEGUIDE_API ?? 'https://fineguide.ai').replace(/\/$/, '');
        const r = await fetch(`${api}/api/core/blog/posts?limit=1000`, { headers: { 'User-Agent': 'fineguide-landing-build' }, signal: AbortSignal.timeout(30000) });
        if (!r.ok) throw new Error(String(r.status));
        posts = await r.json();
      }
      return { paths: posts.map((p) => `/blog/${p.slug}/`), known: true };
    } catch {
      return { paths: [], known: false };
    }
  })();
  return blogCache;
}

/** @param {string} file */
export const screenExists = (file) => existsSync(join(root(), SCREENS_DIR, file));

/**
 * The gate over the repo's records.
 * @param {{ refresh?: 'build' | 'normal' | 'none', dir?: string, log?: (s: string) => void }} [opts]
 */
export async function runGate({ refresh = 'none', dir = join(root(), DATA_DIR), log } = {}) {
  const { items, broken } = readRecords(dir);
  const cacheFile = join(root(), SOURCE_CACHE);
  const cache = readCache(cacheFile);
  if (refresh !== 'none') {
    const urls = items.flatMap((i) => (Array.isArray(i.record.sources) ? i.record.sources.map((/** @type {any} */ s) => s?.url).filter((/** @type {unknown} */ u) => typeof u === 'string' && /^https:\/\//.test(u)) : []));
    const asked = await refreshSources(urls, cache, { refresh, log });
    if (asked) writeCache(cacheFile, cache);
  }
  const blog = await blogPaths();
  const sitePaths = staticPaths();
  for (const p of blog.paths) sitePaths.add(p);
  const heldFile = join(root(), DATA_DIR, '_held.json');
  const held = existsSync(heldFile) ? JSON.parse(readFileSync(heldFile, 'utf8')) : {};
  const result = gate(items, { sitePaths, blogKnown: blog.known, source: lookup(cache), screenExists, held });
  return {
    ...result,
    refused: [...broken.map((b) => ({ id: b.file, file: b.file, set: b.file.split('/').slice(-2, -1)[0] ?? '?', reasons: [b.reason] })), ...result.refused],
    total: items.length + broken.length,
  };
}
