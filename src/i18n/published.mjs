// @ts-check
/**
 * Which made languages are published: the ones with a catalog (src/i18n/catalog/<path>.json). Read from the project
 * folder the build runs in, so the layout's hreflang list, the language switch, the sitemap and the pages written
 * after the build all agree on the same list.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MADE_LANGUAGES } from './languages.mjs';

const CATALOGS = join(process.cwd(), 'src', 'i18n', 'catalog');

/** @param {string} path */
const catalogFile = (path) => join(CATALOGS, `${path}.json`);

/** @returns {import('./languages.mjs').SiteLanguage[]} */
export function publishedMadeLanguages() {
  return MADE_LANGUAGES.filter((l) => existsSync(catalogFile(l.path)));
}

/** @param {string} path @returns {Promise<Record<string, string>>} */
export async function loadCatalog(path) {
  return JSON.parse(readFileSync(catalogFile(path), 'utf8'));
}
