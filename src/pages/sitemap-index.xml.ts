// /sitemap-index.xml — every sitemap of the site in one list (robots.txt names it; Search Console reads it): the
// site's pages (/sitemap.xml), the blog (/blog/sitemap.xml) and one per set of programmatic pages plus the changelog
// (/sitemaps/<set>.xml), and the Voice AI index (/sitemaps/voice-ai-index.xml).
import type { APIRoute } from 'astro';
import { SITEMAP_SETS } from '../pseo/config.mjs';

const SITE = 'https://fineguide.ai';

export const GET: APIRoute = () => {
  const maps = ['/sitemap.xml', '/blog/sitemap.xml', ...SITEMAP_SETS.map((s) => `/sitemaps/${s}.xml`), '/sitemaps/voice-ai-index.xml', '/sitemaps/mcp-tools.xml'];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...maps.map((m) => `  <sitemap><loc>${SITE}${m}</loc></sitemap>`),
    '</sitemapindex>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
