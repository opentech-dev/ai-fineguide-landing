/**
 * "What's new" (/changelog/, /changelog/rss.xml, /changelog/index.md): the changes a Fineguide customer can see in the
 * app, one plain sentence each, newest first. Written from the merged features of the app's front end and API
 * (customer-visible only: no internal, infrastructure or admin-only work). `commits` is the audit trail
 * ("frontend:<sha>" / "api:<sha>"), never shown. Add new entries at the top of changelog.json.
 */
import entries from './changelog.json';

export interface ChangeEntry {
  date: string;
  area: string;
  text: string;
  commits: string[];
}

export const CHANGES: ChangeEntry[] = [...(entries as ChangeEntry[])].sort((a, b) => b.date.localeCompare(a.date));

/** A stable anchor for an entry: its date and its first words. */
export const changeId = (e: ChangeEntry): string =>
  `${e.date}-${e.text.toLowerCase().replace(/[^a-z0-9]+/g, '-').split('-').filter(Boolean).slice(0, 6).join('-')}`;

/** Entries by month ("December 2026"), newest first. */
export function changesByMonth(): Array<{ month: string; key: string; items: ChangeEntry[] }> {
  const out = new Map<string, ChangeEntry[]>();
  for (const e of CHANGES) out.set(e.date.slice(0, 7), [...(out.get(e.date.slice(0, 7)) ?? []), e]);
  return [...out.entries()].map(([key, items]) => ({
    key,
    month: new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${key}-15T12:00:00Z`)),
    items,
  }));
}
