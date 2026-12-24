/**
 * The blog's posts, read from the FineGuide API at BUILD time (ai-backoffice-api src/modules/blog; reference:
 * ai-fineguide-project docs/BLOG.md): the site is static, and the API asks Jenkins to rebuild it whenever the
 * published set changes. Markdown is rendered here with Astro's own processor (GitHub-flavoured), then SANITISED by
 * `allowlist` below: Astro's processor would pass raw HTML in the Markdown straight into the page, so raw HTML is
 * dropped whole, and the elements Markdown makes keep only plain article markup — no link or image that is not
 * http(s), mailto or a page path, no attribute outside the list. Posts come from keys, and a leaked key must not be
 * able to put a script on fineguide.ai.
 *
 * Failure is loud on purpose: if the API cannot be read, the build fails and the site keeps the last deploy — a build
 * that quietly produced an empty blog would delete every post from the site and from search.
 *
 * In the image build the posts come from `.blog-posts.json`, which the Dockerfile ADDs from the same API address: a
 * remote ADD is fetched on every build, so the cached build step reruns exactly when the published posts changed.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { authorName } from './data/people';
import { SOURCE_LANGUAGES } from './i18n/languages.mjs';
import { publishedMadeLanguages } from './i18n/published.mjs';

const API = (process.env.FINEGUIDE_API ?? 'https://fineguide.ai').replace(/\/$/, '');
export const SITE = 'https://fineguide.ai';

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  body: string;
  categories: string[];
  tags: string[];
  featured: boolean;
  lang: string;
  coverUrl: string | null;
  coverAlt: string | null;
  author: string;
  publishedAt: string;
  updatedAt: string;
  /** The original's id when this post is a translation of another; null on an original. */
  translationOf?: string | null;
  /** Every post of the translation group, this one included (the public API answers published ones only). */
  versions?: Array<{ id: string; lang: string; slug: string; path?: string; status?: string }>;
};

/** One language's copy of a post, as the site builds it. */
export type PostVersion = { id: string; lang: string; slug: string; path: string };

export type Heading = { depth: number; slug: string; text: string };
export type RenderedPost = BlogPost & {
  html: string; minutes: number; words: number; path: string; headings: Heading[];
  /** The group's copies the site builds (published, in a language the site is in), this one included. */
  translations: PostVersion[];
};

/**
 * The languages the blog is built in: English at /blog/, every other language the site is published in at
 * /<lang>/blog/ (src/i18n/languages.mjs; a made language counts once its catalog exists, as for every other page).
 */
export const blogSiteLanguages = (): string[] => [...SOURCE_LANGUAGES.map((l) => l.path), ...publishedMadeLanguages().map((l) => l.path)];
/** A language's blog home: /blog/ for English, /<lang>/blog/ for the others. */
export const blogBase = (lang = 'en'): string => (lang === 'en' ? '/blog/' : `/${lang}/blog/`);
/** A post's address: /blog/<slug>/ in English, /<lang>/blog/<slug>/ in another language (the API's own rule). */
export const postPath = (lang: string, slug: string): string => `${blogBase(lang)}${slug}/`;

/** A category's or tag's address part: ASCII, lower case, hyphens — the same rule the API keeps them unique by. */
export const labelSlug = (label: string): string =>
  label.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
/** A topic's page in a language; its address part stays the English label's (use-cases) in every language. */
export const categoryPath = (c: string, lang = 'en'): string => `${blogBase(lang)}category/${labelSlug(c)}/`;
export const tagPath = (t: string, lang = 'en'): string => `${blogBase(lang)}tag/${labelSlug(t)}/`;

/** A tag page is kept out of search until it holds this many posts — a tag with one or two posts is a thin page. */
export const TAG_INDEX_MIN = 3;

type Group = { label: string; slug: string; posts: RenderedPost[] };
function groups(pick: (p: RenderedPost) => string[], lang: string): Promise<Group[]> {
  return postsIn(lang).then((posts) => {
    const by = new Map<string, Group>();
    for (const p of posts) {
      for (const label of pick(p)) {
        const slug = labelSlug(label);
        if (!slug) continue;
        const g = by.get(slug) ?? { label, slug, posts: [] };
        g.posts.push(p);
        by.set(slug, g);
      }
    }
    return [...by.values()].sort((a, b) => b.posts.length - a.posts.length || a.label.localeCompare(b.label));
  });
}
/** Every category of a language's posts with its posts (newest first), the fullest first. */
export const blogCategories = (lang = 'en'): Promise<Group[]> => groups((p) => p.categories, lang);
/**
 * The tags that get a place in search: at least TAG_INDEX_MIN posts, and not the very list a topic or a fuller tag
 * already shows (the amoCRM and Kommo tags hold the same three posts: one page of them is enough).
 */
