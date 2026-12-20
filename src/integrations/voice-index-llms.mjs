// @ts-check
/**
 * Adds the Voice AI index (src/pseo/voice-index/) to the built llms.txt: the overview, the method and every published
 * language and provider page, each with its Markdown copy. The list is read from the built sitemap
 * (/sitemaps/voice-ai-index.xml), so llms.txt names exactly the pages that were built. Runs before llms-full.txt is
 * written from llms.txt (astro.config.mjs lists it before llmsFull).
 */
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://fineguide.ai';
const words = (/** @type {string} */ s) => s.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

/** @param {string} path */
function describe(path) {
  const p = path.replace(/^\/voice-ai-index\//, '').replace(/\/$/, '').split('/');
  if (!p[0]) return 'Overview: speech-to-text and text-to-speech leaderboards by language, latest runs, downloads (CSV/JSON, CC BY 4.0)';
  if (p[0] === 'method') return 'Method: the FLEURS test set, timing points, WER/CER normalisation, what is not measured';
  if (p[0] === 'provider') return `${words(p[1]).replace('Elevenlabs', 'ElevenLabs').replace('Assemblyai', 'AssemblyAI').replace('Openai', 'OpenAI')}: every model in every language`;
  return `${words(p[1])} ${p[0].replace(/-/g, ' ')}: results by model, 30- and 90-day history, sample transcripts`;
}

/** @param {URL} dir @param {{ info: (s: string) => void }} log */
export async function addVoiceIndexToLlms(dir, log) {
  const root = fileURLToPath(dir);
  const file = join(root, 'llms.txt');
  const map = join(root, 'sitemaps', 'voice-ai-index.xml');
  if (!existsSync(file) || !existsSync(map)) return;
  const paths = [...(await readFile(map, 'utf8')).matchAll(/<loc>https:\/\/fineguide\.ai([^<]+)<\/loc>/g)].map((m) => m[1]);
  const out = [
    '',
    '## Voice AI index',
    '',
    'Speech-to-text and text-to-speech APIs measured every day by Fineguide on the same open test set (Google FLEURS) in 12 languages: word/character error rates, time to first result and to the whole answer, failures. Data under CC BY 4.0. Every page is also Markdown at its address followed by `index.md`.',
    '',
    ...paths.map((p) => `- [${describe(p)}](${SITE}${p}): Markdown ${SITE}${p}index.md`),
  ];
  const text = (await readFile(file, 'utf8')).trimEnd();
  await writeFile(file, `${text}\n${out.join('\n')}\n`);
  log.info(`llms.txt: ${paths.length} Voice AI index page(s) listed`);
}

/** @returns {import('astro').AstroIntegration} */
export default function voiceIndexLlms() {
  return {
    name: 'voice-index-llms',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        await addVoiceIndexToLlms(dir, logger);
      },
    },
  };
}
