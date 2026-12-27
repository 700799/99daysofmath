import type { SlideArt, SlideBank } from './types';
import type { Range } from '../slideArt';
import {
  AMB, EMR, INK, ROSE, SKY, VIO, W, H,
  arrow, art, axes, bars, circle, dot, dotPlot, draws, fades, flow, line, numberLine, path, polygon, rect, rightTriangle, slides, text,
} from '../slideArt';

// AP Statistics slide decks, units 8-14: random variables, binomial and
// geometric distributions, sampling distributions and the CLT, confidence
// intervals, significance tests, two-sample and chi-square tests, and
// inference for regression. Every number here matches the lesson in
// src/data/stat/lessons_u08_14.ts, so deck and lesson teach the same unit.

const rd = (n: number) => Math.round(n * 10) / 10;
const fmt2 = (v: number) => (Math.round(v * 100) / 100).toFixed(2);
const fmt3 = (v: number) => (Math.round(v * 1000) / 1000).toFixed(3);
const plain = (v: number) => String(Math.round(v * 100) / 100);

// ── the figures statistics is drawn with ───────────────────────────────────

/**
 * A normal curve centered at mu with standard deviation sd, with tails or a
 * middle band shaded. Tick marks sit at mu, mu ± sd and mu ± 2sd. Marks are
 * dashed verticals with a label at the top; labels float over a shaded area.
 */
function bell(
  mu: number,
  sd: number,
  o: {
    alt: string;
    title?: string;
    caption?: string;
    shade?: [number, number][];
    marks?: { at: number; label: string }[];
    labels?: { text: string; at: number; y?: number }[];
    fmt?: (v: number) => string;
    span?: number;
    color?: string;
  },
): SlideArt {
  const span = o.span ?? 3.6;
  const lo = mu - span * sd, hi = mu + span * sd;
  const L = 34, R = 18, B = 34, top = 44;
  const X = (v: number) => L + ((v - lo) / (hi - lo)) * (W - L - R);
  const Y = (p: number) => H - B - (p * (H - B - top)) / 1.2;
  const pdf = (x: number) => Math.exp(-0.5 * ((x - mu) / sd) ** 2);
  const fmt = o.fmt ?? plain;
  const col = o.color ?? SKY;
  let b = o.title ? text(W / 2, 24, o.title, { size: 13, fill: VIO }) : '';
  b += arrow(L - 8, Y(0), W - R + 8, Y(0), INK, 1.8);
  for (let k = -2; k <= 2; k++) {
    const v = mu + k * sd;
    b += line(X(v), Y(0) - 4, X(v), Y(0) + 4, INK, 1.6, undefined, 0.6);
    b += text(X(v), Y(0) + 18, fmt(v), { size: 11, op: 0.7 });
  }
  for (const [a0, z0] of o.shade ?? []) {
    const a = Math.max(lo, a0), z = Math.min(hi, z0);
    const pts: [number, number][] = [[X(a), Y(0)]];
    for (let i = 0; i <= 40; i++) {
      const x = a + ((z - a) * i) / 40;
      pts.push([X(x), Y(pdf(x))]);
    }
    pts.push([X(z), Y(0)]);
    b += fades(polygon(pts, col, `${col}55`, 1.4), 0.3);
  }
  const d: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const x = lo + ((hi - lo) * i) / 160;
    d.push(`${i ? 'L' : 'M'} ${rd(X(x))} ${rd(Y(pdf(x)))}`);
  }
  b += draws(path(d.join(' '), AMB, 2.8), 800);
  for (const m of o.marks ?? []) {
    b += line(X(m.at), Y(0), X(m.at), 50, ROSE, 1.8, '5 4');
    b += text(X(m.at), 43, m.label, { size: 13, fill: ROSE });
  }
  for (const l of o.labels ?? []) b += text(X(l.at), l.y ?? 120, l.text, { size: 14, fill: col });
  return art(o.alt, b, o.caption);
}

/** Normal-shaped curves drawn on one plain scale, each with the height its own spread gives it. */
function curves(lo: number, hi: number, list: { mu: number; sd: number; color: string; dash?: string }[], o: { base?: number; tall?: number } = {}) {
  const base = o.base ?? 200, tall = o.tall ?? 130;
  const least = Math.min(...list.map((c) => c.sd));
  const X = (v: number) => 24 + ((v - lo) / (hi - lo)) * 352;
  const Y = (c: { mu: number; sd: number }, v: number) => base - tall * (least / c.sd) * Math.exp(-0.5 * ((v - c.mu) / c.sd) ** 2);
  let body = line(14, base, 388, base, INK, 2);
  for (const c of list) {
    const d = Array.from({ length: 201 }, (_, i) => { const v = lo + ((hi - lo) * i) / 200; return `${i ? 'L' : 'M'} ${rd(X(v))} ${rd(Y(c, v))}`; });
    body += path(d.join(' '), c.color, 3, 'none', c.dash);
  }
  const area = (c: { mu: number; sd: number }, a: number, z: number, col: string) =>
    polygon([[X(a), base], ...Array.from({ length: 41 }, (_, i): [number, number] => { const v = a + ((z - a) * i) / 40; return [X(v), Y(c, v)]; }), [X(z), base]], col, `${col}55`, 1.4);
  return { X, Y, body, area };
}

/** A chi-square density for `df` degrees of freedom with its right tail shaded. */
function chiCurve(
  df: number,
  o: {
    alt: string;
    title?: string;
    caption?: string;
    from?: number;
    xMax?: number;
    marks?: { at: number; label: string }[];
    labels?: { text: string; at: number; y?: number }[];
  },
): SlideArt {
  const xMax = o.xMax ?? 16;
  const L = 34, R = 18, B = 34, top = 44;
  const X = (v: number) => L + (v / xMax) * (W - L - R);
  const g = (x: number) => Math.pow(x, df / 2 - 1) * Math.exp(-x / 2);
  const peak = g(Math.max(df - 2, 0.05));
  const Y = (v: number) => H - B - ((g(v) / peak) * (H - B - top)) / 1.2;
  let b = o.title ? text(W / 2, 24, o.title, { size: 13, fill: VIO }) : '';
  b += arrow(L - 8, Y(0), W - R + 8, H - B, INK, 1.8);
  for (let v = 0; v <= xMax; v += 4) {
    b += line(X(v), H - B - 4, X(v), H - B + 4, INK, 1.6, undefined, 0.6);
    b += text(X(v), H - B + 18, String(v), { size: 11, op: 0.7 });
  }
  if (o.from !== undefined) {
    const pts: [number, number][] = [[X(o.from), H - B]];
    for (let i = 0; i <= 40; i++) {
      const x = o.from + ((xMax - o.from) * i) / 40;
      pts.push([X(x), Y(x)]);
    }
    pts.push([X(xMax), H - B]);
    b += fades(polygon(pts, SKY, `${SKY}55`, 1.4), 0.3);
  }
  const d: string[] = [];
  for (let i = 1; i <= 160; i++) {
    const x = (xMax * i) / 160;
    d.push(`${i === 1 ? 'M' : 'L'} ${rd(X(x))} ${rd(Y(x))}`);
  }
  b += draws(path(d.join(' '), AMB, 2.8), 800);
  for (const m of o.marks ?? []) {
    b += line(X(m.at), H - B, X(m.at), 50, ROSE, 1.8, '5 4');
    b += text(X(m.at), 42, m.label, { size: 12, fill: ROSE });
  }
  for (const l of o.labels ?? []) b += text(X(l.at), l.y ?? 120, l.text, { size: 12, fill: SKY });
  return art(o.alt, b, o.caption);
}

/** A probability distribution as bars, each bar labeled with its probability. */
function pmf(
  labels: string[],
  probs: number[],
  o: { alt: string; title?: string; caption?: string; mark?: number[]; fmt?: (p: number) => string; xLabel?: string },
): SlideArt {
  const base = 200, top = 70, x0 = 44, x1 = W - 24;
  const n = probs.length;
  const slot = (x1 - x0) / n;
  const bw = Math.min(44, slot * 0.7);
  const max = Math.max(...probs);
  const fmt = o.fmt ?? fmt3;
  let b = o.title ? text(W / 2, 26, o.title, { size: 13, fill: VIO }) : '';
  b += line(x0, base, x1, base, INK, 1.8, undefined, 0.6);
  probs.forEach((p, i) => {
    const h = ((base - top) * p) / max;
    const cx = x0 + slot * (i + 0.5);
    const col = o.mark?.includes(i) ? ROSE : SKY;
    b += slides(rect(cx - bw / 2, base - h, bw, h, col, `${col}44`, 2, 3), 0, 14, 0.1 + i * 0.06);
    b += text(cx, base - h - 7, fmt(p), { size: 13, fill: col });
    b += text(cx, base + 18, labels[i], { size: 13 });
  });
  if (o.xLabel) b += text(W / 2, base + 40, o.xLabel, { size: 12, op: 0.7 });
  return art(o.alt, b, o.caption);
}

/** A scatterplot with the least-squares line through it, and one residual drawn if asked. */
function scatterLine(
  pts: { x: number; y: number }[],
  m: number,
  b0: number,
  o: {
    alt: string;
    range: Range;
    ticks: { x: number[]; y: number[] };
    title?: string;
    caption?: string;
    xLabel?: string;
    yLabel?: string;
    lineLabel?: { text: string; x: number; y: number };
    hi?: { x: number; y: number; label: string };
  },
): SlideArt {
  const ax = axes(o.range, { ticks: o.ticks, grid: true, pad: 30, xLabel: o.xLabel, yLabel: o.yLabel });
  let b = (o.title ? text(W / 2, 16, o.title, { size: 12, fill: VIO }) : '') + ax.body;
  b += draws(ax.curve((x) => m * x + b0, AMB, 2.8), 700);
  pts.forEach((p, i) => {
    b += fades(dot(ax.X(p.x), ax.Y(p.y), 5, SKY), 0.1 + i * 0.05);
  });
  if (o.lineLabel) b += text(ax.X(o.lineLabel.x), ax.Y(o.lineLabel.y), o.lineLabel.text, { size: 12, fill: AMB, anchor: 'start' });
  if (o.hi) {
    const yhat = m * o.hi.x + b0;
    b += line(ax.X(o.hi.x), ax.Y(yhat), ax.X(o.hi.x), ax.Y(o.hi.y), ROSE, 2.4);
    b += dot(ax.X(o.hi.x), ax.Y(o.hi.y), 6, ROSE);
    b += text(ax.X(o.hi.x) - 10, ax.Y(o.hi.y) + 4, o.hi.label, { size: 11, fill: ROSE, anchor: 'end' });
  }
  return art(o.alt, b, o.caption);
}

/** A residual plot at x = 0, 1, 2, ... with the zero line as the axis. */
function residualFig(res: number[], o: { title: string; caption: string; alt: string }): SlideArt {
  const ax = axes({ x: [-0.5, 4.8], y: [-10, 10] }, { ticks: { y: [-8, -4, 4, 8] }, grid: true, pad: 40, yLabel: 'residual' });
  let b = text(W / 2, 16, o.title, { size: 12, fill: VIO }) + ax.body;
  res.forEach((r, i) => {
    b += dot(ax.X(i), ax.Y(r), 5.5, ROSE);
    b += text(ax.X(i), H - 14, String(i), { size: 11, op: 0.7 });
  });
  b += text(W - 20, H - 14, 'hours', { size: 11, op: 0.7 });
  return art(o.alt, b, o.caption);
}

/** Several confidence intervals for the same estimate stacked over one scale. */
function intervalStack(
  rows: { label: string; lo: number; hi: number; color: string }[],
  scale: [number, number],
  o: { alt: string; title?: string; caption?: string; center?: { at: number; label: string }; fmt?: (v: number) => string },
): SlideArt {
  const x0 = 80, x1 = W - 30, yAxis = 222;
  const X = (v: number) => x0 + ((v - scale[0]) / (scale[1] - scale[0])) * (x1 - x0);
  const fmt = o.fmt ?? fmt3;
  let b = o.title ? text(W / 2, 24, o.title, { size: 13, fill: VIO }) : '';
  b += arrow(x0 - 14, yAxis, x1 + 12, yAxis, INK, 1.8);
  const step = (scale[1] - scale[0]) / 4;
  for (let i = 0; i <= 4; i++) {
    const v = scale[0] + i * step;
    b += line(X(v), yAxis - 4, X(v), yAxis + 4, INK, 1.4, undefined, 0.55);
    b += text(X(v), yAxis + 18, plain(v), { size: 10, op: 0.65 });
  }
  if (o.center) {
    b += line(X(o.center.at), 56, X(o.center.at), yAxis - 6, ROSE, 1.6, '4 4');
    b += text(X(o.center.at), 48, o.center.label, { size: 12, fill: ROSE });
  }
  rows.forEach((r, i) => {
    const y = 90 + i * 46;
    b += text(x0 - 20, y + 4, r.label, { size: 12, fill: r.color, anchor: 'end' });
    b += draws(line(X(r.lo), y, X(r.hi), y, r.color, 4), X(r.hi) - X(r.lo), 0.1 * i);
    b += line(X(r.lo), y - 8, X(r.lo), y + 8, r.color, 2.4) + line(X(r.hi), y - 8, X(r.hi), y + 8, r.color, 2.4);
    b += text(X(r.lo), y - 13, fmt(r.lo), { size: 11, fill: r.color });
    b += text(X(r.hi), y - 13, fmt(r.hi), { size: 11, fill: r.color });
  });
  return art(o.alt, b, o.caption);
}

/** Twenty intervals from twenty samples laid across the true value: all but one capture it. */
function captureStrips(o: { alt: string; title?: string; caption?: string }): SlideArt {
  const cx = 200, half = 48;
  const offsets = [-12, 20, -30, 8, 36, -22, 4, -40, 26, -6, 62, 14, -18, 30, -34, 10, -26, 40, -2, 18];
  let b = o.title ? text(W / 2, 24, o.title, { size: 13, fill: VIO }) : '';
  b += line(cx, 48, cx, 236, ROSE, 2, '5 4');
  b += text(cx, 42, 'true p', { size: 12, fill: ROSE });
  offsets.forEach((off, i) => {
    const y = 58 + i * 9.2;
    const miss = Math.abs(off) > half;
    const col = miss ? ROSE : SKY;
    b += fades(line(cx + off - half, y, cx + off + half, y, col, 3), 0.05 * i);
    b += fades(dot(cx + off, y, 2.6, col), 0.05 * i);
    if (miss) b += text(cx + off + half + 10, y + 4, 'misses', { size: 11, fill: ROSE, anchor: 'start' });
  });
  return art(o.alt, b, o.caption);
}

