// /changes/rss.xml — "What changed" as RSS 2.0 (src/changes/data.ts), the newest 100 changes: each item one change,
// linked to its place on /changes/, with the page that changed in the description.
import type { APIRoute } from 'astro';
import { EVENTS, SITE } from '../../changes/data';

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const items = EVENTS.slice(0, 100).map((e) =>
    [
      '    <item>',
      `      <title>${esc(e.summary)}</title>`,
      `      <link>${SITE}/changes/#${e.id}</link>`,
      `      <guid isPermaLink="false">fineguide-source-change-${e.id}</guid>`,
      `      <pubDate>${new Date(`${e.date}T12:00:00Z`).toUTCString()}</pubDate>`,
      `      <category>${esc(e.company)}</category>`,
      `      <description>${esc(`${e.summary} The page: ${e.url}`)}</description>`,
      '    </item>',
    ].join('\n'),
  );
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>What changed on the pages Fineguide cites</title>',
    `    <link>${SITE}/changes/</link>`,
    `    <atom:link href="${SITE}/changes/rss.xml" rel="self" type="application/rss+xml" />`,
    '    <description>Changes on the official vendor and regulator pages Fineguide’s comparisons cite, found by a weekly re-check, one neutral sentence each.</description>',
    '    <language>en</language>',
    ...(EVENTS[0] ? [`    <lastBuildDate>${new Date(`${EVENTS[0].date}T12:00:00Z`).toUTCString()}</lastBuildDate>`] : []),
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
