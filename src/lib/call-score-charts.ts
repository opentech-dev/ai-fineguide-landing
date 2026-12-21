/**
 * The free call score result's charts, drawn as the Voice QA call page draws them (ai-workspace,
 * modules/voiceqa/components/VoiceQaCharts.tsx): the score in a ring, the customer's mood over the call, the
 * satisfaction gauge, the rule outcomes donut and the talk share. Same colours and bands, plain SVG and DOM, no
 * library. Every value is a number the page already read (src/lib/call-score.mjs); text goes in as text.
 */
import { gradeOf, staffShare, toneOf } from './call-score.mjs';

const NS = 'http://www.w3.org/2000/svg';

/** The app's colours: strokes and fills, and the darker text beside them. */
export const COLOR = {
  good: '#10b981',
  fair: '#f59e0b',
  poor: '#ef4444',
  goodText: '#059669',
  fairText: '#d97706',
  poorText: '#dc2626',
  track: '#f1f5f9',
  needle: '#334155',
  staff: '#6366f1',
  customer: '#cbd5e1',
  line: '#7c3aed',
  bandHappy: '#ecfdf5',
  bandNeutral: '#fffbeb',
  bandUnhappy: '#fef2f2',
} as const;

type Tone = 'good' | 'fair' | 'poor';
const stroke = (t: Tone) => COLOR[t];
export const textColor = (t: Tone) => COLOR[`${t}Text` as const];

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, children: SVGElement[] = []) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  el.append(...children);
  return el;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text?: string, style?: Partial<CSSStyleDeclaration>) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  if (style) Object.assign(e.style, style);
  return e;
}

/** A coloured dot and a label with its figure, as the app's chart legends. */
function legend(items: { color: string; label: string; value: string }[]) {
  const row = el('div', 'mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1');
  for (const it of items) {
    const item = el('span', 'inline-flex items-center gap-1.5 text-sm text-[var(--color-muted)]');
    item.append(el('span', 'inline-block h-2.5 w-2.5 rounded-full', undefined, { background: it.color }));
    item.append(document.createTextNode(`${it.label} `));
    item.append(el('span', 'font-semibold tabular-nums text-[var(--color-foreground)]', it.value));
    row.append(item);
  }
  return row;
}

/**
 * The score in a ring: the arc as long as the score, coloured by the app's bands, the figure inside. The arc grows
 * from nothing once the ring is on the page (`grow`).
 */
