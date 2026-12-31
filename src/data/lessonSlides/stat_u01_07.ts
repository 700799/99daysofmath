import type { LessonSlide, SlideBank } from './types';
import type { SlideArt } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, axes, bars, balancePoint, boxPlot, brace, circle, dot, dotPlot, draws, fades, flow, histogram, line, path, pie, polygon, rect, sortedRow, text } from '../slideArt';
import type { Range } from '../slideArt';

// AP Statistics slide decks, units 1-7: describing data, center and spread,
// the normal model, regression, sampling, experiments, and probability rules.
// Every data set drawn here is the one the matching lesson works, so the deck
// and the lesson say the same numbers.

const f = (n: number) => (Math.round(n * 100) / 100).toString();
const sgn = (n: number) => f(n).replace('-', '−');

/** Extra labels laid over a ready-made figure. */
const add = (a: SlideArt, extra: string): SlideArt => ({ ...a, svg: a.svg.replace('</svg>', `${extra}</svg>`) });

type Shape = (t: number) => number;
const SYM: Shape = (t) => Math.exp(-0.5 * ((t - 0.5) / 0.16) ** 2);
const RIGHT_TAIL: Shape = (t) => t ** 1.4 * Math.exp(-9 * t);
const LEFT_TAIL: Shape = (t) => RIGHT_TAIL(1 - t);
/** The outline of a pile of data, filled, standing on `base`. */
function pile(x: number, w: number, base: number, shape: Shape, tall: number, col: string): string {
  const h = Array.from({ length: 101 }, (_, i) => shape(i / 100));
  const top = Math.max(...h);
  return path(`M ${f(x)} ${base} ${h.map((v, i) => `L ${f(x + (i / 100) * w)} ${f(base - (v / top) * tall)}`).join(' ')} L ${f(x + w)} ${base} Z`, col, 2.6, `${col}33`);
}
/** Where the true mean and median of that shape fall, from 0 to 1. */
function middle(shape: Shape): { mean: number; median: number } {
  const n = 2000, h = Array.from({ length: n }, (_, i) => shape((i + 0.5) / n));
  const total = h.reduce((a, v) => a + v, 0);
  let run = 0, median = 0;
  for (let i = 0; i < n && run < total / 2; i++) { run += h[i]; median = (i + 0.5) / n; }
  return { mean: h.reduce((a, v, i) => a + (v * (i + 0.5)) / n, 0) / total, median };
}

/** The correlation of a list of points, so a label never claims an r the picture does not have. */
function corr(pts: [number, number][]): number {
  const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  const s = (g: (p: [number, number]) => number) => pts.reduce((a, p) => a + g(p), 0);
  return s((p) => (p[0] - mx) * (p[1] - my)) / Math.sqrt(s((p) => (p[0] - mx) ** 2) * s((p) => (p[1] - my) ** 2));
}
/** A small scatterplot with no numbers on it; points are given on a 0 to 10 square. */
function mini(x: number, y: number, s: number, pts: [number, number][], col: string): string {
  return line(x, y, x, y + s, INK, 1.8) + line(x, y + s, x + s, y + s, INK, 1.8) + pts.map(([a, b]) => dot(x + (a / 10) * s, y + s - (b / 10) * s, 4, col)).join('');
}
const TIGHT_UP: [number, number][] = [[1, 1.8], [2, 1.7], [3, 3.9], [4, 3.4], [5, 5.9], [6, 5.3], [7, 7.8], [8, 7.1], [9, 9.3]];
const LOOSE_UP: [number, number][] = [[1, 3.5], [2, 1.5], [3, 6], [4, 2.8], [5, 7.8], [6, 3.6], [7, 8.4], [8, 5], [9, 7.2]];
const TIGHT_DOWN: [number, number][] = [[1, 8.9], [2, 8.2], [3, 6.8], [4, 6.5], [5, 4.9], [6, 4.4], [7, 2.8], [8, 2.5], [9, 1.1]];

/**
 * A normal curve over a baseline marked at μ ± 1σ, 2σ, 3σ, with an optional
 * shaded region under it and dashed marks at the values a question names.
 */
function normalFig(o: {
  mu: number;
  sigma: number;
  shade?: [number, number];
  shadeColor?: string;
  shadeLabel?: { text: string; at: number; y?: number };
  shade2?: { range: [number, number]; color: string; text: string; at: number; y?: number };
  marks?: { at: number; label: string; color?: string }[];
  tickText?: (k: number) => string;
  title?: string;
  caption?: string;
  alt: string;
}): SlideArt {
  const { mu, sigma } = o;
  const lo = mu - 3.6 * sigma, hi = mu + 3.6 * sigma;
  const x0 = 36, x1 = W - 36, base = 196, peakH = 118;
  const X = (v: number) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  const pdf = (v: number) => Math.exp(-0.5 * ((v - mu) / sigma) ** 2);
  const Y = (v: number) => base - peakH * pdf(v);
  let b = o.title ? text(W / 2, 28, o.title, { size: 13, fill: VIO }) : '';
  b += line(x0 - 10, base, x1 + 10, base, INK, 1.8);
  const col = o.shadeColor ?? SKY;
  for (const [range, tint] of [[o.shade, col], [o.shade2?.range, o.shade2?.color ?? col]] as [[number, number] | undefined, string][]) {
    if (!range) continue;
    const a = Math.max(lo, Math.min(...range));
    const z = Math.min(hi, Math.max(...range));
    const n = 60;
    let d = `M ${f(X(a))} ${f(base)}`;
    for (let i = 0; i <= n; i++) {
      const v = a + ((z - a) * i) / n;
      d += ` L ${f(X(v))} ${f(Y(v))}`;
    }
    d += ` L ${f(X(z))} ${f(base)} Z`;
    b += fades(path(d, tint, 1.5, `${tint}55`), 0.3);
  }
  const n = 120;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const v = lo + ((hi - lo) * i) / n;
    d += `${i ? ' L' : 'M'} ${f(X(v))} ${f(Y(v))}`;
  }
  b += draws(path(d, AMB, 2.8), 700);
  for (let k = -3; k <= 3; k++) {
    const v = mu + k * sigma;
    b += line(X(v), base - 4, X(v), base + 4, INK, 1.4, undefined, 0.55);
    b += text(X(v), base + 18, o.tickText ? o.tickText(k) : sgn(v), { size: 10, op: 0.7 });
  }
  for (const m of o.marks ?? []) {
    const mc = m.color ?? ROSE;
    b += line(X(m.at), base, X(m.at), Y(m.at), mc, 2, '5 4');
    b += text(X(m.at), base + 38, m.label, { size: 13, fill: mc });
  }
  if (o.shadeLabel) b += text(X(o.shadeLabel.at), o.shadeLabel.y ?? 172, o.shadeLabel.text, { size: 14, fill: col });
  if (o.shade2) b += text(X(o.shade2.at), o.shade2.y ?? 172, o.shade2.text, { size: 14, fill: o.shade2.color });
  return art(o.alt, b, o.caption);
}

/** A scatterplot, optionally with a fitted line and one residual drawn in. */
function scatterFig(
  pts: { x: number; y: number }[],
  o: {
    range: Range;
    ticks: { x: number[]; y: number[] };
    fit?: { a: number; b: number; label: string; at: [number, number]; anchor?: 'start' | 'middle' | 'end' };
    resid?: { x: number; y: number; label: string };
    mean?: { x: number; y: number; label: string; anchor?: 'start' | 'middle' | 'end'; dx?: number; dy?: number; hollow?: boolean };
    xLabel?: string;
    yLabel?: string;
    title?: string;
    caption?: string;
    alt: string;
  },
): SlideArt {
  const ax = axes(o.range, { ticks: o.ticks, grid: true, pad: 36, xLabel: o.xLabel, yLabel: o.yLabel });
  let b = (o.title ? text(W / 2, 18, o.title, { size: 12, fill: VIO }) : '') + ax.body;
  if (o.fit) {
    b += draws(ax.curve((x) => o.fit!.a + o.fit!.b * x, SKY, 2.6), 600, 0.2);
    b += text(ax.X(o.fit.at[0]), ax.Y(o.fit.at[1]), o.fit.label, { size: 12, fill: SKY, anchor: o.fit.anchor ?? 'middle' });
  }
  pts.forEach((p, i) => {
    b += fades(dot(ax.X(p.x), ax.Y(p.y), 5.5, AMB), 0.15 + i * 0.08);
  });
  if (o.resid && o.fit) {
    const yhat = o.fit.a + o.fit.b * o.resid.x;
    b += line(ax.X(o.resid.x), ax.Y(o.resid.y), ax.X(o.resid.x), ax.Y(yhat), ROSE, 3);
    b += dot(ax.X(o.resid.x), ax.Y(o.resid.y), 6, ROSE);
    b += text(ax.X(o.resid.x) + 10, (ax.Y(o.resid.y) + ax.Y(yhat)) / 2 + 8, o.resid.label, { size: 13, fill: ROSE, anchor: 'start' });
  }
  if (o.mean) {
    const m = o.mean;
    b += m.hollow ? `<circle cx="${f(ax.X(m.x))}" cy="${f(ax.Y(m.y))}" r="6" fill="none" stroke="${ROSE}" stroke-width="2.4"/>` : dot(ax.X(m.x), ax.Y(m.y), 6, EMR);
    b += text(ax.X(m.x) + (m.dx ?? 10), ax.Y(m.y) + (m.dy ?? 18), m.label, { size: 11, fill: m.hollow ? ROSE : EMR, anchor: m.anchor ?? 'start' });
  }
  return art(o.alt, b, o.caption);
}

