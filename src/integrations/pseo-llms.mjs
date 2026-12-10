// @ts-check
/**
 * Adds the English-only pages to the built llms.txt (public/llms.txt is the hand-written part): every programmatic
 * page that passed the quality gate (src/pseo/gate.mjs), set by set, each with its summary and its Markdown copy, and
 * the "What's new" feed. Runs after the build and before llms-full.txt is written from llms.txt (astro.config.mjs
 * lists it first), so llms-full.txt carries the same list and, from the built pages, their text.
 */
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SETS, SET_IDS, SITE } from '../pseo/config.mjs';
import { runGate } from '../pseo/load.mjs';

/** @param {URL} dir @param {{ info: (s: string) => void }} log */
export async function addPseoToLlms(dir, log) {
  const root = fileURLToPath(dir);
  const file = join(root, 'llms.txt');
  if (!existsSync(file)) return;
  const { accepted, refused } = await runGate({ refresh: 'none' });
  const changes = JSON.parse(await readFile(join(process.cwd(), 'src', 'data', 'changelog.json'), 'utf8'));
  const out = [
    '',
    '## What’s new',
    '',
    `The changes Fineguide customers can see in the app, one sentence each, newest first: ${SITE}/changelog/ (RSS ${SITE}/changelog/rss.xml, Markdown ${SITE}/changelog/index.md). The latest:`,
    '',
    ...changes.slice(0, 8).map((/** @type {{ date: string, text: string }} */ c) => `- ${c.date}: ${c.text}`),
  ];
  if (accepted.length) {
    out.push(
      '',
      '## Integrations, alternatives, comparisons, industries and templates',
      '',
      'Pages in English, one per integration, product alternative, head-to-head comparison, industry use and template. Every page is also plain Markdown at its address followed by `index.md` (and for a request with `Accept: text/markdown`). Every fact about another product links to its official page with the date it was read.',
    );
    for (const id of SET_IDS) {
      const rs = accepted.filter((r) => r.set === id);
      if (!rs.length) continue;
      out.push('', `### ${SETS[id].label}: ${SITE}${SETS[id].base}`, '');
      for (const r of rs) out.push(`- [${String(r.title).replace(/[[\]]/g, '')}](${SITE}${r.path}): ${r.description} Markdown: ${SITE}${r.path}index.md`);
    }
  }
  const text = (await readFile(file, 'utf8')).trimEnd();
  await writeFile(file, `${text}\n${out.join('\n')}\n`);
  log.info(`llms.txt: ${accepted.length} programmatic page(s) listed${refused.length ? `, ${refused.length} record(s) skipped by the quality gate` : ''}`);
}

/** @returns {import('astro').AstroIntegration} */
export default function pseoLlms() {
  return {
    name: 'pseo-llms',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        await addPseoToLlms(dir, logger);
      },
    },
  };
}
