#!/usr/bin/env node
// @ts-check
/**
 * node scripts/mcp-actions.mjs — writes src/data/mcp-actions.json, the public list of the MCP server's actions shown on
 * /mcp/ ("Every action, by name"), from the server's own catalog in ai-backoffice-api (origin/main:
 * apps/backoffice-api/src/modules/mcp-server/mcp-catalog.generated.ts; no secrets in it). Platform-admin actions
 * (offered to platform admins only) are left out: the list is what a customer's connection can reach. Run it when the
 * catalog changes, then update MCP_TOTAL_ACTIONS / MCP_AREA_COUNTS in src/data/mcp.ts to the numbers it prints.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const API = process.env.API_REPO ?? '../ai-backoffice-api';
const FILE = 'apps/backoffice-api/src/modules/mcp-server/mcp-catalog.generated.ts';
const src = execFileSync('git', ['-C', API, 'show', `origin/main:${FILE}`], { encoding: 'utf8', maxBuffer: 64 << 20 });
const start = src.indexOf('= [', src.indexOf('MCP_CATALOG')) + 2;
const json = src.slice(start, src.lastIndexOf(']') + 1);
/** @type {Array<{ name: string, kind: string, description: string, path: string }>} */
const catalog = JSON.parse(json);
const AREA = { crm: 'crm', agents: 'assistants', telephony: 'phonesystems', workflows: 'workflows', voiceqa: 'voiceqa', campaigns: 'campaigns', inbox: 'inbox', billing: 'billing', org: 'team', me: 'profile', support: 'profile' };
const out = catalog
  .filter((a) => !a.name.startsWith('admin_'))
  .map((a) => {
    const area = AREA[/** @type {keyof typeof AREA} */ (a.name.split('_')[0])];
    if (!area) throw new Error(`no area for ${a.name}`);
    return { name: a.name, kind: a.kind, area, description: String(a.description ?? '').replace(/\s+/g, ' ').trim() };
  });
writeFileSync('src/data/mcp-actions.json', `${JSON.stringify(out, null, 1)}\n`);
const counts = {};
for (const a of out) counts[a.area] = (counts[a.area] ?? 0) + 1;
console.log(`${out.length} actions`, counts);
