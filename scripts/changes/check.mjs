#!/usr/bin/env node
// @ts-check
/**
 * The weekly re-check of every outside page the site cites (scripts/changes/weekly.sh runs it every Monday).
 *
 *   node scripts/changes/check.mjs --state <state.json.gz> [--out-state <file>] [--date YYYY-MM-DD] [--no-llm]
 *
 * For every cited address (lib/sources.mjs): read it politely (lib/fetch.mjs), take its main content as sections
 * (lib/extract.mjs) and compare their hashes with last time's.
 *
 * - First time an address is seen: a baseline (read twice, to learn which lines change on every request). No event.
 * - Same as last time: its "checked" date becomes this run's date.
 * - Different: read once more to confirm, ignoring lines that differ between those two reads; what is left is a
 *   change. A cheap model writes one neutral sentence about it (lib/summary.mjs) or calls it cosmetic. A real change
 *   becomes an event in src/data/changes/events.json, and every page of ours that cites the address goes on the
 *   review list (src/data/pseo/_review.json). Page content is never rewritten.
 * - Not readable this week (401/403/429, a bot check, robots.txt, an error, a page that suddenly lost most of its
 *   text): nothing changes but the status; its last "checked" date stays.
 *
 * Writes src/data/changes/checks.json (per address: checked date and status), events.json and the review list, and the
 * state (hashes and the last good text of every page, gzipped JSON; kept outside the site: the weekly job keeps it in
 * the build server's Jenkins home). The state is written last: if the data files cannot be committed, the next run
 * finds the same changes again.
 *
 * Options for tests: --data-dir <dir> (instead of src/data), --sources-file <json> (instead of the site's records),
 * --allow-http, --only <text in the address>, --concurrency <sites at once>, --report <file>.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { PoliteFetcher } from './lib/fetch.mjs';
import { extractHtml, extractText, extractFile, diffSections, differingLines, excerpt, sha } from './lib/extract.mjs';
import { collectSources, companyOf, companySlug } from './lib/sources.mjs';
import { Summariser, aboutPrices } from './lib/summary.mjs';

const args = process.argv.slice(2);
/** @param {string} name */
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const STATE = opt('--state');
if (!STATE) {
  console.error('usage: check.mjs --state <state.json.gz> [--out-state <file>] [--date YYYY-MM-DD] [--no-llm]');
  process.exit(2);
}
const OUT_STATE = opt('--out-state') ?? STATE;
const DATE = opt('--date') ?? new Date().toISOString().slice(0, 10);
const DATA = opt('--data-dir') ?? 'src/data';
const ONLY = opt('--only');
const CONCURRENCY = Number(opt('--concurrency') ?? 8);
const ALLOW_HTTP = args.includes('--allow-http');
const log = (/** @type {string} */ s) => console.log(`[changes] ${s}`);

const CHECKS_FILE = join(DATA, 'changes', 'checks.json');
const EVENTS_FILE = join(DATA, 'changes', 'events.json');
const REVIEW_FILE = join(DATA, 'pseo', '_review.json');

/**
 * @typedef {import('./lib/extract.mjs').Section} Section
 * @typedef {{ kind: string, title: string, hash: string, length: number, sections: Section[], volatile: Record<string, string>, etag?: string, lastModified?: string, finalUrl?: string, firstSeen: string, lastRead: string }} PageState
 * @typedef {{ version: 1, baseline: string | null, pages: Record<string, PageState>, minor: Array<{ date: string, url: string, sections: string[] }>, runs: any[] }} State
 */

/** @returns {State} */
function readState() {
  if (!existsSync(STATE)) return { version: 1, baseline: null, pages: {}, minor: [], runs: [] };
  const raw = readFileSync(/** @type {string} */ (STATE));
  return JSON.parse((raw[0] === 0x1f ? gunzipSync(raw) : raw).toString('utf8'));
}
/** @param {string} f @param {any} fallback */
const readJson = (f, fallback) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : fallback);

