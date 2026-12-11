// /sitemaps/<set>.xml — the programmatic pages of one set (src/data/pseo; integrations, alternatives, vs, industries,
// templates) with their hub, /sitemaps/changelog.xml for /changelog/, and /sitemaps/changes.xml for "What changed"
// (/changes/about/ always; the feed, its company and week pages once there is a change). English only, so no alternates; <lastmod> is
// the record's own `updated` (the hub's is its newest page's). /sitemaps/pseo-ro.xml and /sitemaps/pseo-ru.xml list the
// Romanian and Russian programmatic pages and hubs (src/pseo/lang.mjs), each with the twins it names in hreflang.
// Listed in /sitemap-index.xml.
import type { APIRoute, GetStaticPaths } from 'astro';
import { SETS, SITE, hubLangs, parts, pseoRecords, twins, type SetId } from '../../pseo/site';
import { LOCAL_SETS } from '../../pseo/lang.mjs';
import { CHANGES } from '../../data/changelog';
import { SITEMAP_SETS } from '../../pseo/config.mjs';
import { EVENTS, HAS_CHANGES, LAST_RUN, companies, weeks } from '../../changes/data';

export const getStaticPaths: GetStaticPaths = () => SITEMAP_SETS.map((set) => ({ params: { set } }));

const newest = (dates: string[]): string => dates.sort().pop() ?? '';

const link = (lang: string, p: string) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${p}"/>`;
const alternates = (pairs: Array<[string, string]>) =>
  pairs.length > 1 ? pairs.map(([l, p]) => link(l, p)).join('') + link('x-default', (pairs.find(([l]) => l === 'en') ?? pairs[0])[1]) : '';

/** /sitemaps/pseo-ro.xml, /sitemaps/pseo-ru.xml: a language's hubs and pages, with their alternates. */
async function localSitemap(lang: 'ro' | 'ru'): Promise<Response> {
  const rows: string[] = [];
  for (const set of LOCAL_SETS as SetId[]) {
    const records = await pseoRecords(set, lang);
    if (!records.length) continue;
    const hubs = (await hubLangs(set)).map((l): [string, string] => [l, l === 'en' ? SETS[set].base : `/${l}${SETS[set].base}`]);
    const newest = records.map((r) => r.updated).sort().pop();
    rows.push(`  <url><loc>${SITE}/${lang}${SETS[set].base}</loc>${newest ? `<lastmod>${newest}</lastmod>` : ''}${alternates(hubs)}</url>`);
    for (const r of records) rows.push(`  <url><loc>${SITE}${r.path}</loc><lastmod>${r.updated}</lastmod>${alternates(await twins(r))}</url>`);
  }
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">', ...rows, '</urlset>', ''].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

export const GET: APIRoute = async ({ params }) => {
  const set = params.set as string;
  if (set === 'pseo-ro' || set === 'pseo-ru') return localSitemap(set === 'pseo-ro' ? 'ro' : 'ru');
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
