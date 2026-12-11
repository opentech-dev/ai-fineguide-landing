// /ro|ru/industries/<industry>/<solution>/index.md — the page as Markdown (src/pseo/markdown.ts).
import type { APIRoute, GetStaticPaths } from 'astro';
import { pseoRecords, parts, type PseoRecord } from '../../../../../pseo/site';
import { markdownResponse, recordMarkdown } from '../../../../../pseo/markdown';

export const getStaticPaths: GetStaticPaths = async () => {
  const out = [];
  for (const lang of ['ro', 'ru'] as const) for (const record of await pseoRecords('industries', lang)) out.push({ params: { lang, industry: parts(record)[0], solution: parts(record)[1] }, props: { record } });
  return out;
};

export const GET: APIRoute = async ({ props }) => markdownResponse(await recordMarkdown((props as { record: PseoRecord }).record));
