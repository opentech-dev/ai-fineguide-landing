// @ts-check
/**
 * Whether each record's sources still answer. The answers are kept in src/data/pseo/_source-check.json (committed),
 * so a build only asks the addresses it has never seen and never hammers a vendor's site:
 *
 * - `refresh: 'build'`  (the image build): ask only addresses with no answer yet; an address that cannot be reached
 *   from the build (network) is left "not checked" and the page still ships, with a warning;
 * - `refresh: 'normal'` (`npm run check:pseo`, `npm run pseo:import`): also ask again what failed before and what was
 *   last asked more than 30 days ago.
 *
 * A 2xx or 3xx answer is fine. 401, 403, 429 and the like mean the site turns scripts away (a bot check) but the page
 * is there: fine too, noted. 404, 410, a 5xx or no answer at all refuses the record.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
// What a browser opening the page sends (some documentation sites answer 400 to a request without the Sec-Fetch ones).
const HEADERS = {
  'User-Agent': UA,
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
  'Sec-Fetch-Mode': 'navigate',
  'Sec-Fetch-Site': 'none',
  'Sec-Fetch-Dest': 'document',
  'Upgrade-Insecure-Requests': '1',
};
const BLOCKED = new Set([401, 403, 405, 406, 429, 451, 999]);
const STALE_DAYS = 30;

/** @typedef {Record<string, { status: number, at: string, note?: string }>} SourceCache */

/** @param {string} file @returns {SourceCache} */
export function readCache(file) {
  try {
    return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  } catch {
    return {};
  }
}

/** @param {string} file @param {SourceCache} cache */
export function writeCache(file, cache) {
  const sorted = Object.fromEntries(Object.entries(cache).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(file, `${JSON.stringify(sorted, null, 1)}\n`);
}

/** What the gate makes of a cached answer. @param {SourceCache} cache */
export const lookup = (cache) => (/** @type {string} */ url) => {
  const e = cache[url];
  if (!e) return /** @type {const} */ ('unknown');
  if (e.status >= 200 && e.status < 400) return /** @type {const} */ ('ok');
  if (BLOCKED.has(e.status)) return /** @type {const} */ ('blocked');
  return /** @type {const} */ ('dead');
};

/** @param {string} url @returns {Promise<{ status: number, note?: string }>} */
async function ask(url) {
  // A failed lookup or connection is tried twice more (local DNS hiccups under load): only a lasting failure counts.
  let last = { status: 0, note: 'no answer' };
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 1500 * attempt));
    last = await askOnce(url);
    if (last.status !== 0) return last;
  }
  return last;
}

/** @param {string} url @returns {Promise<{ status: number, note?: string }>} */
async function askOnce(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, { method, redirect: 'follow', signal: AbortSignal.timeout(20000), headers: HEADERS });
      r.body?.cancel().catch(() => {});
      // Some servers refuse HEAD (405, 403, 404 on HEAD only): ask again with GET before believing it.
      if (method === 'HEAD' && r.status >= 400) continue;
      return { status: r.status };
    } catch (e) {
      if (method === 'GET') return { status: 0, note: String(/** @type {Error} */ (e)?.cause ?? e).slice(0, 120) };
    }
  }
  return { status: 0, note: 'no answer' };
}

/**
 * Ask the addresses that need it and write their answers into the cache.
 * @param {string[]} urls
 * @param {SourceCache} cache
 * @param {{ refresh: 'build' | 'normal' | 'none', log?: (s: string) => void }} opts
 * @returns {Promise<number>} how many were asked
 */
export async function refreshSources(urls, cache, { refresh, log = () => {} }) {
  if (refresh === 'none') return 0;
  const now = Date.now();
  const todo = [...new Set(urls)].filter((u) => {
    const e = cache[u];
    if (!e) return true;
    if (refresh === 'build') return false;
    const good = (e.status >= 200 && e.status < 400) || BLOCKED.has(e.status);
    return !good || now - Date.parse(e.at) > STALE_DAYS * 86400e3;
  });
  if (!todo.length) return 0;
  log(`asking ${todo.length} source address(es)…`);
  let i = 0;
  const worker = async () => {
    while (i < todo.length) {
      const url = todo[i++];
      const a = await ask(url);
      // From the image build, a network failure says more about the build machine than about the source.
      if (refresh === 'build' && a.status === 0) continue;
      cache[url] = { status: a.status, at: new Date().toISOString().slice(0, 10), ...(a.note ? { note: a.note } : {}) };
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return todo.length;
}
