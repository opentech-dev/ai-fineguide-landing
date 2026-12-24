// /blog/sitemap.xml — the blog's pages for search engines in every language it is in, each with its last change
// (robots.txt names it beside the site's own sitemap): each language's home, every post, every topic, and the tags
// that hold enough posts to be indexed. A post in several languages names each of them (xhtml:link), as its page does.
import type { APIRoute } from 'astro';
import { blogBase, blogGroupPages, blogLanguages, blogPosts, indexedTags, postsIn, SITE } from '../../blog';
import { langTag } from '../../data/blog-ui';

const newest = (ps: Array<{ updatedAt: string }>): string => ps.reduce((m, p) => (p.updatedAt > m ? p.updatedAt : m), ps[0]?.updatedAt ?? '');
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const langs = await blogLanguages();
  const urls: Array<{ path: string; mod: string; alts?: Array<[string, string]> }> = [];
  for (const l of langs) {
    const posts = await postsIn(l);
    if (posts.length) urls.push({ path: blogBase(l), mod: newest(posts), alts: langs.length > 1 ? langs.map((x) => [langTag(x), blogBase(x)]) : undefined });
  }
  for (const p of await blogPosts()) {
    urls.push({ path: p.path, mod: p.updatedAt, alts: p.translations.length > 1 ? p.translations.map((v) => [langTag(v.lang), v.path]) : undefined });
  }
  for (const c of await blogGroupPages('category', langs)) urls.push({ path: c.others[c.lang], mod: newest(c.group.posts) });
  for (const l of langs) {
    const indexed = await indexedTags(l);
    for (const tg of await blogGroupPages('tag', [l])) if (indexed.has(tg.group.label)) urls.push({ path: tg.others[l], mod: newest(tg.group.posts) });
  }
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls.map(({ path, mod, alts }) =>
      [
        `  <url><loc>${esc(SITE + path)}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}`,
        ...(alts ?? []).map(([tag, href]) => `    <xhtml:link rel="alternate" hreflang="${tag}" href="${esc(SITE + href)}" />`),
        '  </url>',
      ].join(alts ? '\n' : ''),
    ),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
