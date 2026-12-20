// /voice-ai-index/provider/<provider>/index.md — a provider page as Markdown.
import type { APIRoute, GetStaticPaths } from 'astro';
import { voiceIndex } from '../../../../pseo/voice-index/data';
import { markdownResponse, providerMarkdown } from '../../../../pseo/voice-index/markdown';

export const getStaticPaths: GetStaticPaths = async () => {
  const d = await voiceIndex();
  return d.pages.providers.filter((p) => d.providers[p.provider]).map((p) => ({ params: { provider: d.providers[p.provider].slug }, props: { provider: p.provider } }));
};

export const GET: APIRoute = async ({ props }) => markdownResponse(providerMarkdown(await voiceIndex(), (props as { provider: string }).provider));
