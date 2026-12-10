/**
 * The Voice AI index (fineguide.ai/voice-ai-index/): speech-to-text and text-to-speech measured every day by the
 * FineGuide API (ai-backoffice-api src/modules/voice-index; ai-fineguide-project docs/VOICE-AI-INDEX.md). The site is
 * built from the API's data set: in the image build from `.voice-index.json`, which the Dockerfile ADDs from
 * /api/core/voice-index/data (a new day's data busts the build cache); locally it is fetched (FINEGUIDE_API), or read
 * from VOICE_INDEX_FILE. Unreachable, the index builds empty (the overview says it is collecting) and the build goes on.
 *
 * Which language and provider pages exist is the API's answer (`pages`: seven measured days or more), so the site and
 * the API's IndexNow ping always agree.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Kind = 'stt' | 'tts';
export interface Language { code: string; slug: string; name: string; google: string; googleTts: string }
export interface Model { key: string; kind: Kind; provider: string; model: string; label: string; endpoint: string; streams: boolean; ttsPerDay: number | null }
export interface Result {
  day: string; kind: Kind; language: string; provider: string; model: string; modelUsed: string | null; samples: number;
  failures: number; timeouts: number; errorRate: number | null; errorUnit: 'word' | 'char'; firstMsP50: number | null;
  firstMsP90: number | null; totalMsP50: number | null; totalMsP90: number | null; audioSeconds: number | null;
}
export interface Sample { ref: string; ok: boolean; firstMs?: number; totalMs?: number; hyp?: string; edits?: number; refLen?: number; error?: string }
export interface Clip { id: string; sentenceId: number; seconds: number; gender: string; text: string; sha256: string }
export interface VoiceIndexData {
  firstDay: string | null;
  lastDay: string | null;
  minDaysForPage: number;
  measuredFrom: string;
  roundTripModel: string;
  voices: Record<string, string>;
  testSet: {
    version: string; source: string; sourceUrl: string; paper: string; license: string; licenseUrl: string; attribution: string; clipBaseUrl: string;
    languages: Record<string, { fleurs: string; clips: Clip[]; tts: Array<{ sentenceId: number; text: string }> }>;
  };
  languages: Language[];
  providers: Record<string, { name: string; slug: string; site: string }>;
  models: Model[];
  runs: Array<{ day: string; status: string; note: string | null; testSet: string; startedAt: string; finishedAt: string | null }>;
  results: Result[];
  latest: Array<{ kind: Kind; language: string; model: string; samples: Sample[] }>;
  pages: { languages: Array<{ kind: Kind; language: string; days: number }>; providers: Array<{ provider: string; days: number }> };
}

export const SITE = 'https://fineguide.ai';
export const BASE = '/voice-ai-index/';
const API = (process.env.FINEGUIDE_API ?? 'https://fineguide.ai').replace(/\/$/, '');

const EMPTY: VoiceIndexData = {
  firstDay: null, lastDay: null, minDaysForPage: 7, measuredFrom: '', roundTripModel: '', voices: {},
  testSet: { version: 'v1', source: 'Google FLEURS (test split)', sourceUrl: 'https://huggingface.co/datasets/google/fleurs', paper: 'https://arxiv.org/abs/2205.12446', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', attribution: '', clipBaseUrl: '', languages: {} },
  languages: [], providers: {}, models: [], runs: [], results: [], latest: [], pages: { languages: [], providers: [] },
};

let cache: Promise<VoiceIndexData> | null = null;

async function load(): Promise<VoiceIndexData> {
  const file = process.env.VOICE_INDEX_FILE || (!process.env.FINEGUIDE_API && existsSync(join(process.cwd(), '.voice-index.json')) ? join(process.cwd(), '.voice-index.json') : '');
  try {
    if (file) {
      const d = JSON.parse(readFileSync(file, 'utf8')) as VoiceIndexData;
      console.log(`[voice-index] ${d.results.length} result(s), ${d.pages.languages.length} language page(s) from ${file}`);
      return d;
    }
    const r = await fetch(`${API}/api/core/voice-index/data`, { headers: { 'User-Agent': 'fineguide-landing-build' }, signal: AbortSignal.timeout(30_000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const d = (await r.json()) as VoiceIndexData;
    console.log(`[voice-index] ${d.results.length} result(s), ${d.pages.languages.length} language page(s) from ${API}`);
    return d;
  } catch (e) {
    console.warn(`[voice-index] no data (${(e as Error).message}): the index builds as collecting`);
    return EMPTY;
  }
}

export const voiceIndex = (): Promise<VoiceIndexData> => (cache ??= load());

// ── names and addresses ─────────────────────────────────────────────────────────────────────────────────────────

export const kindSlug = (k: Kind): string => (k === 'stt' ? 'speech-to-text' : 'text-to-speech');
export const kindName = (k: Kind): string => (k === 'stt' ? 'Speech-to-text' : 'Text-to-speech');
export const kindFromSlug = (s: string): Kind | null => (s === 'speech-to-text' ? 'stt' : s === 'text-to-speech' ? 'tts' : null);
export const languagePath = (k: Kind, l: Language): string => `${BASE}${kindSlug(k)}/${l.slug}/`;
export const providerPath = (slug: string): string => `${BASE}provider/${slug}/`;
export const unitName = (u: string): string => (u === 'char' ? 'character error rate (CER)' : 'word error rate (WER)');
export const unitShort = (u: string): string => (u === 'char' ? 'CER' : 'WER');
export const unitOf = (code: string): 'word' | 'char' => (code === 'ja' || code === 'zh' ? 'char' : 'word');

export function modelLabel(d: VoiceIndexData, key: string): string {
  return d.models.find((m) => m.key === key)?.label ?? key;
}

// ── numbers ─────────────────────────────────────────────────────────────────────────────────────────────────────

export const pct = (x: number | null | undefined): string => (x == null ? '–' : `${(x * 100).toFixed(1)}%`);
export const secs = (ms: number | null | undefined): string => (ms == null ? '–' : ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(2)} s`);
export const longDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));

const median = (v: number[]): number | null => {
  const s = v.filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (!s.length) return null;
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const mean = (v: number[]): number | null => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : null);

/** Days before `day` (ISO) by n. */
export const daysBefore = (day: string, n: number): string => new Date(Date.parse(`${day}T00:00:00Z`) - n * 86_400_000).toISOString().slice(0, 10);