export async function indexedTags(lang = 'en'): Promise<Set<string>> {
  const [cats, tags] = await Promise.all([blogCategories(lang), blogTags(lang)]);
  const key = (posts: RenderedPost[]) => posts.map((p) => p.slug).sort().join(' ');
  const seen = new Set(cats.map((c) => key(c.posts)));
  const out = new Set<string>();
  for (const t of tags) {
    const k = key(t.posts);
    if (t.posts.length >= TAG_INDEX_MIN && !seen.has(k)) out.add(t.label);
    seen.add(k);
  }
  return out;
}
/** Every tag of a language's posts with its posts (newest first), the most used first. */
export const blogTags = (lang = 'en'): Promise<Group[]> => groups((p) => p.tags, lang);

// ── the sanitiser (a rehype plugin over the HTML tree: allowlist, not a blocklist) ────────────────────────────────
type HNode = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: HNode[] };
const TAGS = new Set([
  'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'a', 'strong', 'em', 'b', 'i', 'del', 's', 'code', 'pre', 'blockquote', 'ul', 'ol',
  'li', 'img', 'hr', 'br', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'figure', 'figcaption', 'sup', 'sub', 'span', 'div',
  'input', 'section', 'kbd',
]);
const ATTRS: Record<string, string[]> = {
  '*': ['id', 'className', 'title', 'align', 'dataFootnoteRef', 'dataFootnoteBackref', 'ariaLabel', 'ariaDescribedBy', 'dataFootnotes'],
  a: ['href', 'rel'], img: ['src', 'alt', 'width', 'height', 'loading'], input: ['type', 'checked', 'disabled'],
  td: ['style'], th: ['style'], ol: ['start'],
};
const safeUrl = (u: unknown): boolean => typeof u === 'string' && /^(https?:\/\/|mailto:|\/|#)/i.test(u.trim());

/**
 * A YouTube video: a paragraph holding nothing but a link to one (`https://youtu.be/<id>` on its own line, or
 * `[Title](https://www.youtube.com/watch?v=<id>)`) becomes the player, in YouTube's privacy mode. The player is built
 * here from the video's id alone, which must be YouTube's 11 letters, digits, `-` and `_`; nothing else of the link
 * reaches the page, so the embed cannot be pointed anywhere else.
 */
export function youtubeId(href: unknown): string | null {
  if (typeof href !== 'string') return null;
  let u: URL;
  try { u = new URL(href.trim()); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const host = u.hostname.replace(/^(www\.|m\.)/, '');
  let id: string | null = null;
  if (host === 'youtu.be') id = u.pathname.slice(1);
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (u.pathname === '/watch') id = u.searchParams.get('v');
    else id = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)\/?$/)?.[1] ?? null;
  }
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}
const textOf = (n: HNode): string => (n.type === 'text' ? n.value ?? '' : (n.children ?? []).map(textOf).join(''));
/** The player for a paragraph that is only a YouTube link, else null. */
function videoEmbed(p: HNode): HNode | null {
  if (p.tagName !== 'p') return null;
  const kids = (p.children ?? []).filter((k) => !(k.type === 'text' && !(k.value ?? '').trim()));
  if (kids.length !== 1 || kids[0].type !== 'element' || kids[0].tagName !== 'a') return null;
  const href = kids[0].properties?.href;
  const id = youtubeId(href);
  if (!id) return null;
  const label = textOf(kids[0]).trim();
  const title = label && label !== String(href).trim() ? label.slice(0, 200) : 'YouTube video';
  return {
    type: 'element', tagName: 'div', properties: { className: ['b-video'] },
    children: [{
      type: 'element', tagName: 'iframe', children: [],
      properties: {
        src: `https://www.youtube-nocookie.com/embed/${id}`, title, loading: 'lazy', allowFullScreen: true,
        allow: 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
        referrerPolicy: 'strict-origin-when-cross-origin',
      },
    }],
  };
}

