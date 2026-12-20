// /changes/index.md — "What changed" as Markdown (src/changes/markdown.ts).
import type { APIRoute } from 'astro';
import { feedMarkdown } from '../../changes/markdown';
import { markdownResponse } from '../../pseo/markdown';

export const GET: APIRoute = async () => markdownResponse(await feedMarkdown());
