// /sitemaps/voice-ai-index.xml — the Voice AI index's pages (src/pseo/voice-index/), English only; <lastmod> is the
// newest measured day. Listed in /sitemap-index.xml.
import type { APIRoute } from 'astro';
import { BASE, SITE, kindSlug, providerPath, voiceIndex } from '../../pseo/voice-index/data';

export const GET: APIRoute = async () => {
  const d = await voiceIndex();
  const mod = d.lastDay ?? '';
  const paths = [
    BASE,
    `${BASE}method/`,
    ...d.pages.languages.map((p) => `${BASE}${kindSlug(p.kind)}/${d.languages.find((l) => l.code === p.language)?.slug}/`),
    ...d.pages.providers.map((p) => providerPath(d.providers[p.provider]?.slug ?? p.provider)),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((p) => `  <url><loc>${SITE}${p}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