/** One model over a window: mean daily error rate, median of daily medians, failures over samples, days measured. */
export function windowStats(rows: Result[]) {
  const samples = rows.reduce((s, r) => s + r.samples, 0);
  const failures = rows.reduce((s, r) => s + r.failures, 0);
  return {
    days: rows.length,
    errorRate: mean(rows.map((r) => r.errorRate).filter((x): x is number => x != null)),
    totalMs: median(rows.map((r) => r.totalMsP50).filter((x): x is number => x != null)),
    firstMs: median(rows.map((r) => r.firstMsP50).filter((x): x is number => x != null)),
    failures,
    samples,
    failureRate: samples ? failures / samples : null,
  };
}

/** A language page's data: the newest day by model (best first), the windows and the history. */
export function languageView(d: VoiceIndexData, kind: Kind, code: string) {
  const rows = d.results.filter((r) => r.kind === kind && r.language === code);
  const last = rows.reduce((m, r) => (r.day > m ? r.day : m), '');
  const today = rows.filter((r) => r.day === last).sort((a, b) => (a.errorRate ?? 9) - (b.errorRate ?? 9) || (a.totalMsP50 ?? 1e9) - (b.totalMsP50 ?? 1e9));
  const models = [...new Set(rows.map((r) => r.model))];
  const window = (n: number) =>
    models
      .map((m) => ({ model: m, ...windowStats(rows.filter((r) => r.model === m && r.day > daysBefore(last, n))) }))
      .sort((a, b) => (a.errorRate ?? 9) - (b.errorRate ?? 9));
  const days = [...new Set(rows.map((r) => r.day))].sort();
  const latest = d.latest.filter((l) => l.kind === kind && l.language === code);
  return { rows, last, today, models, days, w7: window(7), w30: window(30), w90: window(90), latest };
}

/** A provider page's data: its models' newest day in every language, and 30-day windows. */
export function providerView(d: VoiceIndexData, provider: string) {
  const rows = d.results.filter((r) => r.provider === provider);
  const last = rows.reduce((m, r) => (r.day > m ? r.day : m), '');
  const models = d.models.filter((m) => m.provider === provider && rows.some((r) => r.model === m.key));
  return {
    rows,
    last,
    models: models.map((m) => {
      const own = rows.filter((r) => r.model === m.key);
      return {
        model: m,
        languages: d.languages
          .map((l) => {
            const lr = own.filter((r) => r.language === l.code);
            const t = lr.find((r) => r.day === last) ?? null;
            return { language: l, today: t, w30: windowStats(lr.filter((r) => r.day > daysBefore(last, 30))) };
          })
          .filter((x) => x.today || x.w30.days),
      };
    }),
  };
}

