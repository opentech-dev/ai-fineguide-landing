/**
 * One translation batch for one language, as a numbered list the translator works from.
 *
 *   node scripts/i18n/batch.mjs list                 → every batch id, its pages and size
 *   node scripts/i18n/batch.mjs <lang> <batchId>     → .i18n/work/<lang>/<batchId>.source.json
 *
 * The source file is `[{ "id": 1, "en": "…" }, …]`; a translation of it is `{ "1": "…", "2": "…" }` (draft, final).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { MADE_LANGUAGES } from '../../src/i18n/languages.mjs';

const units = JSON.parse(await readFile('.i18n/units.json', 'utf8'));
const [lang, id] = process.argv.slice(2);
if (lang === 'list') {
  for (const b of units.batches) console.log(`${b.id}\t${b.pages.join(' ')}\t${b.keys.length} units\t${b.keys.reduce((/** @type {number} */ s, /** @type {string} */ k) => s + k.length, 0)} chars`);
  process.exit(0);
}
if (!MADE_LANGUAGES.some((l) => l.path === lang)) throw new Error(`unknown language ${lang}`);
const batch = units.batches.find((/** @type {{ id: string }} */ b) => b.id === id);
if (!batch) throw new Error(`unknown batch ${id}`);
await mkdir(`.i18n/work/${lang}`, { recursive: true });
const file = `.i18n/work/${lang}/${id}.source.json`;
await writeFile(file, JSON.stringify(batch.keys.map((/** @type {string} */ en, /** @type {number} */ i) => ({ id: i + 1, en })), null, 1));
console.log(`${file}\tpages: ${batch.pages.join(' ')}\t${batch.keys.length} units`);
