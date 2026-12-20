/**
 * The MCP tools pages as Markdown (<page>/index.md, and for `Accept: text/markdown`; apache/fineguide.conf): the same
 * words and tables as the HTML page (src/components/pseo/McpToolPage.astro, McpToolsHub.astro), links made whole.
 */
import { SITE, listName, pageLabel } from '../site';
import {
  ACTIONS, AREAS, BASE, CORE, GROUPS, GROUP_INFO, KIND_LABEL, MODULE_LABEL, TOTAL_ACTIONS, actionPages, actionsOf, callsText, groupLabel,
  groupPages, groupPath, isActionPage, medianText, statOf, successText, usage, verbOf, windowText, type Action, type McpRecord, type Usage,
} from './data';

const whole = (text: string): string => text.replace(/\]\(\/(?!\/)/g, `](${SITE}/`);
const cell = (s: unknown): string => String(s ?? '').replace(/\|/g, '\\|').replace(/\n+/g, ' ');
const numbersLine = (u: Usage): string =>
  `${u.day ? `Numbers updated ${u.day}.` : 'Numbers being collected.'} ${windowText(u)} Totals across every Fineguide customer, our own and test accounts left out, rounded; under 10 shows as "fewer than 10".`;

function inputsMarkdown(a: Action): string[] {
  const head = [`### ${a.name}`, '', `${a.description} (${KIND_LABEL[a.kind].toLowerCase()}${a.module ? `; needs ${MODULE_LABEL[a.module] ?? a.module} ${verbOf(a)}` : ''})`, ''];
  if (!a.inputs.length) return [...head, 'No inputs.', ''];
  return [
    ...head,
    '| Input | Type | Required | Meaning |',
    '| --- | --- | --- | --- |',
    ...a.inputs.map((i) => `| ${cell(i.name)} | ${cell(`${i.type}${i.values?.length ? `: ${i.values.join(', ')}` : ''}`)} | ${i.required ? 'yes' : 'no'} | ${cell(i.description || '—')}${i.default !== undefined ? ` Default: ${cell(i.default)}.` : ''} |`),
    '',
  ];
}