// ── the addresses ────────────────────────────────────────────────────────────────────────────────────────────────────
/** @type {Map<string, import('./lib/sources.mjs').Source>} */
let sources;
const sourcesFile = opt('--sources-file');
if (sourcesFile) {
  sources = new Map();
  for (const s of JSON.parse(readFileSync(sourcesFile, 'utf8'))) {
    const company = s.company ?? companyOf(s.url, s.title ?? '');
    sources.set(s.url, { url: s.url, title: s.title ?? '', company, companySlug: companySlug(company), pages: s.pages ?? [] });
  }
} else sources = await collectSources();
const urls = [...sources.keys()].filter((u) => (ALLOW_HTTP ? /^https?:\/\//.test(u) : /^https:\/\//.test(u)) && (!ONLY || u.includes(ONLY))).sort();

const state = readState();
const firstRun = !state.baseline;
state.baseline ??= DATE;
const checks = readJson(CHECKS_FILE, { lastRun: null, baseline: null, counts: {}, sources: {} });
/** @type {any[]} */
const events = readJson(EVENTS_FILE, []);
const review = readJson(REVIEW_FILE, { about: '', items: [] });

log(`${urls.length} address(es) on ${new Set(urls.map((u) => new URL(u).host)).size} site(s); run ${DATE}${firstRun ? ' (first run: baselines only)' : ''}`);

const fetcher = new PoliteFetcher({ log });
const summariser = new Summariser({ enabled: !args.includes('--no-llm'), log });

/** @param {import('./lib/fetch.mjs').FetchResult} res */
function extract(res) {
  const type = (res.contentType ?? '').toLowerCase();
  const body = /** @type {Uint8Array} */ (res.body);
  if (/html|xml/.test(type) || (!type && /^\s*</.test(new TextDecoder().decode(body.subarray(0, 200))))) return extractHtml(new TextDecoder().decode(body));
  if (/^text\//.test(type) || /json/.test(type)) return extractText(new TextDecoder().decode(body));
  return extractFile(body);
}

/** @typedef {{ url: string, status: string, note?: string, change?: { sections: import('./lib/extract.mjs').SectionDiff[], title: string } }} Outcome */

// Lines that changed between two reads of the same page are remembered for this long (rotating quotes, calculators,
// A/B tests): a line that keeps changing by itself keeps being renewed; one that stopped is compared again.
const VOLATILE_DAYS = 84;
const daysBetween = (/** @type {string} */ a, /** @type {string} */ b) => (Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400e3;

/** @param {string} url @returns {Promise<Outcome>} */
async function checkOne(url) {
  const prev = state.pages[url];
  const res = await fetcher.get(url, prev ? { etag: prev.etag, lastModified: prev.lastModified } : {});
  if (res.status === 'not-modified') {
    if (!prev) return { url, status: 'error', note: '304 without a stored copy' };
    prev.lastRead = DATE;
    return { url, status: 'same' };
  }
  if (res.status !== 'ok') return { url, status: res.status, note: res.note ?? `answered ${res.code}` };
  const ex = extract(res);
  if (ex.kind !== 'file' && ex.length < 80) return { url, status: 'error', note: 'no readable text (the page is built by scripts in the browser)' };
  /** @type {Record<string, string>} line id → the last date it changed by itself */
  const volatile = Object.fromEntries(Object.entries(prev?.volatile ?? {}).filter(([, d]) => daysBetween(d, DATE) <= VOLATILE_DAYS));
  const learn = (/** @type {Set<string>} */ ids) => {
    for (const id of ids) volatile[id] = DATE;
  };
  const save = () => {
    state.pages[url] = {
      kind: ex.kind,
      title: ex.title,
      hash: ex.hash,
      length: ex.length,
      sections: ex.sections,
      volatile,
      etag: res.etag,
      lastModified: res.lastModified,
      finalUrl: res.finalUrl,
      firstSeen: prev?.firstSeen ?? DATE,
      lastRead: DATE,
    };
  };
  const again = async () => {
    const r2 = await fetcher.get(url);
    return r2.status === 'ok' ? extract(r2) : null;
  };
  if (!prev) {
    // Baseline: a second read shows which lines differ on every request (rotating quotes, counters, tokens).
    const ex2 = ex.kind === 'file' ? null : await again();
    if (ex2) learn(differingLines(ex.sections, ex2.sections));
    save();
    return { url, status: 'baseline' };
  }
  const known = () => new Set(Object.keys(volatile));
  if (ex.hash === prev.hash || (ex.kind !== 'file' && diffSections(prev.sections, ex.sections, known()).length === 0)) {
    save();
    return { url, status: 'same' };
  }
  // Most of the text gone at once: a block page, an error page or a page the browser builds, not an edit. Keep the
  // copy from before and say so.
  if (ex.kind !== 'file' && ex.length < prev.length * 0.35) return { url, status: 'shrunk', note: `${ex.length} characters of text instead of ${prev.length}` };
  if (ex.kind === 'file') {
    save();
    return { url, status: 'changed', change: { sections: [{ key: '(file)', heading: '(file)', change: 'changed', removed: [], added: [] }], title: ex.title } };
  }
  // Confirm: read again; a line that differs between the two reads changes by itself.
  const ex2 = await again();
  if (!ex2) return { url, status: 'error', note: 'the confirming read failed' };
  learn(differingLines(ex.sections, ex2.sections));
  const diffs = diffSections(prev.sections, ex.sections, known());
  save();
  if (!diffs.length) return { url, status: 'same' };
  return { url, status: 'changed', change: { sections: diffs, title: ex.title } };
}

// ── read every address: one worker per site at a time, CONCURRENCY sites at once ──────────────────────────────────────
/** @type {Map<string, string[]>} */
const byHost = new Map();
for (const u of urls) {
  const h = new URL(u).host;
  byHost.set(h, [...(byHost.get(h) ?? []), u]);
}
const hosts = [...byHost.keys()].sort((a, b) => (byHost.get(b)?.length ?? 0) - (byHost.get(a)?.length ?? 0));
/** @type {Outcome[]} */
const outcomes = [];
let hi = 0;
const started = Date.now();
await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, hosts.length) }, async () => {
    while (hi < hosts.length) {
      const host = hosts[hi++];
      for (const url of byHost.get(host) ?? []) {
        try {
          outcomes.push(await checkOne(url));
        } catch (e) {
          outcomes.push({ url, status: 'error', note: String(/** @type {Error} */ (e).message ?? e).slice(0, 100) });
        }
      }
    }
  }),
);
log(`read in ${Math.round((Date.now() - started) / 1000)} s, ${fetcher.requests} request(s)`);

