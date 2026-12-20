// /mcp/tools/index.md — the hub as Markdown (src/pseo/mcp-tools/markdown.ts).
import type { APIRoute } from 'astro';
import { markdownResponse } from '../../../pseo/markdown';
import { hubMarkdown } from '../../../pseo/mcp-tools/markdown';

export const GET: APIRoute = async () => markdownResponse(await hubMarkdown());
