#!/usr/bin/env node
// @ts-check
/**
 * `npm run check:jsonld` — the JSON-LD of the built pages (dist/, after `npm run build`) against what Google's
 * rich-results check and the schema.org validator refuse. Exits 1 on an error.
 *
 * Google (developers.google.com/search/docs/appearance/structured-data): a SoftwareApplication / WebApplication /
 * MobileApplication needs `offers.price` AND `aggregateRating` or `review` (we have no ratings of our own, so the site
 * uses Service nodes, src/lib/structured-data.ts); an Offer needs a price; a LocalBusiness needs a name and a
 * PostalAddress; a FAQPage needs Questions with an acceptedAnswer text; a BreadcrumbList needs positions 1…n; dates
 * are ISO 8601; one FAQPage per page. schema.org: properties the vocabulary does not have (`dateRead`) are errors.
 * The Organization's own address stays the Delaware one (owner, 2026-12-11).
 *
 *   --dist <d>   another build folder (default dist)
 *   --langs a,b  only these language folders (default: en (the root), ro, ru)
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { MADE_LANGUAGES } from '../src/i18n/languages.mjs';

const args = process.argv.slice(2);
const at = args.indexOf('--dist');
const dist = at >= 0 ? args[at + 1] : 'dist';
const lAt = args.indexOf('--langs');
const langs = (lAt >= 0 ? args[lAt + 1] : 'en,ro,ru').split(',');

/** Properties used on the site that schema.org does not define (add one here when a validator reports it). */
const NOT_SCHEMA = new Set(['dateRead']);
const APP_TYPES = new Set(['SoftwareApplication', 'WebApplication', 'MobileApplication', 'VideoGame']);
const ISO = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;
const DATE_KEYS = new Set(['datePublished', 'dateModified', 'dateCreated', 'uploadDate', 'startDate', 'endDate']);
// Under the root: the Romanian and Russian folders (checked on their own) and the made languages (copies of English).
const SKIP_DIRS = new Set(['ro', 'ru', '_astro', 'images', 'fonts', ...MADE_LANGUAGES.map((l) => l.path)]);

/** @param {string} dir @param {boolean} root @returns {string[]} */
function pages(dir, root) {
  let out = /** @type {string[]} */ ([]);
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      // The English pages are the root; the Romanian and Russian ones their folders; the made languages are copies.
      if (root && SKIP_DIRS.has(name)) continue;
      out = out.concat(pages(p, false));
    } else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

/** @param {any} n */
const typesOf = (n) => [n?.['@type']].flat().filter(Boolean).map(String);

/** @param {any} v @param {string} path @param {Array<[string, any]>} out */
function walk(v, path, out) {
  if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`, out));
  else if (v && typeof v === 'object') {
    out.push([path, v]);
    for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`, out);
  }
}

/** @param {[string, any][]} nodes @returns {string[]} */
function errors(nodes) {
  const errs = [];
  let faqPages = 0;
  for (const [path, n] of nodes) {
    for (const [k, v] of Object.entries(n)) {
      if (NOT_SCHEMA.has(k)) errs.push(`${path}: "${k}" is not a schema.org property`);
      if (DATE_KEYS.has(k) && (typeof v !== 'string' || !ISO.test(v))) errs.push(`${path}.${k}: not an ISO 8601 date (${JSON.stringify(v)})`);
    }
    for (const t of typesOf(n)) {
      if (APP_TYPES.has(t)) {
        if (!n.aggregateRating && !n.review) errs.push(`${path}: ${t} without aggregateRating or review (Google: required)`);
        if (!n.offers) errs.push(`${path}: ${t} without offers (Google: required)`);
      }
      if (t === 'Offer' && n.price === undefined && !n.priceSpecification) errs.push(`${path}: Offer without price`);
      if (t === 'Offer' && n.price !== undefined && !n.priceCurrency) errs.push(`${path}: Offer without priceCurrency`);
      if (t === 'LocalBusiness' || t.endsWith('Business')) {
        if (!n.name) errs.push(`${path}: ${t} without name`);
        const a = n.address;
        if (!a || !typesOf(a).includes('PostalAddress') || !a.streetAddress || !a.addressLocality || !a.addressCountry) errs.push(`${path}: ${t} without a full PostalAddress`);
      }
      if (t === 'Organization' && n['@id'] === 'https://fineguide.ai/#org' && n.address && n.address.addressCountry !== 'US') {
        errs.push(`${path}: the Organization's address must stay the Delaware one`);
      }
      if (t === 'FAQPage') {
        faqPages++;
        const qs = [n.mainEntity].flat().filter(Boolean);
        if (!qs.length) errs.push(`${path}: FAQPage without questions`);
        qs.forEach((q, i) => {
          if (!typesOf(q).includes('Question') || !q.name || !q.acceptedAnswer?.text) errs.push(`${path}.mainEntity[${i}]: Question without name or acceptedAnswer.text`);
        });
      }
      if (t === 'BreadcrumbList') {
        (n.itemListElement ?? []).forEach((/** @type {any} */ it, /** @type {number} */ i, /** @type {any[]} */ all) => {
          if (it.position !== i + 1) errs.push(`${path}: crumb ${i} has position ${it.position}`);
          if (!it.name) errs.push(`${path}: crumb ${i} without name`);
          if (i < all.length - 1 && !it.item) errs.push(`${path}: crumb ${i} without item`);
        });
      }
      // Google's Dataset: a name and a description of 50 to 5,000 characters (a nested Dataset too); a download of
      // ours must be in the build, or its contentUrl answers 404.
      if (t === 'Dataset') {
        if (!n.name) errs.push(`${path}: Dataset without name`);
        const len = typeof n.description === 'string' ? n.description.length : 0;
        if (len < 50 || len > 5000) errs.push(`${path}: Dataset description must be 50 to 5,000 characters (${len})`);
      }
      if (t === 'DataDownload') {
        if (!n.contentUrl) errs.push(`${path}: DataDownload without contentUrl`);
        else if (String(n.contentUrl).startsWith('https://fineguide.ai/') && !existsSync(join(dist, decodeURI(new URL(n.contentUrl).pathname)))) {
          errs.push(`${path}: DataDownload ${n.contentUrl} is not in the build (404)`);
        }
      }
      if (['Article', 'TechArticle', 'BlogPosting', 'NewsArticle'].includes(t) && !n.headline) errs.push(`${path}: ${t} without headline`);
    }
  }
  if (faqPages > 1) errs.push(`${faqPages} FAQPage nodes on one page (Google reads one)`);
  return errs;
}

let bad = 0;
let count = 0;
for (const lang of langs) {
  const dir = lang === 'en' ? dist : join(dist, lang);
  let files;
  try {
    files = pages(dir, lang === 'en');
  } catch {
    console.error(`[jsonld] no ${dir}: run npm run build first`);
    process.exit(2);
  }
  for (const f of files) {
    count++;
    const html = readFileSync(f, 'utf8');
    /** @type {[string, any][]} */
    const nodes = [];
    const errs = [];
    let i = 0;
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try {
        const data = JSON.parse(m[1]);
        walk(data['@graph'] ?? data, `block${i}`, nodes);
      } catch (e) {
        errs.push(`block${i}: not JSON (${/** @type {Error} */ (e).message})`);
      }
      i++;
    }
    errs.push(...errors(nodes));
    if (errs.length) {
      bad++;
      for (const e of errs) console.log(`[jsonld] ${f.slice(dist.length)} ${e}`);
    }
  }
}
console.log(`[jsonld] ${count} page(s) (${langs.join(', ')}): ${bad} with errors`);
if (bad) process.exitCode = 1;
