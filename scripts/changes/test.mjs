#!/usr/bin/env node
// @ts-check
/**
 * `node scripts/changes/test.mjs [--llm]` — the weekly source check end to end against a local fake site, never the
 * real data: a temporary data folder and state, three runs a week apart.
 *
 *   run 1: baselines only, no events; a 403, a bot-check page and a robots.txt-excluded page are "not readable";
 *   run 2: the pricing page gained a section and changed a price → one event, a sentence with no figures, both citing
 *          pages on the review list; a page whose testimonial and date change on every request is NOT a change; a page
 *          that now answers 404 goes on the review list as "gone", never in the feed;
 *   run 3: nothing changed → no new event, the "checked" dates move on.
 *
 * With --llm the second run asks the model for its sentence (FineGuide's OpenAI key in the environment).
 */
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import assert from 'node:assert/strict';
import { parseRobots, allowed } from './lib/robots.mjs';
import { acceptable, plainSentence } from './lib/summary.mjs';
import { extractHtml } from './lib/extract.mjs';

const llm = process.argv.includes('--llm');

// ── units ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const rb = parseRobots('User-agent: *\nDisallow: /private\nAllow: /private/ok$\n\nUser-agent: FineguideFactCheck\nDisallow: /no-bots\nCrawl-delay: 3\n', 'fineguidefactcheck');
assert.equal(allowed(rb, '/no-bots/x'), false);
assert.equal(allowed(rb, '/private/x'), true, 'our own group replaces the * group');
assert.equal(rb.delay, 3);
const star = parseRobots('User-agent: *\nDisallow: /private\nAllow: /private/ok$\n', 'fineguidefactcheck');
assert.equal(allowed(star, '/private/x'), false);
assert.equal(allowed(star, '/private/ok'), true);
assert.equal(allowed(star, '/public'), true);
assert.equal(acceptable('Acme’s pricing page now lists a Copilot add-on.', true), true);
assert.equal(acceptable('Acme raised its Pro plan to $39 per seat.', true), false);
assert.equal(acceptable('Acme now charges 20% more.', false), false);
assert.equal(acceptable('Acme finally added a great new feature!', false), false);
assert.equal(plainSentence({ company: 'Acme', title: 'Acme pricing', url: 'https://acme.test/pricing', sections: ['Pro'], pricing: true }), 'Acme updated its pricing page.');
const cookie = extractHtml('<html><body><div class="cookie-banner">We use cookies</div><nav>Menu</nav><main><h1>Docs</h1><p>Hello world, this is the page text and it is long enough to count as the main content of the page for sure.</p><p>More text here so that main has at least two hundred characters of readable text in it, which the extractor wants.</p></main><footer>Footer</footer></body></html>');
assert.ok(!JSON.stringify(cookie.sections).includes('cookies') && !JSON.stringify(cookie.sections).includes('Menu') && !JSON.stringify(cookie.sections).includes('Footer'));

// ── the fake site ───────────────────────────────────────────────────────────────────────────────────────────────────
let version = 1;
let hits = 0;
const page = (/** @type {string} */ title, /** @type {string} */ body) =>
  `<!doctype html><html><head><title>${title}</title></head><body><header><nav><a href="/">Acme</a> Pricing Docs</nav></header><div id="onetrust-banner-sdk">We value your privacy. Accept all cookies</div><main>${body}</main><footer>© ${2020 + (hits % 7)} Acme Inc.</footer></body></html>`;
