#!/usr/bin/env node
// @ts-check
/**
 * `npm run page-dates` — writes src/data/page-dates.json: when each page source was first published and when its
 * reader-visible text last changed, read from the git history of `main`. Pages put these dates in their JSON-LD
 * (datePublished / dateModified, src/lib/structured-data.ts) instead of a date typed by hand, which went stale the
 * moment someone edited the wording. The image build has no .git, so the register is a committed file: run this
 * after a commit that changes page text, and commit the register with it (`--check` says when it is out of date).
 *
 * Keys:
 *   src/pages/…/x.astro               the route file: `added` = first commit at that path, `changed` = last change
 *                                     outside comments, or of the copy it imports (data file in its language, legal text)
 *   src/data/…/x.ts#en|ro|ru          a data file with copy in three languages: `changed` = last change of that
 *                                     language's lines or of the shared lines (facts, dates), comments left out
 *   src/i18n/ro.ts#crmPage            one top-level section of a language's dictionary
 * Dates are UTC days (YYYY-MM-DD) of the commit on `main`.
 *
 *   node scripts/page-dates.mjs            rewrite the register from the history of origin/main (else HEAD)
 *   node scripts/page-dates.mjs --ref R    read the history of R instead
 *   node scripts/page-dates.mjs --check    exit 1 when the register differs from what the history says
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const args = process.argv.slice(2);
const check = args.includes('--check');
const refAt = args.indexOf('--ref');
// origin/main by default: the shared checkout's HEAD often lags behind what was pushed (`git fetch` first).
const hasRef = (/** @type {string} */ r) => {
  try {
    execFileSync('git', ['rev-parse', '--verify', '--quiet', r], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
};
const REF = refAt >= 0 ? args[refAt + 1] : hasRef('origin/main') ? 'origin/main' : 'HEAD';
const OUT = 'src/data/page-dates.json';

/** Sources whose dates pages use. */
const ROUTES = ['src/pages'];
const DATA = ['src/data/solutions', 'src/data/best', 'src/data/compare-pages', 'src/data/local-guides', 'src/components/legal'];
const I18N = ['src/i18n/en.ts', 'src/i18n/ro.ts', 'src/i18n/ru.ts'];
const LANGS = ['en', 'ro', 'ru'];

const git = (/** @type {string[]} */ a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const day = (/** @type {number} */ t) => new Date(t * 1000).toISOString().slice(0, 10);
const hash = (/** @type {string} */ s) => createHash('sha1').update(s).digest('hex');

/** The text without comments and blank lines, so a code comment or a reflow does not count as a change. */
function strip(/** @type {string} */ s) {
  return s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .split('\n')
    .filter((l) => !/^\s*\/\//.test(l) && l.trim() !== '')
    .map((l) => l.replace(/\s+\/\/ .*$/, '').trimEnd())
    .join('\n');
}

/** A three-language data file's lines by language: `en: {` … `}` blocks and `ro: '…'` lines; the rest is shared. */
function byLanguage(/** @type {string} */ s) {
  /** @type {Record<string, string[]>} */
  const out = { shared: [], en: [], ro: [], ru: [] };
  /** @type {{ lang: string; indent: string } | null} */
  let block = null;
  for (const line of strip(s).split('\n')) {
    if (block) {
      out[block.lang].push(line);
      if (new RegExp(`^${block.indent}[\\]}],?\\s*$`).test(line)) block = null;
      continue;
    }
    const open = /^(\s*)(en|ro|ru): [{[]\s*$/.exec(line);
    if (open) {
      block = { lang: open[2], indent: open[1] };
      out[open[2]].push(line);
      continue;
    }
    const one = /^\s*(en|ro|ru):/.exec(line);
    out[one ? one[1] : 'shared'].push(line);
  }
  return Object.fromEntries(LANGS.map((l) => [l, hash(out.shared.join('\n') + '\n--\n' + out[l].join('\n'))]));
}

/** A dictionary's top-level sections (`  crmPage: {` … `  },`). */
function sections(/** @type {string} */ s) {
  /** @type {Record<string, string>} */
  const out = {};
  let name = '';
  /** @type {string[]} */
  let buf = [];
  for (const line of strip(s).split('\n')) {
    const m = /^ {2}([A-Za-z0-9_]+): [{[]\s*$/.exec(line);
    if (!name && m) {
      name = m[1];
      buf = [line];
      continue;
    }
    if (name) {
      buf.push(line);
      if (/^ {2}[\]}],?\s*$/.test(line)) {
        out[name] = hash(buf.join('\n'));
        name = '';
      }
    }
  }
  return out;
}

/** Every version of a file on REF, oldest first: [day, content]. No --follow: git's copy detection would date a new
 * Romanian page by the English file it was copied from. A moved file starts again at its new path. */
function versions(/** @type {string} */ file) {
  const log = git(['log', '--format=%H %ct', REF, '--', file]).trim().split('\n').filter(Boolean).reverse();
  /** @type {Array<[string, string]>} */
  const out = [];
  for (const row of log) {
    const [sha, t] = row.split(' ');
    let content = '';
    try {
      content = execFileSync('git', ['show', `${sha}:${file}`], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    } catch {
      content = ''; // the commit deleted it
    }
    out.push([day(Number(t)), content]);
  }
  return out;
}

/** For each key the content function gives: first day it existed and the last day its hash changed. */
function track(/** @type {string} */ file, /** @type {(s: string) => Record<string, string>} */ keys, /** @type {Record<string, {added: string; changed: string}>} */ reg) {
  /** @type {Record<string, string>} */
  const last = {};
  for (const [d, content] of versions(file)) {
    if (!content) continue;
    for (const [k, h] of Object.entries(keys(content))) {
      const key = k ? `${file}#${k}` : file;
      if (!reg[key]) reg[key] = { added: d, changed: d };
      else if (last[key] !== h) reg[key].changed = d;
      last[key] = h;
    }
  }
}

const files = git(['ls-tree', '-r', '--name-only', REF, '--', ...ROUTES, ...DATA, ...I18N]).trim().split('\n');
/** @type {Record<string, {added: string; changed: string}>} */
const reg = {};
for (const f of files) {
  if (I18N.includes(f)) track(f, sections, reg);
  else if (f.startsWith('src/pages/') && f.endsWith('.astro')) track(f, (s) => ({ '': hash(strip(s)) }), reg);
  else if (DATA.some((d) => f.startsWith(`${d}/`)) && /\.(ts|astro)$/.test(f) && !/\/(index|types)\.ts$/.test(f)) {
    track(f, f.endsWith('.astro') ? (s) => ({ '': hash(strip(s)) }) : byLanguage, reg);
  }
}
// A route file's `changed` also takes the newest change of the copy it imports (a data file in this route's language,
// a legal text): `src/pages/ro/data-deletion.astro` changes when src/components/legal/DataDeletion.astro does.
for (const f of files) {
  if (!f.startsWith('src/pages/') || !f.endsWith('.astro') || !reg[f]) continue;
  const lang = /^src\/pages\/(ro|ru)\//.exec(f)?.[1] ?? 'en';
  const src = git(['show', `${REF}:${f}`]);
  for (const m of src.matchAll(/^import [^;]*?from '(\.[^']+)'/gm)) {
    const target = join(dirname(f), m[1]).replace(/\\/g, '/');
    for (const key of [`${target}.ts#${lang}`, `${target}#${lang}`, target, `${target}.ts`]) {
      if (reg[key] && DATA.some((d) => target.startsWith(`${d}/`))) {
        if (reg[key].changed > reg[f].changed) reg[f].changed = reg[key].changed;
        break;
      }
    }
  }
}

const sorted = Object.fromEntries(Object.keys(reg).sort().map((k) => [k, reg[k]]));
const text = `${JSON.stringify(sorted, null, 1)}\n`;

if (check) {
  let now = '';
  try {
    now = readFileSync(OUT, 'utf8');
  } catch {
    /* missing */
  }
  if (now !== text) {
    console.log(`[page-dates] ${OUT} is out of date: run \`npm run page-dates\` and commit it`);
    process.exitCode = 1;
  } else console.log(`[page-dates] ${OUT} is up to date (${Object.keys(sorted).length} sources)`);
} else {
  writeFileSync(OUT, text);
  console.log(`[page-dates] wrote ${OUT}: ${Object.keys(sorted).length} sources`);
}
