/**
 * Lists every unit of English text the made languages need, from a built dist/, as translation batches.
 *
 *   node scripts/i18n/extract.mjs [dist]          → .i18n/units.json
 *
 * A batch is one page's units not already in an earlier batch; the first batch, "common", holds what three or more
 * pages share (the menu, the footer, the cookie banner). A page too long for one batch is split in reading order.
 * Run it after `npm run build`. Nothing in it calls a model.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { treeKeys } from '../../src/integrations/page-text.mjs';
import { prepareTree } from '../../src/integrations/translate-pages.mjs';
import { englishPages } from '../../src/integrations/english-pages.mjs';

const dist = process.argv[2] ?? 'dist';
const MAX_CHARS = 9000;

const pages = await englishPages(dist);
/** @type {Map<string, string[]>} */
const byPage = new Map();
/** @type {Map<string, number>} */
const count = new Map();
for (const p of pages) {
  const keys = treeKeys(/** @type {any} */ (prepareTree(await readFile(join(dist, p, 'index.html'), 'utf8'), p)));
  byPage.set(p, keys);
  for (const k of keys) count.set(k, (count.get(k) ?? 0) + 1);
}

/** @type {{ id: string, pages: string[], keys: string[] }[]} */
const batches = [];
const placed = new Set();
const common = [...count].filter(([, n]) => n >= 3).map(([k]) => k);
// Common units in the order the home page reads them, then the rest.
const order = new Map((byPage.get('/') ?? []).map((k, i) => [k, i]));
common.sort((a, b) => (order.get(a) ?? 1e9) - (order.get(b) ?? 1e9));
const pushBatches = (/** @type {string} */ id, /** @type {string[]} */ pg, /** @type {string[]} */ keys) => {
  /** @type {string[]} */
  let part = [];
  let size = 0, n = 1;
  const flush = () => {
    if (!part.length) return;
    batches.push({ id: `${id}${n > 1 || size > MAX_CHARS ? `--${n}` : ''}`, pages: pg, keys: part });
    n++;
    part = [];
    size = 0;
  };
  for (const k of keys) {
    if (size + k.length > MAX_CHARS && part.length) flush();
    part.push(k);
    size += k.length;
  }
  flush();
};
pushBatches('common', ['(shared)'], common);
common.forEach((k) => placed.add(k));
for (const p of pages) {
  const keys = (byPage.get(p) ?? []).filter((k) => !placed.has(k));
  keys.forEach((k) => placed.add(k));
  if (keys.length) pushBatches(p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '__'), [p], keys);
}

await mkdir('.i18n', { recursive: true });
await writeFile('.i18n/units.json', JSON.stringify({ pages, batches }, null, 1));
const chars = batches.reduce((s, b) => s + b.keys.reduce((t, k) => t + k.length, 0), 0);
console.log(`${pages.length} pages, ${placed.size} units, ${batches.length} batches, ${Math.round(chars / 1000)}k characters`);
