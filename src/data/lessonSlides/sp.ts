import type { SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, art, arrow, boxPlot, dot, fades, line, polygon, rect, text } from '../slideArt';

// ── data drawings ──────────────────────────────────────────────────────────
// Every axis below is a true number line: a gap of 6 is drawn six times as
// wide as a gap of 1, so an outlier really looks far away.

interface Words { title?: string; caption?: string; alt: string; note?: string }
const words = (o: Words, noteY = 248) =>
  (o.title ? text(W / 2, 26, o.title, { size: 14, fill: VIO }) : '') + (o.note ? text(W / 2, noteY, o.note, { size: 15, fill: VIO }) : '');
const num = (v: number) => `${v}`.replace('-', '−');
/** A bracket under an axis, its label clear below it. */
const under = (x1: number, x2: number, y: number, label: string, color = ROSE) =>
  line(x1, y, x2, y, color, 2.4) + line(x1, y - 6, x1, y + 6, color, 2.4) + line(x2, y - 6, x2, y + 6, color, 2.4) + text((x1 + x2) / 2, y + 24, label, { size: 14, fill: color });
/** An arrow pointing down at a spot, labelled on top. */
const pointer = (x: number, tip: number, label: string, color: string, len = 22) =>
  arrow(x, tip - len, x, tip, color, 2.6) + text(x, tip - len - 7, label, { size: 14, fill: color });

interface Scale { lo: number; hi: number; step?: number }
const axis = (s: Scale, x0: number, x1: number, y: number, skip: (px: number) => boolean = () => false) => {
  const X = (v: number) => x0 + ((v - s.lo) / (s.hi - s.lo)) * (x1 - x0);
  let b = line(x0 - 12, y, x1 + 12, y, INK, 2.2);
  for (let v = s.lo; v <= s.hi + 1e-9; v += s.step ?? 1) {
    b += line(X(v), y - 4, X(v), y + 4, INK, 1.6, undefined, 0.6);
    if (!skip(X(v))) b += text(X(v), y + 19, num(v), { size: 12.5, op: 0.8 });
  }
  return { X, b };
};
const stackAt = (seen: Record<string, number>, v: number) => (seen[v] = (seen[v] ?? 0) + 1) - 1;

/** A dot plot. `mark` picks out values; `span` brackets a stretch; `point` names a spot. */
function dots(
  values: number[],
  s: Scale & Words & { mark?: number[]; span?: { from: number; to: number; label: string }; point?: { at: number; label: string } },
): SlideArt {
  const y = s.span || s.note ? 162 : 196;
  const { X, b: ax } = axis(s, 40, W - 40, y);
  const tall = Math.max(...values.map((v) => values.filter((u) => u === v).length));
  const uniq = [...new Set(values)].sort((a, b) => a - b);
  const gap = Math.min(...uniq.slice(1).map((v, i) => X(v) - X(uniq[i])), 40);
  const r = Math.min(10, gap / 2.2, (y - (s.point ? 93 : 48)) / (tall * 2.15));
  let b = words(s) + ax;
  const seen: Record<string, number> = {};
  values.forEach((v, i) => {
    b += fades(dot(X(v), y - r - 5 - stackAt(seen, v) * r * 2.15, r, s.mark?.includes(v) ? ROSE : AMB), 0.1 + i * 0.04);
  });
  if (s.point) {
    const n = values.filter((v) => Math.abs(X(v) - X(s.point!.at)) < r).length;
    b += pointer(X(s.point.at), y - 8 - n * r * 2.15 - 4, s.point.label, EMR);
  }
  if (s.span) b += under(X(s.span.from), X(s.span.to), y + 36, s.span.label);
  return art(s.alt, b, s.caption);
}

/** Values as weights on a beam that balances at the mean. */
function beam(
  values: number[],
  mean: number,
  s: Scale & Words & { median?: number; pulls?: boolean; mark?: number[] },
): SlideArt {
  const y = 142;
  const X0 = (v: number) => 40 + ((v - s.lo) / (s.hi - s.lo)) * (W - 80);
  const { X, b: ax } = axis(s, 40, W - 40, y, (px) => Math.abs(px - X0(mean)) < 22);
  let b = words(s) + ax;
  const uniq = [...new Set(values)].sort((a, c) => a - c);
  const r = Math.max(5.5, Math.min(9, ...uniq.slice(1).map((v, i) => (X(v) - X(uniq[i])) / 2.1)));
  // values too close to sit side by side on this scale are stacked instead
  const put: Pt[] = [];
  values.forEach((v, i) => {
    let up = 0;
    while (put.some(([px, k]) => k === up && Math.abs(px - X(v)) < r * 1.9)) up++;
    put.push([X(v), up]);
    b += fades(dot(X(v), y - r - 5 - up * r * 2.15, r, s.mark?.includes(v) ? SKY : AMB), 0.1 + i * 0.06);
  });
  b += polygon([[X(mean), y + 4], [X(mean) - 17, y + 40], [X(mean) + 17, y + 40]], ROSE, `${ROSE}40`, 2.6);
  b += text(X(mean), y + 60, `mean ${num(mean)}`, { size: 14, fill: ROSE });
  if (s.median !== undefined) {
    const n = Math.max(0, ...put.filter(([px]) => Math.abs(px - X(s.median!)) < r * 1.4).map(([, k]) => k + 1));
    b += pointer(X(s.median), y - 9 - n * r * 2.15 - 3, `median ${num(s.median)}`, EMR);
  }
  if (s.pulls) {
    uniq.filter((v) => v !== mean).forEach((v) => {
      const near = uniq.filter((u) => u !== mean && (u - mean) * (v - mean) > 0 && Math.abs(u - mean) < Math.abs(v - mean)).length;
      const h = y - 36 - near * 26;
      const col = v < mean ? SKY : EMR;
      b += line(X(mean), h, X(v), h, col, 2.4) + line(X(v), h - 5, X(v), h + 5, col, 2.4) + line(X(mean), h - 5, X(mean), h + 5, col, 2.4);
      b += text((X(mean) + X(v)) / 2, h - 7, num(Math.abs(v - mean)), { size: 14, fill: col });
    });
  }
  return art(s.alt, b, s.caption);
}
type Pt = [number, number];

/** A row of value boxes: middle marked, pairs crossed off, slots counted. */
const boxes = (
  values: number[],
  y: number,
  o: { mid?: number[]; midColor?: string; cross?: number; count?: boolean; label?: string; h?: number } = {},
) => {
  const n = values.length, gap = 10, h = o.h ?? 48;
  const bw = Math.min(56, (W - 40 - (n - 1) * gap) / n);
  const x0 = (W - n * bw - (n - 1) * gap) / 2;
  const mid = o.mid ?? [], hot = o.midColor ?? ROSE;
  let b = '';
  values.forEach((v, i) => {
    const x = x0 + i * (bw + gap);
    const off = o.cross !== undefined && (i < o.cross || i >= n - o.cross);
    const col = mid.includes(i) ? hot : off ? INK : SKY;
    b += fades(rect(x, y, bw, h, col, mid.includes(i) ? `${hot}40` : off ? 'none' : `${col}26`, 2.4, 6), 0.08 * i);
    b += text(x + bw / 2, y + h / 2 + 6, num(v), { size: 17, fill: col });
    if (off) {
      b += line(x + 5, y + h - 5, x + 14, y + h - 14, ROSE, 2.6) + line(x + bw - 14, y + 14, x + bw - 5, y + 5, ROSE, 2.6);
      const turn = Math.min(i, n - 1 - i) + 1;
      b += text(x + bw / 2, y - 9, turn === 1 ? '1st out' : `${turn === 2 ? '2nd' : '3rd'} out`, { size: 12.5, fill: ROSE });
    }
    if (o.count) b += text(x + bw / 2, y + h + 19, `${i + 1}`, { size: 13, fill: mid.includes(i) ? ROSE : EMR });
  });
  if (o.label && mid.length) {
    const a = x0 + mid[0] * (bw + gap), z = x0 + mid[mid.length - 1] * (bw + gap) + bw;
    b += under(a, z, y + h + (o.count ? 38 : 16), o.label);
  }
  return b;
};
function row(values: number[], o: Words & { mid?: number[]; cross?: number; count?: boolean; label?: string }): SlideArt {
  return art(o.alt, words(o) + boxes(values, o.count && o.label ? 84 : 96, o), o.caption);
}
/** The list as given, and the same list once sorted. */
function beforeAfter(raw: number[], o: Words & { rawMid: number[]; rawLabel: string; mid: number[]; label: string }): SlideArt {
  const sorted = [...raw].sort((a, b) => a - b);
  let b = words(o) + text(W / 2, 54, 'as given', { size: 13, op: 0.8 });
  b += boxes(raw, 62, { h: 38, mid: o.rawMid, midColor: AMB }) + text(W / 2, 118, o.rawLabel, { size: 13.5, fill: AMB });
  b += text(W / 2, 148, 'sorted', { size: 13, op: 0.8 });
  b += boxes(sorted, 156, { h: 38, mid: o.mid, label: o.label });
  return art(o.alt, b, o.caption);
}

/** Uneven piles levelled into equal ones: the mean as a fair share. */
function piles(values: number[], share: number, o: Words): SlideArt {
  const n = values.length, tall = Math.max(...values);
  const s = Math.min(17, 128 / tall), cw = s * 1.35, base = 196;
  const wide = n * cw + (n - 1) * 8;
  const pile = (x: number, k: number, col: string, d: number) => {
    let q = '';
    for (let j = 0; j < k; j++) q += rect(x, base - (j + 1) * s, cw, s - 2, col, `${col}4d`, 1.6, 2);
    return fades(q, d) + text(x + cw / 2, base + 18, `${k}`, { size: 14, fill: col });
  };
  const L = 106 - wide / 2, R = 294 - wide / 2;
  let b = words(o) + text(106, 52, 'the piles', { size: 13.5, fill: AMB }) + text(294, 52, 'shared equally', { size: 13.5, fill: EMR });
  values.forEach((v, i) => {
    b += pile(L + i * (cw + 8), v, AMB, 0.1 * i) + pile(R + i * (cw + 8), share, EMR, 0.4 + 0.1 * i);
  });
  b += line(L - 8, base, L + wide + 8, base, INK, 2) + line(R - 8, base, R + wide + 8, base, INK, 2);
  const ay = n > 3 ? base - tall * s - 16 : 130;
  b += arrow(186, ay, 214, ay, INK, 2.6);
  return art(o.alt, b, o.caption);
}

/** Sorted values cut into four equal groups at Q1, the median and Q3. */
function quarters(values: number[], cuts: [number, number, number], o: Words): SlideArt {
  const n = values.length, g = n / 4, gap = 9;
  const bw = Math.min(38, (W - 30 - (n - 1) * gap) / n), x0 = (W - n * bw - (n - 1) * gap) / 2, y = 104;
  let b = words(o);
  values.forEach((v, i) => {
    const inside = i >= g && i < 3 * g;
    const x = x0 + i * (bw + gap);
    b += fades(rect(x, y, bw, 44, inside ? EMR : SKY, inside ? `${EMR}4d` : `${SKY}1a`, 2.4, 5), 0.06 * i) + text(x + bw / 2, y + 28, num(v), { size: 16, fill: inside ? EMR : SKY });
  });
  const at = (k: number) => x0 + k * g * (bw + gap) - gap / 2;
  ['Q1', 'median', 'Q3'].forEach((name, k) => {
    const x = at(k + 1), col = k === 1 ? ROSE : AMB;
    b += line(x, y - 10, x, y + 54, col, 2.6) + text(x, y - 32, name, { size: 13, fill: col }) + text(x, y - 16, num(cuts[k]), { size: 14, fill: col });
  });
  b += under(at(1), at(3), y + 72, `middle half: ${num(cuts[2])} − ${num(cuts[0])} = ${num(cuts[2] - cuts[0])}`, EMR);
  return art(o.alt, b, o.caption);
}

/** Each value's distance from the mean, one bar per value. */
function distances(values: number[], mean: number, s: Scale & Words): SlideArt {
  const y = 196;
  const { X, b: ax } = axis(s, 50, W - 50, y);
  const h = Math.min(32, 116 / values.length);
  let b = words(s) + ax + line(X(mean), 58, X(mean), y, ROSE, 2.6, '6 5') + text(X(mean), 50, `mean ${num(mean)}`, { size: 14, fill: ROSE });
  values.forEach((v, i) => {
    const yy = 78 + i * h, col = v < mean ? SKY : EMR, d = Math.abs(v - mean);
    if (d) b += line(X(mean), yy, X(v), yy, col, 6);
    b += dot(X(v), yy, 8, AMB);
    b += text(X(v) + (v < mean ? -15 : 15), yy + 5, d ? `${num(d)} away` : '0 away', { size: 13.5, fill: d ? col : INK, anchor: v < mean ? 'end' : 'start' });
  });
  return art(s.alt, b, s.caption);
}

/** Two dot plots on one scale, so two data sets can be compared. */
function twoPlots(
  rows: { name: string; values: number[]; span?: string; marks?: { at: number; label: string; color: string; to?: 'left' | 'right' }[] }[],
  s: Scale & Words,
): SlideArt {
  let b = words(s);
  rows.forEach((q, i) => {
    const y = (s.title ? 104 : 88) + i * 106;
    const px0 = (v: number) => 40 + ((v - s.lo) / (s.hi - s.lo)) * (W - 80);
    const { X, b: ax } = axis(s, 40, W - 40, y, (px) => (q.marks ?? []).some((m) => Math.abs(px0(m.at) - px) < 16));
    const uniq = [...new Set(q.values)].sort((a, c) => a - c);
    const r = Math.max(4.5, Math.min(8, ...uniq.slice(1).map((v, k) => (X(v) - X(uniq[k])) / 2.1)));
    const seen: Record<string, number> = {};
    b += text(28, y - 42, q.name, { size: 14, fill: i ? EMR : SKY, anchor: 'start' }) + ax;
    for (const v of q.values) b += dot(X(v), y - r - 4 - stackAt(seen, v) * r * 2.1, r, i ? EMR : SKY);
    if (q.span) b += text(W - 28, y - 42, q.span, { size: 14, fill: ROSE, anchor: 'end' });
    for (const m of q.marks ?? []) {
      b += polygon([[X(m.at), y + 3], [X(m.at) - 8, y + 23], [X(m.at) + 8, y + 23]], m.color, m.color, 1);
      b += m.to ? text(X(m.at) + (m.to === 'left' ? 8 : -8), y + 38, m.label, { size: 13, fill: m.color, anchor: m.to === 'left' ? 'end' : 'start' }) : text(X(m.at), y + 38, m.label, { size: 13, fill: m.color });
    }
  });
  return art(s.alt, b, s.caption);
}

/** A histogram with a numbered count axis, and a guide from one bar across to it. */
function hist(labels: string[], vals: number[], o: Words & { mark?: number; step?: number }): SlideArt {
  const x0 = 52, x1 = W - 20, base = 206, top = 62, max = Math.max(...vals), bw = (x1 - x0) / vals.length;
  const Y = (v: number) => base - ((base - top) * v) / max;
  let b = words(o) + line(x0, top - 10, x0, base, INK, 2.2) + line(x0, base, x1, base, INK, 2.2);
  for (let v = 0; v <= max; v += o.step ?? 2) {
    b += line(x0 - 5, Y(v), x0, Y(v), INK, 1.6) + (o.mark !== undefined && Math.abs(Y(v) - Y(vals[o.mark])) < 13 ? '' : text(x0 - 10, Y(v) + 4, `${v}`, { size: 12.5, op: 0.85, anchor: 'end' }));
  }
  vals.forEach((v, i) => {
    const col = i === o.mark ? ROSE : SKY;
    b += fades(rect(x0 + i * bw, Y(v), bw, base - Y(v), col, `${col}4d`, 2.4, 0), 0.1 * i);
    b += text(x0 + (i + 0.5) * bw, base + 19, labels[i], { size: 13, op: 0.9 });
  });
  if (o.mark !== undefined) {
    const v = vals[o.mark];
    b += line(x0, Y(v), x0 + o.mark * bw, Y(v), ROSE, 2.4, '6 5') + text(x0 - 10, Y(v) + 5, `${v}`, { size: 15, fill: ROSE, anchor: 'end' });
  }
  b += text(x0 - 36, 46, 'count', { size: 12.5, op: 0.85, anchor: 'start' });
  return art(o.alt, b, o.caption);
}

/** Small drawings side by side, each with a name above and a line below. */
function panels(items: { name: string; sub: string; color: string; draw: (x: number, w: number, base: number) => string }[], o: Words): SlideArt {
  const w = (W - 24 - (items.length - 1) * 16) / items.length;
  let b = words(o);
  items.forEach((p, i) => {
    const x = 12 + i * (w + 16);
    b += rect(x, 72, w, 116, p.color, `${p.color}14`, 1.8, 8) + p.draw(x + 12, w - 24, 172);
    b += text(x + w / 2, 60, p.name, { size: 14, fill: p.color }) + text(x + w / 2, 210, p.sub, { size: 13, fill: p.color });
  });
  return art(o.alt, b, o.caption);
}
const miniDots = (counts: number[], color: string, tail?: 'left' | 'right') => (x: number, w: number, base: number) => {
  const g = w / counts.length, r = Math.min(6.5, g / 2.3);
  let b = line(x, base, x + w, base, INK, 2);
  counts.forEach((c, i) => {
    for (let k = 0; k < c; k++) b += dot(x + (i + 0.5) * g, base - r - 3 - k * r * 2.1, r, color);
  });
  if (tail) b += tail === 'right' ? arrow(x + w * 0.5, base - 38, x + w - 2, base - 38, ROSE, 2.6) : arrow(x + w * 0.5, base - 38, x + 2, base - 38, ROSE, 2.6);
  return b;
};
const miniBars = (counts: number[], color: string, gap: number) => (x: number, w: number, base: number) => {
  const g = w / counts.length, u = 84 / Math.max(...counts);
  return line(x, base, x + w, base, INK, 2) + counts.map((c, i) => rect(x + i * g + gap / 2, base - c * u, g - gap, c * u, color, `${color}4d`, 2.2, 0)).join('');
};
const miniBox = (color: string) => (x: number, w: number, base: number) => {
  const y = base - 46, P = (t: number) => x + t * w;
  return (
    line(P(0.02), y, P(0.3), y, INK, 2) + line(P(0.72), y, P(0.98), y, INK, 2) + line(P(0.02), y - 10, P(0.02), y + 10, INK, 2.4) + line(P(0.98), y - 10, P(0.98), y + 10, INK, 2.4) +
    rect(P(0.3), y - 22, P(0.72) - P(0.3), 44, color, `${color}4d`, 2.4, 2) + line(P(0.48), y - 22, P(0.48), y + 22, ROSE, 3.2) + line(x, base, x + w, base, INK, 2)
  );
};

/** Two lists of words under their headings. */
function twoLists(cols: [{ name: string; items: string[] }, { name: string; items: string[] }], o: Words): SlideArt {
  let b = words(o);
  cols.forEach((c, i) => {
    const x = 12 + i * 194, col = i ? ROSE : EMR;
    b += text(x + 91, 60, c.name, { size: 15, fill: col });
    c.items.forEach((t, k) => {
      b += fades(rect(x, 74 + k * 50, 182, 40, col, `${col}26`, 2.2, 8), 0.1 * k) + text(x + 91, 99 + k * 50, t, { size: 14, fill: col });
    });
  });
  return art(o.alt, b, o.caption);
}

