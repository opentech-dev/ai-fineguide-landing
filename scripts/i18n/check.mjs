/**
 * Checks a translation of a batch before anybody reads it for meaning: every unit present, its tags as in the
 * English, nothing empty, the language's own script used, nothing left in English that should not be.
 *
 *   node scripts/i18n/check.mjs <lang> <batchId> [draft|final]
 *
 * Prints one line per problem and exits 1 when there is any. Words that stay as they are in every language (product
 * and company names, codes) may come back unchanged; a whole sentence back in English is a problem.
 */
import { readFile } from 'node:fs/promises';
import { tagProblem } from '../../src/integrations/page-text.mjs';

const [lang, id, stage = 'draft'] = process.argv.slice(2);
const dir = `.i18n/work/${lang}`;
/** @type {{ id: number, en: string }[]} */
const source = JSON.parse(await readFile(`${dir}/${id}.source.json`, 'utf8'));
/** @type {Record<string, string>} */
const tr = JSON.parse(await readFile(`${dir}/${id}.${stage}.json`, 'utf8'));

/** Scripts a language's text must contain when the unit has a real sentence in it. */
const SCRIPT = {
  uk: /\p{Script=Cyrillic}/u,
  'zh-cn': /\p{Script=Han}/u,
  'zh-tw': /\p{Script=Han}/u,
  ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,
  ko: /\p{Script=Hangul}/u,
  th: /\p{Script=Thai}/u,
};
const strip = (/** @type {string} */ s) => s.replace(/<\/?g\d+>|<x\d+\/>/g, ' ').replace(/&(amp|lt|gt);/g, ' ');
// Words of prose: addresses (www.salesforce.com/agentforce/, https://…) and code names (crm_get_task) are not prose,
// so a unit that is a product name and its address is not "a sentence left in English".
const words = (/** @type {string} */ s) =>
  (strip(s).replace(/https?:\/\/\S+|\b[\w-]+(\.[\w-]+)+(\/\S*)?|\b\w+_\w+\b/g, ' ').match(/\p{L}+/gu) ?? []).length;

/** Only names: each word of prose capitalised, no full stop, question or exclamation, five words at most. */
const isNameLike = (/** @type {string} */ s) => {
  const text = strip(s).trim();
  const ws = text.match(/\p{L}[\p{L}\p{N}_-]*/gu) ?? [];
  return ws.length > 0 && ws.length <= 5 && !/[.!?](\s|$)/.test(text) && ws.every((w) => /^\p{Lu}/u.test(w) || /_/.test(w));
};

const problems = [];
for (const u of source) {
  const t = tr[String(u.id)];
  if (typeof t !== 'string') {
    problems.push(`${u.id}: missing`);
    continue;
  }
  const tagIssue = tagProblem(u.en, t);
  if (tagIssue) problems.push(`${u.id}: ${tagIssue}`);
  const re = /** @type {Record<string, RegExp>} */ (SCRIPT)[lang];
  // A unit kept exactly as the English that is only a name or a code line (every word capitalised, no sentence
  // punctuation, at most five words: "Fineguide Voice QA", "Authorization: Bearer fgk_…") is meant to stay as it is.
  const keptName = strip(t).trim() === strip(u.en).trim() && isNameLike(u.en);
  if (re && words(u.en) >= 3 && !keptName && !re.test(strip(t))) problems.push(`${u.id}: no ${lang} script in a translation of a sentence`);
  if (words(u.en) >= 5 && strip(t).trim() === strip(u.en).trim()) problems.push(`${u.id}: the English sentence came back unchanged`);
  if (/https?:\/\//.test(t) !== /https?:\/\//.test(u.en)) problems.push(`${u.id}: an address added or lost`);
  const nums = (/** @type {string} */ s) => (strip(s).match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(/[.,]/g, '')).sort().join(',');
  if (nums(u.en) !== nums(t) && !/^(ja|zh-cn|zh-tw|ko|th)$/.test(lang)) problems.push(`${u.id}: numbers differ (en: ${nums(u.en)}; translation: ${nums(t)}) — fine only if a number is written as a word or a unit changed form`);
}
for (const k of Object.keys(tr)) if (!source.some((u) => String(u.id) === k)) problems.push(`${k}: not in the batch`);
for (const p of problems) console.log(p);
console.log(problems.length ? `${problems.length} problem(s) in ${lang}/${id}.${stage}` : `ok: ${lang}/${id}.${stage} (${source.length} units)`);
process.exit(problems.some((p) => !p.includes('numbers differ')) ? 1 : 0);
