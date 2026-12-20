// /blog/media/<id>.<ext> — the posts' images, copied from the API at build time (src/blog.ts says why: the API's
// answers carry a cookie Cloudflare will not cache past, these static files do not). A copy that cannot be fetched
// (after the retries below) fails the build: a post must not go out with a broken picture. Each cover also gets
// /blog/media/<id>-800.webp, the card-sized copy lists show (blog.ts → thumbOf).
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { blogMedia, THUMB_WIDTH, thumbName } from '../../../blog';

export const getStaticPaths: GetStaticPaths = async () => {
  const media = await blogMedia();
  return [
    ...media.map(({ file, source }) => ({ params: { file }, props: { source } })),
    ...media
      .filter((m) => m.cover && /\.(png|jpg|webp)$/.test(m.file))
      .map(({ file, source }) => ({ params: { file: thumbName(file) }, props: { source, thumb: true } })),
  ];
};

// A post's image never changes under its id, so a copy fetched once is kept in node_modules/.cache/blog-media and a
// rebuild reads it from there; a fetch the network drops (a reset, a timeout) is tried again at once, up to 3 times.
const CACHE = join(process.cwd(), 'node_modules', '.cache', 'blog-media');

async function original(source: string): Promise<Buffer> {
  const cached = join(CACHE, basename(new URL(source).pathname));
  try { const b = await readFile(cached); if (b.length) return b; } catch { /* not copied yet */ }
  let last: unknown;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(source, { headers: { 'User-Agent': 'fineguide-landing-build' } });
      if (!r.ok) throw new Error(`[blog] could not copy ${source}: ${r.status}`);
      const bytes = Buffer.from(await r.arrayBuffer());
      const tmp = `${cached}.${process.pid}.tmp`; // whole file or none: a build stopped mid-write leaves no half copy
      await mkdir(CACHE, { recursive: true }).then(() => writeFile(tmp, bytes)).then(() => rename(tmp, cached)).catch(() => {});
      return bytes;
    } catch (e) {
      last = e;
      if (e instanceof Error && /could not copy .*: 4\d\d$/.test(e.message)) break; // gone or refused: no retry
    }
  }
  throw last instanceof Error ? last : new Error(`[blog] could not copy ${source}`);
}

export const GET: APIRoute = async ({ props }) => {
  const { source, thumb } = props as { source: string; thumb?: boolean };
  const bytes = await original(source);
  if (!thumb) return new Response(bytes);
  return new Response(await sharp(bytes).resize({ width: THUMB_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer());
};
