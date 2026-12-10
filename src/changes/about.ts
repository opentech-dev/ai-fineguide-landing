/**
 * The words of /changes/about/ (how the weekly source check works), shared by the page and its Markdown copy. The
 * numbers come from the last run (src/data/changes/checks.json).
 */
import { COUNTS, CORRECTIONS_EMAIL, LAST_RUN, SITE, USER_AGENT } from './data';
import { longDate } from '../pseo/site';

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** The little Markdown these paragraphs use: [links](…) and `code`. */
function html(md: string): string {
  return esc(md)
    .replace(/`([^`]+)`/g, '<code class="text-[0.95em] break-all">$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, text: string, href: string) => `<a href="${href}" class="font-semibold text-[var(--color-primary)] hover:underline">${text}</a>`);
}

const n = (k: string): number => COUNTS[k] ?? 0;
const sections: Array<{ h2: string; md: string[] }> = [
  {
    h2: 'What we check',
    md: [
      'Our [alternatives](/alternatives/) and [X vs Y](/vs/) pages, the [Fineguide comparisons](/compare/) and some [industry pages](/industries/) state facts about other products and about rules that apply to businesses. Every such fact links to the official page it comes from, with the date it was read: the vendor’s own pricing, product and help pages, or the regulator’s page.',
      `Every week we read each of those pages again${n('sources') ? ` (${n('sources')} pages on ${n('sites')} sites at the last check)` : ''}. Review sites, forums and news articles are not used as sources and are not checked.`,
    ],
  },
  {
    h2: 'How often, and how we read',
    md: [
      'Once a week, on Monday from 04:00 UTC.',
      `Our reader says who it is on every request, with the user agent \`${USER_AGENT}\`, and nothing else. It reads robots.txt first and leaves alone what it asks automated readers not to read; it asks a site for at most one page per second, or slower when the site’s Crawl-delay says so; and when a site gave an ETag or a Last-Modified date the week before, it asks only whether the page changed.`,
      'It never works around a bot check. A page that answers 401, 403 or 429, or shows a challenge instead of the page, counts as “not readable this week”: nothing is recorded as changed, and the page keeps the date it was last checked.',
    ],
  },
  {
    h2: 'What counts as a change',
    md: [
      'The reader keeps the main text of each page, section by section under its headings, and leaves out menus, footers, cookie banners and scripts. It compares that text line by line with the week before. Dates, times, “3 days ago”, view and review counters and copyright years are ignored, and a line that differs between two reads made a second apart (a rotating quote, a calculator, a test) is not a change.',
      'When a page differs, it is read once more to confirm. A change that only fixes a typo, reorders the page or swaps a promotion is not published.',
    ],
  },
  {
    h2: 'What we publish',
    md: [
      'Each change gets one neutral sentence saying what changed on the page, with the date we noticed it, the company, a link to the page itself and links to our pages that cite it. The sentence states facts only: no opinion and no comparison.',
      'We never repeat a price. When a pricing page changes, the entry says that the company updated its pricing page; the page itself has the details.',
      'The first check, on the day the feed started, only recorded how each page looked. The feed lists changes found after that, and nothing before.',
    ],
  },
  {
    h2: 'What happens to our pages',
    md: [
      'A page of ours that cites a changed page goes on a review list; its facts and the source’s date are updated when it has been reviewed. Pages are never rewritten automatically.',
      'Each of our pages shows a “Facts checked” date: the most recent date on which every source we could read still said what the page says. Next to each source we print the date it was read and, when later, the date it was last checked. A source that turns automated readers away keeps the date it was read.',
    ],
  },
  {
    h2: 'Corrections',
    md: [
      `If an entry about your company is wrong or unclear, write to [${CORRECTIONS_EMAIL}](mailto:${CORRECTIONS_EMAIL}) with the link to the entry. We correct or remove it. To keep our reader away from your site, add a robots.txt rule for \`FineguideFactCheck\`; we will then show only the date each page was read by hand.`,
    ],
  },
];

const lastRunLong = LAST_RUN ? longDate(LAST_RUN) : '';
export const ABOUT = {
  title: 'How Fineguide re-checks the pages it cites, every week',
  description: 'Every Monday Fineguide re-reads the official pages its comparisons cite and records what changed: what is checked, how we read, and how to ask for a correction.',
  answer:
    'Every Monday we re-read the official pages our comparisons cite, as an openly named reader that obeys robots.txt and reads one page a second at most. A page whose main text changed is listed under “What changed” with one neutral sentence and no prices, and our pages that cite it go on a review list.',
  lastRun: LAST_RUN,
  lastRunLong,
  status: LAST_RUN
    ? `Last check ${lastRunLong}: ${n('sources')} pages on ${n('sites')} sites; ${n('read')} read, ${n('unreadable')} not readable that week${n('blocked') || n('robots') ? ` (${[n('blocked') ? `${n('blocked')} turned automated readers away` : '', n('robots') ? `${n('robots')} excluded by robots.txt` : ''].filter(Boolean).join(', ')})` : ''}.`
    : '',
  sections: sections.map((s) => ({ h2: s.h2, paragraphs: s.md.map((md) => ({ md, html: html(md) })) })),
};

/** The page as Markdown, links made whole. */
export function aboutMarkdown(): string {
  const whole = (t: string) => t.replace(/\]\(\/(?!\/)/g, `](${SITE}/`);
  const out = [`# ${ABOUT.title}`, '', `> ${ABOUT.description}`, '', `${SITE}/changes/about/`, '', `**Short answer:** ${ABOUT.answer}`, ''];
  if (ABOUT.status) out.push(ABOUT.status, '');
  for (const s of ABOUT.sections) out.push(`## ${s.h2}`, '', ...s.paragraphs.flatMap((p) => [p.md, '']));
  out.push(`The feed: ${SITE}/changes/ · RSS: ${SITE}/changes/rss.xml`, '');
  return whole(out.join('\n'));
}
