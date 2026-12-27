import type { SlideArt, SlideBank } from './types';
import {
  AMB, EMR, INK, ROSE, SKY, VIO, W, areaModel, arrow, art, axes, boxLabel, dot, draws, fades, flow, fractionBar,
  head, line, numberLine, path, polygon, rect, text,
} from '../slideArt';

// ── drawings only this course needs ────────────────────────────────────────

/** The top edge of a drawing: its title. */
const titled = (s: string): string => text(W / 2, 26, s, { size: 13, fill: VIO });

/**
 * A place-value chart: one column per place, one number per row. A decimal
 * point is drawn on the line between the ones and the tenths.
 */
export function placeChart(
  cols: string[],
  rows: { left?: string; cells: string[]; color?: string; hot?: number }[],
  o: { title: string; caption: string; alt: string; pointAfter?: number; foot?: string; size?: number },
): SlideArt {
  const leftW = rows.some((r) => r.left) ? 62 : 0;
  const x0 = 14 + leftW, cw = (W - 28 - leftW) / cols.length, y0 = 76;
  const rh = Math.min(44, 150 / rows.length);
  let b = titled(o.title);
  cols.forEach((c, i) => { b += boxLabel(x0 + (i + 0.5) * cw, 56, c, cw - 4, { size: cols.length > 4 ? 11.5 : 12.5 }); });
  rows.forEach((r, ri) => {
    const y = y0 + ri * rh, col = r.color ?? SKY;
    if (r.left) b += text(x0 - 8, y + rh / 2 + 4, r.left, { size: 12.5, fill: col, anchor: 'end' });
    cols.forEach((_, i) => {
      const hot = r.hot === i;
      const v = r.cells[i] ?? '';
      const c = hot ? AMB : col;
      b += rect(x0 + i * cw + 1.5, y + 1.5, cw - 3, rh - 3, c, v ? `${c}${hot ? '44' : '1c'}` : 'none', hot ? 2.6 : 1.4, 4);
      if (v) b += fades(text(x0 + (i + 0.5) * cw, y + rh / 2 + (o.size ?? 20) * 0.35, v, { size: o.size ?? 20, fill: hot ? AMB : INK }), 0.15 * ri);
    });
    if (o.pointAfter !== undefined && r.cells[o.pointAfter + 1]) b += dot(x0 + (o.pointAfter + 1) * cw, y + rh - 7, 4.5, ROSE);
  });
  if (o.foot) b += text(W / 2, y0 + rows.length * rh + 22, o.foot, { size: 13, fill: AMB });
  return art(o.alt, b, o.caption);
}

/** `count` equal parts of one amount, with the first `take` of them picked out. */
export function takeParts(
  count: number, take: number, each: string, whole: string, taken: string,
  o: { title: string; caption: string; alt: string },
): SlideArt {
  const x0 = 40, bw = (W - 80) / count, y = 100;
  let b = titled(o.title);
  b += line(x0, 78, W - x0, 78, INK, 1.8) + line(x0, 73, x0, 83, INK, 1.8) + line(W - x0, 73, W - x0, 83, INK, 1.8);
  b += text(W / 2, 68, whole, { size: 14 });
  for (let i = 0; i < count; i++) {
    const on = i < take;
    b += fades(rect(x0 + i * bw + 2, y, bw - 4, 56, on ? AMB : INK, on ? `${AMB}66` : 'none', on ? 2.8 : 1.4, 5), 0.1 * i);
    b += text(x0 + (i + 0.5) * bw, y + 34, each, { size: 19, fill: INK, op: on ? undefined : 0.8 });
  }
  const [a, z] = [x0 + 2, x0 + take * bw - 2];
  b += line(a, y + 74, z, y + 74, AMB, 2.2) + line(a, y + 68, a, y + 80, AMB, 2.2) + line(z, y + 68, z, y + 80, AMB, 2.2);
  b += text(x0 + (take * bw) / 2, y + 98, taken, { size: 15, fill: AMB });
  return art(o.alt, b, o.caption);
}

/**
 * Whole things side by side, each cut into the same number of parts. The first
 * `on` parts are filled; `numbers` counts them, otherwise `each` names them.
 */
export function wholesCut(
  wholes: number, parts: number, on: number,
  o: { title: string; caption: string; alt: string; numbers?: boolean; pieceLabel?: (n: number) => string; wholeLabel?: (i: number) => string; foot?: string; group?: number },
): SlideArt {
  const gap = 14, x0 = 16, ww = (W - 2 * x0 - gap * (wholes - 1)) / wholes, pw = ww / parts, y = 92, h = 60;
  let b = titled(o.title);
  for (let i = 0; i < wholes; i++) {
    const x = x0 + i * (ww + gap);
    b += text(x + ww / 2, y - 12, o.wholeLabel?.(i) ?? '1 whole', { size: 13 });
    for (let k = 0; k < parts; k++) {
      const n = i * parts + k;
      const col = n >= on ? INK : o.group ? [AMB, SKY, EMR][Math.floor(n / o.group) % 3] : AMB;
      b += fades(rect(x + k * pw, y, pw, h, col, n < on ? `${col}55` : 'none', n < on ? 1.8 : 1.2, 0), 0.04 * n);
      if (o.pieceLabel && n < on) b += text(x + (k + 0.5) * pw, y + h / 2 + 5, o.pieceLabel(n), { size: 12 });
      if (o.numbers && n < on) b += text(x + (k + 0.5) * pw, y + h / 2 + 5, String(n + 1), { size: pw < 18 ? 11.5 : 14 });
    }
    b += rect(x, y, ww, h, INK, 'none', 2.6, 3);
  }
  if (o.foot) b += text(W / 2, y + h + 34, o.foot, { size: 15, fill: AMB });
  return art(o.alt, b, o.caption);
}

/** Things stacked up, each cut into `people` parts: one person's part of each is filled. */
export function shareOut(things: number, people: number, thing: string, person: string): SlideArt {
  const x0 = 96, w = 286, pw = w / people, h = things > 2 ? 28 : 36, y0 = 46;
  let b = titled(`${things} ${thing}s, each cut into ${people} parts`);
  for (let i = 0; i < things; i++) {
    const y = y0 + i * (h + 8);
    b += text(x0 - 10, y + h / 2 + 4, `${thing} ${i + 1}`, { size: 12.5, anchor: 'end' });
    for (let k = 0; k < people; k++) b += fades(rect(x0 + k * pw, y, pw, h, k ? INK : AMB, k ? 'none' : `${AMB}77`, k ? 1.3 : 2.6, 2), 0.1 * i);
  }
  const y = y0 + things * (h + 8) + 16;
  b += arrow(x0 + pw / 2, y - 18, x0 + pw / 2, y - 4, AMB, 2.4);
  b += text(x0 - 10, y + h / 2 + 4, `one ${person}`, { size: 12.5, fill: AMB, anchor: 'end' });
  for (let k = 0; k < people; k++) b += fades(rect(x0 + k * pw, y, pw, h, k < things ? AMB : INK, k < things ? `${AMB}77` : 'none', k < things ? 2.6 : 1.3, 2), 0.5);
  b += text(x0 + w / 2, y + h + 24, `${things} ÷ ${people} = ${things}/${people} of a ${thing}`, { size: 15, fill: AMB });
  return art(
    `${things} ${thing}s each cut into ${people} equal parts with one part of each filled, and the filled parts put together to make ${things}/${people} of one ${thing}`,
    b, `Each ${person} takes one part from every ${thing}.`);
}

/** Equal jumps along a number line, starting at 0. */
export function jumps(step: number, n: number, o: { title: string; caption: string; alt: string; foot: string }): SlideArt {
  const x0 = 34, x1 = W - 34, y = 150, X = (i: number) => x0 + ((x1 - x0) * i) / n;
  let b = titled(o.title);
  b += line(x0 - 14, y, x1 + 14, y, INK, 2);
  for (let i = 0; i <= n; i++) {
    b += line(X(i), y - 5, X(i), y + 5, INK, 1.8) + dot(X(i), y, 5, i === n ? ROSE : SKY);
    b += text(X(i), y + 24, String(i * step), { size: 16, fill: i === n ? ROSE : INK });
    b += text(X(i), y + 44, ['1st', '2nd', '3rd'][i] ?? `${i + 1}th`, { size: 12, op: 0.8 });
    if (i < n) {
      const [a, z] = [X(i) + 4, X(i + 1) - 4], m = (a + z) / 2;
      b += fades(path(`M ${a} ${y - 9} Q ${m} ${y - 62} ${z} ${y - 9}`, AMB, 2.4) + head(m + 8, y - 36, z, y - 9, AMB, 2.4), 0.15 * i);
      b += text(m, y - 46, `+${step}`, { size: 14, fill: AMB });
    }
  }
  b += text(W / 2, y + 74, o.foot, { size: 14, fill: ROSE });
  return art(o.alt, b, o.caption);
}

/** A line plot with one X per measurement. */
export function xPlot(ticks: string[], counts: number[], o: { title: string; caption: string; unit: string; mark?: number }): SlideArt {
  const y = 190, x0 = 60, x1 = W - 60, X = (i: number) => x0 + ((x1 - x0) * i) / (ticks.length - 1), s = 6.5;
  let b = titled(o.title) + line(x0 - 28, y, x1 + 28, y, INK, 2);
  ticks.forEach((t, i) => {
    b += line(X(i), y - 5, X(i), y + 5, INK, 1.8) + text(X(i), y + 23, t, { size: 14 });
    const col = i === o.mark ? ROSE : AMB;
    for (let k = 0; k < counts[i]; k++) {
      const cy = y - 20 - k * 25;
      b += fades(line(X(i) - s, cy - s, X(i) + s, cy + s, col, 3.2) + line(X(i) - s, cy + s, X(i) + s, cy - s, col, 3.2), 0.1 + k * 0.06);
    }
  });
  b += text(W / 2, y + 46, o.unit, { size: 13 });
  return art(`A line plot with ${counts.map((c, i) => `${c} X${c === 1 ? '' : 's'} above ${ticks[i]}`).join(', ')}`, b, o.caption);
}

/** The walk to a point: across along the bottom, then straight up. */
export function walkTo(px: number, py: number, xMax: number, yMax: number, caption: string): SlideArt {
  const seq = (n: number) => Array.from({ length: n + 1 }, (_, i) => i);
  const ax = axes({ x: [0, xMax], y: [0, yMax] }, { ticks: { x: seq(xMax), y: seq(yMax) }, grid: true, pad: 30 });
  let b = text(W / 2, 15, `Across ${px}, then up ${py}`, { size: 13, fill: VIO }) + ax.body;
  b += draws(arrow(ax.X(0), ax.Y(0), ax.X(px) - 2, ax.Y(0), SKY, 4.5), 300);
  b += fades(arrow(ax.X(px), ax.Y(0), ax.X(px), ax.Y(py) + 9, EMR, 4.5), 0.8);
  b += text(ax.X(px / 2), ax.Y(0) - 10, `across ${px}`, { size: 14, fill: SKY });
  b += text(ax.X(px) + 10, ax.Y(py / 2) + 5, `up ${py}`, { size: 14, fill: EMR, anchor: 'start' });
  b += fades(dot(ax.X(px), ax.Y(py), 6.5, ROSE), 1.1) + text(ax.X(px), ax.Y(py) - 13, `(${px}, ${py})`, { size: 14, fill: ROSE });
  return art(`A coordinate grid with an arrow going ${px} across from the origin and another going ${py} up to the point (${px}, ${py})`, b, caption);
}

/** A box built from unit cubes, with its bottom layer picked out. Returns raw SVG. */
export function cubeStack(x: number, y: number, s: number, l: number, w: number, h: number): string {
  const dx = s * 0.46, dy = -s * 0.34;
  let b = '';
  for (let j = 0; j < h; j++) {
    const col = j === 0 && h > 1 ? AMB : SKY, fill = `${col}${j === 0 && h > 1 ? '66' : '2a'}`, yy = y - (j + 1) * s;
    for (let i = 0; i < l; i++) b += rect(x + i * s, yy, s, s, col, fill, 1.4, 0);
    for (let k = 0; k < w; k++) {
      const [a, c] = [x + l * s + k * dx, yy + k * dy];
      b += polygon([[a, c], [a + dx, c + dy], [a + dx, c + dy + s], [a, c + s]], col, fill, 1.4);
    }
  }
  const top = h > 1 ? SKY : AMB;
  for (let k = 0; k < w; k++) for (let i = 0; i < l; i++) {
    const [a, c] = [x + i * s + k * dx, y - h * s + k * dy];
    b += polygon([[a, c], [a + s, c], [a + s + dx, c + dy], [a + dx, c + dy]], top, `${top}2a`, 1.4);
  }
  return b;
}

