// /sitemaps/<set>.xml — the programmatic pages of one set (src/data/pseo; integrations, alternatives, vs, industries,
// templates) with their hub, and /sitemaps/changelog.xml for /changelog/. English only, so no alternates; <lastmod> is
// the record's own `updated` (the hub's is its newest page's). Listed in /sitemap-index.xml.
import type { APIRoute, GetStaticPaths } from 'astro';
import { SETS, SITE, parts, pseoRecords, type SetId } from '../../pseo/site';
import { CHANGES } from '../../data/changelog';
import { SITEMAP_SETS } from '../../pseo/config.mjs';

export const getStaticPaths: GetStaticPaths = () => SITEMAP_SETS.map((set) => ({ params: { set } }));

const newest = (dates: string[]): string => dates.sort().pop() ?? '';

export const GET: APIRoute = async ({ params }) => {
  const set = params.set as string;
  const urls: Array<[string, string]> = [];
  if (set === 'changelog') {
    urls.push(['/changelog/', CHANGES[0]?.date ?? '']);
  } else {
    const records = await pseoRecords(set as SetId);
    if (records.length || set === 'industries') urls.push([SETS[set].base, newest(records.map((r) => r.updated))]);
    if (set === 'templates') {
      for (const kind of [...new Set(records.map((r) => parts(r)[0]))]) urls.push([`/templates/${kind}/`, newest(records.filter((r) => parts(r)[0] === kind).map((r) => r.updated))]);
    }
    for (const r of records) urls.push([r.path, r.updated]);
  }
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(([p, mod]) => `  <url><loc>${SITE}${p}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
