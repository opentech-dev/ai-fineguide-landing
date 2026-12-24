// /blog/<slug>.md: an English post as Markdown (src/lib/blog-markdown.ts).
import type { APIRoute, GetStaticPaths } from 'astro';
import { postsIn, type RenderedPost } from '../../blog';
import { postMarkdown } from '../../lib/blog-markdown';

export const getStaticPaths: GetStaticPaths = async () =>
  (await postsIn('en')).map((post) => ({ params: { slug: post.slug }, props: { post } }));

export const GET: APIRoute = ({ props }) => postMarkdown((props as { post: RenderedPost }).post);