/** A unit-cube box with its edges named and one layer called out. */
export function cubeBox(l: number, w: number, h: number, unit: string, s: number, total: string): SlideArt {
  const width = l * s + w * s * 0.46, x = (W - width) / 2 - 14, y = 194;
  const u = unit ? ` ${unit}` : '';
  let b = titled(`${h} layers of ${l * w} cubes`);
  b += cubeStack(x, y, s, l, w, h);
  b += text(x + (l * s) / 2, y + 19, `length ${l}${u}`, { size: 13 });
  b += text(x + l * s + (w * s * 0.46) / 2 + 12, y - (w * s * 0.34) / 2 + 16, `width ${w}${u}`, { size: 13, anchor: 'start' });
  b += text(x - 10, y - (h * s) / 2 + (h > 2 ? -8 : -14), 'height', { size: 13, anchor: 'end' }) + text(x - 10, y - (h * s) / 2 + (h > 2 ? 8 : 2), `${h}${u}`, { size: 13, anchor: 'end' });
  b += text(W / 2, 236, `bottom layer: ${l} × ${w} = ${l * w}`, { size: 14, fill: AMB });
  b += text(W / 2, 255, total, { size: 14, fill: SKY });
  return art(`A box of unit cubes ${l}${u} long, ${w}${u} wide and ${h}${u} tall, with the bottom layer of ${l * w} cubes in a different color`, b,
    `The bottom layer holds ${l * w} cubes. Stack ${h} of those layers.`);
}

/** 1/2 of 1/4 on one square: the quarter is tinted, the half of it is filled. */
function halfOfQuarter(): SlideArt {
  const s = 172, x0 = 124, y0 = 58, h = s / 4;
  let b = titled('half of a quarter');
  b += rect(x0, y0, s, h, SKY, `${SKY}55`, 0, 0);
  b += fades(rect(x0, y0, s / 2, h, AMB, `${AMB}bb`, 3, 0), 0.4);
  for (let i = 1; i < 4; i++) b += line(x0, y0 + i * h, x0 + s, y0 + i * h, INK, 1.4, undefined, 0.7);
  b += line(x0 + s / 2, y0, x0 + s / 2, y0 + s, INK, 1.4, undefined, 0.7) + rect(x0, y0, s, s, INK, 'none', 2.6, 2);
  b += text(x0 + s / 4, y0 + h / 2 + 7, '1/8', { size: 20 });
  b += text(x0 + s + 12, y0 + h / 2 + 5, 'top row:', { size: 13, fill: SKY, anchor: 'start' }) + text(x0 + s + 12, y0 + h / 2 + 22, '1/4', { size: 15, fill: SKY, anchor: 'start' });
  b += text(x0 - 12, y0 + h / 2 - 3, 'orange box:', { size: 13, fill: AMB, anchor: 'end' }) + text(x0 - 12, y0 + h / 2 + 14, 'half of it', { size: 13, fill: AMB, anchor: 'end' });
  b += text(x0 + s / 2, y0 + s + 22, '1 box out of 8', { size: 15, fill: AMB });
  return art('A square cut into 4 rows and 2 columns. The top row is one quarter, and half of that row, one box out of eight, is filled', b,
    'The square has 2 × 4 = 8 equal boxes. The orange one is 1/8.');
}

/** 0.50 and 0.45 on two hundredths grids, so the counts can be compared. */
function twoGrids(): SlideArt {
  const s = 15.5, y0 = 52;
  let b = titled('Each small square is one hundredth');
  const grid = (x0: number, n: number, col: string, a: string, c: string) => {
    let o = '';
    for (let i = 0; i < 100; i++) {
      const on = i < n, cx = x0 + Math.floor(i / 10) * s, cy = y0 + (i % 10) * s;
      o += rect(cx, cy, s, s, on ? col : INK, on ? `${col}88` : 'none', on ? 1.2 : 0.5, 0);
    }
    o += rect(x0, y0, s * 10, s * 10, INK, 'none', 2, 0);
    return o + text(x0 + s * 5, y0 + s * 10 + 22, a, { size: 16, fill: col }) + text(x0 + s * 5, y0 + s * 10 + 41, c, { size: 13, fill: col });
  };
  b += grid(26, 50, AMB, '0.5 = 0.50', '50 hundredths') + grid(W - 26 - s * 10, 45, SKY, '0.45', '45 hundredths');
  return art('Two grids of 100 small squares: 50 filled for 0.50 and 45 filled for 0.45', b, '0.5 fills 5 more squares than 0.45, so 0.5 is bigger.');
}

/** Three meter sticks laid over 300 centimeters. */
function meterSticks(): SlideArt {
  const x0 = 26, w = (W - 52) / 3;
  let b = titled('the same length, in two units');
  for (let i = 0; i < 3; i++) {
    b += fades(rect(x0 + i * w, 62, w - 3, 44, SKY, `${SKY}44`, 2.4, 4), 0.1 * i) + text(x0 + (i + 0.5) * w - 1, 90, '1 meter', { size: 16 });
    b += fades(rect(x0 + i * w, 128, w - 3, 44, EMR, `${EMR}2e`, 2.4, 4), 0.3 + 0.1 * i) + text(x0 + (i + 0.5) * w - 1, 160, '100 cm', { size: 16 });
    for (let k = 1; k < 10; k++) b += line(x0 + i * w + (k * (w - 3)) / 10, 128, x0 + i * w + (k * (w - 3)) / 10, k === 5 ? 141 : 136, EMR, 1.4);
  }
  b += line(x0, 190, W - x0 - 3, 190, INK, 1.8) + line(x0, 185, x0, 195, INK, 1.8) + line(W - x0 - 3, 185, W - x0 - 3, 195, INK, 1.8);
  b += text(W / 2, 216, '3 × 100 = 300 cm', { size: 17, fill: EMR });
  return art('Three meter sticks end to end, with 100 centimeters under each one, 300 centimeters in all', b, 'Centimeters are small, so it takes more of them: 300, not 3.');
}

/** The five facts to learn, one per row. */
function anchorList(): SlideArt {
  let b = titled('Five anchors to learn');
  [['1 meter', '100 centimeters'], ['1 kilogram', '1,000 grams'], ['1 foot', '12 inches'], ['1 gallon', '4 quarts'], ['1 hour', '60 minutes']].forEach(([a, c], i) => {
    const y = 44 + i * 41;
    b += fades(rect(30, y, 130, 33, SKY, `${SKY}2e`, 2, 6) + rect(196, y, 174, 33, AMB, `${AMB}2e`, 2, 6), 0.1 * i);
    b += text(95, y + 22, a, { size: 15 }) + text(178, y + 22, '=', { size: 17 }) + text(283, y + 22, c, { size: 15 });
  });
  return art('Five facts: 1 meter is 100 centimeters, 1 kilogram is 1,000 grams, 1 foot is 12 inches, 1 gallon is 4 quarts, 1 hour is 60 minutes', b);
}

/** A flat 3 × 2 grid of squares beside a 3 × 2 × 2 stack of cubes. */
function flatAndSolid(): SlideArt {
  let b = titled('squares cover it, cubes fill it');
  for (let i = 0; i < 6; i++) b += rect(34 + (i % 3) * 38, 100 + Math.floor(i / 3) * 38, 38, 38, SKY, `${SKY}44`, 2, 0);
  b += text(91, 76, 'Area', { size: 16, fill: SKY }) + text(91, 204, '3 × 2 = 6', { size: 15 }) + text(91, 224, 'square units', { size: 14, fill: SKY });
  b += cubeStack(232, 180, 36, 3, 2, 2);
  b += text(302, 76, 'Volume', { size: 16, fill: AMB }) + text(302, 204, '3 × 2 × 2 = 12', { size: 15 }) + text(302, 224, 'cubic units', { size: 14, fill: AMB });
  return art('A flat rectangle of 3 by 2 squares beside a box of 3 by 2 by 2 cubes', b, 'Two lengths give squares. Three lengths give cubes.');
}