// 6.SP — Statistics & Probability. 12–14 slides per lesson, ~3 short sentences
// each, written for a 10–12-year-old: objective → concepts → simplest-to-fuller
// examples → pro tip → trap(s) → summary. Every example and challenge shows its
// worked steps with the reason for each move; every key idea has a "why".
export const SP_SLIDES: SlideBank = {
  '6.SP-1': [
    {
      kind: 'objective',
      head: 'Find the "typical" number',
      body: 'Today you will learn three ways to describe the center of a bunch of numbers: mean, median, and mode. Each one answers "what\'s typical?" in its own way. By the end, you\'ll compute all three without breaking a sweat.',
      art: dots([2, 2, 3, 5, 8], { lo: 0, hi: 10, step: 1, mark: [2], title: 'One data set: 2, 2, 3, 5, 8', note: 'mode 2, median 3, mean 4', caption: 'The most common value, the middle value and the fair share can be three different numbers.', alt: 'A dot plot of 2, 2, 3, 5, 8 with the two 2s marked. The mode is 2, the median is 3 and the mean is 4' }),
    },
    {
      kind: 'concept',
      head: 'Mean: share it out evenly',
      body: 'The MEAN is the classic average. Add up ALL the values, then divide by how many values there are. It\'s like pooling everyone\'s candy and splitting it evenly.',
      why: 'Picture each value as a pile of candy. If you pool every pile and then deal the candy back out so all piles are the same size, each pile ends up with the sum divided by the count. Check it with 4, 6 and 8: the pool holds 18, and dealing it out gives 6, 6 and 6.',
      formula: { tex: '\\text{mean} = \\dfrac{\\text{sum of the values}}{\\text{how many values}}', note: 'Pile every value together, then share the pile out equally.', parts: [{ sym: '\\text{sum}', means: 'every value added into one total', tone: 'accent' }, { sym: 'n', means: 'how many values you added up', tone: 'ok' }] },
      art: piles([4, 6, 8], 6, { title: '4, 6 and 8 shared equally', note: '(4 + 6 + 8) ÷ 3 = 6', caption: 'Two pieces move from the 8 pile to the 4 pile, and every pile holds 6.', alt: 'Piles of 4, 6 and 8 on the left, and the same pieces shared into three piles of 6 on the right' }),
    },
    {
      kind: 'concept',
      head: 'Median: the middle one',
      body: 'The MEDIAN is the value sitting exactly in the middle — but ONLY after you sort the numbers from smallest to biggest. Half the values sit below it, half sit above. Sorting first is the golden rule.',
      why: 'Sorting lines the numbers up by size, so the middle position is also the middle in size, with equal numbers of values on each side. In an unsorted list the middle slot could hold any size at all, so the promise of half below and half above would be broken.',
      formula: { tex: '\\text{position} = \\dfrac{n + 1}{2}', note: 'Sort first. This counts which slot holds the middle, not the value itself.', parts: [{ sym: 'n', means: 'how many values are in the sorted list', tone: 'accent' }, { sym: '\\tfrac{n+1}{2}', means: 'lands between two slots when n is even', tone: 'warn' }] },
      art: row([2, 4, 5, 8, 9], { mid: [2], label: 'median 5', title: 'Sorted, then the middle', caption: 'Two values on the left, two on the right, one in the middle.', alt: 'The sorted values 2, 4, 5, 8, 9 in a row with the middle value, 5, marked' }),
    },
    {
      kind: 'concept',
      head: 'Mode: the most popular',
      body: 'The MODE is the value that shows up MOST OFTEN. No adding, no dividing — just look for the repeat champion. A data set can even have two modes, or none at all if nothing repeats.',
      why: 'The mean and median need numbers you can add or put in order, but the mode only needs counting. That is why it still works for favorite colors or shoe sizes. The tallest tally is the most common value, and a tie for tallest gives two modes.',
      formula: { tex: '\\text{mode} = \\text{the value that appears most often}', note: 'The only center that can be a word rather than a number.', parts: [{ sym: '\\text{most often}', means: 'count each value, take the biggest count', tone: 'accent' }, { sym: '\\text{ties}', means: 'two values can tie, and then both are modes', tone: 'warn' }] },
      art: dots([2, 4, 4, 4, 6, 9], { lo: 0, hi: 10, mark: [4], point: { at: 4, label: 'mode 4' }, title: 'The tallest stack is the mode', caption: 'The value 4 appears three times, more than any other value.', alt: 'A dot plot of 2, 4, 4, 4, 6, 9 with the tallest stack, at 4, marked as the mode' }),
    },
    {
      kind: 'example',
      head: 'Mean of 4, 6, 8',
      body: 'Find the mean of 4, 6, 8. The plan: pile all the values into one total, count how many there are, then share that total out evenly.',
      steps: { steps: [
        { tex: '4 + 6 + 8 = 18', text: 'Add every value into one pile. The mean asks how much each value would get if the whole pile were shared out equally, so we need the total first.' },
        { tex: 'n = 3', text: 'Count the values: there are three. That is how many equal shares the pile will be split into, so it is the number we divide by.' },
        { tex: '18 \\div 3 = 6', text: 'Divide the total by the count. Eighteen shared between three values gives 6 each, and that fair share is the mean.' },
        { tex: '6 - 4 = 2 \\quad 8 - 6 = 2', text: 'Check with the picture. The 4 is two below 6 and the 8 is two above, so they cancel and the beam balances at 6.' },
      ], answer: '\\text{mean} = 6' },
      art: beam([4, 6, 8], 6, { lo: 2, hi: 10, pulls: true, title: 'The mean is the balance point', note: '18 ÷ 3 = 6', alt: 'The values 4, 6 and 8 on a beam balanced at 6, with 4 and 8 each 2 away from it' }),
    },
    {
      kind: 'example',
      head: 'Mean of 10, 20, 30',
      body: 'Find the mean of 10, 20 and 30. Add them into one total, then divide by how many values there are.',
      steps: { steps: [
        { tex: '10 + 20 = 30,\\quad 30 + 30 = 60', text: 'Add the values one pair at a time to keep the arithmetic easy. The total of all three values is 60.' },
        { tex: 'n = 3', text: 'Count the values. There are three of them, and the mean always divides by the number of values, not by their size.' },
        { tex: '60 \\div 3 = 20', text: 'Share the total of 60 equally between the three values. Each one gets 20, which is the mean.' },
        { tex: '20 - 10 = 10 \\quad 30 - 20 = 10', text: 'Check: 10 and 30 sit the same distance (10) from 20 on opposite sides, so 20 really is the balance point.' },
      ], answer: '20' },
    },
    {
      kind: 'example',
      head: 'Median of 3, 7, 5',
      body: 'Find the median of 3, 7, 5. The list is out of order, so the first job is to sort it before looking for a middle.',
      steps: { steps: [
        { tex: '3,\\ 5,\\ 7', text: 'Sort the list from smallest to biggest. The median is defined as the middle of the SORTED list, so skipping this step gives a wrong answer.' },
        { tex: 'n = 3', text: 'Count the values. There are three, which is an odd number, so exactly one value sits alone in the middle.' },
        { tex: '\\tfrac{3+1}{2} = 2', text: 'Use the position formula. Slot 2 has one value before it and one after it, so slot 2 is the exact middle.' },
        { tex: '\\text{slot 2} \\to 5', text: 'Read the value in slot 2 of the sorted list. It is 5. The unsorted middle was 7, which is why sorting first matters.' },
      ], answer: '\\text{median} = 5' },
    },
    {
      kind: 'example',
      head: 'Median of 8, 2, 5, 9, 4',
      body: 'Find the median of 8, 2, 5, 9, 4. Sort the numbers, then find the middle slot by crossing off one number from each end.',
      steps: { steps: [
        { tex: '2,\\ 4,\\ 5,\\ 8,\\ 9', text: 'Sort from smallest to biggest first. The middle only means something once the values are in order of size.' },
        { tex: '\\tfrac{5+1}{2} = 3', text: 'There are five values, an odd count, so the median is in slot 3. It leaves two values on each side.' },
        { tex: '\\text{cross off } 2 \\text{ and } 9,\\ \\text{then } 4 \\text{ and } 8', text: 'Check by crossing off one number from each end, twice. Taking away equal amounts from both sides keeps the middle in the middle.' },
        { tex: '5', text: 'Only the 5 is left standing, so it is the middle value. Both methods agree.' },
      ], answer: '\\text{median} = 5' },
      art: row([2, 4, 5, 8, 9], { mid: [2], cross: 2, label: 'median 5', title: 'Cross off one from each end', alt: 'The sorted values 2, 4, 5, 8, 9. First 2 and 9 are crossed off, then 4 and 8, leaving 5' }),
    },
    {
      kind: 'example',
      head: 'Mode of 2, 4, 4, 9',
      body: 'Find the mode of 2, 4, 4, 9. The mode needs no arithmetic: tally how often each value appears and pick the biggest tally.',
      steps: { steps: [
        { tex: '2,\\ 4,\\ 4,\\ 9', text: 'List the values and notice which different numbers appear. The mode is about how often each one shows up, not how big it is.' },
        { tex: '2: 1 \\quad 4: 2 \\quad 9: 1', text: 'Tally each value. The 2 appears once, the 4 appears twice, and the 9 appears once, so only the 4 repeats.' },
        { tex: '2 > 1', text: 'Compare the tallies. Two is bigger than one, so the 4 has the biggest count and no other value ties with it.' },
      ], answer: '\\text{mode} = 4' },
      table: { head: ['value', 'how many times'], rows: [['2', 'once'], ['4', 'twice'], ['9', 'once']], mark: 1, note: 'Tally each value, then take the tallest count. Four wins.' },
    },
    {
      kind: 'example',
      head: 'All three at once: 3, 5, 5, 7',
      body: 'Find the mean, median and mode of 3, 5, 5, 7. Each center uses a different move, so do them one at a time.',
      steps: { steps: [
        { tex: '\\tfrac{3+5+5+7}{4} = \\tfrac{20}{4} = 5', text: 'Mean: add all four values to get 20, then divide by four because there are four values. Sharing 20 four ways gives 5 each.' },
        { tex: '3,\\ 5,\\ 5,\\ 7', text: 'Median: the list is already sorted. With four values, an even count, no single value is alone in the middle.' },
        { tex: '\\tfrac{5+5}{2} = 5', text: 'Median, continued: average the two middle values, 5 and 5. Adding and halving gives the point exactly halfway between them.' },
        { tex: '5 \\text{ appears twice}', text: 'Mode: tally the values. The 5 appears twice and the 3 and 7 appear once each, so 5 is the most frequent value.' },
      ], answer: '\\text{mean} = \\text{median} = \\text{mode} = 5' },
    },
    {
      kind: 'example',
      head: 'Another way: balance the values',
      body: 'Find the mean of 4, 6, 8 by balancing instead of adding. Guess a middle value, then see whether the distances on each side cancel out.',
      steps: { steps: [
        { tex: '\\text{guess } 6', text: 'Pick 6 as a guess because it sits in the middle of the three values. The mean is the balance point, so a good guess is the center.' },
        { tex: '6 - 4 = 2', text: 'Measure the 4: it is 2 below the guess. A value below the balance point pulls the beam down on the left side.' },
        { tex: '8 - 6 = 2', text: 'Measure the 8: it is 2 above the guess. This pulls the beam down on the right side by the same amount.' },
        { tex: '-2 + 0 + 2 = 0', text: 'The pulls are equal and opposite, so they cancel and the beam balances. A guess that balances is the mean.' },
      ], answer: '\\text{mean} = 6' },
    },
    { kind: 'protip', head: 'Cross off from both ends', body: 'To find a median fast, sort the list and cross off one number from EACH end, over and over. If one number is left, it is your median. If two are left, the median is halfway between them.' },
    {
      kind: 'trap',
      head: 'Trap: skipping the sort',
      body: 'The #1 median mistake is grabbing the middle of the UNSORTED list. The median of 3, 7, 5 is 5 — not 7. Always sort from smallest to biggest first, then find the middle.',
      art: beforeAfter([3, 7, 5], { rawMid: [1], rawLabel: '7 is only in the middle by luck', mid: [1], label: 'median 5', caption: 'The middle spot only holds the middle value once the list is in order.', alt: 'The list 3, 7, 5 as given, with 7 in the middle, and the same list sorted as 3, 5, 7, with the median 5 in the middle' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: find the missing value',
      body: 'Five numbers have a mean of 6. Four of them are 3, 5, 8, 6. What is the fifth? Work backwards from the mean to the total.',
      steps: { steps: [
        { tex: '\\text{mean} \\times n = \\text{sum}', text: 'Run the mean formula backwards. The mean is the sum divided by the count, so multiplying the mean by the count gives back the sum.' },
        { tex: '6 \\times 5 = 30', text: 'Apply it: five numbers with a mean of 6 must add to 30. Any list of five numbers with that total has a mean of 6.' },
        { tex: '3 + 5 + 8 + 6 = 22', text: 'Add the four known values. This is how much of the total of 30 is already used up by the numbers we know.' },
        { tex: '30 - 22 = 8', text: 'Subtract to find what is left over. Whatever remains has to be the missing fifth value, or the total would not be 30.' },
      ], answer: '8' },
    },
    {
      kind: 'summary',
      head: 'Three centers, three moves',
      body: 'Mean: add everything, divide by the count. Median: sort first, then take the middle. Mode: spot the value that appears most often. Now you can describe "typical" three different ways!',
      compare: { cols: [{ title: 'Mean', tex: '\\tfrac{\\text{sum}}{n}', lines: ['Add, then divide', 'Every value pulls on it'], tone: 'accent' }, { title: 'Median', tex: '\\text{middle}', lines: ['Sort, then take the middle', 'Ignores how big values are'], tone: 'ok' }, { title: 'Mode', tex: '\\text{most often}', lines: ['Count, then take the tallest', 'Can be a tie, or absent'], tone: 'warn' }], note: 'Three questions about "typical", three different answers.' },
    },
  ],
  '6.SP-2': [
    {
      kind: 'objective',
      head: 'Pick the RIGHT average',
      body: 'You know how to find the mean and the median. Today you will learn when to use each one. One weird value can make the mean tell a fib, and you\'ll learn to catch it.',
      art: beam([2, 3, 4, 20], 7.25, { lo: 0, hi: 22, step: 2, median: 3.5, mark: [20], title: 'One far-off value, two centers', note: 'median 3.5 stays with the crowd', caption: 'The 20 drags the mean up to 7.25. The median still looks typical.', alt: 'The values 2, 3, 4 and 20 on a beam. The mean, 7.25, sits far to the right of the median, 3.5' }),
    },
    {
      kind: 'concept',
      head: 'The mean uses every value',
      body: 'The mean adds up EVERYTHING, so every single value gets a vote. That\'s great when the data is balanced. But it also means one extreme value can drag the whole mean toward it.',
      why: 'The total on top of the fraction includes every value, so changing any one value changes the total and therefore the mean. Replace the 5 in 1, 2, 3, 4, 5 with 50 and the total jumps from 15 to 60, so the mean jumps from 3 to 12.',
      formula: { tex: '\\text{mean} = \\dfrac{x_1 + x_2 + \\cdots + x_n}{n}', note: 'Every single value appears in the top. Change one and the mean moves.', parts: [{ sym: 'x_1 \\ldots x_n', means: 'every value in the set, none left out', tone: 'accent' }, { sym: 'n', means: 'the count you divide the total by', tone: 'ok' }] },
      art: twoPlots([{ name: '1, 2, 3, 4, 5', values: [1, 2, 3, 4, 5], marks: [{ at: 3, label: 'mean 3', color: ROSE }] }, { name: '1, 2, 3, 4, 20', values: [1, 2, 3, 4, 20], marks: [{ at: 6, label: 'mean 6', color: ROSE }] }], { lo: 0, hi: 20, step: 2, title: 'Change one value and the mean moves', alt: 'Two dot plots. For 1, 2, 3, 4, 5 the mean is 3. When the 5 becomes 20 the mean moves to 6' }),
    },
    {
      kind: 'concept',
      head: 'Outliers pull the mean',
      body: 'An OUTLIER is a value far away from all the others — like a 100 sitting next to 2, 3, and 4. Outliers yank the mean toward themselves like a magnet. The mean stops looking "typical".',
      why: 'On a balance beam, a weight far from the center needs only a small amount of mass to tip it, and the mean is the point where the beam balances. A single far-away value acts like a long lever, so the balance point has to slide toward it to stay level.',
      art: beam([2, 3, 4, 100], 27.25, { lo: 0, hi: 100, step: 25, mark: [100], title: 'The 100 is an outlier', note: 'without the 100, the mean is 3', caption: 'Three values sit near 3 and one sits at 100. That one drags the mean to 27.25.', alt: 'The values 2, 3 and 4 bunched near zero and 100 far to the right, with the mean pulled to 27.25' }),
    },
    {
      kind: 'concept',
      head: 'The median stands its ground',
      body: 'The median only cares about the MIDDLE position, not how big the extremes are. An outlier can be 100 or 1,000,000 — the middle value barely moves. That\'s why the median resists outliers.',
      why: 'The median is found by counting positions in the sorted list, and an outlier always sorts to the very end, whether it is 100 or a million. It takes up one slot at the end and nothing else changes, so the middle value is almost untouched.',
      formula: { tex: '\\text{median} = \\text{the value in the middle slot}', note: 'The median asks where a value sits, never how big it is.', parts: [{ sym: '\\text{slot}', means: 'position in the sorted list, not the value', tone: 'accent' }, { sym: '100', means: 'is just "the last one" — its size never enters', tone: 'ok' }] },
      art: row([2, 3, 4, 100], { mid: [1, 2], label: 'halfway: median 3.5', title: 'The median only counts places', caption: 'The 100 is just "the last one." Its size never matters.', alt: 'The sorted values 2, 3, 4, 100 in a row with the two middle values, 3 and 4, marked. The median is 3.5' }),
    },
    {
      kind: 'concept',
      head: 'Lopsided data? Choose median',
      body: 'When data is very lopsided — a few huge values or a few tiny ones — the median usually describes "typical" better. When data is balanced with no outliers, the mean works great. Look at the data BEFORE you pick.',
      why: 'A typical value should look like most of the data. In lopsided data the mean is dragged toward the long tail and ends up in a spot where few values live, while the median stays in the crowd. In balanced data nothing drags it, so the mean and median agree.',
      formula: { tex: '\\text{big gap} \\implies \\text{lopsided}', note: 'A big gap between the mean and the median is a sign of lopsided data.', parts: [{ sym: '\\text{mean}', means: 'gets dragged toward the far-off value', tone: 'bad' }, { sym: '\\text{median}', means: 'only counts positions, so it holds still', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Warm-up: mean of 1, 2, 3, 4, 5',
      body: 'Find the mean of 1, 2, 3, 4, 5 and decide whether it feels typical. Add the values, then divide by how many there are.',
      steps: { steps: [
        { tex: '1+2+3+4+5 = 15', text: 'Add all five values into one total. The mean needs every value included, because each one has a vote in the average.' },
        { tex: 'n = 5', text: 'Count the values: there are five. The total will be shared out among five equal portions, so five is our divisor.' },
        { tex: '15 \\div 5 = 3', text: 'Divide the total by the count. Fifteen shared five ways is 3 each, so the mean is 3.' },
        { tex: '3 - 1 = 2 \\quad 5 - 3 = 2', text: 'Check whether it is typical. The values are spread evenly on both sides of 3, so the mean sits right in the middle of the data.' },
      ], answer: '\\text{mean} = 3' },
      art: piles([1, 2, 3, 4, 5], 3, { note: '15 ÷ 5 = 3', alt: 'Piles of 1, 2, 3, 4 and 5 shared into five equal piles of 3' }),
    },
    {
      kind: 'example',
      head: 'Enter the outlier: 2, 3, 4, 100',
      body: 'Find the mean of 2, 3, 4, 100, then ask whether it describes the data. Notice how far the 100 is from the other three.',
      steps: { steps: [
        { tex: '2 + 3 + 4 + 100 = 109', text: 'Add every value into one total. The 100 goes in just like the others, and it makes the total far bigger than the rest would.' },
        { tex: '109 \\div 4 = 27.25', text: 'Divide by the count of four. Sharing 109 four ways gives 27.25 each, so the mean is 27.25.' },
        { tex: '27.25 > 2,\\ 3,\\ 4', text: 'Compare it with the data. Three of the four values are under 5, so a mean of 27.25 is nowhere near them.' },
        { tex: '100 \\text{ pulled the mean up}', text: 'The outlier 100 dragged the balance point far to the right. The mean is misleading here, since it describes none of the values.' },
      ], answer: '\\text{mean} = 27.25\\ (\\text{misleading})' },
      art: beam([2, 3, 4, 100], 27.25, { lo: 0, hi: 100, step: 25, mark: [100], title: '109 ÷ 4 = 27.25', note: 'nobody in the data is near 27', alt: 'The values 2, 3, 4 and 100 on a beam that balances at the mean, 27.25, far from every value' }),
    },
    {
      kind: 'example',
      head: 'Same data, try the median',
      body: 'Find the median of 2, 3, 4, 100 and compare it with the mean of 27.25. Check whether the list is sorted, then find the middle.',
      steps: { steps: [
        { tex: '2,\\ 3,\\ 4,\\ 100', text: 'Check the order. The list is already sorted from smallest to biggest, so no rearranging is needed before finding the middle.' },
        { tex: 'n = 4', text: 'Count the values. Four is an even count, so there is no single middle value, and two values share the middle.' },
        { tex: '3 \\text{ and } 4', text: 'Pick out the two middle values, the 2nd and 3rd. The 100 is at the end, so its size has no effect here.' },
        { tex: '\\tfrac{3+4}{2} = 3.5', text: 'Average the two middle values: add them and halve. This gives the point halfway between 3 and 4, which is 3.5.' },
      ], answer: '\\text{median} = 3.5' },
    },
    {
      kind: 'example',
      head: 'Salaries: 30, 32, 35, 200',
      body: 'These salaries are in thousands of dollars, and the 200 is an outlier. Which center, the mean or the median, better describes a typical salary?',
      steps: { steps: [
        { tex: '30 + 32 + 35 + 200 = 297', text: 'Start with the mean: add all four salaries. The 200 is included because the mean uses every value.' },
        { tex: '297 \\div 4 = 74.25', text: 'Divide by four to get the mean, 74.25. That is more than double three of the four salaries, so nobody earns near that.' },
        { tex: '\\tfrac{32+35}{2} = 33.5', text: 'Now the median. The list is sorted, the count is even, so average the two middle salaries, 32 and 35, to get 33.5.' },
        { tex: '33.5 \\approx 30,\\ 32,\\ 35', text: 'Compare. The median sits among the ordinary salaries, and the mean was pulled up by the 200, so the median is the honest typical value.' },
      ], answer: '\\text{report the median, } 33.5' },
    },
    {
      kind: 'example',
      head: 'Does the outlier move the median?',
      body: 'Take 4, 4, 10 and then swap the 10 for 1,000. Does the median change? Find it both times and compare.',
      steps: { steps: [
        { tex: '4,\\ 4,\\ 10 \\to \\text{median } 4', text: 'Start with the original list. It is sorted and has three values, so the middle one, slot 2, is 4.' },
        { tex: '4,\\ 4,\\ 1000', text: 'Swap the 10 for 1,000 and keep the list sorted. The big value is still at the end, just far bigger than before.' },
        { tex: '4,\\ 4,\\ 1000 \\to \\text{median } 4', text: 'Find the middle again. Slot 2 still holds 4, because the median reads a position and ignores how large the last value is.' },
        { tex: '4 = 4', text: 'Compare the two medians. They match, even though the extreme value became 100 times bigger. Outliers barely move the median.' },
      ], answer: '\\text{no, the median stays } 4' },
    },
    {
      kind: 'example',
      head: 'Another way: spot the mean–median gap',
      body: 'In 2, 3, 4, 100, is there an outlier? Compare the mean with the median and see how far apart they are.',
      steps: { steps: [
        { tex: '\\text{mean} = \\tfrac{109}{4} = 27.25', text: 'Find the mean first. Adding gives 109 and dividing by four gives 27.25, which uses every value including the big one.' },
        { tex: '\\text{median} = 3.5', text: 'Find the median next. It is the average of the middle two values, 3 and 4, and it only counts positions.' },
        { tex: '27.25 - 3.5 = 23.75', text: 'Subtract to measure the gap. A huge gap means something far away is dragging the mean but not the median.' },
        { tex: '\\text{gap} \\Rightarrow \\text{outlier}', text: 'Conclude that the 100 is an outlier. Compare with 1, 2, 3, 4, 5, where mean and median are both 3 and nothing is pulling.' },
      ], answer: '\\text{yes, the 100 is an outlier}' },
      table: { head: ['data', 'mean', 'median', 'verdict'], rows: [['1, 2, 3, 4, 5', '3', '3', 'balanced'], ['2, 3, 4, 100', '27.25', '3.5', 'lopsided']], mark: 1, note: 'When the mean runs far ahead of the median, something is pulling it.' },
    },
    { kind: 'protip', head: 'Scan for weirdos first', body: 'Before choosing a center, scan the data for any value far from the pack. See one? Lean toward the median. See a nice balanced spread? The mean is safe. Ten seconds of scanning saves a misleading answer.' },
    {
      kind: 'trap',
      head: 'Trap: trusting the mean blindly',
      body: 'One huge value can make the mean misleading. Here the mean salary is about 74 thousand, but most people earn near 32. Scan for outliers before you report a mean. If the mean doesn\'t look like any of the data, something pulled it.',
      art: beam([30, 32, 35, 200], 74.25, { lo: 0, hi: 200, step: 50, mark: [200], median: 33.5, title: 'Salaries: 30, 32, 35 and 200 thousand', caption: 'Three of the four people earn about 33 thousand. The mean describes none of them.', alt: 'Salaries of 30, 32, 35 and 200 thousand on a beam. The mean is 74.25 and the median is 33.5' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: an outlier’s pull',
      body: 'Data 10, 12, 14, 16 gets a new value, 100. How do the mean and median change? Find both before and after, then compare the changes.',
      steps: { steps: [
        { tex: '\\text{mean} = \\tfrac{52}{4} = 13,\\ \\text{median} = \\tfrac{12+14}{2} = 13', text: 'Before: the values add to 52, so the mean is 13. The middle two are 12 and 14, so the median is also 13.' },
        { tex: '10,\\ 12,\\ 14,\\ 16,\\ 100', text: 'Add the 100 to the list. It sorts to the end, and now there are five values, an odd count, so one value is in the middle.' },
        { tex: '\\text{mean} = \\tfrac{152}{5} = 30.4', text: 'After, the mean: the total grows from 52 to 152, and we divide by five. The mean leaps from 13 to 30.4, a jump of 17.4.' },
        { tex: '\\text{median} = 14', text: 'After, the median: slot 3 of the five sorted values is 14. It only moved from 13 to 14, a change of just 1.' },
      ], answer: '\\text{mean: } 13 \\to 30.4;\\ \\text{median: } 13 \\to 14' },
    },
    {
      kind: 'summary',
      head: 'Match the center to the data',
      body: 'The mean uses every value, so outliers drag it around. The median is the middle and stands firm. Lopsided data or outliers → median. Balanced data → mean. Always peek at the data before you pick!',
      compare: { cols: [{ title: 'Use the mean', tex: '\\text{balanced data}', lines: ['No far-off values', 'Uses every number'], tone: 'ok' }, { title: 'Use the median', tex: '\\text{lopsided data}', lines: ['An outlier is present', 'Describes a typical case'], tone: 'accent' }], note: 'A five-second scan for outliers decides which center you report.' },
    },
  ],
  '6.SP-3': [
    {
      kind: 'objective',
      head: 'Measure the spread',
      body: 'Center tells you what\'s typical — SPREAD tells you how scattered the data is. Today you will measure spread three ways: range, IQR, and MAD. Two classes can have the same average but totally different spreads!',
      art: twoPlots([{ name: 'Class A', values: [3, 4, 4, 4, 5], span: 'close together' }, { name: 'Class B', values: [1, 2, 4, 6, 7], span: 'spread out' }], { lo: 0, hi: 8, title: 'Both classes have a mean of 4', caption: 'The center is the same. The spread is not.', alt: 'Two dot plots with mean 4. Class A has 3, 4, 4, 4, 5 close together. Class B has 1, 2, 4, 6, 7 spread out' }),
    },
    {
      kind: 'concept',
      head: 'Range: max minus min',
      body: 'The RANGE is the simplest spread: biggest value minus smallest value. Range = maximum − minimum. A big range means the data stretches far; a range of 0 means every value is identical.',
      why: 'On a number line, subtracting two numbers gives the distance between them, so max minus min is the length of the stretch the data covers. If every value is the same the stretch has no length, so the range is 0. Only two values are used, so one extreme value changes it a lot.',
      formula: { tex: '\\text{range} = \\text{max} - \\text{min}', note: 'The full width of the data, end to end.', parts: [{ sym: '\\text{max}', means: 'the largest value in the whole set', tone: 'accent' }, { sym: '\\text{min}', means: 'the smallest value in the whole set', tone: 'ok' }] },
      art: dots([2, 5, 6, 9], { lo: 0, hi: 10, mark: [2, 9], span: { from: 2, to: 9, label: 'range 9 − 2 = 7' }, title: 'From the smallest to the largest', caption: 'Only the two ends count. The values in between do not change the range.', alt: 'A dot plot of 2, 5, 6, 9 with a bracket from 2 to 9 showing a range of 7' }),
    },
    {
      kind: 'concept',
      head: 'IQR: spread of the middle half',
      body: 'Sort the data and cut it in half. Q1 is the middle of the bottom half. Q3 is the middle of the top half. IQR = Q3 − Q1. It is the width of the MIDDLE HALF, so one far-off value can\'t stretch it.',
      why: 'Cutting the sorted data at the median, then cutting each half at its own middle, makes four groups with equal numbers of values. The middle two groups are half the data. Extreme values live in the outer groups, so they cannot stretch the IQR. With an odd count, leave the median out of both halves.',
      formula: { tex: '\\text{IQR} = Q_3 - Q_1', note: 'The distance from Q1 up to Q3: how wide the middle half is.', parts: [{ sym: 'Q_1', means: 'the quarter mark, with 25% of data below it', tone: 'accent' }, { sym: 'Q_3', means: 'the three-quarter mark, 75% of data below it', tone: 'ok' }] },
      art: quarters([2, 3, 5, 6, 8, 9, 11, 12], [4, 7, 10], { title: 'Four equal groups of values', caption: 'Q1 is halfway between 3 and 5. Q3 is halfway between 9 and 11. The IQR is 6.', alt: 'The sorted values 2, 3, 5, 6, 8, 9, 11, 12 cut into four groups of two at Q1 = 4, median 7 and Q3 = 10, with the middle half bracketed as 6 wide' }),
    },
    {
      kind: 'concept',
      head: 'MAD: average distance from the mean',
      body: 'MAD stands for Mean Absolute Deviation. The idea is simple: find the mean, measure how far each value sits from it, then average those distances. A big MAD means values wander far from the mean.',
      why: 'If you averaged the plain differences from the mean, the negatives from values below it would cancel the positives from values above it, and you would always get exactly 0. Absolute value turns every difference into a positive distance, so they add up instead of canceling.',
      formula: { tex: '\\text{MAD} = \\dfrac{\\text{all the distances added}}{\\text{how many values}}', note: 'Ask every value the same question: how far from home are you?', parts: [{ sym: '\\text{distance}', means: 'how far one value is from the mean, never negative', tone: 'accent' }, { sym: '\\text{how many}', means: 'one distance for each value in the data', tone: 'ok' }] },
      art: distances([2, 3, 5, 6], 4, { lo: 0, hi: 8, title: 'How far is each value from the mean?', note: '(2 + 1 + 1 + 2) ÷ 4 = 1.5', caption: 'On average, a value is 1.5 away from the mean. That is the MAD.', alt: 'The values 2, 3, 5 and 6 with bars showing their distances 2, 1, 1 and 2 from the mean, 4' }),
    },
    {
      kind: 'example',
      head: 'Range of 5, 9, 12, 20',
      body: 'Find the range of 5, 9, 12, 20. Spot the largest and smallest values, then subtract to measure the full width of the data.',
      steps: { steps: [
        { tex: '\\text{max} = 20', text: 'Find the largest value. The range measures the whole stretch of the data, and the top of that stretch is the maximum.' },
        { tex: '\\text{min} = 5', text: 'Find the smallest value. This is the bottom of the stretch, so together with the maximum it marks both ends.' },
        { tex: '20 - 5 = 15', text: 'Subtract the minimum from the maximum. On a number line, that subtraction is the distance from one end of the data to the other.' },
      ], answer: '\\text{range} = 15' },
      art: dots([5, 9, 12, 20], { lo: 0, hi: 24, step: 4, mark: [5, 20], span: { from: 5, to: 20, label: '20 − 5 = 15' }, alt: 'A dot plot of 5, 9, 12, 20 with a bracket from 5 to 20 showing a range of 15' }),
    },
    {
      kind: 'example',
      head: 'Range of 14, 6, 22, 9',
      body: 'Find the range of 14, 6, 22, 9. The list is out of order, so scan carefully for the largest and the smallest.',
      steps: { steps: [
        { tex: '\\text{max} = 22', text: 'Scan the whole list for the biggest value, not just the last one. The list is unsorted, so the largest is not at the end.' },
        { tex: '\\text{min} = 6', text: 'Scan again for the smallest value. It is also not at the front, which is why a careful scan matters with unsorted data.' },
        { tex: '22 - 6 = 16', text: 'Subtract the minimum from the maximum. Always put the bigger number first so the distance comes out positive.' },
      ], answer: '\\text{range} = 16' },
    },
    {
      kind: 'example',
      head: 'Range of 3, 3, 3',
      body: 'Find the range of 3, 3, 3. Every value looks the same here, so think about what that means for the spread.',
      steps: { steps: [
        { tex: '\\text{max} = 3', text: 'Find the largest value. Every value equals 3, so the biggest one is 3, the same as all the others.' },
        { tex: '\\text{min} = 3', text: 'Find the smallest value. It is also 3, because there is no value lower than the rest in this data set.' },
        { tex: '3 - 3 = 0', text: 'Subtract. The two ends of the data are at the same spot, so the stretch between them has no length at all.' },
      ], answer: '\\text{range} = 0\\ (\\text{no spread})' },
    },
    {
      kind: 'example',
      head: 'One distance from the mean',
      body: 'The data 2, 4, 6 has a mean we need first. Then find how far the value 6 sits from that mean, since distances are the building blocks of MAD.',
      steps: { steps: [
        { tex: '2 + 4 + 6 = 12', text: 'Add the values to start finding the mean. We need the center before we can measure how far anything is from it.' },
        { tex: '12 \\div 3 = 4', text: 'Divide by the count of three. The mean is 4, which is the balance point every distance will be measured from.' },
        { tex: '|6 - 4| = 2', text: 'Subtract the mean from 6 and take the absolute value. The value 6 sits 2 units from the mean, and distances are never negative.' },
      ], answer: '\\text{distance} = 2' },
    },
    {
      kind: 'example',
      head: 'Full MAD of 2, 4, 6',
      body: 'Find the MAD of 2, 4, 6. Find the mean, measure every value\'s distance from it, then average those distances.',
      steps: { steps: [
        { tex: '\\text{mean} = \\tfrac{2+4+6}{3} = 4', text: 'Find the mean first. MAD measures how far each value is from the center, so we need the center before anything else.' },
        { tex: '\\text{distances: } 2,\\ 0,\\ 2', text: 'Measure from the mean, 4. The 2 is 2 away, the 4 is 0 away and the 6 is 2 away. A distance is never negative, so they cannot cancel.' },
        { tex: '2 + 0 + 2 = 4', text: 'Add the three distances into one total. This is the combined amount the values wander away from the mean.' },
        { tex: '4 \\div 3 \\approx 1.33', text: 'Divide by the count of three to get the average distance. Rounded to two decimals, values are about 1.33 from the mean.' },
      ], answer: '\\text{MAD} \\approx 1.33' },
      art: distances([2, 4, 6], 4, { lo: 0, hi: 8, note: '(2 + 0 + 2) ÷ 3 ≈ 1.33', alt: 'The values 2, 4 and 6 with bars showing their distances 2, 0 and 2 from the mean, 4' }),
    },
    {
      kind: 'example',
      head: 'IQR of 1, 3, 5, 7, 9, 11, 13, 15',
      body: 'Find the IQR of 1, 3, 5, 7, 9, 11, 13, 15. Split the sorted list into a bottom half and a top half, find the middle of each, and subtract.',
      steps: { steps: [
        { tex: '1,\\ 3,\\ 5,\\ 7 \\mid 9,\\ 11,\\ 13,\\ 15', text: 'The list is already sorted with eight values. Split it down the middle into two halves of four, since quartiles are middles of halves.' },
        { tex: 'Q_1 = \\tfrac{3+5}{2} = 4', text: 'Find the middle of the bottom half. It has four values, an even count, so average the middle two, 3 and 5, to get Q1 = 4.' },
        { tex: 'Q_3 = \\tfrac{11+13}{2} = 12', text: 'Find the middle of the top half the same way. Averaging the middle two, 11 and 13, gives Q3 = 12.' },
        { tex: '12 - 4 = 8', text: 'Subtract Q1 from Q3. That is the width of the box, the stretch that holds the middle half of the data.' },
      ], answer: '\\text{IQR} = 8' },
      art: quarters([1, 3, 5, 7, 9, 11, 13, 15], [4, 8, 12], { title: 'Cut in half, then cut each half', alt: 'The values 1, 3, 5, 7, 9, 11, 13, 15 cut at Q1 = 4, median 8 and Q3 = 12, with the middle half bracketed as 8 wide' }),
    },
    {
      kind: 'example',
      head: 'Another way: read range off a dot plot',
      body: 'A dot plot has dots at 3, 3, 5, 8, 8. Find the range by reading the ends of the plot instead of listing every value.',
      steps: { steps: [
        { tex: '\\text{leftmost dot} = 3', text: 'Look at the far left end of the plot. The leftmost dot is the smallest value in the data, the minimum.' },
        { tex: '\\text{rightmost dot} = 8', text: 'Look at the far right end. The rightmost dot is the largest value, the maximum, and the dots in between do not matter.' },
        { tex: '8 - 3 = 5', text: 'Subtract the left end from the right end. That is the width of the whole plot, which is the range.' },
      ], answer: '\\text{range} = 5' },
      art: dots([3, 3, 5, 8, 8], { lo: 0, hi: 10, mark: [3, 8], span: { from: 3, to: 8, label: '8 − 3 = 5' }, title: 'First dot, last dot', caption: 'The range is the width of the whole plot.', alt: 'A dot plot of 3, 3, 5, 8, 8 with a bracket from the first dot at 3 to the last dot at 8' }),
    },
    {
      kind: 'protip',
      head: 'Same center, different spread',
      body: 'The sets 4, 5, 6 and 0, 5, 10 BOTH have mean 5 — but the first has range 2 and the second has range 10. Spread is the story the center can\'t tell. Report both and you\'ve painted the full picture.',
      art: twoPlots([{ name: '4, 5, 6', values: [4, 5, 6], span: 'range 2' }, { name: '0, 5, 10', values: [0, 5, 10], span: 'range 10' }], { lo: 0, hi: 10, title: 'Both have mean 5', caption: 'Same center, very different spread.', alt: 'Two dot plots with mean 5. The values 4, 5, 6 have range 2 and the values 0, 5, 10 have range 10' }),
    },
    {
      kind: 'trap',
      head: 'Trap: mixing up center and spread',
      body: 'Center and spread answer DIFFERENT questions. "What\'s typical?" wants a center (mean or median). "How scattered is it?" wants a spread (range, IQR, or MAD). Read the question twice before deciding which one it\'s asking for.',
      compare: { cols: [{ title: 'Center', tex: '\\text{mean, median}', lines: ['Where the data sits', 'One typical value'], tone: 'accent' }, { title: 'Spread', tex: '\\text{range, IQR, MAD}', lines: ['How scattered it is', 'A width, not a location'], tone: 'warn' }], note: 'Two data sets can share a center and still look nothing alike.' },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: mean absolute deviation',
      body: 'Find the MAD of 3, 6, 7, 8. Start with the mean, then find each distance from it and average them.',
      steps: { steps: [
        { tex: '\\text{mean} = \\tfrac{3+6+7+8}{4} = \\tfrac{24}{4} = 6', text: 'Find the mean: the values add to 24 and there are four of them, so the mean is 6. Every distance is measured from this number.' },
        { tex: '|3-6| = 3,\\ |6-6| = 0,\\ |7-6| = 1,\\ |8-6| = 2', text: 'Find each value\'s distance from 6 using absolute value, so each distance is positive whether the value is below or above the mean.' },
        { tex: '3 + 0 + 1 + 2 = 6', text: 'Add the four distances together. This is the total amount the values wander away from the mean.' },
        { tex: '6 \\div 4 = 1.5', text: 'Divide by the count of four to average the distances. On average each value sits 1.5 units from the mean.' },
      ], answer: '\\text{MAD} = 1.5' },
    },
    {
      kind: 'summary',
      head: 'Three rulers for scatter',
      body: 'Range = max − min: quick but sensitive to extremes. IQR = Q3 − Q1: the spread of the middle half, tough against outliers. MAD = the average distance from the mean. Spread plus center tells the whole data story!',
      table: { head: ['ruler', 'what it measures', 'affected by outliers?'], rows: [['range', 'the whole width', 'very much'], ['IQR', 'the middle half', 'hardly at all'], ['MAD', 'average distance', 'somewhat']], mark: 1, note: 'Pick the ruler that matches how much you trust the extremes.' },
    },
  ],
  '6.SP-4': [
    {
      kind: 'objective',
      head: 'Read data pictures',
      body: 'Today you will read the three big data displays: dot plots, histograms, and box plots. Each one turns a pile of numbers into a picture you can read at a glance. Learn the code and the pictures start talking.',
      art: panels([{ name: 'Dot plot', sub: 'every value', color: AMB, draw: miniDots([1, 3, 4, 2, 1], AMB) }, { name: 'Histogram', sub: 'groups of values', color: SKY, draw: miniBars([2, 5, 4, 1], SKY, 0) }, { name: 'Box plot', sub: 'five numbers', color: EMR, draw: miniBox(EMR) }], { title: 'Three pictures of data', caption: 'Each picture answers a different question.', alt: 'A small dot plot, a small histogram and a small box plot side by side' }),
    },
    {
      kind: 'concept',
      head: 'Dot plot: one dot per value',
      body: 'A DOT PLOT puts one dot above the number line for each data value. Here four dots sit above 3, so the value 3 showed up four times. Tall stacks show the popular values instantly.',
      why: 'A dot plot gives every data value its own dot, so nothing is combined or lost. Counting dots therefore counts values, and a stack is just a tally drawn upright. Because it sits on a number line, the leftmost and rightmost dots also show the smallest and largest values.',
      formula: { tex: '\\text{total values} = \\text{total dots}', note: 'Nothing is summarized away — every data point is still visible.', parts: [{ sym: '\\text{one dot}', means: 'exactly one value from the data set', tone: 'accent' }, { sym: '\\text{stack height}', means: 'how many times that value occurred', tone: 'ok' }] },
      art: dots([1, 2, 2, 3, 3, 3, 3, 4, 4, 5], { lo: 0, hi: 6, mark: [3], point: { at: 3, label: 'four 3s' }, title: 'One dot for every value', caption: 'Ten dots means ten values. Every single value is still visible.', alt: 'A dot plot with one dot at 1, two at 2, four at 3, two at 4 and one at 5' }),
    },
    {
      kind: 'concept',
      head: 'Histogram: bars over ranges',
      body: 'A HISTOGRAM groups data into equal-sized ranges (like 0–9, 10–19, 20–29) and draws a bar for each. Bar height = how many values landed in that range. The bars TOUCH — no gaps — because the ranges connect end to end.',
      why: 'With a lot of data there are too many values for one dot each, so we group them into equal-width intervals and record only how many land in each. The bars touch because one interval ends exactly where the next begins. The price is that the exact values inside a bar are hidden.',
      formula: { tex: '\\text{bar height} = \\text{count in that interval}', note: 'Bars touch because the intervals they cover touch.', parts: [{ sym: '\\text{interval}', means: 'a range of values, like 10 to 19', tone: 'accent' }, { sym: '\\text{height}', means: 'how many values landed in that range', tone: 'ok' }] },
      art: hist(['0–9', '10–19', '20–29', '30–39'], [4, 9, 6, 2], { step: 3, title: 'Bars touch because the ranges touch', caption: 'Each bar covers a range, and its height is how many values landed there.', alt: 'A histogram with bars of height 4, 9, 6 and 2 over the ranges 0 to 9, 10 to 19, 20 to 29 and 30 to 39' }),
    },
    {
      kind: 'concept',
      head: 'Box plot: five-number snapshot',
      body: 'A BOX PLOT draws a box from the lower quartile (Q1) to the upper quartile (Q3) — that box holds the middle half of the data. The line INSIDE the box marks the median. Whiskers stretch out to the minimum and maximum.',
      why: 'Sorting the data and cutting it into four groups with equal numbers of values takes three cut points: Q1, the median and Q3. Add the minimum and maximum and you have five numbers. The box covers the middle two groups, so half the data is inside it however wide it looks.',
      formula: { tex: '\\text{min},\\ Q_1,\\ \\text{median},\\ Q_3,\\ \\text{max}', note: 'Five numbers, left to right, and the box holds the middle half.', parts: [{ sym: '\\text{box}', means: 'spans Q1 to Q3, the middle 50% of values', tone: 'accent' }, { sym: '\\text{whiskers}', means: 'reach out to the smallest and largest', tone: 'ok' }] },
      art: boxPlot([2, 5, 8, 12, 18], 0, 20, { step: 4, title: 'Five numbers tell the whole story', caption: 'Min, Q1, median, Q3, max — the box holds the middle half and the whiskers reach the extremes.' }),
    },
    {
      kind: 'example',
      head: 'Count the dots',
      body: 'A dot plot has 4 dots stacked above the 3. How many data values equal 3? Count the dots in that one stack.',
      steps: { steps: [
        { tex: '\\text{find } 3 \\text{ on the line}', text: 'Locate the number 3 on the number line. Each value in the data sits directly above its own number, so that is where to look.' },
        { tex: '\\text{count the stack: } 4', text: 'Count the dots stacked straight above the 3, one by one. Count dots rather than judging the height by eye, so you do not slip.' },
        { tex: '1 \\text{ dot} = 1 \\text{ value}', text: 'Remember that each dot stands for exactly one data value. So the number of dots in a stack is the number of values at that spot.' },
      ], answer: '4 \\text{ values equal } 3' },
      art: dots([1, 1, 2, 3, 3, 3, 3, 4, 4, 5], { lo: 0, hi: 6, mark: [3], title: 'Count the stack above 3', alt: 'A dot plot with four dots stacked above the 3' }),
    },
    {
      kind: 'example',
      head: 'More dots',
      body: 'A dot plot shows 2 dots above 1, 5 dots above 2, and 3 dots above 3. How many values are in the data set altogether?',
      steps: { steps: [
        { tex: '2,\\ 5,\\ 3', text: 'Read the height of each stack: two dots over 1, five over 2, and three over 3. Each stack counts how many values sit at that number.' },
        { tex: '2 + 5 + 3', text: 'Add the stacks together. Every data value is exactly one dot, so the total number of values is the total of all the stack heights.' },
        { tex: '= 10', text: 'The sum is 10, so the data set holds ten values. No dot is counted twice, because each value gets one dot in one stack.' },
      ], answer: '10 \\text{ values}' },
    },
    {
      kind: 'example',
      head: 'The line inside the box',
      body: 'On a box plot, what does the line inside the box show? Think about what the box and its quartile edges represent.',
      steps: { steps: [
        { tex: '\\text{box: } Q_1 \\text{ to } Q_3', text: 'The box runs from the lower quartile to the upper quartile, so the whole box holds the middle half of the sorted data.' },
        { tex: '\\text{line splits the data in half}', text: 'A line inside the box cuts the sorted data into a lower half and an upper half, with equal numbers of values on each side.' },
        { tex: '\\text{half below} \\mid \\text{half above}', text: 'A value with half the data below it and half above it is the middle value of the sorted list. That is the definition of the median.' },
      ], answer: '\\text{the median}' },
    },
    {
      kind: 'example',
      head: 'Do histogram bars touch?',
      body: 'Do the bars of a histogram touch each other, or are there gaps between them? Look at what the ranges 0–9 and 10–19 have in common.',
      steps: { steps: [
        { tex: '0\\text{–}9,\\ 10\\text{–}19', text: 'List two neighboring intervals. A histogram cuts the number line into equal ranges that sit one right after another.' },
        { tex: '9 \\to 10', text: 'The first range ends at 9 and the next begins at 10. No whole number is left out between them, so there is no gap in the data.' },
        { tex: '\\text{no gap in ranges} \\Rightarrow \\text{no gap in bars}', text: 'Bars are drawn over their ranges, so ranges that connect give bars that stand shoulder to shoulder.' },
      ], answer: '\\text{yes, the bars touch}' },
    },
    {
      kind: 'example',
      head: 'Read a histogram bar',
      body: 'A histogram has bars over 0–4, 5–9, 10–14 and 15–19. How many data values fall in the range 5–9? Find that bar and read its height.',
      steps: { steps: [
        { tex: '\\text{find the bar for } 5\\text{–}9', text: 'Look along the bottom axis for the interval the question asks about. The marked bar is the one over 5–9.' },
        { tex: '\\text{follow the top across}', text: 'From the top of that bar, trace straight across to the count axis on the side. This is how a height is read.' },
        { tex: '\\text{height} = 7', text: 'The bar reaches 7. On a histogram, height is the count of values in that interval, so seven values landed in 5–9.' },
      ], answer: '7 \\text{ values}' },
      art: hist(['0–4', '5–9', '10–14', '15–19'], [3, 7, 5, 1], { step: 2, mark: 1, title: 'Follow the top across to the count', alt: 'A histogram whose bar over 5 to 9 is marked, with a dashed guide from its top to 7 on the count axis' }),
    },
    {
      kind: 'example',
      head: 'Which display shows quartiles?',
      body: 'Question: box plot or bar graph — which one shows the median and quartiles? Think about what each display is built from.',
      steps: { steps: [
        { tex: '\\text{bar graph} \\to \\text{categories}', text: 'A bar graph compares separate categories, such as pizza and tacos. Its bars say how big each group is, not where values sit in order.' },
        { tex: '\\text{box plot} \\to Q_1,\\ \\text{median},\\ Q_3', text: 'A box plot is drawn from the five-number summary: minimum, Q1, median, Q3 and maximum. The quartiles are what it is made of.' },
        { tex: '\\text{quartiles need ordered data}', text: 'Quartiles come from sorting numbers and cutting them into quarters. Only a display of ordered numbers, like the box plot, can show them.' },
      ], answer: '\\text{the box plot}' },
    },
    {
      kind: 'example',
      head: 'Another way: total from the bars',
      body: 'A histogram has bars with heights 4, 6, and 2. How many data values are there in total? Add up the heights of the bars.',
      steps: { steps: [
        { tex: '\\text{heights: } 4,\\ 6,\\ 2', text: 'Read the height of each bar. In a histogram each height is the count of values in that bar\'s interval.' },
        { tex: '4 + 6 = 10', text: 'Add the first two counts. The intervals do not overlap, so no value is counted in two bars at once.' },
        { tex: '10 + 2 = 12', text: 'Add the last count. Because every value lands in exactly one bar, the sum of all heights is the whole size of the data set.' },
      ], answer: '12 \\text{ values}' },
    },
    {
      kind: 'protip',
      head: 'Match the display to the job',
      body: 'Want to see every single value? Dot plot. Have tons of data to squeeze into ranges? Histogram. Want the median and spread in one glance? Box plot. Pick the picture that answers your question fastest.',
      table: { head: ['question', 'best display'], rows: [['what was every value?', 'dot plot'], ['how many in each range?', 'histogram'], ['where are the quartiles?', 'box plot']], mark: 2, note: 'Each picture was built to answer a different question.' },
    },
    {
      kind: 'trap',
      head: 'Trap: histogram vs bar graph',
      body: 'They look alike, but they do different jobs. A histogram groups numbers into equal ranges, so its bars touch. A bar graph shows separate categories, like pizza and tacos, with gaps between bars. Check the bottom axis before you answer.',
      compare: { cols: [{ title: 'Histogram', tex: '\\text{numeric ranges}', lines: ['Bars touch', 'Order is fixed'], tone: 'accent' }, { title: 'Bar graph', tex: '\\text{categories}', lines: ['Bars have gaps', 'Order can change'], tone: 'warn' }], note: 'Touching bars mean the axis is a number line, not a list of names.' },
      art: panels([{ name: 'Histogram', sub: 'ranges: 0–9, 10–19, ...', color: SKY, draw: miniBars([5, 8, 4, 3], SKY, 0) }, { name: 'Bar graph', sub: 'names: pizza, tacos, ...', color: AMB, draw: miniBars([6, 8, 3, 5], AMB, 16) }], { title: 'Look at what is along the bottom', caption: 'Number ranges touch. Separate names have gaps.', alt: 'A histogram with touching bars beside a bar graph with gaps between its bars' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: median from a dot plot',
      body: 'A dot plot has 2 dots at 1, 3 dots at 2, and 1 dot at 4. Find the median. Turn the dots back into a sorted list first.',
      steps: { steps: [
        { tex: '2 + 3 + 1 = 6', text: 'Count the dots to find how many values there are. Each dot is one value, so the plot holds six values.' },
        { tex: '1,\\ 1,\\ 2,\\ 2,\\ 2,\\ 4', text: 'Write the values out in order. Reading the dots left to right sorts them automatically, so each stack becomes repeated numbers.' },
        { tex: 'n = 6 \\text{ is even}', text: 'Six is an even count, so there is no single middle value. The 3rd and 4th values share the middle.' },
        { tex: '\\tfrac{2+2}{2} = 2', text: 'Average the two middle values, which are both 2. Adding and halving two equal numbers gives that same number.' },
      ], answer: '\\text{median} = 2' },
    },
    { kind: 'summary', head: 'Three pictures, one skill', body: 'Dot plot: one dot per value — count the dots. Histogram: touching bars over equal ranges — bar height is the count. Box plot: box from Q1 to Q3 with the median line inside. Now data pictures read like comic strips!' },
  ],
  '6.SP-5': [
    {
      kind: 'objective',
      head: 'Tell the data\'s story',
      body: 'Numbers alone don\'t explain much — today you will DESCRIBE a distribution in words. You\'ll cover its center, its spread, and its shape, and call out anything unusual. It\'s like being a sports announcer for data.',
      art: dots([10, 15, 15, 20, 20, 20, 25, 25, 30, 60], { lo: 0, hi: 70, step: 10, mark: [60], point: { at: 20, label: 'most near 20' }, span: { from: 10, to: 60, label: 'range 60 − 10 = 50' }, title: 'Minutes of homework', caption: 'Center near 20, a wide range, a long tail to the right and one outlier at 60.', alt: 'A dot plot of homework minutes, most near 20 minutes, with one far-off dot at 60 and a range of 50' }),
    },
    {
      kind: 'concept',
      head: 'The big three: center, spread, shape',
      body: 'A good description hits three things. CENTER: what\'s a typical value? SPREAD: are the values bunched tight or scattered wide? SHAPE: is the data symmetric, or does it lean with a long tail on one side?',
      why: 'One number cannot say everything, because two classes can share a center and still look nothing alike. Spread tells how far values wander from the center, and shape tells where they pile up and which way they trail off. Together, the three let a listener picture the data without seeing it.',
      formula: { tex: '\\text{description} = \\text{center} + \\text{spread} + \\text{shape}', note: 'One number is never a description. A real answer names all three.', parts: [{ sym: '\\text{center}', means: 'what counts as typical for this data', tone: 'accent' }, { sym: '\\text{spread}', means: 'how scattered the values are', tone: 'ok' }, { sym: '\\text{shape}', means: 'symmetric, skewed, clustered or gappy', tone: 'warn' }] },
      art: dots([1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 6, 6, 7], { lo: 0, hi: 8, point: { at: 4, label: 'center 4' }, span: { from: 1, to: 7, label: 'spread: range 6' }, title: 'Shape: both sides match', caption: 'The peak shows the center, the ends show the spread, and the outline shows the shape.', alt: 'A symmetric dot plot from 1 to 7 with its peak at 4, center marked at 4 and a range of 6' }),
    },
    {
      kind: 'concept',
      head: 'Name the shape',
      body: 'A long tail stretching right means the data is SKEWED RIGHT. A tail stretching left means SKEWED LEFT. If both sides mirror each other like a butterfly, it is SYMMETRIC. The tail names the skew, not the pile.',
      why: 'The tail is the thin stretch of values trailing off to one side, so it shows which direction the data is being pulled. This matches how the mean behaves, since the mean is dragged toward the tail. A tail pointing right usually means the mean sits to the right of the median.',
      formula: { tex: '\\text{skew direction} = \\text{where the tail points}', note: 'Not where the pile is — where the long thin tail stretches away to.', parts: [{ sym: '\\text{tail right}', means: 'called skewed right, pile sits on the left', tone: 'accent' }, { sym: '\\text{tail left}', means: 'called skewed left, pile sits on the right', tone: 'ok' }] },
      art: panels([{ name: 'Skewed left', sub: 'tail points left', color: SKY, draw: miniDots([1, 1, 1, 2, 4, 6], SKY, 'left') }, { name: 'Symmetric', sub: 'both sides match', color: EMR, draw: miniDots([1, 3, 6, 3, 1], EMR) }, { name: 'Skewed right', sub: 'tail points right', color: AMB, draw: miniDots([6, 4, 2, 1, 1, 1], AMB, 'right') }], { title: 'The tail gives the shape its name', alt: 'Three small dot plots: one with a tail to the left, one with matching sides and one with a tail to the right' }),
    },
    {
      kind: 'concept',
      head: 'Spot outliers and clusters',
      body: 'An OUTLIER is a lone value sitting far from the crowd. A CLUSTER is a bunch of values huddled together. Both are worth mentioning — they often reveal the most interesting part of the story.',
      why: 'Values packed close together hint at a shared cause, like most students studying the same amount. A lone value far from everyone hints that something different happened, such as a special case or a typo. These matter because they change which center and spread you can trust.',
      formula: { tex: '\\text{outlier} \\approx \\text{far from every neighbor}', note: 'A cluster huddles together; an outlier stands well away from all of them.', parts: [{ sym: '\\text{cluster}', means: 'a group of values packed close together', tone: 'accent' }, { sym: '\\text{gap}', means: 'empty space separating an outlier from the rest', tone: 'warn' }] },
      art: dots([1, 1, 2, 2, 2, 3, 3, 12], { lo: 0, hi: 13, mark: [12], span: { from: 3, to: 12, label: 'a big gap' }, title: 'A cluster on the left, an outlier at 12', caption: 'Seven values huddle from 1 to 3. The 12 stands alone.', alt: 'A dot plot with seven dots from 1 to 3 and one far-off dot at 12, with the gap between them bracketed' }),
    },
    {
      kind: 'concept',
      head: 'Answer the actual question',
      body: 'A description should connect back to the real-world question. "Test scores cluster near 80" means most students did well. Data always comes FROM somewhere — say what your numbers mean there.',
      why: 'Numbers are measurements of something real, like minutes, dollars or points. A center of 80 only helps once the reader knows it describes test scores and what that says about the class. Tying the numbers back to the question shows your answer is about the problem, not just arithmetic.',
    },
    {
      kind: 'example',
      head: 'Name that lonely value',
      body: 'Test scores cluster near 80, but one score is 30. What do we call the 30? Think about where it sits compared with the crowd.',
      steps: { steps: [
        { tex: '\\text{cluster near } 80', text: 'Find where most of the data lives. The scores huddle around 80, which gives us the crowd to compare the 30 against.' },
        { tex: '80 - 30 = 50', text: 'Measure how far the 30 is from the crowd. It is about 50 points lower, which is much farther than the other scores are from each other.' },
        { tex: '\\text{far from every other value}', text: 'A value that sits well away from all the others, with an empty gap between it and the pack, is the definition of an outlier.' },
      ], answer: '\\text{an outlier}' },
      art: dots([30, 75, 75, 80, 80, 80, 80, 85, 85], { lo: 20, hi: 100, step: 10, mark: [30], span: { from: 30, to: 80, label: '50 points away' }, alt: 'Test scores clustered near 80 with one lonely score at 30, 50 points away' }),
    },
    {
      kind: 'example',
      head: 'Name that shape',
      body: 'Most values bunch on the left, with a long tail trailing off to the right. Name the shape of this data. Find the pile, then find the tail.',
      steps: { steps: [
        { tex: '\\text{pile on the left}', text: 'Find where most of the dots are. They are stacked tall at the left, over 1 and 2, so that is where the bulk of the data lives.' },
        { tex: '\\text{thin tail to the right}', text: 'Find the long thin stretch of dots. It trails off to the right, ending with a single dot over 7, so that side is the tail.' },
        { tex: '\\text{tail right} \\Rightarrow \\text{skewed right}', text: 'Name the skew by the tail, not the pile. The tail points right, so the data is skewed right even though the pile is on the left.' },
      ], answer: '\\text{skewed right}' },
      art: dots([1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 4, 5, 7], { lo: 0, hi: 8, span: { from: 3, to: 7, label: 'the tail points right' }, title: 'The pile is on the left', caption: 'The name comes from the tail, not the pile.', alt: 'A dot plot piled up at 1 and 2 with a thin tail stretching right to 7' }),
    },
    {
      kind: 'example',
      head: 'What completes the description?',
      body: 'A classmate describes data with just a center: "the typical score is 80." What big piece is missing from a good description?',
      steps: { steps: [
        { tex: '\\text{center} = 80', text: 'Notice what the classmate gave: one center. That tells where the data sits but nothing about how far the values wander from it.' },
        { tex: '78\\text{–}82 \\ \\text{vs} \\ 40\\text{–}100', text: 'Two classes could both have a center of 80, one with scores from 78 to 82 and one from 40 to 100. They are very different classes.' },
        { tex: '\\text{how scattered?}', text: 'The missing information is how scattered the scores are. That is what separates the tight class from the wide one.' },
      ], answer: '\\text{the spread}' },
    },
    {
      kind: 'example',
      head: 'Describe a small data set',
      body: 'Quiz scores: 7, 8, 8, 8, 9, 9, 10. Describe the center, spread and shape in a sentence. Find each part, then put them together.',
      steps: { steps: [
        { tex: '\\text{median} = 8', text: 'Center: the list is sorted with seven values, so the median is the 4th value, which is 8. It has three scores on each side.' },
        { tex: '10 - 7 = 3', text: 'Spread: subtract the smallest score from the biggest to get the range. All the scores fit inside a width of just 3 points.' },
        { tex: '\\text{balanced, no outliers}', text: 'Shape: the scores trail off evenly on both sides of 8, and none sits far from the rest, so the shape is roughly symmetric.' },
        { tex: '\\text{center} + \\text{spread} + \\text{shape}', text: 'Put the three parts into one sentence, so a reader can picture the data without seeing the numbers.' },
      ], answer: '\\text{center 8, range 3, roughly symmetric}' },
    },
    {
      kind: 'example',
      head: 'Describe data WITH an outlier',
      body: 'Minutes of homework: 20, 25, 25, 30, 90. Describe the center, spread and shape, and say what to do about the 90.',
      steps: { steps: [
        { tex: '\\text{median} = 25', text: 'Center: the sorted list has five values, so the median is the 3rd, which is 25. The median ignores how big the 90 is.' },
        { tex: '90 - 20 = 70', text: 'Spread: the range is 70, but most of that comes from the lone 90. The other four scores fit inside just 10 minutes.' },
        { tex: '\\text{tail stretches right}', text: 'Shape: one value far to the right makes a long tail on that side, so the data is skewed right with the 90 as an outlier.' },
        { tex: '\\text{use the median}', text: 'The outlier drags the mean upward, so the median is the honest typical value. Mention the 90 by name instead of hiding it.' },
      ], answer: '\\text{most about 25 min; one outlier at 90}' },
    },
    {
      kind: 'example',
      head: 'Another way: skew from mean vs median',
      body: 'Describe the shape of 20, 25, 25, 30, 90. Use the mean and the median to decide which way the data leans.',
      steps: { steps: [
        { tex: '\\tfrac{20+25+25+30+90}{5} = 38', text: 'Find the mean: the total is 190 and dividing by five gives 38. The mean uses every value, so the 90 pulls it.' },
        { tex: '\\text{median} = 25', text: 'Find the median: the 3rd of the five sorted values is 25. The median only counts positions, so the 90 does not pull it.' },
        { tex: '38 > 25', text: 'Compare them. The mean is well above the median, so something heavy out to the right is dragging the mean up.' },
        { tex: '\\text{mean} > \\text{median} \\Rightarrow \\text{skewed right}', text: 'A mean well above the median usually means a tail stretching toward bigger values. Here that tail is the 90, so the data is skewed right.' },
      ], answer: '\\text{skewed right}' },
    },
    { kind: 'protip', head: 'Run the checklist', body: 'Before you finish a description, run the checklist: Center? Spread? Shape? Then add a bonus line for outliers or clusters if you spot any. Four quick checks and your description is complete every time.' },
    {
      kind: 'trap',
      head: 'Trap: reporting only the average',
      body: '"The mean is 80" is NOT a description. It is one number. Both classes here average 80, but one has everyone at 78 to 82 and the other swings from 40 to 100. Give the center and the spread, or you\'ve told half the story.',
      compare: { cols: [{ title: 'Only the mean', tex: '\\text{mean } 80', lines: ['True for both classes', 'Hides the difference'], tone: 'bad' }, { title: 'All three parts', tex: '\\text{center, spread, shape}', lines: ['Shows how scattered', 'Tells them apart'], tone: 'ok' }], note: 'Two very different classes can share one average.' },
      art: twoPlots([{ name: 'Class A', values: [78, 79, 80, 81, 82], span: 'range 4' }, { name: 'Class B', values: [40, 80, 85, 95, 100], span: 'range 60' }], { lo: 40, hi: 100, step: 10, title: 'Both classes have a mean of 80', caption: 'Same average, very different classes. The spread tells them apart.', alt: 'Two dot plots with mean 80. Class A runs from 78 to 82 and class B runs from 40 to 100' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: full summary',
      body: 'Summarize 4, 4, 5, 6, 6, 6, 20. Give the median, range and mode, then say what the 20 does to the shape.',
      steps: { steps: [
        { tex: 'n = 7', text: 'Count the values first. The list is already sorted and has seven values, an odd count, so one value sits alone in the middle.' },
        { tex: '\\text{median} = 6', text: 'The middle slot is the 4th value, which is 6. Three values come before it in the list and three come after it, so it is the median.' },
        { tex: '20 - 4 = 16', text: 'Subtract the smallest value from the largest to get the range. It is 16, but most of the data sits in a much narrower stretch.' },
        { tex: '\\text{mode} = 6', text: 'Tally the values. The 6 appears three times, more than any other value, so it is the mode and matches the median.' },
        { tex: '20 \\text{ is far to the right}', text: 'The lone 20 is an outlier far from the others, which makes a long tail to the right, so the shape is skewed right.' },
      ], answer: '\\text{median 6, range 16, mode 6, skewed right}' },
    },
    { kind: 'summary', head: 'Announce like a pro', body: 'Describe every distribution with the big three: center (typical value), spread (how scattered), and shape (symmetric or skewed). Call out outliers and clusters. Then tie it back to the real question the data came from!' },
  ],
  '6.SP-6': [
    {
      kind: 'objective',
      head: 'Pull out the key numbers',
      body: 'Today you become a data detective. Given any data set, you will pull out its key numbers: the count (n), a center, and a spread. Three quick finds and any pile of numbers is summarized.',
      art: dots([2, 4, 4, 5, 5, 5, 6, 9], { lo: 0, hi: 10, point: { at: 5, label: 'center 5' }, span: { from: 2, to: 9, label: 'spread: range 7' }, title: 'Count: 8 dots, so n = 8', caption: 'Count, center, spread. Do them in that order and nothing gets missed.', alt: 'A dot plot of eight values with the center marked at 5 and the range from 2 to 9 bracketed as 7' }),
    },
    {
      kind: 'concept',
      head: 'Step 1: count the values (n)',
      body: 'First, count how many data values you have — statisticians call this "n". It sounds too easy to matter, but n decides everything: what you divide by for the mean, and where the middle sits for the median. Count carefully!',
      why: 'The count appears in almost every later formula: the mean divides by it and the median slot is found from it. A miscount spoils every answer after it. An odd n leaves one value alone in the middle and an even n leaves two sharing it, so n also tells you which median rule to use.',
      formula: { tex: 'n = \\text{how many values you have}', note: 'Count first. n decides how the median is found.', parts: [{ sym: 'n \\text{ odd}', means: 'one value sits alone in the middle', tone: 'accent' }, { sym: 'n \\text{ even}', means: 'average the two middle values instead', tone: 'ok' }] },
      art: row([3, 5, 5, 7], { count: true, title: 'Point and count: 1, 2, 3, 4', note: 'n = 4', caption: 'Both 5s count. Every value gets its own number.', alt: 'The values 3, 5, 5, 7 in a row, counted 1, 2, 3, 4 underneath' }),
    },
    {
      kind: 'concept',
      head: 'Step 2: find a center',
      body: 'Next, find the typical value. Use the MEAN (add all, divide by n) when the data is balanced, or the MEDIAN (sort, take the middle) when there are outliers. The mode is a nice bonus — the value that appears most often.',
      why: 'A center is one value that stands in for the whole data set. The mean balances every value, so it suits data with nothing far off. The median only counts positions, so an outlier cannot drag it. The mode counts repeats, so it works even for data that are words.',
      formula: { tex: '\\text{mean} = \\dfrac{\\text{sum}}{n} \\qquad \\text{median} = \\text{middle}', note: 'Two centers, and the shape of the data picks which one to report.', parts: [{ sym: '\\text{mean}', means: 'uses every value, moved by outliers', tone: 'accent' }, { sym: '\\text{median}', means: 'uses position only, resists outliers', tone: 'ok' }] },
      art: beam([3, 5, 5, 7], 5, { lo: 1, hi: 9, median: 5, title: 'Mean and median agree here', caption: 'When the mean and median land together, the data is balanced.', alt: 'The values 3, 5, 5, 7 on a beam that balances at the mean 5, which is also the median' }),
    },
    {
      kind: 'concept',
      head: 'Step 3: find a spread',
      body: 'Last, measure the scatter. The quickest spread is the RANGE: max − min. For a measure that ignores extremes, use the IQR, the width of the middle half. Count + center + spread = a complete summary.',
      why: 'A center alone cannot say whether the values huddle close to it or scatter far away, so we also need a number for the scatter. The range is the easiest: max minus min is the width of the stretch the data covers. The IQR does the same job for only the middle half.',
      formula: { tex: '\\text{range} = \\text{max} - \\text{min}', note: 'The simplest spread there is: how wide the whole data set reaches.', parts: [{ sym: '\\text{max}', means: 'the largest value once sorted', tone: 'accent' }, { sym: '\\text{min}', means: 'the smallest value once sorted', tone: 'ok' }] },
      art: dots([3, 5, 5, 7], { lo: 1, hi: 9, mark: [3, 7], span: { from: 3, to: 7, label: 'range 7 − 3 = 4' }, title: 'Largest minus smallest', caption: 'The range is how wide the whole data set reaches.', alt: 'A dot plot of 3, 5, 5, 7 with a bracket from 3 to 7 showing a range of 4' }),
    },
    {
      kind: 'example',
      head: 'Count first: n of 2, 4, 6, 8, 10',
      body: 'How many values are in 2, 4, 6, 8, 10? Count them one at a time, then say what that count tells you about the mean and the median.',
      steps: { steps: [
        { tex: '2,\\ 4,\\ 6,\\ 8,\\ 10', text: 'Write the values in a row and point at each one as you count. Pointing keeps you from skipping a value or counting one twice.' },
        { tex: '1,\\ 2,\\ 3,\\ 4,\\ 5', text: 'Say the counting numbers as you point: 2 is one, 4 is two, 6 is three, 8 is four, and 10 is five. The last number said is the count.' },
        { tex: 'n = 5', text: 'There are five values. This is the number we would divide a sum by to get the mean, so it is worth finding first.' },
        { tex: '\\tfrac{5+1}{2} = 3', text: 'Five is odd, so one value sits alone in the middle. The median would be the 3rd sorted value, which is a quick bonus from knowing n.' },
      ], answer: 'n = 5' },
      art: row([2, 4, 6, 8, 10], { count: true, mid: [2], label: 'the 3rd is the middle', alt: 'The values 2, 4, 6, 8, 10 counted 1 to 5, with the 3rd value marked as the middle' }),
    },
    {
      kind: 'example',
      head: 'Count again: 11, 13, 15, 17',
      body: 'How many values are in 11, 13, 15, 17? Count them, then use that count to predict how the median will be found.',
      steps: { steps: [
        { tex: '11,\\ 13,\\ 15,\\ 17', text: 'Write the values out and point at each one. A careful count at the start protects every calculation that comes later.' },
        { tex: '1,\\ 2,\\ 3,\\ 4', text: 'Count as you point: 11 is one, 13 is two, 15 is three, and 17 is four. The last number you say is how many there are.' },
        { tex: 'n = 4', text: 'There are four values, so n = 4. A sum of these would be divided by four to find the mean.' },
        { tex: 'n \\text{ even} \\Rightarrow \\text{two middles}', text: 'Four is even, so no value sits alone in the middle. The median will be the average of the 2nd and 3rd values, 13 and 15.' },
      ], answer: 'n = 4' },
    },
    {
      kind: 'example',
      head: 'Mode of 3, 5, 5, 7',
      body: 'Find the mode of 3, 5, 5, 7. Tally how many times each value appears, then pick the value with the biggest tally.',
      steps: { steps: [
        { tex: '3,\\ 5,\\ 7', text: 'List each different value once. The mode is about how often each one appears, so first we need to know which values there are.' },
        { tex: '3: 1 \\quad 5: 2 \\quad 7: 1', text: 'Tally the data. The 3 appears once, the 5 appears twice, and the 7 appears once. We are counting appearances, not adding values.' },
        { tex: '2 > 1', text: 'Compare the tallies. Two is the biggest count and nothing else ties it, so there is exactly one mode.' },
      ], answer: '\\text{mode} = 5' },
    },
    {
      kind: 'example',
      head: 'Mode of 6, 6, 2, 9, 6',
      body: 'Find the mode of 6, 6, 2, 9, 6. The values are out of order, so tally them carefully to see which one repeats the most.',
      steps: { steps: [
        { tex: '2,\\ 6,\\ 9', text: 'List each different value once. Even though the data is out of order, the mode only cares how often each value appears.' },
        { tex: '2: 1 \\quad 6: 3 \\quad 9: 1', text: 'Tally the data. The 6 shows up three times, while the 2 and the 9 each show up once, so the 6 stands out.' },
        { tex: '3 > 1', text: 'Compare the tallies. Three beats one, and it is the tallest stack on the dot plot, so there is a single clear mode.' },
      ], answer: '\\text{mode} = 6' },
      art: dots([2, 6, 6, 6, 9], { lo: 0, hi: 10, mark: [6], point: { at: 6, label: 'three 6s' }, title: 'The tallest stack wins', alt: 'A dot plot with one dot at 2, three dots at 6 and one dot at 9' }),
    },
    {
      kind: 'example',
      head: 'Mean of 3, 5, 5, 7',
      body: 'Find the mean of 3, 5, 5, 7. Add the values into one total, count them, then share the total out evenly.',
      steps: { steps: [
        { tex: '3 + 5 = 8,\\quad 8 + 5 = 13,\\quad 13 + 7 = 20', text: 'Add the values one at a time. Repeated values like the two 5s both count, because the mean uses every value in the data.' },
        { tex: 'n = 4', text: 'Count the values. There are four, and that is how many equal shares the total of 20 will be split into.' },
        { tex: '20 \\div 4 = 5', text: 'Divide the total by the count. Twenty shared among four values gives five each, so the mean is 5.' },
      ], answer: '\\text{mean} = 5' },
    },
    {
      kind: 'example',
      head: 'Full summary of 3, 5, 5, 7',
      body: 'Summarize 3, 5, 5, 7 in three finds: the count, a center, and a spread. Do them in that order so nothing gets missed.',
      steps: { steps: [
        { tex: 'n = 4', text: 'Count the values first. The count tells us what to divide by for the mean and that the median will need two middle values.' },
        { tex: '\\text{mean} = \\tfrac{20}{4} = 5', text: 'Find a center. The values add to 20, and dividing by the four values gives a mean of 5, which uses every value.' },
        { tex: '\\text{median} = \\tfrac{5+5}{2} = 5', text: 'Check with the median. The two middle values are both 5, so their average is 5. Mean and median agree, so the data is balanced.' },
        { tex: '\\text{range} = 7 - 3 = 4', text: 'Finish with a spread. The largest value minus the smallest value shows the data stretches across 4 units.' },
      ], answer: 'n = 4,\\ \\text{center } 5,\\ \\text{range } 4' },
      art: row([3, 5, 5, 7], { count: true, mid: [1, 2], label: 'median 5', title: 'n = 4, mean 5, median 5, range 4', caption: 'An even count, so the median is halfway between the two middle values.', alt: 'The values 3, 5, 5, 7 counted 1 to 4 with the two middle values marked, median 5' }),
    },
    {
      kind: 'example',
      head: 'Another way: use the middle position',
      body: 'Find the median of 2, 4, 6, 8, 10 using the position formula. Count the values first, then work out which slot is the middle.',
      steps: { steps: [
        { tex: '2,\\ 4,\\ 6,\\ 8,\\ 10', text: 'Check that the list is sorted. It already goes from smallest to biggest, so slots are in order and the middle is meaningful.' },
        { tex: 'n = 5', text: 'Count the values. There are five, and the position formula needs n to tell us which slot holds the middle value.' },
        { tex: '\\tfrac{5+1}{2} = 3', text: 'Apply the position formula. Slot 3 has two values before it and two after it, so it is the exact middle of five.' },
        { tex: '\\text{slot 3} \\to 6', text: 'Read the value in slot 3. Counting in from the left, 2 is first, 4 is second and 6 is third, so the value is 6.' },
      ], answer: '\\text{median} = 6' },
    },
    { kind: 'protip', head: 'Sort once, harvest everything', body: 'Sort the data ONE time at the start. From the sorted list you can read the min and max (for range), the middle (for median), and repeated values (for mode) — all in one pass. One sort, four answers.' },
    {
      kind: 'trap',
      head: 'Trap: answering the wrong question',
      body: 'Kids often compute a center when the question wanted a spread — or the reverse. "What\'s typical?" = center. "How much do the values vary?" = spread. Underline the question word BEFORE you start calculating.',
      compare: { cols: [{ title: 'Asked for center', tex: '\\text{mean, median}', lines: ['A typical value', 'Where data sits'], tone: 'accent' }, { title: 'Asked for spread', tex: '\\text{range, IQR}', lines: ['A width', 'How scattered it is'], tone: 'warn' }], note: 'Reread the question before you report a number.' },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: summarize a set',
      body: 'For 8, 3, 5, 3, 6 give the count, mode, median, and range. Sort the list first, since three of the four need it.',
      steps: { steps: [
        { tex: 'n = 5', text: 'Count the values first. There are five, an odd count, so the median will be one single middle value.' },
        { tex: '3,\\ 3,\\ 5,\\ 6,\\ 8', text: 'Sort from smallest to biggest. The median needs sorted data, and sorting also puts the smallest and largest values at the ends.' },
        { tex: '\\text{mode} = 3', text: 'Tally the values. The 3 appears twice and every other value appears once, so 3 is the most frequent value.' },
        { tex: '\\text{median} = 5', text: 'The middle slot of five is the 3rd value, which is 5. It has two values on each side of it in the sorted list.' },
        { tex: '8 - 3 = 5', text: 'Subtract the minimum from the maximum for the range. The data stretches across 5 units from end to end.' },
      ], answer: 'n = 5,\\ \\text{mode } 3,\\ \\text{median } 5,\\ \\text{range } 5' },
    },
    { kind: 'summary', head: 'Count, center, spread', body: 'Every summary is three finds: n (count the values), a center (mean or median), and a spread (range or IQR). Sort once to make all of them easy. Check what the question wants before you answer!' },
  ],
  '6.SP-7': [
    {
      kind: 'objective',
      head: 'Spot a statistical question',
      body: 'Today you will learn to tell a STATISTICAL question from a plain fact question. The secret is one idea: variability — do you expect different answers? It\'s the very first skill of every statistician.',
      art: twoPlots([{ name: '"How tall are the students?"', values: [56, 58, 60, 60, 62, 64], span: 'many answers' }, { name: '"How tall am I?"', values: [60], span: 'one answer' }], { lo: 54, hi: 66, step: 2, title: 'Would the answers differ?', caption: 'If the answers spread out, the question is statistical.', alt: 'Two dot plots of heights in inches. Asking about all the students gives many answers. Asking how tall am I gives one' }),
    },
    {
      kind: 'concept',
      head: 'Statistical = answers VARY',
      body: 'A statistical question expects MANY different answers. "How tall are the kids in 6th grade?" — heights differ from kid to kid, so the answers vary. Questions like that need data collection to answer.',
      why: 'When members of a group give different answers, one reply can never settle the question, so you must collect many and look at all of them. That collection is a data set. The variation is also what makes centers and spreads worth measuring, since identical answers would need neither.',
      formula: { tex: '\\text{statistical} \\iff \\text{the answers differ}', note: 'Not about whether numbers appear — about whether the answers spread out.', parts: [{ sym: '\\text{vary}', means: 'different people give different answers', tone: 'accent' }, { sym: '\\text{data set}', means: 'what you get when answers vary: many values', tone: 'ok' }] },
      art: dots([58, 60, 60, 60, 62, 62, 62, 62, 64, 64, 64, 66], { lo: 56, hi: 68, step: 2, span: { from: 58, to: 66, label: 'the answers vary' }, title: '"How tall are the kids in 6th grade?" (inches)', caption: 'Every kid adds a dot, and the dots land in different places.', alt: 'A dot plot of heights from 58 to 66 inches, spread out because each kid gives a different answer' }),
    },
    {
      kind: 'concept',
      head: 'Fact questions have ONE answer',
      body: 'A non-statistical question has exactly one answer. "How tall am I?" — one person, one height, done. No variability means no statistics needed; you just measure or look it up.',
      why: 'A fact question has a single true answer, so asking more people only repeats it. Every value in the data would be identical, leaving nothing to average and no spread to measure. That is why one lookup or one measurement is enough, and no statistics are needed.',
      formula: { tex: '\\text{fact question} \\implies \\text{one value, no spread}', note: 'Ask a hundred people and you collect one answer a hundred times.', parts: [{ sym: '\\text{one answer}', means: 'the same value no matter who you ask', tone: 'accent' }, { sym: '\\text{no spread}', means: 'nothing to average, nothing to describe', tone: 'warn' }] },
      art: dots([28, 28, 28, 28, 28, 28], { lo: 25, hi: 31, mark: [28], title: '"How many days in February 2025?"', caption: 'Ask as many people as you like. Every answer lands on 28.', alt: 'A dot plot where every dot is stacked at 28, because the question has one answer' }),
    },
    {
      kind: 'concept',
      head: 'Hunt for group words',
      body: 'Statistical questions usually mention a GROUP: "each student", "every player", "the kids in my class". Group words are a giant clue that answers will vary across the group. One person or one fact? Probably not statistical.',
      why: 'Words like each, every, or the kids in my class point to many different individuals, and individuals usually differ from one another. Words like I, my, or one named thing point to a single case with a single answer. So the wording shows whether to expect one value or many.',
      formula: { tex: '\\text{group words} \\implies \\text{likely statistical}', note: 'The words that promise many answers are the giveaway.', parts: [{ sym: '\\text{``each student\'\'}', means: 'names a group, so answers will differ', tone: 'accent' }, { sym: '\\text{``am I\'\'}', means: 'names one person, so there is one answer', tone: 'warn' }] },
      art: twoLists([{ name: 'Many answers', items: ['"each student"', '"every player"', '"the kids in my class"'] }, { name: 'One answer', items: ['"am I"', '"my dog"', '"the capital of"'] }], { title: 'Who is the question about?', caption: 'A group gives many answers. One person or one thing gives one.', alt: 'Two lists. Group words like each student, every player and the kids in my class mean many answers. Words like am I, my dog and the capital of mean one answer' }),
    },
    {
      kind: 'example',
      head: 'Is "How tall am I?" statistical?',
      body: 'Decide whether "How tall am I?" is a statistical question. Ask who it is about and whether the answers could differ.',
      steps: { steps: [
        { tex: '\\text{``am I\'\'} \\to \\text{one person}', text: 'Find who the question asks about. The words "am I" name just one person, not a group of people to compare.' },
        { tex: '\\text{one person} \\to \\text{one height}', text: 'One person has exactly one height at a time. Measuring me once gives the answer, so there is nothing else to collect.' },
        { tex: '\\text{nothing varies}', text: 'Ask whether answers would vary. Asking a hundred people would still give the same single height, so there is no variability.' },
      ], answer: '\\text{not statistical}' },
      art: dots([60], { lo: 54, hi: 66, step: 2, mark: [60], point: { at: 60, label: 'me: 60 inches' }, title: 'One person, one dot', alt: 'A dot plot with a single dot at 60 inches, because the question asks about one person' }),
    },
    {
      kind: 'example',
      head: '"How tall are students in my class?"',
      body: 'Decide whether "How tall are students in my class?" is statistical. Ask who the question is about and whether the answers would differ.',
      steps: { steps: [
        { tex: '\\text{``students\'\'} \\to \\text{a group}', text: 'Find who the question asks about. The word "students" names a whole class of people, not one person.' },
        { tex: '\\text{different heights}', text: 'Think about the answers. Each student has their own height, and in a real class some are shorter and some are taller.' },
        { tex: '\\text{answers vary}', text: 'Because the answers differ, no single measurement can settle the question. We must collect many heights, which makes a data set.' },
      ], answer: '\\text{statistical}' },
      art: dots([56, 58, 58, 60, 60, 60, 62, 62, 64], { lo: 54, hi: 66, step: 2, span: { from: 56, to: 64, label: 'different heights' }, title: 'Many students, many dots', alt: 'A dot plot of student heights spread from 56 to 64 inches' }),
    },
    {
      kind: 'example',
      head: '"How many days in February 2025?"',
      body: 'Decide whether "How many days in February 2025?" is statistical. It sounds mathy, so check for variability instead of just looking for numbers.',
      steps: { steps: [
        { tex: '\\text{numbers appear in the answer}', text: 'Notice the trap first. The answer is a number, but a question is statistical because of varying answers, not because of numbers.' },
        { tex: '\\text{Feb 2025} = 28 \\text{ days}', text: 'Check the answer. February 2025 is one specific month of one specific year, and it has exactly 28 days for everyone.' },
        { tex: '\\text{every answer is } 28', text: 'Ask a hundred people and they would all say 28. The answers do not vary, so there is no spread to describe.' },
      ], answer: '\\text{not statistical}' },
    },
    {
      kind: 'example',
      head: '"How long does each student take to eat lunch?"',
      body: 'Decide whether "How long does each student take to eat lunch?" is statistical. Look for a group word, then picture the answers you might get.',
      steps: { steps: [
        { tex: '\\text{``each student\'\'}', text: 'Spot the group word. "Each student" tells us the question is about many different people, not just one.' },
        { tex: '10 \\text{ min},\\ 25 \\text{ min},\\ \\ldots', text: 'Picture some answers. A quick eater might take 10 minutes and a slow one 25, so different students give different times.' },
        { tex: '\\text{answers vary} \\Rightarrow \\text{need data}', text: 'Since the answers vary, one student cannot settle it. We would collect times from many students, and that makes it statistical.' },
      ], answer: '\\text{statistical}' },
    },
    {
      kind: 'example',
      head: '"What is the capital of California?"',
      body: 'Decide whether "What is the capital of California?" is statistical. Look for a group, and ask whether the answers could ever differ.',
      steps: { steps: [
        { tex: '\\text{one state}', text: 'Look for a group word. The question asks about one state only, so there is no group of different people or things.' },
        { tex: '\\text{Sacramento}', text: 'Find the answer. The capital of California is Sacramento, and it is the same fact whoever you ask or whenever you ask.' },
        { tex: '\\text{one fixed answer} \\Rightarrow \\text{no variability}', text: 'With a single fixed answer, a hundred responses would be identical. There is nothing to collect or compare.' },
      ], answer: '\\text{not statistical}' },
    },
    {
      kind: 'example',
      head: 'Fix a fact question',
      body: 'Rewrite "How many pets do I have?" so it becomes a statistical question. First say why it is not statistical now.',
      steps: { steps: [
        { tex: '\\text{``How many pets do I have?\'\'}', text: 'Look at the original. It asks about one person, "I", and one person has one number of pets, so the answer cannot vary.' },
        { tex: '\\text{add a group}', text: 'Fix it by widening the question to a group. We need many different people, so the answers can differ from one to the next.' },
        { tex: '\\text{``How many pets does each family on my street have?\'\'}', text: 'The rewritten question asks about each family. Some families have no pets and some have several, so the answers vary.' },
        { tex: '\\text{answers vary} \\Rightarrow \\text{statistical}', text: 'Because we must collect a number from every family, we get a data set with a spread. One small rewrite changed the question type.' },
      ], answer: '\\text{add a group: ``each family on my street\'\'}' },
    },
    {
      kind: 'example',
      head: 'Another way: imagine the answers',
      body: 'Is "How many minutes do sixth-graders sleep?" a statistical question? Test it by imagining a few answers and seeing whether they would differ.',
      steps: { steps: [
        { tex: '\\text{``sixth-graders\'\'} \\to \\text{a group}', text: 'Spot the group. The question is about all sixth-graders, so it is about many different kids rather than a single one.' },
        { tex: '540,\\ 600,\\ 480,\\ \\ldots', text: 'Imagine a few answers. One kid might sleep 540 minutes, another 600, another 480, because every kid sleeps a different amount.' },
        { tex: '\\text{answers differ}', text: 'The imagined answers are not all equal. They would make a spread of values, which is what makes a question statistical.' },
      ], answer: '\\text{statistical}' },
    },
    { kind: 'protip', head: 'Ask: would a survey help?', body: 'Quick test: would you need to ask MANY people (or take many measurements) to answer well? If yes, it\'s statistical. If one lookup or one measurement settles it, it\'s a fact question.' },
    {
      kind: 'trap',
      head: 'Trap: "it\'s about numbers, so it\'s statistical"',
      body: 'Wrong! "How many days are in February 2025?" is all about numbers but has ONE fixed answer. Statistical is about whether answers VARY — not whether the topic is mathematical. Check for variability, not for numbers.',
      compare: { cols: [{ title: 'Numbers, one answer', tex: '\\text{days in February}', lines: ['Everyone agrees', 'Not statistical'], tone: 'bad' }, { title: 'Numbers, many answers', tex: '\\text{heights in class}', lines: ['Answers differ', 'Statistical'], tone: 'ok' }], note: 'Numbers appear in both. Only variability settles it.' },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: sort the questions',
      body: 'Which are statistical? (a) How old am I? (b) How tall are students here? (c) How many pets do families own? Test each one for variability.',
      steps: { steps: [
        { tex: '\\text{(a) ``am I\'\'} \\to \\text{one person}', text: 'Question (a) asks about one person, "I". One person has one age, so every answer is the same and nothing varies.' },
        { tex: '\\text{(b) ``students\'\'} \\to \\text{a group}', text: 'Question (b) names a group of students. Different students have different heights, so the answers vary.' },
        { tex: '\\text{(c) ``families\'\'} \\to \\text{a group}', text: 'Question (c) names a group of families. Some own no pets and some own several, so the answers vary here too.' },
        { tex: '\\text{vary: (b), (c)}', text: 'Keep only the questions whose answers vary. Those need data collected from many people, so they are the statistical ones.' },
      ], answer: '\\text{(b) and (c)}' },
    },
    { kind: 'summary', head: 'Variability is the test', body: 'Statistical questions expect answers to vary across a group — you need data to answer them. Fact questions have one fixed answer. Hunt for group words like "each" and "every", and ask: would the answers differ? That\'s the whole test!' },
  ],
  '6.SP-8': [
    {
      kind: 'objective',
      head: 'Mean & median, level 2',
      body: 'Today you will master the two big centers: compute the mean, find the median even with an EVEN number of values, and choose the right one for the situation. Then you will use them to find quartiles and MAD, which measure spread.',
      art: beam([5, 5, 5, 100], 28.75, { lo: 0, hi: 100, step: 25, median: 5, mark: [100], title: 'When the two centers disagree', caption: 'Three people scored 5 and one scored 100. The median, 5, is the honest center.', alt: 'The values 5, 5, 5 and 100 on a beam. The mean is 28.75 and the median is 5' }),
    },
    {
      kind: 'concept',
      head: 'Mean: sum ÷ count',
      body: 'The MEAN is the sum of all values divided by how many there are. It\'s the fair-share number — pool everything, deal it out evenly. The mean works best when the data is balanced, with no far-off values.',
      why: 'If every value were replaced by the mean, the total would not change. That means mean times count equals the sum, and dividing both sides by the count gives mean equals sum divided by count. For 6, 8 and 10 the sum is 24, and three 8s also make 24.',
      formula: { tex: '\\text{mean} = \\dfrac{\\text{sum}}{n}', note: 'Add everything up, then share it out between the values.', parts: [{ sym: '\\text{sum}', means: 'the total when every value is added', tone: 'accent' }, { sym: 'n', means: 'how many values went into that total', tone: 'ok' }] },
      art: piles([6, 8, 10], 8, { note: '(6 + 8 + 10) ÷ 3 = 8', caption: 'The total stays 24. Only the sharing changes.', alt: 'Piles of 6, 8 and 10 shared into three equal piles of 8' }),
    },
    {
      kind: 'concept',
      head: 'Median: sort, then middle',
      body: 'The MEDIAN is the middle value of the SORTED data. Sorting is step zero — no exceptions. Because it only cares about position, the median is your best center when outliers lurk in the data.',
      why: 'The median must have as many values below it as above it, and that only makes sense once the list is ordered by size. The position formula counts a slot: with five values, slot 3 has two before it and two after it. Only position matters, so an outlier cannot move it far.',
      formula: { tex: '\\text{median at slot } \\dfrac{n+1}{2}', note: 'The formula gives a position. Read the value sitting there.', parts: [{ sym: 'n', means: 'how many values are in the sorted list', tone: 'accent' }, { sym: '\\text{sort first}', means: 'the middle slot is meaningless out of order', tone: 'bad' }] },
      art: row([3, 5, 7, 9, 11], { mid: [2], cross: 2, label: 'median 7', title: 'Odd count: one true middle', alt: 'The sorted values 3, 5, 7, 9, 11 with 3 and 11, then 5 and 9, crossed off, leaving 7' }),
    },
    {
      kind: 'concept',
      head: 'Even count? Average the middle two',
      body: 'With an ODD count, one value sits dead center. With an EVEN count, TWO values share the middle. So the median is their average: add the middle two, then divide by 2. That\'s why the median isn\'t always a number from your list!',
      why: 'With an even count, any single slot you choose has unequal numbers of values on its two sides. With four values, slot 2 has one below and two above. Only the point exactly halfway between the two middle values has two on each side, and averaging them lands exactly there.',
      formula: { tex: '\\text{median} = \\dfrac{\\text{lower middle} + \\text{upper middle}}{2}', note: 'With an even count nobody sits alone in the middle, so split the difference.', parts: [{ sym: '\\text{lower middle}', means: 'the smaller of the two middle values', tone: 'accent' }, { sym: '\\text{upper middle}', means: 'the larger of the two middle values', tone: 'ok' }] },
      art: row([2, 4, 6, 8], { mid: [1, 2], cross: 1, label: '(4 + 6) ÷ 2 = 5', title: 'Even count: two in the middle', caption: 'The median, 5, is halfway between 4 and 6.', alt: 'The sorted values 2, 4, 6, 8 with 2 and 8 crossed off, leaving 4 and 6 to average to 5' }),
    },
    {
      kind: 'example',
      head: 'Median of 3, 5, 7, 9, 11',
      body: 'Find the median of 3, 5, 7, 9, 11. Check that the list is sorted, count the values, then use the position formula.',
      steps: { steps: [
        { tex: '3,\\ 5,\\ 7,\\ 9,\\ 11', text: 'Check the order. The list already runs from smallest to biggest, so the middle position will hold the middle value.' },
        { tex: 'n = 5', text: 'Count the values. Five is an odd count, so one value sits alone in the middle with no partner to average with.' },
        { tex: '\\tfrac{5+1}{2} = 3', text: 'Use the position formula. Slot 3 has two values before it and two after it, so it is the exact middle of five.' },
        { tex: '\\text{slot 3} \\to 7', text: 'Read the value in slot 3 by counting in from the left: 3 is first, 5 is second, and 7 is third. That value is the median.' },
      ], answer: '\\text{median} = 7' },
      art: row([3, 5, 7, 9, 11], { count: true, mid: [2], label: 'slot 3 holds 7', alt: 'The values 3, 5, 7, 9, 11 with their slots numbered 1 to 5 and slot 3, holding 7, marked' }),
    },
    {
      kind: 'example',
      head: 'Even count: median of 2, 4, 6, 8',
      body: 'Find the median of 2, 4, 6, 8. The list is sorted and has an even count, so two values share the middle.',
      steps: { steps: [
        { tex: 'n = 4', text: 'Count the values. Four is an even count, so no single value sits alone in the middle, and we need a different plan.' },
        { tex: '4 \\text{ and } 6', text: 'Pick out the two values in the middle, the 2nd and 3rd. One value sits below them and one above, so they share the middle equally.' },
        { tex: '4 + 6 = 10', text: 'Add the two middle values. Adding is the first half of finding the point exactly halfway between them.' },
        { tex: '10 \\div 2 = 5', text: 'Divide by 2 to average them. The result, 5, sits exactly halfway between 4 and 6, with two values on each side.' },
      ], answer: '\\text{median} = 5' },
    },
    {
      kind: 'example',
      head: 'Quartiles: medians of the halves',
      body: 'Find Q1, Q3 and the IQR of 1, 2, 4, 6, 7, 10, 12, 15. A quartile is just a median, taken on one half of the sorted data.',
      steps: { steps: [
        { tex: '1,\\ 2,\\ 4,\\ 6 \\mid 7,\\ 10,\\ 12,\\ 15', text: 'The list is sorted and has eight values, so split it into two halves of four. With an odd count, leave the median out of both halves.' },
        { tex: 'Q_1 = \\tfrac{2+4}{2} = 3', text: 'Q1 is the median of the lower half. Four values is an even count, so average the middle two, 2 and 4.' },
        { tex: 'Q_3 = \\tfrac{10+12}{2} = 11', text: 'Q3 is the median of the upper half. Find it the same way by averaging its middle two, 10 and 12.' },
        { tex: '11 - 3 = 8', text: 'The IQR is Q3 minus Q1. It is the width of the stretch that holds the middle half of the data.' },
      ], answer: 'Q_1 = 3,\\ Q_3 = 11,\\ \\text{IQR} = 8' },
      art: quarters([1, 2, 4, 6, 7, 10, 12, 15], [3, 6.5, 11], { title: 'Cut in half, then cut each half', caption: 'Q1 is halfway between 2 and 4. Q3 is halfway between 10 and 12.', alt: 'The values 1, 2, 4, 6, 7, 10, 12, 15 cut at Q1 = 3, median 6.5 and Q3 = 11, with the middle half bracketed as 8 wide' }),
    },
    {
      kind: 'example',
      head: 'Mean of 6, 8, 10',
      body: 'Find the mean of 6, 8, 10. Add the values, count them, and share the total out evenly.',
      steps: { steps: [
        { tex: '6 + 8 = 14,\\quad 14 + 10 = 24', text: 'Add the values one pair at a time. The total of all three is 24, which is the whole pile that will be shared out.' },
        { tex: 'n = 3', text: 'Count the values. There are three, so the pile will be shared among three equal portions.' },
        { tex: '24 \\div 3 = 8', text: 'Divide the total by the count. Twenty-four shared three ways gives 8 each, which is the mean.' },
        { tex: '8 + 8 + 8 = 24', text: 'Check by replacing every value with the mean. Three 8s make 24, the same total as before, so the mean is correct.' },
      ], answer: '\\text{mean} = 8' },
    },
    {
      kind: 'example',
      head: 'Outlier alert: mean of 5, 5, 5, 100',
      body: 'Find the mean of 5, 5, 5, 100 and compare it with the median. Notice how far apart the two centers land.',
      steps: { steps: [
        { tex: '5 + 5 + 5 + 100 = 115', text: 'Add every value into one total. The 100 is included, since the mean uses all of the data and cannot ignore it.' },
        { tex: '115 \\div 4 = 28.75', text: 'Divide by the four values. The mean is 28.75, which is more than five times bigger than three of the four scores.' },
        { tex: '\\text{median} = \\tfrac{5+5}{2} = 5', text: 'Now the median. The sorted list has four values, so average the middle two, 5 and 5, which gives 5.' },
        { tex: '28.75 > 5', text: 'Compare. The outlier dragged the mean far up, while the median stayed with the crowd at 5. The median is the honest center here.' },
      ], answer: '\\text{mean } 28.75,\\ \\text{median } 5\\ (\\text{report } 5)' },
    },
    {
      kind: 'example',
      head: 'MAD: average distance from the mean',
      body: 'Find the MAD (mean absolute deviation) of 1, 3, 7, 9. Once you have the mean, you can measure how far the values sit from it.',
      steps: { steps: [
        { tex: '\\text{mean} = \\tfrac{1+3+7+9}{4} = \\tfrac{20}{4} = 5', text: 'Find the mean first, because every distance is measured from it. The values add to 20, and there are four of them.' },
        { tex: '|1-5| = 4,\\ |3-5| = 2,\\ |7-5| = 2,\\ |9-5| = 4', text: 'Find how far each value is from 5. Distances are never negative, so use absolute value for the ones below.' },
        { tex: '4 + 2 + 2 + 4 = 12', text: 'Add the four distances. This total is how far all of the values are from the mean together.' },
        { tex: '12 \\div 4 = 3', text: 'Divide by the four values to get the average distance. A typical value sits 3 away from the mean.' },
      ], answer: '\\text{MAD} = 3' },
      art: distances([1, 3, 7, 9], 5, { lo: 0, hi: 10, note: '(4 + 2 + 2 + 4) ÷ 4 = 3', alt: 'The values 1, 3, 7 and 9 with bars showing their distances 4, 2, 2 and 4 from the mean, 5' }),
    },
    {
      kind: 'example',
      head: 'Another way: cross off from both ends',
      body: 'Find the median of 1, 3, 7, 9 by crossing off numbers from both ends. Stop when one pair is left, then average that pair.',
      steps: { steps: [
        { tex: '1,\\ 3,\\ 7,\\ 9', text: 'Check that the list is sorted. Crossing off from the ends only works when the values are in order of size.' },
        { tex: '\\text{cross off } 1 \\text{ and } 9', text: 'Cross off the smallest and the largest. Removing one from each end keeps the same number of values on each side of the middle.' },
        { tex: '3,\\ 7', text: 'Two values are left and neither can be crossed off evenly, so they are the middle pair. With an even count the middle is shared.' },
        { tex: '\\tfrac{3+7}{2} = 5', text: 'Average the pair by adding and dividing by 2. This gives the point halfway between them, which is the median.' },
      ], answer: '\\text{median} = 5' },
    },
    { kind: 'protip', head: 'Let the shape choose for you', body: 'Symmetric data, no outliers → mean and median land close together, so use the mean. Skewed data or outliers → they split apart, so trust the median. If you compute both and they differ a lot, that gap itself is a clue an outlier is hiding.' },
    {
      kind: 'trap',
      head: 'Trap: forgetting to sort',
      body: 'Order is EVERYTHING for the median. In 9, 1, 7, 3 the two numbers in the middle are 1 and 7, but that means nothing yet. Sort to 1, 3, 7, 9 first. Then average 3 and 7 to get 5.',
      art: beforeAfter([9, 1, 7, 3], { rawMid: [1, 2], rawLabel: 'the middle here means nothing', mid: [1, 2], label: '(3 + 7) ÷ 2 = 5', caption: 'The middle position only gives the middle value after you sort.', alt: 'The list 9, 1, 7, 3 as given, then sorted as 1, 3, 7, 9 with the two middle values, 3 and 7, averaging to 5' }),
    },
    {
      kind: 'trap',
      head: 'Trap: even count, one middle',
      body: 'With 4 values there is no single middle value, so don\'t just grab the 2nd or the 3rd one. Take BOTH middle values and average them. For 2, 4, 6, 8 that\'s (4 + 6) ÷ 2 = 5.',
      art: row([2, 4, 6, 8], { count: true, mid: [1, 2], label: 'both are in the middle', title: 'Do not pick just one', caption: 'One value on each side of the pair, so 4 and 6 share the middle.', alt: 'The values 2, 4, 6, 8 numbered 1 to 4 with both middle values, 4 and 6, marked' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: fill in the score',
      body: 'Five numbers have mean 10; four are 6, 9, 12, 13. Find the fifth, then the median of all five. Use the mean to find the total first.',
      steps: { steps: [
        { tex: '10 \\times 5 = 50', text: 'Run the mean backwards. The mean times the count gives the sum, so five numbers with a mean of 10 must add up to 50.' },
        { tex: '6 + 9 + 12 + 13 = 40', text: 'Add the four known values. This is the part of the total of 50 that is already accounted for.' },
        { tex: '50 - 40 = 10', text: 'Subtract to find what is left. The missing fifth number has to be 10, or the total would not reach 50.' },
        { tex: '6,\\ 9,\\ 10,\\ 12,\\ 13', text: 'Sort all five values from smallest to biggest, because the median needs ordered data. Five values is an odd count.' },
        { tex: '\\text{slot 3} = 10', text: 'The middle of five is slot 3, which holds 10. So the fifth number and the median are both 10.' },
      ], answer: '\\text{fifth} = 10,\\ \\text{median} = 10' },
    },
    {
      kind: 'summary',
      head: 'The center toolkit',
      body: 'Mean = sum ÷ count; best for balanced data. Median = middle of the SORTED list; best when outliers lurk. Even count? Average the two middle values. Quartiles are medians of the two halves, and MAD averages the distances from the mean.',
      table: { head: ['center', 'formula', 'best when'], rows: [['mean', 'sum ÷ n', 'balanced data'], ['median', 'middle slot', 'outliers'], ['mode', 'most often', 'categories']], mark: 1, note: 'The shape of the data picks the tool, not your preference.' },
    },
  ],
  '6.SP-9': [
    {
      kind: 'objective',
      head: 'Master the three displays',
      body: 'Today you will read dot plots, histograms, and box plots like a pro — the three displays every 6th-grade statistician uses. Each has one decoding rule. Learn the rules and no data picture can hide anything from you.',
      art: panels([{ name: 'Dot plot', sub: '1 dot = 1 value', color: AMB, draw: miniDots([1, 3, 4, 2, 1], AMB) }, { name: 'Histogram', sub: 'height = count', color: SKY, draw: miniBars([2, 5, 4, 1], SKY, 0) }, { name: 'Box plot', sub: 'box = middle half', color: EMR, draw: miniBox(EMR) }], { title: 'One rule for each picture', caption: 'Learn one short rule per picture and you can read any of them.', alt: 'A small dot plot, a small histogram and a small box plot side by side' }),
    },
    {
      kind: 'concept',
      head: 'Dot plots: dots are data',
      body: 'On a DOT PLOT, each dot is exactly one data value sitting above its number on the line. Tall stacks mean common values; empty spots mean nobody got that value. To count anything, count dots.',
      why: 'Every dot is one data value, so a dot plot is a picture of the raw list. Counting dots counts values, and a stack is a tally drawn upright. No dot at a number means the value never occurred. Nothing is grouped, so you could rebuild the original list from the plot.',
      formula: { tex: '\\begin{gathered} \\text{height of a stack} \\\\ = \\text{how many times it occurred} \\end{gathered}', note: 'Count dots, never pixels. Each dot is exactly one value.', parts: [{ sym: '\\text{one dot}', means: 'a single value from the data set', tone: 'accent' }, { sym: '\\text{stack}', means: 'all the times that same value came up', tone: 'ok' }] },
      art: dots([1, 1, 2, 3, 3, 3, 3, 5], { lo: 0, hi: 6, mark: [3], point: { at: 3, label: '3 came up 4 times' }, title: 'Each dot is one data value', caption: 'No dots sit above 4, so nobody got a 4.', alt: 'A dot plot with two dots at 1, one at 2, four at 3, none at 4 and one at 5' }),
    },
    {
      kind: 'concept',
      head: 'Histograms: height is the count',
      body: 'A HISTOGRAM chops the number line into equal intervals (like 10–19, 20–29) and raises a bar over each. The bar\'s HEIGHT tells how many values landed in that interval. You lose the exact values but see the overall shape beautifully.',
      why: 'A histogram gives up exact values so it can handle lots of data: each value is dropped into the interval it belongs to, and only the count is kept. Height is that count. All the intervals have equal widths, so heights are a fair comparison, and that is why height tells you how many.',
      formula: { tex: '\\text{height} = \\text{values in that interval}', note: 'The width is the range it covers; the height is how many landed there.', parts: [{ sym: '\\text{width}', means: 'the interval of values the bar covers', tone: 'accent' }, { sym: '\\text{height}', means: 'the count, which is what the question wants', tone: 'ok' }] },
      art: hist(['0–9', '10–19', '20–29', '30–39', '40–49'], [2, 5, 8, 4, 1], { step: 2, mark: 2, title: 'Height answers "how many?"', caption: 'Follow the top of the bar across: eight values landed from 20 to 29.', alt: 'A histogram with bars of height 2, 5, 8, 4 and 1, and a dashed guide from the tallest bar, over 20 to 29, across to 8' }),
    },
    {
      kind: 'concept',
      head: 'Box plots: the middle 50%',
      body: 'A BOX PLOT is drawn from five numbers: minimum, Q1, median, Q3, maximum. The box runs from Q1 to Q3 and holds the middle 50% of the data. The line inside is the median. The whiskers reach the min and max.',
      why: 'Q1, the median and Q3 cut the sorted data into four groups with equal numbers of values. The box covers the middle two groups, which is half of all the data, so that is true however wide the box is. A narrow box means the middle half is packed close together.',
      formula: { tex: '\\text{box spans } Q_1 \\text{ to } Q_3', note: 'Half the data lives inside the box, however wide or narrow it looks.', parts: [{ sym: 'Q_1', means: 'a quarter of the values sit below this mark', tone: 'accent' }, { sym: 'Q_3', means: 'three quarters of the values sit below this', tone: 'ok' }] },
      art: boxPlot([4, 10, 14, 20, 28], 0, 30, { step: 5, title: 'Half the data lives inside the box', caption: 'From Q1 to Q3 is exactly 50% of the values — no matter how wide or narrow the box looks.' }),
    },
    {
      kind: 'example',
      head: 'What is one dot worth?',
      body: 'On a dot plot, each dot represents what? Think about how the plot is built and what a stack of dots tells you.',
      steps: { steps: [
        { tex: '\\text{one value} \\to \\text{one dot}', text: 'A dot plot is built by drawing one dot for every value in the data set. No value is skipped and none is drawn twice.' },
        { tex: '1 \\text{ dot} = 1 \\text{ value}', text: 'So a single dot stands for one single measurement, such as one student\'s answer or one test score.' },
        { tex: '\\text{stack} = \\text{count of that value}', text: 'Several dots over the same number mean that value occurred several times. A stack is simply a tally drawn upright.' },
      ], answer: '\\text{one data value}' },
      art: dots([3, 5, 5, 6], { lo: 1, hi: 8, mark: [5], point: { at: 5, label: 'two 5s, two dots' }, title: 'The data 3, 5, 5, 6 as a dot plot', alt: 'The data 3, 5, 5, 6 drawn as four dots, two of them stacked above 5' }),
    },
    {
      kind: 'example',
      head: 'Dots above the 3',
      body: 'A dot plot has 4 dots stacked above the value 3. How many measurements equal 3? Count the dots in that stack.',
      steps: { steps: [
        { tex: '\\text{count the stack over } 3', text: 'Look directly above the 3 on the scale. Each value sits above its own number, so that is the stack to read.' },
        { tex: '4 \\text{ dots}', text: 'Count the dots one by one instead of guessing from the height. There are four dots stacked above the 3.' },
        { tex: '4 \\text{ dots} \\to 4 \\text{ values}', text: 'Each dot stands for exactly one measurement, so four dots means four measurements in the data are equal to 3.' },
      ], answer: '4 \\text{ measurements}' },
    },
    {
      kind: 'example',
      head: 'Histogram bar, height 5',
      body: 'A histogram bar sits over the interval 10–19 and has height 5. How many values fall in that interval? Read the bar\'s height.',
      steps: { steps: [
        { tex: '\\text{find the bar over } 10\\text{–}19', text: 'Locate the interval the question names on the bottom axis. The bar standing over it is the only one we need to read.' },
        { tex: '\\text{follow the top across}', text: 'Trace from the top of the bar across to the count axis on the side. Reading the height this way avoids guessing.' },
        { tex: '\\text{height} = 5', text: 'The height is 5. On a histogram, height is the count of values in the interval, so five values landed between 10 and 19.' },
      ], answer: '5 \\text{ values}' },
    },
    {
      kind: 'example',
      head: 'Histogram bar, height 8',
      body: 'A bar over the interval 20–29 has height 8. How many values landed there, and can you tell exactly where in the range they are?',
      steps: { steps: [
        { tex: '\\text{bar over } 20\\text{–}29', text: 'Find the bar over the interval the question names. We read only that bar, since each bar covers its own separate interval.' },
        { tex: '\\text{height} = 8', text: 'Read its height off the count axis. A histogram bar\'s height is the number of values in the interval, so it is 8.' },
        { tex: '8 \\text{ values in } 20\\text{–}29', text: 'So eight values landed somewhere from 20 to 29. The bar adds them up as one count for the whole interval.' },
        { tex: '\\text{exact positions hidden}', text: 'The histogram will not tell you exactly where inside the range each value sits. That detail is traded away for the big picture.' },
      ], answer: '8 \\text{ values}' },
    },
    {
      kind: 'example',
      head: 'What does the box show?',
      body: 'On a box plot, what does the box itself represent? Look at which two numbers its edges are drawn at.',
      steps: { steps: [
        { tex: '\\text{left edge} = Q_1,\\ \\text{right edge} = Q_3', text: 'The box starts at the lower quartile and ends at the upper quartile, so those two numbers mark its edges.' },
        { tex: '25\\% \\text{ below } Q_1,\\ 25\\% \\text{ above } Q_3', text: 'A quarter of the data lies below Q1 and a quarter lies above Q3. Those outer quarters are the whiskers, not the box.' },
        { tex: '100\\% - 25\\% - 25\\% = 50\\%', text: 'Subtract the two outer quarters from the whole. What is left is the middle half of the data, which is inside the box.' },
      ], answer: '\\text{the middle 50\\% of the data}' },
    },
    {
      kind: 'example',
      head: 'Read a whole box plot',
      body: 'A box plot of quiz scores shows: min 4, Q1 6, median 7, Q3 9, max 10. Describe the middle half, the typical score and the full spread.',
      steps: { steps: [
        { tex: '4,\\ 6,\\ 7,\\ 9,\\ 10', text: 'Read the five numbers left to right: minimum, Q1, median, Q3, maximum. A box plot is built from exactly these five.' },
        { tex: 'Q_1 = 6 \\text{ to } Q_3 = 9', text: 'The box runs from 6 to 9, and the box holds the middle half of the data, so half the students scored between 6 and 9.' },
        { tex: '\\text{median} = 7', text: 'The line inside the box is the median. Half the students scored below 7 and half above, so 7 is the typical score.' },
        { tex: '10 - 4 = 6', text: 'Subtract the minimum from the maximum to get the range. The scores spread across 6 points from the lowest to the highest.' },
      ], answer: '\\text{middle half 6–9, typical 7, range 6}' },
      art: boxPlot([4, 6, 7, 9, 10], 0, 12, { step: 2, title: 'Min 4 · Q1 6 · median 7 · Q3 9 · max 10', caption: 'Read it left to right and you have all five numbers without a single calculation.' }),
    },
    {
      kind: 'example',
      head: 'Another way: IQR from a box plot',
      body: 'A box plot shows Q1 = 15 and Q3 = 35. Find the IQR by reading the two edges of the box.',
      steps: { steps: [
        { tex: 'Q_1 = 15', text: 'Read the left edge of the box. The lower quartile marks where the bottom quarter of the data ends.' },
        { tex: 'Q_3 = 35', text: 'Read the right edge of the box. The upper quartile marks where the top quarter of the data begins.' },
        { tex: '35 - 15 = 20', text: 'Subtract Q1 from Q3. The IQR is defined as that difference, which is also the width of the box.' },
      ], answer: '\\text{IQR} = 20' },
      art: boxPlot([5, 15, 22, 35, 45], 0, 50, { step: 10, title: 'IQR = 35 − 15 = 20', caption: 'The IQR is just the width of the box: the right edge minus the left edge.' }),
    },
    { kind: 'protip', head: 'Read the axes before the bars', body: 'Before answering ANY display question, read the bottom axis (what\'s being measured) and the side axis (what\'s being counted). Ten seconds of axis-reading prevents almost every wrong answer. THEN look at dots, bars, or boxes.' },
    {
      kind: 'trap',
      head: 'Trap: judging bars by width',
      body: 'In a histogram, the bar\'s HEIGHT equals the count — never the width. All bars share the same width because the intervals are equal, so width tells you nothing about counts. Height is the only number that answers "how many?"',
      compare: { cols: [{ title: 'Bar width', tex: '\\text{the interval}', lines: ['A range of values', 'Not a count'], tone: 'warn' }, { title: 'Bar height', tex: '\\text{the count}', lines: ['How many landed there', 'This is the answer'], tone: 'ok' }], note: 'A wide bar covers more ground; only its height says how many.' },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: where the median falls',
      body: 'A histogram has 2 values in 0–4, 5 in 5–9, 3 in 10–14. Which bar holds the median? Find the total, then count in to the middle values.',
      steps: { steps: [
        { tex: '2 + 5 + 3 = 10', text: 'Add the bar heights to find how many values there are. Each value lands in exactly one bar, so the total is 10.' },
        { tex: '\\text{middle: 5th and 6th}', text: 'Ten is an even count, so two values share the middle, the 5th and 6th in sorted order. The median lies between them.' },
        { tex: '0\\text{–}4: 1\\text{st–}2\\text{nd}', text: 'The values come out in order from the left. The first bar covers values 1 and 2, so it cannot hold the 5th or 6th.' },
        { tex: '5\\text{–}9: 3\\text{rd–}7\\text{th}', text: 'The second bar holds values 3 through 7, since 2 + 5 = 7, so the 5th and 6th both fall inside it.' },
      ], answer: '\\text{the bar over } 5\\text{–}9' },
    },
    { kind: 'summary', head: 'Three rules to rule them all', body: 'Dot plot: one dot = one value, so count dots. Histogram: bar HEIGHT = count in that interval. Box plot: box = middle 50% from Q1 to Q3, line = median, whiskers = min and max. Read the axes first, every time!' },
  ],
  '6.SP-10': [
    {
      kind: 'objective',
      head: 'The grand data summary',
      body: 'This is the capstone: given any data set, you will compute its mean, its median, and its range, then report a quick summary of shape, center, and spread. Everything you\'ve learned in statistics comes together today.',
      art: dots([4, 5, 5, 6, 6, 6, 7, 7, 8], { lo: 2, hi: 10, point: { at: 6, label: 'center 6' }, span: { from: 4, to: 8, label: 'spread: range 4' }, title: '9 values, both sides match', caption: 'Count, center, spread, shape: four facts describe the whole set.', alt: 'A symmetric dot plot of nine values from 4 to 8, center 6 and range 4' }),
    },
    {
      kind: 'concept',
      head: 'A summary has three parts',
      body: 'A complete summary gives the shape (symmetric or skewed?), the center (mean or median) and the spread (range = max − min). Think of it as the data\'s name tag: three facts that describe the whole set.',
      why: 'A summary answers three questions a listener cannot guess: what shape the values make, where the typical one is, and how far they reach. With those three, someone who never saw the data can still picture it. Leaving one out, such as a center with no spread, leaves a gap.',
      formula: { tex: '\\text{summary} = \\text{shape} + \\text{center} + \\text{spread}', note: 'Count the values first, then name all three and nothing gets missed.', parts: [{ sym: '\\text{shape}', means: 'symmetric, or skewed with a tail', tone: 'accent' }, { sym: '\\text{center}', means: 'the mean or median, whichever fits', tone: 'ok' }, { sym: '\\text{spread}', means: 'the range or IQR, so scatter is named', tone: 'warn' }] },
      art: dots([1, 1, 1, 2, 2, 3, 4, 7], { lo: 0, hi: 8, point: { at: 2, label: 'median 2' }, span: { from: 1, to: 7, label: 'range 7 − 1 = 6' }, title: 'Shape: skewed right', caption: 'The tail points right, the middle value is 2, and the values reach across 6.', alt: 'A dot plot of 1, 1, 1, 2, 2, 3, 4, 7 with a tail to the right, median 2 and range 6' }),
    },
    {
      kind: 'concept',
      head: 'Compute center and spread',
      body: 'Center: mean = sum ÷ count, or median = middle of the sorted list. Spread: range = maximum − minimum. Sort the data once and the median, the max, and the min are all sitting right there.',
      why: 'The mean adds in every value and shares the total equally, so it uses all of the data. The range uses only the two ends, which makes it quick but jumpy. Sorting puts the ends and the middle in plain view, so a single sort serves the median, the max and the min.',
      formula: { tex: '\\text{mean} = \\dfrac{\\text{sum}}{n} \\qquad \\text{range} = \\text{max} - \\text{min}', note: 'One formula for where it sits, one for how far it reaches.', parts: [{ sym: '\\text{sum}', means: 'every value added into one total', tone: 'accent' }, { sym: '\\text{max} - \\text{min}', means: 'the full width from smallest to largest', tone: 'ok' }] },
      art: dots([10, 20, 30, 40, 50], { lo: 0, hi: 60, step: 10, point: { at: 30, label: 'mean 30, median 30' }, span: { from: 10, to: 50, label: 'range 50 − 10 = 40' }, caption: 'Evenly spaced data balances in the middle, so both centers agree.', alt: 'A dot plot of 10, 20, 30, 40, 50 with mean and median 30 and a range of 40' }),
    },
    {
      kind: 'concept',
      head: 'Pair the right center with the data',
      body: 'Outliers pull the MEAN but not the median. So for lopsided data or data with an extreme value, report the median as your center. For balanced data, the mean works great. The context picks the center!',
      why: 'A center should look like the data. The mean is dragged toward a far-off value and can land where nothing lives, while the median counts positions and stays among the crowd. In 2, 3, 4, 100 the mean is 27.25, near nothing, but the median 3.5 sits with the data.',
      formula: { tex: '\\text{outlier present} \\implies \\text{use the median}', note: 'Let the shape of the data choose, not habit.', parts: [{ sym: '\\text{symmetric}', means: 'no far-off values, so the mean is honest', tone: 'ok' }, { sym: '\\text{skewed}', means: 'one extreme drags the mean, so use median', tone: 'bad' }] },
      art: twoPlots([{ name: 'Balanced: use the mean', values: [2, 3, 4, 5, 6], marks: [{ at: 4, label: 'mean 4, median 4', color: ROSE }] }, { name: 'One outlier: use the median', values: [2, 3, 4, 5, 16], marks: [{ at: 4, label: 'median 4', color: AMB, to: 'left' }, { at: 6, label: 'mean 6', color: ROSE, to: 'right' }] }], { lo: 0, hi: 16, step: 2, alt: 'Two dot plots. For 2, 3, 4, 5, 6 the mean and median are both 4. For 2, 3, 4, 5, 16 the median is still 4 but the mean moves to 6' }),
    },
    {
      kind: 'example',
      head: 'Mean of 10, 20, 30, 40, 50',
      body: 'Find the mean of 10, 20, 30, 40, 50. Add the values, count them, then divide the total by the count.',
      steps: { steps: [
        { tex: '10 + 20 + 30 + 40 + 50 = 150', text: 'Add the values one at a time and keep a running total: 30, then 60, then 100, then 150. Small steps are easy to check.' },
        { tex: 'n = 5', text: 'Count the values. There are five, and that is how many equal shares the total of 150 will be split into.' },
        { tex: '150 \\div 5 = 30', text: 'Divide the total by the count. One hundred fifty shared five ways gives 30 each, so the mean is 30.' },
        { tex: '30 - 10 = 20 \\quad 50 - 30 = 20', text: 'Check: 10 and 50 sit the same distance, 20, from 30 on opposite sides, so 30 is a sensible balance point.' },
      ], answer: '\\text{mean} = 30' },
      art: beam([10, 20, 30, 40, 50], 30, { lo: 0, hi: 60, step: 10, pulls: true, note: '150 ÷ 5 = 30', alt: 'The values 10, 20, 30, 40, 50 on a beam balanced at 30, with equal distances of 10 and 20 on both sides' }),
    },
    {
      kind: 'example',
      head: 'Mean of 2, 4, 6, 8',
      body: 'Find the mean of 2, 4, 6, 8. Add the values into one total and share it among the four values.',
      steps: { steps: [
        { tex: '2 + 4 = 6,\\ 6 + 6 = 12,\\ 12 + 8 = 20', text: 'Add the values one at a time, keeping a running total. All four values go in, and the total comes to 20.' },
        { tex: 'n = 4', text: 'Count the values. There are four, so the total of 20 will be shared out among four equal portions.' },
        { tex: '20 \\div 4 = 5', text: 'Divide the total by the count. Twenty shared four ways gives 5 each, so the mean is 5.' },
        { tex: '\\tfrac{4+6}{2} = 5', text: 'Check with the median. The middle two values average to 5 too, which agrees because evenly spaced values balance in the middle.' },
      ], answer: '\\text{mean} = 5' },
    },
    {
      kind: 'example',
      head: 'Median of 3, 7, 1, 9, 5',
      body: 'Find the median of 3, 7, 1, 9, 5. The list is jumbled, so sort it before looking for the middle.',
      steps: { steps: [
        { tex: '1,\\ 3,\\ 5,\\ 7,\\ 9', text: 'Sort the values from smallest to biggest. The median is the middle of the sorted list, so the order must come first.' },
        { tex: 'n = 5', text: 'Count the values. Five is odd, so one value sits alone in the middle with no partner to average with.' },
        { tex: '\\tfrac{5+1}{2} = 3', text: 'Use the position formula. The middle is slot 3, which has two values before it and two after it.' },
        { tex: '\\text{cross off } 1, 9 \\text{ and } 3, 7', text: 'Check by crossing off pairs from both ends. Equal removals keep the middle in place, and only the 5 is left standing.' },
      ], answer: '\\text{median} = 5' },
      art: row([1, 3, 5, 7, 9], { mid: [2], cross: 2, label: 'median 5', title: 'Sort, then cross off in pairs', alt: 'The sorted values 1, 3, 5, 7, 9 with 1 and 9, then 3 and 7, crossed off, leaving 5' }),
    },
    {
      kind: 'example',
      head: 'Range of 12, 5, 18, 7, 20',
      body: 'Find the range of 12, 5, 18, 7, 20. Sort or scan the list for the largest and smallest values, then subtract.',
      steps: { steps: [
        { tex: '5,\\ 7,\\ 12,\\ 18,\\ 20', text: 'Sort the list from smallest to biggest. Then the minimum and maximum sit at the two ends, easy to find without missing one.' },
        { tex: '\\text{max} = 20,\\ \\text{min} = 5', text: 'Read the ends of the sorted list. The largest value is 20 and the smallest is 5, which mark the full stretch of the data.' },
        { tex: '20 - 5 = 15', text: 'Subtract the minimum from the maximum. That difference is the distance from one end of the data to the other.' },
      ], answer: '\\text{range} = 15' },
    },
    {
      kind: 'example',
      head: 'Range of 7, 2, 11, 4',
      body: 'Find the range of 7, 2, 11, 4. Sort the list so the largest and smallest values are easy to spot.',
      steps: { steps: [
        { tex: '2,\\ 4,\\ 7,\\ 11', text: 'Sort the list from smallest to biggest. After sorting, the smallest value is first and the largest is last.' },
        { tex: '\\text{max} = 11,\\ \\text{min} = 2', text: 'Read the two ends. The maximum is 11 and the minimum is 2, and the values in the middle do not affect the range.' },
        { tex: '11 - 2 = 9', text: 'Subtract the minimum from the maximum. The data stretches across 9 units from end to end.' },
      ], answer: '\\text{range} = 9' },
    },
    {
      kind: 'example',
      head: 'Full summary, start to finish',
      body: 'Summarize 3, 7, 1, 9, 5 with its count, center, spread and shape. Sort first, since the median and range both need it.',
      steps: { steps: [
        { tex: '1,\\ 3,\\ 5,\\ 7,\\ 9 \\quad n = 5', text: 'Sort the data and count it. Sorting makes the middle and the ends easy to read, and n = 5 is an odd count.' },
        { tex: '\\text{median} = 5', text: 'Center: the middle slot of five is the 3rd, which holds 5. It has two values below it and two above it.' },
        { tex: '\\text{mean} = \\tfrac{25}{5} = 5', text: 'Check with the mean. The values add to 25 and we divide by five. The mean equals the median, so the data is balanced.' },
        { tex: '9 - 1 = 8', text: 'Spread: subtract the smallest value from the largest to get the range. The data stretches across 8 units.' },
        { tex: '\\text{shape: symmetric}', text: 'Shape: the values are evenly spaced around 5 and none is far from the rest, so the data is symmetric with no outliers.' },
      ], answer: '\\text{five values, symmetric, center } 5,\\ \\text{range } 8' },
    },
    {
      kind: 'example',
      head: 'Another way: mean by symmetry',
      body: 'Find the mean of 10, 20, 30, 40, 50 without adding it all. Use the fact that the values are evenly spaced around the middle.',
      steps: { steps: [
        { tex: '10,\\ 20,\\ 30,\\ 40,\\ 50', text: 'Notice the pattern. The values go up by the same step, 10, every time, so they are evenly spaced along the number line.' },
        { tex: '30 - 10 = 20 \\quad 50 - 30 = 20', text: 'Compare the ends to the middle value, 30. The 10 is 20 below it and the 50 is 20 above it, which balance each other.' },
        { tex: '30 - 20 = 10 \\quad 40 - 30 = 10', text: 'The next pair, 20 and 40, also sits the same distance, 10, on opposite sides of 30. Every value pairs off and cancels.' },
        { tex: '\\text{balance point} = 30', text: 'When all the pulls cancel, the data balances at 30. The mean is the balance point, so it is 30, with no addition at all.' },
      ], answer: '\\text{mean} = 30' },
    },
    {
      kind: 'protip',
      head: 'Sort once, answer everything',
      body: 'Make sorting your very first move on ANY summary problem. A sorted list hands you the min and max (for range) and the middle (for median) with zero extra work. One sort powers the entire summary.',
      table: { head: ['step', 'what sorting gives you'], rows: [['1', 'the min and max sit at the ends'], ['2', 'the median sits in the middle'], ['3', 'the quartiles split each half']], mark: 1, note: 'One sort, and three of the five numbers are already in front of you.' },
    },
    {
      kind: 'trap',
      head: 'Trap: trusting unsorted data',
      body: 'The list 12, 5, 18, 7, 20 is out of order. Its last minus its first is 20 − 12 = 8, but the real range is 20 − 5 = 15. Its middle number is 18, but the real median is 12. SORT first!',
      art: beforeAfter([12, 5, 18, 7, 20], { rawMid: [2], rawLabel: '18 is not the median', mid: [2], label: 'median 12', caption: 'After sorting, the ends give the range and the middle gives the median.', alt: 'The list 12, 5, 18, 7, 20 as given with 18 in the middle, then sorted as 5, 7, 12, 18, 20 with the median 12 in the middle' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: summarize a data set',
      body: 'For 12, 8, 20, 8, 30, 8 give the mean, median, mode, and range. Sort the list first, because three of the four need it.',
      steps: { steps: [
        { tex: '12 + 8 + 20 + 8 + 30 + 8 = 86', text: 'Mean, step one: add every value, including all three 8s, because repeated values each count. The total is 86.' },
        { tex: '86 \\div 6 \\approx 14.3', text: 'Mean, step two: divide by the six values. The mean is about 14.3, rounded to one decimal place.' },
        { tex: '8,\\ 8,\\ 8,\\ 12,\\ 20,\\ 30', text: 'Sort from smallest to biggest. The median needs sorted data, and sorting also puts the min and max at the ends.' },
        { tex: '\\tfrac{8+12}{2} = 10', text: 'Median: six values is an even count, so average the middle two, the 3rd and 4th, which are 8 and 12.' },
        { tex: '\\text{mode} = 8,\\ \\text{range} = 30 - 8 = 22', text: 'The 8 appears three times, more than any other value, so it is the mode. Largest minus smallest gives a range of 22.' },
      ], answer: '\\text{mean} \\approx 14.3,\\ \\text{median } 10,\\ \\text{mode } 8,\\ \\text{range } 22' },
    },
    { kind: 'summary', head: 'You\'re a data summarizer now', body: 'Every summary: shape, center, spread. Mean = sum ÷ count; median = middle of the SORTED list; range = max − min. Outliers pull the mean, so pick the median when data is lopsided. Sort first, and the numbers line up for you!' },
  ],
};
