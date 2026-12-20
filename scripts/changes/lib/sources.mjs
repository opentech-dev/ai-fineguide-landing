// @ts-check
/**
 * Every outside page the site cites, with the pages of ours that cite it: the programmatic pages' `sources`
 * (src/data/pseo/<set>/*.json, every record, published or not) and the Fineguide comparisons' competitor `sources`
 * (src/data/compare.ts and src/data/compare-pages/*.ts). The site's own pages and archived copies (web.archive.org,
 * which never change) are left out. The software guides (src/data/best) cite no addresses of their own.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readRecords } from '../../../src/pseo/load.mjs';
import { DATA_DIR, recordPath } from '../../../src/pseo/config.mjs';

const SKIP_HOSTS = /(^|\.)(fineguide\.ai|web\.archive\.org|archive\.org)$/i;
const RESERVED = new Set(['about', 'week', 'rss', 'rss-xml', 'index']);

/** @typedef {{ path: string, file: string }} CitingPage */
/** @typedef {{ url: string, title: string, company: string, companySlug: string, pages: CitingPage[] }} Source */

/** @type {Record<string, string> | null} */
let companies = null;
/** @param {string} root */
function companyMap(root) {
  companies ??= JSON.parse(readFileSync(join(root, 'src/data/changes/companies.json'), 'utf8'));
  return /** @type {Record<string, string>} */ (companies);
}

/**
 * The company (or public body) behind an address: src/data/changes/companies.json by site, else the source title's
 * first words, else the site's name.
 * @param {string} url
 * @param {string} title
 * @param {string} [root]
 */
export function companyOf(url, title, root = process.cwd()) {
  const map = companyMap(root);
  const host = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  const parts = host.split('.');
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts.slice(i).join('.');
    if (map[k]) return map[k];
  }
  const fromTitle = title.split(/:| – | — | \| | - /)[0]?.trim();
  if (fromTitle && fromTitle.length <= 40) return fromTitle;
  const stem = parts.length > 1 ? parts[parts.length - 2] : host;
  return stem.charAt(0).toUpperCase() + stem.slice(1);
}

/** A company's address part: "Level AI" → "level-ai", "MDN (Mozilla)" → "mdn". @param {string} name */
export function companySlug(name) {
  const s = name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\(.*?\)/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return RESERVED.has(s) || !s ? `${s || 'site'}-pages` : s;
}

/** The comparisons' competitor sources, read from the TypeScript data with esbuild (installed with Astro). @param {string} root */
async function compareSources(root) {
  const { build } = await import('esbuild');
  const out = await build({ entryPoints: [join(root, 'src/data/compare.ts')], bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'silent' });
  const mod = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);
  /** @type {Array<{ url: string, title: string, page: CitingPage }>} */
  const list = [];
  for (const p of mod.COMPARE_PAGES) {
    const file = ['bitrix24', 'hubspot', 'kommo-amocrm', 'pipedrive', 'zoho'].includes(p.slug) ? 'src/data/compare.ts' : `src/data/compare-pages/${p.slug}.ts`;
    for (const id of p.competitors) {
      for (const s of mod.COMPETITORS[id]?.sources ?? []) list.push({ url: s.url, title: s.title, page: { path: `/compare/${p.slug}/`, file } });
    }
  }
  return list;
}

/**
 * Every cited outside address, once.
 * @param {{ root?: string, compare?: boolean }} [opts]
 * @returns {Promise<Map<string, Source>>}
 */
export async function collectSources({ root = process.cwd(), compare = true } = {}) {
  /** @type {Map<string, Source>} */
  const out = new Map();
  /** @param {string} url @param {string} title @param {CitingPage} page */
  const add = (url, title, page) => {
    if (typeof url !== 'string' || !/^https:\/\//.test(url)) return;
    let host;
    try {
      host = new URL(url).hostname;
    } catch {
      return;
    }
    if (SKIP_HOSTS.test(host)) return;
    let s = out.get(url);
    if (!s) {
      const company = companyOf(url, title, root);
      s = { url, title, company, companySlug: companySlug(company), pages: [] };
      out.set(url, s);
    }
    if (!s.pages.some((p) => p.path === page.path)) s.pages.push(page);
  };
  const { items } = readRecords(join(root, DATA_DIR));
  for (const { file, record } of items) {
    const path = recordPath(record);
    if (!path || !Array.isArray(record.sources)) continue;
    for (const s of record.sources) add(s?.url, String(s?.title ?? ''), { path, file });
  }
  if (compare) for (const s of await compareSources(root)) add(s.url, s.title, s.page);
  return out;
}
