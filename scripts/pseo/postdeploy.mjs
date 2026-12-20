#!/usr/bin/env node
// @ts-check
/**
 * After a deploy that publishes or changes programmatic pages (src/data/pseo), "What's new", or the weekly source
 * check's data ("Facts checked" dates, "What changed": src/data/changes): tells search engines.
 *
 *   node scripts/pseo/postdeploy.mjs            ping what is new or changed since the last run, resubmit the sitemaps
 *   node scripts/pseo/postdeploy.mjs --dry-run  only list what it would ping
 *   node scripts/pseo/postdeploy.mjs --all      ping every page again
 *
 * 1. Works out the addresses: every record that passes the quality gate (src/pseo/gate.mjs), its set's hub, /changelog/,
 *    the "What changed" pages; each with a fingerprint of what it shows (the record file and its sources' check dates;
 *    the changelog's data; the changes). New or changed since the last
 *    run (state: ~/.local/share/fg-launch/pseo/.pinged.json, or PSEO_PING_STATE) = to ping.
 * 2. Keeps only the ones the live site already answers with 200 (the deploy may still be rolling out: run again later).
 * 3. IndexNow (Bing, Yandex, …) with the site's key (public/<key>.txt), in batches.
 * 4. Search Console: resubmits /sitemap-index.xml and each set's sitemap, with the service account the SEO tools use
 *    (GSC_TOOLS, default ~/.local/share/fg-launch/geo/onsite/tools/gsc.py; key in the macOS Keychain), run with
 *    GSC_PYTHON or the first Python found whose `cryptography` module works (gsc.py needs it).
 * Only then does it write the state, for the addresses it pinged.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { runGate } from '../../src/pseo/load.mjs';
import { SETS, SITE, SITEMAP_SETS } from '../../src/pseo/config.mjs';
import { isoWeek } from '../../src/changes/week.mjs';

const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const all = args.includes('--all');
const STATE = process.env.PSEO_PING_STATE ?? join(homedir(), '.local/share/fg-launch/pseo/.pinged.json');
const GSC = process.env.GSC_TOOLS ?? join(homedir(), '.local/share/fg-launch/geo/onsite/tools');
const hash = (/** @type {string} */ s) => createHash('sha1').update(s).digest('hex').slice(0, 16);

// 1. The addresses and what they show.
const { accepted } = await runGate({ refresh: 'none' });
/** @type {Map<string, string>} */
const now = new Map();
// What a page shows from the weekly source check: its sources' "checked" dates and the open review items.
const checks = JSON.parse(readFileSync('src/data/changes/checks.json', 'utf8'));
/** @type {Array<{ id: string, date: string, companySlug: string }>} */
const events = JSON.parse(readFileSync('src/data/changes/events.json', 'utf8'));
const review = JSON.parse(readFileSync('src/data/pseo/_review.json', 'utf8')).items ?? [];
const checkedOf = (/** @type {any} */ r) =>
  JSON.stringify([(r.sources ?? []).map((/** @type {any} */ s) => checks.sources?.[s.url]?.checked ?? ''), review.filter((/** @type {any} */ x) => x.path === r.path).map((/** @type {any} */ x) => x.date)]);
for (const r of accepted) now.set(`${SITE}${r.path}`, hash(readFileSync(r.file, 'utf8') + checkedOf(r)));
for (const id of Object.keys(SETS)) {
  // Each language's hub of the set (/integrations/, /ro/integrations/, /ru/integrations/: src/pseo/lang.mjs).
  for (const lang of ['en', 'ro', 'ru']) {
    const rs = accepted.filter((r) => r.set === id && (r.lang ?? 'en') === lang);
    if (rs.length) now.set(`${SITE}${lang === 'en' ? '' : `/${lang}`}${SETS[id].base}`, hash(rs.map((r) => `${r.path}${r.updated}`).join('|')));
  }
}
const changelog = readFileSync('src/data/changelog.json', 'utf8');
now.set(`${SITE}/changelog/`, hash(changelog));
now.set(`${SITE}/changelog/rss.xml`, hash(changelog));
now.set(`${SITE}/changes/about/`, hash(JSON.stringify([checks.lastRun, checks.counts])));
if (events.length) {
  const all = hash(events.map((e) => e.id).join('|'));
  now.set(`${SITE}/changes/`, all);
  now.set(`${SITE}/changes/rss.xml`, all);
  for (const slug of new Set(events.map((e) => e.companySlug))) now.set(`${SITE}/changes/${slug}/`, hash(events.filter((e) => e.companySlug === slug).map((e) => e.id).join('|')));
  for (const week of new Set(events.map((e) => isoWeek(e.date)))) now.set(`${SITE}/changes/week/${week}/`, hash(events.filter((e) => isoWeek(e.date) === week).map((e) => e.id).join('|')));
}

