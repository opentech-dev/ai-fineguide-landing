// /changelog/rss.xml — what's new in Fineguide as RSS 2.0 (src/data/changelog.ts), the newest 100 changes: each item is
// one change, linked to its place on /changelog/.
import type { APIRoute } from 'astro';
import { CHANGES, changeId } from '../../data/changelog';

const SITE = 'https://fineguide.ai';
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const items = CHANGES.slice(0, 100).map((e) => {
    const link = `${SITE}/changelog/#${changeId(e)}`;
    return [
      '    <item>',
      `      <title>${esc(e.text)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="false">fineguide-change-${changeId(e)}</guid>`,
      `      <pubDate>${new Date(`${e.date}T12:00:00Z`).toUTCString()}</pubDate>`,
      `      <category>${esc(e.area)}</category>`,
      `      <description>${esc(e.text)}</description>`,
      '    </item>',
    ].join('\n');
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>What’s new in Fineguide</title>',
    `    <link>${SITE}/changelog/</link>`,
    `    <atom:link href="${SITE}/changelog/rss.xml" rel="self" type="application/rss+xml" />`,
    '    <description>The changes Fineguide customers can see in the app, one sentence each, newest first.</description>',
    '    <language>en</language>',
    `    <image><url>${SITE}/images/favicon.png</url><title>What’s new in Fineguide</title><link>${SITE}/changelog/</link></image>`,
    ...(CHANGES[0] ? [`    <lastBuildDate>${new Date(`${CHANGES[0].date}T12:00:00Z`).toUTCString()}</lastBuildDate>`] : []),
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