export async function mcpRecordMarkdown(r: McpRecord): Promise<string> {
  const u = await usage();
  const isAction = isActionPage(r);
  const group = r.slug.split('/')[0];
  const listed = isAction ? [ACTIONS[r.action!]] : actionsOf(group);
  const stat = isAction ? statOf(u, 'action', r.action!) : statOf(u, 'group', group);
  const pages = await actionPages();
  const related = await Promise.all(r.related.map(async (p) => `- [${await pageLabel(p)}](${SITE}${p})`));
  const out: string[] = [
    `# ${r.h1}`,
    '',
    `> ${r.description}`,
    '',
    `MCP tools · ${isAction ? `${groupLabel(group)} · \`${r.action}\`` : GROUP_INFO[group]?.area ?? ''} · updated ${r.updated} · ${SITE}${r.path}`,
    '',
    `**Short answer:** ${r.answer}`,
    '',
    '## Key takeaways',
    '',
    ...r.takeaways.map((t) => `- ${t}`),
    '',
    '## How often it is used',
    '',
    `- Calls, last 30 days: ${u.day ? callsText(stat) : 'collecting'}`,
    `- Carried out successfully: ${successText(stat)}`,
    `- Median response time: ${medianText(stat)}`,
    '',
    numbersLine(u),
    '',
  ];
  if (!isAction) {
    out.push(`## The ${listed.length} actions`, '', '| Action | What it does | Effect | Calls (30 d) | Success | Median |', '| --- | --- | --- | --- | --- | --- |');
    for (const a of listed) {
      const s = statOf(u, 'action', a.name);
      const page = pages.find((p) => p.action === a.name);
      out.push(`| ${page ? `[${a.name}](${SITE}${page.path})` : a.name} | ${cell(a.description)} | ${KIND_LABEL[a.kind]} | ${u.day ? callsText(s) : '—'} | ${successText(s)} | ${medianText(s)} |`);
    }
    out.push('');
  } else {
    const a = ACTIONS[r.action!];
    out.push(
      '## At a glance',
      '',
      `- Tool name: \`${a.name}\``,
      `- Effect: ${KIND_LABEL[a.kind]}${a.kind === 'read' ? ' (available on a read-only connection)' : ' (not offered on a read-only connection)'}`,
      `- Permission it needs: ${a.module ? `${MODULE_LABEL[a.module] ?? a.module}: ${verbOf(a)}` : a.builtIn ? 'none of its own' : 'a signed-in member of the organization'}`,
      `- How an AI app finds it: ${a.builtIn ? 'always listed' : CORE.includes(a.name) ? 'listed as a tool of its own' : 'through fineguide_search_actions, run with fineguide_run_action'}`,
      `- Part of: [${groupLabel(group)}](${SITE}${groupPath(group)})`,
      '',
    );
  }
  out.push('## What people ask their AI app', '');
  for (const e of r.examples) out.push(`- **"${e.ask}"** ${e.does}`);
  out.push('');
  for (const s of r.sections) out.push(`## ${s.h2}`, '', s.md.trim(), '');
  out.push(isAction ? '## Its inputs' : '## Each action’s inputs', '');
  for (const a of listed) out.push(...inputsMarkdown(a));
  out.push(
    '## Who can do what',
    '',
    '- Connecting an app opens Fineguide’s own consent page: you pick the organization and leave "Allow changes" on or switch it off. Off, the connection only reads.',
    '- Every call runs as you, with your role’s permissions in that organization and your plan; the organization is never an input.',
    '- Passwords, API keys and other secrets are entered on their Fineguide page, never through the AI app.',
    '- Up to 120 calls a minute per connection; disconnect any app from its own connector settings, or revoke its API key in Fineguide.',
    '',
    '## Questions people ask',
    '',
  );
  for (const f of r.faq) out.push(`### ${f.q}`, '', f.a, '');
  out.push('## How the numbers are counted', '', u.scope || numbersLine(u), `All numbers as data: ${SITE}${BASE}usage.json`, '');
  out.push('## Related', '', ...related, `- [All ${TOTAL_ACTIONS} MCP actions](${SITE}${BASE})`, `- [Connect an AI app to Fineguide](${SITE}/mcp/)`, '');
  return whole(out.join('\n'));
}

export async function hubMarkdown(): Promise<string> {
  const u = await usage();
  const groups = await groupPages();
  const actions = await actionPages();
  const out: string[] = [
    '# Fineguide MCP tools: every action, with usage numbers',
    '',
    `${TOTAL_ACTIONS} actions an AI app connected to Fineguide’s MCP server (https://fineguide.ai/api/core/mcp) can run, by area. ${CORE.length} are listed as tools of their own on every connection; any other is found with fineguide_search_actions and run with fineguide_run_action. Each runs as the signed-in person, with their permissions. ${SITE}${BASE}`,
    '',
    `Whole server, last 30 days: ${u.day ? callsText(u.total) : 'collecting'} calls, ${successText(u.total)} successful, median ${medianText(u.total)}. ${numbersLine(u)}`,
    '',
  ];
  for (const area of AREAS) {
    const gs = GROUPS.filter((g) => GROUP_INFO[g.slug]?.area === area && groups.some((r) => r.slug === g.slug));
    if (!gs.length) continue;
    out.push(`## ${area}`, '');
    for (const g of gs) {
      const rec = groups.find((r) => r.slug === g.slug)!;
      const s = statOf(u, 'group', g.slug);
      out.push(`- [${listName(rec)}](${SITE}${rec.path}): ${rec.description} ${g.actions.length} actions; ${u.day ? callsText(s) : 'collecting'} calls. Markdown: ${SITE}${rec.path}index.md`);
      for (const p of actions.filter((x) => x.slug.startsWith(`${g.slug}/`))) out.push(`  - [${p.action}](${SITE}${p.path}): ${p.description}`);
    }
    out.push('');
  }
  out.push(`All numbers as data: ${SITE}${BASE}usage.json`, '');
  return out.join('\n');
}
