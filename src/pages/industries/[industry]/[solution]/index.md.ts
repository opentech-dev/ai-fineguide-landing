// /industries/<industry>/<solution>/index.md — the page as Markdown (src/pseo/markdown.ts).
import type { APIRoute, GetStaticPaths } from 'astro';
import { pseoRecords, parts, type PseoRecord } from '../../../../pseo/site';
import { markdownResponse, recordMarkdown } from '../../../../pseo/markdown';

export const getStaticPaths: GetStaticPaths = async () =>
  (await pseoRecords('industries')).map((record) => ({ params: { industry: parts(record)[0], solution: parts(record)[1] }, props: { record } }));

export const GET: APIRoute = async ({ props }) => markdownResponse(await recordMarkdown((props as { record: PseoRecord }).record));
