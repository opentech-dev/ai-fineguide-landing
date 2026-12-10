// @ts-check
/**
 * Reading other sites politely, for the weekly source check:
 *
 * - says who it is (User-Agent "FineguideFactCheck/1.0 (+https://fineguide.ai/changes/about/)") and nothing else;
 * - reads robots.txt once per site per run and obeys it (also for every redirect hop);
 * - at most one request per second to a site (more when its Crawl-delay asks for it), one at a time;
 * - asks with If-None-Match / If-Modified-Since when the site gave an ETag or Last-Modified last time;
 * - never works around a bot check: 401, 403, 429, a challenge page = "not readable this week".
 */
import { parseRobots, allowed } from './robots.mjs';
import { isChallenge } from './extract.mjs';

export const USER_AGENT = 'FineguideFactCheck/1.0 (+https://fineguide.ai/changes/about/)';
const TOKEN = 'fineguidefactcheck';
const MAX_BYTES = 6 * 1024 * 1024;
const TIMEOUT_MS = 25000;
const MIN_GAP_MS = 1000;
const MAX_DELAY_S = 30;

/**
 * @typedef {{
 *   status: 'ok' | 'not-modified' | 'blocked' | 'robots' | 'gone' | 'error',
 *   code: number,
 *   url: string,
 *   finalUrl?: string,
 *   contentType?: string,
 *   body?: Uint8Array,
 *   etag?: string,
 *   lastModified?: string,
 *   note?: string,
 * }} FetchResult
 */

export class PoliteFetcher {
  /** @param {{ log?: (s: string) => void, minGapMs?: number }} [opts] */
  constructor(opts = {}) {
    this.log = opts.log ?? (() => {});
    this.minGap = opts.minGapMs ?? MIN_GAP_MS;
    /** @type {Map<string, Promise<import('./robots.mjs').Robots>>} */
    this.robots = new Map();
    /** @type {Map<string, Promise<void>>} */
    this.queue = new Map();
    /** @type {Map<string, number>} */
    this.last = new Map();
    /** @type {Map<string, number>} */
    this.gap = new Map();
    this.requests = 0;
  }

  /**
   * Run `fn` when the site's turn comes: one request at a time per site, at least the gap apart.
   * @template T
   * @param {string} origin
   * @param {() => Promise<T>} fn
   * @returns {Promise<T>}
   */
  turn(origin, fn) {
    const prev = this.queue.get(origin) ?? Promise.resolve();
    const run = prev.then(async () => {
      const wait = (this.last.get(origin) ?? 0) + (this.gap.get(origin) ?? this.minGap) - Date.now();
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      try {
        this.requests++;
        return await fn();
      } finally {
        this.last.set(origin, Date.now());
      }
    });
    this.queue.set(origin, run.then(() => {}, () => {}));
    return run;
  }

