// /sitemaps/mcp-tools.xml — the MCP tools pages (src/pseo/mcp-tools/): the hub, each group's page and each action's.
// <lastmod> is the newer of the page's own `updated` and the day of the numbers it shows. English only, no alternates.
// Listed in /sitemap-index.xml; the API reads it to know which pages to tell IndexNow about (mcp-usage.service.ts).
import type { APIRoute } from 'astro';
import { BASE, mcpRecords, usage } from '../../pseo/mcp-tools/data';

const SITE = 'https://fineguide.ai';

export const GET: APIRoute = async () => {
  const u = await usage();
  const records = await mcpRecords();
  const newer = (d: string) => (u.day && u.day > d ? u.day : d);
  const urls: Array<[string, string]> = [[BASE, newer(records.map((r) => r.updated).sort().pop() ?? '')], ...records.map((r): [string, string] => [r.path, newer(r.updated)])];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(([p, mod]) => `  <url><loc>${SITE}${p}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