/** A cumulative relative frequency graph with the three quartiles traced across and down. */
function cumulativeFig(pts: [number, number][], o: { title: string; caption: string; alt: string }): SlideArt {
  const ax = axes({ x: [0, 32], y: [0, 1.05] }, {
    ticks: { x: [5, 10, 15, 20, 25, 30], y: [0.25, 0.5, 0.75, 1] }, grid: true, pad: 40, xLabel: 'minutes', yLabel: 'proportion at or below',
    tickText: (v, axis) => (axis === 'y' ? v.toFixed(2) : String(v)),
  });
  let b = text(W / 2, 16, o.title, { size: 12, fill: VIO }) + ax.body;
  b += draws(path(pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${f(ax.X(x))} ${f(ax.Y(y))}`).join(' '), AMB, 2.8), 600);
  for (const [x, y] of pts.filter(([, q]) => q === 0.25 || q === 0.5 || q === 0.75)) {
    b += line(ax.X(0), ax.Y(y), ax.X(x), ax.Y(y), ROSE, 1.8, '5 4') + line(ax.X(x), ax.Y(y), ax.X(x), ax.Y(0), ROSE, 1.8, '5 4');
    b += dot(ax.X(x), ax.Y(y), 5, ROSE);
  }
  return art(o.alt, b, o.caption);
}

/** The study data with a sixth, influential point: the line before it and after it. */
function influenceFig(o: { title: string; caption: string; alt: string }): SlideArt {
  const ax = axes({ x: [0, 11], y: [50, 100] }, { ticks: { x: [2, 4, 6, 8, 10], y: [60, 70, 80, 90] }, grid: true, pad: 40, xLabel: 'hours', yLabel: 'score' });
  let b = text(W / 2, 16, o.title, { size: 12, fill: VIO }) + ax.body;
  b += ax.curve((x) => 51.5 + 7.5 * x, SKY, 2.2, '6 5') + ax.curve((x) => 70.6557 + 0.4426 * x, EMR, 2.8);
  for (const p of STUDY) b += dot(ax.X(p.x), ax.Y(p.y), 5.5, AMB);
  b += dot(ax.X(10), ax.Y(65), 6.5, ROSE) + text(ax.X(10) - 11, ax.Y(65) + 4, '(10, 65)', { size: 11, fill: ROSE, anchor: 'end' });
  b += text(ax.X(6.6), ax.Y(94), 'five students', { size: 11, fill: SKY, anchor: 'start' });
  b += text(ax.X(8.6), ax.Y(78), 'all six', { size: 11, fill: EMR });
  return art(o.alt, b, o.caption);
}

/** Two overlapping circles with the count in each region. */
function vennFig(o: { A: string; B: string; onlyA: string; both: string; onlyB: string; neither?: string; title?: string; caption?: string; alt: string }): SlideArt {
  const cy = 142, r = 68;
  let b = o.title ? text(W / 2, 26, o.title, { size: 13, fill: VIO }) : '';
  b += rect(52, 44, 296, 196, INK, 'none', 1.4, 8);
  b += fades(`<circle cx="162" cy="${cy}" r="${r}" fill="${SKY}33" stroke="${SKY}" stroke-width="2.4"/>`, 0.1);
  b += fades(`<circle cx="238" cy="${cy}" r="${r}" fill="${AMB}33" stroke="${AMB}" stroke-width="2.4"/>`, 0.25);
  b += text(136, 62, o.A, { size: 13, fill: SKY });
  b += text(264, 62, o.B, { size: 13, fill: AMB });
  b += text(124, cy + 6, o.onlyA, { size: 16, fill: SKY });
  b += text(200, cy + 6, o.both, { size: 16, fill: VIO });
  b += text(276, cy + 6, o.onlyB, { size: 16, fill: AMB });
  if (o.neither) b += text(304, 228, o.neither, { size: 11, op: 0.7 });
  return art(o.alt, b, o.caption);
}

/** A two-stage tree: two first branches, each splitting in two, with the end products. */
function treeFig(o: { first: [string, string]; second: [[string, string], [string, string]]; ends: [string, string, string, string]; hot?: number[]; title?: string; caption?: string; alt: string }): SlideArt {
  let b = o.title ? text(W / 2, 28, o.title, { size: 13, fill: VIO }) : '';
  const root: [number, number] = [40, 130];
  const L1: [number, number][] = [[150, 80], [150, 180]];
  const L2: [number, number][] = [[270, 50], [270, 110], [270, 150], [270, 210]];
  const seg = (p: [number, number], q: [number, number], col: string, delay: number) =>
    draws(line(p[0], p[1], q[0], q[1], col, 2.2), 140, delay);
  b += seg(root, L1[0], SKY, 0) + seg(root, L1[1], SKY, 0);
  b += text(88, 90, o.first[0], { size: 13, fill: SKY });
  b += text(88, 180, o.first[1], { size: 13, fill: SKY });
  b += seg(L1[0], L2[0], AMB, 0.4) + seg(L1[0], L2[1], AMB, 0.4) + seg(L1[1], L2[2], AMB, 0.4) + seg(L1[1], L2[3], AMB, 0.4);
  b += text(207, 55, o.second[0][0], { size: 13, fill: AMB });
  b += text(207, 111, o.second[0][1], { size: 13, fill: AMB });
  b += text(207, 155, o.second[1][0], { size: 13, fill: AMB });
  b += text(207, 211, o.second[1][1], { size: 13, fill: AMB });
  b += dot(root[0], root[1], 5, INK);
  for (const p of L1) b += dot(p[0], p[1], 4.5, SKY);
  L2.forEach((p, i) => {
    const hot = o.hot?.includes(i);
    b += dot(p[0], p[1], 4.5, hot ? ROSE : AMB);
    b += fades(text(284, p[1] + 4, o.ends[i], { size: 13, fill: hot ? ROSE : INK, anchor: 'start', op: hot ? undefined : 0.75 }), 0.9);
  });
  return art(o.alt, b, o.caption);
}

/** The 36 outcomes of two dice, with the ones in an event shaded. */
function diceGrid(hot: (first: number, second: number) => boolean, o: { title?: string; caption?: string; alt: string; note?: string }): SlideArt {
  const s = 27, gx = 124, gy = 62;
  let b = o.title ? text(W / 2, 28, o.title, { size: 13, fill: VIO }) : '';
  b += text(gx + 3 * s, 41, 'second die', { size: 12 });
  b += text(94, gy + 3 * s + 4, 'first die', { size: 12, anchor: 'end' });
  let count = 0;
  for (let c = 1; c <= 6; c++) b += text(gx + (c - 0.5) * s, gy - 8, String(c), { size: 10, op: 0.7 });
  for (let r = 1; r <= 6; r++) {
    b += text(gx - 8, gy + (r - 0.5) * s + 4, String(r), { size: 10, op: 0.7, anchor: 'end' });
    for (let c = 1; c <= 6; c++) {
      const h = hot(r, c);
      if (h) count++;
      b += fades(rect(gx + (c - 1) * s, gy + (r - 1) * s, s, s, h ? ROSE : INK, h ? `${ROSE}66` : 'none', h ? 2 : 1, 3), 0.02 * (r * 6 + c));
    }
  }
  b += text(gx + 3 * s, 248, o.note ?? `${count} of 36 outcomes shaded`, { size: 12, fill: ROSE });
  return art(o.alt, b, o.caption);
}

/** A population drawn as a grid of dots, with the chosen individuals marked. */
function popGrid(
  n: number,
  cols: number,
  picked: number[],
  o: { numbered?: boolean; rowLabels?: string[]; colors?: Record<number, string>; title?: string; caption?: string; alt: string; note?: string },
): SlideArt {
  const rows = Math.ceil(n / cols);
  const dx = o.numbered ? 35 : 26, dy = Math.min(o.numbered ? 40 : 34, 150 / Math.max(1, rows - 1));
  const x0 = (W - (cols - 1) * dx) / 2 + (o.numbered ? 0 : 10), y0 = o.numbered ? 60 : 72;
  let b = o.title ? text(W / 2, 28, o.title, { size: 13, fill: VIO }) : '';
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    const x = x0 + c * dx, y = y0 + r * dy;
    const label = i + 1;
    const hot = picked.includes(label);
    const col = o.colors?.[label] ?? (hot ? ROSE : INK);
    b += fades(hot ? dot(x, y, o.numbered ? 15 : 9, col) : `<circle cx="${f(x)}" cy="${f(y)}" r="${o.numbered ? 14 : 7}" fill="none" stroke="${INK}" stroke-width="1.6" opacity="0.5"/>`, 0.02 * i);
    if (o.numbered) b += text(x, y + 4.5, String(label).padStart(2, '0'), { size: 13, fill: hot ? '#0b1020' : INK });
  }
  (o.rowLabels ?? []).forEach((t, r) => {
    b += text(x0 - 20, y0 + r * dy + 5, t, { size: 14, anchor: 'end' });
  });
  if (o.note) b += text(W / 2, 244, o.note, { size: 13, fill: ROSE });
  return art(o.alt, b, o.caption);
}

// ---------------- STAT-1 — Describing categorical and quantitative data ----------------
const STAT_1: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Pictures that tell the truth about data',
    body: 'Twenty students named a favorite lunch. A picture makes the counts easy to compare. Today you will pick the right graph for each kind of data, read it, and describe its shape in plain words.',
    art: add(
      bars([{ name: 'students', vals: [8, 6, 4, 2], color: SKY }], { labels: ['pizza', 'tacos', 'salad', 'other'], title: 'Favorite lunch of 20 students', caption: 'Each bar is as tall as its count: 8 + 6 + 4 + 2 = 20.' }),
      [8, 6, 4, 2].map((v, i) => text(59 + i * 82.5, 206 - (148 * v) / 8 - 7, String(v), { size: 16, fill: SKY })).join(''),
    ),
  },
  {
    kind: 'concept',
    head: 'Two kinds of variables',
    body: 'A CATEGORICAL variable sorts people into groups, like eye color. A QUANTITATIVE variable is a number you can average, like height. A zip code looks like a number, but it is only a label, so it is categorical.',
    why: 'Arithmetic only makes sense on numbers that measure an amount. Adding 2 siblings and 3 siblings gives 5 siblings, a real quantity, but adding two zip codes gives a number that names no place at all. Asking whether the average would mean anything tests exactly this.',
    compare: {
      cols: [
        { title: 'Categorical', lines: ['Names a group', 'Eye color, lunch, zip code', 'Count how many in each group'], tone: 'accent' },
        { title: 'Quantitative', lines: ['Measures an amount', 'Height, commute, siblings', 'Averaging makes sense'], tone: 'ok' },
      ],
      note: 'Ask: would the AVERAGE mean anything? If not, the variable is categorical, even if it is written with digits.',
    },
  },
  {
    kind: 'concept',
    head: 'Categorical data: counts and percents',
    body: 'Categorical data lives in a frequency table, a bar graph, or a pie chart. The RELATIVE FREQUENCY of a group is its count divided by the total. Pizza is 8 of 20 students: 8 ÷ 20 = 0.40, or 40% of the class.',
    why: 'A raw count means little until you know the total: 8 out of 20 is a big share, but 8 out of 2,000 is tiny. Dividing by the total puts every group on the same scale of parts of one whole, which is why all the shares must add up to 1.',
    formula: {
      tex: '\\text{relative frequency} = \\frac{\\text{count}}{\\text{total}} = \\frac{8}{20} = 0.40',
      note: 'Every group\'s relative frequency adds to 1 — the whole pie.',
      parts: [
        { sym: '8', means: 'how many chose pizza', tone: 'accent' },
        { sym: '20', means: 'everyone who was asked', tone: 'ok' },
        { sym: '0.40', means: '40% — the size of the pizza slice', tone: 'warn' },
      ],
    },
    art: pie([{ label: 'pizza', part: 8 }, { label: 'tacos', part: 6 }, { label: 'salad', part: 4 }, { label: 'other', part: 2 }], { title: 'The same 20 lunches as a pie', caption: '8 + 6 + 4 + 2 = 20, so 40% + 30% + 20% + 10% = 100%.' }),
  },
  {
    kind: 'concept',
    head: 'Quantitative data: dot plots and histograms',
    body: 'Quantitative data goes on a number line. A DOT PLOT puts one dot over the line for each value. A HISTOGRAM groups the values into equal intervals and draws one bar for each.',
    why: 'A number line shows how far apart values are, which a list of categories cannot. Stacking dots over it shows where the data pile up, where they thin out and where there are gaps. That picture is the shape. A stemplot does the same with digits: with tens as stems, 2 | 3 stands for 23.',
    art: dotPlot([0, 1, 2, 3, 4], [4, 6, 3, 1, 1], { title: 'Pets owned by 15 students', unit: 'number of pets', caption: 'Count the dots: 4 + 6 + 3 + 1 + 1 = 15 students. The tallest stack is at 1 pet.' }),
  },
  {
    kind: 'concept',
    head: 'Describe it with SOCS',
    art: art(
      'Three data piles: one symmetric, one with a long tail to the right called skewed right, and one with a long tail to the left called skewed left',
      pile(14, 112, 150, SYM, 90, EMR) + pile(144, 112, 150, RIGHT_TAIL, 90, AMB) + pile(274, 112, 150, LEFT_TAIL, 90, ROSE) +
        line(8, 150, 392, 150, INK, 2) +
        text(70, 178, 'symmetric', { size: 15, fill: EMR }) + text(200, 178, 'skewed right', { size: 15, fill: AMB }) + text(330, 178, 'skewed left', { size: 15, fill: ROSE }) +
        arrow(206, 200, 252, 200, AMB, 2.4) + text(200, 224, 'tail on the right', { size: 13 }) + arrow(324, 200, 278, 200, ROSE, 2.4) + text(330, 224, 'tail on the left', { size: 13 }) + text(70, 204, 'both sides match', { size: 13 }),
      'Shape is the first thing to say.',
    ),
    body: 'SOCS is a checklist: Shape, Outliers, Center, Spread. Start with the shape. It can be symmetric or skewed. It can also have one peak (unimodal), two peaks (bimodal), or be flat (uniform).',
    why: 'Two data sets can share the same mean and still look nothing alike, so one number is never enough. SOCS forces four questions, what pattern, anything odd, what is typical and how much do values vary, so the description captures the whole distribution and not just one piece of it.',
    compare: {
      cols: [
        { title: 'Symmetric', lines: ['Mirror image around the middle', 'Mean ≈ median'], tone: 'ok' },
        { title: 'Skewed right', lines: ['Long tail toward HIGH values', 'Mean > median'], tone: 'warn' },
        { title: 'Skewed left', lines: ['Long tail toward LOW values', 'Mean < median'], tone: 'bad' },
      ],
      note: 'Shape first, then outliers, then a number for center and a number for spread.',
    },
  },
  {
    kind: 'concept',
    head: 'Skew is named for the tail',
    art: (() => {
      const m = middle(RIGHT_TAIL), X = (t: number) => 34 + t * 336;
      return art('A data pile that is tall on the left with a long thin tail to the right. The median is marked near the tall part and the mean is marked further right, toward the tail',
        pile(34, 336, 186, RIGHT_TAIL, 124, AMB) + line(24, 186, 380, 186, INK, 2) +
          line(X(m.median), 186, X(m.median), 52, EMR, 2.8, '6 4') + text(X(m.median) + 2, 42, 'median', { size: 15, fill: EMR }) + line(X(m.mean), 186, X(m.mean), 74, ROSE, 2.8, '6 4') + text(X(m.mean) + 6, 84, 'mean', { size: 15, fill: ROSE, anchor: 'start' }) +
          arrow(232, 136, 330, 162, AMB, 2.6) + text(240, 126, 'the long thin tail', { size: 15, fill: AMB, anchor: 'start' }) + text(34, 210, 'low values', { size: 13, anchor: 'start' }) + text(370, 210, 'high values', { size: 13, anchor: 'end' }),
        'The mean leans toward the tail. The median stays with the pile.');
    })(),
    body: 'Look for the TAIL, the long thin side, not the tall side. A tail on the right means skewed RIGHT. The tail also pulls the mean toward it, so here the mean usually sits above the median.',
    why: 'The mean is the balance point of the data, so a few far-out values in the tail act like a long lever and drag it toward them. The median only counts positions, so it stays with the bulk. Try 1, 2, 3, 4, 100: the mean is 22 but the median is still 3.',
    formula: {
      tex: '\\text{skewed right:}\\quad \\bar{x} > \\text{median}',
      note: 'The mean chases the tail; the median stays put with the pile.',
      parts: [
        { sym: '\\text{tail}', means: 'the thin stretched-out side of the graph', tone: 'warn' },
        { sym: '\\bar{x}', means: 'the mean, pulled toward the tail', tone: 'bad' },
        { sym: '\\text{median}', means: 'the middle value, which barely moves', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'example',
    head: 'Classify three variables',
    body: 'Number of siblings, eye color, zip code. For each one, decide whether it is categorical or quantitative.\nThe test is simple: ask whether averaging the values would mean anything.',
    steps: {
      steps: [
        { tex: '\\text{siblings: an average such as } 2.3 \\text{ makes sense}', text: 'Number of siblings is a count, and an average like 2.3 siblings per family has a real meaning. It measures an amount, so it is quantitative.' },
        { text: 'Eye color only sorts people into named groups such as brown or blue. You cannot add or average colors, so the variable is categorical.' },
        { tex: '\\text{the average of } 90210 \\text{ and } 10001 \\text{ means nothing}', text: 'A zip code is written with digits, but it is only a label for a place. Averaging two zip codes names no place, so zip code is categorical even though it looks like a number.' },
      ],
      answer: '\\text{quantitative, categorical, categorical}',
    },
    table: {
      head: ['variable', 'could you average it?', 'type'],
      rows: [['number of siblings', 'yes — 2.3 siblings makes sense', 'quantitative'], ['eye color', 'no', 'categorical'], ['zip code', 'no — a label made of digits', 'categorical']],
      mark: 2,
      note: 'Digits do not make a variable quantitative. Meaning does.',
    },
  },
  {
    kind: 'example',
    head: 'Relative frequency of pizza',
    body: 'Favorite lunch of 20 students: pizza 8, tacos 6, salad 4, other 2. What fraction and what percent of the class chose pizza?',
    steps: {
      steps: [
        { tex: '8 + 6 + 4 + 2 = 20', text: 'Add all the group counts first to confirm the total of 20 students. A relative frequency always divides by the whole group, so the total must be right.' },
        { tex: '\\frac{8}{20} = 0.40', text: 'Divide the pizza count by the total. Relative frequency means what part of the whole, so it is count over total, and 8 out of 20 is 0.40.' },
        { tex: '0.40 = 40\\%', text: 'Multiply the decimal by 100 to get a percent, which moves the decimal point two places to the right. So 0.40 becomes 40%, the share of the class that chose pizza.' },
      ],
      answer: '0.40 \\ (40\\%)',
    },
  },
  {
    kind: 'example',
    head: 'Shape of 24 commute times',
    body: 'Commute times in 10-minute bins: 0–10: 9 students, 10–20: 7, 20–30: 4, 30–40: 3, 40–50: 1. Describe the shape of the distribution.',
    steps: {
      steps: [
        { tex: '9 + 7 + 4 + 3 + 1 = 24', text: 'Add the bar heights to make sure they cover all 24 students. This also shows that the tallest bar, 9, is the first one, at 0–10 minutes.' },
        { text: 'The bars start tallest on the left and shrink steadily to the right, so there is one peak, at 0–10 minutes. One peak means the distribution is unimodal.' },
        { text: 'The thin tail stretches toward the high commute times on the right. Skew is named for the tail and not for the pile, so a tail on the right means skewed right.' },
        { text: 'Say it in context: most students live close to school and a few live far away, and those few are what stretch the tail out to 40–50 minutes.' },
      ],
      answer: '\\text{skewed right, one peak at 0–10 minutes}',
    },
    art: histogram(['0–10', '10–20', '20–30', '30–40', '40–50'], [9, 7, 4, 3, 1], { mark: 0, yLabel: 'count', title: 'Commute time (minutes), 24 students', caption: 'Bars touch because minutes are continuous. The long thin tail on the right names the skew.' }),
  },
  {
    kind: 'example',
    head: 'Median of the pets data',
    body: 'Pets: 0 pets 4 students, 1 pet 6, 2 pets 3, 3 pets 1, 4 pets 1. Find the median and the shape.',
    steps: {
      steps: [
        { tex: '\\frac{15 + 1}{2} = 8', text: 'With n = 15 values the median sits in position (15 + 1) ÷ 2 = 8, because that leaves seven values below it and seven above it.' },
        { tex: '0,0,0,0,1,1,1,\\mathbf{1},1,1,2,2,2,3,4', text: 'Write the values in order, repeating each one as many times as students reported it. Positions 5 through 10 are all 1, and position 8 is one of them.' },
        { tex: '\\text{median} = 1', text: 'The 8th value is 1, so the median is 1 pet. At least half the students own 1 pet or fewer, and at least half own 1 pet or more.' },
        { text: 'The peak is at 1 pet and a thin tail stretches up to 4 pets on the right. A tail on the right means the shape is skewed right.' },
      ],
      answer: '\\text{median } 1 \\text{ pet; skewed right}',
    },
    art: sortedRow([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 3, 4], { middle: 7, label: 'the 8th of 15 values', title: 'Fifteen values in order', caption: 'Seven values sit on each side of the 8th one, so the median is 1 pet.' }),
  },
  {
    kind: 'example',
    head: 'Another way: count up the stacks',
    body: 'You do not have to write out all 15 values. Use the frequency table to find which stack holds the middle position.',
    steps: {
      steps: [
        { tex: '\\frac{15 + 1}{2} = 8', text: 'The middle position of 15 values is (15 + 1) ÷ 2 = 8. All we need is to find which stack in the table contains the 8th value.' },
        { tex: '4,\\quad 4 + 6 = 10', text: 'Add the counts running down the table. Zero pets covers positions 1–4, and adding the six one-pet students reaches position 10, so running totals tell you which positions each row owns.' },
        { tex: '4 < 8 \\le 10', text: 'Position 8 is past the end of the 0-pet stack, which stops at 4, but inside the 1-pet stack, which runs to 10. So the 8th value must be a 1.' },
      ],
      answer: '\\text{median} = 1 \\text{ pet}',
    },
    table: {
      head: ['pets', 'count', 'positions covered'],
      rows: [['0', '4', '1–4'], ['1', '6', '5–10'], ['2', '3', '11–13'], ['3', '1', '14'], ['4', '1', '15']],
      mark: 1,
      note: 'The 8th position lands inside the 1-pet row, so the median is 1.',
    },
  },
  {
    kind: 'example',
    head: 'A two-way table: conditional percent',
    art: art(
      'Two bars of equal length. The 10th grade bar is 48 percent online and 52 percent in person. The 11th grade bar is 72 percent online and 28 percent in person',
      [['10th grade', 48, 12, 70], ['11th grade', 72, 18, 152]].map(([g, p, n, y]) => {
        const w = Number(p) * 3.4, yy = Number(y);
        return text(30, yy - 10, String(g), { size: 15, anchor: 'start' }) + rect(30, yy, w, 44, SKY, `${SKY}44`, 2.6, 5) + rect(30 + w, yy, 340 - w, 44, AMB, `${AMB}22`, 2.6, 5) +
          text(30 + w / 2, yy + 28, `${n} online: ${p}%`, { size: 15, fill: SKY }) + text(30 + w + (340 - w) / 2, yy + 28, `${25 - Number(n)}`, { size: 15, fill: AMB });
      }).join('') + text(370, 224, 'in person', { size: 14, fill: AMB, anchor: 'end' }) + text(30, 224, 'each bar is 25 students', { size: 14, anchor: 'start' }),
      'Each grade is its own whole, so each bar is 100%.',
    ),
    body: 'Fifty students chose online or in-person class. Of the 25 in 11th grade, 18 chose online. Of the 25 in 10th grade, 12 did. What percent of 11th graders prefer online, and how does 10th grade compare?',
    steps: {
      steps: [
        { tex: '18 + 7 = 25', text: 'Stay inside the 11th-grade row, because the question says of 11th graders. That row total, 25, is the new whole we will divide by.' },
        { tex: '\\frac{18}{25} = 0.72', text: 'Divide the 11th graders who prefer online by all 25 eleventh graders. This is a conditional percent, so the bottom is the row total and not the 50 students altogether.' },
        { tex: '\\frac{12}{25} = 0.48', text: 'Do the same in the 10th-grade row to compare: 12 of 25 prefer online, which is 48%. Both rows have 25 students, so the two percents are a fair comparison.' },
        { tex: '72\\% - 48\\% = 24\\%', text: 'So 72% of 11th graders but only 48% of 10th graders prefer online, a 24-point gap between the grades.' },
      ],
      answer: '72\\% \\text{; 10th grade: } 48\\%',
    },
    table: {
      head: ['', 'online', 'in person', 'total'],
      rows: [['10th grade', '12', '13', '25'], ['11th grade', '18', '7', '25'], ['total', '30', '20', '50']],
      mark: 1,
      note: '"Of 11th graders" means the 11th-grade row is the whole: 18 of 25.',
    },
    formula: {
      tex: 'P(\\text{online} \\mid \\text{11th}) = \\frac{18}{25} = 0.72',
      note: 'A conditional percent divides by the row (or column) total, not by the grand total.',
      parts: [
        { sym: '18', means: '11th graders who prefer online', tone: 'accent' },
        { sym: '25', means: 'all 11th graders — the condition', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'example',
    head: 'Picture it first: exam scores',
    body: 'Scores of 24 students: 50–60: 1, 60–70: 2, 70–80: 4, 80–90: 9, 90–100: 8. Sketch the bars before you say anything. Which way does the tail point?',
    steps: {
      steps: [
        { tex: '1 + 2 + 4 + 9 + 8 = 24', text: 'Check that the heights add to 24 students, then sketch five touching bars. The two tallest bars, 9 and 8, are the two on the right.' },
        { text: 'The bars are tall on the right and shrink toward the low scores on the left, leaving one long thin tail pointing left toward 50–60.' },
        { text: 'Skew is named for the tail and not for the pile of tall bars. A tail on the left means skewed left, even though most of the data sit on the right.' },
        { tex: '\\bar{x} < \\text{median}', text: 'The few low scores pull the mean down while the median stays with the pile, so the mean ends up below the median.' },
      ],
      answer: '\\text{skewed left; mean} < \\text{median}',
    },
    art: histogram(['50–60', '60–70', '70–80', '80–90', '90–100'], [1, 2, 4, 9, 8], { mark: 0, yLabel: 'count', title: 'Exam scores, 24 students', caption: 'The thin tail is on the LOW side, so this is skewed left and the mean sits below the median.' }),
  },
  {
    kind: 'protip',
    head: 'Say it in context, every time',
    body: 'A full description never says just "skewed right." It says "the distribution of commute times is skewed right with a single peak at 0–10 minutes; the typical commute is about 15 minutes, and times range from 0 to 50 minutes." Shape, outliers, center, spread — with the variable named.',
    art: flow([{ label: 'Shape: symmetric, skewed, peaks' }, { label: 'Outliers: any value far from the rest?' }, { label: 'Center: median or mean, in units' }, { label: 'Spread: range or IQR, in units' }], { title: 'SOCS, in order, in context', caption: 'Four sentences, each naming the variable and its units.' }),
  },
  {
    kind: 'trap',
    head: 'Trap: naming the skew after the pile',
    art: add(
      histogram(['50–60', '60–70', '70–80', '80–90', '90–100'], [1, 2, 4, 9, 8], { title: 'Exam scores of 24 students', caption: 'The tail points to the low scores: skewed left.', alt: 'A histogram with tall bars on the right for scores of 80 to 100 and a thin tail of short bars reaching left to 50' }),
      arrow(180, 116, 70, 156, ROSE, 3) + text(66, 104, 'the tail names it', { size: 15, fill: ROSE, anchor: 'start' }),
    ),
    body: 'The tall bars are on the right, so students call this skewed right. It is skewed LEFT, because the long thin tail points left. Skew is named for the tail, never for the pile.',
    compare: {
      cols: [
        { title: 'Looks like', lines: ['"The bars are tall on the right"', '"so it is skewed right"', 'Wrong'], tone: 'bad' },
        { title: 'Actually', lines: ['The thin tail stretches LEFT', 'Skewed left', 'Mean < median'], tone: 'ok' },
      ],
      note: 'Find the long thin side. That side is the name of the skew.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: bar graph or histogram?',
    body: 'A bar graph shows separate CATEGORIES (pizza, tacos, salad) and its bars have gaps between them; their order does not matter. A histogram groups a QUANTITATIVE variable into equal bins and its bars touch, because 10–20 minutes ends exactly where 20–30 begins. Check the horizontal axis before you describe shape — a bar graph has no shape to describe.',
    compare: {
      cols: [
        { title: 'Bar graph', lines: ['Categories on the axis', 'Gaps between bars', 'No "skew" — order is arbitrary'], tone: 'accent' },
        { title: 'Histogram', lines: ['Number line on the axis', 'Bars touch', 'Shape, center, spread apply'], tone: 'ok' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: marginal, then conditional',
    body: 'From the same two-way table (online: 12 and 18; in person: 13 and 7; 50 students in all), what percent of ALL students prefer online? And of the students who prefer online, what percent are 11th graders? Watch which group goes on the bottom.',
    steps: {
      steps: [
        { tex: '12 + 18 = 30', text: 'Add the online column: 12 tenth graders plus 18 eleventh graders gives 30 students who prefer online. A total like this on the edge of the table is a marginal count.' },
        { tex: '\\frac{30}{50} = 0.60', text: 'For the marginal percent, divide by the grand total of 50. The question says all students, so everyone belongs in the denominator, and 60% prefer online.' },
        { tex: '\\frac{18}{30} = 0.60', text: 'For the conditional percent, restrict to the 30 who prefer online, which is the new whole. Of them 18 are eleventh graders, and 18 ÷ 30 is 0.60, or 60%.' },
        { text: 'Both answers happen to be 60%, but only by coincidence of these numbers. One divides by all 50 students and the other by the 30 online students, so they answer different questions.' },
      ],
      answer: '60\\%\\ \\text{and}\\ 60\\%',
    },
  },
  {
    kind: 'summary',
    head: 'Graphs, shape, and the right words',
    body: 'Decide what kind of variable you have, then pick the graph. Skew is named for the tail, and the mean follows the tail. A conditional percent divides by the total of one row or column.',
    table: {
      head: ['variable', 'graph', 'describe with'],
      rows: [['categorical', 'bar graph or pie chart', 'counts, percents'], ['quantitative', 'dot plot or histogram', 'SOCS'], ['two categorical', 'two-way table', 'row percents']],
    },
  },
];

// ---------------- STAT-2 — Center, spread, boxplots and outliers ----------------

/** The club-meeting ages as a box plot, with 45 sitting past the fence as its own dot. */
const agesBoxFig = (() => {
  const lo = 10, hi = 48, y = 130, x0 = 44, x1 = W - 30;
  const X = (v: number) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  let b = text(W / 2, 30, 'Ages 12, 14, 15, 15, 16, 18, 20, 45', { size: 13, fill: VIO });
  b += line(X(12), y, X(14.5), y, INK, 2) + line(X(19), y, X(20), y, INK, 2);
  b += line(X(12), y - 14, X(12), y + 14, INK, 2.4) + line(X(20), y - 14, X(20), y + 14, INK, 2.4);
  b += fades(rect(X(14.5), y - 26, X(19) - X(14.5), 52, SKY, `${SKY}33`, 2.6, 5), 0.25);
  b += line(X(15.5), y - 26, X(15.5), y + 26, ROSE, 3.4);
  b += line(X(25.75), y - 44, X(25.75), y + 44, VIO, 2, '5 4');
  b += fades(dot(X(45), y, 6.5, ROSE), 0.6);
  const yy = 214;
  b += arrow(x0 - 14, yy, x1 + 12, yy, INK, 1.8);
  for (let v = 10; v <= 45; v += 5) {
    b += line(X(v), yy - 4, X(v), yy + 4, INK, 1.4, undefined, 0.55);
    b += text(X(v), yy + 18, String(v), { size: 10, op: 0.65 });
  }
  b += text(X(12), y + 44, 'min', { size: 10, op: 0.7 });
  b += text(X(14.5), y + 44, 'Q1', { size: 10, fill: SKY });
  b += text(X(19), y + 44, 'Q3', { size: 10, fill: SKY });
  b += text(X(15.5), y - 34, 'median', { size: 11, fill: ROSE });
  b += text(X(25.75), y - 54, 'fence 25.75', { size: 11, fill: VIO });
  b += text(X(45), y - 34, 'outlier 45', { size: 11, fill: ROSE });
  return art('A box plot of eight ages with the whisker stopping at 20, a dashed fence at 25.75 and the value 45 drawn as a separate outlier dot', b, 'The whisker stops at 20, the last value inside the fence. The 45 gets its own dot.');
})();

/** The deviations of 3, 5, 5, 8, 9 from their mean of 6, as arrows. */
const deviationsFig = (() => {
  const lo = 2, hi = 10, y = 150, x0 = 46, x1 = W - 34;
  const X = (v: number) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  let b = text(W / 2, 28, 'Deviations from the mean', { size: 13, fill: VIO });
  b += line(x0 - 10, y, x1 + 10, y, INK, 2);
  for (let v = lo; v <= hi; v++) {
    b += line(X(v), y - 5, X(v), y + 5, INK, 1.4, undefined, 0.55);
    b += text(X(v), y + 22, String(v), { size: 10, op: 0.65 });
  }
  b += line(X(6), 56, X(6), y, ROSE, 2, '5 4');
  b += text(X(6), 46, 'mean 6', { size: 12, fill: ROSE });
  b += fades(dot(X(3), y - 12, 6, AMB), 0.1) + fades(dot(X(5), y - 12, 6, AMB), 0.2) + fades(dot(X(5), y - 28, 6, AMB), 0.3) + fades(dot(X(8), y - 12, 6, AMB), 0.4) + fades(dot(X(9), y - 12, 6, AMB), 0.5);
  b += draws(arrow(X(6), 104, X(3), 104, SKY, 2.4), 120, 0.6) + text(X(3.9), 98, '−3', { size: 14, fill: SKY });
  b += draws(arrow(X(6), 76, X(5), 76, SKY, 2.4), 40, 0.7) + text(X(4.85), 81, '−1, twice', { size: 14, fill: SKY, anchor: 'end' });
  b += draws(arrow(X(6), 104, X(8), 104, EMR, 2.4), 80, 0.8) + text(X(7), 98, '+2', { size: 14, fill: EMR });
  b += draws(arrow(X(6), 76, X(9), 76, EMR, 2.4), 120, 0.9) + text(X(7.5), 69, '+3', { size: 14, fill: EMR });
  b += text(W / 2, 212, 'squared: 9 + 1 + 1 + 4 + 9 = 24', { size: 15 });
  return art('The values 3, 5, 5, 8 and 9 on a number line with arrows from the mean of 6 to each value showing deviations of minus 3, minus 1, minus 1, plus 2 and plus 3', b, 'Each arrow is a deviation x − x̄. Squaring makes them all positive; their sum is 24.');
})();

const STAT_2: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'One number for the middle, one for the spread',
    body: 'Seven students timed their homework. Today you will find the middle two ways, measure how spread out the times are, draw a boxplot, and use a rule to decide whether a value is an outlier.',
    art: balancePoint([4, 6, 7, 8, 10, 12, 16], 9, { lo: 3, hi: 17, median: 8, title: 'Homework minutes: 4, 6, 7, 8, 10, 12, 16', caption: 'The beam balances at the mean, 9. The median, 8, is the 4th of the 7 values.' }),
  },
  {
    kind: 'concept',
    head: 'Mean and median',
    body: 'The MEAN is the total shared out equally: add the values, then divide by how many there are. The MEDIAN is the middle value of the sorted list. For 4, 6, 7, 8, 10, 12, 16 the mean is 9 and the median is 8.',
    why: 'Picture the values as equal weights on a ruler. The mean is the point where the ruler balances, so one distant weight pulls it strongly. The median only asks which value has half the data on each side, so the size of the extremes does not matter. With an even count, average the two middle values.',
    formula: {
      tex: '\\bar{x} = \\frac{\\sum x}{n} = \\frac{63}{7} = 9',
      note: 'The median needs no formula — just sort and count to the middle.',
      parts: [
        { sym: '\\sum x', means: 'add up every value: 4 + 6 + 7 + 8 + 10 + 12 + 16 = 63', tone: 'accent' },
        { sym: 'n', means: 'how many values there are: 7', tone: 'ok' },
        { sym: '\\bar{x}', means: 'the mean, read "x-bar"', tone: 'warn' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'Quartiles and the IQR',
    body: 'QUARTILES cut sorted data into quarters. Q1 is the median of the lower half. Q3 is the median of the upper half. Their distance, Q3 − Q1, is the interquartile range, or IQR.',
    why: 'Q1, the median and Q3 split the data into four groups of about the same size. The IQR is the width of the middle two, so one wild value at either end cannot stretch it. With an odd count, leave the median itself out of both halves.',
    formula: {
      tex: '\\text{IQR} = Q_3 - Q_1 = 12 - 6 = 6',
      note: 'For 4, 6, 7 | 8 | 10, 12, 16: the lower half has median 6, the upper half has median 12.',
      parts: [
        { sym: 'Q_1', means: 'median of the lower half, 4, 6, 7 → 6', tone: 'accent' },
        { sym: 'Q_3', means: 'median of the upper half, 10, 12, 16 → 12', tone: 'ok' },
        { sym: '\\text{IQR}', means: 'the spread of the middle half of the data', tone: 'warn' },
      ],
    },
    art: (() => {
      const v = [4, 6, 7, 8, 10, 12, 16];
      const X = (i: number) => 32 + i * 56;
      let b = '';
      v.forEach((n, i) => {
        const col = i === 3 ? ROSE : i === 1 ? SKY : i === 5 ? EMR : INK;
        b += rect(X(i) - 23, 92, 46, 50, col, col === INK ? 'none' : `${col}2a`, col === INK ? 1.8 : 3, 7) + text(X(i), 124, String(n), { size: 20, fill: col });
      });
      b += text(X(1), 78, 'Q1', { size: 16, fill: SKY }) + text(X(3), 78, 'median', { size: 16, fill: ROSE }) + text(X(5), 78, 'Q3', { size: 16, fill: EMR });
      b += brace(X(0) - 20, X(2) + 20, 162, 'lower half', SKY, 14) + brace(X(4) - 20, X(6) + 20, 162, 'upper half', EMR, 14);
      return art('The sorted values 4, 6, 7, 8, 10, 12, 16 with Q1 = 6, median 8 and Q3 = 12 marked, and the lower and upper halves braced', b + text(W / 2, 226, 'IQR = 12 − 6 = 6', { size: 18, fill: VIO }), 'Find the middle first. Then find the middle of each half.');
    })(),
  },
  {
    kind: 'concept',
    head: 'Standard deviation: typical distance from the mean',
    art: (() => {
      const X = (v: number) => 40 + v * 32;
      const row = (y: number, vals: number[], col: string, s: string) => {
        const seen: Record<number, number> = {};
        return line(X(1) - 10, y, X(10) + 14, y, INK, 2.2) + polygon([[X(6), y + 4], [X(6) - 9, y + 20], [X(6) + 9, y + 20]], VIO, `${VIO}44`, 2) +
          vals.map((v) => { seen[v] = (seen[v] ?? 0) + 1; return dot(X(v), y - 11 - (seen[v] - 1) * 18, 8, col); }).join('') + text(X(6), y - 56, s, { size: 16, fill: col });
      };
      return art('Two dot plots with the same mean of 6. The values 5, 6, 6, 7 huddle together with s about 0.8. The values 2, 4, 8, 10 are spread out with s about 3.7', row(92, [5, 6, 6, 7], EMR, 'huddled: s ≈ 0.8') + row(200, [2, 4, 8, 10], AMB, 'spread out: s ≈ 3.7') + text(X(6) + 16, 112, 'mean 6', { size: 13, fill: VIO, anchor: 'start' }) + text(X(6) + 16, 220, 'mean 6', { size: 13, fill: VIO, anchor: 'start' }), 'Same mean, very different spread.');
    })(),
    body: 'STANDARD DEVIATION, written s, is roughly how far a typical value sits from the mean. When values huddle close to the mean, s is small. When they are spread out, s is large.',
    why: 'Distances above and below the mean cancel out to zero, so we square each one before adding. Then we divide by n − 1 and take the square root to get back to the original units. We use n − 1 because sample values sit a little closer to their own mean than to the true one. Adding 5 to every value leaves s alone. Doubling every value doubles s.',
    formula: {
      tex: 's = \\sqrt{\\dfrac{\\sum (x - \\bar{x})^{2}}{n - 1}}',
      note: 'Squaring stops the negatives from canceling the positives; the square root brings the units back.',
      parts: [
        { sym: 'x - \\bar{x}', means: 'a deviation — how far one value sits from the mean', tone: 'accent' },
        { sym: 'n - 1', means: 'one less than the count, for a sample', tone: 'warn' },
        { sym: '\\sqrt{\\ }', means: 'undo the squaring so s is in the original units', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'Five numbers, one boxplot, one outlier rule',
    body: 'A BOXPLOT draws five numbers: min, Q1, median, Q3, max. The box holds the middle half of the data. A value is an outlier if it lies more than one and a half box-widths beyond either end of the box.',
    why: 'The box shows how wide the middle half is, so a value more than one and a half box-widths past it is far from where most of the data live. The 1.5 is an agreed convention, not a law of nature. An outlier gets its own dot, and the whisker stops at the last value that is not one.',
    formula: {
      tex: '\\text{fences:}\\quad Q_1 - 1.5\\,\\text{IQR} \\qquad Q_3 + 1.5\\,\\text{IQR}',
      note: 'For the homework data: 6 − 9 = −3 and 12 + 9 = 21. Nothing lies outside, so no outliers.',
      parts: [
        { sym: '1.5\\,\\text{IQR}', means: 'one and a half box-widths: 1.5 × 6 = 9', tone: 'accent' },
        { sym: 'Q_3 + 9 = 21', means: 'the upper fence — 16 is inside it', tone: 'ok' },
      ],
    },
    art: boxPlot([4, 6, 8, 12, 16], 2, 18, { step: 2, title: 'Homework minutes: 4, 6, 8, 12, 16', caption: 'Box from Q1 = 6 to Q3 = 12, median line at 8, whiskers to 4 and 16.' }),
  },
  {
    kind: 'example',
    head: 'Mean and median of the homework minutes',
    body: 'Homework minutes: 4, 6, 7, 8, 10, 12, 16. Find the mean and the median, and say which one the 16 pulls more.',
    steps: {
      steps: [
        { tex: '4 + 6 + 7 + 8 + 10 + 12 + 16 = 63', text: 'Add all seven values. The mean is the total shared out equally, so the sum comes first, and the seven values add up to 63.' },
        { tex: '63 \\div 7 = 9', text: 'Divide the total by n = 7, the number of values, to share it equally. This gives the mean, x̄ = 9 minutes, the balance point of the data.' },
        { tex: '4, 6, 7, \\mathbf{8}, 10, 12, 16', text: 'The list is already sorted, which the median requires. With 7 values the middle is position (7 + 1) ÷ 2 = 4, and the 4th value is 8.' },
        { text: 'The mean, 9, is a little above the median, 8, because the large value 16 pulls the balance point toward the high side, while the median ignores how big the 16 is.' },
      ],
      answer: '\\bar{x} = 9,\\ \\text{median} = 8',
    },
  },
  {
    kind: 'example',
    head: 'Five-number summary and IQR',
    body: 'Same data: 4, 6, 7, 8, 10, 12, 16. Find the five-number summary and the IQR.',
    steps: {
      steps: [
        { tex: '\\min = 4,\\quad \\text{median} = 8,\\quad \\max = 16', text: 'The list is sorted, so the smallest and largest values sit at the ends: min = 4 and max = 16. The median of 7 values is the 4th one, 8.' },
        { tex: 'Q_1 = 6', text: 'Split at the median and leave it out of both halves, because n is odd. The lower half is 4, 6, 7, and its middle value is Q1 = 6.' },
        { tex: 'Q_3 = 12', text: 'The upper half is 10, 12, 16, and its middle value is Q3 = 12. So about a quarter of the data lie above 12 and about a quarter below 6.' },
        { tex: '\\text{IQR} = 12 - 6 = 6', text: 'Subtract Q1 from Q3 to get the width of the middle half. It is a width, so it must be positive, which is why we subtract and never add: 12 − 6 = 6 minutes.' },
      ],
      answer: '4,\\ 6,\\ 8,\\ 12,\\ 16;\\quad \\text{IQR} = 6',
    },
  },
  {
    kind: 'example',
    head: 'Standard deviation of 3, 5, 5, 8, 9',
    body: 'Find the standard deviation of 3, 5, 5, 8, 9. The deviations from the mean are the building blocks, so start there.',
    steps: {
      steps: [
        { tex: '\\bar{x} = \\frac{3 + 5 + 5 + 8 + 9}{5} = \\frac{30}{5} = 6', text: 'Find the mean first, because standard deviation measures distance from it. The values add to 30, and 30 ÷ 5 = 6.' },
        { tex: '-3,\\ -1,\\ -1,\\ 2,\\ 3', text: 'Subtract the mean from every value to get its deviation. They add to 0, which is a good check, because the mean balances the distances above and below.' },
        { tex: '9 + 1 + 1 + 4 + 9 = 24', text: 'Square every deviation and add them up. Squaring makes all the terms positive so they cannot cancel, and it makes far-away values count extra.' },
        { tex: '\\frac{24}{5 - 1} = 6', text: 'Divide by n − 1 = 4, not by 5, because this is a sample and the deviations are measured from x̄ instead of the true mean. The result, 6, is the variance.' },
        { tex: 's = \\sqrt{6} \\approx 2.45', text: 'Take the square root to undo the squaring and return to the original units. A typical value sits about 2.45 away from the mean.' },
      ],
      answer: 's = \\sqrt{6} \\approx 2.45',
    },
    art: deviationsFig,
    table: {
      head: ['x', 'x − x̄', '(x − x̄)²'],
      rows: [['3', '−3', '9'], ['5', '−1', '1'], ['5', '−1', '1'], ['8', '2', '4'], ['9', '3', '9'], ['sum', '0', '24']],
      mark: 5,
      note: 'Deviations always add to 0 — that is why we square them. 24 ÷ 4 = 6, and √6 ≈ 2.45.',
    },
  },
  {
    kind: 'example',
    head: 'Is 45 an outlier?',
    body: 'Ages at a club meeting: 12, 14, 15, 15, 16, 18, 20, 45. Use the 1.5 × IQR rule to decide whether 45 is an outlier.',
    steps: {
      steps: [
        { tex: '\\text{median} = \\frac{15 + 16}{2} = 15.5', text: 'There are 8 ages, an even number, so the median averages the 4th and 5th values, 15 and 16. This splits the list into two halves of 4 with nothing left out.' },
        { tex: 'Q_1 = \\tfrac{14 + 15}{2} = 14.5,\\quad Q_3 = \\tfrac{18 + 20}{2} = 19', text: 'Take the median of each half. The lower half 12, 14, 15, 15 gives 14.5 and the upper half 16, 18, 20, 45 gives 19, each by averaging its middle two values.' },
        { tex: '\\text{IQR} = 19 - 14.5 = 4.5', text: 'Subtract to get the IQR, the width of the box: 19 − 14.5 = 4.5 years. The outlier rule is measured in these box-widths.' },
        { tex: '1.5 \\times 4.5 = 6.75', text: 'The rule allows values up to one and a half box-widths beyond the box: 1.5 × 4.5 = 6.75 years. A value farther out than that is unusually far from the middle half.' },
        { tex: '19 + 6.75 = 25.75, \\quad 14.5 - 6.75 = 7.75', text: 'Add 6.75 to Q3 for the upper fence, 25.75, and subtract it from Q1 for the lower fence, 7.75. The 45 is beyond 25.75, and nothing is below 7.75.' },
      ],
      answer: '\\text{yes: } 45 > 25.75',
    },
    art: agesBoxFig,
  },
  {
    kind: 'example',
    head: 'Another way: count box-widths past Q3',
    body: 'Instead of computing a fence, ask how many IQRs above Q3 the suspicious value sits, using Q3 = 19 and IQR = 4.5.',
    steps: {
      steps: [
        { tex: '45 - 19 = 26', text: 'Find how far the 45 sits above Q3 by subtracting: 45 − 19 = 26 years. The fence is measured from the edge of the box, so Q3 is the starting point.' },
        { tex: '26 \\div 4.5 \\approx 5.8', text: 'Divide by the IQR to count that distance in box-widths: 26 ÷ 4.5 ≈ 5.8. The rule is stated in box-widths, so this puts the distance in the same units as the rule.' },
        { tex: '5.8 > 1.5', text: 'Compare with the cutoff of 1.5 box-widths. Since 5.8 is far larger than 1.5, the value is well beyond the fence, the same verdict as before: an outlier.' },
      ],
      answer: '\\text{outlier}',
    },
  },
  {
    kind: 'example',
    head: 'What the 45 does to the mean',
    body: 'For the club ages 12, 14, 15, 15, 16, 18, 20, 45, compare the mean and median with and without the 45. Which one is resistant to the outlier?',
    steps: {
      steps: [
        { tex: '\\frac{155}{8} \\approx 19.4', text: 'With all 8 ages the total is 155, so the mean is 155 ÷ 8 ≈ 19.4, which is larger than seven of the eight ages.' },
        { tex: '\\frac{15 + 16}{2} = 15.5', text: 'The median of the 8 ages averages the 4th and 5th values, 15 and 16, giving 15.5. It depends only on those middle positions, not on how big the 45 is.' },
        { tex: '\\frac{110}{7} \\approx 15.7,\\quad \\text{median} = 15', text: 'Now remove the 45. The total drops to 110 for 7 ages, so the mean is about 15.7, and the median is the 4th value, 15.' },
        { tex: '19.4 - 15.7 \\approx 3.7,\\quad 15.5 - 15 = 0.5', text: 'Compare the changes. The mean moved by about 3.7 years but the median by only 0.5, so the median is resistant to the outlier and the mean is not.' },
      ],
      answer: '\\text{mean moves } 3.7;\\ \\text{median moves } 0.5',
    },
    table: {
      head: ['', 'mean', 'median'],
      rows: [['with 45 (n = 8)', '155 ÷ 8 ≈ 19.4', '15.5'], ['without 45 (n = 7)', '110 ÷ 7 ≈ 15.7', '15'], ['change', 'about 3.7', '0.5']],
      mark: 2,
      note: 'One wild value drags the mean toward itself. The median barely notices.',
    },
  },
  {
    kind: 'example',
    head: 'Picture it first: two classes, one test',
    body: 'Class A: median 78, IQR 10. Class B: median 85, IQR 20. Sketch two boxplots, then compare the two classes in center and in spread.',
    steps: {
      steps: [
        { text: 'Sketch a number line and draw each box. Class B\'s median line, 85, sits to the right of Class A\'s, 78, so the center of B\'s box is farther to the right.' },
        { tex: '85 - 78 = 7', text: 'Compare centers with centers: the medians differ by 7, so the typical student in Class B scored 7 points higher than the typical student in Class A.' },
        { tex: '\\text{IQR}_A = 10 < \\text{IQR}_B = 20', text: 'Compare spreads with spreads. The IQR is the width of the box, and A\'s is 10 against B\'s 20, so A\'s middle half is packed into half the width.' },
        { text: 'State the conclusion in context: Class B did better typically, but Class A was more consistent. Name the class with every number so the comparison is clear.' },
      ],
      answer: '\\text{B: higher center; A: smaller spread}',
    },
    compare: {
      cols: [
        { title: 'Class A', lines: ['median 78', 'IQR 10 — a narrow box', 'more consistent'], tone: 'accent' },
        { title: 'Class B', lines: ['median 85', 'IQR 20 — a wide box', 'higher typical score'], tone: 'ok' },
      ],
      note: 'Compare centers with centers and spreads with spreads, and say which class each number belongs to.',
    },
  },
  {
    kind: 'protip',
    head: 'The standard deviation recipe',
    body: 'Students lose the thread in the middle of a standard deviation. Run the same five moves every time, and write the deviations in a column so you can check that they add to zero before you square anything.',
    art: flow([{ label: 'Find the mean' }, { label: 'Subtract it from every value' }, { label: 'Square each deviation and add' }, { label: 'Divide by n − 1, then square root' }], { title: 'Five moves, same order every time', caption: 'For 3, 5, 5, 8, 9: mean 6, squares add to 24, 24 ÷ 4 = 6, s = √6 ≈ 2.45.' }),
  },
  {
    kind: 'trap',
    head: 'Trap: n instead of n − 1, and Q1 + Q3',
    body: 'Two slips cost the most points. A sample standard deviation divides by n − 1, not by n. And the IQR is Q3 MINUS Q1. It is a width, so it is never a sum.',
    compare: {
      cols: [
        { title: 'Wrong', lines: ['5 values: 24 ÷ 5', 'IQR = 12 + 6'], tone: 'bad' },
        { title: 'Right', lines: ['5 values: 24 ÷ 4', 'IQR = 12 − 6'], tone: 'ok' },
      ],
      note: 'Sample standard deviation: n − 1 on the bottom. IQR: subtract, and it must come out positive.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: reporting the mean next to an outlier',
    body: 'When the ages included the 45, the mean of 19.4 described nobody — seven of the eight people were 20 or under. Skewed data or outliers call for the median and the IQR, which are resistant. Mean and standard deviation are for roughly symmetric data with no outliers.',
    compare: {
      cols: [
        { title: 'Resistant', lines: ['median', 'IQR', 'use with skew or outliers'], tone: 'ok' },
        { title: 'Not resistant', lines: ['mean', 'standard deviation', 'use when symmetric, no outliers'], tone: 'warn' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: read a cumulative graph',
    body: 'This CUMULATIVE RELATIVE FREQUENCY graph shows 40 lunch-line waits. The height at each time is the proportion of students who waited that long or less. Find the median, the IQR, and how many students waited more than 25 minutes.',
    art: cumulativeFig([[0, 0], [5, 0.1], [10, 0.25], [15, 0.5], [20, 0.75], [25, 0.95], [30, 1]], {
      title: 'Lunch-line waits, 40 students',
      caption: 'Go across from a height to the curve, then straight down to the minutes.',
      alt: 'A cumulative relative frequency graph rising through (5, 0.10), (10, 0.25), (15, 0.50), (20, 0.75) and (25, 0.95) to (30, 1), with dashed lines from 0.25, 0.50 and 0.75 down to 10, 15 and 20 minutes',
    }),
    steps: {
      steps: [
        { tex: '0.50 \\to 15 \\text{ minutes}', text: 'Half of the data lie at or below the median, so go across from the height 0.50 to the curve and read down. The median wait is 15 minutes.' },
        { tex: 'Q_1 = 10,\\quad Q_3 = 20', text: 'A quarter of the data lie at or below Q1 and three quarters at or below Q3. The curve reaches 0.25 at 10 minutes and 0.75 at 20 minutes.' },
        { tex: '\\text{IQR} = 20 - 10 = 10 \\text{ minutes}', text: 'Subtract the two times, not the two heights. The middle half of the students had waits that span 10 minutes.' },
        { tex: '1 - 0.95 = 0.05,\\quad 0.05 \\times 40 = 2', text: 'At 25 minutes the height is 0.95, so 95% waited 25 minutes or less and 5% waited longer. Five percent of 40 students is 2 students.' },
      ],
      answer: '\\text{median } 15,\\ \\text{IQR } 10,\\ 2 \\text{ students}',
    },
  },
  {
    kind: 'summary',
    head: 'Center, spread, and what to trust',
    body: 'Mean and median measure the center. Standard deviation and IQR measure the spread. When the data are skewed or have an outlier, report the pair that resists it: the median and the IQR.',
    table: {
      head: ['measure', 'what it is', 'resistant?'],
      rows: [['mean', 'sum ÷ n', 'no'], ['median', 'middle value', 'yes'], ['s', 'typical distance from the mean', 'no'], ['IQR', 'Q3 − Q1', 'yes']],
    },
  },
];

// ---------------- STAT-3 — The normal distribution and z-scores ----------------
const STAT_3: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'The bell curve, and where a score sits on it',
    body: 'Test scores often make a bell-shaped pile. Here the center is 500 and one standard deviation is 100. Today you will say how far out a score like 650 sits, and what share of students scored below it.',
    art: normalFig({ mu: 500, sigma: 100, marks: [{ at: 650, label: 'x = 650, z = 1.5' }], title: 'Scores are N(500, 100)', caption: 'The ticks are one standard deviation apart. 650 is one and a half of them past 500.', alt: 'A normal curve centered at 500 with ticks every 100 and a dashed line at 650 labeled z equals 1.5' }),
  },
  {
    kind: 'concept',
    head: 'Two numbers describe the whole curve',
    art: (() => {
      const X = (v: number) => 30 + (v / 16) * 340;
      const bell = (mu: number, s: number, tall: number, col: string) => {
        let d = '';
        for (let i = 0; i <= 120; i++) d += `${i ? ' L' : 'M'} ${f(X((i / 120) * 16))} ${f(190 - tall * Math.exp(-0.5 * (((i / 120) * 16 - mu) / s) ** 2))}`;
        return path(d, col, 3.2);
      };
      return art('Two bell curves on one line. One is centered at 4 with σ = 1, tall and narrow. The other is centered at 10 with σ = 2, half as tall and twice as wide', line(20, 190, 384, 190, INK, 2) + bell(4, 1, 132, SKY) + bell(10, 2, 66, AMB) + line(X(4), 190, X(4), 58, SKY, 1.8, '5 4') + line(X(10), 190, X(10), 124, AMB, 1.8, '5 4') +
        text(X(4), 214, 'μ = 4', { size: 15, fill: SKY }) + text(X(10), 214, 'μ = 10', { size: 15, fill: AMB }) + text(X(5.3), 74, 'σ = 1: narrow', { size: 15, fill: SKY, anchor: 'start' }) + text(X(11.4), 122, 'σ = 2: wide', { size: 15, fill: AMB, anchor: 'start' }), 'μ slides the bell. σ stretches it.');
    })(),
    body: 'A NORMAL distribution is a symmetric bell curve. The mean μ says where the center is. The standard deviation σ says how wide it is. We write N(μ, σ).',
    why: 'Every normal curve is the same bell. Changing μ slides it left or right, and changing σ stretches or squeezes it. So two numbers are enough to draw it. You can even see σ: it is the distance from the center to the spot where the curve switches from bending down to bending up.',
    formula: {
      tex: 'N(\\mu,\\ \\sigma)',
      note: 'Same bell every time; μ slides it along the axis and σ stretches it wider or squeezes it narrower.',
      parts: [
        { sym: '\\mu', means: 'the mean — the peak and the line of symmetry', tone: 'accent' },
        { sym: '\\sigma', means: 'the standard deviation — one tick on the axis', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'The empirical rule: 68–95–99.7',
    body: 'In any normal curve, about 68% of values lie within 1 standard deviation of the mean, 95% within 2, and 99.7% within 3. What is left over splits evenly between the two tails.',
    why: 'The bell is built so that most values cluster near the center and the tails thin out fast. Measured in standard deviations from the mean, the share inside 1, 2 and 3 steps is always the same, 68%, 95% and 99.7%, whatever the units and whatever μ and σ are.',
    formula: {
      tex: '\\pm 1\\sigma:\\ 68\\% \\quad \\pm 2\\sigma:\\ 95\\% \\quad \\pm 3\\sigma:\\ 99.7\\%',
      note: 'Halve the leftover for one tail: (100 − 95)/2 = 2.5% beyond 2σ on one side.',
      parts: [
        { sym: '68\\%', means: 'between 400 and 600 for N(500, 100)', tone: 'accent' },
        { sym: '95\\%', means: 'between 300 and 700', tone: 'ok' },
        { sym: '2.5\\%', means: 'above 700 — half of the 5% left over', tone: 'warn' },
      ],
    },
    art: add(
      normalFig({ mu: 500, sigma: 100, shade: [400, 600], shadeLabel: { text: '68%', at: 500, y: 150 }, title: 'Scores with mean 500 and σ = 100', caption: 'From 400 to 600 is one step each way. From 300 to 700 is two.', alt: 'A normal curve centered at 500 with 400 to 600 shaded and labeled 68 percent, a bracket from 300 to 700 labeled 95 percent and a bracket from 200 to 800 labeled 99.7 percent' }),
      ([[91.1, 230, '95%', EMR], [136.7, 250, '99.7%', AMB]] as [number, number, string, string][]).map(([h, y, t, c]) => line(200 - h, y - 4, 200 - 28, y - 4, c, 2.2) + line(200 + 28, y - 4, 200 + h, y - 4, c, 2.2) + line(200 - h, y - 9, 200 - h, y + 1, c, 2.2) + line(200 + h, y - 9, 200 + h, y + 1, c, 2.2) + text(200, y + 1, t, { size: 14, fill: c })).join(''),
    ),
  },
  {
    kind: 'concept',
    head: 'The z-score counts standard deviations',
    art: add(
      normalFig({ mu: 500, sigma: 100, marks: [], title: 'Same curve, two rulers', caption: '700 is two standard deviations above 500, so its z-score is 2.', alt: 'A normal curve centered at 500 with a row of scores from 200 to 800 and under it a row of z-scores from minus 3 to 3. The score 700 lines up with z = 2' }),
      text(10, 214, 'x', { size: 14, anchor: 'start' }) + text(10, 238, 'z', { size: 15, fill: SKY, anchor: 'start' }) + [-3, -2, -1, 0, 1, 2, 3].map((z) => text(200 + z * 45.56, 238, sgn(z), { size: 15, fill: z === 2 ? ROSE : SKY })).join('') +
        line(200 + 2 * 45.56, 180, 200 + 2 * 45.56, 90, ROSE, 2.4, '5 4') + text(200 + 2 * 45.56, 80, '2 steps out', { size: 14, fill: ROSE }) + arrow(200, 90, 200 + 45.56, 90, ROSE, 0.01),
    ),
    body: 'A z-score says how many standard deviations a value sits from the mean. Above the mean it is positive, below the mean it is negative. It has no units, so you can compare a test score with a height.',
    why: 'Subtracting μ moves the center of the data to 0, and dividing by σ rescales one standard deviation to exactly 1. Every normal distribution is relabeled onto the same standard scale, which is why one table serves them all and why values from different variables can be compared.',
    formula: {
      tex: 'z = \\frac{x - \\mu}{\\sigma}',
      note: 'Subtract the center, then divide by one tick.',
      parts: [
        { sym: 'x - \\mu', means: 'how far the value is from the mean, in original units', tone: 'accent' },
        { sym: '\\sigma', means: 'the size of one standard deviation', tone: 'ok' },
        { sym: 'z', means: 'the distance measured in standard deviations', tone: 'warn' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'The table gives the area to the LEFT',
    body: 'Area under the curve is a share of the values. The normal table, or normalcdf on a calculator, gives the area to the LEFT of z: the share below that value. For the area to the right, subtract from 1.',
    why: 'All the values together make an area of 1. The table lists the area from the far left up to z. Everything else is built from that: above z is 1 minus the left area, and between two z-values is the bigger left area minus the smaller one.',
    art: normalFig({ mu: 0, sigma: 1, shade: [-3.6, 1], shadeLabel: { text: 'area to the left', at: -0.25, y: 172 }, tickText: (k) => (k === 0 ? '0' : k > 0 ? String(k) : `−${-k}`), marks: [{ at: 1, label: 'z' }], title: 'The standard normal curve, N(0, 1)', caption: 'The table reports the shaded part: everything below the z you look up.', alt: 'The standard normal curve with everything to the left of z equals 1 shaded' }),
  },
  {
    kind: 'concept',
    head: 'Going backwards: from a percent to a value',
    art: normalFig({ mu: 0, sigma: 1, shade: [-3.6, 1.28], shadeLabel: { text: '90%', at: -0.1, y: 150 }, shade2: { range: [1.28, 3.6], color: ROSE, text: '10%', at: 1.95, y: 158 }, tickText: (n) => sgn(n), marks: [{ at: 1.28, label: 'z ≈ 1.28', color: VIO }], title: 'Which z has 90% to its left?', caption: 'Start from the area and read back to the z.', alt: 'The standard normal curve with 90 percent shaded to the left of z = 1.28 and 10 percent shaded to the right' }),
    body: 'Some questions start with the percent: what score is the top 10%? Top 10% means 90% is to the LEFT. Look up the z with that area, or use invNorm. It is about 1.28. Then turn z back into a score.',
    why: 'The z-score formula is just an equation, z = (x − μ)/σ, so to find x we undo it step by step: multiply by σ to cancel the division, then add μ to cancel the subtraction. Finding z from the percent is the same table, read in reverse.',
    formula: {
      tex: 'x = \\mu + z\\,\\sigma',
      note: 'The z-score formula solved for x. A negative z makes the second term negative on its own.',
      parts: [
        { sym: 'z', means: 'looked up from the area, not computed from a value', tone: 'accent' },
        { sym: 'z\\,\\sigma', means: 'how far from the mean, back in original units', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'example',
    head: 'The z-score of 650',
    body: 'Scores are N(500, 100). What is the z-score of a score of 650, and what does it tell you?',
    steps: {
      steps: [
        { tex: 'z = \\frac{x - \\mu}{\\sigma}', text: 'Start from the z-score rule. It counts how many standard deviations a value sits from the mean, so it works for every normal distribution.' },
        { tex: 'z = \\frac{650 - 500}{100}', text: 'Substitute x = 650, the mean μ = 500 and σ = 100. The top subtracts the mean to find the distance from the center, and the bottom measures that distance in units of σ.' },
        { tex: 'z = \\frac{150}{100} = 1.5', text: 'Divide: 150 ÷ 100 = 1.5. The answer is positive because 650 is above the mean, and it says 650 is one and a half standard deviations above 500.' },
      ],
      answer: 'z = 1.5',
    },
  },
  {
    kind: 'example',
    head: 'Empirical rule: between 400 and 600, and above 700',
    body: 'For N(500, 100), about what percent of scores lie between 400 and 600, and about what percent score above 700?',
    steps: {
      steps: [
        { tex: '500 - 100 = 400,\\ 500 + 100 = 600', text: 'Write the endpoints in standard deviations from the mean. Since σ = 100, the numbers 400 and 600 are exactly 1σ below and 1σ above 500, so the 1σ part of the rule applies.' },
        { tex: '68\\%', text: 'The empirical rule says about 68% of values lie within 1σ of the mean, so about 68% of the scores are between 400 and 600.' },
        { tex: '700 = 500 + 2(100)', text: 'Now 700 is exactly 2σ above the mean. The rule says 95% lie within 2σ, so 100% − 95% = 5% lie outside, split between the two tails.' },
        { tex: '\\frac{5\\%}{2} = 2.5\\%', text: 'The curve is symmetric, so the two tails are equal. Half of the 5% is in the upper tail, so about 2.5% of scores are above 700.' },
      ],
      answer: '\\text{about } 68\\% \\text{ and } 2.5\\%',
    },
    art: normalFig({ mu: 500, sigma: 100, shade: [400, 600], shadeLabel: { text: '68%', at: 500, y: 150 }, shade2: { range: [700, 860], color: ROSE, text: '2.5%', at: 760, y: 170 }, marks: [], title: 'Shade both parts of the question', caption: 'Blue is 400 to 600. The small tail is above 700.', alt: 'A normal curve centered at 500 with 400 to 600 shaded and labeled 68 percent and the small tail above 700 shaded and labeled 2.5 percent' }),
  },
  {
    kind: 'example',
    head: 'Proportion below 650',
    body: 'For N(500, 100), what proportion of scores are below 650? Standardize first, then use the area to the left.',
    steps: {
      steps: [
        { tex: 'z = \\frac{650 - 500}{100} = 1.5', text: 'Standardize 650 with z = (x − μ)/σ, so the table, which is built for the standard normal curve, can be used. Here z = 1.5.' },
        { tex: 'P(z < 1.5) = 0.9332', text: 'Look up z = 1.5. The table gives the area to the LEFT of z, which is exactly the proportion of scores below 650, so no adjusting is needed.' },
        { tex: '1 - 0.9332 = 0.0668', text: 'If the question had asked for scores above 650, we would subtract from 1 because the total area is 1. For below, the answer stays 0.9332, about 93.3%, with 6.7% above.' },
      ],
      answer: '0.9332',
    },
    art: normalFig({ mu: 500, sigma: 100, shade: [140, 650], shadeLabel: { text: '0.9332', at: 450, y: 150 }, marks: [{ at: 650, label: 'x = 650, z = 1.5' }], title: 'Below 650', caption: 'Shade left of 650 — that is exactly what the table reports for z = 1.5.', alt: 'A normal curve centered at 500 with everything left of 650 shaded and labeled 0.9332' }),
  },
  {
    kind: 'example',
    head: 'Between two values: women\'s heights',
    body: 'Adult women\'s heights are N(64.5, 2.5) inches. What proportion are between 62 and 67 inches?',
    steps: {
      steps: [
        { tex: 'z_{62} = \\frac{62 - 64.5}{2.5} = -1,\\quad z_{67} = \\frac{67 - 64.5}{2.5} = 1', text: 'Standardize both ends with z = (x − μ)/σ. The value 62 gives z = −1 and 67 gives z = 1, so they sit one σ on either side of the mean.' },
        { tex: 'P(z < 1) = 0.8413,\\quad P(z < -1) = 0.1587', text: 'The table gives only areas to the left, so look up both ends. The area left of z = 1 is 0.8413 and the area left of z = −1 is 0.1587.' },
        { tex: '0.8413 - 0.1587 = 0.6826', text: 'The big left-area covers everything below 67 and the small one covers everything below 62. Subtracting removes the part below 62 and leaves the middle: 0.6826.' },
      ],
      answer: '0.6826',
    },
    art: normalFig({ mu: 64.5, sigma: 2.5, shade: [62, 67], shadeLabel: { text: '0.6826', at: 64.5, y: 150 }, marks: [{ at: 62, label: 'z = −1' }, { at: 67, label: 'z = 1' }], title: 'Heights are N(64.5, 2.5) inches', caption: '62 and 67 are each one standard deviation from 64.5, so the middle is about 68%.', alt: 'A normal curve centered at 64.5 with the region from 62 to 67 shaded and labeled 0.6826' }),
  },
  {
    kind: 'example',
    head: 'Another way: notice the empirical rule',
    body: 'Before reaching for the table, check whether the endpoints 62 and 67 land on whole standard deviations of the N(64.5, 2.5) curve.',
    steps: {
      steps: [
        { tex: 'z_{62} = -1,\\quad z_{67} = 1', text: 'Standardize the endpoints: (62 − 64.5)/2.5 = −1 and (67 − 64.5)/2.5 = 1. Both are whole numbers, exactly one σ from the mean.' },
        { tex: '\\mu \\pm 1\\sigma \\Rightarrow 68\\%', text: 'When both ends are the same whole number of σ on either side of the mean, the empirical rule applies directly. For ±1σ it says about 68% of values.' },
        { tex: '0.8413 - 0.1587 = 0.6826 \\approx 68\\%', text: 'Check with the table: 0.8413 − 0.1587 = 0.6826, which rounds to about 68%. The rule is a quick estimate and the table is more precise, and here they agree.' },
      ],
      answer: '\\approx 68\\%',
    },
    table: {
      head: ['z-scores', 'empirical rule', 'table'],
      rows: [['−1 to 1', '68%', '0.6826'], ['−2 to 2', '95%', '0.9544'], ['−3 to 3', '99.7%', '0.9974']],
      mark: 0,
      note: 'Whole-number z-scores are the rule\'s home turf. Anything like z = 1.5 needs the table.',
    },
  },
  {
    kind: 'example',
    head: 'The top 10% cutoff',
    body: 'For N(500, 100), what score puts you in the top 10%? Work backwards from the area to a score.',
    steps: {
      steps: [
        { tex: '\\text{area left} = 0.90', text: 'The table gives areas to the left, so convert. If 10% of scores are above the cutoff, then 90% are below it, so the area to the left is 0.90.' },
        { tex: 'z \\approx 1.28', text: 'Find 0.90 inside the table, or use invNorm, reading it in reverse to get z. The closest area is at z ≈ 1.28, positive because the cutoff is above the mean.' },
        { tex: 'x = \\mu + z\\sigma = 500 + 1.28 \\times 100 = 628', text: 'Unstandardize with x = μ + zσ, the z-score formula solved for x. Multiplying z by σ turns standard deviations back into points, and adding the mean puts the answer on the score scale.' },
      ],
      answer: '\\approx 628',
    },
    art: normalFig({ mu: 500, sigma: 100, shade: [628, 860], shadeColor: EMR, shadeLabel: { text: 'top 10%', at: 745, y: 146 }, marks: [{ at: 628, label: 'cutoff 628', color: EMR }], title: 'Where does the top 10% begin?', caption: '90% of the area sits left of the dashed line, 10% to its right.', alt: 'A normal curve centered at 500 with the region to the right of 628 shaded and labeled top 10 percent' }),
  },
  {
    kind: 'example',
    head: 'Picture it first: rejected chip bags',
    body: 'Bags are filled N(10, 0.2) ounces and a bag under 9.7 oz is rejected. What proportion of bags are rejected? Sketch the curve, mark 9.7 on the left, and shade below it.',
    steps: {
      steps: [
        { tex: 'z = \\frac{9.7 - 10}{0.2} = -1.5', text: 'Standardize: (9.7 − 10)/0.2 = −0.3/0.2 = −1.5. The z is negative because 9.7 is below the mean, 1.5 standard deviations to the left.' },
        { tex: 'P(z < -1.5) = 0.0668', text: 'Rejected bags are those below 9.7, which is an area to the left, so the table applies directly with no subtraction. The area left of z = −1.5 is 0.0668.' },
        { tex: '0.0668 \\approx 6.7\\%', text: 'Convert to a percent: 0.0668 is about 6.7%, so roughly 7 bags in every 100 are rejected. A thin left tail makes sense for a cutoff 1.5σ below the mean.' },
      ],
      answer: '0.0668',
    },
    art: normalFig({ mu: 10, sigma: 0.2, shade: [9.28, 9.7], shadeColor: ROSE, shadeLabel: { text: '0.0668', at: 9.5, y: 158 }, marks: [{ at: 9.7, label: '9.7 oz, z = −1.5' }], title: 'Bag weights are N(10, 0.2) oz', caption: 'The rejected bags are the thin left tail below 9.7 ounces.', alt: 'A normal curve centered at 10 with the tail below 9.7 shaded and labeled 0.0668' }),
  },
  {
    kind: 'protip',
    head: 'Draw, mark, shade — then compute',
    body: 'Every normal problem is the same four moves. Draw the bell and mark μ. Mark the value you were given. Shade the region the question describes. Only then standardize and look up the area. The sketch tells you whether your answer should be big or small before the table does.',
    art: flow([{ label: 'Draw the curve, mark μ and the σ ticks' }, { label: 'Mark the value x (or the cutoff)' }, { label: 'Shade: left, right, or between?' }, { label: 'Standardize, look up, adjust' }], { title: 'The same four moves, every time', caption: 'If the shaded part looks small and your answer is 0.93, you shaded the wrong side.' }),
  },
  {
    kind: 'trap',
    head: 'Trap: reading the wrong side of the table',
    art: normalFig({ mu: 500, sigma: 100, shade: [140, 650], shadeLabel: { text: '0.9332 below', at: 490, y: 160 }, shade2: { range: [650, 860], color: ROSE, text: '0.0668 above', at: 745, y: 138 }, marks: [{ at: 650, label: '650, z = 1.5', color: VIO }], title: 'The two parts add to 1', caption: 'The table gives the blue part. The question may want the other one.', alt: 'A normal curve centered at 500 split at 650, with 0.9332 of the area below and 0.0668 above' }),
    body: 'The table always gives the area to the LEFT. For scores above 650 you must subtract from 1. Check the size: 650 is above the mean, so fewer than half the scores are above it.',
    compare: {
      cols: [
        { title: 'Below 650', tex: '0.9332', lines: ['Straight from the table', 'Big — most scores are below'], tone: 'ok' },
        { title: 'Above 650', tex: '1 - 0.9332 = 0.0668', lines: ['Subtract from 1', 'Small — only the right tail'], tone: 'warn' },
      ],
      note: 'The two areas must add to 1. If yours do not, you read the table for the wrong side.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: unstandardizing with the wrong sign',
    body: 'Going backwards, always use x = μ + zσ. The sign of z does the work: for the bottom 10%, z ≈ −1.28 and x = 500 + (−1.28)(100) = 372. Switching to μ − zσ invites a sign mistake: used for the top 10%, it would give 372 instead of 628.',
    compare: {
      cols: [
        { title: 'Top 10%', tex: '500 + 1.28(100) = 628', lines: ['z is positive', 'cutoff above the mean'], tone: 'ok' },
        { title: 'Bottom 10%', tex: '500 + (-1.28)(100) = 372', lines: ['z is negative', 'cutoff below the mean'], tone: 'accent' },
      ],
      note: 'One formula, two signs of z. Never flip the formula; let z carry the sign.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: between 350 and 700',
    body: 'For N(500, 100), what proportion of scores lie between 350 and 700? The ends are different numbers of σ from the mean, so plan to use the table.',
    steps: {
      steps: [
        { tex: 'z_{350} = \\frac{350 - 500}{100} = -1.5,\\quad z_{700} = \\frac{700 - 500}{100} = 2', text: 'Standardize both ends: 350 gives z = −1.5 and 700 gives z = 2. They are different distances from the mean, so one empirical-rule percent will not do.' },
        { tex: 'P(z < 2) = 0.9772', text: 'Look up the area left of the upper end, z = 2. It is 0.9772, and it covers everything below 700.' },
        { tex: 'P(z < -1.5) = 0.0668', text: 'Look up the area left of the lower end, z = −1.5. It is 0.0668 and covers everything below 350, which is more than we want to count.' },
        { tex: '0.9772 - 0.0668 = 0.9104', text: 'Subtract the small area from the big one so only the middle is left. That is 0.9104, so about 91% of scores are between 350 and 700.' },
      ],
      answer: '0.9104',
    },
  },
  {
    kind: 'summary',
    head: 'Standardize, then shade',
    body: 'Turn the value into a z-score. The table gives the area to its left. Subtract from 1 for the right side, or subtract two left areas for a middle part. To go backwards, find z from the area, then use x = μ + zσ.',
    table: {
      head: ['z', 'area to the left', 'area to the right'],
      rows: [['−1.5', '0.0668', '0.9332'], ['−1', '0.1587', '0.8413'], ['0', '0.5', '0.5'], ['1', '0.8413', '0.1587'], ['1.5', '0.9332', '0.0668']],
      note: 'Each row adds to 1. Opposite z-scores trade places.',
    },
  },
];

// ---------------- STAT-4 — Scatterplots, correlation and least-squares regression ----------------
const STUDY = [{ x: 1, y: 60 }, { x: 2, y: 65 }, { x: 3, y: 75 }, { x: 4, y: 80 }, { x: 5, y: 90 }];
const STUDY_RANGE: Range = { x: [0, 6], y: [50, 95] };
const STUDY_TICKS = { x: [1, 2, 3, 4, 5], y: [50, 60, 70, 80, 90] };

const STAT_4: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Two variables, one line through the cloud',
    body: 'Each dot is one student: hours studied across, test score up. Today you will describe the pattern, measure how tight it is, fit the best line, and use that line to predict.',
    art: scatterFig(STUDY, { range: STUDY_RANGE, ticks: STUDY_TICKS, xLabel: 'hours', yLabel: 'score', title: 'Hours studied vs. test score', caption: 'Five points climbing to the right in nearly a straight line: positive, linear, strong.', alt: 'A scatterplot of five points at (1, 60), (2, 65), (3, 75), (4, 80) and (5, 90) rising to the right' }),
  },
  {
    kind: 'concept',
    head: 'Reading a scatterplot',
    art: art(
      'Three small scatterplots: a tight band of dots rising, a loose cloud of dots rising, and a tight set of dots that bends in a curve',
      mini(14, 50, 104, TIGHT_UP, EMR) + mini(148, 50, 104, LOOSE_UP, AMB) + mini(282, 50, 104, [[1, 1], [2, 3.7], [3, 5.6], [4, 7.1], [5, 7.9], [6, 8.5], [7, 8.9], [8, 9.1], [9, 9.2]], VIO) +
        text(66, 184, 'strong, linear', { size: 14, fill: EMR }) + text(200, 184, 'weaker, linear', { size: 14, fill: AMB }) + text(334, 184, 'strong, curved', { size: 14, fill: VIO }) + text(W / 2, 224, 'all three are positive: they go up to the right', { size: 14 }),
      'Same direction, but different form and strength.',
    ),
    body: 'The EXPLANATORY variable goes across and the RESPONSE goes up. Then describe three things. Direction: up or down? Form: straight or curved? Strength: how tightly do the dots follow the pattern?',
    why: 'Each point is one individual measured twice, so the cloud shows whether the two measurements move together. Direction says whether they rise together, form says whether a straight line is a fair summary, and strength says how closely a single line follows the points.',
    compare: {
      cols: [
        { title: 'Direction', lines: ['Positive: up to the right', 'Negative: down to the right'], tone: 'accent' },
        { title: 'Form', lines: ['Linear: a straight band', 'Curved: bends'], tone: 'ok' },
        { title: 'Strength', lines: ['Strong: a tight band', 'Weak: a loose cloud'], tone: 'warn' },
      ],
      note: 'Say all three, then mention outliers, then name the variables in context.',
    },
  },
  {
    kind: 'concept',
    head: 'Correlation r',
    art: art(
      `Three small scatterplots with their correlations: a tight falling band with r = ${sgn(corr(TIGHT_DOWN))}, a loose rising cloud with r = ${f(corr(LOOSE_UP))} and a tight rising band with r = ${f(corr(TIGHT_UP))}`,
      mini(14, 54, 104, TIGHT_DOWN, ROSE) + mini(148, 54, 104, LOOSE_UP, AMB) + mini(282, 54, 104, TIGHT_UP, EMR) +
        text(66, 186, `r = ${sgn(corr(TIGHT_DOWN))}`, { size: 17, fill: ROSE }) + text(200, 186, `r = ${f(corr(LOOSE_UP))}`, { size: 17, fill: AMB }) + text(334, 186, `r = ${f(corr(TIGHT_UP))}`, { size: 17, fill: EMR }) +
        text(66, 210, 'tight, falling', { size: 13 }) + text(200, 210, 'loose, rising', { size: 13 }) + text(334, 210, 'tight, rising', { size: 13 }),
      'The sign is the direction. The size is the strength.',
    ),
    body: 'CORRELATION, written r, puts one number on the direction and strength of a straight-line pattern. It runs from −1 to 1. Near 1 or −1 the dots hug a line. Near 0 they do not.',
    why: 'Turn each x and each y into a z-score, multiply each pair, and average the products. A dot that is high in both, or low in both, gives a positive product. A dot that is high in one and low in the other gives a negative one. So r shows how consistently the dots follow a line. It has no units, and swapping x and y does not change it.',
    formula: {
      tex: '-1 \\le r \\le 1',
      note: 'The sign gives the direction, the size gives the strength. r = −0.9 is stronger than r = 0.4.',
      parts: [
        { sym: 'r > 0', means: 'the points rise to the right', tone: 'ok' },
        { sym: 'r < 0', means: 'the points fall to the right', tone: 'bad' },
        { sym: '|r| \\approx 1', means: 'the points nearly sit on a line', tone: 'accent' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'The least-squares regression line',
    body: 'The LEAST-SQUARES LINE is the line that keeps the vertical misses as small as possible overall. Write it with a hat, ŷ, because it gives predictions. For our five students it is ŷ = 51.5 + 7.5x.',
    why: 'Every line misses some dots. Square each vertical miss and add them up, and this line has the smallest total. Squaring makes one big miss cost much more than a few small ones. The line always passes through the point of means, (x̄, ȳ), which balances the misses above and below.',
    formula: {
      tex: '\\hat{y} = a + bx,\\qquad b = r\\,\\frac{s_y}{s_x},\\qquad a = \\bar{y} - b\\,\\bar{x}',
      note: 'The hat on ŷ says "predicted". The line is a model, not a list of the actual scores.',
      parts: [
        { sym: 'b', means: 'the slope — predicted change in y per 1 unit of x', tone: 'accent' },
        { sym: 'a', means: 'the intercept — predicted y when x = 0', tone: 'ok' },
        { sym: '(\\bar{x}, \\bar{y})', means: 'the point of means, always on the line: (3, 74)', tone: 'warn' },
      ],
    },
    art: scatterFig(STUDY, { range: STUDY_RANGE, ticks: STUDY_TICKS, xLabel: 'hours', yLabel: 'score', fit: { a: 51.5, b: 7.5, label: 'ŷ = 51.5 + 7.5x', at: [3.6, 86], anchor: 'end' }, mean: { x: 3, y: 74, label: '(x̄, ȳ) = (3, 74)' }, title: 'The least-squares line through the point of means', caption: 'The line passes through (3, 74) and climbs 7.5 points for every extra hour.', alt: 'The five study points with the least-squares line y-hat equals 51.5 plus 7.5x drawn through them and the point of means (3, 74) marked' }),
  },
  {
    kind: 'concept',
    head: 'Residuals: actual minus predicted',
    art: (() => {
      const Y = (x: number) => 206 - (x - 40) * 0.44;
      let b = line(34, 226, 34, 34, INK, 2) + line(34, 226, 384, 226, INK, 2) + line(40, Y(40), 372, Y(372), SKY, 3);
      b += line(130, Y(130), 130, 96, EMR, 4) + dot(130, 96, 7, AMB) + dot(130, Y(130), 5, SKY) + line(276, Y(276), 276, 164, ROSE, 4) + dot(276, 164, 7, AMB) + dot(276, Y(276), 5, SKY);
      b += text(120, 136, 'positive', { size: 15, fill: EMR, anchor: 'end' }) + text(130, 82, 'actual, above the line', { size: 14, fill: AMB }) + text(288, 140, 'negative', { size: 15, fill: ROSE, anchor: 'start' }) + text(276, 188, 'actual, below the line', { size: 14, fill: AMB }) + text(366, 50, 'the line predicts', { size: 14, fill: SKY, anchor: 'end' });
      return art('A rising line with one dot above it, joined to the line by a green segment marked positive, and one dot below it, joined by a red segment marked negative', b, 'The colored segments are the residuals.');
    })(),
    body: 'A RESIDUAL is one miss: the actual y minus the predicted y. A dot above the line has a positive residual. A dot below the line has a negative one.',
    why: 'A residual tells you how wrong one prediction was, in the units of y. For a least-squares line they always add to zero. Plot them against x: no pattern means a line fits, and a curve means it does not. The number r² says what share of the variation in y the line explains.',
    formula: {
      tex: '\\text{residual} = y - \\hat{y}',
      note: 'Actual first, predicted second. The student who studied 2 hours scored 65 against a prediction of 66.5: residual −1.5.',
      parts: [
        { sym: 'y', means: 'what actually happened — the data point', tone: 'accent' },
        { sym: '\\hat{y}', means: 'what the line said would happen', tone: 'ok' },
        { sym: 'y - \\hat{y}', means: 'the miss: how far off the prediction was', tone: 'warn' },
      ],
    },
  },
  {
    kind: 'example',
    head: 'Describe the scatterplot',
    art: scatterFig(STUDY, { range: STUDY_RANGE, ticks: STUDY_TICKS, xLabel: 'hours', yLabel: 'score', title: '(1, 60), (2, 65), (3, 75), (4, 80), (5, 90)', caption: 'What do you see, going from left to right?', alt: 'Five points at (1, 60), (2, 65), (3, 75), (4, 80) and (5, 90)' }),
    body: 'Five students: hours studied, and the score they got. Describe the relationship using direction, form and strength.',
    steps: {
      steps: [
        { text: 'Direction: as the hours go up, the scores go up, so the points rise from left to right and the association is positive.' },
        { text: 'Form: the five points nearly line up along a straight band instead of bending, so a straight line is a fair summary and the form is linear.' },
        { text: 'Strength: the points hug that line closely with very little scatter, so the relationship is strong. A loose cloud would be weak.' },
        { text: 'Unusual points: none stands apart from the pattern. Put it in context: more hours studied goes with higher test scores.' },
      ],
      answer: '\\text{positive, linear, strong}',
    },
  },
  {
    kind: 'example',
    head: 'Find the regression line',
    body: 'For the same data, x̄ = 3 and ȳ = 74. The deviations give Σ(x − x̄)(y − ȳ) = 75 and Σ(x − x̄)² = 10. Find the least-squares line.',
    steps: {
      steps: [
        { tex: 'b = \\frac{\\sum (x - \\bar{x})(y - \\bar{y})}{\\sum (x - \\bar{x})^{2}} = \\frac{75}{10} = 7.5', text: 'For the slope, divide the sum of the x-deviation times y-deviation products by the sum of squared x-deviations. This formula gives the line with the smallest squared residuals.' },
        { tex: 'a = \\bar{y} - b\\,\\bar{x} = 74 - 7.5(3) = 51.5', text: 'The least-squares line always passes through the point of means (3, 74). Substitute that point to solve for the intercept: 74 − 22.5 = 51.5.' },
        { tex: '\\hat{y} = 51.5 + 7.5x', text: 'Write the line using ŷ with a hat, because it gives predicted scores and not actual ones. The slope 7.5 is the predicted gain in score per extra hour.' },
      ],
      answer: '\\hat{y} = 51.5 + 7.5x',
    },
  },
  {
    kind: 'example',
    head: 'Interpret the slope and the intercept',
    body: 'ŷ = 51.5 + 7.5x, where x is hours studied and y is the score. Interpret the slope and the intercept in context.',
    steps: {
      steps: [
        { tex: 'b = 7.5', text: 'The slope is the number multiplying x. It is the change in ŷ when x goes up by 1, so each extra hour of study changes the predicted score by 7.5 points.' },
        { text: 'The slope is positive, so the predicted score rises. Use the word predicted, because the line is a model of an average pattern and not a promise for each student.' },
        { tex: 'a = 51.5 + 7.5(0) = 51.5', text: 'The intercept is ŷ when x = 0, found by putting 0 into the line. A student who studies 0 hours is predicted to score 51.5.' },
        { text: 'Check whether the intercept makes sense: 0 hours is just outside the data, which run from 1 to 5 hours. Treat it as where the line starts and not as a precise prediction.' },
      ],
      answer: '+7.5\\ \\text{points per hour;}\\ 51.5\\ \\text{at 0 hours (predicted)}',
    },
    compare: {
      cols: [
        { title: 'Slope 7.5', lines: ['Per extra hour of study,', 'predicted score rises 7.5 points'], tone: 'accent' },
        { title: 'Intercept 51.5', lines: ['At 0 hours of study,', 'predicted score is 51.5'], tone: 'ok' },
      ],
      note: 'Every interpretation names both variables, their units, and the word "predicted."',
    },
  },
  {
    kind: 'example',
    head: 'Predict, then find a residual',
    body: 'Using ŷ = 51.5 + 7.5x, predict the score for 3.5 hours, then find the residual for the student who studied 2 hours and scored 65.',
    steps: {
      steps: [
        { tex: '\\hat{y} = 51.5 + 7.5(3.5) = 77.75', text: 'Substitute x = 3.5 into the line. This is 3.5 hours, inside the data range of 1 to 5 hours, so predicting here is safe: 51.5 + 26.25 = 77.75.' },
        { tex: '\\hat{y} = 51.5 + 7.5(2) = 66.5', text: 'For the residual, first find the line\'s prediction at this student\'s x = 2 hours: 51.5 + 15 = 66.5. The residual compares this with what really happened.' },
        { tex: '65 - 66.5 = -1.5', text: 'Subtract actual minus predicted: 65 − 66.5 = −1.5. The negative sign says the point is below the line, so the student scored 1.5 points under the prediction.' },
      ],
      answer: '77.75;\\ \\text{residual } {-1.5}',
    },
    art: add(scatterFig(STUDY, { range: STUDY_RANGE, ticks: STUDY_TICKS, xLabel: '', yLabel: 'score', fit: { a: 51.5, b: 7.5, label: 'ŷ = 51.5 + 7.5x', at: [3.6, 86], anchor: 'end' }, resid: { x: 2, y: 65, label: '' }, title: 'The 2-hour student sits just below the line', caption: 'The line says 66.5 and the student got 65, so the dot is 1.5 below.', alt: 'The study scatterplot with its regression line and the point (2, 65) marked just below it, with a zoomed box showing predicted 66.5, actual 65 and a residual of minus 1.5' }),
      line(140, 178, 226, 150, INK, 1.4, '3 4') + rect(226, 126, 158, 88, INK, '#8B5CF622', 2, 8) + line(236, 168, 306, 142, SKY, 3) + line(272, 155, 272, 190, ROSE, 4) + dot(272, 155, 5, SKY) + dot(272, 192, 6, AMB) + text(290, 164, '66.5', { size: 13, fill: SKY, anchor: 'start' }) + text(290, 197, '65', { size: 13, fill: AMB, anchor: 'start' }) + text(330, 181, '−1.5', { size: 16, fill: ROSE, anchor: 'start' }),
    ),
  },
  {
    kind: 'example',
    head: 'Another way: slope from r and the two SDs',
    body: 'Without the cross-product sum, the slope still comes from b = r·(s_y/s_x). Use r = 0.993 and find the two standard deviations first.',
    steps: {
      steps: [
        { tex: 's_x = \\sqrt{\\tfrac{10}{4}} \\approx 1.58,\\quad s_y = \\sqrt{\\tfrac{570}{4}} \\approx 11.94', text: 'Find each standard deviation with the n − 1 formula. The squared x-deviations add to 10 and the squared y-deviations to 570, giving s_x ≈ 1.58 hours and s_y ≈ 11.94 points.' },
        { tex: 'b = r\\,\\frac{s_y}{s_x} = 0.993 \\times \\frac{11.94}{1.58} \\approx 7.5', text: 'Multiply r by the ratio s_y/s_x. The ratio converts standard deviations of y per standard deviation of x into points per hour, giving a slope of about 7.5.' },
        { tex: 'a = 74 - 7.5(3) = 51.5', text: 'Find the intercept as before. The line passes through the point of means (3, 74), so a = 74 − 22.5 = 51.5, and the line matches the first method.' },
      ],
      answer: '\\hat{y} = 51.5 + 7.5x',
    },
  },
  {
    kind: 'example',
    head: 'r² says how much the line explains',
    body: 'For the study data, r ≈ 0.993. Find and interpret r².',
    steps: {
      steps: [
        { tex: 'r^{2} = \\frac{75^{2}}{10 \\cdot 570} = \\frac{5625}{5700} \\approx 0.987', text: 'Square the correlation, using the unrounded r = 75/√5700 ≈ 0.9934 so rounding does not creep in. Squaring also removes the sign, so r² is always between 0 and 1.' },
        { text: 'Read r² as a share: it is the fraction of the variation in y that is accounted for by the linear relationship with x. So 0.987 means 98.7%.' },
        { tex: '1 - 0.987 = 0.013', text: 'The rest, 1 − 0.987 = 0.013 or 1.3%, is variation the line cannot explain. It shows up as the scatter of the points around the line.' },
        { text: 'Write the interpretation in context: 98.7% of the variation in test scores is explained by the linear relationship with hours studied.' },
      ],
      answer: '98.7\\%\\ \\text{of the variation in score is explained by hours}',
    },
    formula: {
      tex: 'r^{2} = \\frac{5625}{5700} \\approx 0.987',
      note: '"98.7% of the variation in score is explained by the linear relationship with hours studied."',
      parts: [
        { sym: 'r^{2}', means: 'always between 0 and 1, never negative', tone: 'accent' },
        { sym: '1 - r^{2}', means: 'the 1.3% left unexplained — the residual scatter', tone: 'warn' },
      ],
    },
  },
  {
    kind: 'example',
    head: 'Picture it first: 20 hours of studying',
    body: 'A classmate uses ŷ = 51.5 + 7.5x to predict the score after 20 hours of studying. Sketch where x = 20 lands compared with the data, then decide whether to trust the answer.',
    steps: {
      steps: [
        { tex: '\\hat{y} = 51.5 + 7.5(20) = 51.5 + 150 = 201.5', text: 'Substitute x = 20 into the line. The arithmetic is fine, but the result, 201.5, is an impossible test score.' },
        { tex: '20 \\gg 5', text: 'Compare 20 hours with the data, which only cover 1 to 5 hours. Predicting far outside the range of the data is called extrapolation.' },
        { text: 'We only know the line fits where we have data. Out there the relationship may bend or level off, so nothing supports the line. Do not trust the prediction.' },
      ],
      answer: '201.5 \\text{ — impossible; extrapolation}',
    },
    art: scatterFig(STUDY, { range: { x: [0, 22], y: [40, 215] }, ticks: { x: [5, 10, 15, 20], y: [50, 100, 150, 200] }, xLabel: 'hours', yLabel: 'score', fit: { a: 51.5, b: 7.5, label: 'ŷ = 51.5 + 7.5x', at: [8, 60], anchor: 'start' }, mean: { x: 20, y: 201.5, label: 'predicted 201.5?', anchor: 'end', dx: -12, dy: 4, hollow: true }, title: 'The data stop at 5 hours; the line does not', caption: 'All five points huddle at the left. At 20 hours the line predicts 201.5 — a score that cannot exist.', alt: 'The five study points clustered at the left of a wide scatterplot with the regression line extended far to the right to a hollow point at 20 hours and 201.5 points' }),
  },
  {
    kind: 'protip',
    head: 'Interpretation sentences that score full marks',
    body: 'Graders look for three things in every interpretation: the word PREDICTED, both variables named, and units. "For each additional hour studied, the predicted test score increases by 7.5 points." Use the same template for the intercept and for r², and you will never lose the point.',
    art: flow([{ label: 'Slope: "for each extra 1 [x-unit], predicted y changes by b"' }, { label: 'Intercept: "when x = 0, predicted y is a" (if x = 0 makes sense)' }, { label: 'r²: "___% of the variation in y is explained by the line"' }, { label: 'Residual: "the actual y was ___ above/below the prediction"' }], { title: 'Four sentences to memorize', caption: 'Fill the blanks with the context — hours, points, students — every time.' }),
  },
  {
    kind: 'trap',
    head: 'Trap: predicted minus actual',
    body: 'Always do ACTUAL minus PREDICTED. This student got 65 and the line said 66.5, so the residual is −1.5. Flip the order and you get +1.5, which would say the student beat the prediction.',
    compare: {
      cols: [
        { title: 'Wrong order', tex: '66.5 - 65 = +1.5', lines: ['Says: above the line', 'The point is actually below'], tone: 'bad' },
        { title: 'Right order', tex: '65 - 66.5 = -1.5', lines: ['Negative: below the line', 'Matches the picture'], tone: 'ok' },
      ],
      note: 'Check against the plot: a point below the line must have a negative residual.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: a strong r proves nothing about cause',
    body: 'r = 0.993 says the points hug a line. It does not say that studying caused the scores — maybe motivated students both study more and score higher. Correlation is never causation, and a strong correlation never licenses a prediction far outside the data either. Check the plot too: one influential point, far from the rest in x, can change r and the slope a lot.',
    compare: {
      cols: [
        { title: 'r can tell you', lines: ['direction of the pattern', 'how linear and tight it is', 'how well x predicts y inside the data'], tone: 'ok' },
        { title: 'r cannot tell you', lines: ['that x causes y', 'anything about curved patterns', 'what happens outside the data'], tone: 'bad' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: one point that moves the line',
    body: 'Add a sixth student to the study data: 10 hours, score 65. The first five gave slope 7.5 and correlation 0.993. What does the new point do to both, and why?',
    art: influenceFig({
      title: 'One influential point',
      caption: 'Dashed: the line for the first five students. Solid: the line for all six.',
      alt: 'The five study points with their steep dashed line, a sixth point far to the right at 10 hours and a score of 65, and a nearly flat solid line fitted to all six points',
    }),
    steps: {
      steps: [
        { tex: '51.5 + 7.5(10) = 126.5', text: 'Compare the new point with the old line. The line predicts 126.5 at 10 hours but the student scored 65, a miss of more than 60 points. The point is also far from the others in x, so it has high leverage.' },
        { tex: '\\hat{y} = 70.7 + 0.44x', text: 'Refit the line with technology. Squaring makes one giant miss very costly, so the line tilts down toward the new point, and the slope falls from 7.5 to about 0.44.' },
        { tex: 'r: 0.993 \\to 0.125', text: 'The six points no longer hug any line, so the correlation drops from very strong to very weak. One student out of six did all of that.' },
        { text: 'A point that changes the slope or r this much is called influential. Check that it was recorded correctly, then report the results with and without it. Do not just delete it.' },
      ],
      answer: '\\text{slope } 7.5 \\to 0.44,\\quad r: 0.993 \\to 0.125',
    },
  },
  {
    kind: 'summary',
    head: 'Describe, fit, interpret, beware',
    body: 'Describe direction, form and strength. r measures how tight a straight-line pattern is. The line predicts, and a residual is actual minus predicted. Do not predict far outside the data, and do not claim that x causes y.',
    formula: {
      tex: '\\begin{gathered} \\hat{y} = 51.5 + 7.5x \\\\ r = 0.993,\\quad r^{2} \\approx 0.987 \\end{gathered}',
      note: 'The study-hours model in one line: slope, correlation, and the share it explains.',
      parts: [
        { sym: '7.5', means: 'predicted points per extra hour', tone: 'accent' },
        { sym: '51.5', means: 'predicted score at 0 hours', tone: 'ok' },
        { sym: '0.987', means: '98.7% of score variation explained by hours', tone: 'warn' },
      ],
    },
  },
];

// ---------------- STAT-5 — Sampling: random samples, bias and survey design ----------------
const STAT_5: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Ask a few, learn about everyone',
    body: 'You cannot ask every student at a big school, so you ask some of them. Today you will choose those students fairly, name the ways to do it, and spot the mistakes that make a survey misleading.',
    art: popGrid(40, 10, [5, 9, 20, 31, 6], { numbered: true, title: 'Forty students, five chosen at random', note: 'chosen by chance: 05, 06, 09, 20, 31', caption: 'Every student had the same chance.', alt: 'A grid of forty numbered circles with students 05, 06, 09, 20 and 31 filled in as the random sample' }),
  },
  {
    kind: 'concept',
    head: 'Population, sample, parameter, statistic',
    art: art(
      'A large circle for the population of 1,200 students with an unknown proportion p, and a small circle inside it for the sample of 100 students with p-hat = 0.62',
      circle(136, 134, 104, SKY, `${SKY}18`, 3) + circle(158, 164, 48, AMB, `${AMB}33`, 3) + text(120, 72, 'population', { size: 15, fill: SKY }) + text(120, 92, '1,200', { size: 17, fill: SKY }) + text(158, 160, 'sample', { size: 15, fill: AMB }) + text(158, 180, '100', { size: 17, fill: AMB }) +
        line(222, 74, 254, 74, SKY, 1.8, '3 4') + text(262, 70, 'parameter', { size: 15, fill: SKY, anchor: 'start' }) + text(262, 92, 'p = ?', { size: 18, fill: SKY, anchor: 'start' }) + line(208, 172, 254, 172, AMB, 1.8, '3 4') + text(262, 168, 'statistic', { size: 15, fill: AMB, anchor: 'start' }) + text(262, 190, 'p̂ = 0.62', { size: 18, fill: AMB, anchor: 'start' }),
      'We know the sample. We use it to estimate the population.',
    ),
    body: 'The POPULATION is everyone you want to know about. The SAMPLE is the part you ask. A number that describes the population is a PARAMETER. A number that describes the sample is a STATISTIC.',
    why: 'We cannot measure everyone, so we measure a sample and use it to estimate a fact about the population. The statistic changes from sample to sample, but the parameter is one fixed number. That is why the symbols differ: p̂ for what we computed, p for what we want to know.',
    formula: {
      tex: '\\hat{p} = \\frac{62}{100} = 0.62',
      note: 'The hat means "from the sample." The population proportion p, of all 1,200 students, stays unknown.',
      parts: [
        { sym: '\\hat{p}', means: 'the sample proportion — a statistic', tone: 'accent' },
        { sym: 'p', means: 'the population proportion — a parameter', tone: 'ok' },
        { sym: '100', means: 'the sample size n', tone: 'warn' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'A simple random sample',
    body: 'In a SIMPLE RANDOM SAMPLE, or SRS, every group of the same size has the same chance of being chosen. Number everyone, then let random digits pick.',
    why: 'Because every group of n has the same chance, no kind of student is favored and nothing the researcher prefers can sneak in. Skipping labels over 40 just ignores digits that match nobody, and skipping repeats keeps all the chosen students different from each other.',
    table: {
      head: ['step', 'what you do'],
      rows: [['label', 'number the population 01 to 40'], ['read', 'take random digits two at a time'], ['skip', 'numbers over 40 and repeats'], ['stop', 'when the sample is full']],
      note: 'Two-digit labels because the population has 40 members; three digits for 100 to 999.',
    },
  },
  {
    kind: 'concept',
    head: 'Stratified, cluster, systematic',
    body: 'STRATIFIED: take a few at random from every group. CLUSTER: pick whole groups at random and ask everyone in them. SYSTEMATIC: start at a random spot, then take every 4th person, or every 10th.',
    why: 'Stratified sampling makes sure no group is left out, and people inside a group tend to answer alike, so the estimate is steadier. Cluster sampling saves time, because you only visit a few places. It works best when each cluster is a small copy of the whole population. In a systematic sample, the random start is what makes it fair.',
    compare: {
      cols: [
        { title: 'Stratified', lines: ['groups alike inside', 'SRS from EVERY group'], tone: 'accent' },
        { title: 'Cluster', lines: ['each group a mini-population', 'SOME groups, everyone in them'], tone: 'ok' },
        { title: 'Systematic', lines: ['random start', 'then every kth one'], tone: 'warn' },
      ],
      note: 'Stratified: a few from each. Cluster: all from a few.',
    },
    art: (() => {
      const panel = (x: number, name: string, col: string, pick: (r: number, c: number) => boolean, note: string) => {
        let b = text(x + 55, 36, name, { size: 16, fill: col });
        for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) b += pick(r, c) ? dot(x + 8 + c * 19, 62 + r * 26, 7.5, col) : circle(x + 8 + c * 19, 62 + r * 26, 6, INK, 'none', 1.4);
        return b + text(x + 55, 202, note, { size: 13, fill: col });
      };
      const strat = [[1, 4], [0, 3], [2, 5], [1, 3], [0, 4]];
      return art('Three grids of 30 people in 5 rows. Stratified: two filled in every row. Cluster: rows 2 and 4 completely filled. Systematic: every fourth person filled, counting along the rows',
        panel(12, 'stratified', SKY, (r, c) => strat[r].includes(c), 'some of each row') + panel(145, 'cluster', EMR, (r) => r === 1 || r === 3, 'all of two rows') + panel(278, 'systematic', AMB, (r, c) => (r * 6 + c) % 4 === 2, 'every 4th person') + text(W / 2, 236, 'each row is one group, such as a homeroom', { size: 13 }), 'Filled dots are the people you ask.');
    })(),
  },
  {
    kind: 'concept',
    head: 'Bias: a design that leans one way',
    body: 'BIAS is a flaw in how you choose people, and it pushes the result one way. These are four common kinds. In each one, some people have a better chance of being heard than others.',
    why: 'Bias means the errors lean one way instead of canceling out. Each of these designs gives some people a bigger or smaller chance of landing in the sample than others, so the sample systematically differs from the population, and in a predictable direction.',
    table: {
      head: ['bias', 'what goes wrong', 'example'],
      rows: [['voluntary response', 'people pick themselves', 'website poll'], ['convenience', 'only the nearest are asked', 'one mall at noon'], ['undercoverage', 'some can never be picked', 'no phone, no call'], ['nonresponse', 'picked, but no answer', 'mail never returned']],
    },
  },
  {
    kind: 'concept',
    head: 'Response bias, and why bigger does not mean better',
    art: (() => {
      const target = (cx: number) => circle(cx, 122, 76, INK, 'none', 1.6) + circle(cx, 122, 48, INK, 'none', 1.6) + circle(cx, 122, 20, ROSE, `${ROSE}33`, 2.2);
      const hits = (cx: number, pts: [number, number][], col: string) => pts.map(([x, y]) => dot(cx + x, 122 + y, 6, col)).join('');
      return art('Two targets whose center is the truth. On the first, a fair small sample gives hits scattered all around the center. On the second, a biased large sample gives hits packed tightly together away from the center',
        target(100) + target(300) + hits(100, [[-38, -26], [30, -40], [44, 22], [-20, 44], [-52, 14], [8, -12], [18, 50], [-6, -58]], EMR) + hits(300, [[40, -38], [48, -30], [36, -28], [46, -44], [54, -38], [42, -20], [32, -40], [50, -20]], AMB) +
          text(100, 26, 'fair, small sample', { size: 15, fill: EMR }) + text(300, 26, 'biased, big sample', { size: 15, fill: AMB }) + text(100, 226, 'scattered around the truth', { size: 13 }) + text(300, 226, 'tight, but off the truth', { size: 13 }), 'The center is the truth. More people tighten the hits but do not move them.');
    })(),
    body: 'RESPONSE BIAS comes from the question itself, such as a leading word. Chance makes results scatter, and a bigger sample shrinks that scatter. But a bigger sample does NOT fix bias.',
    why: 'Chance errors average out as n grows, because random ups and downs cancel each other. A bias leans the same way for every respondent, so collecting more answers only gives you more copies of the same mistake, measured more precisely. Bias has to be removed by the design.',
    formula: {
      tex: '\\begin{gathered} n \\uparrow \\;\\Rightarrow\\; \\text{variability} \\downarrow \\\\ n \\uparrow \\;\\Rightarrow\\; \\text{bias stays} \\end{gathered}',
      note: 'Only the design fixes bias; only random selection lets you generalize to the population.',
      parts: [
        { sym: '\\text{variability}', means: 'sample-to-sample wobble from chance alone', tone: 'ok' },
        { sym: '\\text{bias}', means: 'a systematic lean baked into the design', tone: 'bad' },
      ],
    },
  },
  {
    kind: 'example',
    head: 'Population, sample, or statistic?',
    body: 'A school of 1,200 students surveys 100 of them; 62% of those surveyed want a later start time. Name the population and the sample, and decide whether 62% is a parameter or a statistic.',
    steps: {
      steps: [
        { text: 'Population: the whole group we want to learn about, which here is all 1,200 students at the school.' },
        { text: 'Sample: the part of the population we actually measured, which here is the 100 students surveyed. We use it to learn about everyone.' },
        { tex: '\\hat{p} = 0.62', text: 'The 62% was computed from the sample, so it is a statistic, p̂ = 0.62. The parameter p, the percent of all 1,200 students who want a later start, stays unknown.' },
      ],
      answer: '62\\% \\text{ is a statistic}',
    },
  },
  {
    kind: 'example',
    head: 'An SRS from a random digit table',
    body: 'Choose an SRS of 5 from 40 students using the line 41050 92031 06449 05059.',
    steps: {
      steps: [
        { tex: '01,\\ 02,\\ \\ldots,\\ 40', text: 'Label the students 01 to 40. Use two-digit labels because 40 has two digits, so every student has a label of the same length.' },
        { tex: '41 \\mid 05 \\mid 09 \\mid 20 \\mid 31 \\mid 06', text: 'Read the digits two at a time. The first pair, 41, is over 40, so it matches no student and is skipped.' },
        { tex: '05,\\ 09,\\ 20,\\ 31,\\ 06', text: 'Keep each new label that is 40 or below, and skip repeats so that no student is chosen twice. The pairs 05, 09, 20, 31 and 06 all qualify.' },
        { text: 'Stop as soon as you have five labels. The remaining pairs 44, 90, 50 and 59 are never needed, so the sample is students 05, 09, 20, 31 and 06.' },
      ],
      answer: '05,\\ 09,\\ 20,\\ 31,\\ 06',
    },
    table: {
      head: ['pair', 'keep?'],
      rows: [['41', 'skip — over 40'], ['05', 'keep (1st)'], ['09', 'keep (2nd)'], ['20', 'keep (3rd)'], ['31', 'keep (4th)'], ['06', 'keep (5th) — done']],
      mark: 5,
      note: 'Five labels in hand, so 44, 90, 50 and 59 are never read.',
    },
  },
  {
    kind: 'example',
    head: 'Plan A or plan B: name the design',
    body: 'A principal wants student opinions on the cafeteria. Plan A: an SRS of 10 from each grade, 9–12. Plan B: pick 3 homerooms at random and survey everyone in them. Name each design.',
    steps: {
      steps: [
        { text: 'Both plans first split the school into groups, so the question is what happens next: are SOME people taken from EVERY group, or EVERYONE from SOME groups?' },
        { text: 'Plan A takes 10 students from each of the four grades, using an SRS inside each grade. Every grade gets a voice, which is stratified random sampling.' },
        { text: 'Plan B picks three whole homerooms at random and surveys everyone inside them. It chooses entire groups rather than individual people, which is cluster sampling.' },
        { text: 'Compare the goals: stratified sampling guarantees each grade is represented, while cluster sampling saves time because only three rooms need to be visited.' },
      ],
      answer: '\\text{A: stratified;}\\ \\text{B: cluster}',
    },
    compare: {
      cols: [
        { title: 'Plan A — stratified', lines: ['strata = grades', '10 from EACH grade', 'every grade represented'], tone: 'accent' },
        { title: 'Plan B — cluster', lines: ['clusters = homerooms', 'ALL of 3 random homerooms', 'cheap: three rooms to visit'], tone: 'ok' },
      ],
    },
    art: popGrid(40, 8, [1, 2, 3, 4, 5, 6, 7, 8, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32], { rowLabels: ['room 1', 'room 2', 'room 3', 'room 4', 'room 5'], title: 'Cluster: three whole homerooms', note: 'rooms 1, 3, 4 drawn — everyone inside is surveyed', caption: 'Plan B picks rooms, not students. Whole rows light up.', alt: 'Five rows of eight circles labeled room 1 to room 5, with every circle in rooms 1, 3 and 4 filled in' }),
  },
  {
    kind: 'example',
    head: '88% say taxes are too high',
    body: 'A news website asks readers to click "yes" or "no" on whether taxes are too high; 88% click yes. What kind of bias is this, and which way does it push the result?',
    steps: {
      steps: [
        { text: 'Ask who chose the respondents. Nobody did: readers decided for themselves whether to click, and the site did not select them.' },
        { text: 'A sample made of people who choose themselves is a voluntary response sample. People with strong feelings are far more likely to bother to respond, so their voices are over-represented.' },
        { text: 'Find the direction: angry readers click more, so the 88% probably overstates the proportion of all people who think taxes are too high.' },
        { text: 'Counting more clicks cannot repair this, because the design is the flaw. Only random selection of who is asked could remove the bias.' },
      ],
      answer: '\\text{voluntary response bias; overstates}',
    },
    compare: {
      cols: [
        { title: 'What happened', lines: ['readers selected themselves', 'the angry click more', '88% is inflated'], tone: 'bad' },
        { title: 'What would fix it', lines: ['the site chooses who to ask', 'an SRS of its readers', 'follow up with non-responders'], tone: 'ok' },
      ],
      note: 'Name the bias AND the direction: this one overstates how many think taxes are too high.',
    },
  },
  {
    kind: 'example',
    head: 'Another way: a random number generator',
    body: 'Instead of a digit table, ask a calculator for random integers from 1 to 40 until you have five different ones. Suppose it gives 17, 3, 3, 28, 40, 9. Which students are in the sample?',
    steps: {
      steps: [
        { text: 'Label the students 1 to 40 and have the calculator pick random integers in that range. No label is too large, so nothing is skipped for size.' },
        { text: 'Keep 17, then 3. The second 3 is a repeat, and an SRS cannot choose the same student twice, so skip it.' },
        { text: 'Keep 28 and 40. The 40 is allowed because the range runs from 1 up to and including 40.' },
        { text: 'Keep 9 to reach five different students, then stop. Any method that gives every group of five the same chance is an SRS, so this is as valid as the table.' },
      ],
      answer: '17,\\ 3,\\ 28,\\ 40,\\ 9',
    },
    table: {
      head: ['generated', 'keep?'],
      rows: [['17', 'keep'], ['3', 'keep'], ['3', 'skip — repeat'], ['28', 'keep'], ['40', 'keep — 40 is allowed'], ['9', 'keep — five in hand']],
      mark: 2,
      note: 'With a generator there is nothing to skip for size, only repeats.',
    },
  },
  {
    kind: 'example',
    head: 'A question that answers itself',
    body: 'A survey asks: "Do you agree that overpaid athletes should be taxed more?" What is wrong with the question, and how would you fix it?',
    steps: {
      steps: [
        { text: 'Read the wording for loaded words. "Overpaid" is a verdict hiding inside the question, telling the respondent what to think before they answer.' },
        { text: 'Wording that pushes people toward one answer is a leading question, and it causes response bias. The answers lean toward yes because of the question, not because of true opinions.' },
        { text: 'Fix it by removing the loaded word and offering both sides: "Should professional athletes pay a higher tax rate?" Neutral wording lets people give their own opinion.' },
      ],
      answer: '\\text{leading question; rewrite it neutrally}',
    },
    compare: {
      cols: [
        { title: 'Leading', lines: ['"Do you agree that OVERPAID athletes…"', 'pushes toward yes'], tone: 'bad' },
        { title: 'Neutral', lines: ['"Should professional athletes pay a higher tax rate?"', 'no verdict in the wording'], tone: 'ok' },
      ],
    },
  },
  {
    kind: 'example',
    head: 'Picture it first: every 10th shopper',
    body: 'A store wants a systematic sample of 50 of the 500 shoppers who enter today. Picture the shoppers in a line of 500. Find the gap and describe how to choose them.',
    steps: {
      steps: [
        { tex: '500 \\div 50 = 10', text: 'Divide the population by the sample size: 500 ÷ 50 = 10. Taking every 10th shopper from a line of 500 gives exactly 50, so the gap is k = 10.' },
        { tex: '\\text{start} \\in \\{1, \\ldots, 10\\},\\ \\text{say } 7', text: 'Choose the starting point at random from 1 to 10, say 7. That one random choice is what makes the sample random, because every later pick follows from it.' },
        { tex: '7,\\ 17,\\ 27,\\ \\ldots,\\ 497', text: 'Add 10 each time: 7, 17, 27, 37 and so on up to 497. That is 50 shoppers, one from each block of ten.' },
      ],
      answer: '\\text{every 10th shopper from a random start}',
    },
    formula: {
      tex: 'k = \\frac{N}{n} = \\frac{500}{50} = 10',
      note: 'Random start from 1 to k, then every kth individual.',
      parts: [
        { sym: 'N', means: 'the population size, 500 shoppers', tone: 'accent' },
        { sym: 'n', means: 'the sample size you want, 50', tone: 'ok' },
        { sym: 'k', means: 'the gap between chosen shoppers', tone: 'warn' },
      ],
    },
    art: popGrid(50, 10, [7, 17, 27, 37, 47], { numbered: true, title: 'Every 10th shopper after a random start of 7', note: 'k = 10: shoppers 7, 17, 27, 37, 47, …', caption: 'The first fifty shoppers in the line. One random start, then a fixed gap.', alt: 'Five rows of ten numbered circles with shoppers 7, 17, 27, 37 and 47 filled in — one in each row' }),
  },
  {
    kind: 'protip',
    head: 'Name the bias, then say which way it leans',
    body: 'A full-credit answer about bias has two parts: what the flaw is, and the direction it pushes the result. "Voluntary response bias; people angry about taxes are more likely to click, so 88% overstates the true proportion." Never stop at the name.',
    art: flow([{ label: 'Who could never be chosen? → undercoverage' }, { label: 'Who chose themselves? → voluntary response' }, { label: 'Who was asked only because they were handy? → convenience' }, { label: 'Did the wording push an answer? → response bias' }], { title: 'Four questions to find the flaw', caption: 'Ask them in order, then state whether the estimate is too high or too low.' }),
  },
  {
    kind: 'trap',
    head: 'Trap: a bigger sample cures bias',
    body: 'Ten thousand clicks sound better than a hundred. But if the clickers chose themselves, it is still a voluntary response sample. More people shrink the scatter. Only a better DESIGN removes the bias.',
    compare: {
      cols: [
        { title: 'Bigger n fixes', lines: ['sample-to-sample variability', 'the margin of error'], tone: 'ok' },
        { title: 'Bigger n does NOT fix', lines: ['voluntary response', 'undercoverage', 'leading questions'], tone: 'bad' },
      ],
    },
  },
  {
    kind: 'trap',
    head: 'Trap: mixing up stratified and cluster',
    body: 'Both designs start by splitting the population into groups. The difference is what happens next. Stratified takes SOME from EVERY group. Cluster takes EVERY member of SOME groups. Ten from each grade is stratified; all of three homerooms is cluster.',
    compare: {
      cols: [
        { title: 'Stratified', lines: ['some from every group', 'groups chosen on purpose', 'goal: represent every group'], tone: 'accent' },
        { title: 'Cluster', lines: ['everyone from some groups', 'groups chosen at random', 'goal: save time and travel'], tone: 'ok' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: a proportional stratified sample',
    body: 'The 1,200 students are 400 ninth graders, 300 tenth, 300 eleventh and 200 twelfth. Take a stratified sample of 120 in which each grade is represented in proportion to its size.',
    steps: {
      steps: [
        { tex: '\\frac{120}{1200} = 0.10', text: 'Find the overall sampling fraction: 120 of 1,200 is 0.10, or 10%. Proportional sampling uses the same fraction in every grade, so each grade appears as it does in the school.' },
        { tex: '0.10 \\times 400 = 40,\\quad 0.10 \\times 300 = 30', text: 'Apply 10% to the ninth and tenth graders: 0.10 × 400 = 40 ninth graders and 0.10 × 300 = 30 tenth graders.' },
        { tex: '0.10 \\times 300 = 30,\\quad 0.10 \\times 200 = 20', text: 'Apply 10% to the eleventh and twelfth graders: 0.10 × 300 = 30 eleventh graders and 0.10 × 200 = 20 twelfth graders.' },
        { tex: '40 + 30 + 30 + 20 = 120', text: 'Check the total: the grade samples must add to the 120 we wanted, and they do. Each group is then chosen by an SRS within its own grade.' },
      ],
      answer: '40,\\ 30,\\ 30,\\ 20',
    },
  },
  {
    kind: 'summary',
    head: 'Random selection is the whole game',
    body: 'A statistic from the sample estimates a parameter of the population. Every good design uses chance somewhere. Bias comes from the design, and no sample size can cure it.',
    table: {
      head: ['design', 'how it chooses', 'example'],
      rows: [['SRS', 'random digits', '5 of 40 students'], ['stratified', 'some of every group', '10 from each grade'], ['cluster', 'all of some groups', '3 whole homerooms'], ['systematic', 'random start, then every kth', 'every 10th student']],
    },
  },
];

// ---------------- STAT-6 — Experiments vs observational studies; randomization, confounding ----------------

/** Breakfast, sleep and grades: the confounder points at both. */
const confoundFig = (() => {
  let b = text(W / 2, 28, 'Which one raised the grades?', { size: 13, fill: VIO });
  b += fades(rect(60, 150, 110, 40, SKY, `${SKY}22`, 2.4, 10), 0.1) + text(115, 175, 'breakfast', { size: 13, fill: SKY });
  b += fades(rect(230, 150, 110, 40, EMR, `${EMR}22`, 2.4, 10), 0.2) + text(285, 175, 'grades', { size: 13, fill: EMR });
  b += fades(rect(145, 56, 110, 40, ROSE, `${ROSE}22`, 2.4, 10), 0.3) + text(200, 81, 'sleep', { size: 13, fill: ROSE });
  b += draws(arrow(170, 96, 122, 148, ROSE, 2.4), 80, 0.5);
  b += draws(arrow(230, 96, 278, 148, ROSE, 2.4), 80, 0.5);
  b += line(172, 170, 226, 170, INK, 2, '6 5', 0.6) + text(200, 162, '?', { size: 14, op: 0.7 });
  b += text(W / 2, 226, 'sleep is the confounding variable', { size: 14, fill: ROSE });
  return art('Three boxes: breakfast and grades side by side with a dashed question mark between them, and sleep above with arrows pointing to both', b, 'Breakfast eaters also sleep more. Either one could explain the higher grades.');
})();

/** Twenty walkers, two soles each: the matched pairs design, five walkers shown. */
const pairsFig = (() => {
  const order = ['XY', 'YX', 'YX', 'XY', 'YX'];
  let b = text(W / 2, 28, 'Each walker wears both soles; a coin picks the foot', { size: 12, fill: VIO });
  order.forEach((o, i) => {
    const cx = 50 + i * 75;
    b += text(cx - 15, 94, 'L', { size: 9, op: 0.6 }) + text(cx + 15, 94, 'R', { size: 9, op: 0.6 });
    [o[0], o[1]].forEach((m, k) => {
      const x = cx - 30 + k * 32;
      const col = m === 'X' ? SKY : AMB;
      b += fades(rect(x, 104, 28, 28, col, `${col}33`, 2.2, 6), 0.15 * i + 0.1 * k);
      b += text(x + 14, 123, m, { size: 13, fill: col });
    });
    b += text(cx, 156, `walker ${i + 1}`, { size: 10, op: 0.7 });
  });
  b += text(W / 2, 200, 'X = sole material X     Y = sole material Y', { size: 11, op: 0.75 });
  b += text(W / 2, 226, 'compare the two soles within each walker, then average', { size: 11, fill: EMR });
  return art('Five walkers, each with a left and right box marked X or Y in a random order, showing both sole materials worn by every person', b, 'Every walker is a block of two. The left-right assignment is randomized by coin flip.');
})();

const STAT_6: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Who gets what? Let chance decide',
    body: 'Forty tomato plants, two fertilizers. Chance decides which twenty get A and which twenty get B. Today you will see why letting chance decide is what allows an experiment to show cause and effect.',
    art: popGrid(40, 10, [1, 4, 6, 7, 10, 12, 15, 16, 19, 21, 22, 25, 28, 29, 31, 34, 35, 38, 39, 40], { title: 'Forty tomato plants, split by chance', note: 'filled = fertilizer A, hollow = fertilizer B', caption: 'A random number generator picked the twenty A plants. The rest get B.', alt: 'A grid of forty circles with twenty filled in at random for fertilizer A and twenty hollow for fertilizer B' }),
  },
  {
    kind: 'concept',
    head: 'Observe, or impose?',
    body: 'In an OBSERVATIONAL STUDY you only record what people already do. In an EXPERIMENT you decide what each subject gets, called the treatment, and watch what happens. If chance decides, you can show cause and effect.',
    why: 'In an observational study the subjects sort themselves into groups, so the groups may differ in many ways besides the one you study. Only when researchers assign the treatment by chance can the groups be made alike, so that any difference in response can be traced to the treatment.',
    compare: {
      cols: [
        { title: 'Observational study', lines: ['subjects choose their own group', 'researchers only record', 'shows association'], tone: 'warn' },
        { title: 'Experiment', lines: ['researchers assign the treatment', 'chance decides who gets what', 'can show cause'], tone: 'ok' },
      ],
      note: 'The test question: did the researchers DECIDE who got the treatment?',
    },
  },
  {
    kind: 'concept',
    head: 'Factors, levels, treatments, response',
    art: (() => {
      let b = text(252, 34, 'factor 2: water', { size: 15, fill: SKY }) + text(186, 60, 'daily', { size: 15, fill: SKY }) + text(318, 60, 'weekly', { size: 15, fill: SKY });
      b += text(14, 78, 'factor 1:', { size: 14, fill: AMB, anchor: 'start' }) + text(14, 96, 'fertilizer', { size: 14, fill: AMB, anchor: 'start' });
      ['A', 'B'].forEach((g, r) => {
        b += text(100, 118 + r * 78, g, { size: 20, fill: AMB });
        ['daily', 'weekly'].forEach((w, c) => {
          b += rect(122 + c * 132, 76 + r * 78, 126, 70, EMR, `${EMR}22`, 2.6, 8) + text(185 + c * 132, 104 + r * 78, `treatment ${r * 2 + c + 1}`, { size: 14, fill: EMR }) + text(185 + c * 132, 128 + r * 78, `${g}, ${w}`, { size: 15 });
        });
      });
      return art('A grid with fertilizers A and B down the side and daily and weekly watering across the top, making four numbered treatments', b, 'Two choices times two choices makes four treatments.');
    })(),
    body: 'A FACTOR is something you change. Its LEVELS are the choices for it. A TREATMENT is one full combination, like fertilizer A with daily water. The RESPONSE is what you measure at the end, such as height.',
    why: 'A treatment is what is actually done to a subject, so it must name a level of every factor at once. With two fertilizers and two watering schedules, each plant gets one fertilizer and one schedule, which is 2 choices times 2 choices, or 4 different combinations.',
    formula: {
      tex: '2 \\times 2 = 4 \\text{ treatments}',
      note: 'Every combination is its own treatment: A-daily, A-weekly, B-daily, B-weekly.',
      parts: [
        { sym: '2', means: 'fertilizer levels: A, B', tone: 'accent' },
        { sym: '\\times\\, 2', means: 'watering levels: daily, weekly', tone: 'ok' },
        { sym: '4', means: 'treatment groups to randomize plants into', tone: 'warn' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'Confounding: two explanations tangled together',
    body: 'Students who eat breakfast get better grades. But they may also sleep more. So was it the breakfast or the sleep? Sleep is a CONFOUNDING variable: it is tangled up with breakfast, and you cannot tell them apart.',
    why: 'If two things always change together, the response cannot be credited to either one alone. Breakfast eaters differ in sleep as well, so higher grades could come from either. The two are mixed, and no amount of extra data can separate them. Only the design can.',
    art: confoundFig,
  },
  {
    kind: 'concept',
    head: 'Three principles of good design',
    body: 'COMPARE at least two groups. RANDOMIZE: let chance decide who gets what, so hidden differences spread evenly. REPLICATE: use many subjects, so that luck averages out.',
    why: 'Without a second group you cannot know what would have happened anyway. Chance makes the groups alike in every way, even ones nobody thought to measure. With many subjects, good and bad luck even out. If a difference is still too big for luck to explain well, we call it statistically significant.',
    formula: {
      tex: '\\text{compare} \\;+\\; \\text{randomize} \\;+\\; \\text{replicate}',
      note: 'Random assignment is what handles confounding: the groups start out alike in sleep, income, everything.',
      parts: [
        { sym: '\\text{compare}', means: 'two or more groups, often one a control', tone: 'accent' },
        { sym: '\\text{randomize}', means: 'chance assigns subjects to treatments', tone: 'ok' },
        { sym: '\\text{replicate}', means: 'many subjects per group — here 20 plants each', tone: 'warn' },
      ],
    },
    art: (() => {
      const dots = (x: number, y: number, n: number, cols: number, tall: number[]) => Array.from({ length: n }, (_, i) => dot(x + (i % cols) * 15, y + Math.floor(i / cols) * 15, 5.5, tall.includes(i) ? ROSE : INK)).join('');
      let b = text(20, 52, 'compare', { size: 16, fill: SKY, anchor: 'start' }) + rect(150, 26, 88, 42, SKY, `${SKY}22`, 2.4, 8) + text(194, 53, 'group A', { size: 15, fill: SKY }) + text(260, 53, 'vs', { size: 15 }) + rect(282, 26, 88, 42, AMB, `${AMB}22`, 2.4, 8) + text(326, 53, 'group B', { size: 15, fill: AMB });
      b += text(20, 122, 'randomize', { size: 16, fill: EMR, anchor: 'start' }) + dots(154, 105, 12, 4, [0, 3, 5, 10]) + text(177, 156, 'mixed', { size: 13 }) + arrow(216, 120, 250, 104, EMR, 2.4) + arrow(216, 120, 250, 136, EMR, 2.4) + dots(266, 102, 6, 6, [1, 4]) + dots(266, 138, 6, 6, [0, 3]) + text(362, 107, 'A', { size: 14, fill: SKY, anchor: 'start' }) + text(362, 143, 'B', { size: 14, fill: AMB, anchor: 'start' });
      b += text(20, 206, 'replicate', { size: 16, fill: VIO, anchor: 'start' }) + dots(154, 192, 28, 14, []) + text(252, 232, 'many in each group, not one or two', { size: 13 });
      return art('Three rows. Compare: group A versus group B. Randomize: a mixed set of dots, four of them red, splits by chance into two groups with two red dots each. Replicate: a large number of dots', b, 'The red dots are a hidden difference. Chance tends to share it out.');
    })(),
  },
  {
    kind: 'concept',
    head: 'Placebo, blinding, blocking',
    art: (() => {
      const pill = (x: number, lab: string, col: string) => rect(x, 60, 128, 58, INK, `${INK === 'currentColor' ? '#8B5CF6' : INK}22`, 2.6, 29) + line(x + 64, 60, x + 64, 118, INK, 2) + text(x + 32, 96, '?', { size: 24 }) + text(x + 96, 96, '?', { size: 24 }) + line(x + 64, 128, x + 64, 150, col, 2, '4 4') + text(x + 64, 170, lab, { size: 16, fill: col });
      return art('Two capsules that look exactly the same, each marked with question marks. A hidden key says one is the new pill and the other is a sugar pill', text(W / 2, 36, 'what everyone sees', { size: 15 }) + pill(50, 'new pill', EMR) + pill(222, 'sugar pill', AMB) + text(W / 2, 212, 'only the sealed list knows which is which', { size: 14, fill: VIO }), 'They must look the same, or people will guess.');
    })(),
    body: 'A PLACEBO is a fake treatment that looks real, because people often feel better just from taking something. BLINDING means the subjects do not know which one they got. If the people measuring do not know either, it is double-blind.',
    why: 'If you know you got the real pill, hope alone can make you feel better, and a doctor who knows may rate you higher. When nobody knows, both groups hope equally, and the only difference left is the pill. Blocking is another tool: put similar subjects together first, then randomize inside each block. Matched pairs are blocks of two.',
    compare: {
      cols: [
        { title: 'Placebo + blinding', lines: ['both groups expect the same', 'nobody can nudge the result'], tone: 'accent' },
        { title: 'Blocking', lines: ['group similar subjects first', 'randomize inside each block'], tone: 'ok' },
        { title: 'Matched pairs', lines: ['blocks of two', 'or one person gets both'], tone: 'warn' },
      ],
    },
  },
  {
    kind: 'example',
    head: 'Coffee and heart disease',
    body: 'Researchers look at hospital records and find that people who drink 3+ cups of coffee a day have less heart disease. Is this an experiment or an observational study, and can we conclude coffee prevents heart disease?',
    steps: {
      steps: [
        { text: 'Ask who decided how much coffee each person drank. The people did. The researchers did not hand out any coffee.' },
        { text: 'The researchers only looked at records of what people already do. No treatment was given, so this is an observational study and not an experiment.' },
        { text: 'Coffee drinkers may also differ in exercise, income or age, and any of those could affect the heart. So we can say the two go together, but not that coffee prevents disease.' },
      ],
      answer: '\\text{observational; it cannot show cause}',
    },
  },
  {
    kind: 'example',
    head: 'Design the tomato experiment',
    body: 'You have 40 tomato plants and two fertilizers, A and B. Design a completely randomized experiment to compare them.',
    steps: {
      steps: [
        { tex: '1, 2, \\ldots, 40', text: 'Number every plant from 1 to 40, so a random number generator can pick them and nobody chooses by hand.' },
        { tex: '20 \\to A,\\quad 20 \\to B', text: 'Pick 20 different numbers at random for fertilizer A. The other 20 get B. Chance spreads the strong and weak plants across both groups.' },
        { text: 'Give every plant the same light, water and soil. Then the fertilizer is the only planned difference between the groups.' },
        { tex: '\\bar{x}_A \\text{ vs } \\bar{x}_B', text: 'After 8 weeks, measure every plant and compare the two mean heights. A gap too big for luck points to the fertilizer.' },
      ],
      answer: '\\text{randomize, then compare means}',
    },
    art: (() => {
      const box = (x: number, y: number, w: number, h: number, a: string, b2: string, col: string) => rect(x, y, w, h, col, `${col}22`, 2.6, 9) + text(x + w / 2, y + h / 2 - 3, a, { size: 15, fill: col }) + text(x + w / 2, y + h / 2 + 16, b2, { size: 13 });
      return art('A diagram: 40 plants are split by random numbers into group A with 20 plants and group B with 20 plants, and the mean heights of the two groups are compared after 8 weeks',
        box(8, 98, 82, 60, '40 plants', 'numbered', VIO) + text(104, 48, 'random', { size: 14, fill: ROSE }) + text(104, 65, 'numbers', { size: 14, fill: ROSE }) + arrow(94, 118, 136, 82, ROSE, 2.6) + arrow(94, 138, 136, 174, ROSE, 2.6) +
          box(142, 42, 112, 60, '20 get A', 'same care', SKY) + box(142, 154, 112, 60, '20 get B', 'same care', AMB) + arrow(258, 78, 296, 114, INK, 2.4) + arrow(258, 178, 296, 142, INK, 2.4) + box(300, 98, 94, 60, 'compare', 'mean heights', EMR), 'Chance makes the split. Only the fertilizer differs.');
    })(),
  },
  {
    kind: 'example',
    head: 'Two factors, four treatments',
    body: 'An experiment tests fertilizer type (A, B) and watering (daily, weekly) on plant growth. Name the factors and the response, and count the treatments.',
    steps: {
      steps: [
        { text: 'Factors are what the researchers change. Fertilizer type has 2 levels, A and B, and the watering schedule has 2 levels, daily and weekly.' },
        { text: 'The response is what is measured to see the effect: plant growth, such as the height gained. It is not something the researchers set.' },
        { tex: '2 \\times 2 = 4', text: 'A treatment is one combination of levels, one from each factor, so count treatments by multiplying the numbers of levels: 2 × 2 = 4.' },
        { text: 'List them to check: A-daily, A-weekly, B-daily and B-weekly. With 40 plants, randomly assign 10 plants to each of the four treatments so the groups are equal in size.' },
      ],
      answer: '2 \\text{ factors, } 4 \\text{ treatments}',
    },
    table: {
      head: ['', 'daily watering', 'weekly watering'],
      rows: [['fertilizer A', 'A-daily', 'A-weekly'], ['fertilizer B', 'B-daily', 'B-weekly']],
      note: 'Each cell is a treatment. With 40 plants, randomize 10 into each cell.',
    },
  },
  {
    kind: 'example',
    head: 'Breakfast and grades: find the confounder',
    body: 'A study finds students who eat breakfast earn higher grades. Name a possible confounding variable and explain how it could be the real cause.',
    steps: {
      steps: [
        { text: 'This is an observational study: students chose for themselves whether to eat breakfast. Because the groups chose themselves, they may differ in other ways too.' },
        { text: 'Pick a variable that differs between the groups: breakfast eaters may also sleep more hours, or have more support at home.' },
        { text: 'Check that it also affects the response: more sleep helps students concentrate, so it tends to raise grades on its own.' },
        { text: 'Because sleep goes along with breakfast and also affects grades, the two effects are mixed up. We cannot tell which one raised the grades, which makes sleep a confounder.' },
      ],
      answer: '\\text{sleep: differs between groups and affects grades}',
    },
    compare: {
      cols: [
        { title: 'Explanatory', lines: ['eats breakfast or not', 'chosen by the student'], tone: 'accent' },
        { title: 'Confounder', lines: ['hours of sleep (or home support)', 'differs between the two groups', 'also affects grades'], tone: 'bad' },
      ],
      note: 'A confounder must do two things: differ between the groups AND affect the response.',
    },
  },
  {
    kind: 'example',
    head: 'Another way: block before you randomize',
    body: 'Suppose half the 40 tomato plants sit on a sunny bench and half on a shady one. Instead of hoping chance balances the sunlight, block on it. How do you randomize?',
    steps: {
      steps: [
        { tex: '\\text{block 1: sunny (20)},\\quad \\text{block 2: shady (20)}', text: 'Group the plants by the bench they sit on, since sunlight is a known source of variation. The sunny plants form one block and the shady plants form another.' },
        { tex: '10 \\to A,\\ 10 \\to B \\text{ in each block}', text: 'Within each block, randomly assign 10 plants to A and 10 to B. Randomizing inside blocks keeps both fertilizers equally represented in sun and shade.' },
        { tex: '\\bar{x}_A - \\bar{x}_B \\text{ per bench}', text: 'Compare A with B within each bench first, then combine. Each comparison is made under equal light, so bench-to-bench differences cannot pass for a fertilizer effect.' },
      ],
      answer: '\\text{randomized block design}',
    },
    art: popGrid(40, 10, [2, 3, 6, 9, 11, 13, 14, 17, 18, 20, 21, 24, 25, 28, 30, 32, 33, 36, 37, 39], { rowLabels: ['sunny', 'sunny', 'shady', 'shady'], title: 'Blocked by bench, randomized inside each', note: 'filled = A: 10 on each bench; hollow = B', caption: 'Ten A plants and ten B plants on the sunny bench, and the same on the shady bench.', alt: 'Four rows of ten circles, the top two rows labeled sunny and the bottom two shady, with ten filled circles in each pair of rows' }),
  },
  {
    kind: 'example',
    head: 'A sugar pill and a blindfold',
    body: 'A company tests a new headache pill. Why give half the subjects a sugar pill, and why keep both the subjects and the doctors from knowing who got which?',
    steps: {
      steps: [
        { text: 'Placebo control: measures how much improvement comes from expectation alone.' },
        { text: 'Blind the subjects: hoping the pill works can itself reduce reported pain.' },
        { text: 'Blind the doctors too: an evaluator who knows the group may rate pain differently.' },
      ],
      answer: '\\text{placebo control, double-blind}',
    },
  },
  {
    kind: 'example',
    head: 'Picture it first: one walker, two soles',
    body: 'A shoe company compares two sole materials for wear. Each of 20 volunteers wears material X on one foot and Y on the other, the foot chosen by coin flip. Name the design and say why it beats giving 10 people each material.',
    steps: {
      steps: [
        { text: 'Picture one walker: both feet take the same steps over the same ground, so the two soles face exactly the same conditions. Differences in walking habits are removed by the design.' },
        { text: 'Each person is a block of two measurements and both treatments are given to every pair, so this is a matched pairs design.' },
        { text: 'Flip a coin for each walker to decide which foot gets X. Random assignment inside each pair stops a left-foot or right-foot habit from being mistaken for a material effect.' },
        { text: 'Compare the wear of X and Y within each walker, then average the differences. People vary widely in how hard they walk, and pairing cancels that variation, so this beats giving 10 people each material.' },
      ],
      answer: '\\text{matched pairs design}',
    },
    art: pairsFig,
  },
  {
    kind: 'protip',
    head: 'Describe a design in three labeled boxes',
    body: 'When a question says "describe an experiment," graders look for three things: how subjects were randomly assigned (say the method), what each group received, and what response was measured and compared. A quick diagram with those three boxes earns the points faster than a paragraph.',
    art: flow([{ label: 'Random assignment — say how: numbers, generator, coin' }, { label: 'Group 1: treatment A · Group 2: treatment B or placebo' }, { label: 'Measure the response and compare the groups' }], { title: 'The three-box diagram', caption: 'Add "double-blind" or "blocked by ___" when the situation calls for it.' }),
  },
  {
    kind: 'trap',
    head: 'Trap: random sampling vs random assignment',
    body: 'Both use chance, but for different jobs. Random SAMPLING picks who is in the study, so you can speak about the whole population. Random ASSIGNMENT picks who gets which treatment, so you can speak about cause.',
    compare: {
      cols: [
        { title: 'Random sampling', lines: ['who gets INTO the study', 'buys: generalize to population'], tone: 'accent' },
        { title: 'Random assignment', lines: ['who gets WHICH treatment', 'buys: cause and effect'], tone: 'ok' },
      ],
      note: 'An experiment without random assignment cannot establish cause, however large.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: "they signed up, so it worked"',
    body: 'Students who sign up for tutoring score higher than those who do not. That is not evidence tutoring works: the students chose tutoring themselves, and the motivated ones are the ones who sign up. Motivation is confounded with tutoring. Only random assignment to tutoring or no tutoring could settle it.',
    compare: {
      cols: [
        { title: 'Self-selected', lines: ['students chose tutoring', 'motivation rides along', 'cannot conclude cause'], tone: 'bad' },
        { title: 'Randomly assigned', lines: ['a coin picks who is tutored', 'motivation balanced across groups', 'can conclude cause'], tone: 'ok' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: three fertilizers, two schedules, two benches',
    body: 'An experiment uses 3 fertilizers and 2 watering schedules on 60 plants, blocked by two benches of 30. How many treatments, how many plants per treatment, and how many per treatment on each bench?',
    steps: {
      steps: [
        { tex: '3 \\times 2 = 6', text: 'Treatments are all the combinations of one level from each factor, so multiply: 3 fertilizers times 2 schedules makes 6 treatments.' },
        { tex: '60 \\div 6 = 10', text: 'Divide the 60 plants equally among the 6 treatments, so each treatment gets 60 ÷ 6 = 10 plants. Equal groups make for fair comparisons.' },
        { tex: '30 \\div 6 = 5', text: 'Blocking repeats the design on each bench. A bench has 30 plants shared among 6 treatments, so each treatment gets 30 ÷ 6 = 5 plants on that bench.' },
        { tex: '5 \\times 2 = 10', text: 'Check: 5 plants per treatment on each of 2 benches gives 5 × 2 = 10 plants per treatment, which matches the overall figure.' },
      ],
      answer: '6;\\ 10;\\ 5',
    },
    formula: {
      tex: '3 \\times 2 = 6 \\text{ treatments},\\qquad \\frac{60}{6} = 10 \\text{ per treatment},\\qquad \\frac{30}{6} = 5 \\text{ per treatment per bench}',
      note: 'Blocking does not change the number of treatments — it repeats the whole design inside every block.',
      parts: [
        { sym: '6', means: 'every fertilizer with every schedule', tone: 'accent' },
        { sym: '5', means: 'plants in each of the 6 cells on each bench', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'summary',
    head: 'Impose, randomize, compare',
    body: 'An experiment decides who gets what. An observational study only watches. Letting chance assign the treatments spreads hidden differences evenly, and that is what lets you talk about cause.',
    table: {
      head: ['tool', 'what it does'],
      rows: [['random assignment', 'spreads hidden differences evenly'], ['control or placebo', 'gives something to compare with'], ['double-blind', 'keeps hopes out of the results'], ['blocking', 'removes a difference you know about']],
    },
  },
];

// ---------------- STAT-7 — Probability rules, conditional probability and independence ----------------
const STAT_7: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'The rules that combine chances',
    body: 'Roll two dice and there are 36 equally likely results. In 11 of them at least one die shows a six. Today you will learn the rules that find chances like this without drawing every result.',
    art: diceGrid((a, b) => a === 6 || b === 6, { caption: 'The last row and the last column hold every roll with a six.', alt: 'A six by six grid of the outcomes of two dice with the eleven cells showing at least one six shaded' }),
  },
  {
    kind: 'concept',
    head: 'Sample space and the complement rule',
    art: art(
      'A bar of length 1 for all 36 outcomes, split into 11 parts for at least one six and 25 parts for no sixes',
      text(W / 2, 56, 'all 36 outcomes = 1', { size: 16, fill: VIO }) + line(24, 72, 376, 72, VIO, 2.2) + line(24, 66, 24, 78, VIO, 2.2) + line(376, 66, 376, 78, VIO, 2.2) +
        rect(24, 92, 107.6, 66, ROSE, `${ROSE}33`, 3, 6) + rect(131.6, 92, 244.4, 66, SKY, `${SKY}22`, 3, 6) + text(78, 132, '11/36', { size: 20, fill: ROSE }) + text(254, 132, '25/36', { size: 20, fill: SKY }) + text(78, 184, 'at least', { size: 15, fill: ROSE }) + text(78, 203, 'one six', { size: 15, fill: ROSE }) + text(254, 184, 'no sixes', { size: 15, fill: SKY }),
      'The two parts fill the whole bar.',
    ),
    body: 'The SAMPLE SPACE is every possible outcome, and all the chances in it add to 1. The COMPLEMENT of an event is everything else. So the chance that A does not happen is 1 minus the chance that it does.',
    why: 'Either A happens or it does not, so the two chances must use up the whole 1. This is a shortcut when A is messy. At least one six could mean the first die, the second die, or both. No sixes is just one case, so find that and subtract it from 1.',
    formula: {
      tex: 'P(A^{c}) = 1 - P(A)',
      note: '"At least one six" is the complement of "no sixes": 1 − 25/36 = 11/36.',
      parts: [
        { sym: 'A^{c}', means: 'the complement — everything that is not A', tone: 'accent' },
        { sym: '1', means: 'the whole sample space', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'The addition rule',
    body: 'To find the chance of A or B, add the two chances, then subtract the overlap once. Without that step the middle is counted twice. If A and B can never happen together, they are MUTUALLY EXCLUSIVE and the overlap is 0.',
    why: 'Say 55 students are in A, 50 are in B, and 30 of them are in both. Adding gives 105, but those 30 were counted once in A and again in B. Take them away once and you get 75, with every student counted exactly one time.',
    formula: {
      tex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
      note: 'Read ∪ as "or" and ∩ as "and." Draw the two circles and the subtraction explains itself.',
      parts: [
        { sym: 'A \\cup B', means: 'in A, in B, or in both', tone: 'accent' },
        { sym: 'A \\cap B', means: 'in both — the overlap, counted twice without the minus', tone: 'warn' },
      ],
    },
    art: vennFig({ A: 'A', B: 'B', onlyA: 'A only', both: 'both', onlyB: 'B only', neither: 'neither', title: 'P(A or B) covers three regions', caption: 'Adding P(A) and P(B) counts the middle twice. Subtract it once.', alt: 'Two overlapping circles labeled A and B with the regions A only, A and B, and B only, and the word neither outside' }),
  },
  {
    kind: 'concept',
    head: 'Conditional probability',
    art: art(
      'A bar of 100 students with 55 who play a sport. Those 55 are stretched into a new full bar, and 30 of them play music',
      text(24, 46, 'all 100 students', { size: 14, anchor: 'start' }) + rect(24, 56, 352, 42, INK, 'none', 2, 5) + rect(24, 56, 193.6, 42, SKY, `${SKY}33`, 3, 5) + text(120, 83, '55 play a sport', { size: 15, fill: SKY }) +
        line(24, 100, 24, 148, SKY, 1.8, '5 4') + line(217.6, 100, 376, 148, SKY, 1.8, '5 4') + text(200, 132, 'now this is the whole', { size: 14, fill: SKY, anchor: 'end' }) +
        rect(24, 150, 352, 48, SKY, 'none', 3, 5) + rect(24, 150, 192, 48, EMR, `${EMR}44`, 3, 5) + text(120, 180, '30 play music', { size: 15, fill: EMR }) + text(296, 180, '25 do not', { size: 15 }) + text(W / 2, 230, 'P(music | sport) = 30/55', { size: 18, fill: EMR }),
      'Given a sport, only the 55 athletes count.',
    ),
    body: 'P(A | B) means the chance of A once you know B happened. Say 55 of 100 students play a sport, and 30 of those 55 also play music. Given that a student plays a sport, the chance of music is 30 out of 55.',
    why: 'Once you know B happened, everyone outside B is out of the picture. B is the new whole, so B goes on the bottom of the fraction. In a two-way table, it means staying inside one row or one column.',
    formula: {
      tex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}',
      note: 'The vertical bar reads "given." The event after it is the new whole.',
      parts: [
        { sym: 'A \\mid B', means: 'A, given that B happened', tone: 'accent' },
        { sym: 'P(B)', means: 'the denominator — the condition shrinks the sample space to B', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'The multiplication rule and trees',
    art: treeFig({ first: ['red 3/5', 'blue 2/5'], second: [['red 2/4', 'blue 2/4'], ['red 3/4', 'blue 1/4']], ends: ['red, red', 'red, blue', 'blue, red', 'blue, blue'], hot: [0], title: '3 red, 2 blue: draw two marbles', caption: 'Follow the top branch: 3/5 × 2/4 = 6/20.', alt: 'A tree diagram: first draw red 3/5 or blue 2/5, then second draw fractions out of 4. The red, red branch is highlighted' }),
    body: 'For one thing and then another, multiply. A tree shows it. Take a bag with 3 red and 2 blue marbles. Red first is 3/5. Then only 2 red are left out of 4, so red again is 2/4. Multiply along the branch: 6/20.',
    why: 'The first fraction is the share of tries that go down the first branch. The second is the share of those that keep going. A share of a share is a product. If several branches fit your event, add their results, because a single try can only end on one branch.',
    formula: {
      tex: 'P(A \\cap B) = P(A)\\, P(B \\mid A)',
      note: 'Along a branch, multiply. Across branches, add.',
      parts: [
        { sym: 'P(A)', means: 'the first stage of the tree', tone: 'accent' },
        { sym: 'P(B \\mid A)', means: 'the second stage, knowing how the first came out', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'Independence',
    art: art(
      'Two bars. Of all students, 50 percent play music. Of the athletes only, 54.5 percent play music. The second bar is longer',
      text(24, 62, 'all students: chance of music', { size: 15, anchor: 'start' }) + rect(24, 74, 352, 40, INK, 'none', 1.8, 5) + rect(24, 74, 176, 40, SKY, `${SKY}44`, 3, 5) + text(112, 100, '0.50', { size: 17, fill: SKY }) +
        text(24, 146, 'athletes only: chance of music', { size: 15, anchor: 'start' }) + rect(24, 158, 352, 40, INK, 'none', 1.8, 5) + rect(24, 158, 192, 40, AMB, `${AMB}44`, 3, 5) + text(120, 184, '0.545', { size: 17, fill: AMB }) + line(200, 76, 200, 128, ROSE, 2.4, '5 4') + line(200, 156, 200, 208, ROSE, 2.4, '5 4') + text(208, 226, 'not the same length', { size: 15, fill: ROSE }),
      'If the two were independent, the bars would match.',
    ),
    body: 'A and B are INDEPENDENT when knowing one does not change the chance of the other. Here 50% of all students play music, but about 55% of athletes do. The chance changed, so sport and music are not independent.',
    why: 'If knowing B changes nothing, the chance of A given B is just the chance of A. Then the multiplication rule gets simpler: multiply the two plain chances. Mutually exclusive events are the opposite. If B happens, A cannot, so knowing B drops the chance of A to 0.',
    compare: {
      cols: [
        { title: 'Independent', lines: ['P(A | B) = P(A)', 'P(A and B) = P(A)·P(B)', 'knowing B tells you nothing'], tone: 'ok' },
        { title: 'Mutually exclusive', lines: ['P(A and B) = 0', 'knowing B rules A out', 'the opposite of independent'], tone: 'bad' },
      ],
      note: 'Test independence with numbers, never with a feeling.',
    },
  },
  {
    kind: 'example',
    head: 'At least one six on two dice',
    body: 'Two dice are rolled. What is the probability of at least one six? Think about which event is easier to count.',
    steps: {
      steps: [
        { tex: 'P(\\text{no six on one die}) = \\tfrac{5}{6}', text: 'The complement of at least one six is no sixes, which is easier because it is a single case. Start with one die: five faces out of six are not a six, so the chance is 5/6.' },
        { tex: 'P(\\text{no sixes}) = \\tfrac{5}{6} \\cdot \\tfrac{5}{6} = \\tfrac{25}{36}', text: 'The two dice do not affect each other, so the events are independent and probabilities multiply. No six on both dice has probability 5/6 times 5/6, which is 25/36.' },
        { tex: '1 - \\tfrac{25}{36} = \\tfrac{11}{36}', text: 'Apply the complement rule, P(A) = 1 − P(not A), because at least one six and no sixes together make up every outcome. This gives 11/36, about 0.306.' },
      ],
      answer: '\\tfrac{11}{36} \\approx 0.306',
    },
  },
  {
    kind: 'example',
    head: 'Sport or music?',
    body: 'Of 100 students, 55 play a sport, 50 play music, and 30 do both. Find P(sport or music).',
    steps: {
      steps: [
        { tex: '0.55,\\quad 0.50,\\quad 0.30', text: 'Turn the counts into probabilities by dividing each by 100: P(S) = 0.55, P(M) = 0.50 and P(S and M) = 0.30.' },
        { tex: '0.55 + 0.50 - 0.30', text: 'Add P(S) and P(M), then subtract the overlap. The 30 students who do both are in both counts, so they were counted twice, and the addition rule takes them out once.' },
        { tex: '1.05 - 0.30 = 0.75', text: 'The arithmetic gives 0.75. Check with the Venn diagram: 25 sport only plus 30 both plus 20 music only makes 75 of the 100 students who play at least one.' },
      ],
      answer: '0.75',
    },
    art: vennFig({ A: 'sport', B: 'music', onlyA: '25', both: '30', onlyB: '20', neither: 'neither 25', title: '100 students: sport, music, or both', caption: 'Sport only 25, both 30, music only 20: that is 75 in the circles and 25 outside.', alt: 'Two overlapping circles labeled sport and music with 25 in sport only, 30 in the overlap, 20 in music only and 25 outside' }),
  },
  {
    kind: 'example',
    head: 'Given a sport, how likely is music?',
    body: 'Same 100 students. Given that a student plays a sport, what is the probability they also play music?',
    steps: {
      steps: [
        { tex: 'P(M \\mid S) = \\frac{P(M \\cap S)}{P(S)}', text: 'The word given tells us to restrict to the sport players, so the formula divides by the probability of the condition: P(M | S) = P(M and S) / P(S).' },
        { tex: '= \\frac{0.30}{0.55} = \\frac{30}{55}', text: 'Substitute the values from before: 0.30 over 0.55. Multiplying top and bottom by 100 turns it into a count: 30 of the 55 athletes.' },
        { tex: '\\approx 0.545', text: 'Divide: 30 ÷ 55 ≈ 0.545, a bit more than half. The condition shrank the world to the 55 students in the sport circle.' },
      ],
      answer: '\\tfrac{30}{55} \\approx 0.545',
    },
  },
  {
    kind: 'example',
    head: 'Are sport and music independent?',
    body: 'Are playing a sport and playing music independent for these 100 students? Compare P(M | S) with P(M) to decide.',
    steps: {
      steps: [
        { text: 'Independence means knowing one event does not change the chance of the other, so the test is whether P(M | S) equals P(M).' },
        { tex: 'P(M \\mid S) = \\frac{30}{55} \\approx 0.545', text: 'From the previous example, the probability of music given sport is 30 ÷ 55 ≈ 0.545, found by restricting to the 55 athletes.' },
        { tex: 'P(M) = \\frac{50}{100} = 0.50', text: 'Compare with the overall probability of music, 50 ÷ 100 = 0.50, which uses all 100 students.' },
        { tex: '0.545 \\ne 0.50', text: 'The numbers differ, so knowing a student plays a sport does change the chance they play music. Equivalently, P(S)·P(M) = 0.275 but P(S and M) = 0.30.' },
      ],
      answer: '\\text{not independent: } 0.545 \\ne 0.50',
    },
    compare: {
      cols: [
        { title: 'If independent', tex: 'P(M \\mid S) = P(M) = 0.50', lines: ['knowing sport changes nothing'], tone: 'plain' },
        { title: 'Actually', tex: 'P(M \\mid S) \\approx 0.545', lines: ['0.545 ≠ 0.50', 'not independent'], tone: 'warn' },
      ],
      note: 'Or compare P(S)·P(M) = 0.275 with P(S and M) = 0.30. Either test, same verdict.',
    },
  },
  {
    kind: 'example',
    head: 'Marbles without replacement',
    body: 'A bag has 3 red and 2 blue marbles. Two are drawn without replacement. Find P(both red) and P(one of each color).',
    steps: {
      steps: [
        { tex: 'P(RR) = \\tfrac{3}{5} \\cdot \\tfrac{2}{4} = \\tfrac{6}{20} = \\tfrac{3}{10}', text: 'For red-red, multiply along the branch. The first draw is red with probability 3/5. With one red gone, 2 reds remain among 4 marbles, so the second is red with probability 2/4.' },
        { tex: 'P(RB) = \\tfrac{3}{5} \\cdot \\tfrac{2}{4} = \\tfrac{6}{20},\\quad P(BR) = \\tfrac{2}{5} \\cdot \\tfrac{3}{4} = \\tfrac{6}{20}', text: 'One of each can happen two ways: red then blue, or blue then red. Each is a branch multiplied the same way, and the second-draw fractions change because one marble is gone.' },
        { tex: '\\tfrac{6}{20} + \\tfrac{6}{20} = \\tfrac{12}{20} = \\tfrac{3}{5}', text: 'The two orders are different branches that cannot both occur, so add them. We multiply along branches and add across branches.' },
        { tex: 'P(BB) = \\tfrac{2}{5} \\cdot \\tfrac{1}{4} = \\tfrac{2}{20},\\quad \\tfrac{6 + 6 + 6 + 2}{20} = 1', text: 'Check: blue-blue is 2/5 times 1/4 = 2/20, and all four branches add to 20/20 = 1, so they account for every possible outcome.' },
      ],
      answer: 'P(RR) = \\tfrac{3}{10},\\quad P(\\text{one each}) = \\tfrac{3}{5}',
    },
    art: treeFig({ first: ['R 3/5', 'B 2/5'], second: [['R 2/4', 'B 2/4'], ['R 3/4', 'B 1/4']], ends: ['RR: 6/20', 'RB: 6/20', 'BR: 6/20', 'BB: 2/20'], hot: [1, 2], title: '3 red, 2 blue, two draws, no replacement', caption: 'The second-draw fractions have 4 on the bottom: one marble is gone. The two highlighted branches are "one of each."', alt: 'A tree diagram with first draw red 3/5 or blue 2/5, second draw fractions out of 4, and the four end products 6/20, 6/20, 6/20 and 2/20' }),
  },
  {
    kind: 'example',
    head: 'Another way: count equally likely pairs',
    body: 'Forget the order and count PAIRS of marbles instead. Five marbles make equally likely pairs; count the ones that fit each event.',
    steps: {
      steps: [
        { tex: '\\binom{5}{2} = 10', text: 'If two marbles are drawn at random, every pair of marbles is equally likely. The number of pairs from 5 marbles is 5 choose 2, which is 10, so 10 goes on the bottom.' },
        { tex: '\\binom{3}{2} = 3 \\Rightarrow P(RR) = \\tfrac{3}{10}', text: 'Red-red pairs: choose 2 of the 3 reds, which is 3 choose 2 = 3 ways. So P(RR) = 3/10, the same answer as the tree.' },
        { tex: '3 \\times 2 = 6 \\Rightarrow P(\\text{one each}) = \\tfrac{6}{10} = \\tfrac{3}{5}', text: 'One of each: pair any of the 3 reds with any of the 2 blues, which is 3 × 2 = 6 pairs. So P(one of each) = 6/10 = 3/5.' },
        { tex: '\\binom{2}{2} = 1 \\Rightarrow P(BB) = \\tfrac{1}{10}', text: 'Blue-blue has only 1 pair, so its probability is 1/10. The counts 3 + 6 + 1 make all 10 pairs. Counting pairs avoids multiplying changing fractions.' },
      ],
      answer: '\\tfrac{3}{10},\\ \\tfrac{3}{5},\\ \\tfrac{1}{10}',
    },
  },
  {
    kind: 'example',
    head: 'Picture it first: a positive test',
    body: '10% of people have a condition. The test is positive for 90% of people who have it and for 20% of people who do not. A random person tests positive. Draw the tree before you compute, then find the chance they have the condition.',
    steps: {
      steps: [
        { tex: 'P(\\text{have} \\cap +) = 0.10 \\times 0.90 = 0.09', text: 'Follow the branch have it, then test positive, and multiply: 0.10 × 0.90 = 0.09. The multiplication rule says P(A and B) = P(A)·P(B | A).' },
        { tex: 'P(\\text{not} \\cap +) = 0.90 \\times 0.20 = 0.18', text: 'Follow not have it, then test positive, the false positives: 0.90 × 0.20 = 0.18. This branch is bigger because 90% of people are healthy, so a 20% false-alarm rate hits many people.' },
        { tex: 'P(+) = 0.09 + 0.18 = 0.27', text: 'A positive test can arrive by either branch, and the branches cannot both happen, so add them. The probability of a positive test is 0.27.' },
        { tex: 'P(\\text{have} \\mid +) = \\frac{0.09}{0.27} = \\frac{1}{3}', text: 'For have it given positive, the positive branches are the new whole, so divide: 0.09 ÷ 0.27 = 1/3. Most positives are false positives because the condition is rare.' },
      ],
      answer: '\\tfrac{1}{3} \\approx 0.333',
    },
    art: treeFig({ first: ['have 0.10', 'not 0.90'], second: [['+ 0.90', '− 0.10'], ['+ 0.20', '− 0.80']], ends: ['have, +: 0.09', 'have, −: 0.01', 'not, +: 0.18', 'not, −: 0.72'], hot: [0, 2], title: 'Positive tests come from two branches', caption: 'Of the 0.27 who test positive, only 0.09 have the condition: one third.', alt: 'A tree diagram: have 0.10 or not 0.90, then positive or negative, with the two positive branches 0.09 and 0.18 highlighted' }),
  },
  {
    kind: 'protip',
    head: 'Table for "given," tree for "then"',
    body: 'When a problem hands you counts in groups — sport, music, both — build a two-way table or Venn diagram and read conditionals by staying in one row. When a problem happens in stages — draw, then draw again; have it, then test — build a tree and multiply along the branches.',
    art: flow([{ label: 'Counts in categories? → two-way table or Venn' }, { label: 'Stages, one after another? → tree diagram' }, { label: '"Given": shrink to that row, column or branch set' }, { label: '"At least one": go through the complement' }], { title: 'Pick the picture that fits the problem', caption: 'The picture chooses the formula for you.' }),
  },
  {
    kind: 'trap',
    head: 'Trap: mutually exclusive means independent',
    body: 'It is the opposite. Mutually exclusive events cannot both happen. On one die, if you know you rolled a 5, the chance that it is a 2 drops from 1/6 to 0. Knowing one changed the other, so they are not independent.',
    compare: {
      cols: [
        { title: 'Mutually exclusive', tex: 'P(A \\cap B) = 0', lines: ['one happening kills the other', 'P(A | B) = 0 ≠ P(A)'], tone: 'bad' },
        { title: 'Independent', tex: 'P(A \\cap B) = P(A)P(B)', lines: ['one happening changes nothing', 'overlap is NOT zero (unless P = 0)'], tone: 'ok' },
      ],
      note: 'Events with positive probability cannot be both disjoint and independent.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: P(A | B) is not P(B | A)',
    body: 'P(positive | have) = 0.90 and P(have | positive) = 1/3 — very different numbers. The event after the bar is the denominator, the new whole. "Of the people who tested positive" and "of the people who have it" are different groups, so they give different fractions.',
    compare: {
      cols: [
        { title: 'P(+ | have) = 0.90', lines: ['whole = people who have it', 'how good the test is at catching it'], tone: 'accent' },
        { title: 'P(have | +) = 1/3', lines: ['whole = people who tested positive', 'what a positive result actually means'], tone: 'warn' },
      ],
      note: 'Ask: who is the "of" group? That group goes on the bottom.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: estimate it with a simulation',
    body: 'Roll a die three times. Estimate the probability of at least one six with a SIMULATION, using ten trials of three random digits from 1 to 6. Then compare with the exact answer from the complement rule.',
    steps: {
      steps: [
        { text: 'Say what the digits mean. Each digit from 1 to 6 is one roll, so a group of three digits is one trial of three rolls. A trial counts if it contains at least one 6.' },
        { tex: '641,\\ 362,\\ 166,\\ 346', text: 'Check each trial in the table. Four of the ten contain a 6. The trial 166 has two sixes, but it is still one trial that counts, not two.' },
        { tex: '\\frac{4}{10} = 0.40', text: 'The estimate is the proportion of trials where the event happened: 4 out of 10, or 0.40. Count trials, not single digits.' },
        { tex: '1 - \\left(\\tfrac{5}{6}\\right)^{3} = \\tfrac{91}{216} \\approx 0.421', text: 'The exact answer uses the complement: no six in three independent rolls has probability 125/216, so at least one six is 91/216. By the law of large numbers, more trials would tend to bring the estimate closer to 0.421.' },
      ],
      answer: '\\text{estimate } 0.40;\\ \\text{exact } \\tfrac{91}{216} \\approx 0.421',
    },
    table: {
      head: ['trials', 'groups of three digits', 'with a 6'],
      rows: [['1 to 5', '253, 641, 115, 362, 434', '2'], ['6 to 10', '524, 166, 215, 346, 231', '2'], ['total', '10 trials', '4']],
      mark: 2,
      note: 'Assign digits, run many trials, count the trials where the event happens, divide.',
    },
  },
  {
    kind: 'summary',
    head: 'Four rules, two pictures',
    body: 'Pick the rule from the words in the question. Use a table or circles when people fall into groups. Use a tree when things happen one after another.',
    table: {
      head: ['when you see', 'do this'],
      rows: [['at least one', '1 minus the chance of none'], ['or', 'add, then subtract the overlap'], ['given', 'divide by the given group'], ['and then', 'multiply along the branch']],
      note: 'Independent: knowing one leaves the other unchanged.',
    },
  },
];

export const STAT_SLIDES_U01_07: SlideBank = {
  'STAT-1': STAT_1,
  'STAT-2': STAT_2,
  'STAT-3': STAT_3,
  'STAT-4': STAT_4,
  'STAT-5': STAT_5,
  'STAT-6': STAT_6,
  'STAT-7': STAT_7,
};
