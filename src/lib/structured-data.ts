/**
 * Shared JSON-LD pieces.
 *
 * Fineguide (and each of its modules) is described as a `Service`, not a `SoftwareApplication`. Google's Software App
 * rich result requires a rating or reviews on the node (`aggregateRating` or `review`); the site has neither and must
 * not borrow them from review sites, so every `SoftwareApplication` node failed Google's rich-results validation (the
 * Ahrefs Site Audit of 2026-12-12 flagged 1,680 pages, exactly the pages that carried one). `Service` says the same
 * (a named offer by the Organization, free plan, the page that describes it) and is not a rich-result type, so it
 * validates everywhere. Competitors named on comparison pages are `Service` nodes too, for the same reason.
 *
 * Page dates come from src/data/page-dates.json (scripts/page-dates.mjs): the day a page's route file first landed on
 * `main` and the last day its visible copy changed. Never typed by hand.
 */
import PAGE_DATES from '../data/page-dates.json';

export const SITE = 'https://fineguide.ai';
const ORG = { '@id': `${SITE}/#org` };
const DATES = PAGE_DATES as Record<string, { added: string; changed: string }>;

/** The free plan, as every product node states it. */
const FREE_OFFER = { '@type': 'Offer', price: '0', priceCurrency: 'EUR', description: 'Free plan', url: `${SITE}/pricing/` };

/** Fineguide itself or one of its modules. `id` only for the product as a whole (`${SITE}/#app`). */
export function productLd(o: { name: string; url: string; description?: string; id?: string }): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    ...(o.id ? { '@id': o.id } : {}),
    name: o.name,
    url: o.url,
    ...(o.description ? { description: o.description } : {}),
    provider: ORG,
    areaServed: 'Worldwide',
    offers: FREE_OFFER,
  };
}

/** Fineguide as the whole product, for the home pages and the programmatic pages. */
export const fineguideProductLd = (description?: string) => productLd({ name: 'Fineguide', url: `${SITE}/`, description, id: `${SITE}/#app` });

/**
 * A YouTube video shown on the page (src/components/VideoPlayer.astro), with its chapters as `Clip`s, which is what
 * lets search show its "key moments". The facts are the video's own on YouTube: its title, description, upload day
 * and length; the thumbnail is our copy of its still frame.
 */
export function videoLd(o: {
  id: string;
  name: string;
  description: string;
  /** the day it went up on YouTube, YYYY-MM-DD */
  uploadDate: string;
  /** its length in seconds */
  seconds: number;
  /** our copy of the still frame, a path on this site */
  thumbnail: string;
  chapters?: Array<{ at: number; label: string }>;
}): Record<string, unknown> {
  const watch = `https://www.youtube.com/watch?v=${o.id}`;
  const chapters = o.chapters ?? [];
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: o.name,
    description: o.description,
    thumbnailUrl: [`${SITE}${o.thumbnail}`],
    uploadDate: o.uploadDate,
    duration: `PT${Math.floor(o.seconds / 60)}M${o.seconds % 60}S`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${o.id}`,
    contentUrl: watch,
    publisher: ORG,
    ...(chapters.length
      ? {
          hasPart: chapters.map((c, i) => ({
            '@type': 'Clip',
            name: c.label,
            startOffset: c.at,
            endOffset: chapters[i + 1]?.at ?? o.seconds,
            url: `${watch}&t=${c.at}s`,
          })),
        }
      : {}),
  };
}

/** A short reference to Fineguide inside another node (`about`, `mentions`). */
export const fineguideRef = { '@type': 'Service', '@id': `${SITE}/#app`, name: 'Fineguide', url: `${SITE}/` };

/** Another company's product named on a page (comparisons). */
export const rivalRef = (name: string, url: string) => ({ '@type': 'Service', name, url });

/** A page's canonical address (Astro serves every page as `<path>/`, see Layout.astro). */
export const pageUrl = (pathname: string) => new URL(pathname.endsWith('/') ? pathname : `${pathname}/`, SITE).href;

/** The source file of a page's route: '/ro/crm/' → 'src/pages/ro/crm.astro' (or '…/index.astro'). */
export function routeFile(path: string): string | undefined {
  const p = path.replace(/^\/|\/$/g, '');
  for (const f of [`src/pages/${p}.astro`, `src/pages/${p ? `${p}/` : ''}index.astro`]) if (DATES[f]) return f;
  return undefined;
}

const newest = (days: Array<string | undefined>) => days.filter((d): d is string => !!d).sort().at(-1);

/**
 * datePublished / dateModified for a page: published = the day its route file first landed; modified = the newest of
 * the last change to its copy (`copy`: register keys such as 'src/i18n/ro.ts#crmPage') and any record date the page
 * already states (`floor`, e.g. the day its facts were checked). Empty when the register does not know the page.
 */
export function pageDates(path: string, copy: string[], floor: Array<string | undefined> = []): { datePublished?: string; dateModified?: string } {
  const route = routeFile(path);
  const published = route ? DATES[route].added : undefined;
  const modified = newest([...copy.map((k) => DATES[k]?.changed), ...floor, published]);
  return { ...(published ? { datePublished: published } : {}), ...(modified ? { dateModified: modified } : {}) };
}

/** The page itself, with its dates. `type` is a schema.org WebPage type (WebPage, AboutPage, CollectionPage…). */
export function webPageLd(o: {
  url: string;
  name: string;
  description?: string;
  lang: string;
  dates: { datePublished?: string; dateModified?: string };
  about?: unknown;
  type?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': o.type ?? 'WebPage',
    name: o.name,
    url: o.url,
    ...(o.description ? { description: o.description } : {}),
    inLanguage: o.lang,
    isPartOf: { '@id': `${SITE}/#website` },
    publisher: ORG,
    ...o.dates,
    ...(o.about ? { about: o.about } : {}),
  };
}