// 5.F — Grade-5 Foundations. 12–14 slides per lesson, ~3 short sentences each,
// written for a 10–12-year-old: objective → concepts → simplest-to-fuller
// examples → pro tip → trap(s) → summary.
export const F5_SLIDES: SlideBank = {
  '5.F-1': [
    {
      kind: 'objective',
      head: 'Big numbers, no fear',
      body: 'Today you will read place value like a pro. Then you will multiply and divide big numbers by breaking them into easy chunks. No calculator needed!',
      art: flow([{ label: 'Read what each digit is worth', color: SKY }, { label: 'Break a big number into easy pieces', color: AMB }, { label: 'Put the pieces back together', color: EMR }], { title: 'The plan for big numbers' }),
    },
    {
      kind: 'concept',
      head: 'Every place is worth 10× more',
      body: 'Look at 47,283 in the chart. Each place is worth 10 times the place to its right. The 7 sits in the thousands place, so it is not just 7. It is worth 7,000.',
      formula: { tex: '\\ldots,\\ 1000,\\ 100,\\ 10,\\ 1', note: 'Each step left multiplies the place value by ten.', parts: [{ sym: '\\times 10', means: 'what each step to the left is worth', tone: 'accent' }, { sym: '\\text{digit}', means: 'is worth more or less depending on its place', tone: 'ok' }] },
      art: placeChart(
        ['ten thousands', 'thousands', 'hundreds', 'tens', 'ones'],
        [{ cells: ['4', '7', '2', '8', '3'], hot: 1 }, { cells: ['40,000', '7,000', '200', '80', '3'], hot: 1, color: EMR }],
        { title: '47,283: what each digit is worth', size: 17, foot: 'each place is worth 10 times the place to its right', caption: 'Top row: the digit. Bottom row: what it is worth in that place.', alt: 'A place-value chart of 47,283 with the 7 in the thousands column, worth 7,000' },
      ),
      table: {
        head: ['place', 'worth', '4 there means'],
        rows: [['ones', '1', '4'], ['tens', '10', '40'], ['hundreds', '100', '400'], ['thousands', '1,000', '4,000']],
        mark: 2,
        note: 'The digit never changes. Only the seat it sits in changes what it is worth.',
      },
      why: "We count in bundles of ten. Ten pennies make one dime, and ten dimes make one dollar. Numbers work the same way: ten ones make one ten, ten tens make one hundred. So each seat to the left holds bigger bundles, and the same digit is worth more there.",
    },
    {
      kind: 'concept',
      head: 'Multiplying big? Break it apart',
      body: 'You never have to multiply a big number all at once. For 24 × 13, split 13 into 10 and 3. Find 24 × 10 = 240 and 24 × 3 = 72. Then add the pieces: 240 + 72 = 312.',
      formula: { tex: '24 \\times 13 = 24(10) + 24(3)', note: 'Split the awkward number into friendly pieces, then add.', parts: [{ sym: '24(10)', means: 'the easy tens piece', tone: 'accent' }, { sym: '24(3)', means: 'the leftover piece, added on', tone: 'ok' }] },
      art: areaModel(
        [{ label: '24', w: 1 }],
        [{ label: '10', h: 2.4 }, { label: '3', h: 1 }],
        [['24 × 10 = 240'], ['24 × 3 = 72']],
        { title: '24 × 13, cut into two easy pieces', total: '240 + 72 = 312', caption: 'The whole rectangle is 24 × 13. Cutting it does not change its size.' },
      ),
      why: "Think of 13 bags with 24 candies in each. Ten of the bags hold 24 × 10 candies, and the other 3 bags hold 24 × 3 candies. Counting the bags in two piles changes nothing, so adding the two piles gives the same total as one big multiplication.",
    },
    {
      kind: 'concept',
      head: 'Dividing big? Peel off easy chunks',
      body: 'Division is just asking "how many fit?" For 432 ÷ 6, take off a chunk you know: 420 ÷ 6 = 70. That leaves 12, and 12 ÷ 6 = 2. So 432 ÷ 6 is 70 + 2 = 72.',
      formula: { tex: '432 \\div 6 = (420 + 12) \\div 6', note: 'Peel off a chunk you can divide in your head, then handle the rest.', parts: [{ sym: '420 \\div 6 = 70', means: 'a friendly chunk taken off first', tone: 'accent' }, { sym: '12 \\div 6 = 2', means: 'the small piece left, divided too', tone: 'ok' }] },
      steps: {
        steps: [
          { tex: '432 \\div 6', text: 'This is too big to know straight away, so we will not try to do it in one jump. We will split it into easy pieces.' },
          { tex: '420 \\div 6 = 70', text: 'Peel off a friendly chunk. We know 6 × 7 = 42, so 6 × 70 = 420, and 420 divides by 6 easily.' },
          { tex: '12 \\div 6 = 2', text: 'The leftover is 432 − 420 = 12. That small piece is easy to divide, because 6 goes into 12 exactly two times.' },
          { tex: '70 + 2', text: 'Add the two answers. Seventy groups of 6 plus two more groups of 6 is the whole number of groups.' },
        ],
        answer: '72',
      },
      why: "Dividing 432 by 6 asks how many groups of 6 fit inside 432. You can count those groups in handfuls: 70 groups use up 420, and the 12 left over holds 2 more groups. All the handfuls together are the full answer, just like paying with big bills first and coins last.",
    },
    {
      kind: 'example',
      head: 'Start simple: the value of a digit',
      body: 'What is the 5 worth in 4,562? Find the seat the 5 sits in, then multiply the digit by what that seat is worth.',
      steps: {
        steps: [
          { tex: '4{,}562 \\to \\text{ones, tens, hundreds}', text: 'Count the seats from the right. The 2 is in the ones seat, the 6 is in the tens seat, and the 5 is in the hundreds seat.' },
          { tex: '\\text{hundreds seat} = 100', text: 'The hundreds seat is worth 100, because each seat to the left is worth ten times the seat before it.' },
          { tex: '5 \\times 100 = 500', text: 'Multiply the digit by the worth of its seat. Five groups of one hundred is 500, just like five 100-dollar bills.' },
        ],
        answer: '500',
      },
      table: {
        head: ['digit', 'place', 'value'],
        rows: [['4', 'thousands', '4,000'], ['5', 'hundreds', '500'], ['6', 'tens', '60'], ['2', 'ones', '2'],],
        mark: 1,
        note: 'Read the seat, not just the digit — the 5 in the hundreds seat is worth 500.',
      },
    },
    {
      kind: 'example',
      head: 'One more digit: 28,514',
      body: 'What is the 8 worth in 28,514? Find its seat first, then use the worth of that seat.',
      steps: {
        steps: [
          { tex: '28{,}514 \\to 4,\\ 1,\\ 5,\\ 8,\\ 2', text: 'Count seats from the right: 4 is ones, 1 is tens, 5 is hundreds, and 8 is in the thousands seat.' },
          { tex: '\\text{thousands seat} = 1000', text: 'The thousands seat is worth 1,000. That is ten hundreds, and each seat to the left is ten times bigger.' },
          { tex: '8 \\times 1000 = 8000', text: 'Multiply the digit by the seat value. Eight bundles of one thousand make 8,000, so the 8 is not worth just 8.' },
        ],
        answer: '8000',
      },
    },
    {
      kind: 'example',
      head: 'Easy multiply: 60 × 40',
      body: 'How can you multiply 60 × 40 without a calculator? Pull the zeros out of the way and multiply the small numbers.',
      steps: {
        steps: [
          { tex: '60 \\times 40 = (6 \\times 10) \\times (4 \\times 10)', text: 'Write each number as a digit times ten. 60 is six tens and 40 is four tens. This hides the zeros for a moment.' },
          { tex: '6 \\times 4 = 24', text: 'Multiply the small numbers first. You already know this fact, and the order of multiplying does not change the answer.' },
          { tex: '10 \\times 10 = 100', text: 'The two tens we set aside multiply to 100. That is why two zeros are waiting to be stuck back on.' },
          { tex: '24 \\times 100 = 2400', text: 'Multiplying by 100 puts two zeros on the end of 24. So both zeros ride along and we get 2,400.' },
        ],
        answer: '2400',
      },
    },
    {
      kind: 'example',
      head: 'Bigger multiply: 24 × 13',
      body: 'Multiply 24 × 13 by cutting both numbers into tens and ones, like the picture. Four easy pieces, then add.',
      steps: {
        steps: [
          { tex: '24 = 20 + 4,\\quad 13 = 10 + 3', text: 'Split both numbers into tens and ones. Every piece of 24 must meet every piece of 13, so there will be four small products.' },
          { tex: '20 \\times 10 = 200,\\quad 20 \\times 3 = 60', text: 'Do the two products that use the 20. Each is a friendly one: a multiple of ten times a small number.' },
          { tex: '4 \\times 10 = 40,\\quad 4 \\times 3 = 12', text: 'Now do the two products that use the 4. These are the pieces people forget, and leaving them out makes the answer too small.' },
          { tex: '200 + 60 + 40 + 12 = 312', text: 'Add all four pieces. The big rectangle was cut into four small rectangles, so the total area is their sum.' },
        ],
        answer: '312',
      },
      art: areaModel(
        [{ label: '20', w: 3 }, { label: '4', w: 1 }],
        [{ label: '10', h: 2.2 }, { label: '3', h: 1 }],
        [['200', '40'], ['60', '12']],
        { title: '24 × 13, cut into four easy pieces', total: '200 + 40 + 60 + 12 = 312', caption: 'Every piece of 24 meets every piece of 13, so there are four boxes.' },
      ),
    },
    {
      kind: 'example',
      head: 'Divide in chunks: 432 ÷ 6',
      body: 'How many 6s fit in 432? Look for a friendly chunk you know, take it off, and deal with what is left.',
      steps: {
        steps: [
          { tex: '6 \\times 70 = 420', text: 'Pick a friendly chunk close to 432. Since 6 × 7 = 42, we know 6 × 70 = 420, which is very near 432.' },
          { tex: '420 \\div 6 = 70', text: 'That chunk holds exactly 70 sixes. Taking it off first means we have already counted most of the groups.' },
          { tex: '432 - 420 = 12,\\quad 12 \\div 6 = 2', text: 'Find the leftover: 432 minus 420 is 12. Six goes into 12 exactly two times, so two more groups fit.' },
          { tex: '70 + 2 = 72', text: 'Add the groups from each piece. Seventy sixes plus two sixes is 72 sixes, so the answer is 72.' },
        ],
        answer: '72',
      },
    },
    {
      kind: 'example',
      head: 'Another way: split the other number',
      body: 'Multiply 24 × 13 again, but this time break apart 24 instead of 13. Do you get the same answer?',
      steps: {
        steps: [
          { tex: '24 = 20 + 4', text: 'Split the 24 into 20 and 4 this time. Either number can be broken apart, because the answer is the same total either way.' },
          { tex: '20 \\times 13 = 260', text: 'Multiply the 20 by the whole 13. That is 2 × 13 = 26 tens, so 260. Zeros ride along at the end.' },
          { tex: '4 \\times 13 = 52', text: 'Multiply the 4 by the whole 13. Four groups of 10 is 40 and four groups of 3 is 12, and 40 + 12 is 52.' },
          { tex: '260 + 52 = 312', text: 'Add both pieces. The result matches the first method, which is a good check that neither split lost a piece.' },
        ],
        answer: '312',
      },
    },
    {
      kind: 'protip',
      head: 'Estimate first, always',
      body: 'Before you compute, round and guess: 24 × 13 is close to 24 × 10 = 240, so the real answer should be a bit more. If your final answer is wildly different from your estimate, you know to re-check. Great mathematicians estimate first.',
      compare: {
        cols: [
          { title: 'Rough guess', tex: '25 \\times 10 = 250', lines: ['Round both numbers', 'Takes two seconds'], tone: 'accent' },
          { title: 'Real answer', tex: '312', lines: ['Close to the guess', 'So it is believable'], tone: 'ok' },
        ],
        note: 'If your answer is nowhere near your guess, you dropped a piece somewhere.',
      },
    },
    {
      kind: 'trap',
      head: 'Trap: reading the digit alone',
      body: 'The 5 in 4,562 is NOT worth 5. A digit\'s value depends on its PLACE — that 5 is worth 500. Always ask "what place is it in?" before you answer.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '5 \\text{ means } 5', lines: ['Ignores the seat', '100 times too small'], tone: 'bad' },
          { title: 'Right', tex: '5 \\text{ in hundreds} = 500', lines: ['Seat decides the worth', 'Read the column'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'trap',
      head: 'Trap: forgetting a piece',
      body: 'When you split 24 × 13 into 24 × 10 and 24 × 3, you must add both pieces. Stopping at 240 is the most common mistake. Break apart, multiply each piece, then add them all.',
      compare: { cols: [{ title: 'Both pieces', tex: '240 + 72', lines: ['24×10 and 24×3', 'Total 312'], tone: 'ok' }, { title: 'One piece', tex: '240', lines: ['The 24×3 was dropped', 'Answer far too small'], tone: 'bad' }], note: 'Splitting only helps if you add every piece back.' },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: fill the theater',
      body: 'A theater has 18 rows with 15 seats in each row. How many seats are there in all? Pick a split that makes the math easy.',
      steps: {
        steps: [
          { tex: '18 \\times 15', text: 'Rows of seats means equal groups, so we multiply the number of rows by the seats in each row.' },
          { tex: '15 = 10 + 5', text: 'Break 15 into 10 and 5. Ten is easy to multiply by, and 5 is half of ten, so both pieces are friendly.' },
          { tex: '18 \\times 10 = 180,\\quad 18 \\times 5 = 90', text: 'Multiply 18 by each piece. Times 10 just adds a zero, and times 5 is half of that, so half of 180 is 90.' },
          { tex: '180 + 90 = 270', text: 'Add the two pieces together. Ten seats per row plus five seats per row gives all fifteen seats per row.' },
        ],
        answer: '270 \\text{ seats}',
      },
    },
    {
      kind: 'summary',
      head: 'You\'ve got big numbers handled',
      body: 'Place value: each spot is worth 10× the one to its right. Multiply by breaking numbers into tens and ones, then adding the pieces. Divide by peeling off easy chunks. Estimate first to catch mistakes!',
      art: flow([
          { label: 'round it — guess first' },
          { label: 'break it into easy pieces' },
          { label: 'do each piece' },
          { label: 'add the pieces back up' },
        ], { title: 'the big-number routine', caption: 'The same four moves work for multiplying and for dividing.' }),
    },
  ],
  '5.F-2': [
    {
      kind: 'objective',
      head: 'Adding fractions that don\'t match',
      body: 'Today you will add and subtract fractions — even when the bottoms (denominators) are different. The whole secret is making the pieces the same size first.',
      art: flow([{ label: 'Find a common denominator', color: SKY }, { label: 'Rename both fractions', color: AMB }, { label: 'Add the numerators only', color: EMR }], { title: 'Adding unlike fractions' }),
    },
    {
      kind: 'concept',
      head: 'Only same-size pieces combine',
      body: 'One slice of a pizza cut in halves is bigger than one slice of a pizza cut in thirds. You cannot count them as 2 slices of the same size. So add or subtract only when the denominators (bottoms) match.',
      formula: { tex: '\\tfrac{1}{2} + \\tfrac{1}{3} \\ne \\tfrac{2}{5}', note: 'Halves and thirds are different-sized pieces. Rename before adding.', parts: [{ sym: '\\text{halves}', means: 'bigger pieces, two to a whole', tone: 'accent' }, { sym: '\\text{thirds}', means: 'smaller pieces, three to a whole', tone: 'ok' }] },
      art: fractionBar(2, 1, { label: '1/2', second: { parts: 3, shaded: 1, label: '1/3' }, title: 'halves and thirds are different sizes', caption: 'You cannot add these tops — the pieces are not the same size yet.' }),
      why: "Adding fractions means counting pieces. Two slices and one slice make three slices only if every slice is the same size. A slice from a pizza cut in halves is bigger than a slice from a pizza cut in thirds, so you must cut them the same way before you count.",
    },
    {
      kind: 'concept',
      head: 'Make a common denominator',
      body: 'Rewrite each fraction so both have the same bottom number. Pick a number both denominators divide into — often their least common multiple. For 2 and 3, that number is 6.',
      art: fractionBar(6, 3, { label: '3/6 (was 1/2)', second: { parts: 6, shaded: 2, label: '2/6 (was 1/3)' }, title: 'cut both into sixths', caption: 'Now every piece is the same size, so the tops can be added.' }),
      formula: {
        tex: '\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}',
        note: 'Rename both fractions so they share a bottom, then add the tops.',
      },
      why: "Cutting each piece into smaller equal pieces does not change how much pizza you have. Cut each half into 3 pieces and it is 3 sixths. Cut each third into 2 pieces and it is 2 sixths. Now both are in sixths, so they can be counted together.",
    },
    {
      kind: 'concept',
      head: 'Then add just the tops',
      body: 'Once the bottoms match, the pieces are the same size. Add or subtract ONLY the numerators — the denominator stays put. Finish by simplifying if you can.',
      formula: {
        tex: '\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d}',
        note: 'The bottom says what size the pieces are — it does not change when you add.',
        parts: [
          { sym: 'a + b', means: 'how many pieces you end up with', tone: 'ok' },
          { sym: 'd', means: 'the size of each piece — stays exactly as it was', tone: 'warn' },
        ],
      },
      why: "The bottom number only names the kind of piece, like the word dollars or cents. 3 fifths plus 2 fifths is 5 fifths, the same way 3 apples plus 2 apples is 5 apples. You count how many pieces you have, and the kind of piece stays the same.",
    },
    {
      kind: 'example',
      head: 'Warm-up: same bottoms already',
      body: 'What is 1/4 + 1/4? Check the bottoms first, then decide what to add.',
      steps: {
        steps: [
          { tex: '\\tfrac{1}{4} + \\tfrac{1}{4}', text: 'Look at the bottoms. Both are 4, so both pieces are fourths. The pieces are the same size and we can add right away.' },
          { tex: '\\tfrac{1 + 1}{4} = \\tfrac{2}{4}', text: 'Add the tops and keep the bottom. One slice plus one slice is two slices, and each slice is still a fourth.' },
          { tex: '\\tfrac{2}{4} = \\tfrac{2 \\div 2}{4 \\div 2} = \\tfrac{1}{2}', text: 'Simplify by dividing top and bottom by 2. Two slices out of four is the same amount of pizza as one half.' },
        ],
        answer: '\\tfrac{1}{2}',
      },
    },
    {
      kind: 'example',
      head: 'Subtract with same bottoms',
      body: 'What is 5/8 − 1/8? The pieces match, so think about taking slices away.',
      steps: {
        steps: [
          { tex: '\\tfrac{5}{8} - \\tfrac{1}{8}', text: 'Both fractions are eighths, so the pieces are the same size. That means we can subtract the tops right away.' },
          { tex: '\\tfrac{5 - 1}{8} = \\tfrac{4}{8}', text: 'Subtract the tops and keep the bottom. You have 5 slices and eat 1, so 4 slices are left, and they are still eighths.' },
          { tex: '\\tfrac{4}{8} = \\tfrac{4 \\div 4}{8 \\div 4} = \\tfrac{1}{2}', text: 'Simplify by dividing top and bottom by 4. Four slices out of eight is the same as half of the pizza.' },
        ],
        answer: '\\tfrac{1}{2}',
      },
    },
    {
      kind: 'example',
      head: 'Different bottoms: 1/2 + 1/3',
      body: 'Halves and thirds are different sizes. What size piece can both of them be cut into, so you can add?',
      steps: {
        steps: [
          { tex: '2 \\times 3 = 6', text: 'Find a bottom that both 2 and 3 go into. Six works, because 2 goes into 6 three times and 3 goes into 6 two times.' },
          { tex: '\\frac{1}{2} = \\frac{1 \\times 3}{2 \\times 3} = \\frac{3}{6}', text: 'Multiply the top and bottom by 3. That cuts each half into 3 pieces, so the amount stays the same but the pieces are sixths.' },
          { tex: '\\frac{1}{3} = \\frac{1 \\times 2}{3 \\times 2} = \\frac{2}{6}', text: 'Multiply the top and bottom by 2. That cuts each third into 2 pieces, so it is now 2 sixths with nothing lost.' },
          { tex: '\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}', text: 'The pieces are now the same size, so add the tops and keep the bottom. Three slices plus two slices is five sixths.' },
        ],
        answer: '\\frac{5}{6}',
      },
      art: fractionBar(6, 3, { label: '1/2 = 3/6', second: { parts: 6, shaded: 2, label: '1/3 = 2/6' }, title: '3 sixths and 2 sixths make 5 sixths', caption: 'All the pieces are sixths now, so count them: 3 + 2 = 5.' }),
    },
    {
      kind: 'example',
      head: 'Subtract: 3/4 − 1/2',
      body: 'What is 3/4 − 1/2? The bottoms are different, so first find a size of piece that fits both.',
      steps: {
        steps: [
          { tex: '2 \\text{ goes into } 4', text: 'Check if one bottom fits in the other. Two goes into 4, so fourths will work as the common size for both fractions.' },
          { tex: '\\tfrac{1}{2} = \\tfrac{1 \\times 2}{2 \\times 2} = \\tfrac{2}{4}', text: 'Rename the half as fourths. Multiply top and bottom by 2, which cuts the half into two pieces without changing how much it is.' },
          { tex: '\\tfrac{3}{4} - \\tfrac{2}{4} = \\tfrac{3 - 2}{4}', text: 'Now both are fourths, so subtract the tops and keep the bottom. You have 3 slices and take away 2.' },
          { tex: '\\tfrac{1}{4}', text: 'One slice is left and each slice is a fourth. It cannot be simplified, because 1 and 4 share no factor except 1.' },
        ],
        answer: '\\tfrac{1}{4}',
      },
    },
    {
      kind: 'example',
      head: 'Answer bigger than 1: 2/3 + 3/4',
      body: 'What is 2/3 + 3/4? Find a common size of piece, add, and watch for an answer that is more than one whole.',
      steps: {
        steps: [
          { tex: '3 \\times 4 = 12', text: 'Multiply the bottoms to get a size both fit. Twelve works, because 3 goes into 12 four times and 4 goes into 12 three times.' },
          { tex: '\\frac{2}{3} = \\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}', text: 'Multiply top and bottom by 4. Whatever you do to the bottom you must do to the top, so the amount stays the same.' },
          { tex: '\\frac{3}{4} = \\frac{3 \\times 3}{4 \\times 3} = \\frac{9}{12}', text: 'Rename the second fraction too, multiplying top and bottom by 3. Now both are in twelfths, the same size of piece.' },
          { tex: '\\frac{8 + 9}{12} = \\frac{17}{12}', text: 'Add the tops and keep the bottom. Eight slices plus nine slices is 17 slices, and each slice is a twelfth.' },
          { tex: '\\frac{17}{12} = 1\\frac{5}{12}', text: 'Twelve twelfths make one whole, so take out 12 of the 17 slices. That leaves 1 whole and 5 twelfths.' },
        ],
        answer: '1\\frac{5}{12}',
      },
    },
    {
      kind: 'example',
      head: 'Another way: list the multiples',
      body: 'Add 1/4 + 1/6 by listing multiples of each bottom until you find one they share. That shared number is the new bottom.',
      steps: {
        steps: [
          { tex: '4,\\ 8,\\ 12 \\qquad 6,\\ 12', text: 'List the multiples of each bottom number. The first number that shows up in both lists is the smallest piece size both can use.' },
          { tex: '\\text{first match} = 12', text: 'Twelve is in both lists, so fourths and sixths can both be cut into twelfths. A smaller common size does not exist here.' },
          { tex: '\\tfrac{1}{4} = \\tfrac{3}{12},\\quad \\tfrac{1}{6} = \\tfrac{2}{12}', text: 'Rename each fraction. Fourths to twelfths means multiply by 3, and sixths to twelfths means multiply by 2, top and bottom both.' },
          { tex: '\\tfrac{3}{12} + \\tfrac{2}{12} = \\tfrac{5}{12}', text: 'Same size pieces now, so add the tops and keep the bottom. Three slices plus two slices is five twelfths.' },
        ],
        answer: '\\tfrac{5}{12}',
      },
      table: {
        head: ['count', 'multiples of 4', 'multiples of 6'],
        rows: [['1', '4', '6'], ['2', '8', '12'], ['3', '12', '18']],
        mark: 2,
        note: 'Walk down both lists until a number appears in each. 12 is in the 4 list (4 × 3) and in the 6 list (6 × 2).',
      },
    },
    {
      kind: 'protip',
      head: 'Multiply the bottoms in a pinch',
      body: 'Can\'t spot the least common multiple? Just multiply the two denominators — it ALWAYS works as a common denominator. For 1/2 + 1/3 that gives sixths right away. You might simplify at the end, and that\'s fine.',
      steps: {
        steps: [
          { tex: '\\tfrac{1}{3} + \\tfrac{1}{4}', text: 'The bottoms are 3 and 4, and neither fits inside the other, so there is no obvious common size of piece.' },
          { tex: '3 \\times 4 = 12', text: 'Multiply the bottoms. The result is always a number that both bottoms divide into, so it always works as a common size.' },
          { tex: '\\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{7}{12}', text: 'Rename both by multiplying top and bottom by the other fraction\'s bottom, then add the tops and keep the bottom.' },
        ],
        answer: '\\tfrac{7}{12}',
      },
    },
    {
      kind: 'trap',
      head: 'Trap: adding the bottoms',
      body: '1/2 + 1/3 is NOT 2/5! Never add denominators — they tell you the SIZE of the pieces, not how many you have. Make the sizes match first, then add only the tops.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}', lines: ['Adds the bottoms too', '2/5 is less than 1/2'], tone: 'bad' },
          { title: 'Right', tex: '\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}', lines: ['Bottom stays', 'Bigger than either piece'], tone: 'ok' },
        ],
        note: 'Adding two positive things must make something bigger. If it did not, check the bottom.',
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: three fractions',
      body: 'What is 1/2 + 1/3 + 1/4? You need one piece size that all three bottoms fit into.',
      steps: {
        steps: [
          { tex: '2,\\ 3,\\ 4 \\text{ all go into } 12', text: 'Find one bottom for all three fractions. Twelve works, since 2 goes into it 6 times, 3 goes 4 times, and 4 goes 3 times.' },
          { tex: '\\tfrac{1}{2} = \\tfrac{6}{12},\\quad \\tfrac{1}{3} = \\tfrac{4}{12},\\quad \\tfrac{1}{4} = \\tfrac{3}{12}', text: 'Rename each fraction by multiplying top and bottom by the same number. The amounts do not change, only the size of the pieces.' },
          { tex: '\\tfrac{6 + 4 + 3}{12} = \\tfrac{13}{12}', text: 'All the pieces are twelfths, so add the three tops and keep the bottom. That makes 13 slices, each one twelfth.' },
          { tex: '\\tfrac{13}{12} = 1\\tfrac{1}{12}', text: 'Twelve twelfths make one whole. Take 12 of the 13 slices out as a whole, and 1 twelfth is left over.' },
        ],
        answer: '1\\tfrac{1}{12}',
      },
    },
    {
      kind: 'summary',
      head: 'Same size, then combine',
      body: 'Fractions only add or subtract when the denominators match. Rewrite with a common denominator, combine the numerators, and simplify. That one habit makes every fraction problem doable.',
      art: flow([
          { label: 'are the bottoms the same?' },
          { label: 'no — rename both to match' },
          { label: 'add or subtract the tops' },
          { label: 'simplify if you can' },
        ], { title: 'the fraction routine', caption: 'Four steps, in this order, every single time.' }),
    },
  ],
  '5.F-3': [
    {
      kind: 'objective',
      head: 'Multiply & divide fractions',
      body: 'Today you will multiply fractions straight across, use "of" as multiply, and divide by asking "how many fit?". These three moves unlock a huge amount of math.',
      art: flow([{ label: 'Multiply straight across', color: SKY }, { label: 'To divide, flip the second', color: AMB }, { label: 'Simplify at the end', color: EMR }], { title: 'Fraction multiplication and division' }),
    },
    {
      kind: 'concept',
      head: 'Multiply straight across',
      body: 'Multiply the tops, then multiply the bottoms. For 1/2 × 1/4, the tops give 1 × 1 = 1 and the bottoms give 2 × 4 = 8. So half of a quarter is 1/8. Simplify at the end if you can.',
      formula: {
        tex: '\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}',
        note: 'Tops with tops, bottoms with bottoms. No common denominator needed.',
      },
      art: halfOfQuarter(),
      why: "Picture a square cut into 2 columns and 4 rows. That makes 2 × 4 = 8 equal boxes, so the bottoms multiply to tell you the size of each box. Taking half of one quarter keeps just 1 box, which is 1 × 1 on top. So the answer is one eighth. Taking part of a number makes it smaller. Multiplying by more than 1, like 9/8, makes it bigger.",
    },
    {
      kind: 'concept',
      head: '"Of" means multiply',
      body: '"2/3 of 12" means 2/3 × 12. The bottom number says split 12 into 3 equal parts, so each part is 4. The top number says take 2 of those parts. That makes 8.',
      formula: {
        tex: '\\tfrac{2}{3} \\text{ of } 12 = \\tfrac{2}{3} \\times 12 = 8',
        note: 'Whenever you hear "of" in a fraction question, write a times sign.',
      },
      art: takeParts(3, 2, '4', '12 in all', '2 of the 3 parts = 8', { title: '2/3 of 12', caption: 'The two filled parts are 2/3 of 12.', alt: 'A bar of 12 cut into 3 equal parts of 4, with 2 of the parts filled to show 8' }),
      why: "Three groups of 4 is 3 × 4, and we say it with the word of. A fraction of a number works the same way. Two thirds of 12 means split 12 into 3 equal parts, which is 4 each, and take 2 of those parts, which is 8.",
    },
    {
      kind: 'concept',
      head: 'Dividing asks "how many fit?"',
      body: '4 ÷ 1/3 asks: how many thirds fit inside 4 wholes? Each whole holds 3 thirds, so 4 wholes hold 4 × 3 = 12. Dividing by a fraction less than 1 gives a bigger answer.',
      formula: { tex: 'a \\div \\tfrac{1}{n} = a \\times n', note: 'Every whole holds n of the small pieces, so multiply by n.', parts: [{ sym: '\\tfrac{1}{n}', means: 'the small piece you are fitting in', tone: 'accent' }, { sym: '\\times n', means: 'each whole holds n pieces, so the count grows', tone: 'ok' }] },
      art: wholesCut(4, 3, 12, { title: '4 ÷ 1/3: how many thirds fit in 4?', numbers: true, foot: '4 wholes × 3 thirds each = 12', caption: 'Count the thirds: 12 of them fit in 4 wholes.', alt: 'Four whole bars, each cut into 3 thirds, with the thirds numbered from 1 to 12' }),
      why: "Every whole holds n pieces of size 1/n, like 4 quarters in one dollar. So 4 wholes hold 4 groups of n pieces, which is 4 × n. Dividing by a fraction counts how many small pieces fit, and small pieces fit many times, so the answer grows.",
    },
    {
      kind: 'example',
      head: 'Simplest multiply: 1/2 × 1/4',
      body: 'What is half of a quarter? Think of a quarter slice of toast cut in half. Use the multiply-across rule to find out how big one piece is.',
      steps: {
        steps: [
          { tex: '\\tfrac12 \\times \\tfrac14', text: 'The word "of" means multiply, so half of a quarter is written as one half times one quarter.' },
          { tex: '\\tfrac{1 \\times 1}{2 \\times 4}', text: 'Multiply tops with tops and bottoms with bottoms. The tops count the pieces you keep, and the bottoms count how many pieces the whole is cut into.' },
          { tex: '\\tfrac{1}{8}', text: 'Cutting each of 4 slices in half makes 8 equal pieces in the whole, and you keep just one of them. That is one eighth.' },
          { tex: '\\tfrac18 < \\tfrac14', text: 'Check the size. Half of a quarter must be smaller than a quarter, and one eighth is smaller, so the answer makes sense.' },
        ],
        answer: '\\tfrac{1}{8}',
      },
    },
    {
      kind: 'example',
      head: 'Another: 1/3 × 1/2',
      body: 'What is a third of a half? Use the same multiply-across rule and then check that the size makes sense.',
      steps: {
        steps: [
          { tex: '\\tfrac13 \\times \\tfrac12', text: 'A third of a half means one third times one half, because the word "of" tells us to multiply the two fractions.' },
          { tex: '\\tfrac{1 \\times 1}{3 \\times 2}', text: 'Multiply the tops together and the bottoms together. Cutting each of the 2 halves into 3 pieces makes 6 pieces in the whole.' },
          { tex: '\\tfrac16', text: 'The tops give 1 times 1, which is 1. You keep just one of the 6 equal pieces, so the answer is one sixth.' },
          { tex: '\\tfrac16 < \\tfrac12', text: 'Check the size. A third of a half should be smaller than the half you started with, and one sixth is smaller than one half.' },
        ],
        answer: '\\tfrac{1}{6}',
      },
    },
    {
      kind: 'example',
      head: 'Fraction of a number: 2/3 of 12',
      body: 'What is 2/3 of 12? Split the 12 into equal parts first, then take the number of parts you need.',
      steps: {
        steps: [
          { tex: '\\tfrac23 \\times 12', text: 'The word "of" means multiply, so two thirds of 12 is written as two thirds times 12.' },
          { tex: '12 \\div 3 = 4', text: 'The bottom 3 says to split 12 into 3 equal parts. Each part is 4, so one third of 12 is 4.' },
          { tex: '2 \\times 4 = 8', text: 'The top 2 says to take two of those parts. Two groups of 4 make 8, so two thirds of 12 is 8.' },
          { tex: '\\tfrac{2 \\times 12}{3} = \\tfrac{24}{3} = 8', text: 'Check by multiplying straight across: 24 divided by 3 is also 8, so both ways agree.' },
        ],
        answer: '8',
      },
    },
    {
      kind: 'example',
      head: 'Divide: 6 ÷ 1/2',
      body: 'How many halves fit inside 6 wholes? Think of 6 pizzas, each cut into halves. Count the half-slices.',
      steps: {
        steps: [
          { tex: '6 \\div \\tfrac{1}{2}', text: 'Dividing asks how many fit. Here we are asking how many pieces of size one half fit inside 6 wholes.' },
          { tex: '1 \\text{ whole} = 2 \\text{ halves}', text: 'Each whole pizza holds exactly 2 half-slices. Halves are small, so lots of them fit in each whole.' },
          { tex: '6 \\times 2 = 12', text: 'Six wholes with 2 halves in each makes 6 times 2 halves. This is the same as flipping one half to 2 over 1 and multiplying.' },
          { tex: '12 \\times \\tfrac12 = 6', text: 'Check by multiplying back. Twelve halves is 12 times one half, which is 6, so the answer is right and bigger than 6.' },
        ],
        answer: '12',
      },
      art: wholesCut(6, 2, 12, { title: '6 ÷ 1/2: how many halves fit in 6?', numbers: true, wholeLabel: (i) => `pizza ${i + 1}`, foot: '6 pizzas × 2 halves each = 12', caption: 'Each pizza is cut into 2 halves.', alt: 'Six bars for six pizzas, each cut into 2 halves, with the halves numbered from 1 to 12' }),
    },
    {
      kind: 'example',
      head: 'Divide: 3 ÷ 1/4',
      body: 'How many quarters fit inside 3 wholes? Think of 3 dollars and count the quarters.',
      steps: {
        steps: [
          { tex: '3 \\div \\tfrac{1}{4}', text: 'This asks how many pieces of size one quarter fit inside 3 wholes, which is the how-many-fit meaning of division.' },
          { tex: '1 \\text{ whole} = 4 \\text{ quarters}', text: 'One whole holds 4 quarters, just like 4 quarter coins make a dollar. So each whole adds 4 pieces to the count.' },
          { tex: '3 \\times 4 = 12', text: 'Three wholes with 4 quarters each is 3 times 4. This is the same as flipping one quarter to 4 over 1 and multiplying.' },
          { tex: '12 \\times \\tfrac14 = 3', text: 'Check by multiplying back. Twelve quarters is 12 times one quarter, which is 3, so the answer 12 is right.' },
        ],
        answer: '12',
      },
    },
    {
      kind: 'example',
      head: 'Another way: multiply straight across',
      body: 'Find 2/3 of 12 again, but this time use the multiply-across rule right away, with no dividing first.',
      steps: {
        steps: [
          { tex: '12 = \\tfrac{12}{1}', text: 'Write the whole number as a fraction over 1. Dividing by 1 changes nothing, and now both numbers are fractions we can multiply across.' },
          { tex: '\\tfrac23 \\times \\tfrac{12}{1} = \\tfrac{2 \\times 12}{3 \\times 1}', text: 'Multiply the tops together and the bottoms together. This is the rule for any two fractions.' },
          { tex: '\\tfrac{24}{3} = 24 \\div 3 = 8', text: 'A fraction bar means divide, so 24 over 3 is 24 divided by 3. That is 8.' },
          { tex: '2 \\times 12 \\div 3 = 12 \\div 3 \\times 2', text: 'This matches the first way. Multiplying and dividing in a different order gives the same result, so both methods give 8.' },
        ],
        answer: '8',
      },
    },
    {
      kind: 'protip',
      head: 'Flip and multiply',
      body: 'Dividing by a fraction = multiplying by its reciprocal (the flip). 6 ÷ 1/2 = 6 × 2/1 = 12. Flip the SECOND number only, then multiply straight across. It works for dividing by a whole number too: 1/2 ÷ 4 = 1/2 × 1/4 = 1/8.',
      formula: {
        tex: 'a \\div \\frac{c}{d} = a \\times \\frac{d}{c}',
        note: 'Turn the second fraction upside down and the division becomes a multiplication.',
      },
      why: 'Dividing by 1/2 asks how many halves fit, and every whole holds 2 halves, so you multiply by 2. The 2 is just 1/2 turned upside down. The same thing happens for every fraction.',
    },
    {
      kind: 'trap',
      head: 'Trap: expecting division to shrink',
      body: 'With whole numbers, dividing makes things smaller — but dividing by a fraction less than 1 makes them bigger! 6 ÷ 1/2 = 12, not 3. If you\'re splitting into pieces smaller than 1, MORE pieces fit.',
      compare: {
        cols: [
          { title: 'Divide by 2', tex: '6 \\div 2 = 3', lines: ['Smaller — as expected'], tone: 'accent' },
          { title: 'Divide by ½', tex: '6 \\div \\tfrac{1}{2} = 12', lines: ['Bigger', 'Halves are small, so many fit'], tone: 'warn' },
        ],
        note: 'Dividing only shrinks when you divide by something bigger than 1.',
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: how many scoops',
      body: 'You have 2 1/2 cups of dough and each cookie needs 1/4 cup. How many cookies can you make? Ask how many quarter-cups fit.',
      steps: {
        steps: [
          { tex: '2\\tfrac12 \\div \\tfrac14', text: 'Making cookies means asking how many quarter-cups fit inside 2 and a half cups, so this is a division by a fraction.' },
          { tex: '2\\tfrac12 = \\tfrac{4}{2} + \\tfrac12 = \\tfrac52', text: 'Turn the mixed number into a fraction. Two wholes are 4 halves, and one more half makes 5 halves.' },
          { tex: '\\tfrac52 \\times \\tfrac41 = \\tfrac{20}{2}', text: 'Flip the second fraction and multiply across. Each cup holds 4 quarter-cups, so we multiply by 4.' },
          { tex: '\\tfrac{20}{2} = 10', text: 'Divide 20 by 2. Check with a picture: 2 cups hold 8 quarters and the half cup holds 2 more, which is 10 cookies.' },
        ],
        answer: '10 \\text{ cookies}',
      },
    },
    {
      kind: 'summary',
      head: 'Three moves to remember',
      body: 'Multiply fractions straight across (tops × tops, bottoms × bottoms). "Of" means multiply. Divide by a fraction by flipping it and multiplying — the answer grows because small pieces fit many times.',
      art: flow([
          { label: 'multiply — straight across' },
          { label: '"of" — write a times sign' },
          { label: 'divide — flip, then multiply' },
        ], { title: 'the whole unit in three lines', caption: 'Everything else this unit is one of these three moves.' }),
    },
  ],
  '5.F-4': [
    {
      kind: 'objective',
      head: 'Decimals, decoded',
      body: 'Today you will compare, round, add, subtract, multiply, and divide decimals. The secret weapon: line up the decimal points and give numbers the same number of places.',
      art: flow([{ label: 'Line up the points', color: SKY }, { label: 'Pad with zeros', color: AMB }, { label: 'Count places when multiplying', color: EMR }], { title: 'Decimals without the guesswork' }),
    },
    {
      kind: 'concept',
      head: 'Line up the points',
      body: 'To add or subtract decimals, stack them with the decimal points in a straight line. If one number is shorter, write zeros on its right end. 0.2 is the same as 0.20. Then add or subtract each column the usual way.',
      formula: { tex: '\\text{align the points, not the last digits}', note: 'The decimal point is the anchor everything lines up against.', parts: [{ sym: '\\text{point}', means: 'stacked in one column, top to bottom', tone: 'accent' }, { sym: '\\text{last digit}', means: 'lining these up instead is the classic slip', tone: 'bad' }] },
      art: placeChart(
        ['ones', 'tenths', 'hundredths'],
        [{ left: '0.2', cells: ['0', '2', '0'], color: SKY }, { left: '+ 0.35', cells: ['0', '3', '5'], color: EMR }, { left: '= 0.55', cells: ['0', '5', '5'], color: AMB }],
        { title: '0.2 + 0.35 in columns', pointAfter: 0, caption: 'The red dots are the decimal points, all in one line. Tenths sit over tenths.', alt: 'A place-value chart adding 0.20 and 0.35 to get 0.55, with the three decimal points in one line' },
      ),
      why: "Each column in a decimal has its own size: tenths, hundredths, and so on. Only the same kind of piece can be added, just like dollars go with dollars and cents go with cents. The point marks where the ones end, so lining up the points puts like with like.",
    },
    {
      kind: 'concept',
      head: 'Compare with equal places',
      body: 'Which is bigger, 0.5 or 0.45? Give both numbers two decimal places: 0.50 and 0.45. Now both count hundredths. 50 hundredths is more than 45 hundredths, so 0.5 is bigger.',
      formula: { tex: '0.5 = 0.50 > 0.45', note: 'Give both the same number of places and the bigger one is obvious.', parts: [{ sym: '0.50', means: 'fifty hundredths', tone: 'accent' }, { sym: '0.45', means: 'forty-five hundredths, so smaller', tone: 'ok' }] },
      art: twoGrids(),
      table: {
        head: ['number', 'padded', 'so'],
        rows: [['0.7', '0.70', 'seventy hundredths'], ['0.65', '0.65', 'sixty-five hundredths'], ['', '', '0.7 is bigger']],
        mark: 2,
        note: 'Add zeros on the end until both have the same number of places — then just compare.',
      },
      why: "Writing a zero on the end of a decimal does not change its size. 0.5 is 5 tenths, and cutting each tenth into 10 hundredths makes it 50 hundredths. Once both numbers count the same size of piece, you just compare the counts, like 50 cents against 45 cents.",
    },
    {
      kind: 'concept',
      head: 'Multiplying: count the places',
      body: 'Multiply decimals as if they were whole numbers, then place the point. Count the decimal places in both factors and give the answer that many. Tenths × tenths = hundredths.',
      formula: {
        tex: '0.5 \\times 0.8 = 0.40',
        note: 'Multiply as whole numbers (5 × 8 = 40), then put back as many places as went in.',
        parts: [
          { sym: '1 + 1', means: 'one place in each number, so two places in the answer', tone: 'accent' },
          { sym: '0.40', means: 'forty hundredths — which is the same as 0.4', tone: 'ok' },
        ],
      },
      why: "A decimal is a fraction with a 10, 100, and so on on the bottom. 0.5 is 5/10 and 0.8 is 8/10. Multiplying across gives 40 over 100, and the two tens made the 100. Each decimal place is one factor of ten, so two places gives hundredths. Any decimal can be read as a fraction this way: 0.6 is 6/10, which simplifies to 3/5.",
    },
    {
      kind: 'example',
      head: 'Add: 0.2 + 0.35',
      body: 'What is 0.2 + 0.35? The two numbers have different numbers of places, so make them match before you add.',
      steps: {
        steps: [
          { tex: '0.2 = 0.20', text: 'Add a zero on the right of 0.2. This does not change its size, because 2 tenths is the same as 20 hundredths.' },
          { tex: '\\begin{array}{r} 0.20 \\\\ +\\ 0.35 \\end{array}', text: 'Stack the numbers with the decimal points in one column so that tenths sit over tenths and hundredths over hundredths.' },
          { tex: '20 + 35 = 55', text: 'Both are counted in hundredths now, so add them like whole numbers. Twenty hundredths plus thirty-five hundredths is 55 hundredths.' },
          { tex: '0.55', text: 'Write 55 hundredths as 0.55, with the point under the other two points. It is like 20 cents plus 35 cents making 55 cents.' },
        ],
        answer: '0.55',
      },
    },
    {
      kind: 'example',
      head: 'Round: 4.37 to the nearest tenth',
      body: 'What is 4.37 rounded to the nearest tenth? Find the two tenths it sits between, then decide which one is closer.',
      steps: {
        steps: [
          { tex: '4.3 < 4.37 < 4.4', text: 'Find the tenths on each side. 4.37 is past 4.3 but has not reached 4.4, so it must round to one of those two.' },
          { tex: '4.3\\underline{7}', text: 'Look at the digit just to the right of the tenths place. That is the 7 in the hundredths place, and it decides which way to go.' },
          { tex: '7 \\ge 5', text: 'If that digit is 5 or more, round up. If it is 4 or less, the tenths digit stays the same. Seven is more than 5, so round up.' },
          { tex: '4.37 \\approx 4.4', text: 'The 3 tenths go up to 4 tenths, and the hundredths drop off. Check: 4.37 is only 0.03 away from 4.4 but 0.07 away from 4.3.' },
        ],
        answer: '4.4',
      },
      art: numberLine(4.3, 4.4, [{ at: 4.3, label: '4.3', color: INK }, { at: 4.35, label: 'halfway', color: INK }, { at: 4.37, label: '4.37', color: AMB }, { at: 4.4, label: '4.4', color: ROSE }], { step: 1, title: '4.37 is past the halfway mark', caption: '4.35 is halfway. 4.37 is past it, so it is closer to 4.4.', alt: 'A number line from 4.3 to 4.4 with halfway at 4.35 and 4.37 closer to 4.4' }),
    },
    {
      kind: 'example',
      head: 'Subtract: 2 − 0.85',
      body: 'What is 2 − 0.85? Think of paying 85 cents out of two dollars. The whole number 2 has no decimal places, so give it some.',
      steps: {
        steps: [
          { tex: '2 = 2.00', text: 'Write 2 as 2.00. A whole number has an invisible decimal point on its right, and zeros after it do not change its value.' },
          { tex: '2.00 - 0.85 \\to 200 - 85', text: 'Both numbers now count hundredths, so we can subtract them as whole numbers. 2 dollars is 200 cents.' },
          { tex: '200 - 85 = 115', text: 'Subtract: 200 minus 80 is 120, and 120 minus 5 is 115. So there are 115 hundredths left.' },
          { tex: '115 \\text{ hundredths} = 1.15', text: 'Put the decimal point back. 115 cents is 1 dollar and 15 cents, which is 1.15. Check: 0.85 + 1.15 = 2.' },
        ],
        answer: '1.15',
      },
    },
    {
      kind: 'example',
      head: 'Multiply: 0.5 × 0.8',
      body: 'What is 0.5 × 0.8? Multiply as whole numbers first, then use the number of decimal places to put the point back.',
      steps: {
        steps: [
          { tex: '5 \\times 8 = 40', text: 'Ignore the points for a moment. 0.5 is 5 tenths and 0.8 is 8 tenths, so first multiply the whole numbers 5 and 8.' },
          { tex: '1 + 1 = 2 \\text{ places}', text: 'Count the decimal places that went in. Each number has one, and tenths times tenths gives hundredths, which is two places.' },
          { tex: '40 \\to 0.40', text: 'Put the point so the answer has two decimal places. 40 hundredths is 0.40, with the point two places from the right.' },
          { tex: '0.40 = 0.4', text: 'Drop the zero on the end because it adds nothing. Check: half of 0.8 is 0.4, so the answer fits.' },
        ],
        answer: '0.4',
      },
    },
    {
      kind: 'example',
      head: 'Divide by a decimal: 1.5 ÷ 0.3',
      body: 'How many groups of 0.3 fit inside 1.5? Dividing by a whole number is easier, so change both numbers first.',
      steps: {
        steps: [
          { tex: '1.5 \\div 0.3', text: 'Dividing asks how many fit. Here we want to know how many pieces of size 0.3 fit inside 1.5.' },
          { tex: '1.5 \\times 10 = 15,\\quad 0.3 \\times 10 = 3', text: 'Multiply both numbers by 10. When both grow by the same amount, the number of groups does not change, just like 15 dimes in piles of 3 dimes.' },
          { tex: '15 \\div 3 = 5', text: 'Now divide the whole numbers. Five threes make 15, so 5 groups fit.' },
          { tex: '5 \\times 0.3 = 1.5', text: 'Check by multiplying back. Five groups of 3 tenths is 15 tenths, which is 1.5, so the answer 5 is right.' },
        ],
        answer: '5',
      },
    },
    {
      kind: 'example',
      head: 'Another way: count the decimal places',
      body: 'Find 0.3 × 0.7 with the count-the-places shortcut, then check it a second way by turning the decimals into fractions.',
      steps: {
        steps: [
          { tex: '3 \\times 7 = 21', text: 'Ignore the decimal points and multiply the whole numbers 3 and 7. This is the digit part of the answer.' },
          { tex: '1 + 1 = 2 \\text{ places}', text: 'Count the decimal places in the two factors. Each has one, so the answer must have two decimal places, which are hundredths.' },
          { tex: '21 \\to 0.21', text: 'Put the point so there are two places after it. 21 hundredths is written 0.21.' },
          { tex: '\\tfrac{3}{10} \\times \\tfrac{7}{10} = \\tfrac{21}{100}', text: 'Check as fractions. Three tenths times seven tenths is 21 over 100, and 21 hundredths is 0.21, which matches the shortcut.' },
        ],
        answer: '0.21',
      },
      table: { head: ['problem', 'places in', 'answer'], rows: [['0.5 × 0.8', '1 + 1 = 2', '0.40'], ['1.5 × 4', '1 + 0 = 1', '6.0'], ['0.3 × 0.7', '1 + 1 = 2', '0.21']], mark: 2, note: 'Count the places in the factors and the answer gets the same total.' },
    },
    {
      kind: 'protip',
      head: 'Money is decimals in disguise',
      body: 'Think of decimals as dollars and cents: 0.5 is 50 cents, 0.45 is 45 cents. Comparing or adding money feels natural — use that instinct on any decimal problem.',
      steps: {
        steps: [
          { tex: '\\$2.35 = 235 \\text{ cents},\\quad \\$1.50 = 150 \\text{ cents}', text: 'Write each amount in cents. Cents are the hundredths, so this turns both decimals into plain whole numbers.' },
          { tex: '235 + 150 = 385', text: 'Add the whole numbers the way you always do. Because both are in cents, every digit is already in the right column.' },
          { tex: '385 \\text{ cents} = \\$3.85', text: 'Put the point back before the last two digits, because 100 cents make one dollar. That gives 3 dollars and 85 cents.' },
        ],
        answer: '\\$3.85',
      },
    },
    {
      kind: 'trap',
      head: 'Trap: "longer means bigger"',
      body: '0.45 has more digits than 0.5, but it is smaller. Length tells you nothing — place value does. Pad to equal places (0.50 vs 0.45) and then compare.',
      art: numberLine(0.4, 0.6, [{ at: 0.4, label: '0.4', color: INK }, { at: 0.45, label: '0.45', color: SKY }, { at: 0.5, label: '0.5', color: ROSE }, { at: 0.6, label: '0.6', color: INK }], { step: 0.1, title: 'More digits does not mean more', caption: '0.45 has more digits than 0.5, but it comes first on the number line, so 0.5 is bigger.' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '0.45 > 0.5', lines: ['More digits, so bigger?', 'No'], tone: 'bad' },
          { title: 'Right', tex: '0.50 > 0.45', lines: ['Pad to equal places', 'Then compare'], tone: 'ok' },
        ],
        note: 'A longer whole number is bigger. A longer decimal may not be, so write zeros first.',
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: making change',
      body: 'You buy a $2.50 drink and a $1.75 snack with a $5 bill. How much change do you get back? Find the total cost first.',
      steps: {
        steps: [
          { tex: '2.50 + 1.75', text: 'Find what you spend altogether. Both prices have two decimal places, so line up the points and add cents to cents.' },
          { tex: '250 + 175 = 425 \\to \\$4.25', text: 'In cents that is 250 plus 175, which makes 425. Write it back as dollars: 4 dollars and 25 cents.' },
          { tex: '5.00 - 4.25 = 500 - 425', text: 'Change is what is left from the 5 dollars. Write 5 as 5.00 so both numbers count cents, then subtract.' },
          { tex: '500 - 425 = 75 \\text{ cents}', text: 'The difference is 75 cents. Check: 4.25 plus 0.75 is 5.00, so adding the change to the cost gives the bill back.' },
        ],
        answer: '\\$0.75',
      },
    },
    {
      kind: 'summary',
      head: 'Points lined up, places counted',
      body: 'Add and subtract with decimal points aligned (pad with zeros). Compare by giving equal places. To round, look one place to the right. Multiply as whole numbers, then count decimal places. To divide by a decimal, multiply both numbers by 10 first.',
      compare: {
        cols: [
          { title: 'Adding', tex: '+ \\ \\text{or} \\ -', lines: ['Line up the points', 'Pad with zeros'], tone: 'accent' },
          { title: 'Multiplying', tex: '\\times', lines: ['Ignore the points', 'Count places at the end'], tone: 'ok' },
        ],
        note: 'Two different habits — mixing them up is where almost every mistake comes from.',
      },
    },
  ],
  '5.F-5': [
    {
      kind: 'objective',
      head: 'Convert units & measure space',
      body: 'Today you will convert between units (meters ↔ centimeters, feet ↔ inches) and find the volume of boxes. One rule decides multiply-or-divide every time.',
      art: flow([{ label: 'Know the fact: 1 m = 100 cm', color: SKY }, { label: 'Multiply or divide by it', color: AMB }, { label: 'Volume: multiply three lengths', color: EMR }], { title: 'Units and volume' }),
    },
    {
      kind: 'concept',
      head: 'Big → small: multiply',
      body: 'Going from a bigger unit to a smaller one means more pieces, so multiply. One meter is 100 centimeters. So 3 meters is 3 × 100 = 300 centimeters.',
      formula: { tex: '\\text{small} = \\text{big} \\times \\text{rate}', note: 'Smaller units take more of them, so the number must grow.', parts: [{ sym: '\\text{rate}', means: 'how many small units make one big one, such as 100', tone: 'accent' }, { sym: '\\times', means: 'because the count has to come out bigger', tone: 'ok' }] },
      art: meterSticks(),
      why: "A smaller unit is a smaller piece, so you need more of them to cover the same length. One meter stick is covered by 100 little centimeter pieces, like one dollar is 100 pennies. So 3 meter sticks need 3 groups of 100 pieces, which is 3 × 100.",
    },
    {
      kind: 'concept',
      head: 'Small → big: divide',
      body: 'Going from a smaller unit to a bigger one means fewer pieces, so divide. 400 cm = 400 ÷ 100 = 4 meters. Many small things bundle into few big things.',
      formula: { tex: '\\text{big} = \\dfrac{\\text{small}}{\\text{rate}}', note: 'Bigger units take fewer of them, so the number must shrink.', parts: [{ sym: '\\text{rate}', means: 'how many small units make one big one', tone: 'accent' }, { sym: '\\div', means: 'because the count has to come out smaller', tone: 'ok' }] },
      why: "Going the other way, you are bundling small pieces into big ones. Each big unit takes a full bundle of the small ones, like 100 pennies make one dollar. To find how many bundles you can make, you ask how many 100s fit in 400, which is 400 ÷ 100 = 4.",
    },
    {
      kind: 'concept',
      head: 'Memorize the anchors',
      body: 'An anchor is a fact that links two units, such as 1 foot = 12 inches. Learn these five by heart. Then every conversion is one multiplication or one division.',
      art: anchorList(),
      table: {
        head: ['from', 'to', 'do this'],
        rows: [['meters', 'centimeters', '× 100'], ['kilograms', 'grams', '× 1,000'], ['feet', 'inches', '× 12'], ['gallons', 'quarts', '× 4'], ['hours', 'minutes', '× 60']],
        note: 'To go back the other way, divide by the same number.',
      },
      why: "Every conversion is built from one fact: how many small units make one big unit. Once you know that fact, the rest is just multiplying or dividing by that number. It is like knowing 4 quarters make a dollar, which tells you that 3 dollars is 12 quarters.",
    },
    {
      kind: 'concept',
      head: 'Volume = length × width × height',
      body: 'Volume is the space inside a box, counted in little cubes. One layer of this box holds 3 × 2 = 6 cubes. It is 4 layers tall, so it holds 6 × 4 = 24 cubes. The answer is 24 cubic units.',
      formula: {
        tex: 'V = l \\times w \\times h',
        note: 'Three dimensions multiplied — which is why the answer is in cubic units.',
        parts: [
          { sym: 'l \\times w', means: 'the area of the base — one flat layer', tone: 'accent' },
          { sym: 'h', means: 'how many of those layers are stacked up', tone: 'ok' },
        ],
      },
      art: cubeBox(3, 2, 4, '', 30, '4 layers: 6 × 4 = 24 cubes'),
      why: "Volume counts little cubes that each measure 1 by 1 by 1. A flat layer along the floor holds length times width cubes, like rows of eggs in a carton. Stack that layer as many times as the height says, so you multiply by the height. Each cube is a cubic unit, so the answer is in cubic units. For a solid made of two boxes, find each volume and add them.",
    },
    {
      kind: 'example',
      head: 'Convert: 2 m to cm',
      body: 'How many centimeters are in 2 meters? Decide first whether the number should grow or shrink.',
      steps: {
        steps: [
          { tex: '1 \\text{ m} = 100 \\text{ cm}', text: 'Start from the anchor fact. One meter is as long as 100 centimeters, and every conversion between these two units uses it.' },
          { tex: '\\text{big unit} \\to \\text{small unit}', text: 'Meters are bigger than centimeters. Measuring with smaller units takes more of them, so the number should get bigger and we multiply.' },
          { tex: '2 \\times 100 = 200', text: 'Two meters is two groups of 100 centimeters. Multiply 2 by 100, which just puts two zeros on the end.' },
          { tex: '200 > 2', text: 'Sense check. The answer is a bigger number than the 2 we started with, as it should be because centimeters are tiny.' },
        ],
        answer: '200 \\text{ cm}',
      },
    },
    {
      kind: 'example',
      head: 'Convert: 5 ft to inches',
      body: 'How many inches are in 5 feet? Think about which unit is bigger and which way the number must move.',
      steps: {
        steps: [
          { tex: '1 \\text{ ft} = 12 \\text{ in}', text: 'Recall the anchor. One foot is the same length as 12 inches, so this is the rate we use to change units.' },
          { tex: '\\text{big unit} \\to \\text{small unit}', text: 'A foot is bigger than an inch. Going to the smaller unit means more pieces are needed, so the number grows and we multiply.' },
          { tex: '5 \\times 12 = 60', text: 'Five feet is five groups of 12 inches. Multiply: 5 times 10 is 50 and 5 times 2 is 10, and 50 plus 10 is 60.' },
        ],
        answer: '60 \\text{ in}',
      },
    },
    {
      kind: 'example',
      head: 'Convert back: 400 cm to m',
      body: 'How many meters are 400 centimeters? This time you go from the small unit to the big unit.',
      steps: {
        steps: [
          { tex: '100 \\text{ cm} = 1 \\text{ m}', text: 'Recall the metric anchor. A bundle of 100 centimeters makes exactly one meter, so we will count bundles.' },
          { tex: '\\text{small unit} \\to \\text{big unit}', text: 'Centimeters are smaller than meters. Big units need fewer pieces to cover the same length, so the number shrinks and we divide.' },
          { tex: '400 \\div 100 = 4', text: 'Ask how many bundles of 100 fit in 400. Dividing by 100 takes two zeros off the end, which leaves 4.' },
          { tex: '4 < 400', text: 'Sense check. The answer is a smaller number than 400, as it should be, because one meter is a long unit.' },
        ],
        answer: '4 \\text{ m}',
      },
    },
    {
      kind: 'example',
      head: 'Volume of a 3 × 2 × 4 box',
      body: 'How many unit cubes fill a box that is 3 long, 2 wide, and 4 tall? Build it one layer at a time.',
      steps: {
        steps: [
          { tex: '3 \\times 2 = 6', text: 'First fill the floor. Three cubes in a row and 2 rows means 6 cubes in the base layer, which is the length times the width.' },
          { tex: '\\text{4 layers high}', text: 'The height is 4, so we stack 4 layers that each look like the floor. Every layer holds the same 6 cubes.' },
          { tex: '6 \\times 4 = 24', text: 'Four layers with 6 cubes in each layer is 6 times 4. That is the same as multiplying all three edges.' },
          { tex: '24 \\text{ cubic units}', text: 'Write the units as cubic units, because we counted cubes that stretch in three directions, not flat squares.' },
        ],
        answer: '24 \\text{ cubic units}',
      },
    },
    {
      kind: 'example',
      head: 'Volume of a cube, edge 3',
      body: 'A cube has every edge the same length. What is the volume of a cube with edge 3?',
      steps: {
        steps: [
          { tex: 'l = w = h = 3', text: 'Every edge of a cube is the same, so the length, width and height are all 3. We can use the same volume rule as for any box.' },
          { tex: '3 \\times 3 = 9', text: 'Start with the floor layer. Three rows of 3 cubes each is 9 cubes, which is the length times the width.' },
          { tex: '9 \\times 3 = 27', text: 'The height is 3, so stack 3 layers of 9 cubes. That is 9 times 3, which is 27 cubes in all.' },
        ],
        answer: '27 \\text{ cubic units}',
      },
      art: cubeBox(3, 3, 3, '', 34, '3 layers: 9 × 3 = 27 cubes'),
    },
    {
      kind: 'example',
      head: 'Another way: base area times height',
      body: 'Find the volume of a box that is 5 long, 4 wide, and 3 tall by finding one layer first, and then stacking the layers.',
      steps: {
        steps: [
          { tex: '\\text{base} = 5 \\times 4 = 20', text: 'Find the area of the floor first. Five cubes in a row and 4 rows gives 20 cubes in one flat layer.' },
          { tex: '\\text{height} = 3 \\text{ layers}', text: 'The box is 3 tall, so it has 3 layers, and each layer is a copy of the floor with the same 20 cubes.' },
          { tex: '20 \\times 3 = 60', text: 'Multiply the base area by the number of layers. Three layers of 20 cubes is 60 cubes, so the volume is 60 cubic units.' },
          { tex: '4 \\times 3 = 12,\\quad 12 \\times 5 = 60', text: 'Check by multiplying in a different order. Order does not matter for multiplying, so we still get 60.' },
        ],
        answer: '60 \\text{ cubic units}',
      },
    },
    {
      kind: 'protip',
      head: 'Sanity-check the direction',
      body: 'After converting, ask: should my number be bigger or smaller? Converting 2 m to cm should give a bigger number (200) because centimeters are tiny. If the direction feels wrong, you multiplied when you should have divided.',
      compare: {
        cols: [
          { title: 'Big → small', tex: '\\times', lines: ['More of them', 'Number grows'], tone: 'ok' },
          { title: 'Small → big', tex: '\\div', lines: ['Fewer of them', 'Number shrinks'], tone: 'accent' },
        ],
        note: 'Ask "should this be more or fewer?" before you touch the calculator.',
      },
    },
    {
      kind: 'trap',
      head: 'Trap: volume vs area',
      body: 'Area covers a flat surface: multiply 2 lengths and count squares. Volume fills a box: multiply 3 lengths and count cubes. If a question asks how much fits inside, it wants volume, so do not stop after two lengths.',
      art: flatAndSolid(),
      compare: {
        cols: [
          { title: 'Area', tex: 'l \\times w', lines: ['Two dimensions', 'Square units'], tone: 'accent' },
          { title: 'Volume', tex: 'l \\times w \\times h', lines: ['Three dimensions', 'Cubic units'], tone: 'ok' },
        ],
        note: 'Count the dimensions in the question: a floor is flat, a box is not.',
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: pack the crate',
      body: 'A crate holds 96 cubic feet. Each small box takes up 12 cubic feet, and the boxes pack together with no gaps. How many boxes fit in the crate?',
      steps: {
        steps: [
          { tex: '96 \\text{ ft}^3 \\text{ and } 12 \\text{ ft}^3', text: 'Both numbers are volumes measured in the same cubic unit, so we can compare them directly with no conversion.' },
          { tex: '96 \\div 12', text: 'Dividing asks how many 12s fit inside 96. Each box uses up 12 of the cubic feet, so we count how many such pieces the crate holds.' },
          { tex: '96 \\div 12 = 8', text: 'Count in 12s: 12, 24, 36, 48, 60, 72, 84, 96. That takes 8 steps, so 8 boxes fit.' },
          { tex: '8 \\times 12 = 96', text: 'Check by multiplying back. Eight boxes of 12 cubic feet is exactly 96, so there is no space left over.' },
        ],
        answer: '8 \\text{ boxes}',
      },
    },
    {
      kind: 'summary',
      head: 'Direction and dimensions',
      body: 'Big unit → small unit: multiply. Small → big: divide. Keep the five anchor conversions memorized. Volume = length × width × height in cubic units. Always sanity-check which direction your number should move!',
      compare: { cols: [{ title: 'Converting', tex: '\\times \\text{ or } \\div', lines: ['Check the direction', 'Sense-check the size'], tone: 'accent' }, { title: 'Volume', tex: 'V = lwh', lines: ['Three lengths', 'Cubic units'], tone: 'ok' }], note: 'One asks which way; the other asks how many lengths.' },
    },
  ],
  '5.F-6': [
    {
      kind: 'objective',
      head: 'Points, patterns & plots',
      body: 'Today you will plot points on the coordinate plane, extend number patterns with a rule, and read line plots. Three skills, one theme: reading math pictures.',
      art: flow([{ label: 'Across first, then up', color: SKY }, { label: 'Find the jump rule', color: AMB }, { label: 'Every X on a plot counts', color: EMR }], { title: 'Reading the picture' }),
    },
    {
      kind: 'concept',
      head: 'Run before you jump',
      body: 'A point (x, y) gives two directions from the origin: go across x first, then up y. Remember "run before you jump". For (3, 2), run 3 across, then jump 2 up.',
      art: walkTo(3, 2, 6, 5, 'The first number is always the walk across. The second is the climb.'),
      formula: {
        tex: '(x,\\ y)',
        parts: [
          { sym: 'x', means: 'how far you run across from the corner', tone: 'accent' },
          { sym: 'y', means: 'how far you climb up after that', tone: 'ok' },
        ],
      },
      why: "A coordinate plane is like a map where everyone must agree on the order, so that your friend can find the same spot. We always say how far to go across the ground first, then how far up. (3, 2) and (2, 3) are different spots, like a different street and floor.",
    },
    {
      kind: 'concept',
      head: 'Patterns have a jump rule',
      body: 'Each number in a pattern is called a term. In 0, 4, 8, 12, … every jump is +4. The 1st term needs no jump, so the 5th term is only 4 jumps away: 4 × 4 = 16.',
      formula: { tex: '\\text{term}_n = \\text{start} + (n - 1) \\times \\text{jump}', note: 'n is the position of the term you want. You can leap to the 100th term without listing.', parts: [{ sym: '\\text{jump}', means: 'the constant step between terms', tone: 'accent' }, { sym: 'n - 1', means: 'how many jumps you take from the first term', tone: 'warn' }] },
      art: jumps(4, 4, { title: 'the same jump, every time', foot: '5th term: 4 jumps of 4 = 16', caption: 'Count the jumps, not the terms. There is one fewer jump.', alt: 'A number line with jumps of 4 from 0 to 4, 8, 12 and 16, the 1st to the 5th terms' }),
      why: "The first term is where you start, so it has taken zero jumps. The second term has taken one jump, the third has taken two, and the n-th term has taken n − 1 jumps. Check with 0, 4, 8, 12, 16: the 5th term took 4 jumps of 4, so 0 + 16 = 16.",
    },
    {
      kind: 'concept',
      head: 'Line plots: every X counts',
      body: 'A line plot puts one X above a number each time that measurement happens. Here 4 Xs above 1/2 mean 4 bottles had 1/2 cup left. Count all the Xs to find how many bottles there were: 10.',
      formula: { tex: '\\text{how many things} = \\text{how many Xs}', note: 'Each X stands for one thing that was measured.', parts: [{ sym: '\\text{one X}', means: 'one value in the data set', tone: 'accent' }, { sym: '\\text{stack}', means: 'how many times that value came up', tone: 'ok' }] },
      art: xPlot(['1/4', '1/2', '3/4', '1'], [3, 4, 2, 1], { title: 'Water left in each bottle', unit: 'cups', mark: 1, caption: '3 + 4 + 2 + 1 = 10 Xs, so 10 bottles were measured.' }),
      why: "Each X is one tally mark for one thing that was measured. A tall stack means that value showed up many times, and a short stack means it showed up few times. Count every X to find how many things were measured. To find the total amount, add up the value of every X.",
    },
    {
      kind: 'example',
      head: 'Plot a point: right 3, up 2',
      body: 'Where does the point (3, 2) go on the grid? Start at the corner and follow the directions in order: across, then up.',
      steps: {
        steps: [
          { tex: '(0,\\ 0)', text: 'Put your pencil at the corner where the two number lines meet. This spot is called the origin, and every point is measured from it.' },
          { tex: '\\text{right } 3', text: 'Run across first. The first number, x, tells how far to go along the bottom line, so move 3 steps to the right.' },
          { tex: '\\text{up } 2', text: 'Now climb. The second number, y, tells how far to go up, so move 2 steps straight up from where you stopped.' },
          { tex: '(3,\\ 2)', text: 'Mark a dot where you ended. It is written with the x number first and the y number second, so it is (3, 2).' },
        ],
        answer: '(3,\\ 2)',
      },
    },
    {
      kind: 'example',
      head: 'Name the point: right 4, up 2',
      body: 'A dot is 4 steps right and 2 steps up from the corner. What are its coordinates? Order matters here.',
      steps: {
        steps: [
          { tex: '\\text{start at } (0,\\ 0)', text: 'Begin at the origin, where the two number lines meet. We count the steps from this corner to the dot.' },
          { tex: 'x = 4', text: 'Read the steps across first. The dot is 4 steps to the right, so the x-number is 4, because x is the walk along the bottom.' },
          { tex: 'y = 2', text: 'Then read the steps up. The dot is 2 steps above the bottom line, so the y-number is 2, the climb.' },
          { tex: '(x,\\ y) = (4,\\ 2)', text: 'Write them in order, x first and y second, inside brackets. (2, 4) would be a different point, so never swap the order.' },
        ],
        answer: '(4,\\ 2)',
      },
    },
    {
      kind: 'example',
      head: 'Extend a pattern: 5, 10, 15, …',
      body: 'What are the next terms of the pattern 5, 10, 15, …? Find how much it jumps each time.',
      steps: {
        steps: [
          { tex: '10 - 5 = 5', text: 'Subtract neighbors to find the jump. The second term minus the first term tells how much each step adds.' },
          { tex: '15 - 10 = 5', text: 'Check the jump with a second pair of neighbors. It is also 5, so the jump is constant and the rule is safe to use.' },
          { tex: '15 + 5 = 20', text: 'Add the jump to the last term to get the next term. Each new term is the one before it plus 5.' },
          { tex: '20 + 5 = 25,\\quad 25 + 5 = 30', text: 'Keep adding the same jump to keep going. The pattern goes on adding 5 each time, as long as the rule stays the same.' },
        ],
        answer: '20,\\ 25,\\ 30',
      },
    },
    {
      kind: 'example',
      head: 'Leap ahead: 0, 4, 8 … term 5?',
      body: 'What is the 5th term of 0, 4, 8, …? Use the jump rule instead of listing every term.',
      steps: {
        steps: [
          { tex: '\\text{start} = 0,\\quad \\text{jump} = 4 - 0 = 4', text: 'Find the starting number and the jump. The first term is 0 and each term is 4 more than the one before it.' },
          { tex: '5 - 1 = 4 \\text{ jumps}', text: 'Count the jumps. The first term needs no jump to get to, so term 5 takes only 4 jumps, not 5.' },
          { tex: '4 \\times 4 = 16', text: 'Multiply the number of jumps by the size of the jump. Four jumps of 4 add up to 16.' },
          { tex: '0 + 16 = 16', text: 'Add this to the starting number. Zero plus 16 is 16, which matches the table below, so term 5 is 16.' },
        ],
        answer: '16',
      },
      table: {
        head: ['term', 'jumps so far', 'value'],
        rows: [['1', '0', '0'], ['2', '1', '4'], ['3', '2', '8'], ['4', '3', '12'], ['5', '4', '16']],
        mark: 4,
        note: 'Term 5 has taken only 4 jumps — the first term needed none.',
      },
    },
    {
      kind: 'example',
      head: 'Read a line plot',
      body: 'The plot shows the cups of juice left in some bottles. How many bottles were measured in all, and which amount was the most common?',
      art: xPlot(['1/4', '1/2', '3/4', '1'], [2, 3, 4, 1], { title: 'Juice left in each bottle', unit: 'cups', mark: 2, caption: 'Two Xs over 1/4, three over 1/2, four over 3/4, one over 1.' }),
      steps: {
        steps: [
          { tex: '\\text{one X} = \\text{one bottle}', text: 'Each X on a line plot stands for exactly one thing that was measured, so counting Xs counts bottles.' },
          { tex: '2 + 3 + 4 + 1 = 10', text: 'Count the Xs over each number and add them. That is the total number of bottles that were measured.' },
          { tex: '\\text{tallest stack} = 4 \\text{ over } \\tfrac34', text: 'Find the tallest stack. A taller stack means that value showed up more often, and the tallest is over 3/4 with 4 Xs.' },
          { tex: '\\text{most common} = \\tfrac34 \\text{ cup}', text: 'So the amount that happened most often is three quarters of a cup. The stack height tells how many bottles had that amount.' },
        ],
        answer: '10 \\text{ bottles; most common } \\tfrac34 \\text{ cup}',
      },
    },
    {
      kind: 'example',
      head: 'Another way: list the terms',
      body: 'Find the 5th term of the pattern 0, 4, 8, … by writing out the terms instead of using the rule.',
      steps: {
        steps: [
          { tex: '0,\\ 4,\\ 8', text: 'Write down the terms you are given. Notice that each one is 4 more than the one before it, so the jump is 4.' },
          { tex: '8 + 4 = 12,\\quad 12 + 4 = 16', text: 'Keep adding the jump to extend the list. Each new term is the last term plus 4, so the next two are 12 and 16.' },
          { tex: '0,\\ 4,\\ 8,\\ 12,\\ 16', text: 'Count along the list: first 0, second 4, third 8, fourth 12, fifth 16. The fifth number is the 5th term.' },
          { tex: '0 + 4 \\times 4 = 16', text: 'Check against the rule. Term 5 takes four jumps of 4 from the start, and 16 is what you get either way.' },
        ],
        answer: '16',
      },
    },
    {
      kind: 'protip',
      head: 'Check the jump twice',
      body: 'Before extending a pattern, compute the jump from two different pairs: 10 − 5 and 15 − 10. If both give the same jump, your rule is solid. Patterns with changing jumps need a different rule.',
      why: 'One pair of neighbors could match by accident. Pattern 1, 2, 4 starts with a jump of 1 and then jumps by 2, so adding 1 each time would fail. A second check catches this.',
    },
    {
      kind: 'trap',
      head: 'Trap: jumping before you run',
      body: 'The #1 coordinate mistake is going up first. (3, 2) means across 3, then up 2. It does not mean up 3. Say "run before you jump" every time you plot.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '(3,\\ 2) \\to \\text{up 3, right 2}', lines: ['Lands on (2, 3)', 'Different spot'], tone: 'bad' },
          { title: 'Right', tex: '(3,\\ 2) \\to \\text{right 3, up 2}', lines: ['Across comes first', 'Alphabetical: x then y'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: predict far ahead',
      body: 'A pattern follows the rule y = 2x: (1, 2), (2, 4), (3, 6). What is y when x = 10? Use the rule instead of listing every point.',
      steps: {
        steps: [
          { tex: '2 \\times 1 = 2,\\ 2 \\times 2 = 4,\\ 2 \\times 3 = 6', text: 'First check the rule on the points you were given. Each y is exactly twice its x, so the rule really matches the pattern.' },
          { tex: 'y = 2x', text: 'The rule works for every x, so we do not need to list all the points. We can just put in the x we care about.' },
          { tex: 'y = 2 \\times 10', text: 'Replace x with 10. The rule says to double it, so y is twice 10.' },
          { tex: 'y = 20', text: 'Twice 10 is 20, so the point is (10, 20). Listing every point from 1 to 10 would have taken much longer.' },
        ],
        answer: 'y = 20',
      },
    },
    {
      kind: 'summary',
      head: 'Pictures you can read',
      body: 'Points: run x, then jump y. Patterns: find the constant jump, then use start + jump × (n − 1). Line plots: each X is one data value — count them. Math pictures answer questions fast once you know the code!',
      compare: {
        cols: [
          { title: 'Coordinates', tex: '(x,\\ y)', lines: ['Run, then jump'], tone: 'accent' },
          { title: 'Patterns', tex: '+ d', lines: ['Same jump each time'], tone: 'ok' },
          { title: 'Line plots', tex: '\\text{count}', lines: ['One mark per thing'], tone: 'warn' },
        ],
      },
    },
  ],
};
