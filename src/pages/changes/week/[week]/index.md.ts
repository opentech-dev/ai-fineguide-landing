// /changes/week/<yyyy>-w<ww>/index.md — one week's changes as Markdown (src/changes/markdown.ts).
import type { APIRoute, GetStaticPaths } from 'astro';
import { weeks, type Week } from '../../../../changes/data';
import { weekMarkdown } from '../../../../changes/markdown';
import { markdownResponse } from '../../../../pseo/markdown';

export const getStaticPaths: GetStaticPaths = () => weeks().map((w) => ({ params: { week: w.week }, props: { w } }));

export const GET: APIRoute = async ({ props }) => markdownResponse(await weekMarkdown((props as { w: Week }).w));
