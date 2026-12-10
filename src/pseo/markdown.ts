/**
 * A programmatic page as Markdown, for language models and answer engines: served at `<page>/index.md` (and for
 * `Accept: text/markdown` on the page's own address, apache/fineguide.conf), linked from the page as
 * rel="alternate" type="text/markdown", listed in llms.txt. The same words as the page, links made whole.
 */
import { SITE, SETS, longDate, pageLabel, type PseoRecord } from './site';
import { factsOf } from '../changes/data';

const whole = (text: string): string => text.replace(/\]\(\/(?!\/)/g, `](${SITE}/`);
const cell = (s: string): string => String(s ?? '').replace(/\|/g, '\\|').replace(/\n+/g, ' ');

export function tableMarkdown(t: NonNullable<PseoRecord['table']>): string {
  return [
    ...(t.caption ? [`**${t.caption}**`, ''] : []),
    `| ${t.columns.map(cell).join(' | ')} |`,
    `| ${t.columns.map(() => '---').join(' | ')} |`,
    ...t.rows.map((r) => `| ${r.map(cell).join(' | ')} |`),
  ].join('\n');
}

export function templateMarkdown(t: PseoRecord['template']): string {
  if (!t) return '';
  if (typeof t === 'string') return t;
  return [t.intro ?? '', t.md ?? ''].filter(Boolean).join('\n\n');
}

export async function recordMarkdown(r: PseoRecord): Promise<string> {
  const set = SETS[r.set];
  const related = await Promise.all(r.related.map(async (p) => `- [${await pageLabel(p)}](${SITE}${p})`));
  const facts = factsOf(r);
  const out: string[] = [
    `# ${r.h1}`,
    '',
    `> ${r.description}`,
    '',
    `${set.singular} page · updated ${r.updated}${facts.checked ? ` · facts checked ${facts.checked}` : ''} · ${SITE}${r.path}`,
    '',
    `**Short answer:** ${r.answer}`,
    '',
    '## Key takeaways',
    '',
    ...r.takeaways.map((t) => `- ${t}`),
    '',
  ];
  if (r.table) out.push(tableMarkdown(r.table), '');
  for (const s of r.sections) out.push(`## ${s.h2}`, '', s.md.trim(), '');
  if (r.steps?.length) {
    out.push('## Step by step', '');
    r.steps.forEach((s, i) => out.push(`${i + 1}. **${s.name}.** ${s.text}`));
    out.push('');
  }
  const tpl = templateMarkdown(r.template);
  if (tpl) out.push(`## ${typeof r.template === 'object' && r.template?.title ? r.template.title : 'The template'}`, '', tpl.trim(), '');
  out.push('## Questions people ask', '');
  for (const f of r.faq) out.push(`### ${f.q}`, '', f.a, '');
  out.push('## Related', '', ...related, `- [${set.label}: all pages](${SITE}${set.base})`, '');
  if (r.sources?.length) {
    out.push('## Sources', '');
    r.sources.forEach((s, i) => {
      const f = facts.perSource[i];
      out.push(`${i + 1}. [${s.title}](${s.url}), read ${longDate(s.read)}${f?.checked ? `, checked ${longDate(f.checked)}` : ''}${f?.review ? ', changed since (under review)' : ''}`);
    });
    out.push('');
  }
  out.push(`Fineguide pricing: ${SITE}/pricing/`, '');
  return whole(out.join('\n'));
}

export const markdownResponse = (text: string): Response =>
  new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