// ── changes → events, review list ──────────────────────────────────────────────────────────────────────────────────
/** @type {any[]} */
const newEvents = [];
let minor = 0;
for (const o of outcomes.filter((x) => x.status === 'changed').sort((a, b) => a.url.localeCompare(b.url))) {
  const src = /** @type {import('./lib/sources.mjs').Source} */ (sources.get(o.url));
  const change = /** @type {NonNullable<Outcome['change']>} */ (o.change);
  const parts = change.sections.slice(0, 6).map((d) => ({ heading: d.heading, change: d.change, ...excerpt(d) }));
  const text = parts.map((p) => `${p.before}\n${p.after}`).join('\n');
  const pricing = aboutPrices(o.url, src.title, text);
  const s = await summariser.summarise({ company: src.company, title: src.title || change.title, url: o.url, sections: parts, pricing });
  if (s.minor) {
    minor++;
    o.status = 'minor';
    state.minor.push({ date: DATE, url: o.url, sections: parts.map((p) => p.heading) });
    continue;
  }
  const id = `${DATE}-${src.companySlug}-${sha(o.url).slice(0, 6)}`;
  newEvents.push({
    id,
    date: DATE,
    company: src.company,
    companySlug: src.companySlug,
    url: o.url,
    title: src.title || change.title,
    summary: s.sentence,
    sections: parts.map((p) => p.heading).filter((h) => h !== '(top)').slice(0, 4),
    pricing,
  });
  for (const page of src.pages) {
    review.items = review.items.filter((/** @type {any} */ x) => !(x.source === o.url && x.path === page.path));
    review.items.push({ path: page.path, record: page.file, source: o.url, kind: 'changed', change: id, date: DATE, summary: s.sentence, excerpts: parts.slice(0, 3) });
  }
}
for (const o of outcomes.filter((x) => x.status === 'gone')) {
  const src = sources.get(o.url);
  for (const page of src?.pages ?? []) {
    if (review.items.some((/** @type {any} */ x) => x.source === o.url && x.path === page.path && x.kind === 'gone')) continue;
    review.items.push({ path: page.path, record: page.file, source: o.url, kind: 'gone', date: DATE, summary: 'The cited page answers 404/410: find its new address or another source.' });
  }
}
review.about =
  'Pages whose cited outside source changed (or disappeared) since the page was written, found by the weekly source check (scripts/changes/check.mjs). Nothing is rewritten automatically: update the record (its facts and the source\'s "read" date), then remove its item here.';
