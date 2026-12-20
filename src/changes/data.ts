/**
 * The weekly source check as the site shows it (scripts/changes/check.mjs writes the data):
 *
 * - src/data/changes/checks.json: per cited address, the last date its page still said the same ("checked") and this
 *   week's status; the date of the last run;
 * - src/data/changes/events.json: the changes found, one neutral sentence each, newest first;
 * - src/data/pseo/_review.json: the pages of ours whose cited source changed, until someone updates them.
 *
 * Used by the "What changed" pages (/changes/…), the programmatic pages' "Facts checked" line and per-source dates,
 * the footer and hub links (shown only once there is a change), the sitemap and llms.txt.
 */
import checksData from '../data/changes/checks.json';
import eventsData from '../data/changes/events.json';
import reviewData from '../data/pseo/_review.json';
import { COMPARE_PAGES, COMPETITORS } from '../data/compare';
import { pseoRecords, listName, type PseoRecord } from '../pseo/site';
import { isoWeek, weekRange } from './week.mjs';

export { isoWeek, weekRange };

export const SITE = 'https://fineguide.ai';
export const USER_AGENT = 'FineguideFactCheck/1.0 (+https://fineguide.ai/changes/about/)';
export const CORRECTIONS_EMAIL = 'ops@fineguide.ai';

export interface SourceCheck {
  checked?: string;
  status: string;
  since?: string;
}
export interface ChangeEvent {
  id: string;
  date: string;
  company: string;
  companySlug: string;
  url: string;
  title: string;
  summary: string;
  sections: string[];
  pricing: boolean;
}
interface ReviewItem {
  path: string;
  source: string;
  kind: 'changed' | 'gone';
  date: string;
}

const checks = checksData as { lastRun: string | null; baseline: string | null; counts: Record<string, number>; sources: Record<string, SourceCheck> };
export const LAST_RUN: string | null = checks.lastRun;
export const COUNTS = checks.counts ?? {};
export const EVENTS: ChangeEvent[] = [...(eventsData as ChangeEvent[])].sort((a, b) => b.date.localeCompare(a.date) || a.company.localeCompare(b.company));
const REVIEW = (reviewData as { items: ReviewItem[] }).items ?? [];

/** Whether the feed has anything to show: links to it stay hidden until then. */
export const HAS_CHANGES = EVENTS.length > 0;

// ── per page: "Facts checked" ──────────────────────────────────────────────────────────────────────────────────────
export interface SourceFacts {
  /** The last date the source's page still said the same, when later than the date the page was written from it. */
  checked?: string;
  /** The source changed since the page was written and the page is under review. */
  review?: string;
  /** The source cannot be read by a script (bot check, robots.txt): only the date it was read by hand applies. */
  unreadable: boolean;
}

/**
 * The page's "Facts checked" date and, per source, what to print next to "read <date>". The page-level date is the
 * oldest of its sources' dates (a source under review counts with the date it was read, not checked), over the
 * sources the weekly check can read at all: every fact on the page was confirmed on or after it.
 */
export function factsOf(r: { path: string; sources?: Array<{ url: string; read: string }> }): { checked: string | null; open: number; perSource: SourceFacts[] } {
  const sources = r.sources ?? [];
  const perSource: SourceFacts[] = [];
  const dates: string[] = [];
  let open = 0;
  for (const s of sources) {
    const c = checks.sources?.[s.url];
    const review = REVIEW.find((x) => x.source === s.url && x.path === r.path);
    if (review) open++;
    const readable = !!c?.checked;
    perSource.push({ checked: !review && c?.checked && c.checked > s.read ? c.checked : undefined, review: review?.date, unreadable: !readable });
    if (readable) dates.push(review ? s.read : (c!.checked! > s.read ? c!.checked! : s.read));
  }
  return { checked: dates.length ? dates.sort()[0] : null, open, perSource };
}

// ── the feed ───────────────────────────────────────────────────────────────────────────────────────────────────────
export interface CitingPage {
  path: string;
  label: string;
}

/** The pages of ours that cite an address: programmatic pages (published ones) and the Fineguide comparisons. */
export async function pagesCiting(url: string): Promise<CitingPage[]> {
  const out: CitingPage[] = [];
  for (const r of await pseoRecords()) if (r.sources?.some((s) => s.url === url)) out.push({ path: r.path, label: listName(r) });
  for (const p of COMPARE_PAGES) {
    if (p.competitors.some((id) => COMPETITORS[id]?.sources.some((s) => s.url === url))) out.push({ path: `/compare/${p.slug}/`, label: `Fineguide vs ${p.label.en}` });
  }
  return out;
}

/** The pages of ours about a company: every page citing one of its addresses that changed, plus the rest citing it. */
export async function pagesAboutCompany(slug: string, urls: string[]): Promise<CitingPage[]> {
  const seen = new Map<string, CitingPage>();
  for (const u of urls) for (const p of await pagesCiting(u)) seen.set(p.path, p);
  return [...seen.values()].sort((a, b) => a.label.localeCompare(b.label));
}

export interface Company {
  slug: string;
  name: string;
  events: ChangeEvent[];
}
/** Companies with at least one recorded change, by name. */
export function companies(): Company[] {
  const m = new Map<string, Company>();
  for (const e of EVENTS) {
    const c = m.get(e.companySlug) ?? { slug: e.companySlug, name: e.company, events: [] };
    c.events.push(e);
    m.set(e.companySlug, c);
  }
  return [...m.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export interface Week {
  week: string;
  events: ChangeEvent[];
}
/** Weeks with at least one change, newest first. */
export function weeks(): Week[] {
  const m = new Map<string, ChangeEvent[]>();
  for (const e of EVENTS) m.set(isoWeek(e.date), [...(m.get(isoWeek(e.date)) ?? []), e]);
  return [...m.entries()].map(([week, events]) => ({ week, events })).sort((a, b) => b.week.localeCompare(a.week));
}

/** "10 Dec 2026". */
export const shortDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));
/** "Week 51, 2026 (14–20 December)". */
export function weekLabel(week: string): string {
  const [from, to] = weekRange(week);
  const f = new Date(`${from}T12:00:00Z`);
  const t = new Date(`${to}T12:00:00Z`);
  const day = (d: Date) => d.getUTCDate();
  const month = (d: Date) => new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' }).format(d);
  const span = f.getUTCMonth() === t.getUTCMonth() ? `${day(f)}–${day(t)} ${month(t)}` : `${day(f)} ${month(f)} – ${day(t)} ${month(t)}`;
  return `Week ${Number(week.split('-w')[1])}, ${week.split('-w')[0]} (${span})`;
}

/** The page's own words for a citing record, used in llms.txt and Markdown. */
export const recordLabel = (r: PseoRecord): string => listName(r);
