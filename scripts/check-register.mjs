#!/usr/bin/env node
// @ts-check
/**
 * `npm run check:register` — the built Romanian and Russian pages (dist/ro, dist/ru, after `npm run build`) must use
 * the formal "you" (RO "dumneavoastră" + 2nd-person plural verbs, RU «вы» + plural verbs; owner 2026-12-12). Reads
 * each page's visible text (no scripts, styles or tags) and reports the informal forms src/pseo/register.mjs finds
 * outside quotes. Exits 1 when a page has one.
 *
 *   --dist <d>  another build folder (default dist)
 *   --all       also list the Romanian sentence-initial verbs that may be imperatives (`sure: false`), to read
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { informalHits } from '../src/pseo/register.mjs';

const args = process.argv.slice(2);
const at = args.indexOf('--dist');
const dist = at >= 0 ? args[at + 1] : 'dist';
const all = args.includes('--all');

/** @param {string} dir @returns {string[]} */
function pages(dir) {
  let out = /** @type {string[]} */ ([]);
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out = out.concat(pages(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', laquo: '«', raquo: '»', bdquo: '„', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…' };
/** A page's visible text, one block per line, plus the words people see in attributes (meta description, alt…). @param {string} html */
function text(html) {
  const attrs = [...html.matchAll(/<meta\s+(?:name|property)="(?:description|og:description|og:title|twitter:description|twitter:title)"\s+content="([^"]*)"|\s(?:alt|aria-label|placeholder|title)="([^"]*)"/gi)].map((m) => m[1] ?? m[2]);
  return [html, ...attrs].join('\n')
    .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/?(p|div|li|h[1-6]|tr|td|th|br|section|article|header|footer|nav|summary|details|dt|dd|blockquote|figcaption|button|a)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
      return ENTITIES[/** @type {keyof typeof ENTITIES} */ (e.toLowerCase())] ?? m;
    })
    .replace(/[ \t]+/g, ' ');
}

let bad = 0;
let maybe = 0;
let count = 0;
for (const lang of ['ro', 'ru']) {
  let files;
  try {
    files = pages(join(dist, lang));
  } catch {
    console.error(`[register] no ${join(dist, lang)}: run npm run build first`);
    process.exit(2);
  }
  for (const f of files) {
    count++;
    const hits = informalHits(text(readFileSync(f, 'utf8')), lang, 20);
    for (const h of hits) {
      if (h.sure) bad++;
      else maybe++;
      if (h.sure || all) console.log(`[register] ${f.slice(dist.length)} ${h.sure ? '' : '(maybe) '}"${h.word}" in "…${h.context}…"`);
    }
  }
}
console.log(`[register] ${count} Romanian and Russian page(s): ${bad} informal "you" outside quotes${maybe ? `, ${maybe} sentence-initial verb(s) to read (--all)` : ''}`);
if (bad) process.exitCode = 1;
