// /blog/moved.map — the posts' old addresses and their new ones, one "from to" a line, for Apache's RewriteMap
// (apache/fineguide.conf answers each old address with a 301). From the API's `blog/redirects` (src/blog.ts
// `blogRedirects`). Paths are written as Apache compares them: decoded, so a Cyrillic slug is its UTF-8 text.
import type { APIRoute } from 'astro';
import { blogRedirects } from '../../blog';

export const GET: APIRoute = async () => {
  const rows = await blogRedirects();
  const text = ['# Generated at build time from the API (blog/redirects). Do not edit.', ...rows.map((r) => `${decodeURI(r.from)} ${encodeURI(decodeURI(r.to))}`), ''].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
