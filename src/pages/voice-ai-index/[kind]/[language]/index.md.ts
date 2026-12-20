// /voice-ai-index/<kind>/<language>/index.md — a language page as Markdown.
import type { APIRoute, GetStaticPaths } from 'astro';
import { kindSlug, voiceIndex, type Kind, type Language } from '../../../../pseo/voice-index/data';
import { languageMarkdown, markdownResponse } from '../../../../pseo/voice-index/markdown';

export const getStaticPaths: GetStaticPaths = async () => {
  const d = await voiceIndex();
  return d.pages.languages
    .map((p) => ({ p, l: d.languages.find((x) => x.code === p.language) }))
    .filter((x) => x.l)
    .map(({ p, l }) => ({ params: { kind: kindSlug(p.kind), language: l!.slug }, props: { kind: p.kind, language: l! } }));
};

export const GET: APIRoute = async ({ props }) => {
  const { kind, language } = props as { kind: Kind; language: Language };
  return markdownResponse(languageMarkdown(await voiceIndex(), kind, language));
};
