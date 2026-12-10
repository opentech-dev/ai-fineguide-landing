// /voice-ai-index/method/index.md — the method as Markdown.
import type { APIRoute } from 'astro';
import { voiceIndex } from '../../../pseo/voice-index/data';
import { markdownResponse, methodMarkdown } from '../../../pseo/voice-index/markdown';

export const GET: APIRoute = async () => markdownResponse(methodMarkdown(await voiceIndex()));