function allowlist(node: HNode): void {
  if (!node.children) return;
  node.children = node.children.map((c) => videoEmbed(c) ?? c).filter((c) => {
    if (c.type === 'raw' || c.type === 'comment') return false;
    if (c.type !== 'element') return true;
    // The one iframe a post may hold is the player videoEmbed built above, never one from the Markdown.
    if (c.tagName === 'div' && (c.properties?.className as string[] | undefined)?.includes('b-video')
      && c.children?.length === 1 && c.children[0].tagName === 'iframe'
      && /^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}$/.test(String(c.children[0].properties?.src))) return true;
    // A disallowed element goes with its content: <script>, <style>, <iframe>, <form>, <object>…
    if (!TAGS.has(c.tagName!)) return false;
    // A task-list checkbox is the only <input> GFM makes.
    if (c.tagName === 'input' && c.properties?.type !== 'checkbox') return false;
    const keep = new Set([...(ATTRS['*'] ?? []), ...(ATTRS[c.tagName!] ?? [])]);
    for (const k of Object.keys(c.properties ?? {})) {
      const v = c.properties![k];
      if (!keep.has(k)) delete c.properties![k];
      else if ((k === 'href' || k === 'src') && !safeUrl(v)) delete c.properties![k];
      else if (k === 'style' && !/^text-align:\s*(left|right|center);?$/.test(String(v))) delete c.properties![k];
    }
    if (c.tagName === 'img') c.properties = { ...c.properties, loading: 'lazy', decoding: 'async' };
    if (c.tagName === 'a' && typeof c.properties?.href === 'string' && /^https?:/i.test(c.properties.href as string)) {
      // A link off the site opens there; ours stays in the tab.
      const external = !(c.properties.href as string).startsWith(SITE);
      c.properties.rel = external ? ['noopener', 'noreferrer'] : [];
      if (external) c.properties.target = '_blank';
    }
    allowlist(c);
    return true;
  });
}
const rehypeAllowlist = () => (tree: HNode) => { allowlist(tree); };

let cache: Promise<RenderedPost[]> | null = null;

/** Every published post in every language, newest first, with its HTML. Fetched once per build. */
export function blogPosts(): Promise<RenderedPost[]> {
  cache ??= load();
  return cache;
}
/** One language's posts, newest first. */
export const postsIn = async (lang: string): Promise<RenderedPost[]> => (await blogPosts()).filter((p) => p.lang === lang);
/** The languages that have at least one post, in the language switch's order (English first). */
export async function blogLanguages(): Promise<string[]> {
  const have = new Set((await read()).map((p) => p.lang));
  return blogSiteLanguages().filter((l) => have.has(l));
}
/** The blog home a language's pages link to: its own when it has posts, else the English one. */
export async function blogHome(lang: string): Promise<string> {
  return (await blogLanguages()).includes(lang) ? blogBase(lang) : '/blog/';
}
/** Every language's door into the blog: its own home when it has posts, else the language's site home. */
export async function blogHomes(): Promise<Record<string, string>> {
  const have = await blogLanguages();
  return Object.fromEntries(blogSiteLanguages().map((l) => [l, have.includes(l) ? blogBase(l) : l === 'en' ? '/blog/' : `/${l}/`]));
}
/**
 * Every topic or tag page of the given languages: its language, its posts, and the same topic's page in every language
 * that has it (by its English label, which every language's posts carry).
 */
export async function blogGroupPages(kind: 'category' | 'tag', langs: string[]): Promise<Array<{ lang: string; group: Group; others: Record<string, string> }>> {
  const all = await Promise.all(blogSiteLanguages().map(async (l) => [l, kind === 'category' ? await blogCategories(l) : await blogTags(l)] as const));
  const where = new Map<string, Record<string, string>>();
  for (const [l, groups] of all) {
    for (const g of groups) {
      const at = where.get(g.slug) ?? {};
      at[l] = kind === 'category' ? categoryPath(g.label, l) : tagPath(g.label, l);
      where.set(g.slug, at);
    }
  }
  return all
    .filter(([l]) => langs.includes(l))
    .flatMap(([lang, groups]) => groups.map((group) => ({ lang, group, others: where.get(group.slug) ?? {} })));
}
/** A post's address from its English-style one (/blog/<slug>/, what pages wrote before posts had languages). */
export async function resolvePostPath(path: string): Promise<string> {
  const slug = /^\/blog\/([^/]+)\/$/.exec(path)?.[1];
  if (!slug) return path;
  return (await blogPosts()).find((p) => p.slug === slug)?.path ?? path;
}

let processor: ReturnType<typeof createMarkdownProcessor> | null = null;
/** One post's Markdown as sanitised HTML, with its headings (for the table of contents). */
export async function renderMarkdown(markdown: string): Promise<{ html: string; headings: Heading[] }> {
  processor ??= createMarkdownProcessor({ gfm: true, smartypants: true, syntaxHighlight: false, rehypePlugins: [rehypeAllowlist as never] });
  const r = await (await processor).render(markdown);
  return { html: r.code, headings: (r.metadata?.headings ?? []) as Heading[] };
}

