// /changes/about/index.md — how the weekly source check works, as Markdown (src/changes/about.ts).
import type { APIRoute } from 'astro';
import { aboutMarkdown } from '../../../changes/about';
import { markdownResponse } from '../../../pseo/markdown';

export const GET: APIRoute = () => markdownResponse(aboutMarkdown());
