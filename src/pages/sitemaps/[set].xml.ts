// /sitemaps/<set>.xml — the programmatic pages of one set (src/data/pseo; integrations, alternatives, vs, industries,
// templates) with their hub, /sitemaps/changelog.xml for /changelog/, and /sitemaps/changes.xml for "What changed"
// (/changes/about/ always; the feed, its company and week pages once there is a change). English only, so no alternates; <lastmod> is
// the record's own `updated` (the hub's is its newest page's). Listed in /sitemap-index.xml.
import type { APIRoute, GetStaticPaths } from 'astro';
import { SETS, SITE, parts, pseoRecords, type SetId } from '../../pseo/site';
import { CHANGES } from '../../data/changelog';
import { SITEMAP_SETS } from '../../pseo/config.mjs';
import { EVENTS, HAS_CHANGES, LAST_RUN, companies, weeks } from '../../changes/data';

export const getStaticPaths: GetStaticPaths = () => SITEMAP_SETS.map((set) => ({ params: { set } }));

const newest = (dates: string[]): string => dates.sort().pop() ?? '';

export const GET: APIRoute = async ({ params }) => {
  const set = params.set as string;
  const urls: Array<[string, string]> = [];
  if (set === 'changelog') {
    urls.push(['/changelog/', CHANGES[0]?.date ?? '']);
  } else if (set === 'changes') {
    urls.push(['/changes/about/', LAST_RUN ?? '']);
    if (HAS_CHANGES) {
      urls.push(['/changes/', EVENTS[0].date]);
      for (const c of companies()) urls.push([`/changes/${c.slug}/`, c.events[0].date]);
      for (const w of weeks()) urls.push([`/changes/week/${w.week}/`, w.events[0].date]);
    }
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
