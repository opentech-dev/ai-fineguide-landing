/**
 * The Voice AI index pages as Markdown (`<page>/index.md`, and for `Accept: text/markdown`; apache/fineguide.conf
 * serves them noindex with the page as canonical): the same numbers and words as the HTML page.
 */
import {
  BASE, DOWNLOADS, SITE, kindName, languagePath, languageView, longDate, modelLabel, pct, providerPath, providerView, secs, unitOf, unitShort,
  type Kind, type Language, type VoiceIndexData,
} from './data';
import { languageAnswer, languageFaq, languageTitle, methodSections, providerAnswer, publishedLanguages, publishedProviders } from './content';

const cell = (s: unknown) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n+/g, ' ');
const table = (cols: string[], rows: unknown[][]) => [`| ${cols.map(cell).join(' | ')} |`, `| ${cols.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');
const whole = (t: string) => t.replace(/\]\(\/(?!\/)/g, `](${SITE}/`);
const footer = (d: VoiceIndexData) => [
  '## Data and method',
  '',
  `- Method: ${SITE}${BASE}method/`,
  `- Every daily result (CSV, CC BY 4.0): ${SITE}${DOWNLOADS.csv}`,
  `- Results, test set and newest transcripts (JSON): ${SITE}${DOWNLOADS.json}`,
  `- Test material: ${d.testSet.attribution || 'Google FLEURS, CC BY 4.0'}`,
  '',
].join('\n');

export function languageMarkdown(d: VoiceIndexData, kind: Kind, l: Language): string {
  const v = languageView(d, kind, l.code);
  const unit = unitShort(unitOf(l.code));
  const out = [
    `# ${languageTitle(kind, l)}`,
    '',
    `Fineguide Voice AI index · measured ${v.last} · ${SITE}${languagePath(kind, l)}`,
    '',
    `**Short answer:** ${languageAnswer(d, kind, l)}`,
    '',
    `## Results on ${longDate(v.last)}`,
    '',
    table(['#', kind === 'stt' ? 'Model' : 'Voice engine', kind === 'stt' ? unit : `Round-trip ${unit}`, kind === 'stt' ? 'First text p50' : 'First audio p50', 'Total p50', 'Total p90', 'Failed / timed out', 'Samples'],
      v.today.map((r, i) => [i + 1, `${modelLabel(d, r.model)}${r.modelUsed ? ` (reported: ${r.modelUsed})` : ''}`, pct(r.errorRate), secs(r.firstMsP50), secs(r.totalMsP50), secs(r.totalMsP90), `${r.failures} / ${r.timeouts}`, r.samples])),
    '',
    `## Over time (${v.days.length} days measured since ${v.days[0]})`,
    '',
    table(['Model', `${unit} 7 days`, `${unit} 30 days`, `${unit} 90 days`, 'Total p50, 30 days', 'Failed, 30 days'],
      v.w30.map((w) => [modelLabel(d, w.model), pct(v.w7.find((x) => x.model === w.model)?.errorRate), pct(w.errorRate), pct(v.w90.find((x) => x.model === w.model)?.errorRate), secs(w.totalMs), `${w.failures} of ${w.samples}`])),
    '',
    '### Daily error rate, last 30 days',
    '',
    table(['Day', ...v.models.map((m) => modelLabel(d, m))], v.days.slice(-30).map((day) => [day, ...v.models.map((m) => pct(v.rows.find((r) => r.day === day && r.model === m)?.errorRate))])),
    '',
    '## Questions people ask',
    '',
    ...languageFaq(d, kind, l).flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    footer(d),
    '## More',
    '',
    ...publishedLanguages(d, kind).filter((x) => x.code !== l.code).map((x) => `- [${x.name} ${kindName(kind).toLowerCase()}](${SITE}${languagePath(kind, x)})`),
    ...publishedProviders(d).map((p) => `- [${p.name} in every language](${SITE}${p.path})`),
    `- [Voice AI index overview](${SITE}${BASE})`,
    '',
  ];
  return whole(out.join('\n'));
}

export function providerMarkdown(d: VoiceIndexData, provider: string): string {
  const v = providerView(d, provider);
  const info = d.providers[provider];
  const out = [`# ${info.name} in the Voice AI index`, '', `Fineguide Voice AI index · measured ${v.last} · ${SITE}${providerPath(info.slug)}`, '', `**Short answer:** ${providerAnswer(d, provider)}`, ''];
  for (const m of v.models) {
    out.push(`## ${m.model.label}: ${kindName(m.model.kind).toLowerCase()} (\`${m.model.model}\`)`, '',
      table(['Language', 'Error rate, newest day', 'First result p50', 'Total p50', 'Error rate, 30 days', 'Failed, 30 days'],
        m.languages.map((x) => [`${x.language.name} (${unitShort(unitOf(x.language.code))})`, pct(x.today?.errorRate), secs(x.today?.firstMsP50), secs(x.today?.totalMsP50), pct(x.w30.errorRate), `${x.w30.failures} of ${x.w30.samples}`])), '');
  }
  out.push(footer(d), `${info.name}'s site: ${info.site}. The index publishes no prices.`, '');
  return whole(out.join('\n'));
}

export function methodMarkdown(d: VoiceIndexData): string {
  return whole([`# How the Voice AI index is measured`, '', `${SITE}${BASE}method/`, '', ...methodSections(d).flatMap((s) => [`## ${s.h2}`, '', s.md, ''])].join('\n'));
}

export function overviewMarkdown(d: VoiceIndexData): string {
  const out = [`# Voice AI index: speech-to-text and text-to-speech, measured every day`, '', `${SITE}${BASE}`, ''];
  if (!d.pages.languages.length) {
    out.push(d.firstDay ? `Collecting since ${longDate(d.firstDay)}: a language's page appears once it has ${d.minDaysForPage} measured days.` : 'Collecting: the first run is at 03:00 UTC.', '');
  }
  for (const kind of ['stt', 'tts'] as Kind[]) {
    const langs = publishedLanguages(d, kind);
    if (!langs.length) continue;
    const models = d.models.filter((m) => m.kind === kind);
    out.push(`## ${kindName(kind)}: newest error rate by language`, '',
      table(['Language', ...models.map((m) => m.label)], langs.map((l) => {
        const v = languageView(d, kind, l.code);
        return [`[${l.name}](${SITE}${languagePath(kind, l)}) (${unitShort(unitOf(l.code))}, ${v.last})`, ...models.map((m) => pct(v.today.find((r) => r.model === m.key)?.errorRate))];
      })), '');
  }
  out.push('## Latest runs', '', ...[...d.runs].reverse().slice(0, 10).map((r) => `- ${r.day}: ${r.status}${r.note ? ` (${r.note})` : ''}`), '');
  out.push(footer(d));
  return whole(out.join('\n'));
}

export const markdownResponse = (text: string): Response => new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
