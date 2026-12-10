/**
 * The "What changed" pages as Markdown (served at <page>/index.md with a canonical Link header and noindex, as the
 * programmatic pages' copies: apache/fineguide.conf).
 */
import { EVENTS, HAS_CHANGES, LAST_RUN, SITE, pagesAboutCompany, pagesCiting, weekLabel, weeks, type ChangeEvent, type Company, type Week } from './data';

async function items(events: ChangeEvent[], company = true): Promise<string[]> {
  const out: string[] = [];
  for (const e of events) {
    const ours = await pagesCiting(e.url);
    out.push(`- ${e.date}${company ? ` · ${e.company}` : ''}: ${e.summary} Page: [${e.title || e.url}](${e.url})${ours.length ? `. Cited on: ${ours.map((p) => `[${p.label}](${SITE}${p.path})`).join(', ')}` : ''}`);
  }
  return out;
}

export async function feedMarkdown(): Promise<string> {
  const out = [
    '# What changed on the pages we cite',
    '',
    '> Every week Fineguide re-reads the official vendor and regulator pages its comparisons cite and notes what changed, one neutral sentence each, with a link to the page. Prices are never repeated.',
    '',
    `${SITE}/changes/ · How it works: ${SITE}/changes/about/ · RSS: ${SITE}/changes/rss.xml${LAST_RUN ? ` · Last check: ${LAST_RUN}` : ''}`,
    '',
  ];
  if (!HAS_CHANGES) out.push('No changes recorded yet.', '');
  for (const w of weeks()) out.push(`## ${weekLabel(w.week)}`, '', ...(await items(w.events)), '');
  return out.join('\n');
}

export async function companyMarkdown(c: Company): Promise<string> {
  const ours = await pagesAboutCompany(c.slug, [...new Set(c.events.map((e) => e.url))]);
  return [
    `# ${c.name}: what changed on its pages`,
    '',
    `> The changes Fineguide’s weekly check found on the ${c.name} pages its comparisons cite, newest first.`,
    '',
    `${SITE}/changes/${c.slug}/`,
    '',
    ...(await items(c.events, false)),
    '',
    ...(ours.length ? ['## Our pages about ' + c.name, '', ...ours.map((p) => `- [${p.label}](${SITE}${p.path})`), ''] : []),
    `Corrections: ops@fineguide.ai · How it works: ${SITE}/changes/about/`,
    '',
  ].join('\n');
}

export async function weekMarkdown(w: Week): Promise<string> {
  return [`# What changed, ${weekLabel(w.week)}`, '', `${SITE}/changes/week/${w.week}/`, '', ...(await items(w.events)), '', `All changes: ${SITE}/changes/`, ''].join('\n');
}

export { EVENTS };