  /** @param {string} origin */
  robotsFor(origin) {
    let p = this.robots.get(origin);
    if (!p) {
      p = this.turn(origin, async () => {
        try {
          const r = await fetch(`${origin}/robots.txt`, { headers: { 'User-Agent': USER_AGENT, Accept: 'text/plain,*/*;q=0.5' }, redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
          if (r.status >= 500) {
            r.body?.cancel().catch(() => {});
            return { rules: [], delay: null, unreachable: true };
          }
          if (!r.ok) {
            r.body?.cancel().catch(() => {});
            return { rules: [], delay: null };
          }
          const text = (await r.text()).slice(0, 500000);
          // A robots.txt that is an HTML page (a catch-all route) has no rules.
          if (/^\s*</.test(text)) return { rules: [], delay: null };
          return parseRobots(text, TOKEN);
        } catch {
          return { rules: [], delay: null, unreachable: true };
        }
      }).then((rb) => {
        if (rb.delay != null) this.gap.set(origin, Math.max(this.minGap, Math.min(rb.delay, MAX_DELAY_S) * 1000));
        return rb;
      });
      this.robots.set(origin, p);
    }
    return p;
  }

  /**
   * One page, following up to 5 redirects (each hop checked against its site's robots.txt and pace).
   * @param {string} url
   * @param {{ etag?: string, lastModified?: string }} [prev]
   * @returns {Promise<FetchResult>}
   */
  async get(url, prev = {}) {
    let current = url;
    for (let hop = 0; hop < 6; hop++) {
      let u;
      try {
        u = new URL(current);
      } catch {
        return { status: 'error', code: 0, url, note: 'not a valid address' };
      }
      const robots = await this.robotsFor(u.origin);
      if (robots.unreachable) return { status: 'error', code: 0, url, finalUrl: current, note: 'robots.txt could not be read (the site did not answer)' };
      if (!allowed(robots, `${u.pathname}${u.search}`)) return { status: 'robots', code: 0, url, finalUrl: current, note: 'robots.txt asks automated readers to stay away' };
      /** @type {Record<string, string>} */
      const headers = { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml;q=0.9,text/plain;q=0.8,*/*;q=0.5', 'Accept-Language': 'en' };
      if (hop === 0 && prev.etag) headers['If-None-Match'] = prev.etag;
      if (hop === 0 && prev.lastModified) headers['If-Modified-Since'] = prev.lastModified;
      /** @type {FetchResult | { redirect: string }} */
      const res = await this.turn(u.origin, async () => {
        try {
          const r = await fetch(current, { headers, redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT_MS) });
          if (r.status >= 300 && r.status < 400 && r.status !== 304) {
            r.body?.cancel().catch(() => {});
            const loc = r.headers.get('location');
            if (!loc) return { status: /** @type {const} */ ('error'), code: r.status, url, note: 'redirect without a location' };
            return { redirect: new URL(loc, current).toString() };
          }
          const base = { code: r.status, url, finalUrl: current, contentType: r.headers.get('content-type') ?? '', etag: r.headers.get('etag') ?? undefined, lastModified: r.headers.get('last-modified') ?? undefined };
          if (r.status === 304) return { ...base, status: /** @type {const} */ ('not-modified') };
          if (r.status === 404 || r.status === 410) {
            r.body?.cancel().catch(() => {});
            return { ...base, status: /** @type {const} */ ('gone') };
          }
          if (r.status === 401 || r.status === 403 || r.status === 429 || r.status === 451 || r.status === 999) {
            r.body?.cancel().catch(() => {});
            return { ...base, status: /** @type {const} */ ('blocked'), note: `answered ${r.status}` };
          }
          if (!r.ok) {
            r.body?.cancel().catch(() => {});
            return { ...base, status: /** @type {const} */ ('error'), note: `answered ${r.status}` };
          }
          const body = await readCapped(r);
          if (!body) return { ...base, status: /** @type {const} */ ('error'), note: 'page larger than 6 MB' };
          if (/html|xml|text/i.test(base.contentType) && isChallenge(new TextDecoder().decode(body.subarray(0, 120000)), r.headers)) {
            return { ...base, status: /** @type {const} */ ('blocked'), note: 'a bot check answered instead of the page' };
          }
          return { ...base, status: /** @type {const} */ ('ok'), body };
        } catch (e) {
          return { status: /** @type {const} */ ('error'), code: 0, url, finalUrl: current, note: String(/** @type {any} */ (e)?.cause?.code ?? /** @type {Error} */ (e)?.name ?? e).slice(0, 80) };
        }
      });
      if ('redirect' in res) {
        current = res.redirect;
        continue;
      }
      return res;
    }
    return { status: 'error', code: 0, url, note: 'too many redirects' };
  }
}

/** @param {Response} r @returns {Promise<Uint8Array | null>} */
async function readCapped(r) {
  if (!r.body) return new Uint8Array();
  const reader = r.body.getReader();
  /** @type {Uint8Array[]} */
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) {
      reader.cancel().catch(() => {});
      return null;
    }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}
