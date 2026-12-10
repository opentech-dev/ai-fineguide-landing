#!/usr/bin/env node
// @ts-check
/**
 * `npm run pseo:import` — copies the content helpers' records (~/.local/share/fg-launch/pseo/<set>/**.json, or
 * PSEO_SOURCE / --from <dir>) into src/data/pseo/<set>/, which is the source of truth from then on. Only records that
 * pass the quality gate (src/pseo/gate.mjs) together with everything already in the repo are copied; the others are
 * listed with their reasons and left where they are (a repo copy that passed before stays as it was).
 *
 * The screenshots a record names (`media/screens/<file>`) are copied first, from the marketing assistant's library
 * on rhlab (`docker exec fg-marketing-assistant cat /data/assistant/media/screens/<file>`), into
 * public/images/pseo/screens/. --no-screens skips that (a record whose screen is missing is then refused).
 *
 * --set <id> imports only that set's records (e.g. `npm run pseo:import -- --set guides`); the others in the folder are
 * left where they are, unchecked.
 *
 * After it: `npm run build`, commit src/data/pseo + public/images/pseo, push (Jenkins deploys), then
 * `node scripts/pseo/postdeploy.mjs` to ping search engines.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
import { DATA_DIR, SCREENS_DIR, SETS } from './config.mjs';
import { readRecords, runGate } from './load.mjs';

const args = process.argv.slice(2);
const fromAt = args.indexOf('--from');
const SOURCE = fromAt >= 0 ? args[fromAt + 1] : (process.env.PSEO_SOURCE ?? join(homedir(), '.local/share/fg-launch/pseo'));
const ROOT = process.cwd();
const REPO = join(ROOT, DATA_DIR);
const STAGE = join(ROOT, '.pseo', 'staging');

if (!existsSync(SOURCE)) {
  console.error(`[pseo:import] no records folder at ${SOURCE}`);
  process.exit(1);
}

// 1. The helpers' records and the repo's, the helpers' newer copy of a file in place of the repo's.
const src = readRecords(SOURCE);
const setAt = args.indexOf('--set');
const onlySet = setAt >= 0 ? args[setAt + 1] : undefined;
if (onlySet) {
  if (!SETS[onlySet]) {
    console.error(`[pseo:import] unknown set "${onlySet}" (one of ${Object.keys(SETS).join(', ')})`);
    process.exit(1);
  }
  const inSet = (/** @type {string} */ file) => relative(SOURCE, file.startsWith('/') ? file : join(ROOT, file)).split('/')[0] === onlySet;
  src.items = src.items.filter((i) => inSet(i.file));
  src.broken = src.broken.filter((b) => inSet(b.file));
  console.log(`[pseo:import] only the ${onlySet} set`);
}
const repo = readRecords(REPO);
for (const b of src.broken) console.log(`[pseo:import] NOT IMPORTED ${b.file}\n[pseo:import]     - ${b.reason}`);
console.log(`[pseo:import] ${src.items.length} record(s) in ${SOURCE}, ${repo.items.length} in the repo`);

// 2. Their screenshots.
if (!args.includes('--no-screens')) {
  const wanted = new Set();
  for (const { record } of src.items) {
    for (const s of [...(record.screens ?? []), ...(Array.isArray(record.steps) ? record.steps.map((/** @type {any} */ x) => x?.screen) : [])]) {
      const file = String(s ?? '').replace(/^\/?(?:media\/screens\/|images\/pseo\/screens\/)/, '');
      if (/^[a-z0-9][a-z0-9._-]*\.(png|jpg|jpeg|webp)$/i.test(file) && !existsSync(join(ROOT, SCREENS_DIR, file))) wanted.add(file);
    }
  }
  if (wanted.size) {
    mkdirSync(join(ROOT, SCREENS_DIR), { recursive: true });
    for (const file of wanted) {
      try {
        const data = execFileSync('ssh', ['-o', 'BatchMode=yes', '-o', 'ConnectTimeout=15', 'rhlab', `docker exec fg-marketing-assistant cat /data/assistant/media/screens/${file}`], { maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
        if (data.length < 1000) throw new Error('empty file');
        writeFileSync(join(ROOT, SCREENS_DIR, file), data);
        console.log(`[pseo:import] screen ${file} copied (${Math.round(data.length / 1024)} KB)`);
      } catch (e) {
        console.log(`[pseo:import] screen ${file} could not be copied: ${String(/** @type {Error} */ (e).message).split('\n')[0]}`);
      }
    }
  }
}

// 3. The gate over the merged set, in a staging folder.
rmSync(STAGE, { recursive: true, force: true });
/** @type {Map<string, string>} staged file → the helpers' file */
const fromSource = new Map();
const stage = (/** @type {string} */ rel, /** @type {any} */ record) => {
  const out = join(STAGE, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `${JSON.stringify(record, null, 2)}\n`);
  return relative(ROOT, out);
};
for (const { file, record } of repo.items) stage(relative(REPO, join(ROOT, file)), record);
for (const { file, record } of src.items) {
  const rel = relative(SOURCE, file.startsWith('/') ? file : join(ROOT, file));
  fromSource.set(stage(rel, record), rel);
}
const result = await runGate({ refresh: 'normal', dir: STAGE, log: (s) => console.log(`[pseo:import] ${s}`) });

// 4. Copy what passed; report what did not.
let copied = 0;
let same = 0;
for (const a of result.accepted) {
  const rel = fromSource.get(a.file);
  if (!rel) continue;
  const to = join(REPO, rel);
  const text = readFileSync(join(ROOT, a.file), 'utf8');
  if (existsSync(to) && readFileSync(to, 'utf8') === text) {
    same++;
    continue;
  }
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(join(ROOT, a.file), to);
  copied++;
}
for (const x of result.refused) {
  const rel = fromSource.get(x.file);
  console.log(`[pseo:import] NOT IMPORTED ${rel ?? x.file}${rel && existsSync(join(REPO, rel)) ? ' (the repo keeps its earlier copy)' : ''}`);
  for (const why of x.reasons) console.log(`[pseo:import]     - ${why}`);
}
rmSync(STAGE, { recursive: true, force: true });
console.log(`[pseo:import] ${copied} record(s) copied into ${DATA_DIR}, ${same} unchanged, ${result.refused.filter((x) => fromSource.has(x.file)).length + src.broken.length} not imported`);
console.log('[pseo:import] next: npm run check:pseo && npm run build, then commit src/data/pseo public/images/pseo and push');
