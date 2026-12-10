// /mcp/tools/usage.json — the numbers every MCP tools page shows, for every action and group, as data: the API's
// newest daily snapshot (src/pseo/mcp-tools/data.ts), with each action's group and the page it has.
import type { APIRoute } from 'astro';
import { ACTIONS, GROUPS, TOTAL_ACTIONS, actionPages, groupPath, usage } from '../../../pseo/mcp-tools/data';

export const GET: APIRoute = async () => {
  const u = await usage();
  const pages = new Map((await actionPages()).map((p) => [p.action!, p.path]));
  const body = {
    about: 'Calls to the actions of Fineguide’s MCP server over the last 30 days. Page: https://fineguide.ai/mcp/tools/',
    day: u.day,
    window: u.window,
    collectingSince: u.collectingSince,
    scope: u.scope,
    actionsTotal: TOTAL_ACTIONS,
    total: u.total,
    groups: GROUPS.map((g) => ({ group: g.slug, page: `https://fineguide.ai${groupPath(g.slug)}`, actions: g.actions.length, ...(u.groups[g.slug] ?? {}) })),
    actions: Object.values(ACTIONS).map((a) => ({
      name: a.name,
      group: a.group,
      kind: a.kind,
      ...(pages.has(a.name) ? { page: `https://fineguide.ai${pages.get(a.name)}` } : {}),
      ...(u.actions[a.name] ?? {}),
    })),
  };
  return new Response(`${JSON.stringify(body, null, 1)}\n`, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