let raw: Promise<BlogPost[]> | null = null;
/** The published posts as the API answers them, in the languages the site is in. Read once per build. */
function read(): Promise<BlogPost[]> {
  raw ??= readAll().then((posts) => {
    const langs = new Set(blogSiteLanguages());
    const kept = posts.filter((p) => langs.has(p.lang));
    for (const p of posts) if (!langs.has(p.lang)) console.warn(`[blog] ${p.slug}: language "${p.lang}" is not one the site is in, left out`);
    return kept;
  });
  return raw;
}

async function readAll(): Promise<BlogPost[]> {
  // A local build against a fixture (BLOG_FIXTURE=<folder> with posts.json and redirects.json): the API's answers
  // before it serves them, so the site can be built and checked on its own.
  const fixture = process.env.BLOG_FIXTURE;
  const file = fixture ? join(process.cwd(), fixture, 'posts.json') : join(process.cwd(), '.blog-posts.json');
  if (fixture || (!process.env.FINEGUIDE_API && existsSync(file))) {
    const posts = JSON.parse(readFileSync(file, 'utf8')) as BlogPost[];
    console.log(`[blog] ${posts.length} post(s) from ${fixture ? file : '.blog-posts.json'}`);
    return posts;
  }
  const url = `${API}/api/core/blog/posts?full=1&limit=1000`;
  const r = await fetch(url, { headers: { 'User-Agent': 'fineguide-landing-build' } });
  if (r.status === 404) {
    console.warn(`[blog] ${url} answered 404 — building the blog empty (the API has no blog yet)`);
    return [];
  }
  if (!r.ok) throw new Error(`[blog] could not read the posts: ${url} answered ${r.status}`);
  const posts = (await r.json()) as BlogPost[];
  console.log(`[blog] ${posts.length} post(s) from ${url}`);
  return posts;
}

/**
 * Old addresses of published posts and where each lives now (the API's `blog/redirects`: a post in another language
 * that lived at /blog/<slug>/ before the blog had languages, a slug or language changed since). The site answers each
 * with a permanent redirect (src/pages/blog/moved.map.ts, apache/fineguide.conf). Read like the posts: a fixture, the
 * file the Dockerfile fetched, else the API; an API without the route (404) moves nothing.
 */
export async function blogRedirects(): Promise<Array<{ from: string; to: string }>> {
  const fixture = process.env.BLOG_FIXTURE;
  const file = fixture ? join(process.cwd(), fixture, 'redirects.json') : join(process.cwd(), '.blog-redirects.json');
  // The API answers { redirects: [...] }; a bare list is taken too.
  const listOf = (body: unknown): Array<{ from: string; to: string }> =>
    (Array.isArray(body) ? body : ((body as { redirects?: unknown })?.redirects as Array<{ from: string; to: string }> | undefined)) ?? [];
  let rows: Array<{ from: string; to: string }>;
  if (fixture ? existsSync(file) : !process.env.FINEGUIDE_API && existsSync(file)) {
    rows = listOf(JSON.parse(readFileSync(file, 'utf8')));
  } else if (fixture) {
    rows = [];
  } else {
    const url = `${API}/api/core/blog/redirects`;
    const r = await fetch(url, { headers: { 'User-Agent': 'fineguide-landing-build' } });
    if (r.status === 404) {
      console.warn(`[blog] ${url} answered 404 — no moved posts to redirect`);
      return [];
    }
    if (!r.ok) throw new Error(`[blog] could not read the redirects: ${url} answered ${r.status}`);
    rows = listOf(await r.json());
  }
  if (!Array.isArray(rows)) throw new Error('[blog] the redirects are not a list');
  // Only a move to a page this build makes, from an address it does not make (a redirect must never hide a page).
  const posts = await blogPosts();
  const made = new Set(posts.flatMap((p) => [p.path, p.path.replace(/\/$/, '.md')]));
  return rows.filter((r) => typeof r?.from === 'string' && typeof r?.to === 'string' && made.has(r.to) && !made.has(r.from) && !/\s/.test(r.from + r.to));
}

// ── images: copied into the site at build time ────────────────────────────────────────────────────────────────
/**
 * The posts' images live in the API (`/api/core/blog/media/<id>.<ext>`), but every API answer carries the load
 * balancer's sticky-session cookie, and Cloudflare caches nothing that sets a cookie — so each view of an image
 * would be a database read. The build copies each one into the site instead (src/pages/blog/media/[file].ts), where
 * Apache serves it cookie-free and Cloudflare caches it by its extension; the API stays where images are kept.
 */
