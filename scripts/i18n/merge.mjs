/**
 * A language's catalog from its finished batches: every <batch>.final.json under .i18n/work/<lang>/, keyed by the
 * English unit (src/integrations/page-text.mjs), each checked again for its tags.
 *
 *   node scripts/i18n/merge.mjs <lang>            → .i18n/work/<lang>/catalog.json, and what is not final yet
 *   node scripts/i18n/merge.mjs <lang> publish    → also src/i18n/catalog/<lang>.json (publishes the language)
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { tagProblem } from '../../src/integrations/page-text.mjs';

const [lang, publish] = process.argv.slice(2);
const units = JSON.parse(await readFile('.i18n/units.json', 'utf8'));
const dir = `.i18n/work/${lang}`;
/** @type {Record<string, string>} */
const catalog = {};
const notFinal = [];
let bad = 0;
for (const b of units.batches) {
  const file = `${dir}/${b.id}.final.json`;
  if (!existsSync(file)) {
    notFinal.push(b.id);
    continue;
  }
  /** @type {Record<string, string>} */
  const fin = JSON.parse(await readFile(file, 'utf8'));
  b.keys.forEach((/** @type {string} */ en, /** @type {number} */ i) => {
    const t = fin[String(i + 1)];
    if (typeof t !== 'string' || tagProblem(en, t)) {
      bad++;
      console.log(`${b.id} #${i + 1}: ${typeof t !== 'string' ? 'missing' : tagProblem(en, t)}`);
    } else catalog[en] = t;
  });
}
await writeFile(`${dir}/catalog.json`, JSON.stringify(catalog, null, 1));
console.log(`${lang}: ${Object.keys(catalog).length} units, ${bad} unusable, batches not final: ${notFinal.length ? notFinal.join(' ') : 'none'}`);
if (publish === 'publish') {
  if (notFinal.length || bad) throw new Error('not every batch is final and clean; not publishing');
  await mkdir('src/i18n/catalog', { recursive: true });
  const sorted = Object.fromEntries(Object.entries(catalog).sort(([a], [b]) => (a < b ? -1 : 1)));
  await writeFile(`src/i18n/catalog/${lang}.json`, JSON.stringify(sorted, null, 1) + '\n');
  console.log(`published src/i18n/catalog/${lang}.json`);
}
