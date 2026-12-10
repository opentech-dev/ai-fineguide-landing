// /mcp/tools/<group>/<action>/index.md — the page as Markdown (src/pseo/mcp-tools/markdown.ts).
import type { APIRoute, GetStaticPaths } from 'astro';
import { markdownResponse } from '../../../../../pseo/markdown';
import { mcpRecordMarkdown } from '../../../../../pseo/mcp-tools/markdown';
import { actionPages, type McpRecord } from '../../../../../pseo/mcp-tools/data';

export const getStaticPaths: GetStaticPaths = async () =>
  (await actionPages()).map((record) => {
    const [group, action] = record.slug.split('/');
    return { params: { group, action }, props: { record } };
  });

export const GET: APIRoute = async ({ props }) => markdownResponse(await mcpRecordMarkdown((props as { record: McpRecord }).record));
