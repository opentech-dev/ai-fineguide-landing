// /voice-ai-index/index.md — the overview as Markdown (src/pseo/voice-index/markdown.ts).
import type { APIRoute } from 'astro';
import { voiceIndex } from '../../pseo/voice-index/data';
import { markdownResponse, overviewMarkdown } from '../../pseo/voice-index/markdown';

export const GET: APIRoute = async () => markdownResponse(overviewMarkdown(await voiceIndex()));