/** @type {Record<string, string>} */
const before = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {};
let todo = [...now].filter(([u, h]) => all || before[u] !== h).map(([u]) => u);
console.log(`[postdeploy] ${now.size} address(es), ${todo.length} new or changed`);

// 2. Live already?
/** @param {string} u */
const live = async (u) => {
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'manual', headers: { 'User-Agent': 'fineguide-postdeploy' }, signal: AbortSignal.timeout(20000) });
    r.body?.cancel().catch(() => {});
    return r.status === 200;
  } catch {
    return false;
  }
};
const ok = [];
for (let i = 0; i < todo.length; i += 8) {
  const batch = todo.slice(i, i + 8);
  const res = await Promise.all(batch.map(live));
  batch.forEach((u, j) => (res[j] ? ok.push(u) : console.log(`[postdeploy] not live yet: ${u}`)));
}
todo = ok;
if (dry) {
  for (const u of todo) console.log(`[postdeploy] would ping ${u}`);
  process.exit(0);
}

// 3. IndexNow.
const key = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (todo.length && key) {
  for (let i = 0; i < todo.length; i += 1000) {
    const body = JSON.stringify({ host: 'fineguide.ai', key, keyLocation: `${SITE}/${key}.txt`, urlList: todo.slice(i, i + 1000) });
    for (const ep of ['https://api.indexnow.org/indexnow', 'https://yandex.com/indexnow']) {
      try {
        const r = await fetch(ep, { method: 'POST', body, headers: { 'Content-Type': 'application/json; charset=utf-8' }, signal: AbortSignal.timeout(30000) });
        console.log(`[postdeploy] IndexNow ${ep}: ${r.status} (${todo.slice(i, i + 1000).length} urls)`);
      } catch (e) {
        console.log(`[postdeploy] IndexNow ${ep}: ${/** @type {Error} */ (e).message}`);
      }
    }
  }
}

// 4. Search Console: the sitemap index and each sitemap in it.
const maps = [`${SITE}/sitemap-index.xml`, ...SITEMAP_SETS.map((s) => `${SITE}/sitemaps/${s}.xml`)];
if (existsSync(join(GSC, 'gsc.py'))) {
  const py = [
    'import sys',
    `sys.path.insert(0, ${JSON.stringify(GSC)})`,
    'from gsc import api, q, SITE',
    'for sm in sys.argv[1:]:',
    "    r = api('PUT', f'https://www.googleapis.com/webmasters/v3/sites/{q(SITE)}/sitemaps/{q(sm)}')",
    "    print('[postdeploy] Search Console', sm, r.get('_status', r))",
  ].join('\n');
  // The first Python whose crypto module works (gsc.py signs the service account's token with it).
  const python = [process.env.GSC_PYTHON, '/opt/homebrew/bin/python3.12', '/usr/bin/python3', 'python3'].filter(Boolean).find((x) => {
    try {
      execFileSync(/** @type {string} */ (x), ['-c', 'from cryptography.hazmat.primitives import hashes; hashes.Hash'], { stdio: 'ignore' });
      return true;
    } catch {
      return false;
    }
  }) ?? 'python3';
  try {
    process.stdout.write(execFileSync(python, ['-c', py, ...maps], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }));
  } catch (e) {
    console.log(`[postdeploy] Search Console: ${/** @type {Error} */ (e).message.split('\n')[0]}`);
  }
} else console.log(`[postdeploy] Search Console skipped: no ${join(GSC, 'gsc.py')}`);

for (const u of todo) before[u] = /** @type {string} */ (now.get(u));
mkdirSync(dirname(STATE), { recursive: true });
writeFileSync(STATE, `${JSON.stringify(before, null, 1)}\n`);
console.log(`[postdeploy] done: ${todo.length} pinged; state in ${STATE}`);