const MEDIA_RE = /https:\/\/[a-z0-9.-]+\/api\/core\/blog\/media\/([0-9a-f]{24}\.(?:png|jpg|webp|gif))/g;
const mediaFiles = new Map<string, string>();
const coverFiles = new Set<string>();
/** An API image address as the site's own, noting it for the copy; any other address as it is. */
function siteMedia(text: string): string {
  return text.replace(MEDIA_RE, (url, file: string) => {
    mediaFiles.set(file, url);
    return `/blog/media/${file}`;
  });
}
/** The images the posts use, as `{ file, source, cover }` — the build fetches each from the API. */
export async function blogMedia(): Promise<Array<{ file: string; source: string; cover: boolean }>> {
  await blogPosts();
  return [...mediaFiles].map(([file, source]) => ({ file, source, cover: coverFiles.has(file) }));
}

/**
 * Cards and topic tiles show a cover at most about 400 px wide (800 on a 2× screen), so they load an 800 px WebP copy
 * the build makes beside the original (src/pages/blog/media/[file].ts) — an original can be several MB, and the
 * index shows them all. GIFs stay as they are: they may move.
 */
export const THUMB_WIDTH = 800;
const THUMBABLE = /\.(png|jpg|webp)$/;
export const thumbName = (file: string): string => file.replace(THUMBABLE, `-${THUMB_WIDTH}.webp`);
/** A cover's card-sized copy, or the address itself when it has none. */
export const thumbOf = (src: string): string =>
  /^\/blog\/media\/[0-9a-f]{24}\.(png|jpg|webp)$/.test(src) ? src.replace(THUMBABLE, `-${THUMB_WIDTH}.webp`) : src;
/** A site path as a whole address, for feeds, cards and structured data. */
export const absolute = (pathOrUrl: string): string => (pathOrUrl.startsWith('/') ? `${SITE}${pathOrUrl}` : pathOrUrl);

async function load(): Promise<RenderedPost[]> {
  const posts = await read();
  const byId = new Map(posts.map((p) => [p.id, p]));
  // A translation group is the original and every post naming it; the API answers it as `versions`, and a post
  // without them (an older API) is a group of its own. Only copies this build makes count.
  const versionsOf = (p: BlogPost): PostVersion[] => {
    const listed = (p.versions?.length ? p.versions : [{ id: p.id, lang: p.lang, slug: p.slug }])
      .filter((v) => (v.status ?? 'published') === 'published' && byId.has(v.id));
    if (!listed.some((v) => v.id === p.id)) listed.push({ id: p.id, lang: p.lang, slug: p.slug });
    const seen = new Set<string>();
    return listed
      .map((v) => byId.get(v.id)!)
      .filter((v) => !seen.has(v.lang) && seen.add(v.lang))
      .map((v) => ({ id: v.id, lang: v.lang, slug: v.slug, path: postPath(v.lang, v.slug) }));
  };
  const out: RenderedPost[] = [];
  for (const raw of posts) {
    // The author by full name ("Liviu" in the API is Liviu Maftuleac), so bylines, feeds and structured data agree.
    const p = { ...raw, author: authorName(raw.author), body: siteMedia(raw.body), coverUrl: raw.coverUrl ? siteMedia(raw.coverUrl) : null };
    if (p.coverUrl?.startsWith('/blog/media/')) coverFiles.add(p.coverUrl.slice('/blog/media/'.length));
    const { html, headings } = await renderMarkdown(p.body);
    const words = p.body.split(/\s+/).filter(Boolean).length;
    out.push({ ...p, html, headings, words, minutes: Math.max(1, Math.round(words / 230)), path: postPath(p.lang, p.slug), translations: versionsOf(raw) });
  }
  return out.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** A date in a language's own way of writing it (the language's BCP 47 tag; English as the site writes it). */
const locale = (tag: string): string => (tag === 'en' ? 'en-US' : tag);
export const longDate = (iso: string, tag = 'en'): string =>
  new Date(iso).toLocaleDateString(locale(tag), { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const shortDate = (iso: string, tag = 'en'): string =>
  new Date(iso).toLocaleDateString(locale(tag), { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

/** Posts that share the most categories and tags with this one, newest first among equals. */
export function relatedTo(post: RenderedPost, all: RenderedPost[], n = 3): RenderedPost[] {
  const score = (p: RenderedPost) =>
    p.tags.filter((t) => post.tags.includes(t)).length * 2 + p.categories.filter((c) => post.categories.includes(c)).length;
  return all
    .filter((p) => p.slug !== post.slug && p.lang === post.lang)
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.publishedAt.localeCompare(a.p.publishedAt))
    .slice(0, n)
    .map((x) => x.p);
}
