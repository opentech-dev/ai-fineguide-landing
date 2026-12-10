// @ts-check
/** ISO weeks for the "What changed" digests (/changes/week/<yyyy>-w<ww>/), shared by the pages and the post-deploy pings. */

/** The ISO week of a date: "2026-12-14" → "2026-w51". @param {string} iso */
export function isoWeek(iso) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7) + 3);
  const year = d.getUTCFullYear();
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const week = 1 + Math.round(((d.getTime() - jan4.getTime()) / 86400e3 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7);
  return `${year}-w${String(week).padStart(2, '0')}`;
}

/** The Monday and Sunday of an ISO week. @param {string} week @returns {[string, string]} */
export function weekRange(week) {
  const [y, w] = week.split('-w').map(Number);
  const jan4 = new Date(Date.UTC(y, 0, 4));
  const monday = new Date(jan4.getTime() - ((jan4.getUTCDay() + 6) % 7) * 86400e3 + (w - 1) * 7 * 86400e3);
  const sunday = new Date(monday.getTime() + 6 * 86400e3);
  return [monday.toISOString().slice(0, 10), sunday.toISOString().slice(0, 10)];
}
