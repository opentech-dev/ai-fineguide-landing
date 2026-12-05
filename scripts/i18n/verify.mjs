/**
 * The second opinion on a translated batch, from another vendor's model (Gemini 2.5 Pro through the Gemini CLI),
 * than the one that translated it.
 *
 *   node scripts/i18n/verify.mjs <lang> <batchId>          → .i18n/work/<lang>/<batchId>.review.json
 *   node scripts/i18n/verify.mjs <lang> <batchId> rebut    → .i18n/work/<lang>/<batchId>.rebuttal.json
 *
 * review: reads <batch>.source.json and <batch>.draft.json, answers `[{ id, severity, problem, suggestion }]` for
 * the units it would change (major: wrong meaning, missing or added content, wrong register, broken tag, a reader
 * would stumble; minor: a clearly better word or a more natural phrase), nothing for the rest.
 * rebut: reads <batch>.response.json (`[{ id, decision: "accept" | "reject", reason }]`), and for each rejected point
 * answers `[{ id, verdict: "concede" | "maintain", argument }]`.
 *
 * Exit 3 when the model cannot be reached (quota, sign-in): the caller verifies another way and says so.
 */
import { spawnSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { MADE_LANGUAGES } from '../../src/i18n/languages.mjs';

const [lang, id, mode = 'review'] = process.argv.slice(2);
const language = MADE_LANGUAGES.find((l) => l.path === lang);
if (!language) throw new Error(`unknown language ${lang}`);
const dir = `.i18n/work/${lang}`;
/** @type {{ id: number, en: string }[]} */
const source = JSON.parse(await readFile(`${dir}/${id}.source.json`, 'utf8'));
/** @type {Record<string, string>} */
const draft = JSON.parse(await readFile(`${dir}/${id}.draft.json`, 'utf8'));
let glossary = '';
try {
  glossary = await readFile(`.i18n/glossary/${lang}.json`, 'utf8');
} catch {
  /* none yet */
}
const pairs = source.map((u) => ({ id: u.id, en: u.en, translation: draft[String(u.id)] }));

const CONTEXT = `You are a senior native-speaker reviewer of ${language.name} (${language.tag}) marketing and product copy for a
B2B software website (fineguide.ai: an AI-first CRM and business-automation platform: AI assistants on websites and
messaging apps, a CRM, a shared email inbox, AI phone calls, outbound call campaigns, call-quality scoring).
The translations below were made for MEANING, not word for word: a natural, idiomatic ${language.name} sentence that a
business reader in that market would expect to read is the goal. Do not ask for a more literal translation.
Markup rules: <gN>…</gN> and <xN/> are placeholders for links, bold text and icons. Each must appear exactly once, and
they may move to where the grammar puts them. &amp; &lt; &gt; are characters. Product and company names (Fineguide,
WhatsApp, HubSpot…), code identifiers (crm_get_task), addresses and figures stay as they are.
${glossary ? `The agreed glossary for this language (follow it; flag a deviation as major):\n${glossary}\n` : ''}`;

const prompt =
  mode === 'rebut'
    ? await (async () => {
        /** @type {{ id: number, decision: string, reason: string }[]} */
        const response = JSON.parse(await readFile(`${dir}/${id}.response.json`, 'utf8'));
        /** @type {{ id: number, problem: string, suggestion: string }[]} */
        const review = JSON.parse(await readFile(`${dir}/${id}.review.json`, 'utf8'));
        const disputes = response
          .filter((r) => r.decision === 'reject')
          .map((r) => ({ ...pairs.find((p) => p.id === r.id), yourObjection: review.find((x) => x.id === r.id), translatorReply: r.reason }));
        return `${CONTEXT}
Earlier you reviewed these translations. The translator rejected some of your points and explains why. For each, decide
honestly: "concede" when the translator is right or the difference is a matter of taste, "maintain" only when a
${language.name} reader would really be misled, confused or put off by the translator's version — then say why in one
or two sentences and give your best final wording.
Answer with JSON only, no prose: [{"id": <number>, "verdict": "concede" | "maintain", "argument": "...", "suggestion": "..."}]

${JSON.stringify(disputes, null, 1)}`;
      })()
    : `${CONTEXT}
Review every translation against its English. Report ONLY units you would change:
- "major": the meaning is wrong, something is missing or added, a term is wrong for this industry, the tone or register
  is wrong for a business website (e.g. the wrong form of "you" for this market), a placeholder is lost or misused,
  or a native reader would stumble.
- "minor": a clearly more natural or more precise wording.
Give the full corrected translation in "suggestion" (with the placeholders).
Answer with JSON only, no prose: [{"id": <number>, "severity": "major" | "minor", "problem": "...", "suggestion": "..."}]
Answer [] when nothing needs changing.

${JSON.stringify(pairs, null, 1)}`;

/** @returns {string | null} */
function ask() {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const r = spawnSync('gemini', ['--skip-trust', '-m', 'gemini-2.5-pro', '-p', 'Follow the instructions in the input exactly.'], {
      input: prompt,
      encoding: 'utf8',
      cwd: '/tmp',
      timeout: 600_000,
      maxBuffer: 50 * 1024 * 1024,
    });
    const out = (r.stdout ?? '') + (r.stderr ?? '');
    if (/quota|RESOURCE_EXHAUSTED|429|exhausted your/i.test(out) && !r.stdout?.includes('[')) {
      console.error(`gemini: quota (${attempt})`);
      if (attempt === 3) return null;
      spawnSync('sleep', ['60']);
      continue;
    }
    const m = (r.stdout ?? '').match(/\[[\s\S]*\]/);
    if (m) {
      try {
        JSON.parse(m[0]);
        return m[0];
      } catch {
        /* try again */
      }
    }
    console.error(`gemini: no JSON (${attempt}): ${(r.stdout ?? '').slice(0, 300)} ${(r.stderr ?? '').slice(-300)}`);
  }
  return null;
}

const answer = ask();
if (!answer) {
  console.error('gemini could not be reached; verify this batch another way and say so in the dispute log');
  process.exit(3);
}
const out = `${dir}/${id}.${mode === 'rebut' ? 'rebuttal' : 'review'}.json`;
await writeFile(out, JSON.stringify(JSON.parse(answer), null, 1));
const items = JSON.parse(answer);
console.log(`${out}: ${items.length} item(s)` + (mode === 'rebut' ? `, ${items.filter((/** @type {any} */ x) => x.verdict === 'maintain').length} maintained` : `, ${items.filter((/** @type {any} */ x) => x.severity === 'major').length} major`));
