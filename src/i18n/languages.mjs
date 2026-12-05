// @ts-check
/**
 * Every language fineguide.ai is published in.
 *
 * English, Romanian and Russian are written in the source (src/i18n/en.ts, ro.ts, ru.ts and the pages under
 * src/pages/ro/ and src/pages/ru/). The other languages are made from the built English pages after the build
 * (src/integrations/translate-pages.mjs): each English page's text is looked up in that language's catalog
 * (src/i18n/catalog/<path>.json) and the page is written again under /<path>/. A sentence the catalog does not
 * have yet stays in English and is named in the build log, so a new English sentence never breaks a build.
 *
 * `path` is the address prefix (lowercase), `tag` the BCP 47 tag for <html lang> and hreflang, `og` the Open Graph
 * locale, `name` the language's own name for the language switch.
 */

/** @typedef {{ path: string, tag: string, og: string, name: string }} SiteLanguage */

/** @type {SiteLanguage[]} The languages written in the source. */
export const SOURCE_LANGUAGES = [
  { path: 'en', tag: 'en', og: 'en_US', name: 'English' },
  { path: 'ro', tag: 'ro', og: 'ro_RO', name: 'Română' },
  { path: 'ru', tag: 'ru', og: 'ru_RU', name: 'Русский' },
];

/** @type {SiteLanguage[]} The languages made from the English pages at build time. */
export const MADE_LANGUAGES = [
  { path: 'es', tag: 'es', og: 'es_ES', name: 'Español' },
  // One Portuguese for every reader (owner, 2026-12-05): Brazilian wording, offered as plain Portuguese, at /pt/.
  { path: 'pt', tag: 'pt', og: 'pt_BR', name: 'Português' },
  { path: 'fr', tag: 'fr', og: 'fr_FR', name: 'Français' },
  { path: 'de', tag: 'de', og: 'de_DE', name: 'Deutsch' },
  { path: 'it', tag: 'it', og: 'it_IT', name: 'Italiano' },
  { path: 'pl', tag: 'pl', og: 'pl_PL', name: 'Polski' },
  { path: 'uk', tag: 'uk', og: 'uk_UA', name: 'Українська' },
  { path: 'tr', tag: 'tr', og: 'tr_TR', name: 'Türkçe' },
  { path: 'cs', tag: 'cs', og: 'cs_CZ', name: 'Čeština' },
  { path: 'zh-cn', tag: 'zh-CN', og: 'zh_CN', name: '简体中文' },
  { path: 'zh-tw', tag: 'zh-TW', og: 'zh_TW', name: '繁體中文' },
  { path: 'ja', tag: 'ja', og: 'ja_JP', name: '日本語' },
  { path: 'ko', tag: 'ko', og: 'ko_KR', name: '한국어' },
  { path: 'vi', tag: 'vi', og: 'vi_VN', name: 'Tiếng Việt' },
  { path: 'th', tag: 'th', og: 'th_TH', name: 'ไทย' },
  { path: 'id', tag: 'id', og: 'id_ID', name: 'Bahasa Indonesia' },
];

/** @type {SiteLanguage[]} All of them, in the order the language switch lists them. */
export const SITE_LANGUAGES = [...SOURCE_LANGUAGES, ...MADE_LANGUAGES];

/** The address prefixes of the made languages, for a regular expression. */
export const MADE_PREFIXES = MADE_LANGUAGES.map((l) => l.path);