// ── charts (inline SVG, no script; each point has its value as a tooltip) ─────────────────────────────────────

/** Fixed series colors, by model (identity follows the model on every page, never its rank). */
const PALETTE = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
export function colorOf(d: VoiceIndexData, key: string): string {
  const m = d.models.find((x) => x.key === key);
  const same = d.models.filter((x) => x.kind === m?.kind);
  return PALETTE[Math.max(0, same.findIndex((x) => x.key === key)) % PALETTE.length];
}

export interface ChartSeries { key: string; label: string; color: string; points: Array<{ day: string; value: number | null }> }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A line chart over days: one line per series, a 0-based y axis, five gridlines. */
export function lineChart(series: ChartSeries[], opts: { days: string[]; format: (v: number) => string; title: string }): string {
  const W = 760, H = 300, L = 64, R = 16, T = 16, B = 40;
  const days = opts.days;
  const all = series.flatMap((s) => s.points.map((p) => p.value)).filter((v): v is number => v != null);
  if (!days.length || !all.length) return '';
  // A round top for the axis: 1, 2, 2.5 or 5 times a power of ten, just above the highest value.
  const raw = Math.max(...all) * 1.05 || 1;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const max = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((m) => m >= raw)!;
  const x = (i: number) => L + (days.length === 1 ? (W - L - R) / 2 : (i * (W - L - R)) / (days.length - 1));
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = max * f;
    return `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e5e7eb" stroke-width="1"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="#666">${esc(opts.format(v))}</text>`;
  });
  const ticks = days
    .map((d, i) => ({ d, i }))
    .filter(({ i }) => days.length <= 8 || i % Math.ceil(days.length / 8) === 0 || i === days.length - 1)
    .map(({ d, i }) => `<text x="${x(i)}" y="${H - 14}" text-anchor="middle" font-size="12" fill="#666">${d.slice(5)}</text>`);
  const lines = series.map((s) => {
    const pts = s.points.map((p) => ({ i: days.indexOf(p.day), v: p.value })).filter((p) => p.i >= 0 && p.v != null) as Array<{ i: number; v: number }>;
    const path = pts.map((p, j) => `${j ? 'L' : 'M'}${x(p.i).toFixed(1)},${y(p.v).toFixed(1)}`).join('');
    const dots = pts.map((p) => `<circle cx="${x(p.i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4" fill="${s.color}" stroke="#fff" stroke-width="2"><title>${esc(`${s.label}, ${days[p.i]}: ${opts.format(p.v)}`)}</title></circle>`);
    return `<g>${pts.length > 1 ? `<path d="${path}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` : ''}${dots.join('')}</g>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title)}" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">${grid.join('')}${ticks.join('')}${lines.join('')}</svg>`;
}

/** Series for one measure of a language page over its last n days. */
export function historySeries(d: VoiceIndexData, rows: Result[], last: string, n: number, measure: 'errorRate' | 'totalMsP50') {
  const from = daysBefore(last, n);
  const inWin = rows.filter((r) => r.day > from);
  const days = [...new Set(inWin.map((r) => r.day))].sort();
  const series: ChartSeries[] = [...new Set(inWin.map((r) => r.model))].map((key) => ({
    key,
    label: modelLabel(d, key),
    color: colorOf(d, key),
    points: inWin.filter((r) => r.model === key).map((r) => ({ day: r.day, value: measure === 'errorRate' ? (r.errorRate == null ? null : r.errorRate * 100) : r.totalMsP50 })),
  }));
  return { days, series };
}

// ── downloads ───────────────────────────────────────────────────────────────────────────────────────────────────

export const CSV_COLUMNS: Array<keyof Result> = ['day', 'kind', 'language', 'provider', 'model', 'modelUsed', 'samples', 'failures', 'timeouts', 'errorRate', 'errorUnit', 'firstMsP50', 'firstMsP90', 'totalMsP50', 'totalMsP90', 'audioSeconds'];

export function resultsCsv(d: VoiceIndexData): string {
  const cell = (v: unknown) => {
    const s = v == null ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [CSV_COLUMNS.join(','), ...d.results.map((r) => CSV_COLUMNS.map((c) => cell(r[c])).join(','))].join('\n') + '\n';
}

export const DOWNLOADS = {
  csv: `${BASE}data/voice-ai-index-results.csv`,
  json: `${BASE}data/voice-ai-index.json`,
};
