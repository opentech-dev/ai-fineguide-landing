// /voice-ai-index/data/voice-ai-index-results.csv and voice-ai-index.json — the downloads (CC BY 4.0), written once
// the index has a published page.
import type { APIRoute, GetStaticPaths } from 'astro';
import { resultsCsv, voiceIndex } from '../../../pseo/voice-index/data';

export const getStaticPaths: GetStaticPaths = async () => {
  const d = await voiceIndex();
  return d.pages.languages.length ? [{ params: { file: 'voice-ai-index-results.csv' } }, { params: { file: 'voice-ai-index.json' } }] : [];
};

export const GET: APIRoute = async ({ params }) => {
  const d = await voiceIndex();
  if (params.file === 'voice-ai-index-results.csv') {
    return new Response(resultsCsv(d), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
  }
  const { runs, ...rest } = d;
  const body = {
    name: 'Fineguide Voice AI index',
    url: 'https://fineguide.ai/voice-ai-index/',
    license: 'CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/): credit "Fineguide Voice AI index" and Google FLEURS',
    method: 'https://fineguide.ai/voice-ai-index/method/',
    ...rest,
    runs: runs.map((r) => ({ day: r.day, status: r.status, note: r.note })),
  };
  return new Response(JSON.stringify(body, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
