// @ts-check
/**
 * Adds the English-only pages to the built llms.txt (public/llms.txt is the hand-written part): every programmatic
 * page that passed the quality gate (src/pseo/gate.mjs), set by set, each with its summary and its Markdown copy, the
 * "What's new" feed, and "What changed" (the weekly re-check of the pages they cite: src/changes/data.ts). Runs after the build and before llms-full.txt is written from llms.txt (astro.config.mjs
 * lists it first), so llms-full.txt carries the same list and, from the built pages, their text.
 */
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SETS, SET_IDS, SITE } from '../pseo/config.mjs';
import { runGate } from '../pseo/load.mjs';
import { LOCAL_SETS, SET_COPY, UI } from '../pseo/lang.mjs';

/** @param {URL} dir @param {{ info: (s: string) => void }} log */
export async function addPseoToLlms(dir, log) {
  const root = fileURLToPath(dir);
  const file = join(root, 'llms.txt');
  if (!existsSync(file)) return;
  const { accepted: every, refused } = await runGate({ refresh: 'none' });
  const accepted = every.filter((r) => (r.lang ?? 'en') === 'en');
  const changes = JSON.parse(await readFile(join(process.cwd(), 'src', 'data', 'changelog.json'), 'utf8'));
  const out = [
    '',
    '## What’s new',
    '',
    `The changes Fineguide customers can see in the app, one sentence each, newest first: ${SITE}/changelog/ (RSS ${SITE}/changelog/rss.xml, Markdown ${SITE}/changelog/index.md). The latest:`,
    '',
    ...changes.slice(0, 8).map((/** @type {{ date: string, text: string }} */ c) => `- ${c.date}: ${c.text}`),
  ];
  const checks = JSON.parse(await readFile(join(process.cwd(), 'src', 'data', 'changes', 'checks.json'), 'utf8'));
  /** @type {Array<{ date: string, company: string, summary: string, url: string }>} */
  const events = JSON.parse(await readFile(join(process.cwd(), 'src', 'data', 'changes', 'events.json'), 'utf8'));
  out.push(
    '',
    '## What changed',
    '',
    `Every week Fineguide re-reads the official vendor and regulator pages its comparison pages cite${checks.counts?.sources ? ` (${checks.counts.sources} pages on ${checks.counts.sites} sites)` : ''}, as the openly named reader FineguideFactCheck/1.0 that obeys robots.txt, and records what changed in one neutral sentence, never with prices. How it works: ${SITE}/changes/about/ (Markdown ${SITE}/changes/about/index.md).${checks.lastRun ? ` Last check: ${checks.lastRun}.` : ''}`,
  );
  if (events.length) {
    out.push(`The changes, newest first: ${SITE}/changes/ (RSS ${SITE}/changes/rss.xml, Markdown ${SITE}/changes/index.md). The latest:`, '');
    out.push(...events.slice(0, 8).map((e) => `- ${e.date} · ${e.company}: ${e.summary} (${e.url})`));
  }
  if (accepted.length) {
    out.push(
      '',
      '## Integrations, alternatives, comparisons, industries, templates and how-to guides',
      '',
      'Pages in English, one per integration, product alternative, head-to-head comparison, industry use, template and how-to guide (one job done in the Fineguide app, step by step). Every page is also plain Markdown at its address followed by `index.md` (and for a request with `Accept: text/markdown`). Every fact about another product links to its official page with the date it was read.',
    );
    for (const id of SET_IDS) {
      const rs = accepted.filter((r) => r.set === id);
      if (!rs.length) continue;
      out.push('', `### ${SETS[id].label}: ${SITE}${SETS[id].base}`, '');
      for (const r of rs) out.push(`- [${String(r.title).replace(/[[\]]/g, '')}](${SITE}${r.path}): ${r.description} Markdown: ${SITE}${r.path}index.md`);
    }
  }
  // The Romanian and Russian pages (src/pseo/lang.mjs), each language under its own heading, in its own words.
  for (const lang of /** @type {const} */ (['ro', 'ru'])) {
    const rs = every.filter((r) => r.lang === lang);
    if (!rs.length) continue;
    out.push('', `## ${UI[lang].llmsHeading}`, '', UI[lang].llmsIntro);
    for (const id of LOCAL_SETS) {
      const group = rs.filter((r) => r.set === id);
      if (!group.length) continue;
      out.push('', `### ${/** @type {any} */ (SET_COPY)[lang][id].label}: ${SITE}/${lang}${SETS[id].base}`, '');
      for (const r of group) out.push(`- [${String(r.title).replace(/[[\]]/g, '')}](${SITE}${r.path}): ${r.description} Markdown: ${SITE}${r.path}index.md`);
    }
  }
  const text = (await readFile(file, 'utf8')).trimEnd();
  await writeFile(file, `${text}\n${out.join('\n')}\n`);
  log.info(`llms.txt: ${accepted.length} programmatic page(s) in English and ${every.length - accepted.length} in Romanian and Russian listed${refused.length ? `, ${refused.length} record(s) skipped by the quality gate` : ''}`);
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
