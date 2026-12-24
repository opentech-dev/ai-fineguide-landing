// /<lang>/blog/<slug>.md: a post in a language other than English as Markdown (src/lib/blog-markdown.ts).
import type { APIRoute, GetStaticPaths } from 'astro';
import { blogPosts, type RenderedPost } from '../../../blog';
import { postMarkdown } from '../../../lib/blog-markdown';

export const getStaticPaths: GetStaticPaths = async () =>
  (await blogPosts()).filter((p) => p.lang !== 'en').map((post) => ({ params: { lang: post.lang, slug: post.slug }, props: { post } }));

export const GET: APIRoute = ({ props }) => postMarkdown((props as { post: RenderedPost }).post);