review.items.sort((/** @type {any} */ a, /** @type {any} */ b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path) || a.source.localeCompare(b.source));

// ── checks.json ─────────────────────────────────────────────────────────────────────────────────────────────────────
const READ = new Set(['same', 'baseline', 'changed', 'minor']);
/** @type {Record<string, { checked?: string, status: string, since?: string }>} */
const next = {};
for (const u of Object.keys(checks.sources ?? {})) if (sources.has(u) && !urls.includes(u)) next[u] = checks.sources[u]; // --only runs keep the rest
for (const o of outcomes) {
  const before = checks.sources?.[o.url] ?? {};
  const read = READ.has(o.status);
  next[o.url] = {
    ...(read ? { checked: DATE } : before.checked ? { checked: before.checked } : {}),
    status: o.status,
    ...(!read ? { since: before.status && !READ.has(before.status) && before.since ? before.since : DATE } : {}),
  };
}
const count = (/** @type {string[]} */ ...st) => outcomes.filter((o) => st.includes(o.status)).length;
const counts = {
  sources: urls.length,
  sites: byHost.size,
  read: count('same', 'baseline', 'changed', 'minor'),
  unreadable: count('blocked', 'robots', 'error', 'shrunk', 'gone'),
  blocked: count('blocked'),
  robots: count('robots'),
  gone: count('gone'),
  changed: newEvents.length,
  minor,
};
const checksOut = { lastRun: DATE, baseline: checks.baseline ?? DATE, counts, sources: next };

/** One address per line, so a week's diff reads line by line. @param {any} c */
function checksJson(c) {
  const entries = Object.entries(c.sources).sort(([a], [b]) => a.localeCompare(b));
  return [
    '{',
    ` "lastRun": ${JSON.stringify(c.lastRun)},`,
    ` "baseline": ${JSON.stringify(c.baseline)},`,
    ` "counts": ${JSON.stringify(c.counts)},`,
    ' "sources": {',
    entries.map(([u, v]) => `  ${JSON.stringify(u)}: ${JSON.stringify(v)}`).join(',\n'),
    ' }',
    '}',
    '',
  ].join('\n');
}

mkdirSync(dirname(CHECKS_FILE), { recursive: true });
mkdirSync(dirname(REVIEW_FILE), { recursive: true });
writeFileSync(CHECKS_FILE, checksJson(checksOut));
writeFileSync(EVENTS_FILE, `${JSON.stringify([...newEvents, ...events].sort((a, b) => b.date.localeCompare(a.date) || a.company.localeCompare(b.company)), null, 1)}\n`);
writeFileSync(REVIEW_FILE, `${JSON.stringify(review, null, 1)}\n`);

state.runs.push({ date: DATE, ...counts, llmCalls: summariser.calls, llmUsd: Number(summariser.spent.toFixed(4)), llmSkipped: summariser.skipped });
state.runs = state.runs.slice(-200);
state.minor = state.minor.slice(-500);
mkdirSync(dirname(OUT_STATE), { recursive: true });
writeFileSync(OUT_STATE, gzipSync(Buffer.from(JSON.stringify(state))));

const report = { date: DATE, firstRun, ...counts, llmCalls: summariser.calls, llmUsd: Number(summariser.spent.toFixed(4)), llmSkipped: summariser.skipped, events: newEvents.map((e) => ({ id: e.id, summary: e.summary })), notReadable: outcomes.filter((o) => !READ.has(o.status)).map((o) => ({ url: o.url, status: o.status, note: o.note })) };
const reportFile = opt('--report');
if (reportFile) writeFileSync(reportFile, `${JSON.stringify(report, null, 1)}\n`);
log(`read ${counts.read}, not readable ${counts.unreadable} (bot checks ${counts.blocked}, robots.txt ${counts.robots}, gone ${counts.gone}), changed ${counts.changed}, cosmetic ${counts.minor}; model: ${summariser.calls} call(s), about $${summariser.spent.toFixed(3)}`);
for (const e of newEvents) log(`change: ${e.summary} (${e.url})`);