export function scoreRing(score: number, outOf: string) {
  const { tone } = gradeOf(score);
  const width = 10;
  const r = 50 - width / 2;
  const c = 2 * Math.PI * r;
  const arc = svg('circle', {
    cx: 50,
    cy: 50,
    r,
    fill: 'none',
    stroke: stroke(tone),
    'stroke-width': width,
    'stroke-linecap': 'round',
    'stroke-dasharray': c,
    'stroke-dashoffset': c,
    class: 'cs-ring-arc',
  });
  const ring = svg('svg', { viewBox: '0 0 100 100', class: 'h-full w-full', 'aria-hidden': 'true' }, [
    svg('g', { transform: 'rotate(-90 50 50)' }, [
      svg('circle', { cx: 50, cy: 50, r, fill: 'none', stroke: COLOR.track, 'stroke-width': width }),
      arc,
    ]),
  ]);
  const box = el('div', 'relative h-32 w-32 shrink-0');
  const inside = el('div', 'absolute inset-0 flex flex-col items-center justify-center');
  inside.append(
    el('span', 'font-[var(--font-display)] text-4xl font-bold leading-none tabular-nums', String(score), { color: textColor(tone) }),
    el('span', 'mt-1 text-xs font-medium text-[var(--color-muted)]', outOf),
  );
  box.append(ring, inside);
  const grow = () => arc.setAttribute('stroke-dashoffset', String(c * (1 - score / 100)));
  return { node: box, grow };
}

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}
function gaugeArc(cx: number, cy: number, r: number, a1: number, a2: number) {
  const p1 = polar(cx, cy, r, a1);
  const p2 = polar(cx, cy, r, a2);
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 1 ${p2.x} ${p2.y}`;
}

/** Satisfaction out of 10: a needle over red, amber and green, the figure under it. */
export function satisfactionGauge(value: number) {
  const v = Math.max(0, Math.min(10, value));
  const frac = v / 10;
  const needle = polar(50, 50, 35, 180 * (1 - frac));
  const tone: Tone = frac >= 0.7 ? 'good' : frac >= 0.4 ? 'fair' : 'poor';
  const box = el('div', 'flex flex-col items-center');
  box.append(
    svg('svg', { viewBox: '0 0 100 58', width: 150, 'aria-hidden': 'true' }, [
      svg('path', { d: gaugeArc(50, 50, 40, 177, 123), fill: 'none', stroke: COLOR.poor, 'stroke-width': 9 }),
      svg('path', { d: gaugeArc(50, 50, 40, 117, 63), fill: 'none', stroke: COLOR.fair, 'stroke-width': 9 }),
      svg('path', { d: gaugeArc(50, 50, 40, 57, 3), fill: 'none', stroke: COLOR.good, 'stroke-width': 9 }),
      svg('line', { x1: 50, y1: 50, x2: needle.x, y2: needle.y, stroke: COLOR.needle, 'stroke-width': 2.5, 'stroke-linecap': 'round' }),
      svg('circle', { cx: 50, cy: 50, r: 3.5, fill: COLOR.needle }),
    ]),
  );
  const figure = el('div', 'mt-1 font-[var(--font-display)] text-3xl font-bold tabular-nums', Number.isInteger(v) ? String(v) : v.toFixed(1), {
    color: textColor(tone),
  });
  figure.append(el('span', 'text-lg font-medium text-[var(--color-muted)]', '/10'));
  box.append(figure);
  return box;
}

/** How many rules passed, partly passed and failed, as a donut with the count inside. */
export function outcomesDonut(
  counts: { pass: number; partial: number; fail: number },
  words: { pass: string; partial: string; fail: string; rules: string },
) {
  const total = counts.pass + counts.partial + counts.fail;
  const width = 14;
  const r = 50 - width / 2;
  const c = 2 * Math.PI * r;
  const segs = [
    { v: counts.pass, color: COLOR.good, label: words.pass },
    { v: counts.partial, color: COLOR.fair, label: words.partial },
    { v: counts.fail, color: COLOR.poor, label: words.fail },
  ];
  const arcs: SVGElement[] = [svg('circle', { cx: 50, cy: 50, r, fill: 'none', stroke: COLOR.track, 'stroke-width': width })];
  let at = 0;
  for (const s of segs) {
    if (s.v <= 0 || total <= 0) continue;
    const dash = (s.v / total) * c;
    arcs.push(
      svg('circle', {
        cx: 50,
        cy: 50,
        r,
        fill: 'none',
        stroke: s.color,
        'stroke-width': width,
        'stroke-dasharray': `${dash} ${c - dash}`,
        'stroke-dashoffset': -at,
      }),
    );
    at += dash;
  }
  const ring = el('div', 'relative h-[7.5rem] w-[7.5rem]');
  ring.append(svg('svg', { viewBox: '0 0 100 100', class: 'h-full w-full', 'aria-hidden': 'true' }, [svg('g', { transform: 'rotate(-90 50 50)' }, arcs)]));
  const inside = el('div', 'absolute inset-0 flex flex-col items-center justify-center');
  inside.append(
    el('span', 'font-[var(--font-display)] text-3xl font-bold leading-none tabular-nums text-[var(--color-foreground)]', String(total)),
    el('span', 'text-xs text-[var(--color-muted)]', words.rules),
  );
  ring.append(inside);
  const box = el('div', 'flex flex-col items-center');
  box.append(ring, legend(segs.map((s) => ({ color: s.color, label: s.label, value: String(s.v) }))));
  return box;
}

function piePoint(r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180; // 0° at the top, clockwise
  return { x: 50 + r * Math.cos(rad), y: 50 + r * Math.sin(rad) };
}

/** The staff member's and the customer's share of the words, as a pie. */
export function talkPie(talk: { staff: number; customer: number }, words: { staff: string; customer: string; words: string }) {
  const share = staffShare(talk);
  const total = talk.staff + talk.customer;
  const split = (talk.staff / total) * 360;
  const r = 48;
  const wedge = (a0: number, a1: number, fill: string) => {
    const p0 = piePoint(r, a0);
    const p1 = piePoint(r, a1);
    return svg('path', { d: `M 50 50 L ${p0.x} ${p0.y} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1.x} ${p1.y} Z`, fill });
  };
  const box = el('div', 'flex flex-col items-center');
  box.append(
    svg('svg', { viewBox: '0 0 100 100', width: 120, height: 120, 'aria-hidden': 'true' }, [wedge(0, split, COLOR.staff), wedge(split, 360, COLOR.customer)]),
    legend([
      { color: COLOR.staff, label: words.staff, value: `${share}%` },
      { color: COLOR.customer, label: words.customer, value: `${100 - share}%` },
    ]),
    el('p', 'mt-1 text-sm tabular-nums text-[var(--color-muted)]', `${talk.staff.toLocaleString('en')} vs ${talk.customer.toLocaleString('en')} ${words.words}`),
  );
  return box;
}

/** Tone -1..1 to a height on the plot, 0 at the top, as the app's axis runs from -1.25 to 1.25. */
const yOf = (v: number) => ((1.25 - v) / 2.5) * 100;

/**
 * The customer's tone across the call: the happy, neutral and unhappy bands, a dashed line at neutral, the line
 * with its points coloured by where each falls, and 😊 😐 😞 down the side. The plot stretches to the width it is
 * given; its points and line keep their size.
 */
export function moodFlow(mood: number[], label: string) {
  const n = mood.length;
  const xOf = (i: number) => (n === 1 ? 50 : 1.5 + (i / (n - 1)) * 97);
  const pts = mood.map((v, i) => `${xOf(i)},${yOf(v)}`);
  const gradient = `cs-flow-fill-${Math.random().toString(36).slice(2, 8)}`;
  const band = (from: number, to: number, fill: string) => svg('rect', { x: 0, y: yOf(to), width: 100, height: yOf(from) - yOf(to), fill });

  const plot = el('div', 'relative h-44 flex-1 min-w-0');
  plot.setAttribute('role', 'img');
  plot.setAttribute('aria-label', label);
  plot.append(
    svg('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', class: 'absolute inset-0 h-full w-full', 'aria-hidden': 'true' }, [
      svg('defs', {}, [
        svg('linearGradient', { id: gradient, x1: 0, y1: 0, x2: 0, y2: 1 }, [
          svg('stop', { offset: '0%', 'stop-color': COLOR.line, 'stop-opacity': 0.16 }),
          svg('stop', { offset: '100%', 'stop-color': COLOR.line, 'stop-opacity': 0 }),
        ]),
      ]),
      band(0.333, 1, COLOR.bandHappy),
      band(-0.333, 0.333, COLOR.bandNeutral),
      band(-1, -0.333, COLOR.bandUnhappy),
      ...(n > 1
        ? [
            svg('path', { d: `M ${pts.join(' L ')} L ${xOf(n - 1)},100 L ${xOf(0)},100 Z`, fill: `url(#${gradient})` }),
            svg('polyline', {
              points: pts.join(' '),
              fill: 'none',
              stroke: COLOR.line,
              'stroke-width': 2.5,
              'stroke-linejoin': 'round',
              'stroke-linecap': 'round',
              'vector-effect': 'non-scaling-stroke',
            }),
          ]
        : []),
    ]),
  );
  // Neutral, dashed: an element rather than an SVG line, so the dashes keep their length at any width.
  plot.append(el('div', 'absolute inset-x-0 border-t border-dashed', undefined, { top: `${yOf(0)}%`, borderColor: COLOR.customer }));
  for (let i = 0; i < n; i++) {
    const tone = toneOf(mood[i]);
    plot.append(
      el('span', 'absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full', undefined, {
        left: `${xOf(i)}%`,
        top: `${yOf(mood[i])}%`,
        background: tone === 'positive' ? COLOR.good : tone === 'negative' ? COLOR.poor : COLOR.fair,
        boxShadow: '0 0 0 1.5px #fff',
      }),
    );
  }

  const faces = el('div', 'relative h-44 w-7 shrink-0');
  faces.setAttribute('aria-hidden', 'true');
  for (const [v, face] of [
    [0.675, '😊'],
    [0, '😐'],
    [-0.675, '😞'],
  ] as const) {
    faces.append(el('span', 'absolute left-0 -translate-y-1/2 text-base leading-none', face, { top: `${yOf(v)}%` }));
  }
  const box = el('div', 'flex gap-2');
  box.append(faces, plot);
  return box;
}

export const moodFace = (m: 'positive' | 'neutral' | 'negative') => (m === 'positive' ? '😊' : m === 'negative' ? '😞' : '😐');
