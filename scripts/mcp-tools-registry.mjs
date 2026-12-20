#!/usr/bin/env node
// @ts-check
/**
 * node scripts/mcp-tools-registry.mjs — writes src/data/mcp-tools/registry.json, what the /mcp/tools/ pages list: every
 * action a customer's connection can reach (platform-admin actions left out, as /mcp/ leaves them out), its group, what
 * it does, whether it reads or changes, and its inputs from its schema. Read from the API's origin/main
 * (ai-backoffice-api apps/backoffice-api/src/modules/mcp-server: mcp-catalog.generated.ts, mcp-usage.groups.ts, and
 * the server's own tools in mcp-tools.ts / mcp-voice-index-tool.ts). Run it when the catalog changes; the gate
 * (src/pseo/mcp-tools/set.mjs) then names any record whose action is gone.
 *
 * A few example values in the schema's descriptions are replaced by neutral ones for the public pages (a phone number,
 * a time zone, a carrier's name, an internal release flag); the meaning of each input is unchanged.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const API = process.env.API_REPO ?? '../ai-backoffice-api';
const DIR = 'apps/backoffice-api/src/modules/mcp-server';
const show = (/** @type {string} */ f) => execFileSync('git', ['-C', API, 'show', `origin/main:${DIR}/${f}`], { encoding: 'utf8', maxBuffer: 64 << 20 });
const sha = execFileSync('git', ['-C', API, 'rev-parse', '--short', 'origin/main'], { encoding: 'utf8' }).trim();

// ── the catalog ─────────────────────────────────────────────────────────────────────────────────────────────────
const src = show('mcp-catalog.generated.ts');
/** @type {Array<any>} */
const catalog = JSON.parse(src.slice(src.indexOf('= [', src.indexOf('MCP_CATALOG')) + 2, src.lastIndexOf(']') + 1));
const customer = catalog.filter((a) => !a.platformAdmin && !a.name.startsWith('admin_'));

// ── the groups ──────────────────────────────────────────────────────────────────────────────────────────────────
const gsrc = show('mcp-usage.groups.ts');
const builtIn = [...(/MCP_BUILT_IN_TOOLS = \[([^\]]*)\]/.exec(gsrc)?.[1] ?? '').matchAll(/'([a-z_]+)'/g)].map((m) => m[1]);
/** @type {Array<{ slug: string, actions: string[] }>} */
const groups = [];
for (const m of gsrc.matchAll(/slug: '([a-z0-9-]+)',\s*actions: \[([\s\S]*?)\]/g)) {
  const actions = m[2].includes('MCP_BUILT_IN_TOOLS') ? builtIn : [...m[2].matchAll(/'([a-z_]+)'/g)].map((x) => x[1]);
  groups.push({ slug: m[1], actions });
}
const groupOf = new Map(groups.flatMap((g) => g.actions.map((a) => [a, g.slug])));

// ── neutral examples ────────────────────────────────────────────────────────────────────────────────────────────
const NEUTRAL = /** @type {Array<[RegExp, string]>} */ ([
  [/\+37369123456/g, '+14155550123'],
  [/Europe\/Chisinau/g, 'Europe/Berlin'],
  [/\s*\(ИНН \/ fiscal code\)/g, ' (fiscal code)'],
  [/\s*\(ИНН\)/g, ''],
  [/\s*A cloud PBX from a carrier, such as [^.]*\.[^.]*\.[^.]*\.[^.]*?(?:password\.|SIP password\.)/g, ''],
  [/\s*Read only for an organization with the [a-z.-]+ release flag\./g, ''],
  // Assistants no longer draft email replies (removed 2026-12-03); the inbox's filters still name such drafts.
  [/true for threads with an assistant draft waiting\./g, 'true for threads with a draft waiting.'],
  [/, and whether an assistant drafts replies on it\./g, '.'],
  [/, with a draft,/g, ','],
  // Only Google and IMAP/SMTP mailboxes are connected today; the provider guess names others too.
  [/\(Google, Microsoft, or a server to name\)/g, '(such as Google, or a mail server to name)'],
]);
const neutral = (/** @type {string} */ s) => NEUTRAL.reduce((t, [re, to]) => t.replace(re, to), String(s ?? '')).replace(/\s+/g, ' ').trim();
// The agent's own approval sentences, which a connector's client does its own way (mcp-tools.ts describe()).
const describe = (/** @type {string} */ d) => neutral(String(d).replace(/\s*The person approves (it|them|this)[^.]*\./g, ''));

