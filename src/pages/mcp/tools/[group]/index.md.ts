// /mcp/tools/<group>/index.md — the page as Markdown (src/pseo/mcp-tools/markdown.ts).
import type { APIRoute, GetStaticPaths } from 'astro';
import { markdownResponse } from '../../../../pseo/markdown';
import { mcpRecordMarkdown } from '../../../../pseo/mcp-tools/markdown';
import { groupPages, type McpRecord } from '../../../../pseo/mcp-tools/data';

export const getStaticPaths: GetStaticPaths = async () => (await groupPages()).map((record) => ({ params: { group: record.slug }, props: { record } }));

export const GET: APIRoute = async ({ props }) => markdownResponse(await mcpRecordMarkdown((props as { record: McpRecord }).record));
