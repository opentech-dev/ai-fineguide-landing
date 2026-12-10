// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import llmsFull from './src/integrations/llms-full.mjs';
import translatePages from './src/integrations/translate-pages.mjs';
import pseoLlms from './src/integrations/pseo-llms.mjs';
import voiceIndexLlms from './src/integrations/voice-index-llms.mjs';

// https://astro.build/config
export default defineConfig({
  // Canonical + hreflang + og:url in Layout.astro all resolve against this.
  // Without it Astro.site is undefined and those tags silently emit nothing.
  site: 'https://fineguide.ai',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ro'],
    routing: { prefixDefaultLocale: false },
  },
  // /llms-full.txt, written from the built pages after the build (src/integrations/llms-full.mjs).
  // The languages made from the English pages (src/i18n/languages.mjs), written after the build from their catalogs.
  // The programmatic pages and "What's new" are added to llms.txt first (src/integrations/pseo-llms.mjs), then the
  // Voice AI index (src/integrations/voice-index-llms.mjs).
  integrations: [pseoLlms(), voiceIndexLlms(), llmsFull(), translatePages()],
  vite: {
    plugins: [tailwindcss()]
  }
});