/** @param {any} schema */
function inputsOf(schema) {
  const required = new Set(schema?.required ?? []);
  return Object.entries(schema?.properties ?? {}).map(([name, p]) => {
    /** @type {any} */
    const v = p;
    const type = Array.isArray(v.type) ? v.type.join(' or ') : v.type ?? (v.anyOf ? 'any' : 'object');
    const values = (v.enum ?? v.items?.enum ?? []).filter((/** @type {unknown} */ x) => x !== 'FINECLAW').map(String);
    return {
      name,
      type: type === 'array' && v.items?.type ? `array of ${v.items.type}` : type,
      required: required.has(name),
      description: neutral(v.description ?? v.title ?? ''),
      ...(values.length ? { values } : {}),
      ...(v.default !== undefined ? { default: v.default } : {}),
      ...(v.minimum !== undefined ? { min: v.minimum } : {}),
      ...(v.maximum !== undefined ? { max: v.maximum } : {}),
    };
  });
}

/** @type {Record<string, any>} */
const actions = {};
for (const a of customer) {
  const group = groupOf.get(a.name);
  if (!group) throw new Error(`${a.name} is in no group of mcp-usage.groups.ts`);
  actions[a.name] = {
    name: a.name,
    group,
    kind: a.kind,
    module: a.module || null,
    method: a.method,
    description: describe(a.description),
    ...(a.confirm ? { confirm: neutral(a.confirm) } : {}),
    inputs: inputsOf(a.params),
  };
}

// The server's own tools (mcp-tools.ts SEARCH_TOOL_DEFINITION / RUN_TOOL_DEFINITION, mcp-voice-index-tool.ts).
const own = /** @type {Record<string, { description: string, kind: string, inputs: any }>} */ ({
  fineguide_search_actions: {
    kind: 'read',
    description:
      'Finds FineGuide actions by what they do, among every action you may use: CRM (contacts, companies, deals, pipelines, tasks, tags, comments, custom fields, duplicates), assistants and their knowledge, conversations, analytics, workflows, the inbox, Voice QA, campaigns, the team and billing. Answers each action\'s name, what it does and its arguments; run one with fineguide_run_action.',
    inputs: {
      properties: {
        query: { type: 'string', description: 'What you want to do, in a few words: "add a website to an assistant".' },
        limit: { type: 'number', minimum: 1, maximum: 25, default: 10, description: 'How many actions to answer.' },
      },
      required: ['query'],
    },
  },
  fineguide_run_action: {
    kind: 'change',
    description:
      'Runs one FineGuide action by its name (from fineguide_search_actions) with its arguments. It runs as you, with your permissions and your plan, exactly as the app would; actions that change or delete something do so for real.',
    inputs: {
      properties: {
        name: { type: 'string', description: "The action's name, such as crm_create_task." },
        arguments: { type: 'object', description: "The action's arguments, as its schema lists them." },
      },
      required: ['name'],
    },
  },
  voice_benchmark: {
    kind: 'read',
    description:
      "FineGuide's Voice AI index: speech-to-text and text-to-speech providers measured every day on the same open test set (Google FLEURS). For one language, answers the newest day's numbers by model (word or character error rate, time to first result and to the whole answer, failures and timeouts) and each model's last 30 days.",
    inputs: {
      properties: {
        language: { type: 'string', description: 'The language, by name or ISO code: "Romanian", "ro", "ja".' },
        kind: { type: 'string', enum: ['stt', 'tts'], description: 'stt: speech-to-text (default). tts: text-to-speech.' },
      },
      required: ['language'],
    },
  },
});
// Checked against the API's files, so a renamed or reworded tool is seen.
for (const n of ['fineguide_search_actions', 'fineguide_run_action']) if (!show('mcp-core-tools.ts').includes(`'${n}'`)) throw new Error(`${n} is gone from mcp-core-tools.ts`);
if (!show('mcp-voice-index-tool.ts').includes("'voice_benchmark'")) throw new Error('voice_benchmark is gone from mcp-voice-index-tool.ts');
for (const [name, t] of Object.entries(own)) {
  actions[name] = { name, group: groupOf.get(name) ?? 'built-in-tools', kind: t.kind, module: null, method: null, description: t.description, builtIn: true, inputs: inputsOf(t.inputs) };
}

const core = [...show('mcp-core-tools.ts').matchAll(/^\s+'([a-z_]+)',$/gm)].map((m) => m[1]);
const out = { source: `ai-backoffice-api@${sha}`, total: customer.length, core, groups, actions };
mkdirSync('src/data/mcp-tools', { recursive: true });
writeFileSync('src/data/mcp-tools/registry.json', `${JSON.stringify(out, null, 1)}\n`);
const kinds = {};
for (const a of customer) kinds[a.kind] = (kinds[a.kind] ?? 0) + 1;
console.log(`${customer.length} customer actions in ${groups.length} groups (+${Object.keys(own).length} server tools), core ${core.length}`, kinds);
