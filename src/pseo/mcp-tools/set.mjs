// @ts-check
/**
 * The MCP tools pages (fineguide.ai/mcp/tools/): one page per group of the MCP server's actions
 * (/mcp/tools/<group>/, ≥ 800 words of their own) and one per distinctive action (/mcp/tools/<group>/<action-name>/,
 * ≥ 500), written in src/data/pseo/mcp-tools/ and checked by the same quality gate as the other programmatic pages
 * (src/pseo/gate.mjs). What the pages list about each action (what it does, reads or changes, its inputs) comes from
 * src/data/mcp-tools/registry.json (scripts/mcp-tools-registry.mjs, from the API's own catalog), and the numbers from
 * the API's daily usage snapshot (src/pseo/mcp-tools/usage.ts). This file is the set's settings and its own checks.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** @type {{ total: number, core: string[], groups: Array<{ slug: string, actions: string[] }>, actions: Record<string, any> }} */
export const REGISTRY = JSON.parse(readFileSync(join(process.cwd(), 'src/data/mcp-tools/registry.json'), 'utf8'));

/** `crm_create_contact` ↔ `crm-create-contact` (an action page's last address part). */
export const actionSlug = (/** @type {string} */ name) => name.replace(/_/g, '-');
export const actionName = (/** @type {string} */ slug) => slug.replace(/-/g, '_');

export const MCP_TOOLS_SET = {
  id: 'mcp-tools',
  base: '/mcp/tools/',
  levels: 1,
  /** Also two parts: an action's page under its group's. */
  deep: true,
  minWords: 800,
  minWordsDeep: 500,
  label: 'MCP tools',
  singular: 'MCP tools',
  og: '/images/og/pseo-mcp-tools.png',
  hub: {
    title: 'Fineguide MCP tools: every action, with usage numbers',
    description:
      'Every action Fineguide’s MCP server gives ChatGPT, Claude, Cursor and other AI apps, by area: what each does, its inputs, and how often it is called.',
    h1: 'MCP tools:',
    h1Accent: ' what an AI app can do in Fineguide, action by action',
    intro:
      'Fineguide’s MCP server gives an AI app you connect the same actions the Fineguide app runs. Here they are by area, each page with what every action does, whether it only reads or changes something, the inputs it takes, the requests people type, and how often the action was called in the last 30 days.',
    groupBy: 'Area',
  },
};

/**
 * The set's own checks, on top of the gate's: a group page names a group the server has and 4–6 example requests; an
 * action page names an action of its group and 2–4 examples; nothing names a platform-admin action.
 * @param {any} r
 * @returns {string[]}
 */
export function checkMcpRecord(r) {
  const errors = [];
  const slug = String(r.slug ?? '');
  const [group, leaf] = slug.split('/');
  const g = REGISTRY.groups.find((x) => x.slug === group);
  if (!g) errors.push(`"${group}" is not a group of the MCP server (src/data/mcp-tools/registry.json)`);
  const examples = Array.isArray(r.examples) ? r.examples : [];
  if (!examples.every((e) => typeof e?.ask === 'string' && e.ask.trim() && typeof e?.does === 'string' && e.does.trim())) errors.push('every example needs ask and does');
  if (leaf) {
    const name = actionName(leaf);
    if (r.action !== name) errors.push(`an action page's "action" is the action its address names (${name})`);
    else if (!REGISTRY.actions[name]) errors.push(`${name} is not an action the server offers customers`);
    else if (g && !g.actions.includes(name)) errors.push(`${name} is not in the group ${group}`);
    if (examples.length < 2 || examples.length > 4) errors.push(`examples: 2–4 on an action page (has ${examples.length})`);
  } else if (examples.length < 4 || examples.length > 6) errors.push(`examples: 4–6 on a group page (has ${examples.length})`);
  if (/\badmin_[a-z_]+/.test(JSON.stringify(r))) errors.push('names a platform-admin action');
  return errors;
}