export const STAT_SLIDES_U08_14: SlideBank = {
  // ---------------- STAT-8 — Random variables, expected value and variance ----------------
  'STAT-8': [
    {
      kind: 'objective',
      head: 'A number for every outcome',
      body: 'A chance outcome can be any of several numbers. Today you will find its long-run average, measure how much it varies, and combine two chance outcomes into one.',
      art: pmf(['1', '2', '3', '4'], [0.25, 0.25, 0.25, 0.25], {
        alt: 'Four equal bars of height 0.25 over the faces 1, 2, 3 and 4 of a fair four-sided die',
        title: 'A fair four-sided die',
        fmt: fmt2,
        xLabel: 'the roll, X',
        caption: 'Every face is equally likely. The long-run average is 2.5, a value the die never shows.',
      }),
    },
    {
      kind: 'concept',
      head: 'What a random variable is',
      body: 'A RANDOM VARIABLE turns each outcome of a chance process into a number. Here X is the number of cars a household owns. The table lists every value and its probability. Those must add to exactly 1.',
      why: 'The probabilities must total 1 because exactly one outcome happens every time the process runs, so all the rows together cover the whole certain event. A table that sums to 0.9 or 1.1 describes something impossible. In the cars table, 0.10 + 0.40 + 0.35 + 0.15 = 1.00, so every household lands in exactly one row.',
      table: {
        head: ['cars per household, x', 'P(x)'],
        rows: [['0', '0.10'], ['1', '0.40'], ['2', '0.35'], ['3', '0.15'], ['total', '1.00']],
        mark: 4,
        note: 'Check the total first. If the probabilities do not add to 1, the table is wrong.',
      },
    },
    {
      kind: 'concept',
      head: 'Expected value is a weighted average',
      body: 'The EXPECTED VALUE is the long-run average. Multiply each value by its probability and add. For the cars, that gives 1.55. No home owns 1.55 cars. It is the average over many homes.',
      why: 'Picture 100 homes: 10 have no car, 40 have one, 35 have two and 15 have three. That is 0 + 40 + 70 + 45 = 155 cars, or 1.55 per home. Multiplying each value by its probability does the same job in one step.',
      formula: {
        tex: '\\mu_X = E(X) = \\sum x \\cdot P(x)',
        note: 'Each value, weighted by how often it happens, all added up.',
        parts: [
          { sym: 'x', means: 'one value the variable can take', tone: 'accent' },
          { sym: 'P(x)', means: 'how likely that value is; the weight', tone: 'ok' },
          { sym: '\\mu_X', means: 'the long-run average of X', tone: 'warn' },
        ],
      },
      art: (() => {
        const X = (v: number) => 62 + v * 92;
        let b = text(W / 2, 26, '20 typical homes, one dot each', { size: 14, fill: VIO }) + line(30, 176, 370, 176, INK, 3.4);
        [2, 8, 7, 3].forEach((n, v) => {
          for (let i = 0; i < n; i++) b += dot(X(v) + (i % 2 ? 10 : -10), 163 - Math.floor(i / 2) * 20, 8, AMB);
          b += text(X(v), 198, `${v}`, { size: 16 });
        });
        b += polygon([[X(1.55), 180], [X(1.55) - 15, 212], [X(1.55) + 15, 212]], ROSE, `${ROSE}44`, 2.8) + text(X(1.55), 234, 'mean 1.55 cars', { size: 16, fill: ROSE });
        return art('Twenty dots on a beam: 2 over 0 cars, 8 over 1, 7 over 2 and 3 over 3. The beam balances at 1.55', b, 'The mean is the point where the beam balances.');
      })(),
    },
    {
      kind: 'concept',
      head: 'Variance and standard deviation',
      art: (() => {
        const panel = (x0: number, p: number[], col: string, name: string, sd: string) => p.map((v, i) => rect(x0 + i * 32, 176 - v * 220, 26, v * 220, col, `${col}44`, 2.2, 3) + text(x0 + 13 + i * 32, 194, String(i + 1), { size: 13 })).join('') +
          line(x0 - 6, 176, x0 + 162, 176, INK, 2) + text(x0 + 77, 40, name, { size: 15, fill: col }) + text(x0 + 77, 222, sd, { size: 16, fill: col });
        return art('Two bar charts over the values 1 to 5 with the same mean of 3. In one, most of the probability is at 3 and the SD is 0.89. In the other, most is at 1 and 5 and the SD is 1.64', panel(24, [0.05, 0.2, 0.5, 0.2, 0.05], EMR, 'mostly near 3', 'SD ≈ 0.89') + panel(218, [0.3, 0.15, 0.1, 0.15, 0.3], AMB, 'often far from 3', 'SD ≈ 1.64'), 'Both have a mean of 3. The SD tells them apart.');
      })(),
      body: 'VARIANCE measures spread. Take each distance from the mean, square it, multiply by its probability, and add. The STANDARD DEVIATION, or SD, is the square root of the variance.',
      why: 'Distances above and below the mean cancel out, so we square them first. Then far-away values add a lot and close ones add little. The square root at the end puts the answer back in the original units, such as cars instead of cars squared.',
      formula: {
        tex: '\\begin{gathered} \\sigma_X^{2} = \\sum (x - \\mu_X)^{2}\\, P(x) \\\\[4pt] \\sigma_X = \\sqrt{\\sigma_X^{2}} \\end{gathered}',
        note: 'Squared distances from the mean, weighted by probability.',
        parts: [
          { sym: '(x - \\mu_X)^{2}', means: 'how far a value sits from the mean, squared', tone: 'accent' },
          { sym: '\\sigma_X^{2}', means: 'the variance, in squared units', tone: 'warn' },
          { sym: '\\sigma_X', means: 'the standard deviation, in the units of X', tone: 'ok' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Linear change: Y = a + bX',
      art: (() => {
        const X = (v: number) => 92 + v * 36;
        const row = (y: number, vals: number[], col: string, name: string) => text(14, y + 5, name, { size: 17, fill: col, anchor: 'start' }) + line(X(0), y, X(8), y, INK, 1.8) + line(X(vals[0]), y, X(vals[2]), y, col, 5) + vals.map((v) => dot(X(v), y, 9, col) + text(X(v), y - 17, String(v), { size: 15, fill: col })).join('');
        return art('Three rows of dots on the same scale. X is 1, 2, 3. X + 3 is 4, 5, 6, just as wide. 2.5X is 2.5, 5, 7.5, two and a half times as wide', row(60, [1, 2, 3], SKY, 'X') + row(134, [4, 5, 6], EMR, 'X + 3') + row(208, [2.5, 5, 7.5], AMB, '2.5X') + text(X(8), 160, 'moved, same width', { size: 13, anchor: 'end' }) + text(X(8), 236, '2.5 times as wide', { size: 13, anchor: 'end' }), 'Adding slides the values. Multiplying stretches them.');
      })(),
      body: 'Add 3 to every value and the whole picture slides. The mean goes up 3, but the spread stays the same. Multiply every value by 2.5 and the gaps stretch too, so the mean and the SD are both multiplied by 2.5.',
      why: 'Adding 3 does not change how far apart the values are, so it cannot change the spread. Multiplying by 2.5 makes every gap 2.5 times as wide, so every distance from the mean grows by 2.5 as well. If b is negative, use its size without the sign, because a spread is never negative.',
      formula: {
        tex: '\\begin{gathered} \\mu_{a+bX} = a + b\\,\\mu_X \\\\[4pt] \\sigma_{a+bX} = |b|\\,\\sigma_X \\end{gathered}',
        note: 'The shift a reaches the mean only; the scale b reaches both.',
        parts: [
          { sym: 'a', means: 'shifts the mean; does nothing to the spread', tone: 'accent' },
          { sym: 'b', means: 'scales the mean and the SD', tone: 'ok' },
        ],
      },
      compare: {
        cols: [
          { title: 'Add 3', tex: 'Y = X + 3', lines: ['mean goes up 3', 'SD unchanged'], tone: 'accent' },
          { title: 'Multiply by 2.5', tex: 'Y = 2.5X', lines: ['mean × 2.5', 'SD × 2.5'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Combining two random variables',
      art: art(
        'Three squares: side 6 with area 36, plus side 8 with area 64, equals side 10 with area 100',
        ([[22, 72, 36, SKY], [126, 96, 64, AMB], [254, 120, 100, EMR]] as [number, number, number, string][]).map(([x, w, a, col]) => rect(x, 180 - w, w, w, col, `${col}2a`, 3, 4) + text(x + w / 2, 180 - w / 2 + 8, String(a), { size: 24, fill: col }) + text(x + w / 2, 204, `SD ${Math.sqrt(a)}`, { size: 16, fill: col })).join('') +
          text(110, 150, '+', { size: 24 }) + text(238, 150, '=', { size: 24 }) + text(W / 2, 238, 'the areas are the variances: 36 + 64 = 100', { size: 14 }),
        'The areas add. The sides do not.',
      ),
      body: 'For a total, the means add. If the two variables are INDEPENDENT, the variances add too. The SDs do not. Square them, add, then take the square root: SDs of 6 and 8 combine to 10, not 14.',
      why: 'A high X is just as likely to meet a low Y as a high one, so their swings partly cancel. That is why the total varies less than 6 + 8. It works like the sides of a right triangle: 6² + 8² = 10².',
      formula: {
        tex: '\\begin{gathered} \\mu_{X+Y} = \\mu_X + \\mu_Y \\\\[4pt] \\sigma_{X+Y}^{2} = \\sigma_X^{2} + \\sigma_Y^{2} \\end{gathered}',
        note: 'Means add. Variances add (when X and Y are independent). Then take the root.',
        parts: [
          { sym: '\\mu_{X+Y}', means: 'the mean of the total: just add the means', tone: 'accent' },
          { sym: '\\sigma_{X+Y}^{2}', means: 'the variance of the total: add the variances', tone: 'ok' },
        ],
      },
    },
    {
      kind: 'example',
      head: 'Start simple: a four-sided die',
      body: 'A fair four-sided die shows 1, 2, 3 or 4. What is the expected value of one roll, and how can it be a number the die never shows?',
      steps: {
        steps: [
          { tex: 'P(x) = \\tfrac{1}{4} \\text{ for each face}', text: 'A fair die makes every face equally likely. The four probabilities must add to 1, so each face gets weight 1/4.' },
          { tex: '\\mu = 1\\left(\\tfrac14\\right) + 2\\left(\\tfrac14\\right) + 3\\left(\\tfrac14\\right) + 4\\left(\\tfrac14\\right)', text: 'Multiply each value by its probability and add. That is the definition of expected value: each face counts in proportion to how often it shows up.' },
          { tex: '\\mu = \\tfrac{1}{4}(1 + 2 + 3 + 4) = \\tfrac{10}{4}', text: 'Add the four products. Every weight is 1/4, so you can factor it out, add 1 + 2 + 3 + 4 = 10, and divide by 4.' },
          { tex: '\\mu = 2.5', text: 'Read 10/4 as 2.5. This is a long-run average over many rolls, so it does not have to be a face of the die. It is the balance point of the four bars.' },
        ],
        answer: '\\mu = 2.5',
      },
    },
    {
      kind: 'example',
      head: 'Spread of the same die',
      body: 'Find the variance and standard deviation of the four-sided die, whose mean is 2.5. Which deviations do you need, and how do the probabilities weight them?',
      steps: {
        steps: [
          { tex: 'x - 2.5 = -1.5,\\ -0.5,\\ 0.5,\\ 1.5', text: 'Subtract the mean 2.5 from each face to see how far it sits from the center. The signs differ because the mean is in the middle of the faces.' },
          { tex: '(x - 2.5)^{2} = 2.25,\\ 0.25,\\ 0.25,\\ 2.25', text: 'Square every deviation so the negatives stop canceling the positives. Squaring also makes a far-away face count much more than a close one.' },
          { tex: '\\sigma^{2} = \\tfrac14(2.25 + 0.25 + 0.25 + 2.25) = \\tfrac{5}{4} = 1.25', text: 'Weight each squared deviation by its probability 1/4 and add. This weighted average of squared distances is the variance, and the table shows the same total.' },
          { tex: '\\sigma = \\sqrt{1.25} \\approx 1.12', text: 'Take the square root to undo the squaring. The standard deviation is in the same units as X, so a roll typically lands about 1.12 away from 2.5.' },
        ],
        answer: '\\sigma^{2} = 1.25,\\ \\sigma \\approx 1.12',
      },
      table: {
        head: ['x', 'x − 2.5', '(x − 2.5)²', '× 1/4'],
        rows: [['1', '−1.5', '2.25', '0.5625'], ['2', '−0.5', '0.25', '0.0625'], ['3', '0.5', '0.25', '0.0625'], ['4', '1.5', '2.25', '0.5625'], ['sum', '', '', '1.25']],
        mark: 4,
        note: 'σ² = 1.25, so σ = √1.25 ≈ 1.12.',
      },
    },
    {
      kind: 'example',
      head: 'A raffle ticket',
      body: 'A raffle sells 100 tickets at $2 each; one ticket wins $100. Let X be your net gain. What do you expect to gain or lose per ticket?',
      steps: {
        steps: [
          { tex: 'X = 100 - 2 = 98 \\quad\\text{or}\\quad X = -2', text: 'Net gain subtracts the ticket price from the prize. Winning nets 100 − 2 = $98, and losing leaves you down $2. Use net gain, since the $2 is spent either way.' },
          { tex: 'P(\\text{win}) = \\tfrac{1}{100} = 0.01,\\quad P(\\text{lose}) = 0.99', text: 'One ticket wins out of 100, so P(win) is 0.01. The other 99 tickets lose, so P(lose) is 0.99, and the two probabilities add to 1.' },
          { tex: 'E(X) = 98(0.01) + (-2)(0.99)', text: 'Multiply each net gain by its probability and add. This weighted average is the expected value, so the rare big win is counted only 1% of the time.' },
          { tex: '0.98 - 1.98 = -1.00', text: 'Finish the arithmetic: 98 × 0.01 is 0.98 and −2 × 0.99 is −1.98. The negative answer means that over many tickets you lose about a dollar on each.' },
        ],
        answer: 'E(X) = -\\$1.00',
      },
    },
    {
      kind: 'example',
      head: 'Cars per household',
      body: 'The chances of 0, 1, 2 and 3 cars are 0.10, 0.40, 0.35 and 0.15. Find the mean and the standard deviation.',
      steps: {
        steps: [
          { tex: '0.10 + 0.40 + 0.35 + 0.15 = 1', text: 'Check that the probabilities add to 1 before computing anything. They do, so this is a valid distribution and the formulas can be used.' },
          { tex: '0 + 0.40 + 0.70 + 0.45 = 1.55', text: 'Multiply each number of cars by its probability: 0 × 0.10, 1 × 0.40, 2 × 0.35 and 3 × 0.15. Add them to get the mean, 1.55.' },
          { tex: '(0 - 1.55)^{2}(0.10) = 0.2403', text: 'For the variance, square each distance from 1.55 and multiply by its probability. This is the row for 0 cars. The others give 0.1210, 0.0709 and 0.3154.' },
          { tex: '\\sigma^{2} = 0.7475', text: 'Add the four results. The variance is about 0.7475. (The four pieces are rounded, so their sum can differ in the last digit.)' },
          { tex: '\\sigma = \\sqrt{0.7475} \\approx 0.865', text: 'Take the square root to return to cars. A typical household is about 0.865 cars away from the mean of 1.55.' },
        ],
        answer: '\\mu = 1.55,\\ \\sigma \\approx 0.865',
      },
      art: pmf(['0', '1', '2', '3'], [0.1, 0.4, 0.35, 0.15], {
        alt: 'Bars of height 0.10, 0.40, 0.35 and 0.15 over 0, 1, 2 and 3 cars per household',
        title: 'Cars per household',
        fmt: fmt2,
        xLabel: 'cars, X',
        caption: 'Where would this picture balance? Somewhere between 1 and 2.',
      }),
    },
    {
      kind: 'example',
      head: 'Another way: the shortcut for variance',
      body: 'Instead of squaring every deviation, can you get the cars variance from σ² = E(X²) − μ²? Square the values first, then subtract the squared mean.',
      steps: {
        steps: [
          { tex: 'E(X^{2}) = 0^{2}(0.10) + 1^{2}(0.40) + 2^{2}(0.35) + 3^{2}(0.15)', text: 'Square each value of X, not the probabilities, and weight the squares by P(x). The values 0, 1, 2, 3 square to 0, 1, 4, 9.' },
          { tex: 'E(X^{2}) = 0 + 0.40 + 1.40 + 1.35 = 3.15', text: 'Add the four products: 0.40, 1.40 and 1.35 total 3.15. This is the average of the squared values, which is larger than the square of the average.' },
          { tex: '\\mu^{2} = 1.55^{2} = 2.4025', text: 'Square the mean from the earlier example. The formula subtracts the mean squared, so be sure to square the 1.55 and not just use it as is.' },
          { tex: '\\sigma^{2} = 3.15 - 2.4025 = 0.7475', text: 'Subtract. The answer matches the long method because expanding Σ(x − μ)²P(x) gives E(X²) − 2μ² + μ², which simplifies to E(X²) − μ².' },
        ],
        answer: '\\sigma^{2} = 0.7475',
      },
      formula: {
        tex: '\\sigma^{2} = E(X^{2}) - \\mu^{2}',
        note: 'Weight the squared values by probability, then subtract the mean squared.',
        parts: [
          { sym: 'E(X^{2})', means: 'the sum of x² times P(x)', tone: 'accent' },
          { sym: '\\mu^{2}', means: 'the expected value, squared', tone: 'ok' },
        ],
      },
    },
    {
      kind: 'example',
      head: 'Taxi fare: F = 3 + 2.5X',
      body: 'A ride of X miles has mean 6 and SD 2 miles; the fare is F = 3 + 2.5X dollars. What are the mean and SD of the fare?',
      steps: {
        steps: [
          { tex: '\\mu_F = 3 + 2.5(6) = 3 + 15 = 18', text: 'Use the linear rule for the mean: the mean of a + bX is a + b times the mean of X. Both the $3 flat charge and the per-mile rate move the average fare.' },
          { text: 'The +3 is added to every fare, so all fares shift together and the gaps between them stay the same. A flat charge therefore cannot change the spread at all.' },
          { tex: '\\sigma_F = |2.5| \\cdot 2 = 5', text: 'The multiplier 2.5 stretches every gap between fares by 2.5, so the SD is multiplied by |b| = 2.5. Use the absolute value because a spread is never negative.' },
          { tex: '\\mu_F = \\$18,\\quad \\sigma_F = \\$5', text: 'Put it together: a typical ride costs about $18, give or take about $5. The units are dollars because F is a fare.' },
        ],
        answer: '\\mu_F = \\$18,\\ \\sigma_F = \\$5',
      },
    },
    {
      kind: 'example',
      head: 'Picture it first: coffees all day',
      body: 'A café sells X coffees in the morning (mean 40, SD 6) and Y in the afternoon (mean 50, SD 8), independently. What are the mean and SD of the day total? Picture the SDs as the legs of a right triangle.',
      steps: {
        steps: [
          { tex: '\\mu_T = 40 + 50 = 90', text: 'Means always add for a total, whether or not the variables are independent. The café averages 90 coffees a day.' },
          { tex: '6^{2} = 36,\\quad 8^{2} = 64', text: 'Standard deviations cannot be added, but variances can when X and Y are independent. So first square each SD to get the two variances.' },
          { tex: '\\sigma_T^{2} = 36 + 64 = 100', text: 'Add the variances. Independence is what makes this legal: the morning and afternoon swings do not line up, so their squared spreads simply add.' },
          { tex: '\\sigma_T = \\sqrt{100} = 10', text: 'Take the root to get back to coffees. The answer is 10, not 6 + 8 = 14, just as the hypotenuse of a 6-8-10 triangle is shorter than the two legs added.' },
        ],
        answer: '\\mu_T = 90,\\ \\sigma_T = 10',
      },
      art: rightTriangle({
        adj: 'σ = 6',
        opp: 'σ = 8',
        hyp: 'σ = 10',
        shape: { opp: 8, adj: 6 },
        title: 'SDs combine like the legs of a right triangle',
        alt: 'A right triangle with legs labeled SD 6 and SD 8 and hypotenuse labeled SD 10',
        caption: '6² + 8² = 10²: adding variances is the Pythagorean theorem in disguise.',
      }),
    },
    {
      kind: 'protip',
      head: 'Square, add, then root',
      body: 'Whenever two independent variables combine, go through variances. Square each SD, add, then take the square root. Writing the three steps down stops the tempting mistake of adding the SDs.',
      steps: {
        steps: [
          { tex: '6^{2} = 36,\\quad 8^{2} = 64', text: 'Square each standard deviation first. Variance is the quantity that adds for independent variables, so turn the 6 and the 8 into 36 and 64.' },
          { tex: '36 + 64 = 100', text: 'Add the two variances. This is allowed only when X and Y are independent; if they were linked, an extra term would be needed.' },
          { tex: '\\sqrt{100} = 10', text: 'Take the square root of the total. The root converts squared units back to ordinary units, giving an SD you can compare with 6 and 8.' },
        ],
        answer: '\\sigma_{X+Y} = 10',
      },
    },
    {
      kind: 'trap',
      head: 'X − Y still ADDS the variances',
      body: 'Subtracting two independent variables does not shrink the spread. Each one still brings its own ups and downs. The means subtract, but the variances ADD. Say the SDs are 8 and 6.',
      formula: {
        tex: '\\sigma_{X-Y}^{2} = \\sigma_X^{2} + \\sigma_Y^{2}',
        note: 'A plus sign, even for a difference.',
        parts: [
          { sym: '\\mu_{X-Y}', means: 'the means do subtract', tone: 'ok' },
          { sym: '\\sigma_{X-Y}^{2}', means: 'the variances still add', tone: 'bad' },
        ],
      },
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\sigma_{X-Y} = 8 - 6 = 2', lines: ['Subtracting SDs'], tone: 'bad' },
          { title: 'Right', tex: '\\sigma_{X-Y} = \\sqrt{36 + 64} = 10', lines: ['Add the variances, then root'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: an ordinary six-sided die',
      body: 'Find μ and σ for one roll of a fair six-sided die. Which variance formula is quicker here, and why?',
      steps: {
        steps: [
          { tex: '\\mu = \\tfrac{1 + 2 + 3 + 4 + 5 + 6}{6} = \\tfrac{21}{6} = 3.5', text: 'Every face has probability 1/6, so factor that out and add the faces to get 21. Then 21/6 = 3.5, the balance point of the six bars.' },
          { tex: 'E(X^{2}) = \\tfrac{1 + 4 + 9 + 16 + 25 + 36}{6} = \\tfrac{91}{6} \\approx 15.17', text: 'For the shortcut, square each face and average the squares. The squares add to 91, and 91/6 is about 15.17.' },
          { tex: '\\sigma^{2} = \\tfrac{91}{6} - 3.5^{2} = 15.17 - 12.25 \\approx 2.92', text: 'Subtract the squared mean 3.5² = 12.25. The shortcut E(X²) − μ² saves finding six separate deviations, so it is quicker here.' },
          { tex: '\\sigma = \\sqrt{2.92} \\approx 1.71', text: 'Take the root to return to pips on the die. A roll typically lands about 1.7 away from 3.5.' },
        ],
        answer: '\\mu = 3.5,\\ \\sigma \\approx 1.71',
      },
    },
    {
      kind: 'summary',
      head: 'Random variables, wrapped up',
      body: 'The mean is an average weighted by probability. The SD is the typical distance from it. For independent variables, add the variances and then take the square root.',
      table: {
        head: ['change', 'mean', 'SD'],
        rows: [
          ['add 3', 'goes up 3', 'stays the same'],
          ['times 2.5', '× 2.5', '× 2.5'],
          ['X + Y', 'add the means', 'square, add, root'],
          ['X − Y', 'subtract the means', 'square, add, root'],
        ],
        note: 'The last two rows need X and Y to be independent.',
      },
    },
  ],

  // ---------------- STAT-9 — Binomial and geometric distributions ----------------
  'STAT-9': [
    {
      kind: 'objective',
      head: 'Counting successes',
      body: 'Flip a coin four times. How likely are exactly 2 heads? Today you will answer questions like that with a formula. You will also answer a different one: how long until the first success?',
      art: pmf(['0', '1', '2', '3', '4'], [0.0625, 0.25, 0.375, 0.25, 0.0625], {
        alt: 'Bars showing the probabilities 1/16, 4/16, 6/16, 4/16 and 1/16 of 0 to 4 heads in four coin flips, with the bar at 2 heads highlighted',
        title: 'Heads in 4 flips of a fair coin',
        mark: [2],
        fmt: (p) => `${Math.round(p * 16)}/16`,
        xLabel: 'number of heads',
        caption: 'Exactly 2 heads happens in 6 of the 16 orders.',
      }),
    },
    {
      kind: 'concept',
      head: 'BINS: the four conditions',
      body: 'A BINOMIAL count is the number of successes in a set number of tries. Check four things: Binary, Independent, Number fixed, Same chance. Take their first letters: BINS.',
      why: 'Each check protects one step of the formula. Independent tries with the same chance let us multiply probabilities. A fixed number of tries lets us count the orders. And with only two outcomes, every try is a success or a failure. Here n is the number of tries and p is the chance of success.',
      table: {
        head: ['', 'check', 'coin flips'],
        rows: [
          ['B', 'two outcomes', 'heads or tails'],
          ['I', 'independent tries', 'flips do not affect each other'],
          ['N', 'number of tries is fixed', 'n = 4'],
          ['S', 'same chance each time', 'p = 0.5'],
        ],
      },
    },
    {
      kind: 'concept',
      head: 'The binomial formula',
      art: (() => {
        const orders = ['HHTT', 'HTHT', 'HTTH', 'THHT', 'THTH', 'TTHH'];
        const coin = (x: number, y: number, c: string) => circle(x, y, 13, c === 'H' ? AMB : INK, c === 'H' ? `${AMB}44` : 'none', 2.2) + text(x, y + 5, c, { size: 14, fill: c === 'H' ? AMB : INK });
        return art('The six orders of two heads and two tails: HHTT, HTHT, HTTH, THHT, THTH and TTHH, each with chance 1/16',
          orders.map((o, i) => { const x = 28 + (i % 2) * 190, y = 44 + Math.floor(i / 2) * 50; return o.split('').map((c, j) => coin(x + j * 31, y, c)).join('') + text(x + 114, y + 5, '1/16', { size: 15, fill: SKY, anchor: 'start' }); }).join('') + text(W / 2, 206, '6 orders × 1/16 = 6/16', { size: 20, fill: EMR }), 'Every way to get exactly two heads.');
      })(),
      body: 'For 2 heads in 4 flips, count the orders: there are 6. Each order has the same chance, 1/16. So multiply: 6 × 1/16 = 6/16. The formula does this for any n, any p and any number of successes k.',
      why: 'One order, such as heads, heads, tails, tails, has probability 0.5 × 0.5 × 0.5 × 0.5. Every other order with two heads has the same probability. Only one order can happen at a time, so we add that number once for each order. The symbol C(n, k), read "n choose k", counts the orders.',
      formula: {
        tex: 'P(X = k) = \\binom{n}{k}\\, p^{k}\\,(1 - p)^{\\,n-k}',
        note: 'Orderings × successes × failures.',
        parts: [
          { sym: '\\binom{n}{k}', means: 'how many orderings put k successes among n trials', tone: 'accent' },
          { sym: 'p^{k}', means: 'the probability of the k successes', tone: 'ok' },
          { sym: '(1-p)^{n-k}', means: 'the probability of the n − k failures', tone: 'warn' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Mean and SD of a binomial',
      art: (() => {
        const p = [1];
        p[0] = 0.9 ** 50;
        for (let i = 1; i <= 12; i++) p[i] = (p[i - 1] * (51 - i) * 0.1) / (i * 0.9);
        const X = (v: number) => 34 + v * 28;
        return art('Bars for the number of bad parts in a batch of 50, tallest at 5, with an arrow marking one SD, about 2, on each side',
          p.map((v, i) => { const col = i === 5 ? ROSE : i >= 3 && i <= 7 ? SKY : INK; return rect(X(i) - 11, 184 - v * 640, 22, v * 640, col, col === INK ? 'none' : `${col}44`, col === INK ? 1.6 : 2.4, 3) + text(X(i), 202, String(i), { size: 13, fill: col }); }).join('') + line(18, 184, 386, 184, INK, 2) +
            text(X(5), 32, 'mean 5', { size: 16, fill: ROSE }) + arrow(X(5), 54, X(7.12), 54, SKY, 2.6) + arrow(X(5), 54, X(2.88), 54, SKY, 2.6) + text(X(7.4), 59, 'SD ≈ 2', { size: 15, fill: SKY, anchor: 'start' }) + text(W / 2, 228, 'bad parts in a batch of 50', { size: 14 }), 'Most batches land within about 2 of the mean.');
      })(),
      body: 'A factory line makes 10% bad parts. In a batch of 50 you expect 50 × 0.1 = 5 bad ones. That is the mean, np. The SD says how far a batch usually lands from it, here about 2.',
      why: 'Score each try 1 for a success and 0 for a failure. One try averages p, so n tries average n times p. One try has variance p(1 − p), and independent variances add, so n tries have variance np(1 − p). The square root gives the SD.',
      formula: {
        tex: '\\mu_X = np, \\qquad \\sigma_X = \\sqrt{np(1-p)}',
        note: 'Center and spread straight from n and p.',
        parts: [
          { sym: 'np', means: 'trials times success rate: the expected count', tone: 'accent' },
          { sym: '\\sqrt{np(1-p)}', means: 'the typical distance from that count', tone: 'ok' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Geometric: waiting for the first success',
      art: art(
        'Three boxes in a row: roll 1 not a six with chance 5/6, roll 2 not a six with chance 5/6, roll 3 a six with chance 1/6. The product is 25/216',
        ([['roll 1', 'not 6', '5/6', INK], ['roll 2', 'not 6', '5/6', INK], ['roll 3', 'six!', '1/6', EMR]] as string[][]).map(([r, w, q, col], i) => { const x = 20 + i * 128; return text(x + 52, 48, r, { size: 15 }) + rect(x, 60, 104, 60, col, col === EMR ? `${EMR}33` : 'none', 2.8, 10) + text(x + 52, 97, w, { size: 18, fill: col }) + text(x + 52, 152, q, { size: 20, fill: col === EMR ? EMR : SKY }) + (i < 2 ? arrow(x + 106, 90, x + 125, 90, INK, 2.4) + text(x + 116, 152, '×', { size: 18 }) : ''); }).join('') + text(W / 2, 212, '= 25/216 ≈ 0.116', { size: 20, fill: VIO }),
        'Misses first, then the success that ends the wait.',
      ),
      body: 'A GEOMETRIC variable counts tries UNTIL the first success. To get your first six on roll 3, you must miss, miss, then hit. Multiply along the way. On average you wait 1/p tries, so 6 rolls for a six.',
      why: 'For the first success to come on try k, the k − 1 tries before it must all fail. The tries are independent, so multiply. The average wait makes sense too: a six shows up about once in 6 rolls, so you expect to wait about 6 rolls. The SD of the wait is √(1 − p) divided by p.',
      formula: {
        tex: '\\begin{gathered} P(Y = k) = (1-p)^{\\,k-1}\\,p \\\\[4pt] \\mu_Y = \\dfrac{1}{p} \\end{gathered}',
        note: 'Failures first, then the one success that ends the wait.',
        parts: [
          { sym: '(1-p)^{k-1}', means: 'k − 1 failures in a row', tone: 'warn' },
          { sym: 'p', means: 'the success on trial k', tone: 'ok' },
          { sym: '1/p', means: 'the average number of trials you wait', tone: 'accent' },
        ],
      },
      compare: {
        cols: [
          { title: 'Binomial', lines: ['n is fixed', 'X counts successes', 'X = 0, 1, …, n'], tone: 'accent' },
          { title: 'Geometric', lines: ['n is not fixed', 'Y counts trials to first success', 'Y = 1, 2, 3, …'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Two rules that save you',
      body: 'Picking people without putting them back changes the chances a little. If you pick under 10% of the group, you can ignore that. And for "at least one," find the chance of none and subtract it from 1.',
      why: 'Drawing without replacement slightly changes p after each draw, because one item has been removed. When the sample is under 10% of the population that change is tiny, so the trials are nearly independent. For at least one, the cases 1, 2, 3 and so on are many, but the only other case is none, and all probabilities total 1, so 1 − P(none) gives the answer in one step.',
      compare: {
        cols: [
          { title: '10% condition', lines: ['n ≤ 10% of the population', 'treat draws as independent', 'binomial is fine'], tone: 'accent' },
          { title: 'At least one', tex: '1 - P(\\text{none})', lines: ['one subtraction', 'instead of adding every case'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'example',
      head: 'Start simple: 2 heads in 4 flips',
      body: 'Flip a fair coin 4 times. What is the probability of exactly 2 heads? Name n, p and k, then multiply the number of orderings by the probability of one ordering.',
      steps: {
        steps: [
          { tex: 'X \\sim B(4,\\ 0.5),\\quad k = 2', text: 'Check BINS: each flip is heads or tails, flips are independent, n = 4 is fixed, and p = 0.5 every time. So X, the number of heads, is binomial with k = 2.' },
          { tex: '\\binom{4}{2} = \\tfrac{4 \\cdot 3}{2 \\cdot 1} = 6', text: 'Count the orderings of two heads among four flips: HHTT, HTHT, HTTH, THHT, THTH, TTHH. The binomial coefficient C(4, 2) gives the same six without listing.' },
          { tex: '(0.5)^{2}(0.5)^{2} = \\tfrac{1}{16}', text: 'Each ordering has two heads and two tails. Because flips are independent we may multiply, so every ordering has the same probability 1/16.' },
          { tex: '6 \\cdot \\tfrac{1}{16} = 0.375', text: 'The six orderings cannot happen together, so add their equal probabilities: 6 times 1/16 is 6/16 = 0.375.' },
        ],
        answer: 'P(X = 2) = 0.375',
      },
    },
    {
      kind: 'example',
      head: 'Free throws: exactly 4 of 5',
      body: 'A player makes 80% of free throws. In 5 shots, what is the probability of exactly 4 makes? Write n, p and k first, then use the binomial formula.',
      steps: {
        steps: [
          { tex: 'X \\sim B(5,\\ 0.8),\\quad k = 4', text: 'Each shot is a make or a miss, shots are assumed independent, n = 5 is fixed and p = 0.8 each time. So the binomial formula applies with k = 4.' },
          { tex: '\\binom{5}{4} = 5', text: 'The one miss can be shot 1, 2, 3, 4 or 5, so there are five orderings. C(5, 4) counts them without listing.' },
          { tex: '(0.8)^{4} = 0.4096,\\quad (0.2)^{1} = 0.2', text: 'Four makes multiply to 0.8⁴ = 0.4096, and the one miss contributes 1 − 0.8 = 0.2. Multiplying is allowed because shots are independent.' },
          { tex: '5 \\times 0.4096 \\times 0.2 = 0.4096', text: 'Multiply orderings by the probability of one ordering. 0.4096 × 0.2 = 0.08192, and five of those make 0.4096.' },
        ],
        answer: 'P(X = 4) = 0.4096',
      },
    },
    {
      kind: 'example',
      head: 'At least 4 of 5',
      body: 'A player makes 80% of free throws and takes 5 shots. What is the chance of at least 4 makes?',
      steps: {
        steps: [
          { tex: 'P(4) + P(5)', text: 'At least 4 means exactly 4 or exactly 5 makes. These cannot both happen, so we can add their probabilities.' },
          { tex: '5\\,(0.8)^{4}(0.2) = 0.4096', text: 'Exactly 4 makes: the one miss can be any of the 5 shots, so there are 5 orders. Each has four makes at 0.8 and one miss at 0.2.' },
          { tex: '(0.8)^{5} \\approx 0.3277', text: 'Exactly 5 makes: there is only one order, and no misses. So multiply five makes at 0.8.' },
          { tex: '0.4096 + 0.3277 \\approx 0.737', text: 'Add the two bars. The answer is about 0.737, so this shooter makes at least 4 of 5 roughly 74% of the time.' },
        ],
        answer: 'P(X \\ge 4) \\approx 0.737',
      },
      art: pmf(['0', '1', '2', '3', '4', '5'], [0.00032, 0.0064, 0.0512, 0.2048, 0.4096, 0.32768], {
        alt: 'Bars for 0 to 5 made free throws out of 5 at an 80% rate, with the bars at 4 and 5 highlighted',
        title: 'Chance of each number of makes in 5 shots',
        mark: [4, 5],
        fmt: (p) => p.toFixed(4),
        xLabel: 'free throws made',
        caption: 'The two highlighted bars add to 0.4096 + 0.3277 ≈ 0.737.',
      }),
    },
    {
      kind: 'example',
      head: 'Defects on a factory line',
      body: 'A line has a 10% defect rate. In a batch of 50 parts, how many defects should you expect, give or take? Check BINS, then use the shortcuts for the mean and SD.',
      steps: {
        steps: [
          { tex: 'X \\sim B(50,\\ 0.1)', text: 'Each part is defective or not, parts are independent on a long production line, n = 50 is fixed and p = 0.1. So the number of defects is binomial.' },
          { tex: '\\mu = np = 50(0.1) = 5', text: 'Use mean = np. Each of the 50 parts is defective with probability 0.1, so on average 50 × 0.1 = 5 parts are bad.' },
          { tex: '\\sigma^{2} = np(1-p) = 50(0.1)(0.9) = 4.5', text: 'Variance is np(1 − p). One part has variance p(1 − p) = 0.09, and 50 independent parts add, giving 50 × 0.09 = 4.5.' },
          { tex: '\\sigma = \\sqrt{4.5} \\approx 2.12', text: 'Take the square root of the variance. A batch typically has 5 defects, give or take about 2.' },
        ],
        answer: '\\mu = 5,\\ \\sigma \\approx 2.12',
      },
    },
    {
      kind: 'example',
      head: 'Another way: "at least one" by the complement',
      body: 'A spam filter misses 20% of spam. Of 3 spam emails, what is the chance at least one gets through? Can you avoid adding three separate cases?',
      steps: {
        steps: [
          { tex: 'P(\\text{at least 1}) = 1 - P(\\text{none})', text: '“At least one gets through” and “none get through” cover every possibility between them, so their probabilities add to 1. Find the single easy case and subtract.' },
          { tex: 'P(\\text{none}) = (0.8)^{3} = 0.512', text: 'None get through means the filter catches all 3. Each is caught with probability 0.8, independently, so multiply: 0.8 × 0.8 × 0.8 = 0.512.' },
          { tex: '1 - 0.512 = 0.488', text: 'Subtract from 1. One subtraction replaces adding the three cases for 1, 2 and 3 emails getting through.' },
          { tex: '0.384 + 0.096 + 0.008 = 0.488', text: 'Check with the long way from the table. Adding the three cases gives the same 0.488, so the shortcut is trustworthy.' },
        ],
        answer: 'P(\\text{at least one}) = 0.488',
      },
      table: {
        head: ['emails through', 'probability'],
        rows: [['0', '(0.8)³ = 0.512'], ['1', '3(0.2)(0.8)² = 0.384'], ['2', '3(0.2)²(0.8) = 0.096'], ['3', '(0.2)³ = 0.008']],
        mark: 0,
        note: 'One subtraction, 1 − 0.512, replaces adding the other three rows.',
      },
    },
    {
      kind: 'example',
      head: 'Rolling for a six',
      body: 'Roll a fair die until a 6 appears. What is the chance the first 6 comes on the 3rd roll, and how many rolls should you expect to wait?',
      steps: {
        steps: [
          { tex: 'p = \\tfrac{1}{6}', text: 'Rolling until the first success is geometric, not binomial, because the number of trials is not fixed. A six has probability 1/6 on every roll.' },
          { tex: 'P(Y = 3) = \\left(\\tfrac56\\right)^{2}\\left(\\tfrac16\\right)', text: 'The first six on roll 3 means rolls 1 and 2 are not sixes, 5/6 each, and roll 3 is a six, 1/6. Independent rolls multiply.' },
          { tex: '\\tfrac{25}{216} \\approx 0.116', text: 'Multiply: 25/36 times 1/6 is 25/216, which is about 0.116. Each bar in the picture is 5/6 of the one before it.' },
          { tex: '\\mu_Y = \\tfrac{1}{p} = 6', text: 'The expected wait is 1/p. A six appears about once in every 6 rolls, so you expect to roll 6 times, though any single wait can be much shorter or longer.' },
        ],
        answer: 'P(Y = 3) \\approx 0.116,\\ \\mu_Y = 6',
      },
      art: pmf(['1', '2', '3', '4', '5', '6'], [1 / 6, 5 / 36, 25 / 216, 125 / 1296, 625 / 7776, 3125 / 46656], {
        alt: 'Bars shrinking from 0.167 down to 0.067 over rolls 1 to 6, showing when the first six arrives, with roll 3 highlighted',
        title: 'Roll on which the first 6 appears',
        mark: [2],
        xLabel: 'roll number (the tail goes on forever)',
        caption: 'Each bar is 5/6 of the one before. The highlighted bar is 25/216 ≈ 0.116.',
      }),
    },
    {
      kind: 'example',
      head: 'Picture it first: the inspector',
      body: 'A shipment of 10,000 bulbs is 5% defective. An inspector tests 20 at random. What is the chance of no defects, and how many defects should be expected? Check independence first.',
      steps: {
        steps: [
          { tex: '20 \\le 10\\%\\ \\text{of}\\ 10{,}000 = 1000', text: 'Bulbs are drawn without replacement, which would break independence. But 20 is far under 10% of 10,000, so the trials are close enough to independent.' },
          { tex: 'X \\sim B(20,\\ 0.05)', text: 'Each bulb is defective or not, n = 20 is fixed and p = 0.05 is nearly the same each draw. So the number of defects is binomial.' },
          { tex: 'P(X = 0) = \\binom{20}{0}(0.05)^{0}(0.95)^{20} \\approx 0.358', text: 'Zero defects has one ordering, and no defects contributes a factor of 1. So only the twenty good bulbs in a row count: 0.95²⁰ is about 0.358.' },
          { tex: '\\mu = np = 20(0.05) = 1', text: 'The expected number of defects is np. About one bad bulb per inspection on average, yet more than a third of inspections find none at all.' },
        ],
        answer: 'P(X = 0) \\approx 0.358',
      },
    },
    {
      kind: 'protip',
      head: 'Say BINS out loud before you compute',
      body: 'On the exam, name the setting first: binary, independent, fixed n, same p. Then write n, p and k before touching the formula. A common mistake in this unit is using the binomial formula when the number of trials is not fixed.',
      art: flow(
        [{ label: 'Binary', color: SKY }, { label: 'Independent', color: AMB }, { label: 'Number fixed', color: EMR }, { label: 'Same p', color: VIO }],
        { horizontal: true, title: 'The four checks of a binomial setting', alt: 'Four boxes in a row reading Binary, Independent, Number fixed and Same p', caption: 'Pass all four, then write down n, p and k.' },
      ),
    },
    {
      kind: 'trap',
      head: 'Binomial or geometric?',
      body: 'Ask what is being counted. Binomial counts successes in a FIXED number of tries. Geometric counts TRIES until the first success, so nobody knows the number of tries ahead of time.',
      compare: {
        cols: [
          { title: '"How many sixes in 10 rolls?"', tex: 'n = 10,\\ p = \\tfrac{1}{6}', lines: ['fixed n = 10', 'counts successes'], tone: 'accent' },
          { title: '"How many rolls until a six?"', tex: 'p = \\tfrac{1}{6}', lines: ['no fixed n', 'counts trials'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: at least one six in four rolls',
      body: 'Roll a fair die four times. What is the probability of at least one six? Decide whether adding cases or using the complement is shorter.',
      steps: {
        steps: [
          { tex: 'P(\\text{at least one}) = 1 - P(\\text{no six})', text: 'At least one six has four cases (one, two, three or four sixes). Its complement, no sixes at all, is a single case, so subtract that one from 1.' },
          { tex: 'P(\\text{no six}) = \\left(\\tfrac{5}{6}\\right)^{4} = \\tfrac{625}{1296}', text: 'Each roll avoids a six with probability 5/6. The four rolls are independent, so multiply four copies of 5/6 to get 625/1296.' },
          { tex: '1 - \\tfrac{625}{1296} = \\tfrac{671}{1296}', text: 'Subtract from 1 by writing 1 as 1296/1296, so the fractions share a denominator: 1296 − 625 = 671.' },
          { tex: '\\tfrac{671}{1296} \\approx 0.518', text: 'Divide to get a decimal. The result is a little better than a coin flip, which is surprising for four rolls of a 1-in-6 chance.' },
        ],
        answer: 'P(\\text{at least one six}) \\approx 0.518',
      },
    },
    {
      kind: 'summary',
      head: 'Binomial and geometric, wrapped up',
      body: 'First decide what you are counting: successes in a fixed number of tries, or tries until the first success. For "at least one," subtract the chance of none from 1.',
      table: {
        head: ['', 'binomial', 'geometric'],
        rows: [
          ['counts', 'successes in n tries', 'tries to first success'],
          ['multiply', 'orders × one order', 'misses × one hit'],
          ['mean', 'np', '1/p'],
          ['SD', '√(np(1 − p))', '√(1 − p) ÷ p'],
        ],
      },
    },
  ],

  // ---------------- STAT-10 — Sampling distributions and the Central Limit Theorem ----------------
  'STAT-10': [
    {
      kind: 'objective',
      head: 'One statistic, many samples',
      body: 'Take 36 exam scores and find their mean. Now do it again with 36 other students. The mean changes a little each time. Today you will describe that pattern: its center, its spread and its shape.',
      art: dotPlot([64, 66, 68, 70, 72, 74, 76], [1, 3, 6, 9, 6, 3, 1], {
        title: 'Sample means from 29 samples',
        mark: 3,
        unit: 'mean score x̄ of each sample (n = 36)',
        alt: 'A dot plot of 29 sample means stacked over 64 to 76, highest at 70',
        caption: 'Each dot is one sample. The pile is centered on the population mean 70.',
      }),
    },
    {
      kind: 'concept',
      head: 'Parameter versus statistic',
      body: 'A PARAMETER describes the whole population. It is one fixed number, but we do not know it. A STATISTIC describes one sample. We know it, but it changes from sample to sample.',
      why: 'There is only one population, so its mean is one number. But every sample holds different people, so each gives a slightly different result. A sampling distribution shows how much those results vary. That tells us how far a statistic usually lands from the parameter.',
      compare: {
        cols: [
          { title: 'Parameter', tex: 'p,\\ \\mu', lines: ['describes the population', 'fixed and unknown'], tone: 'accent' },
          { title: 'Statistic', tex: '\\hat{p},\\ \\bar{x}', lines: ['describes one sample', 'known, but varies'], tone: 'ok' },
        ],
        note: 'The sampling distribution is the distribution of the statistic over ALL possible samples of size n.',
      },
    },
    {
      kind: 'concept',
      head: 'The sampling distribution of p̂',
      art: (() => {
        const small = { mu: 0.6, sd: 0.098, color: AMB }, big = { mu: 0.6, sd: 0.049, color: SKY };
        const c = curves(0.28, 0.92, [small, big]);
        return art('Two bell curves centered at 0.60. The one for samples of 25 people is low and wide, and the one for samples of 100 is twice as tall and half as wide', c.body + line(c.X(0.6), 200, c.X(0.6), 62, INK, 1.8, '5 4') + [0.4, 0.5, 0.6, 0.7, 0.8].map((v) => text(c.X(v), 220, fmt2(v), { size: 14 })).join('') + text(c.X(0.665), 96, '100 people', { size: 16, fill: SKY, anchor: 'start' }) + text(c.X(0.735), 156, '25 people', { size: 16, fill: AMB, anchor: 'start' }) + text(W / 2, 44, 'true value 0.60', { size: 15 }), 'Same center. The bigger sample misses by less.');
      })(),
      body: 'Read p̂ as "p-hat": the proportion in a sample. If 60% of a city owns a bike, sample results pile up around 0.60. Bigger samples pile up tighter. The pile is bell-shaped when you expect at least 10 yes and 10 no.',
      why: 'Some samples have too many bike owners and some have too few, so on average they hit the true value. In a big sample, a few unusual people hardly matter, so results stay close. The 10 yes and 10 no check is called Large Counts. Below it, the pile is lopsided and a bell is a poor fit.',
      formula: {
        tex: '\\mu_{\\hat{p}} = p, \\qquad \\sigma_{\\hat{p}} = \\sqrt{\\frac{p(1-p)}{n}}',
        note: 'Unbiased center, and a spread that shrinks with √n.',
        parts: [
          { sym: '\\mu_{\\hat{p}} = p', means: 'p̂ is unbiased: on average it hits p', tone: 'accent' },
          { sym: '\\sqrt{p(1-p)/n}', means: 'the standard deviation of p̂', tone: 'ok' },
          { sym: 'np \\ge 10,\\ n(1-p) \\ge 10', means: 'Large Counts: then the shape is about normal', tone: 'warn' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'The sampling distribution of x̄',
      art: (() => {
        const c = curves(34, 106, [{ mu: 70, sd: 12, color: AMB }, { mu: 70, sd: 2, color: SKY }], { tall: 140 });
        return art('Two curves centered at 70. Single scores, with SD 12, make a low wide curve. Means of 36 scores, with SD 2, make a tall narrow one', c.body + [46, 58, 70, 82, 94].map((v) => text(c.X(v), 220, String(v), { size: 14 })).join('') + text(c.X(75), 84, 'means of 36: SD 2', { size: 15, fill: SKY, anchor: 'start' }) + text(c.X(80), 164, 'one score: SD 12', { size: 15, fill: AMB, anchor: 'start' }), '12 ÷ √36 = 2, so the means huddle six times closer.');
      })(),
      body: 'Read x̄ as "x-bar": the mean of a sample. One exam score varies a lot. The mean of 36 scores varies much less, because highs and lows cancel. Its SD is σ divided by the square root of n.',
      why: 'Add up n independent values and the variances add, giving n times σ². Dividing the total by n divides the variance by n², which leaves σ² divided by n. The square root of that is σ divided by √n. If the population is normal, x̄ is normal for any sample size.',
      formula: {
        tex: '\\mu_{\\bar{x}} = \\mu, \\qquad \\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}',
        note: 'Divide the population SD by the square root of n, never by n.',
        parts: [
          { sym: '\\mu_{\\bar{x}} = \\mu', means: 'x̄ is unbiased for μ', tone: 'accent' },
          { sym: '\\sigma/\\sqrt{n}', means: 'averaging shrinks the spread', tone: 'ok' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'The Central Limit Theorem',
      body: 'Clinic waits are skewed: most are short and a few are very long. But take the mean of 50 waits, again and again, and those means form a bell. With 30 or more in each sample, this happens for almost any shape.',
      why: 'One patient can easily have a very long wait. For the mean of 50 patients to be very long, many of them would need long waits at once, and that is rare. A few long waits mix with many short ones, so the means stay near the middle, about as often above as below.',
      art: (() => {
        const ax = axes({ x: [0, 12], y: [0, 1.1] }, { ticks: { x: [2, 4, 6, 8, 10, 12] }, pad: 40, xLabel: 'minutes' });
        return art(
          'A right-skewed population curve and, on the same axes, a tall narrow normal curve of sample means centered at 4',
          text(W / 2, 22, 'A skewed population, a normal x̄', { size: 13, fill: VIO }) +
            ax.body +
            draws(ax.curve((x) => 0.186 * (x / 2) * Math.exp(1 - x / 2), ROSE, 2.6), 800) +
            draws(ax.curve((x) => 0.95 * Math.exp(-0.5 * ((x - 4) / 0.424) ** 2), SKY, 2.8), 800, 0.4) +
            text(ax.X(8), ax.Y(0.2), 'one wait: skewed', { size: 15, fill: ROSE }) +
            text(ax.X(5.0), ax.Y(0.8), 'mean of 50 waits:', { size: 15, fill: SKY, anchor: 'start' }) +
            text(ax.X(5.0), ax.Y(0.68), 'a bell', { size: 15, fill: SKY, anchor: 'start' }),
          'Both are centered on 4 minutes. Only the means form a bell.',
        );
      })(),
      compare: {
        cols: [
          { title: 'Population', lines: ['any shape', 'mean μ, SD σ'], tone: 'warn' },
          { title: 'Means of 30 or more', lines: ['approximately normal', 'mean μ, SD σ/√n'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'example',
      head: 'Start simple: the SD of x̄',
      body: 'Exam scores have μ = 70 and σ = 12. For samples of 36 students, how much does the sample mean x̄ vary from sample to sample?',
      steps: {
        steps: [
          { tex: '\\sigma = 12,\\quad n = 36', text: 'Name what is given. The population SD 12 describes one student, and the sample size 36 tells us how many scores are averaged together.' },
          { tex: '\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{12}{\\sqrt{36}}', text: 'Use the SD of a sample mean, σ/√n. Averaging 36 scores lets highs and lows cancel, so the mean varies less than one score does.' },
          { tex: '\\sigma_{\\bar{x}} = \\frac{12}{6} = 2', text: 'Take √36 = 6 and divide. Be careful to divide by 6, not by 36. The sample mean varies six times less than a single score.' },
          { tex: '\\mu_{\\bar{x}} = 70,\\quad \\sigma_{\\bar{x}} = 2', text: 'Read the result: a typical sample mean misses 70 by about 2 points. A single student typically misses by 12 points, so averaging pays off.' },
        ],
        answer: '\\sigma_{\\bar{x}} = 2',
      },
    },
    {
      kind: 'example',
      head: 'Describe the sampling distribution of p̂',
      body: 'In a city, 60% of adults own a bike. For random samples of 100 adults, describe the center, spread and shape of the sample proportion p̂.',
      steps: {
        steps: [
          { tex: '\\mu_{\\hat{p}} = p = 0.6', text: 'The center of p̂ is the true proportion, because sample proportions are unbiased. On average they land right on 0.6.' },
          { tex: '\\sigma_{\\hat{p}} = \\sqrt{\\tfrac{0.6(0.4)}{100}} \\approx 0.049', text: 'Use √(p(1 − p)/n). First p(1 − p) = 0.24, then divide by n = 100 to get 0.0024, then take the square root.' },
          { tex: '60 \\ge 10,\\quad 40 \\ge 10', text: 'Check Large Counts: expect 60 owners and 40 non-owners, both at least 10. The 100 adults are also under 10% of a city, so the SD formula applies.' },
          { tex: '\\hat{p} \\approx N(0.6,\\ 0.049)', text: 'Because Large Counts holds, the shape is approximately normal. Put the three facts together: center 0.6, SD 0.049, normal shape.' },
        ],
        answer: '\\text{about } N(0.6,\\ 0.049)',
      },
      art: bell(0.6, 0.049, {
        alt: 'A normal curve centered at 0.60 with tick marks at 0.50, 0.55, 0.60, 0.65 and 0.70',
        title: 'Results from many samples of 100',
        fmt: fmt2,
        marks: [{ at: 0.6, label: 'mean 0.6' }],
        caption: 'Center 0.6, one SD is 0.049, shape approximately normal.',
      }),
    },
    {
      kind: 'example',
      head: 'A sample mean above 73?',
      body: 'Same exam: μ = 70, σ = 12, n = 36. What is the chance that a sample mean lands above 73?',
      steps: {
        steps: [
          { tex: 'n = 36 \\ge 30', text: 'Check the shape first. With n at least 30 the Central Limit Theorem says x̄ is approximately normal, even if individual scores are not.' },
          { tex: '\\mu_{\\bar{x}} = 70,\\quad \\sigma_{\\bar{x}} = \\tfrac{12}{\\sqrt{36}} = 2', text: 'The sample mean is centered at μ = 70 and has SD σ/√n = 12/6 = 2. This SD, not 12, describes how means vary.' },
          { tex: 'z = \\frac{73 - 70}{2} = 1.5', text: 'Standardize with the SD of x̄. We are asking about a mean of 36 scores, so 73 is 1.5 standard deviations of x̄ above the center.' },
          { tex: 'P(Z > 1.5) = 1 - 0.9332 = 0.0668', text: 'The table gives the area to the left of 1.5, which is 0.9332. We want the upper tail, so subtract that from 1.' },
        ],
        answer: 'P(\\bar{x} > 73) = 0.0668',
      },
      art: bell(70, 2, {
        alt: 'A normal curve centered at 70 with standard deviation 2 and the tail beyond 73 shaded',
        title: 'P(x̄ > 73) when μ = 70 and the SD of x̄ is 2',
        shade: [[73, 80]],
        marks: [{ at: 73, label: 'x̄ = 73' }],
        labels: [{ text: 'P = 0.0668', at: 75.3 }, { text: 'z = 1.5', at: 74.4, y: 146 }],
        caption: 'Three points above the mean is 1.5 standard deviations of x̄.',
      }),
    },
    {
      kind: 'example',
      head: 'A sample proportion of 0.65 or more?',
      body: 'Bikes again: p = 0.6 and n = 100. What is the chance that a sample has p̂ of 0.65 or more? Check the shape before using the normal table.',
      steps: {
        steps: [
          { tex: 'np = 60 \\ge 10,\\quad n(1-p) = 40 \\ge 10', text: 'Large Counts holds, so p̂ is approximately normal and the z-table may be used. Without this check the table could be misleading.' },
          { tex: '\\sigma_{\\hat{p}} = \\sqrt{\\tfrac{0.6(0.4)}{100}} \\approx 0.049', text: 'Find the SD of p̂ with √(p(1 − p)/n), using the true p = 0.6 because we are asking what would happen if p really is 0.6.' },
          { tex: 'z = \\frac{0.65 - 0.60}{0.049} \\approx 1.02', text: 'Standardize by subtracting the center and dividing by the SD of p̂. The sample proportion 0.65 is about 1.02 SDs above 0.6.' },
          { tex: 'P(Z > 1.02) = 1 - 0.8461 = 0.1539', text: 'The table gives 0.8461 to the left of 1.02. Subtract from 1 for the upper tail: roughly a 15% chance, so not unusual.' },
        ],
        answer: 'P(\\hat{p} \\ge 0.65) \\approx 0.154',
      },
    },
    {
      kind: 'example',
      head: 'Another way: think in √n',
      body: 'With n = 36 the SD of x̄ was 2. How many students are needed to cut it to 1? Work with the square root rather than with n itself.',
      steps: {
        steps: [
          { tex: '\\frac{12}{\\sqrt{n}} = 1', text: 'Write the goal as an equation. We want the SD of x̄, σ/√n with σ = 12, to equal 1, and we solve for n.' },
          { tex: '\\sqrt{n} = 12', text: 'Multiply both sides by √n and then divide by 1, so √n = 12. Compare with the old √36 = 6: the root has to double to halve the SD.' },
          { tex: 'n = 12^{2} = 144', text: 'Square both sides to undo the square root. That gives n = 144, so we need 144 students.' },
          { tex: '144 = 4 \\times 36', text: 'Notice 144 is 4 times 36. Because of the root, halving the SD costs four times the data. Doubling n would only shrink the SD by a factor of √2, about 1.41.' },
        ],
        answer: 'n = 144',
      },
      table: {
        head: ['n', '√n', 'SD of x̄ = 12/√n'],
        rows: [['36', '6', '2'], ['144', '12', '1'], ['576', '24', '0.5']],
        mark: 1,
        note: 'Every time n is multiplied by 4, the SD is cut in half.',
      },
    },
    {
      kind: 'example',
      head: 'Picture it first: the skewed clinic',
      body: 'Waiting times are strongly right-skewed with μ = 4 and σ = 3 minutes. For n = 50 patients, what is P(x̄ > 5)? Picture the bell of means, not the skewed population.',
      steps: {
        steps: [
          { tex: 'n = 50 \\ge 30', text: 'The population is skewed, so check the sample size instead. With n at least 30 the CLT makes x̄ approximately normal anyway.' },
          { tex: '\\sigma_{\\bar{x}} = \\frac{3}{\\sqrt{50}} \\approx 0.424', text: 'The SD of x̄ is σ/√n. The root of 50 is about 7.07, and 3/7.07 is about 0.424 minutes.' },
          { tex: 'z = \\frac{5 - 4}{0.424} \\approx 2.36', text: 'Standardize with the SD of x̄: a mean of 5 is 1 minute above 4, and that is about 2.36 standard deviations of x̄.' },
          { tex: 'P(Z > 2.36) = 1 - 0.9909 \\approx 0.009', text: 'The table gives 0.9909 to the left, so the upper tail is about 0.009. Averages of 50 waits above 5 minutes are very rare.' },
        ],
        answer: 'P(\\bar{x} > 5) \\approx 0.009',
      },
      art: bell(4, 0.424, {
        alt: 'A normal curve centered at 4 minutes with standard deviation 0.42 and the small tail beyond 5 shaded',
        title: 'Clinic waits: x̄ for n = 50',
        fmt: fmt2,
        shade: [[5, 9]],
        marks: [{ at: 5, label: 'x̄ = 5' }],
        labels: [{ text: '0.009', at: 5.27, y: 190 }],
        caption: 'The CLT turns a skewed population into a bell for x̄ once n is 30 or more.',
      }),
    },
    {
      kind: 'protip',
      head: 'Check the shape before you use the table',
      body: 'A z-table is only honest when the sampling distribution is approximately normal. For p̂, check np ≥ 10 and n(1 − p) ≥ 10. For x̄, check that the population is normal or that n ≥ 30. Write the check down; graders look for it.',
      compare: {
        cols: [
          { title: 'For p̂', lines: ['np ≥ 10', 'n(1 − p) ≥ 10'], tone: 'accent' },
          { title: 'For x̄', lines: ['population normal, or', 'n ≥ 30 (the CLT)'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'trap',
      head: 'Divide by √n, not n',
      body: 'For the mean of 36 scores with σ = 12, divide 12 by the square root of 36, which is 6. The answer is 2. Dividing by 36 instead gives 0.33, which claims the means barely vary at all.',
      formula: {
        tex: '\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{12}{\\sqrt{36}} = 2',
        note: 'The root sign is the whole point: averaging 36 scores cuts the spread by 6, not by 36.',
        parts: [
          { sym: '\\sqrt{n}', means: 'the root of the sample size, here 6', tone: 'ok' },
          { sym: 'n', means: 'dividing by this is the classic mistake', tone: 'bad' },
        ],
      },
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\frac{12}{36} = 0.33', lines: ['divided by n'], tone: 'bad' },
          { title: 'Right', tex: '\\frac{12}{\\sqrt{36}} = 2', lines: ['divided by √n'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: a difference of two samples',
      body: 'In city 1, 60% of adults own a bike; in city 2, 50% do. Take independent random samples of 100 adults from each. Describe the sampling distribution of the difference p̂₁ − p̂₂, then find the chance that city 2 comes out ahead in the samples.',
      art: bell(0.1, 0.07, {
        title: 'Sampling distribution of p̂₁ − p̂₂',
        shade: [[-1, 0]],
        marks: [{ at: 0, label: 'no difference' }],
        labels: [{ text: 'P ≈ 0.076', at: -0.08, y: 150 }],
        alt: 'A normal curve centered at 0.10 with standard deviation 0.07 and the left tail below 0 shaded',
        caption: 'Below 0 means the city 2 sample had the higher proportion.',
      }),
      steps: {
        steps: [
          { tex: '\\mu = p_1 - p_2 = 0.6 - 0.5 = 0.1', text: 'Means subtract. On average the difference of the sample proportions equals the true difference, 0.10, because each sample proportion is unbiased.' },
          { tex: '\\sigma = \\sqrt{\\tfrac{0.6(0.4)}{100} + \\tfrac{0.5(0.5)}{100}} = \\sqrt{0.0049} = 0.07', text: 'Variances add, even for a difference, because the samples are independent: 0.0024 + 0.0025 = 0.0049. The square root gives a standard deviation of 0.07.' },
          { tex: '60,\\ 40,\\ 50,\\ 50 \\ge 10', text: 'Check the shape. All four expected counts of owners and non-owners are at least 10, so the difference is approximately normal.' },
          { tex: 'z = \\frac{0 - 0.1}{0.07} \\approx -1.43,\\quad P(Z < -1.43) = 0.0764', text: 'City 2 comes out ahead when the difference is below 0. That is about 1.43 standard deviations below the mean, so it happens in about 8% of pairs of samples.' },
        ],
        answer: '\\text{mean } 0.1,\\ \\text{SD } 0.07,\\ P \\approx 0.076',
      },
    },
    {
      kind: 'summary',
      head: 'Sampling distributions, wrapped up',
      body: 'A statistic changes from sample to sample. On average it hits the parameter, and bigger samples miss by less. Check the shape before you use the normal table.',
      table: {
        head: ['', 'p̂', 'x̄'],
        rows: [
          ['center', 'p', 'μ'],
          ['SD', '√(p(1 − p)/n)', 'σ/√n'],
          ['normal when', '10 yes and 10 no', 'n is 30 or more'],
        ],
        note: 'x̄ is also normal when the population is. Four times the sample halves the SD.',
      },
    },
  ],

  // ---------------- STAT-11 — Confidence intervals for proportions and means ----------------
  'STAT-11': [
    {
      kind: 'objective',
      head: 'Estimate, plus or minus',
      body: 'In a random sample of 100 adults, 60 own a bike. The true proportion is probably near 0.60, but not exactly there. Today you will turn one sample into a range, and say what the 95% means.',
      art: bell(0.6, 0.049, {
        alt: 'A normal curve centered at 0.60 with the middle 95% between 0.504 and 0.696 shaded',
        title: 'A 95% confidence interval for p',
        fmt: fmt2,
        shade: [[0.504, 0.696]],
        marks: [{ at: 0.504, label: '0.504' }, { at: 0.696, label: '0.696' }],
        labels: [{ text: '95%', at: 0.6, y: 150 }],
        caption: 'Estimate 0.60, margin of error 1.96 × 0.049 ≈ 0.096 on each side.',
      }),
    },
    {
      kind: 'concept',
      head: 'The anatomy of an interval',
      art: art(
        'A horizontal interval from 0.504 to 0.696 with the estimate 0.60 in the middle and a margin of error of 0.096 marked on each side',
        line(56, 130, 344, 130, SKY, 7) + line(56, 112, 56, 148, SKY, 4) + line(344, 112, 344, 148, SKY, 4) + dot(200, 130, 11, AMB) + text(200, 98, 'estimate 0.60', { size: 17, fill: AMB }) + text(56, 172, '0.504', { size: 17, fill: SKY }) + text(344, 172, '0.696', { size: 17, fill: SKY }) +
          arrow(194, 196, 60, 196, ROSE, 2.6) + arrow(206, 196, 340, 196, ROSE, 2.6) + text(126, 220, '0.096', { size: 16, fill: ROSE }) + text(274, 220, '0.096', { size: 16, fill: ROSE }) + text(200, 246, 'margin of error', { size: 14, fill: ROSE }),
        'The same distance on both sides of the estimate.',
      ),
      body: 'Start with the estimate from your sample. Then go the same distance out on both sides. That distance is the MARGIN OF ERROR. It is a critical value times the STANDARD ERROR, or SE.',
      why: 'The standard error is how far a sample result typically lands from the truth. The critical value says how many of those steps to go out. More steps make you more confident that the range holds the truth, but the range gets wider.',
      formula: {
        tex: '\\text{estimate} \\pm z^{*} \\times \\text{SE}',
        note: 'Means use t* in place of z*. The product is the margin of error.',
        parts: [
          { sym: '\\text{estimate}', means: 'p̂ or x̄, the center of the interval', tone: 'accent' },
          { sym: 'z^{*}', means: 'the critical value, set by the confidence level', tone: 'ok' },
          { sym: '\\text{SE}', means: 'how much the estimate varies from sample to sample', tone: 'warn' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Proportions use z*',
      art: bell(0, 1, {
        alt: 'A normal curve with the middle 95 percent shaded between minus 1.96 and 1.96 and 2.5 percent left in each tail',
        shade: [[-1.96, 1.96]],
        fmt: (v) => plain(v).replace('-', '−'),
        marks: [{ at: -1.96, label: '−1.96' }, { at: 1.96, label: 'z* = 1.96' }],
        labels: [{ text: 'middle 95%', at: 0, y: 160 }, { text: '2.5%', at: 2.75, y: 196 }, { text: '2.5%', at: -2.75, y: 196 }],
        caption: 'Go out 1.96 steps each way to cover the middle 95%.',
      }),
      body: 'For a proportion, the critical value comes from the normal curve. The middle 95% lies within 1.96 steps of the center, so z* is 1.96. You need a random sample with at least 10 yes and 10 no.',
      why: 'About 95% of samples land within 1.96 standard errors of the truth. So if you go out 1.96 standard errors from your sample, you reach the truth about 95% of the time. We do not know the true p, so we use p̂ inside the SE. The sample should also be under 10% of the population.',
      formula: {
        tex: '\\hat{p} \\pm z^{*}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}',
        note: 'The square root is the standard error.',
        parts: [
          { sym: '\\hat{p}', means: 'the sample proportion', tone: 'accent' },
          { sym: 'z^{*}', means: 'the critical value for the level', tone: 'ok' },
          { sym: 'n', means: 'the number of people in the sample', tone: 'warn' },
        ],
      },
      table: {
        head: ['Confidence', 'z*'],
        rows: [['90%', '1.645'], ['95%', '1.960'], ['99%', '2.576']],
        mark: 1,
        note: 'Higher confidence, bigger z*, wider interval.',
      },
    },
    {
      kind: 'concept',
      head: 'Means use t*',
      art: (() => {
        // the t density with 3 degrees of freedom beside the normal one, both at their true heights
        const X = (v: number) => 200 + v * 44, base = 200, up = 360;
        const d = (g: (v: number) => number) => Array.from({ length: 161 }, (_, i) => { const v = -4 + i / 20; return `${i ? 'L' : 'M'} ${rd(X(v))} ${rd(base - up * g(v))}`; }).join(' ');
        const normal = (v: number) => Math.exp(-0.5 * v * v) / Math.sqrt(2 * Math.PI), t3 = (v: number) => 2 / (Math.PI * Math.sqrt(3) * (1 + (v * v) / 3) ** 2);
        return art('A normal curve and a t curve with 3 degrees of freedom. The t curve is lower in the middle and thicker in both tails', line(14, base, 388, base, INK, 2) + path(d(normal), SKY, 3, 'none', '6 4') + path(d(t3), AMB, 3.2) + [-3, -2, -1, 0, 1, 2, 3].map((v) => text(X(v), 220, String(v).replace('-', '−'), { size: 14 })).join('') + text(X(0.75), 74, 'normal', { size: 16, fill: SKY, anchor: 'start' }) + text(X(2.05), 142, 't, very small', { size: 14, fill: AMB, anchor: 'start' }) + text(X(2.05), 160, 'sample (df 3)', { size: 14, fill: AMB, anchor: 'start' }), 'The t curve has thicker tails, so you must go out farther.');
      })(),
      body: 'For a mean, we do not know the population SD, so we use the sample SD, s. That adds some extra guesswork, so we go out a little farther. The t curve tells us how far. Look it up with df = n − 1.',
      why: 'The sample SD changes from sample to sample too, so results spread out more than a normal curve expects. The t curve has thicker tails to allow for that. With 16 values, t* is 2.131 instead of 1.96. As n grows, the two get close. Use it when the data look roughly normal or n is at least 30.',
      formula: {
        tex: '\\begin{gathered} \\bar{x} \\pm t^{*}\\,\\dfrac{s}{\\sqrt{n}} \\\\[4pt] df = n - 1 \\end{gathered}',
        note: 't* is a little bigger than z*, and the gap closes as n grows.',
        parts: [
          { sym: 's/\\sqrt{n}', means: 'the standard error of x̄, using s for σ', tone: 'accent' },
          { sym: 't^{*}', means: 'from the t table with n − 1 degrees of freedom', tone: 'ok' },
        ],
      },
      compare: {
        cols: [
          { title: 'Proportion', tex: 'z^{*}', lines: ['no separate SD to guess', 'normal curve'], tone: 'accent' },
          { title: 'Mean', tex: 't^{*},\\ df = n - 1', lines: ['s stands in for σ', 't curve, heavier tails'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'What 95% actually means',
      body: 'The 95% is about the METHOD. Take many samples and build an interval from each. About 95% of them will hold the true value, and about 5% will miss. You have one of them, and you cannot tell which kind it is.',
      why: 'Think of each interval as a ring tossed at a peg. The peg is the true value, and it never moves. Each sample tosses a ring to a slightly different place. The method is built so that 95% of the rings land on the peg.',
      art: captureStrips({
        alt: 'Twenty horizontal confidence intervals stacked across a dashed vertical line at the true proportion; nineteen cross the line and one misses it',
        title: 'Twenty samples, twenty intervals',
        caption: 'Nineteen of twenty capture the true p. That long-run capture rate is the confidence level.',
      }),
    },
    {
      kind: 'example',
      head: 'Start simple: 60 bikes in 100',
      body: 'In a random sample of 100 adults, 60 own a bike. Build a 95% confidence interval for the proportion of all adults who own a bike.',
      steps: {
        steps: [
          { tex: 'n\\hat{p} = 60 \\ge 10,\\quad n(1-\\hat{p}) = 40 \\ge 10', text: 'Check the conditions first: the sample is random, 100 is under 10% of all adults, and there are at least 10 successes and 10 failures. So the normal model is fine.' },
          { tex: '\\hat{p} = \\tfrac{60}{100} = 0.60', text: 'The sample proportion is the estimate, and it sits at the center of the interval because the interval is symmetric around it.' },
          { tex: '\\text{SE} = \\sqrt{\\tfrac{0.6(0.4)}{100}} = \\sqrt{0.0024} \\approx 0.049', text: 'The standard error measures how much p̂ typically wobbles. We use p̂ for p, since the true p is unknown when building an interval.' },
          { tex: '\\text{ME} = 1.96 \\times 0.049 \\approx 0.096', text: 'Multiply the SE by z* = 1.96, the critical value that captures the middle 95% of a normal curve. This product is the margin of error.' },
          { tex: '0.60 \\pm 0.096', text: 'Go 0.096 below and 0.096 above the estimate: 0.60 − 0.096 = 0.504 and 0.60 + 0.096 = 0.696.' },
        ],
        answer: '(0.504,\\ 0.696)',
      },
    },
    {
      kind: 'example',
      head: 'Say it in words',
      body: 'Interpret the interval (0.504, 0.696) and the 95% level in words. What three things must a good interpretation name?',
      steps: {
        steps: [
          { text: 'Name the parameter: the true proportion of ALL adults who own a bike. The interval is a statement about the whole population, not about the 100 people sampled.' },
          { text: 'Interpret the interval: we are 95% confident that the interval from 0.504 to 0.696 captures the true proportion of adults who own a bike. The word captures keeps the interval as the thing that varies.' },
          { text: 'Interpret the level separately: if we took many random samples of 100 adults and built an interval from each, about 95% of those intervals would capture the true proportion.' },
          { text: 'Avoid saying there is a 95% chance p is in this interval. Once the interval is computed, p is either inside or not, and the 95% describes how often the method succeeds.' },
        ],
        answer: '\\text{We are 95\\% confident the interval } (0.504,\\ 0.696) \\text{ captures the true proportion}',
      },
      compare: {
        cols: [
          { title: 'The interval', lines: ['"We are 95% confident that', 'the interval (0.504, 0.696) captures', 'the true proportion of bike owners."'], tone: 'ok' },
          { title: 'The level', lines: ['"In repeated sampling, about 95%', 'of intervals made this way', 'capture the true proportion."'], tone: 'accent' },
        ],
        note: 'Parameter, context, and the word "captures". Those three things earn the points.',
      },
    },
    {
      kind: 'example',
      head: 'A 90% interval for voters',
      body: 'Of 400 randomly chosen voters, 100 support a measure. Build a 90% confidence interval for the proportion of all voters who support it.',
      steps: {
        steps: [
          { tex: 'n\\hat{p} = 100 \\ge 10,\\quad n(1-\\hat{p}) = 300 \\ge 10', text: 'Check the conditions: the sample is random, 400 is under 10% of all voters, and there are at least 10 successes and 10 failures.' },
          { tex: '\\hat{p} = \\tfrac{100}{400} = 0.25,\\quad z^{*} = 1.645', text: 'The estimate is 100/400. A 90% level leaves 5% in each tail, so z* = 1.645, which is smaller than 1.96 because we ask for less confidence.' },
          { tex: '\\text{SE} = \\sqrt{\\tfrac{0.25(0.75)}{400}} \\approx 0.0217', text: 'Compute p̂(1 − p̂) = 0.1875, divide by 400 to get 0.00046875, and take the square root to get the standard error 0.0217.' },
          { tex: '\\text{ME} = 1.645(0.0217) \\approx 0.036', text: 'Multiply the critical value by the SE to get the margin of error, about 0.036, or 3.6 percentage points.' },
          { tex: '0.25 \\pm 0.036', text: 'Subtract and add the margin of error: 0.25 − 0.036 = 0.214 and 0.25 + 0.036 = 0.286.' },
        ],
        answer: '(0.214,\\ 0.286)',
      },
    },
    {
      kind: 'example',
      head: 'Flour bags: a t-interval',
      body: 'A random sample of 16 bags has mean 50.0 oz and SD 8.0 oz; weights are roughly normal. Build a 95% confidence interval for the mean weight of all bags.',
      steps: {
        steps: [
          { text: 'Check the conditions: the sample is random, 16 is under 10% of all bags, and the weights are roughly normal. That matters because n = 16 is too small for the CLT to rescue us.' },
          { tex: 'df = 16 - 1 = 15 \\Rightarrow t^{*} = 2.131', text: 'The population SD is unknown, so use a t critical value with df = n − 1 = 15. At 95%, the t table gives 2.131, a little larger than z* = 1.96.' },
          { tex: '\\text{SE} = \\frac{8}{\\sqrt{16}} = 2', text: 'The standard error of x̄ is s/√n, using the sample SD s = 8 in place of σ. The root of 16 is 4, so the SE is 2 oz.' },
          { tex: '\\text{ME} = 2.131 \\times 2 \\approx 4.26', text: 'Multiply the critical value by the SE. The margin of error is 4.26 oz.' },
          { tex: '50 \\pm 4.26', text: 'Subtract and add the margin of error: 50 − 4.26 = 45.74 and 50 + 4.26 = 54.26.' },
        ],
        answer: '(45.74,\\ 54.26)\\text{ oz}',
      },
      art: bell(50, 2, {
        alt: 'A bell curve centered at 50 ounces with the middle band from 45.74 to 54.26 shaded',
        title: '95% t-interval for the mean, df = 15',
        shade: [[45.74, 54.26]],
        marks: [{ at: 45.74, label: '45.74' }, { at: 54.26, label: '54.26' }],
        labels: [{ text: 't* = 2.131', at: 50, y: 150 }],
        caption: 'The standard error is 8/√16 = 2 oz; t* = 2.131 stretches it to a margin of 4.26.',
      }),
    },
    {
      kind: 'example',
      head: 'Another way: read the interval backwards',
      body: 'An interval for a proportion is reported as (0.42, 0.50). What were p̂ and the margin of error? Work from the two endpoints.',
      steps: {
        steps: [
          { tex: '\\text{width} = 0.50 - 0.42 = 0.08', text: 'The interval runs from p̂ − ME to p̂ + ME, so its width is 2 times the margin of error. Start by subtracting the endpoints.' },
          { tex: '\\text{ME} = \\tfrac{0.08}{2} = 0.04', text: 'Divide the width by 2 to get the margin of error, since the margin is added once on each side of the estimate.' },
          { tex: '\\hat{p} = \\tfrac{0.42 + 0.50}{2} = 0.46', text: 'The estimate sits exactly at the midpoint, so average the two endpoints. This works because the interval is symmetric around p̂.' },
          { tex: '0.46 \\pm 0.04 = (0.42,\\ 0.50)', text: 'Check by rebuilding the interval from your answers. 0.46 − 0.04 = 0.42 and 0.46 + 0.04 = 0.50, which matches.' },
        ],
        answer: '\\hat{p} = 0.46,\\ \\text{ME} = 0.04',
      },
    },
    {
      kind: 'example',
      head: 'Sleep: 25 students',
      body: 'A random sample of 25 students sleeps a mean of 7.2 hours with SD 1.5 hours. Build a 95% confidence interval for the mean nightly sleep of all students.',
      steps: {
        steps: [
          { text: 'Check the conditions: random sample, 25 is under 10% of all students. Because n is below 30, we would also look at a graph of the data for no strong skew or outliers; assume that is fine here.' },
          { tex: 'df = 25 - 1 = 24 \\Rightarrow t^{*} = 2.064', text: 'Use a t critical value because σ is unknown. With df = n − 1 = 24, the 95% value is 2.064.' },
          { tex: '\\text{SE} = \\tfrac{1.5}{\\sqrt{25}} = 0.30', text: 'The standard error is the sample SD over the root of n. The root of 25 is 5, so 1.5/5 = 0.30 hours.' },
          { tex: '\\text{ME} = 2.064(0.30) \\approx 0.62', text: 'Multiply the critical value by the SE: 2.064 × 0.30 = 0.6192, about 0.62 hours.' },
          { tex: '7.2 \\pm 0.62', text: 'Subtract and add the margin of error: 7.2 − 0.62 = 6.58 and 7.2 + 0.62 = 7.82.' },
        ],
        answer: '(6.58,\\ 7.82)\\text{ hours}',
      },
    },
    {
      kind: 'example',
      head: 'Picture it first: how many to poll?',
      art: (() => {
        const X = (n: number) => 52 + (n / 2500) * 326, Y = (m: number) => 204 - (m / 0.12) * 164;
        const d = Array.from({ length: 121 }, (_, i) => { const n = 75 + (i / 120) * 2425; return `${i ? 'L' : 'M'} ${rd(X(n))} ${rd(Y(0.98 / Math.sqrt(n)))}`; }).join(' ');
        return art('A curve of margin of error against sample size, falling quickly and then slowly. It passes through a margin of 0.03 at about 1068 people', arrow(52, 204, 388, 204, INK, 2) + arrow(52, 204, 52, 26, INK, 2) + [500, 1500, 2000].map((n) => text(X(n), 224, String(n), { size: 13 })).join('') + [0.05, 0.1].map((m) => text(46, Y(m) + 5, String(m), { size: 13, anchor: 'end' })).join('') + path(d, AMB, 3.2) +
          line(52, Y(0.03), X(1068), Y(0.03), SKY, 2.4, '6 4') + line(X(1068), Y(0.03), X(1068), 204, EMR, 2.4, '6 4') + dot(X(1068), Y(0.03), 6, ROSE) + text(46, Y(0.03) + 5, '0.03', { size: 14, fill: SKY, anchor: 'end' }) + text(X(1068), 224, '1068', { size: 15, fill: EMR }) + text(62, 34, 'margin of error', { size: 14, anchor: 'start' }) + text(384, 246, 'people polled', { size: 14, anchor: 'end' }) + text(X(620), 104, 'more people, smaller margin', { size: 14, fill: AMB, anchor: 'start' }), 'Find 0.03 on the side, go across, then down.');
      })(),
      body: 'A pollster wants a 95% interval with a margin of error of at most 0.03, and has no idea what p is. How many people must be polled?',
      steps: {
        steps: [
          { tex: '1.96\\sqrt{\\tfrac{\\hat{p}(1-\\hat{p})}{n}} \\le 0.03', text: 'Start from the margin of error formula and ask that it be at most 0.03. We then solve this inequality for n.' },
          { tex: '\\hat{p}(1-\\hat{p}) = 0.5(0.5) = 0.25', text: 'With no guess for p, use p̂ = 0.5. That makes p̂(1 − p̂) as large as possible, 0.25, so the sample size will be big enough whatever p turns out to be.' },
          { tex: 'n \\ge \\left(\\tfrac{1.96}{0.03}\\right)^{2}(0.25) \\approx 1067.1', text: 'Square both sides and solve for n. Here 1.96 ÷ 0.03 is about 65.33, its square is about 4268.4, and a quarter of that is about 1067.1.' },
          { tex: 'n = 1068', text: 'Round UP, never down. A sample of 1067 would give a margin of error just above 0.03, so only 1068 people guarantee it is at most 0.03.' },
        ],
        answer: 'n = 1068',
      },
      formula: {
        tex: 'n = \\left(\\frac{z^{*}}{\\text{ME}}\\right)^{2} \\hat{p}(1-\\hat{p})',
        note: 'With no guess, p̂ = 0.5 makes p̂(1 − p̂) as big as it can be: 0.25.',
        parts: [
          { sym: 'z^{*}/\\text{ME}', means: 'the margin you want, in critical values', tone: 'accent' },
          { sym: '0.25', means: 'the safest value of p̂(1 − p̂)', tone: 'ok' },
        ],
      },
      table: {
        head: ['Margin of error', 'n needed (95%, p̂ = 0.5)'],
        rows: [['0.05', '385'], ['0.03', '1068'], ['0.02', '2401']],
        mark: 1,
        note: 'Cutting the margin from 0.05 to 0.03 nearly triples the sample.',
      },
    },
    {
      kind: 'protip',
      head: 'Wider or narrower?',
      body: 'Two dials move the width. Raise the confidence level and z* grows, so the interval widens. Take a larger sample and the standard error shrinks, so it narrows. Same bikes data at three levels: the 99% interval is the widest.',
      art: intervalStack(
        [
          { label: '90%', lo: 0.519, hi: 0.681, color: EMR },
          { label: '95%', lo: 0.504, hi: 0.696, color: SKY },
          { label: '99%', lo: 0.474, hi: 0.726, color: VIO },
        ],
        [0.4, 0.8],
        {
          alt: 'Three confidence intervals for the same sample proportion 0.6 stacked over one scale: 90% is the narrowest and 99% the widest',
          title: 'Same sample, three confidence levels',
          center: { at: 0.6, label: 'p̂ = 0.6' },
          caption: 'z* = 1.645, 1.960 and 2.576 times the same SE of 0.049.',
        },
      ),
    },
    {
      kind: 'trap',
      head: 'Not "a 95% chance p is in here"',
      body: 'The true value does not move. Once you have an interval, the truth is either inside it or not. The 95% tells you how often the METHOD works. It is not a chance about this one interval.',
      compare: {
        cols: [
          { title: 'Wrong', lines: ['"There is a 95% chance p is in this interval."', '"95% of adults are in this range."'], tone: 'bad' },
          { title: 'Right', lines: ['"We are 95% confident this interval captures the true proportion of all adults who own a bike."'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: the bikes at 99%',
      body: 'Redo the bike interval (p̂ = 0.60, n = 100) at 99% confidence. What changes, and what stays the same?',
      steps: {
        steps: [
          { tex: '\\hat{p} = 0.60,\\quad \\text{SE} = 0.049', text: 'The estimate and the standard error come from the same data, so they do not change. Only the critical value depends on the confidence level.' },
          { tex: 'z^{*} = 2.576', text: 'A 99% level leaves only 0.5% in each tail, so we must go farther out on the normal curve: z* = 2.576, bigger than 1.96.' },
          { tex: '\\text{ME} = 2.576 \\times 0.049 \\approx 0.126', text: 'Multiply the larger critical value by the same SE. The margin of error grows from 0.096 to 0.126.' },
          { tex: '0.60 \\pm 0.126', text: 'Subtract and add the new margin: 0.60 − 0.126 = 0.474 and 0.60 + 0.126 = 0.726. It is about 0.03 wider on each side than at 95%.' },
        ],
        answer: '(0.474,\\ 0.726)',
      },
    },
    {
      kind: 'summary',
      head: 'Confidence intervals, wrapped up',
      body: 'Go out from your estimate by a critical value times the standard error. Say what the interval is about: the whole population. The confidence level says how often the method works.',
      table: {
        head: ['', 'proportion', 'mean'],
        rows: [
          ['estimate', 'p̂', 'x̄'],
          ['SE', '√(p̂(1 − p̂)/n)', 's/√n'],
          ['critical value', 'z*', 't*, df = n − 1'],
          ['check', '10 yes, 10 no', 'normal or n ≥ 30'],
        ],
        note: 'Both need a random sample under 10% of the population.',
      },
    },
  ],

  // ---------------- STAT-12 — Significance tests: hypotheses, p-values and errors ----------------
  'STAT-12': [
    {
      kind: 'objective',
      head: 'Is the coin fair?',
      body: 'A coin lands heads 60 times in 100 flips. Is it unfair, or was that just luck? Today you will ask one question: if the coin were fair, how often would a result at least this far from half happen?',
      art: bell(0.5, 0.05, {
        alt: 'A normal curve centered at 0.50 with standard deviation 0.05, both tails beyond 0.40 and 0.60 shaded',
        title: 'If the coin is fair, how extreme is 0.60?',
        fmt: fmt2,
        shade: [[0.6, 0.7], [0.3, 0.4]],
        marks: [{ at: 0.6, label: '60 heads' }, { at: 0.4, label: '40 heads' }],
        labels: [{ text: '2.28%', at: 0.635, y: 192 }, { text: '2.28%', at: 0.365, y: 192 }],
        caption: 'A fair coin lands this far from half only about 4.6% of the time.',
      }),
    },
    {
      kind: 'concept',
      head: 'Hypotheses are about parameters',
      body: 'Write two claims before you look at the data. The null hypothesis, H₀, says nothing special is going on: the coin is fair. The alternative, Hₐ, is what you suspect: it is not fair.',
      why: 'A test works like a trial. We start by assuming H₀, just as a court assumes innocence, and then see whether the evidence makes that hard to believe. H₀ must be one exact value, so we can work out what it predicts. Both claims are about the true p, not about p̂, which we already know.',
      formula: {
        tex: 'H_0:\\ p = 0.5 \\qquad H_a:\\ p \\ne 0.5',
        note: 'Null: the coin is fair. Alternative: it is not, in either direction.',
        parts: [
          { sym: 'H_0', means: 'the claim being tested; always an equals sign', tone: 'accent' },
          { sym: 'H_a', means: 'what the data might show instead', tone: 'ok' },
          { sym: 'p', means: 'the parameter, never the statistic p̂', tone: 'warn' },
        ],
      },
      compare: {
        cols: [
          { title: 'One-sided', tex: 'H_a:\\ p < 0.8', lines: ['a direction is suspected', 'one tail'], tone: 'accent' },
          { title: 'Two-sided', tex: 'H_a:\\ p \\ne 0.5', lines: ['any difference counts', 'two tails'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'The test statistic',
      art: (() => {
        const X = (v: number) => 200 + (v - 0.5) * 1400;
        const hop = (a: number) => path(`M ${rd(X(a))} 126 Q ${rd(X(a + 0.025))} 72 ${rd(X(a + 0.05))} 126`, ROSE, 3) + arrow(X(a + 0.05) - 5, 117, X(a + 0.05), 126, ROSE, 3) + text(X(a + 0.025), 86, '1 SE', { size: 15, fill: ROSE });
        return art('A number line from 0.40 to 0.60 with two hops of one standard error each, 0.05, going from 0.50 to 0.60', line(30, 136, 376, 136, INK, 2.4) + [0.4, 0.45, 0.5, 0.55, 0.6].map((v) => line(X(v), 130, X(v), 142, INK, 2) + text(X(v), 162, fmt2(v), { size: 15 })).join('') + dot(X(0.5), 136, 8, SKY) + dot(X(0.6), 136, 8, AMB) + hop(0.5) + hop(0.55) + text(X(0.5), 186, 'fair coin', { size: 15, fill: SKY }) + text(X(0.6) + 10, 186, 'our sample', { size: 15, fill: AMB }) + text(W / 2, 226, 'z = 0.10 ÷ 0.05 = 2', { size: 19, fill: VIO }), 'Our result is two standard errors from fair.');
      })(),
      body: 'A gap of 0.10 means little on its own. Measure it in standard errors. For 100 fair flips one standard error, or SE, is 0.05. So 0.60 is two steps away from 0.50, and the TEST STATISTIC is z = 2.',
      why: 'The standard error is how far results usually wander by luck. Dividing by it tells us whether our gap is ordinary or unusual. We use p₀, the value in H₀, because we are working in a world where H₀ is true. For a mean we use s and get a t with df = n − 1.',
      formula: {
        tex: '\\begin{gathered} z = \\dfrac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}} \\\\[4pt] t = \\dfrac{\\bar{x} - \\mu_0}{s/\\sqrt{n}} \\end{gathered}',
        note: 'Observed minus hypothesized, over the standard error.',
        parts: [
          { sym: '\\hat{p} - p_0', means: 'how far the sample is from the null claim', tone: 'accent' },
          { sym: '\\sqrt{p_0(1-p_0)/n}', means: 'the SE if H₀ is true: use p₀, not p̂', tone: 'warn' },
          { sym: 's/\\sqrt{n}', means: 'the SE of x̄; t has df = n − 1', tone: 'ok' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'The p-value',
      body: 'Suppose H₀ is true. The p-value is the chance of a result at least as extreme as ours. Here that is both tails, beyond 2 and beyond −2. A small p-value means our result would be a surprise.',
      why: 'The curve shows what luck alone would do if H₀ were true. The shaded tails are the results at least as far out as ours. If that area is tiny, then either something rare happened or H₀ is wrong. When Hₐ says "not equal", both directions count, so we double one tail.',
      art: bell(0, 1, {
        alt: 'A standard normal curve with both tails beyond 2 and minus 2 shaded, each tail labeled 0.0228',
        title: 'Two-sided p-value: 2 × 0.0228 = 0.0456',
        fmt: (v) => plain(v).replace('-', '−'),
        shade: [[2, 4], [-4, -2]],
        marks: [{ at: 2, label: '2.0' }, { at: -2, label: '−2.0' }],
        labels: [{ text: '0.0228', at: 2.8, y: 192 }, { text: '0.0228', at: -2.8, y: 192 }],
        caption: 'A statistic of 2.0 standard errors leaves 0.0228 in each tail.',
      }),
    },
    {
      kind: 'concept',
      head: 'Decide at α, conclude in context',
      body: 'Before testing, choose a cutoff called α (alpha), usually 0.05. If the p-value is at or below α, reject H₀. If it is above, fail to reject H₀. Then say what that means in the words of the problem.',
      why: 'Choosing α first stops you from moving the bar after you see the result. A large p-value does not prove H₀. It only means the evidence was too weak, maybe because the sample was small. That is why we say "fail to reject" and never "accept".',
      compare: {
        cols: [
          { title: 'p-value ≤ α', lines: ['reject H₀', '"convincing evidence that…"'], tone: 'ok' },
          { title: 'p-value > α', lines: ['fail to reject H₀', '"not enough evidence that…"'], tone: 'warn' },
        ],
        note: 'Both conclusions end with the parameter, in the words of the problem.',
      },
    },
    {
      kind: 'concept',
      head: 'Two kinds of error',
      art: (() => {
        const h0 = { mu: 0, sd: 1, color: SKY }, ha = { mu: 3, sd: 1, color: AMB };
        const c = curves(-3.2, 6.2, [h0, ha], { tall: 118 });
        return art('Two overlapping bell curves, one for when H₀ is true and one for when it is false, with a cutoff between them. The part of the first curve past the cutoff is the false alarms. The part of the second curve before the cutoff is the misses', c.area(ha, -0.5, 1.645, AMB) + c.area(h0, 1.645, 3.4, ROSE) + c.body + line(c.X(1.645), 206, c.X(1.645), 46, INK, 2.4, '6 4') + text(c.X(1.645), 36, 'cutoff', { size: 14 }) + text(c.X(-0.5), 72, 'H₀ true', { size: 16, fill: SKY, anchor: 'end' }) + text(c.X(3.6), 72, 'H₀ false', { size: 16, fill: AMB, anchor: 'start' }) +
          text(c.X(1.4), 226, 'miss (β)', { size: 15, fill: AMB, anchor: 'end' }) + text(c.X(1.9), 226, 'false alarm (α)', { size: 15, fill: ROSE, anchor: 'start' }) + text(c.X(1.4), 247, 'do not reject', { size: 13, anchor: 'end' }) + text(c.X(1.9), 247, 'reject H₀', { size: 13, anchor: 'start' }), 'Both errors live where the curves overlap.');
      })(),
      body: 'A test can be wrong in two ways. A Type I error is a false alarm: rejecting H₀ when it is true. A Type II error is a miss: not rejecting H₀ when it is false. POWER is the chance of catching a real effect.',
      why: 'We decide where the cutoff goes. Move it right and false alarms get rarer, but we miss more real effects. Move it left and the opposite happens. The way to improve both is a bigger sample, because then the two curves overlap less. A bigger true effect also raises the power.',
      table: {
        head: ['', 'Reject H₀', 'Fail to reject H₀'],
        rows: [['H₀ is true', 'Type I error (prob. α)', 'correct'], ['H₀ is false', 'correct (power = 1 − β)', 'Type II error (prob. β)']],
        note: 'Lowering α makes Type I rarer but Type II more common.',
      },
      formula: {
        tex: '\\text{power} = 1 - \\beta',
        note: 'Power is the probability the test rejects when it should.',
        parts: [
          { sym: '\\alpha', means: 'false alarm rate, set by you', tone: 'bad' },
          { sym: '\\beta', means: 'missed effect rate', tone: 'warn' },
          { sym: '1 - \\beta', means: 'power: grows with n', tone: 'ok' },
        ],
      },
    },
    {
      kind: 'example',
      head: 'Start simple: 60 heads in 100',
      body: 'A coin lands heads 60 times in 100 flips. Test at α = 0.05 whether the coin is fair. Follow the four steps: state, plan, do, conclude.',
      steps: {
        steps: [
          { tex: 'H_0:\\ p = 0.5,\\quad H_a:\\ p \\ne 0.5', text: 'State the hypotheses about the true proportion p of heads. The alternative is two-sided because we want to detect a bent coin in either direction.' },
          { tex: 'np_0 = 50 \\ge 10,\\quad n(1-p_0) = 50 \\ge 10', text: 'Plan: this is a one-sample z-test for a proportion. The flips are random and independent, and under H₀ we expect 50 heads and 50 tails, both at least 10.' },
          { tex: 'z = \\frac{0.60 - 0.50}{\\sqrt{0.5(0.5)/100}} = \\frac{0.10}{0.05} = 2.0', text: 'Do: the SE uses p₀ = 0.5 because we assume H₀ is true. A gap of 0.10 is two standard errors above fair.' },
          { tex: 'p\\text{-value} = 2(0.0228) = 0.0456', text: 'The area above z = 2.0 is 0.0228. Since Hₐ is two-sided, the equally extreme low tail counts too, so double it.' },
          { tex: '0.0456 < 0.05', text: 'Conclude: the p-value is below α, so reject H₀. There is convincing evidence that the coin is not fair, that is, that the true proportion of heads is not 0.5.' },
        ],
        answer: '0.0456 < 0.05:\\ \\text{reject } H_0',
      },
    },
    {
      kind: 'example',
      head: 'Satisfaction below 80%?',
      body: 'A company claims 80% of customers are satisfied; in a random sample of 200, only 150 are. Is there evidence that satisfaction is below 80%?',
      steps: {
        steps: [
          { tex: 'H_0:\\ p = 0.8,\\quad H_a:\\ p < 0.8', text: 'State the hypotheses. The question asks whether satisfaction is below the claim, so Hₐ has one direction and the test is one-sided.' },
          { tex: '160 \\ge 10,\\quad 40 \\ge 10', text: 'Plan: a one-sample z-test for a proportion. The sample is random, 200 is under 10% of customers, and under H₀ we expect 160 satisfied and 40 not, both at least 10.' },
          { tex: '\\text{SE} = \\sqrt{\\tfrac{0.8(0.2)}{200}} \\approx 0.0283', text: 'Compute the SE using p₀ = 0.8, since the test assumes H₀ is true. Multiply 0.8 by 0.2, divide by 200, and take the root.' },
          { tex: 'z = \\frac{0.75 - 0.80}{0.0283} \\approx -1.77', text: 'The sample proportion is 150/200 = 0.75. The negative z shows it lies 1.77 standard errors below the claim.' },
          { tex: 'P(Z < -1.77) = 0.0384 < 0.05', text: 'Only the lower tail counts because Hₐ says less than. The area is 0.0384, below α = 0.05, so reject H₀. There is evidence that satisfaction is below 80%.' },
        ],
        answer: '0.0384 < 0.05:\\ \\text{reject } H_0',
      },
      art: bell(0.8, 0.0283, {
        alt: 'A normal curve centered at 0.80 with the left tail below 0.75 shaded',
        title: 'Under H₀, how often is p̂ this low?',
        fmt: fmt2,
        shade: [[0.6, 0.75]],
        marks: [{ at: 0.75, label: 'p̂ = 0.75' }],
        labels: [{ text: 'p-value', at: 0.722, y: 172 }, { text: '0.038', at: 0.722, y: 190 }],
        caption: 'One tail only, because Hₐ points one way: p < 0.8.',
      }),
    },
    {
      kind: 'example',
      head: 'Rice bags: a t-test',
      body: 'Bags are labeled 500 g. A random sample of 16 has mean 495 g and SD 8 g; weights are roughly normal. Is there evidence the bags are underfilled?',
      steps: {
        steps: [
          { tex: 'H_0:\\ \\mu = 500,\\quad H_a:\\ \\mu < 500', text: 'State the hypotheses about the mean. Underfilled means below the label, so the alternative is one-sided and uses the less-than sign.' },
          { text: 'Plan: a one-sample t-test for a mean, because σ is unknown. The sample is random, 16 is under 10% of bags, and weights are roughly normal, which matters because n is small.' },
          { tex: 't = \\frac{495 - 500}{8/\\sqrt{16}} = \\frac{-5}{2} = -2.5', text: 'The SE is s/√n = 8/4 = 2. The sample mean is 5 g below the label, which is 2.5 standard errors low, so t is negative.' },
          { tex: 'df = 15:\\ P(t_{15} < -2.5) \\approx 0.012', text: 'With df = n − 1 = 15, the left-tail area beyond −2.5 on the t curve is about 0.012. Only one tail counts since Hₐ is one-sided.' },
          { tex: '0.012 < 0.05', text: 'The p-value is below α, so reject H₀. There is convincing evidence that the true mean fill is less than 500 g.' },
        ],
        answer: '0.012 < 0.05:\\ \\text{reject } H_0',
      },
    },
    {
      kind: 'example',
      head: 'Cereal protein: two-sided t',
      body: 'A box claims 10 g of protein per serving. A random sample of 25 servings has mean 10.4 g and SD 1.5 g. Is there evidence the true mean differs from 10 g?',
      steps: {
        steps: [
          { tex: 'H_0:\\ \\mu = 10,\\quad H_a:\\ \\mu \\ne 10', text: 'State the hypotheses. The question asks whether the mean differs, in either direction, so the alternative is two-sided.' },
          { tex: 't = \\frac{10.4 - 10}{1.5/\\sqrt{25}} = \\frac{0.4}{0.3} \\approx 1.33', text: 'The SE is s/√n = 1.5/5 = 0.3. The sample mean is only about 1.33 standard errors from the claim, not far for a sample mean.' },
          { tex: 'df = 24:\\ p\\text{-value} \\approx 2(0.0975) = 0.195', text: 'With df = 24 the upper tail beyond 1.33 is about 0.0975. The test is two-sided, so double it to include the matching low tail.' },
          { tex: '0.195 > 0.05', text: 'The p-value is larger than α, so fail to reject H₀. There is not enough evidence the mean differs from 10 g. The claim survives, but we have not proven it.' },
        ],
        answer: '\\text{fail to reject } H_0',
      },
    },
    {
      kind: 'example',
      head: 'Another way: let a confidence interval decide',
      body: 'For the coin, can a 95% confidence interval reach the same verdict as the two-sided test? Build it and see whether 0.5 is inside.',
      steps: {
        steps: [
          { tex: '\\text{SE} = \\sqrt{\\tfrac{0.6(0.4)}{100}} \\approx 0.049', text: 'An interval uses p̂ = 0.6 in the SE, because it estimates the true p and so does not assume anything about H₀. This is a different SE from the test.' },
          { tex: '0.6 \\pm 1.96(0.049) = (0.504,\\ 0.696)', text: 'Multiply 1.96 by 0.049 to get a margin of 0.096, then go that far each side of 0.6.' },
          { tex: '0.5 \\notin (0.504,\\ 0.696)', text: 'The null value 0.5 is outside the interval. A 95% interval holds only the values that are plausible at the 5% level, so 0.5 is not plausible.' },
          { tex: '\\text{reject } p = 0.5', text: 'This agrees with the two-sided test at α = 0.05, which also rejected. The two SEs differ slightly, so a result very close to the cutoff could split, but here they match.' },
        ],
        answer: '\\text{reject } p = 0.5',
      },
      compare: {
        cols: [
          { title: 'Test', tex: 'z = 2.0,\\ p = 0.0456', lines: ['SE uses p₀ = 0.5', 'reject at α = 0.05'], tone: 'accent' },
          { title: 'Interval', tex: '(0.504,\\ 0.696)', lines: ['SE uses p̂ = 0.6', '0.5 is outside: reject'], tone: 'ok' },
        ],
        note: 'A 95% interval and a two-sided test at α = 0.05 almost always reach the same verdict.',
      },
    },
    {
      kind: 'example',
      head: 'Picture it first: the smoke detector',
      body: 'A smoke detector tests H₀: “no fire” against Hₐ: “fire”. What do Type I and Type II errors mean here, and which is worse?',
      steps: {
        steps: [
          { tex: '\\text{Type I: reject true } H_0', text: 'A Type I error rejects a true H₀: the alarm sounds although there is no fire. The cost is annoyance and a wasted evacuation, and its probability is α.' },
          { tex: '\\text{Type II: miss a false } H_0', text: 'A Type II error fails to reject a false H₀: a real fire and a silent detector. The cost is danger to life, and its probability is β.' },
          { text: 'Compare the costs. Missing a real fire is far worse than a false alarm, so here Type II is the error we most want to avoid.' },
          { tex: '\\text{raise } \\alpha \\Rightarrow \\text{lower } \\beta,\\ \\text{power} = 1 - \\beta \\text{ rises}', text: 'Use a larger α. A more sensitive detector sounds more easily, so it misses fewer real fires, which means a smaller β and more power, at the price of more false alarms.' },
        ],
        answer: '\\text{Type II is worse: accept a larger } \\alpha \\text{ to gain power}',
      },
      table: {
        head: ['', 'Alarm sounds (reject H₀)', 'Silent (fail to reject)'],
        rows: [['No fire', 'Type I: false alarm', 'correct'], ['Fire', 'correct', 'Type II: missed fire']],
        mark: 1,
        note: 'Decide which error hurts more, then set α to protect against it.',
      },
    },
    {
      kind: 'protip',
      head: 'Four steps, every time',
      body: 'State the hypotheses and the parameter. Plan: name the test and check its conditions. Do: statistic, df if any, p-value. Conclude: compare to α and answer the question in context. A test that shows all four steps can still earn most of the credit when the arithmetic slips.',
      art: flow(
        [{ label: 'State', color: SKY }, { label: 'Plan', color: AMB }, { label: 'Do', color: EMR }, { label: 'Conclude', color: VIO }],
        { horizontal: true, title: 'The four-step significance test', alt: 'Four boxes in a row reading State, Plan, Do and Conclude', caption: 'Hypotheses, conditions, calculation, conclusion in context.' },
      ),
    },
    {
      kind: 'trap',
      head: 'The p-value is not P(H₀ is true)',
      body: 'For the coin, the p-value was 0.0456. That does NOT mean a 4.56% chance the coin is fair. It means that a fair coin would give a result this extreme 4.56% of the time.',
      compare: {
        cols: [
          { title: 'Wrong', lines: ['"There is a 4.6% chance H₀ is true."', '"p > 0.05, so H₀ is true."'], tone: 'bad' },
          { title: 'Right', lines: ['"If H₀ were true, data this extreme would occur 4.6% of the time."', '"Not enough evidence against H₀."'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: the same p̂, four times the data',
      body: 'A coin shows p̂ = 0.55. Test H₀: p = 0.5 against p ≠ 0.5 with n = 100, then with n = 400. Does the sample size change the verdict?',
      steps: {
        steps: [
          { tex: 'n = 100:\\ \\text{SE} = \\sqrt{\\tfrac{0.25}{100}} = 0.05,\\ z = \\frac{0.05}{0.05} = 1.0', text: 'With 100 flips the gap of 0.05 is exactly one standard error, since the SE under H₀ is 0.05. That is a very common amount of chance wobble.' },
          { tex: 'p\\text{-value} = 2(0.1587) = 0.317', text: 'The upper tail beyond z = 1.0 is 0.1587. Double it for the two-sided test. A p-value of 0.317 is above 0.05, so fail to reject.' },
          { tex: 'n = 400:\\ \\text{SE} = \\sqrt{\\tfrac{0.25}{400}} = 0.025', text: 'Four times the data halves the SE, because the SE shrinks with √n. The gap of 0.05 stays the same size.' },
          { tex: 'z = \\frac{0.05}{0.025} = 2.0,\\ p\\text{-value} = 0.0456', text: 'Now the same gap is two standard errors, so the p-value drops to 0.0456, below 0.05, and we reject. Bigger samples can detect smaller gaps.' },
        ],
        answer: '\\text{fail to reject at } n = 100;\\ \\text{reject at } n = 400',
      },
    },
    {
      kind: 'summary',
      head: 'Significance tests, wrapped up',
      body: 'Assume nothing special is going on. Measure how far your data are from that, in standard errors. Find how often luck alone would do as much. If that is rare enough, reject H₀.',
      table: {
        head: ['step', 'what to write'],
        rows: [
          ['state', 'H₀ and Hₐ, about the parameter'],
          ['plan', 'name the test, check conditions'],
          ['do', 'z or t, then the p-value'],
          ['conclude', 'compare with α, in context'],
        ],
      },
    },
  ],

  // ---------------- STAT-13 — Two-sample tests and chi-square tests ----------------
  'STAT-13': [
    {
      kind: 'objective',
      head: 'Compare two groups',
      body: 'In a drug trial, 60 of 100 patients improved. On a placebo, 45 of 100 did. Is that gap real, or just luck? Today you will compare two groups, before-and-after data, and whole tables of counts.',
      art: pmf(['drug (60 of 100)', 'placebo (45 of 100)'], [0.6, 0.45], {
        alt: 'Two bars: 0.60 of the drug group improved and 0.45 of the placebo group improved',
        title: 'Improvement rate in each group',
        fmt: fmt2,
        xLabel: 'proportion who improved',
        caption: 'A gap of 0.15. The test asks how many standard errors that is.',
      }),
    },
    {
      kind: 'concept',
      head: 'Two proportions: pool first',
      art: art(
        'Two bars of 100 patients, 60 improved on the drug and 45 on the placebo, joined into one bar of 200 with 105 improved',
        text(16, 40, 'drug', { size: 15, anchor: 'start' }) + rect(16, 48, 172, 40, INK, 'none', 2, 5) + rect(16, 48, 103.2, 40, SKY, `${SKY}44`, 2.8, 5) + text(67, 74, '60', { size: 18, fill: SKY }) +
          text(212, 40, 'placebo', { size: 15, anchor: 'start' }) + rect(212, 48, 172, 40, INK, 'none', 2, 5) + rect(212, 48, 77.4, 40, AMB, `${AMB}44`, 2.8, 5) + text(250, 74, '45', { size: 18, fill: AMB }) +
          arrow(102, 96, 140, 132, INK, 2.4) + arrow(298, 96, 260, 132, INK, 2.4) + text(200, 126, 'together', { size: 14 }) +
          rect(28, 144, 344, 46, INK, 'none', 2, 5) + rect(28, 144, 103.2, 46, SKY, `${SKY}44`, 2.8, 5) + rect(131.2, 144, 77.4, 46, AMB, `${AMB}44`, 2.8, 5) + text(80, 173, '60', { size: 18, fill: SKY }) + text(170, 173, '45', { size: 18, fill: AMB }) + text(W / 2, 224, '105 of 200 = 0.525', { size: 20, fill: EMR }),
        'If the rates are really equal, this is the best guess of it.',
      ),
      body: 'H₀ says the two groups have the same rate. So put them together to estimate it. This is called POOLING: 60 + 45 = 105 improved out of 200, or 0.525. Use that rate in the standard error.',
      why: 'A test always works in a world where H₀ is true. In that world there is only one rate, so all 200 patients help to estimate it. The formula has a piece for each group because each sample adds its own luck. A confidence interval is different: it does not assume H₀, so each group keeps its own rate.',
      formula: {
        tex: 'z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}_c(1-\\hat{p}_c)\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}',
        note: 'Under H₀ the groups share one proportion, so one pooled estimate goes in the SE.',
        parts: [
          { sym: '\\hat{p}_1 - \\hat{p}_2', means: 'the observed gap between the groups', tone: 'accent' },
          { sym: '\\hat{p}_c', means: 'the pooled rate: all successes over everyone', tone: 'ok' },
          { sym: '\\tfrac{1}{n_1} + \\tfrac{1}{n_2}', means: 'one piece of luck from each sample', tone: 'warn' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Two means',
      art: (() => {
        const c = curves(64, 86, [{ mu: 72, sd: 2, color: AMB }, { mu: 78, sd: 2, color: SKY }], { tall: 100 });
        return art('Two bell curves, one centered at 72 for Class B and one at 78 for Class A, each with a standard error of 2, and an arrow marking the gap of 6', c.body + line(c.X(72), 200, c.X(72), 74, AMB, 2, '5 4') + line(c.X(78), 200, c.X(78), 74, SKY, 2, '5 4') + arrow(c.X(72) + 3, 74, c.X(78) - 3, 74, ROSE, 2.8) + text(c.X(75), 62, 'gap 6', { size: 17, fill: ROSE }) + [66, 69, 72, 75, 78, 81, 84].map((v) => text(c.X(v), 220, String(v), { size: 14 })).join('') + text(c.X(69.6), 122, 'Class B', { size: 16, fill: AMB, anchor: 'end' }) + text(c.X(80.4), 122, 'Class A', { size: 16, fill: SKY, anchor: 'start' }), 'Each average could be off by about 2 points. Is a gap of 6 still a lot?');
      })(),
      body: 'Class A averages 78 and Class B averages 72. Each average has its own standard error, 2 points here. Combine them the usual way: square, add, take the root. Then divide the gap of 6 by the result.',
      why: 'Both averages could be off by luck, so both add to the uncertainty of the gap. The samples are independent, so their variances add: 4 + 4 = 8, and the square root is about 2.83. By hand, use the smaller of n₁ − 1 and n₂ − 1 for df. That is the careful choice.',
      formula: {
        tex: 't = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\dfrac{s_1^{2}}{n_1} + \\dfrac{s_2^{2}}{n_2}}}',
        note: 'Variances add under the root, one from each sample.',
        parts: [
          { sym: '\\bar{x}_1 - \\bar{x}_2', means: 'the gap between the sample means', tone: 'accent' },
          { sym: 's_i^{2}/n_i', means: 'each sample\'s share of the variance', tone: 'ok' },
          { sym: 'df', means: 'by hand, the smaller sample size minus 1', tone: 'warn' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Paired data is one sample',
      art: (() => {
        const X = (v: number) => 34 + (v - 60) * 7.9;
        const rows: [number, number][] = [[64, 71], [70, 74], [82, 84], [90, 89]];
        return art('Four students with a before dot and an after dot joined by an arrow. The changes are plus 7, plus 4, plus 2 and minus 1', text(X(64), 36, 'before', { size: 14, fill: AMB }) + text(X(72), 36, 'after', { size: 14, fill: SKY }) + text(364, 36, 'change', { size: 14, fill: EMR }) +
          rows.map(([a, z], i) => { const y = 66 + i * 42, up = z > a; return line(24, y, 318, y, INK, 1, undefined, 0.3) + arrow(X(a), y, X(z) + (up ? -9 : 9), y, INK, 2.4) + dot(X(a), y, 8, AMB) + dot(X(z), y, 8, SKY) + text(364, y + 6, up ? `+${z - a}` : `−${a - z}`, { size: 18, fill: EMR }); }).join('') + text(W / 2, 236, 'test this one list of changes', { size: 15, fill: EMR }), 'Each row is one student.');
      })(),
      body: 'Before and after scores from the SAME students come in pairs. Do not treat them as two groups. Subtract to get one change for each student, then test whether the average change is zero.',
      why: 'Some students score high both times and some score low both times. That would hide a small change if we compared the two lists as groups. Subtracting removes it, because each student is compared only with themselves. What is left is one list, so use a one-sample t with df = n − 1.',
      compare: {
        cols: [
          { title: 'Two independent samples', lines: ['different people in each group', 'two-sample t', 'SE from both variances'], tone: 'accent' },
          { title: 'Paired', lines: ['same people measured twice', 'one-sample t on differences', 'df = n − 1 pairs'], tone: 'ok' },
        ],
        note: 'Ask: does each value in one list have a natural partner in the other? If yes, it is paired.',
      },
    },
    {
      kind: 'concept',
      head: 'Chi-square adds up surprise',
      art: (() => {
        const o = [8, 12, 9, 14, 7, 10], X = (i: number) => 34 + i * 58, Y = (v: number) => 190 - v * 10;
        return art('Bars for the counts 8, 12, 9, 14, 7 and 10 of the six faces with a dashed line at the expected count of 10', o.map((v, i) => rect(X(i), Y(v), 40, v * 10, SKY, `${SKY}44`, 2.6, 3) + text(X(i) + 20, 176, String(v), { size: 18, fill: SKY }) + text(X(i) + 20, 210, `face ${i + 1}`, { size: 13 }) + (v === 10 ? '' : line(X(i) + 20, Y(10), X(i) + 20, Y(v), ROSE, 5))).join('') + line(20, 190, 386, 190, INK, 2) + line(20, Y(10), 386, Y(10), AMB, 2.8, '7 4') + text(24, Y(10) - 28, 'expected 10', { size: 15, fill: AMB, anchor: 'start' }) + text(384, 28, 'red: how far off', { size: 15, fill: ROSE, anchor: 'end' }), 'Is this just luck, or is the die unfair?');
      })(),
      body: 'Roll a die 60 times. A fair one should give about 10 of each face. Compare what you got, O, with what you expected, E. CHI-SQUARE, written χ², adds up how far off every face is.',
      why: 'Some faces are over 10 and some are under, so we square the gaps to stop them canceling. We divide by E because being off by 5 is a lot when you expect 10, and almost nothing when you expect 1000. Only a big total is evidence against H₀, so we look at the right tail.',
      formula: {
        tex: '\\chi^{2} = \\sum \\frac{(O - E)^{2}}{E}',
        note: 'One term per cell, all added. Bigger is more evidence against H₀.',
        parts: [
          { sym: 'O', means: 'the observed count in a cell', tone: 'accent' },
          { sym: 'E', means: 'the count H₀ expects there (every E ≥ 5)', tone: 'ok' },
          { sym: '(O-E)^{2}/E', means: 'that cell\'s contribution to the total', tone: 'warn' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Expected counts and degrees of freedom',
      body: 'Expected counts are what H₀ predicts. For one variable, multiply the total by the claimed proportion. For a two-way table, use row total × column total ÷ grand total. DEGREES OF FREEDOM, or df, tells you which curve to use.',
      why: 'Degrees of freedom count how many cells can change freely. If 60 rolls fill 6 faces, five counts can be anything, but the last is forced by the total. In a table, the last row and column are forced, so df is (rows − 1) times (columns − 1). One variable is called goodness-of-fit. Two variables test independence, or homogeneity when you compare several groups.',
      table: {
        head: ['data', 'df', 'cutoff'],
        rows: [
          ['6 faces of a die', '6 − 1 = 5', '11.070'],
          ['3 candy colors', '3 − 1 = 2', '5.991'],
          ['2 × 2 table', '1 × 1 = 1', '3.841'],
        ],
        note: 'The cutoff, or critical value, is for α = 0.05. A total above it rejects H₀.',
      },
    },
    {
      kind: 'example',
      head: 'Start simple: the drug trial',
      body: 'In a drug trial, 60 of 100 treated patients improved versus 45 of 100 on a placebo. Is there evidence that the drug raises the improvement rate?',
      steps: {
        steps: [
          { tex: 'H_0:\\ p_1 = p_2,\\quad H_a:\\ p_1 > p_2', text: 'State the hypotheses about the two true improvement rates. The alternative is one-sided because the question asks whether the drug raises the rate.' },
          { tex: 'n_1\\hat{p}_c = 52.5,\\ n_1(1-\\hat{p}_c) = 47.5\\ \\text{(same for group 2)}', text: 'Plan: a two-proportion z-test. The patients are randomly assigned, and with the pooled rate every group has at least 10 expected improvements and 10 expected non-improvements.' },
          { tex: '\\hat{p}_c = \\frac{60 + 45}{100 + 100} = 0.525', text: 'Pool all the improvements: 105 successes out of 200 patients. H₀ says both groups share one rate, so the pooled estimate is our best guess of it.' },
          { tex: '\\text{SE} = \\sqrt{0.525(0.475)\\left(\\tfrac{1}{100} + \\tfrac{1}{100}\\right)} \\approx 0.0706', text: 'Put the pooled rate in the standard error, because the SE describes a world where H₀ is true. The two (1/n) terms account for both groups.' },
          { tex: 'z = \\frac{0.60 - 0.45}{0.0706} \\approx 2.12,\\quad P(Z > 2.12) = 0.017', text: 'The 15-point gap is about 2.12 standard errors. Only the upper tail counts, since Hₐ says greater, and its area is 0.017, below 0.05, so reject H₀.' },
        ],
        answer: '0.017 < 0.05:\\ \\text{reject } H_0',
      },
    },
    {
      kind: 'example',
      head: 'Two classes, two means',
      body: 'Class A (n = 25) averaged 78 with SD 10; Class B (n = 36) averaged 72 with SD 12, independent random samples. Is there evidence that the class means differ?',
      steps: {
        steps: [
          { tex: 'H_0:\\ \\mu_1 = \\mu_2,\\quad H_a:\\ \\mu_1 \\ne \\mu_2', text: 'State the hypotheses. The classes are independent random samples, not matched pairs, so a two-sample t-test is the right plan. The alternative is two-sided because any difference counts.' },
          { tex: '\\text{SE} = \\sqrt{\\tfrac{10^{2}}{25} + \\tfrac{12^{2}}{36}} = \\sqrt{4 + 4} \\approx 2.83', text: 'Add the two variances of the sample means, s²/n for each class, then take the root. The variances add, but the SDs never do.' },
          { tex: 't = \\frac{78 - 72}{2.83} \\approx 2.12', text: 'The 6-point gap between the sample means divided by the SE tells us it is about 2.12 standard errors from zero.' },
          { tex: 'df = 24:\\ p\\text{-value} \\approx 0.044', text: 'By hand use the conservative df, the smaller of 24 and 35. The two tails of a t curve beyond 2.12 hold about 0.044 in total.' },
          { tex: '0.044 < 0.05', text: 'The p-value is below α, so reject H₀. There is convincing evidence that the two class means differ.' },
        ],
        answer: '0.044 < 0.05:\\ \\text{reject } H_0',
      },
    },
    {
      kind: 'example',
      head: 'Tutoring: before and after',
      body: 'Eight students take a test before and after tutoring. The after − before differences have mean 3.0 and SD 4.0 points. Is there evidence that tutoring improved scores?',
      steps: {
        steps: [
          { text: 'Decide the design. The same eight students were measured twice, so each before score has a natural partner. This is paired data, and we work with the list of differences. With only 8 pairs those differences should look roughly normal; assume they do.' },
          { tex: 'H_0:\\ \\mu_d = 0,\\quad H_a:\\ \\mu_d > 0', text: 'State hypotheses about the mean difference μd. Hₐ is one-sided because the question asks whether tutoring improved scores, which means after − before is positive.' },
          { tex: 't = \\frac{3.0}{4/\\sqrt{8}} = \\frac{3.0}{1.41} \\approx 2.12,\\quad df = 7', text: 'Run a one-sample t on the differences. The SE is s_d/√n = 4/2.83 = 1.41, so the mean gain is 2.12 standard errors above 0, with df = n − 1 = 7.' },
          { tex: 'P(t_{7} > 2.12) \\approx 0.036', text: 'Only the upper tail counts, since Hₐ says the gain is positive. The area beyond 2.12 on a t curve with 7 df is about 0.036.' },
          { tex: '0.036 < 0.05', text: 'The p-value is below α, so reject H₀. There is convincing evidence that mean scores rose after tutoring. With no control group, we cannot say the tutoring itself caused the rise.' },
        ],
        answer: '0.036 < 0.05:\\ \\text{reject } H_0',
      },
    },
    {
      kind: 'example',
      head: 'Is the die fair?',
      body: 'A die is rolled 60 times. The faces 1 to 6 come up 8, 12, 9, 14, 7 and 10 times. Is there evidence that the die is unfair?',
      steps: {
        steps: [
          { tex: 'H_0:\\ \\text{every face has chance } \\tfrac16', text: 'State the hypotheses. H₀ says the die is fair with every face at 1/6, and Hₐ says at least one face has a different probability. A goodness-of-fit test fits because we have one categorical variable.' },
          { tex: 'E = 60 \\cdot \\tfrac{1}{6} = 10', text: 'Compute expected counts from H₀ as n times the claimed proportion: 10 for every face. Each is at least 5, so the chi-square test is allowed.' },
          { tex: '(O - E)^{2} = 4,\\ 4,\\ 1,\\ 16,\\ 9,\\ 0', text: 'Subtract expected from observed for each face and square: for example 8 − 10 = −2, which squares to 4. Squaring stops the over and under gaps from canceling.' },
          { tex: '\\chi^{2} = \\tfrac{4 + 4 + 1 + 16 + 9 + 0}{10} = 3.4', text: 'Divide each squared gap by E = 10 and add them all up. Because every E is 10, one division of the total 34 by 10 gives 3.4.' },
          { tex: '3.4 < 11.070', text: 'With df = 6 − 1 = 5, the critical value is 11.070. Our total is far below it, and the right-tail p-value is about 0.64, above 0.05, so fail to reject H₀.' },
        ],
        answer: '\\text{fail to reject } H_0',
      },
      table: {
        head: ['face', 'O', 'E', '(O − E)²/E'],
        rows: [['1', '8', '10', '0.4'], ['2', '12', '10', '0.4'], ['3', '9', '10', '0.1'], ['4', '14', '10', '1.6'], ['5', '7', '10', '0.9'], ['6', '10', '10', '0.0'], ['total', '60', '60', '3.4']],
        mark: 6,
        note: 'χ² = 3.4 is far below the df = 5 critical value of 11.070.',
      },
      art: chiCurve(5, {
        alt: 'A right-skewed chi-square curve with 5 degrees of freedom, shaded to the right of 3.4, with the critical value 11.07 marked',
        title: 'χ² curve with df = 5',
        from: 3.4,
        marks: [{ at: 3.4, label: 'χ² = 3.4' }, { at: 11.07, label: 'cutoff 11.07' }],
        labels: [{ text: 'p ≈ 0.64', at: 6, y: 196 }],
        caption: 'Most of the curve lies beyond 3.4: a fair die gives a total this big about 64% of the time.',
      }),
    },
    {
      kind: 'example',
      head: 'Dogs or cats: a two-way table',
      body: 'Group A: 30 prefer dogs, 20 prefer cats. Group B: 20 dogs, 30 cats. Is preference associated with group? Use a chi-square test for independence.',
      steps: {
        steps: [
          { tex: 'H_0:\\ \\text{preference and group are independent}', text: 'State the hypotheses. H₀ says group and preference have no association, and Hₐ says they do. A two-way table of counts calls for a chi-square test of independence.' },
          { tex: 'E = \\frac{50 \\times 50}{100} = 25', text: 'Expected count is row total times column total over grand total. Every row and column total is 50, so every cell expects 25, which is at least 5.' },
          { tex: '\\frac{(30 - 25)^{2}}{25} = 1', text: 'Every cell is off by exactly 5 from its expected 25 (30 and 20 against 25), and each squared gap 25 divided by 25 contributes 1.' },
          { tex: '\\chi^{2} = 1 + 1 + 1 + 1 = 4.0', text: 'Add the four cell contributions to get the chi-square statistic 4.0.' },
          { tex: 'df = (2-1)(2-1) = 1:\\ 4.0 > 3.841,\\ p \\approx 0.046', text: 'With df = (rows − 1)(columns − 1) = 1, the critical value is 3.841. Our 4.0 is beyond it, and p is about 0.046 < 0.05, so reject H₀. Evidence of an association.' },
        ],
        answer: '\\text{reject } H_0:\\ \\text{evidence of an association}',
      },
      art: bars([{ name: 'dogs', vals: [30, 20], color: SKY }, { name: 'cats', vals: [20, 30], color: AMB }], {
        labels: ['Group A', 'Group B'],
        title: 'Preference by group',
        alt: 'Grouped bars: Group A has 30 dog people and 20 cat people, Group B has 20 dog people and 30 cat people',
        caption: 'Under H₀ every cell would be 25. Each cell is off by 5, contributing 25/25 = 1.',
      }),
      table: {
        head: ['', 'dogs O (E)', 'cats O (E)'],
        rows: [['Group A', '30 (25)', '20 (25)'], ['Group B', '20 (25)', '30 (25)']],
        note: 'Four cells, each (±5)²/25 = 1, so χ² = 4.0.',
      },
    },
    {
      kind: 'example',
      head: 'Another way: the same question as a z-test',
      body: 'Check the dog/cat result with a two-proportion z-test on “prefers dogs”: p̂A = 0.6 and p̂B = 0.4. Do the two tests agree?',
      steps: {
        steps: [
          { tex: '\\hat{p}_c = \\tfrac{30 + 20}{50 + 50} = 0.5', text: 'Pool the dog lovers from both groups: 50 out of 100 people. Under H₀ the two groups share this one rate.' },
          { tex: '\\text{SE} = \\sqrt{0.5(0.5)\\left(\\tfrac{1}{50} + \\tfrac{1}{50}\\right)} = \\sqrt{0.01} = 0.1', text: 'Use the pooled rate in the standard error. The two groups of 50 contribute 1/50 each, so the quantity under the root is 0.25 × 0.04 = 0.01.' },
          { tex: 'z = \\frac{0.6 - 0.4}{0.1} = 2.0', text: 'The 0.2 gap is 2 standard errors. The two-sided p-value is 2(0.0228) = 0.046, the same as the chi-square p-value.' },
          { tex: 'z^{2} = 4.0 = \\chi^{2}', text: 'Square the z: it equals the chi-square statistic 4.0. For a 2 × 2 table the two tests are algebraically the same test, so they always agree.' },
        ],
        answer: 'z = 2.0,\\ z^{2} = \\chi^{2}',
      },
    },
    {
      kind: 'example',
      head: 'Picture it first: pick the test',
      body: 'Before any arithmetic, picture the data. Which test fits each kind of data? Naming the picture is the Plan step, and it is where most tests go wrong.',
      steps: {
        steps: [
          { text: 'Ask first: are the data counts sorted into categories, or measurements or success rates? Counts across categories call for chi-square; success rates call for z procedures; measurements call for t procedures.' },
          { text: 'For rates or measurements, ask how many groups there are. Two separate groups of people mean a two-sample test: two-proportion z for yes/no data, two-sample t for numbers.' },
          { text: 'If one group of people is measured twice, or the data come in natural pairs, subtract to get differences and run a paired test: a one-sample t on the differences.' },
          { text: 'Check that test conditions before computing: random sample or assignment, the 10% condition, and large enough counts or sample size, with expected counts at least 5 for chi-square.' },
        ],
        answer: '\\text{Match the data picture to the test, then check conditions}',
      },
      table: {
        head: ['The data look like…', 'Test'],
        rows: [
          ['60 of 100 improved vs 45 of 100', 'two-proportion z'],
          ['class A scores vs class B scores', 'two-sample t'],
          ['each student before and after', 'paired t on differences'],
          ['60 rolls sorted into six faces', 'chi-square goodness-of-fit'],
          ['a 2 × 2 table of group by preference', 'chi-square for independence'],
        ],
      },
    },
    {
      kind: 'protip',
      head: 'Expected counts come from H₀, not from the data',
      body: 'In a two-way table the expected count for a cell is its row total times its column total, divided by the grand total. Write every expected count down and check each one is at least 5 before computing χ². That check is part of the Plan step.',
      formula: {
        tex: 'E = \\frac{(\\text{row total})(\\text{column total})}{\\text{grand total}}',
        note: 'What the cell would hold if the two variables had nothing to do with each other.',
        parts: [
          { sym: '\\text{row} \\times \\text{column}', means: 'the two margins the cell sits in', tone: 'accent' },
          { sym: '\\text{grand total}', means: 'everyone in the table', tone: 'ok' },
        ],
      },
      art: flow(
        [{ label: 'Observed table', color: SKY }, { label: 'Expected (H₀)', color: AMB }, { label: 'Σ (O − E)²/E', color: EMR }, { label: 'Compare to df', color: VIO }],
        { horizontal: true, title: 'A chi-square test, start to finish', alt: 'Four boxes in a row: observed table, expected from H₀, sum of (O minus E) squared over E, compare to the df critical value', caption: 'Counts in, one number out, judged against the right df.' },
      ),
    },
    {
      kind: 'trap',
      head: 'Paired is not two-sample, and percents are not counts',
      body: 'Before and after on the same people is PAIRED, so test the list of changes. And chi-square needs COUNTS, never percents. Divide each squared gap by the expected count, not the observed one.',
      compare: {
        cols: [
          { title: 'Wrong', lines: ['two-sample t on before vs after', 'χ² from percentages', 'dividing by O'], tone: 'bad' },
          { title: 'Right', lines: ['one-sample t on the differences', 'χ² from raw counts', 'dividing by E'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: how much does the drug help?',
      body: 'In the drug trial, 60 of 100 patients improved on the drug and 45 of 100 on the placebo. The test said the rates differ. Now build a 95% confidence interval for p₁ − p₂ to say by how much.',
      steps: {
        steps: [
          { tex: '\\hat{p}_1 - \\hat{p}_2 = 0.60 - 0.45 = 0.15', text: 'The estimate is the difference of the sample proportions. The patients were randomly assigned, and all four counts, 60, 40, 45 and 55, are at least 10, so a z-interval is fine.' },
          { tex: '\\text{SE} = \\sqrt{\\tfrac{0.6(0.4)}{100} + \\tfrac{0.45(0.55)}{100}} = \\sqrt{0.004875} \\approx 0.0698', text: 'Do not pool. An interval does not assume the rates are equal, so each group uses its own sample proportion, and the two variances add.' },
          { tex: '\\text{ME} = 1.96 \\times 0.0698 \\approx 0.137', text: 'Multiply by z* = 1.96 for 95% confidence. The margin of error is about 13.7 percentage points.' },
          { tex: '0.15 \\pm 0.137 = (0.013,\\ 0.287)', text: 'Subtract and add the margin. We are 95% confident that the interval from 0.013 to 0.287 captures the true difference in improvement rates, drug minus placebo.' },
          { text: 'Use the interval. Zero is not inside, so there is convincing evidence of a difference, and every plausible value favors the drug. But the gain could be as small as about 1 point or as large as about 29.' },
        ],
        answer: '(0.013,\\ 0.287)',
      },
    },
    {
      kind: 'summary',
      head: 'Comparing groups, wrapped up',
      body: 'Look at the data first. Are they yes or no, measurements, or counts in groups? Are the two lists separate people, or the same people twice? The answers pick the test.',
      table: {
        head: ['your data', 'test', 'df'],
        rows: [
          ['two rates', 'pool, then z', 'none'],
          ['two averages', 'two-sample t', 'smaller n − 1'],
          ['same people twice', 'paired t', 'pairs − 1'],
          ['one list of counts', 'χ²', 'groups − 1'],
          ['two-way table', 'χ²', '(r − 1)(c − 1)'],
        ],
        note: 'r is the number of rows and c is the number of columns.',
      },
    },
  ],

  // ---------------- STAT-14 — Inference for regression and reading the free-response ----------------
  'STAT-14': [
    {
      kind: 'objective',
      head: 'Is the slope real?',
      body: 'Twenty students gave their study hours and exam scores. The line through the dots goes up 2.40 points per hour. But could the true slope be zero, with this one just luck? Today you will test it.',
      art: scatterLine(
        [{ x: 2, y: 19 }, { x: 4, y: 19 }, { x: 4, y: 18 }, { x: 4, y: 22 }, { x: 4, y: 24 }, { x: 4, y: 27 }, { x: 5, y: 24 }, { x: 5, y: 27 }, { x: 5, y: 22 }, { x: 5, y: 29 }, { x: 5, y: 32 }, { x: 5, y: 20 }, { x: 5, y: 23 }, { x: 6, y: 23 }, { x: 6, y: 26 }, { x: 6, y: 19 }, { x: 6, y: 33 }, { x: 6, y: 25 }, { x: 7, y: 27 }, { x: 10, y: 40 }],
        2.4,
        12.5,
        {
          alt: 'A scatterplot of exam score against study hours rising from left to right, with the least-squares line y hat equals 12.5 plus 2.40 x drawn through it',
          range: { x: [0, 14], y: [0, 50] },
          ticks: { x: [2, 4, 6, 8, 10, 12, 14], y: [10, 20, 30, 40, 50] },
          title: 'Exam score vs. study hours',
          xLabel: 'hours',
          yLabel: 'score',
          lineLabel: { text: 'ŷ = 12.5 + 2.40x', x: 0.6, y: 44 },
          caption: 'The dots scatter a lot. Is the slope more than luck?',
        },
      ),
    },
    {
      kind: 'concept',
      head: 'The model and the sample line',
      art: (() => {
        const L = (m: number, c: string, w: number, d?: string) => line(48, 128 + m * 152, 352, 128 - m * 152, c, w, d);
        return art('A solid line for the true relationship with several dashed lines near it, each from a different sample, some steeper and some flatter', line(36, 220, 384, 220, INK, 2) + line(36, 220, 36, 26, INK, 2) + L(0.24, INK, 1.8, '4 5') + L(0.32, INK, 1.8, '4 5') + L(0.6, INK, 1.8, '4 5') + L(0.53, AMB, 3, '8 4') + L(0.44, SKY, 4) + text(376, 162, 'true line, slope β', { size: 16, fill: SKY, anchor: 'end' }) + text(376, 184, 'our sample, slope b', { size: 16, fill: AMB, anchor: 'end' }) + text(376, 206, 'other samples', { size: 15, anchor: 'end' }) + text(384, 240, 'hours', { size: 14, anchor: 'end' }) + text(46, 38, 'score', { size: 14, anchor: 'start' }), 'Every sample gives its own line, close to the true one.');
      })(),
      body: 'There is a TRUE line for all students, with slope β (beta). We never see it. Our 20 students give a sample line with slope b, which lands near it. The standard error of b says how near to expect.',
      why: 'Twenty other students would give a slightly different line. If we could repeat the study many times, the slopes would pile up around the true slope β. The standard error of b, written SE_b, is the spread of that pile. So it tells us how far our slope is likely to be from the truth.',
      formula: {
        tex: '\\begin{gathered} \\text{true: } \\mu_y = \\alpha + \\beta x \\\\[4pt] \\text{sample: } \\hat{y} = a + bx \\end{gathered}',
        note: 'Greek letters for the population, Latin letters for the sample.',
        parts: [
          { sym: '\\beta', means: 'the true slope, fixed and unknown', tone: 'accent' },
          { sym: 'b', means: 'the sample slope, our estimate of β', tone: 'ok' },
          { sym: 'SE_b', means: 'the standard error of b, from the output', tone: 'warn' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Reading computer output',
      body: 'Find the row named after your x variable, Hours. Coef is the slope b. SE Coef is its standard error. T is the slope divided by that. The Constant row holds the intercept, so the line is ŷ = 12.5 + 2.40x.',
      why: 'Software always prints the same layout, so learn it once. You can check it: 2.40 ÷ 0.60 = 4.00, which is T. The P column is the p-value for testing whether the slope is 0. S is the typical size of a miss, in points. The number labeled R-Sq is r², the share of the variation that the line explains.',
      table: {
        head: ['Predictor', 'Coef', 'SE Coef', 'T', 'P'],
        rows: [['Constant', '12.5', '3.2', '3.91', '0.001'], ['Hours', '2.40', '0.60', '4.00', '0.001']],
        mark: 1,
        note: 'S = 4.1 and R-Sq = 47.1% are printed below the table. Here n = 20.',
      },
    },
    {
      kind: 'concept',
      head: 'Conditions: LINER',
      body: 'Before you trust the p-value, check five things. Their first letters spell LINER. Most of them you can see in a residual plot, which shows how far each dot is from the line.',
      why: 'If the pattern curves, a line is the wrong model. If the dots fan out, the standard error is wrong for some x values. If observations affect each other, the standard error comes out too small. Each check protects the standard error, and the p-value is built from it.',
      table: {
        head: ['', 'condition', 'where to look'],
        rows: [
          ['L', 'linear pattern', 'no curve in the plot'],
          ['I', 'independent', 'how data were collected'],
          ['N', 'normal residuals', 'dot plot of residuals'],
          ['E', 'equal spread', 'no fan shape'],
          ['R', 'random', 'the problem says so'],
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Interval and test for the slope',
      art: (() => {
        const X = (v: number) => 46 + v * 80;
        return art('A number line from 0 to 4 with the interval from 1.14 to 3.66 drawn above it, the slope 2.40 in the middle, and 0 marked outside the interval', line(24, 158, 386, 158, INK, 2.4) + [0, 1, 2, 3, 4].map((v) => line(X(v), 152, X(v), 164, INK, 2) + text(X(v), 184, String(v), { size: 15, fill: v ? INK : ROSE })).join('') + line(X(1.14), 112, X(3.66), 112, SKY, 7) + line(X(1.14), 98, X(1.14), 126, SKY, 4) + line(X(3.66), 98, X(3.66), 126, SKY, 4) + dot(X(2.4), 112, 10, AMB) + text(X(2.4), 84, 'slope 2.40', { size: 17, fill: AMB }) + text(X(1.14), 84, '1.14', { size: 16, fill: SKY }) + text(X(3.66), 84, '3.66', { size: 16, fill: SKY }) + dot(X(0), 158, 8, ROSE) + text(24, 212, '0 = no relationship', { size: 15, fill: ROSE, anchor: 'start' }), 'Zero is outside the interval.');
      })(),
      body: 'A slope of 0 would mean hours tell us nothing about scores. Our slope is 2.40, and the interval around it runs from 1.14 to 3.66. Zero is not inside, so we have good evidence of a real relationship.',
      why: 'The recipe is the same as before: estimate plus or minus t* times the standard error. For the test, divide b by its standard error to count the steps from 0. We use df = n − 2 because the line needed two estimates, the intercept and the slope.',
      formula: {
        tex: '\\begin{gathered} b \\pm t^{*}\\,SE_b \\\\[4pt] t = \\dfrac{b}{SE_b}, \\quad df = n - 2 \\end{gathered}',
        note: 'Most output prints this t and its two-sided p-value in the slope row.',
        parts: [
          { sym: 't^{*} SE_b', means: 'the margin of error for the slope', tone: 'accent' },
          { sym: 'b/SE_b', means: 'how many standard errors b is from zero', tone: 'ok' },
          { sym: 'n - 2', means: 'degrees of freedom: n minus two estimated coefficients', tone: 'warn' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Four steps on the free-response',
      body: 'STATE what you are testing. PLAN: name the test and check the conditions. DO the calculation. CONCLUDE in the words of the problem. Each step earns its own points.',
      why: 'Graders award points for each part of an argument: a named parameter, a justified method, a correct calculation, and a conclusion tied to the question. A correct number without conditions or context shows only a piece of the reasoning. Following the same four steps every time makes sure no point is left behind and stops you forgetting a condition under pressure.',
      art: flow(
        [
          { label: 'State: parameter, hypotheses', color: SKY },
          { label: 'Plan: name the test, check LINER', color: AMB },
          { label: 'Do: t = b/SE, df = n − 2, p-value', color: EMR },
          { label: 'Conclude: in context, at α', color: VIO },
        ],
        { title: 'The free-response template', alt: 'Four stacked boxes: state the parameter and hypotheses, plan and check conditions, do the calculation, conclude in context', caption: 'Graders score each step. Skipping one costs points even when the number is right.' },
      ),
    },
    {
      kind: 'example',
      head: 'Start simple: write the line, read the slope',
      body: 'For study hours x and exam score y, the output gives a constant of 12.5, a slope of 2.40 and r² of 47.1%. What does each number say?',
      steps: {
        steps: [
          { tex: '\\hat{y} = 12.5 + 2.40x', text: 'Read the Coef column: the Constant row is the intercept a = 12.5 and the Hours row is the slope b = 2.40. The line is ŷ = a + bx.' },
          { tex: 'b = 2.40 \\text{ points per hour}', text: 'The slope is the predicted change in y for one more unit of x. Say each extra hour is associated with a predicted 2.40-point rise, not causes, since we only observed students.' },
          { tex: '\\hat{y}(0) = 12.5', text: 'The intercept is the predicted score at 0 hours. Treat it with care: the data run from 2 to 10 hours, so 0 hours is outside the data and is only the starting point of the line.' },
          { tex: 'r^{2} = 0.471', text: 'Read r² as a share: about 47% of the variation in exam scores is explained by the linear relationship with hours. The other 53% comes from other things.' },
        ],
        answer: '\\hat{y} = 12.5 + 2.40x;\\ \\text{each hour goes with } 2.40 \\text{ more points}',
      },
    },
    {
      kind: 'example',
      head: 'Test the slope',
      body: 'Is there a linear relationship between hours and score? The slope is 2.40, its standard error is 0.60, and n = 20. Test whether the true slope is 0, at α = 0.05.',
      steps: {
        steps: [
          { tex: 'H_0:\\ \\beta = 0,\\quad H_a:\\ \\beta \\ne 0', text: 'State the hypotheses about the true slope β. H₀ says hours tell us nothing about score on average. The question asks for any linear relationship, so Hₐ is two-sided.' },
          { text: 'Plan and check LINER: a linear pattern in the scatterplot, independent students, no curve or fan in the residual plot, roughly normal residuals, and a random sample. Assume these hold here.' },
          { tex: 't = \\frac{2.40 - 0}{0.60} = 4.0', text: 'Divide the slope by its standard error: it is 4 standard errors from 0. Two coefficients were estimated, so df = n − 2 = 18.' },
          { tex: 'p\\text{-value} \\approx 0.001', text: 'On a t curve with 18 df, the area in both tails beyond ±4.0 is about 0.001, matching the P column in the output.' },
          { tex: '0.001 < 0.05', text: 'The p-value is below α, so reject H₀. There is convincing evidence of a linear relationship between hours studied and exam score.' },
        ],
        answer: '0.001 < 0.05:\\ \\text{reject } H_0',
      },
      art: bell(0, 1, {
        alt: 'A t curve with both far tails beyond 4.0 and minus 4.0 shaded, so little area that the p-value is about 0.001',
        title: 't curve, df = 18: the tails beyond ±4.0',
        fmt: (v) => plain(v).replace('-', '−'),
        span: 4.8,
        shade: [[4, 5], [-5, -4]],
        marks: [{ at: 4, label: 't = 4.0' }, { at: -4, label: '−4.0' }],
        labels: [{ text: 'p ≈ 0.001', at: 0, y: 150 }],
        caption: 'Four standard errors from zero leaves almost nothing in the tails.',
      }),
    },
    {
      kind: 'example',
      head: 'A 95% interval for the slope',
      body: 'Build a 95% confidence interval for the true slope β, using b = 2.40, SE_b = 0.60 and n = 20.',
      steps: {
        steps: [
          { text: 'The same LINER conditions as for the test must hold before we build the interval. Assume the scatterplot and residual plot look fine for these 20 students.' },
          { tex: 'df = 20 - 2 = 18 \\Rightarrow t^{*} = 2.101', text: 'The line used two estimated numbers, the intercept and the slope, so df = n − 2 = 18. The 95% critical value from the t table is 2.101.' },
          { tex: '\\text{ME} = 2.101 \\times 0.60 \\approx 1.26', text: 'Multiply the critical value by the standard error of the slope to get the margin of error 1.26.' },
          { tex: '2.40 \\pm 1.26 = (1.14,\\ 3.66)', text: 'Subtract and add the margin from b: 2.40 − 1.26 = 1.14 and 2.40 + 1.26 = 3.66. We are 95% confident the true slope lies in this range.' },
        ],
        answer: '(1.14,\\ 3.66)\\text{ points per hour}',
      },
    },
    {
      kind: 'example',
      head: 'Another way: let the interval decide',
      body: 'Use (1.14, 3.66) to reach the test conclusion without a p-value. Is 0 a plausible value for the slope?',
      steps: {
        steps: [
          { tex: 'H_0:\\ \\beta = 0', text: 'The null value of the slope is 0, so ask whether 0 sits inside the 95% interval. Only values inside are plausible at the 5% level.' },
          { tex: '0 \\notin (1.14,\\ 3.66)', text: 'Every value in the interval is positive and 0 lies to the left of it. So 0 is not a plausible slope.' },
          { tex: '\\text{reject } H_0 \\text{ at } \\alpha = 0.05', text: 'A 95% interval and a two-sided test at α = 0.05 give the same verdict, so we reject H₀. This matches the t-test with p ≈ 0.001.' },
        ],
        answer: '\\text{reject } H_0:\\ \\beta = 0',
      },
      compare: {
        cols: [
          { title: 't-test', tex: 't = 4.0,\\ p \\approx 0.001', lines: ['reject H₀: β = 0'], tone: 'accent' },
          { title: '95% interval', tex: '(1.14,\\ 3.66)', lines: ['0 is outside', 'reject H₀: β = 0'], tone: 'ok' },
        ],
        note: 'We are 95% confident the true slope is between 1.14 and 3.66 points per hour.',
      },
    },
    {
      kind: 'example',
      head: 'Predict, then find the residual',
      body: 'A student who studied 10 hours scored 40. What does the line predict for 10 hours, and how far from the line is this student?',
      steps: {
        steps: [
          { tex: '\\hat{y} = 12.5 + 2.40(10)', text: 'Put x = 10 into the least-squares line. This gives the score the line predicts for a student who studied 10 hours.' },
          { tex: '\\hat{y} = 12.5 + 24 = 36.5', text: 'Multiply first, then add: 2.40 × 10 = 24, and 12.5 + 24 = 36.5. This is the predicted score, a typical value, not a guarantee.' },
          { tex: '\\text{residual} = y - \\hat{y} = 40 - 36.5 = +3.5', text: 'A residual is actual minus predicted. Subtract the prediction from the real score of 40, which gives +3.5.' },
          { text: 'The positive residual means the student scored 3.5 points above the line, the vertical gap from the dot down to the line in the picture.' },
        ],
        answer: '\\hat{y} = 36.5,\\ \\text{residual} = +3.5',
      },
      art: scatterLine(
        [{ x: 2, y: 19 }, { x: 4, y: 19 }, { x: 4, y: 18 }, { x: 4, y: 22 }, { x: 4, y: 24 }, { x: 4, y: 27 }, { x: 5, y: 24 }, { x: 5, y: 27 }, { x: 5, y: 22 }, { x: 5, y: 29 }, { x: 5, y: 32 }, { x: 5, y: 20 }, { x: 5, y: 23 }, { x: 6, y: 23 }, { x: 6, y: 26 }, { x: 6, y: 19 }, { x: 6, y: 33 }, { x: 6, y: 25 }, { x: 7, y: 27 }],
        2.4,
        12.5,
        {
          alt: 'The same scatterplot and line, with the point at 10 hours and 40 points highlighted and a vertical segment of 3.5 drawn down to the line',
          range: { x: [0, 14], y: [0, 50] },
          ticks: { x: [2, 4, 6, 8, 10, 12, 14], y: [10, 20, 30, 40, 50] },
          title: 'Predicted 36.5, actual 40',
          xLabel: 'hours',
          yLabel: 'score',
          lineLabel: { text: 'ŷ = 12.5 + 2.40x', x: 0.6, y: 44 },
          hi: { x: 10, y: 40, label: 'residual +3.5' },
          caption: 'The residual is the vertical gap from the point down to the line.',
        },
      ),
    },
    {
      kind: 'example',
      head: 'Picture it first: car weight and fuel',
      body: 'Output for predicting fuel economy (miles per gallon) from car weight (n = 12) shows slope b = −0.85 with SE 0.30. Is 0 a plausible slope? Build a 90% interval and picture it on a number line.',
      steps: {
        steps: [
          { tex: 'df = 12 - 2 = 10 \\Rightarrow t^{*} = 1.812', text: 'Two coefficients were estimated, so df = n − 2 = 10. At 90% confidence the t table gives t* = 1.812, which is smaller than for 95%.' },
          { tex: '\\text{ME} = 1.812 \\times 0.30 \\approx 0.54', text: 'Multiply the critical value by the SE of the slope: 1.812 × 0.30 = 0.5436, about 0.54.' },
          { tex: '-0.85 \\pm 0.54 = (-1.39,\\ -0.31)', text: 'Subtract and add the margin from b = −0.85: −0.85 − 0.54 = −1.39 and −0.85 + 0.54 = −0.31.' },
          { text: 'Look at the number line. The whole interval is negative and 0 is not inside, so 0 is not a plausible slope: heavier cars are associated with lower fuel economy.' },
        ],
        answer: '(-1.39,\\ -0.31)',
      },
      art: numberLine(-2, 0, [{ at: -0.85, label: 'slope −0.85', color: AMB }], {
        step: 1,
        title: '90% interval for the slope, df = 10',
        span: { from: -1.39, to: -0.31, label: '(−1.39, −0.31)' },
        alt: 'A number line from minus 2 to 0 with the slope estimate minus 0.85 marked and the interval from minus 1.39 to minus 0.31 highlighted, stopping short of zero',
        caption: 'The interval ends at −0.31, short of 0, so zero is ruled out at the 90% level.',
      }),
    },
    {
      kind: 'protip',
      head: 'Say "associated with", and stay in context',
      body: 'A regression slope never proves cause. Interpret it as "each additional hour of study is associated with a predicted 2.40-point increase in score, on average." Name x, name y, use the units, and keep the words predicted and associated.',
      compare: {
        cols: [
          { title: 'Wrong', lines: ['"Studying one more hour causes', 'a 2.40-point rise."', '"The slope is 2.40."'], tone: 'bad' },
          { title: 'Right', lines: ['"Each extra hour of study is associated', 'with a predicted increase of 2.40', 'points in exam score, on average."'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'trap',
      head: 'The slope test uses n − 2',
      body: 'For the mean of one sample, df is n − 1. A line needs two estimates, the intercept and the slope, so df is n − 2. With 20 students that is 18, not 19.',
      formula: {
        tex: 'df = n - 2',
        note: 'Two coefficients estimated, two degrees of freedom spent.',
        parts: [
          { sym: 'n - 1', means: 'one-sample mean: only x̄ was estimated', tone: 'warn' },
          { sym: 'n - 2', means: 'regression: a and b were both estimated', tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: when the residual plot curves',
      body: 'Bacteria counts (in thousands) at hours 0 to 4 are 3, 6, 12, 24 and 48. The least-squares line is ŷ = −3 + 10.8x with r = 0.93. Is a line the right model? If not, how can we still predict the count at hour 6?',
      art: residualFig([6, -1.8, -6.6, -5.4, 7.8], {
        title: 'Residuals of the straight line',
        caption: 'High, low, low, low, high: a U shape, not random scatter.',
        alt: 'A residual plot with residuals 6, minus 1.8, minus 6.6, minus 5.4 and 7.8 at hours 0 to 4, forming a U shape',
      }),
      steps: {
        steps: [
          { tex: '6,\\ -1.8,\\ -6.6,\\ -5.4,\\ 7.8', text: 'Find each residual, actual minus predicted, and plot it against x. They go positive, negative, positive. A pattern like this means the data curve, so the line is the wrong model even though r is 0.93.' },
          { tex: '\\log_{10} y:\\ 0.48,\\ 0.78,\\ 1.08,\\ 1.38,\\ 1.68', text: 'Transform the response: take the base-10 logarithm of each count. The logs rise by the same 0.30 every hour, so a plot of log y against x is a straight line.' },
          { tex: '\\widehat{\\log_{10} y} = 0.477 + 0.301x', text: 'Fit the least-squares line to the transformed data. Its residual plot has no curve left, so this line is a good model for log y.' },
          { tex: '0.477 + 0.301(6) = 2.283,\\quad 10^{2.283} \\approx 192', text: 'Substitute x = 6 to predict the logarithm, then undo the log by raising 10 to that power. The model predicts about 192 thousand. Hour 6 is a little past the data, so treat it with care.' },
        ],
        answer: '\\text{not linear; about } 192 \\text{ thousand}',
      },
    },
    {
      kind: 'summary',
      head: 'Regression inference, wrapped up',
      body: 'Read the slope and its standard error from the output. Divide to get t. If the slope is many standard errors from 0, you have strong evidence of a relationship. Say "associated with", never "causes".',
      table: {
        head: ['you want', 'use'],
        rows: [
          ['the line', 'Coef column'],
          ['to test the slope', 't = b ÷ SE_b'],
          ['an interval', 'b ± t* × SE_b'],
          ['df for both', 'n − 2'],
        ],
        note: 'State, Plan, Do, Conclude.',
      },
    },
  ],
};
