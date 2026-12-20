// /changelog/index.md — what's new in Fineguide as Markdown, for language models and answer engines.
import type { APIRoute } from 'astro';
import { changesByMonth } from '../../data/changelog';

const SITE = 'https://fineguide.ai';

export const GET: APIRoute = () => {
  const out = [
    '# What’s new in Fineguide',
    '',
    '> The changes Fineguide customers can see in the app, one sentence each, newest first.',
    '',
    `Source: ${SITE}/changelog/ · RSS: ${SITE}/changelog/rss.xml`,
    '',
  ];
  for (const m of changesByMonth()) {
    out.push(`## ${m.month}`, '');
    for (const e of m.items) out.push(`- ${e.date} · ${e.area}: ${e.text}`);
    out.push('');
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
