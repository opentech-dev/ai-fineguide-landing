#!/usr/bin/env node
// @ts-check
/**
 * `npm run check:pseo` — the quality gate over src/data/pseo (src/pseo/gate.mjs), with every skipped record and its
 * reasons. Exits 1 when a record is skipped, so whoever writes records sees it.
 *
 *   --build    the image build's run (package.json "build"): asks only sources never asked before, always exits 0 —
 *              a skipped record is left out of the site, it never stops a deploy
 *   --offline  no network: sources from the cache only
 *   --dir <d>  check another folder of sets (the content helpers' folder, before importing)
 *   --quiet    no warnings
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { runGate } from './load.mjs';
import { SET_IDS } from './config.mjs';

const args = process.argv.slice(2);
const build = args.includes('--build');
const offline = args.includes('--offline');
const quiet = args.includes('--quiet') || build;
const dirAt = args.indexOf('--dir');
const dir = dirAt >= 0 ? args[dirAt + 1] : undefined;

const r = await runGate({ refresh: offline ? 'none' : build ? 'build' : 'normal', dir, log: (s) => console.log(`[pseo] ${s}`) });

const bySet = Object.fromEntries(SET_IDS.map((s) => [s, { published: 0, skipped: 0 }]));
for (const a of r.accepted) bySet[a.set].published++;
for (const x of r.refused) if (bySet[x.set]) bySet[x.set].skipped++;

console.log(`[pseo] ${r.total} record(s): ${r.accepted.length} published, ${r.refused.length} skipped`);
for (const s of SET_IDS) if (bySet[s].published || bySet[s].skipped) console.log(`[pseo]   ${s}: ${bySet[s].published} published, ${bySet[s].skipped} skipped`);
for (const x of r.refused) {
  console.log(`[pseo] SKIPPED ${x.file}${x.id !== x.file ? ` (${x.id})` : ''}`);
  for (const why of x.reasons) console.log(`[pseo]     - ${why}`);
}
if (!quiet) {
  for (const w of r.warnings) {
    console.log(`[pseo] note ${w.file}`);
    for (const why of w.warnings) console.log(`[pseo]     · ${why}`);
  }
}

mkdirSync('.pseo', { recursive: true });
writeFileSync(
  '.pseo/report.json',
  `${JSON.stringify({ at: new Date().toISOString(), published: r.accepted.map((a) => ({ path: a.path, file: a.file, updated: a.updated })), skipped: r.refused, warnings: r.warnings }, null, 1)}\n`,
);
if (!build && r.refused.length) process.exitCode = 1;
