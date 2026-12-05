/**
 * The page-text round trip: every built English page, "translated" into English through a catalog of its own units,
 * must come back exactly as it was (whitespace aside). Run it after changing src/integrations/page-text.mjs.
 *
 *   node scripts/i18n/roundtrip.mjs [dist]
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parsePage, serializePage, translateTree, pageKeys } from '../../src/integrations/page-text.mjs';
import { englishPages } from '../../src/integrations/english-pages.mjs';

const dist = process.argv[2] ?? 'dist';
const norm = (/** @type {string} */ h) => h.replace(/\s+/g, ' ');
let bad = 0;
const pages = await englishPages(dist);
for (const p of pages) {
  const html = await readFile(join(dist, p, 'index.html'), 'utf8');
  const catalog = Object.fromEntries(pageKeys(html).map((k) => [k, k]));
  const tree = parsePage(html);
  const r = translateTree(tree, catalog);
  const a = norm(serializePage(parsePage(html)));
  const b = norm(serializePage(tree));
  if (a !== b || r.broken.length || r.missing.length) {
    bad++;
    let i = 0;
    while (a[i] === b[i]) i++;
    console.log(`${p}: broken ${r.broken.length}, missing ${r.missing.length}\n  before: ${a.slice(i - 80, i + 120)}\n  after:  ${b.slice(i - 80, i + 120)}`);
  }
}
console.log(`${pages.length} pages, ${bad} changed by the round trip`);
process.exit(bad ? 1 : 0);