const filler = 'Acme connects your inbox, your phone line and your website chat so that every customer conversation lands in one place where the team can answer it. ';
const server = createServer((req, res) => {
  hits++;
  const send = (/** @type {number} */ code, /** @type {string} */ html, type = 'text/html; charset=utf-8') => {
    res.writeHead(code, { 'Content-Type': type });
    res.end(html);
  };
  const ua = req.headers['user-agent'] ?? '';
  if (!/^FineguideFactCheck\/1\.0 \(\+https:\/\/fineguide\.ai\/changes\/about\/\)$/.test(ua)) return send(400, 'wrong user agent');
  switch (req.url) {
    case '/robots.txt':
      return send(200, 'User-agent: *\nDisallow: /private\n', 'text/plain');
    case '/pricing':
      return send(
        200,
        page(
          'Acme pricing',
          `<h1>Plans and pricing</h1><p>${filler}</p><h2>Starter</h2><p>For small teams. ${version === 1 ? '$29' : '$39'} per seat per month. Shared inbox, live chat, email.</p><h2>Pro</h2><p>For growing teams. Everything in Starter plus automations and reporting.</p>${version >= 2 ? '<h2>Add-ons</h2><p>Copilot add-on: an AI assistant for agents, available on every plan.</p>' : ''}`,
        ),
      );
    case '/docs': {
      const quotes = ['“Acme saved us hours.” Dana, Ops lead', '“We answer twice as fast.” Lee, Support', '“Setup took a day.” Kim, CTO', '“Our customers noticed.” Ali, CX'];
      return send(
        200,
        page(
          'Acme docs: channels',
          `<h1>Channels</h1><p>Updated ${['December 3, 2026', 'December 9, 2026', '10 December 2026'][hits % 3]}</p><p>${filler}</p><h2>What customers say</h2><p>${quotes[hits % quotes.length]}</p><h2>Supported channels</h2><ul><li>WhatsApp</li><li>Telegram</li><li>Email</li></ul>`,
        ),
      );
    }
    case '/blocked':
      return send(403, 'Forbidden');
    case '/challenge':
      return send(200, '<html><head><title>Just a moment...</title></head><body>Checking your browser before accessing.</body></html>');
    case '/private/page':
      return send(200, page('Private', `<h1>Private</h1><p>${filler}</p>`));
    case '/old':
      return version >= 2 ? send(404, 'Not found') : send(200, page('Acme old page', `<h1>Old page</h1><p>${filler}</p>`));
    default:
      return send(404, 'Not found');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', () => r(undefined)));
const addr = server.address();
const port = typeof addr === 'object' && addr ? addr.port : 0;
const base = `http://127.0.0.1:${port}`;

const tmp = mkdtempSync(join(tmpdir(), 'fg-changes-test-'));
const sources = [
  { url: `${base}/pricing`, title: 'Acme: Plans and pricing', company: 'Acme', pages: [{ path: '/alternatives/acme/', file: 'src/data/pseo/alternatives/acme.json' }, { path: '/vs/acme-vs-other/', file: 'src/data/pseo/vs/acme-vs-other.json' }] },
  { url: `${base}/docs`, title: 'Acme docs: channels', company: 'Acme', pages: [{ path: '/alternatives/acme/', file: 'src/data/pseo/alternatives/acme.json' }] },
  { url: `${base}/blocked`, title: 'Acme blocked page', company: 'Acme', pages: [{ path: '/alternatives/acme/', file: 'src/data/pseo/alternatives/acme.json' }] },
  { url: `${base}/challenge`, title: 'Acme challenge page', company: 'Acme', pages: [{ path: '/alternatives/acme/', file: 'src/data/pseo/alternatives/acme.json' }] },
  { url: `${base}/private/page`, title: 'Acme private page', company: 'Acme', pages: [{ path: '/alternatives/acme/', file: 'src/data/pseo/alternatives/acme.json' }] },
  { url: `${base}/old`, title: 'Acme old page', company: 'Acme', pages: [{ path: '/vs/acme-vs-other/', file: 'src/data/pseo/vs/acme-vs-other.json' }] },
];
writeFileSync(join(tmp, 'sources.json'), JSON.stringify(sources));
const state = join(tmp, 'state.json.gz');
const data = join(tmp, 'data');

/** @param {string} date @param {boolean} [model] */
async function run(date, model = false) {
  // Not execFileSync: the fake site answers from this process, which must keep running meanwhile.
  const { stdout: out } = await promisify(execFile)(process.execPath, ['scripts/changes/check.mjs', '--state', state, '--data-dir', data, '--sources-file', join(tmp, 'sources.json'), '--allow-http', '--date', date, ...(model ? [] : ['--no-llm'])], { encoding: 'utf8' });
  process.stdout.write(out.replace(/^/gm, '    '));
  return {
    checks: JSON.parse(readFileSync(join(data, 'changes/checks.json'), 'utf8')),
    events: JSON.parse(readFileSync(join(data, 'changes/events.json'), 'utf8')),
    review: JSON.parse(readFileSync(join(data, 'pseo/_review.json'), 'utf8')),
  };
}

try {
  console.log('run 1 (2026-12-07): baselines');
  let r = await run('2026-12-07');
  assert.equal(r.events.length, 0, 'the first run records no change');
  assert.equal(r.review.items.length, 0);
  assert.equal(r.checks.sources[`${base}/pricing`].status, 'baseline');
  assert.equal(r.checks.sources[`${base}/pricing`].checked, '2026-12-07');
  assert.equal(r.checks.sources[`${base}/blocked`].status, 'blocked');
  assert.equal(r.checks.sources[`${base}/blocked`].checked, undefined);
  assert.equal(r.checks.sources[`${base}/challenge`].status, 'blocked');
  assert.equal(r.checks.sources[`${base}/private/page`].status, 'robots');

  console.log('run 2 (2026-12-14): the pricing page changed, /old is gone');
  version = 2;
  r = await run('2026-12-14', llm);
  assert.equal(r.events.length, 1, 'one change');
  const e = r.events[0];
  assert.equal(e.url, `${base}/pricing`);
  assert.equal(e.company, 'Acme');
  assert.equal(e.date, '2026-12-14');
  assert.equal(e.pricing, true);
  assert.ok(!/\d|\$/.test(e.summary.replace(/2026/g, '')), `no figures in "${e.summary}"`);
  console.log(`    summary: ${e.summary}`);
  assert.equal(r.checks.sources[`${base}/docs`].status, 'same', 'a rotating quote and a moving date are not a change');
  assert.equal(r.checks.sources[`${base}/docs`].checked, '2026-12-14');
  assert.equal(r.checks.sources[`${base}/pricing`].status, 'changed');
  const changed = r.review.items.filter((/** @type {any} */ x) => x.kind === 'changed');
  assert.deepEqual(changed.map((/** @type {any} */ x) => x.path).sort(), ['/alternatives/acme/', '/vs/acme-vs-other/']);
  assert.ok(changed.every((/** @type {any} */ x) => x.change === e.id && x.excerpts.length > 0));
  const gone = r.review.items.filter((/** @type {any} */ x) => x.kind === 'gone');
  assert.deepEqual(gone.map((/** @type {any} */ x) => x.source), [`${base}/old`]);
  assert.equal(r.checks.sources[`${base}/old`].checked, '2026-12-07', 'a gone page keeps its last checked date');

  console.log('run 3 (2026-12-21): nothing new');
  r = await run('2026-12-21');
  assert.equal(r.events.length, 1, 'no new event');
  assert.equal(r.checks.sources[`${base}/pricing`].status, 'same');
  assert.equal(r.checks.sources[`${base}/pricing`].checked, '2026-12-21');
  assert.equal(r.checks.lastRun, '2026-12-21');
  assert.equal(r.checks.baseline, '2026-12-07');
  console.log('ok: the change path works (baseline, change, review list, no false changes)');
} finally {
  server.close();
  rmSync(tmp, { recursive: true, force: true });
}
