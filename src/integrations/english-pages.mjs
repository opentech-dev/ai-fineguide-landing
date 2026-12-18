// @ts-check
/** The built English pages that the made languages are written from (shared by the build step and the scripts). */
import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { MADE_PREFIXES } from '../i18n/languages.mjs';
import { isEnglishOnly } from '../pseo/config.mjs';

/** Folders under dist/ that are not English site pages. */
const NOT_ENGLISH = new Set(['ro', 'ru', 'blog', '_astro', 'images', 'fonts', 'help', ...MADE_PREFIXES]);

/**
 * Every English site page in a built dist/, as its address ('/', '/crm/', '/compare/hubspot/'), less the English-only
 * ones (src/pseo/config.mjs: the programmatic pages, their hubs, /changelog/), which get no made-language copy.
 * @param {string} dist
 * @returns {Promise<string[]>}
 */
export async function englishPages(dist) {
  /** @type {string[]} */
  const out = [];
  /** @param {string} dir @param {string} path */
  const walk = async (dir, path) => {
    if (existsSync(join(dir, 'index.html')) && !isEnglishOnly(path)) out.push(path);
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      if (path === '/' && NOT_ENGLISH.has(e.name)) continue;
      await walk(join(dir, e.name), `${path}${e.name}/`);
    }
  };
  await walk(dist, '/');
  return out.sort();
}

/** The legal pages: a made language says on them that the English text is the one that counts. */
export const LEGAL_PAGES = new Set(['/privacy-policy/', '/terms-of-service/', '/data-deletion/', '/delete-account/']);
