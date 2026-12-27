import type { LessonSlide, SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, brace, dot, head, line, path, rect, text } from '../slideArt';

// Algebra 2 slide decks, units 1 and 2: functions and their transformations,
// then quadratics in vertex form. Every figure draws the numbers its slide uses.

const r1 = (v: number) => (Math.round(v * 10) / 10).toString();
const sg = (v: number) => r1(v).replace('-', '−');
const title = (s: string) => text(W / 2, 22, s, { size: 13, fill: VIO });
const soft = (c: string) => `${c}33`;

interface Plane {
  X: (v: number) => number;
  Y: (v: number) => number;
  body: string;
  curve: (fn: (x: number) => number, stroke?: string, w?: number, dash?: string, from?: number, to?: number) => string;
  pt: (x: number, y: number, c?: string, r?: number) => string;
}

/**
 * A coordinate plane with the origin at pixel (ox, oy) and its own scale on
 * each axis, so a figure can keep x and y to the same scale when a reflection
 * in y = x has to look like a mirror.
 */
function plane(
  ox: number, oy: number, ux: number, uy: number, xr: [number, number], yr: [number, number],
  o: { xt?: number[]; yt?: number[]; grid?: boolean; xl?: string; yl?: string } = {},
): Plane {
  const X = (v: number) => ox + v * ux;
  const Y = (v: number) => oy - v * uy;
  let b = '';
  if (o.grid) {
    for (let v = Math.ceil(xr[0]); v <= xr[1]; v++) b += line(X(v), Y(yr[0]), X(v), Y(yr[1]), INK, 1, undefined, 0.12);
    for (let v = Math.ceil(yr[0]); v <= yr[1]; v++) b += line(X(xr[0]), Y(v), X(xr[1]), Y(v), INK, 1, undefined, 0.12);
  }
  b += arrow(X(xr[0]), oy, X(xr[1]) + 6, oy, INK, 1.6) + arrow(ox, Y(yr[0]), ox, Y(yr[1]) - 6, INK, 1.6);
  for (const v of o.xt ?? []) b += line(X(v), oy - 3, X(v), oy + 3, INK, 1.4) + text(X(v), oy + 15, sg(v), { size: 10, op: 0.7 });
  for (const v of o.yt ?? []) b += line(ox - 3, Y(v), ox + 3, Y(v), INK, 1.4) + text(ox - 6, Y(v) + 4, sg(v), { size: 10, op: 0.7, anchor: 'end' });
  if (o.xl) b += text(X(xr[1]) + 4, oy - 7, o.xl, { size: 11, op: 0.75, anchor: 'end' });
  if (o.yl) b += text(ox + 7, Y(yr[1]) + 2, o.yl, { size: 11, op: 0.75, anchor: 'start' });
  const curve = (fn: (x: number) => number, stroke = AMB, w = 2.8, dash?: string, from = xr[0], to = xr[1]) => {
    const n = 160;
    const segs: string[] = [];
    let cur: string[] = [];
    for (let i = 0; i <= n; i++) {
      const x = from + ((to - from) * i) / n;
      const y = fn(x);
      if (!Number.isFinite(y) || y < yr[0] - 1e-9 || y > yr[1] + 1e-9) {
        if (cur.length > 1) segs.push(cur.join(' '));
        cur = [];
        continue;
      }
      cur.push(`${cur.length ? 'L' : 'M'} ${r1(X(x))} ${r1(Y(y))}`);
    }
    if (cur.length > 1) segs.push(cur.join(' '));
    return segs.map((d) => path(d, stroke, w, 'none', dash)).join('');
  };
  const pt = (x: number, y: number, c = INK, r = 5) => dot(X(x), Y(y), r, c);
  return { X, Y, body: b, curve, pt };
}

// ══════════════════════════ Unit 1 figures ══════════════════════════

/** y = x² and the same parabola moved right 4 and up 2. */
const openFig = (() => {
  const p = plane(124, 222, 27, 27, [-3, 9.5], [-0.4, 6], { grid: true, xt: [-2, 2, 4, 6, 8], yt: [2, 4, 6], xl: 'x', yl: 'y' });
  let b = title('Same shape, new place') + p.body;
  b += p.curve((x) => x * x, SKY, 2.6, '6 5') + p.curve((x) => (x - 4) ** 2 + 2, AMB);
  b += arrow(p.X(0), p.Y(0), p.X(4), p.Y(0), ROSE, 3) + arrow(p.X(4), p.Y(0), p.X(4), p.Y(2) + 7, EMR, 3);
  b += p.pt(0, 0, SKY) + p.pt(4, 2, AMB);
  b += text(p.X(0) + 9, p.Y(5.3), 'y = x²', { size: 12, fill: SKY, anchor: 'start' });
  b += text(p.X(4), 50, 'y = (x − 4)² + 2', { size: 12, fill: AMB });
  b += text(p.X(2), 213, 'right 4', { size: 12, fill: ROSE });
  b += text(p.X(4) + 8, p.Y(1) + 4, 'up 2', { size: 12, fill: EMR, anchor: 'start' });
  return art('The parabola y equals x squared drawn dashed, and a solid copy of it moved right 4 and up 2, so its vertex sits at the point 4, 2', b, 'The curve keeps its shape. Only its position changes.');
})();

/** The function machine for f(x) = x² − 1 with input 3. */
const machineFig = (() => {
  let b = title('A function is a rule');
  b += rect(130, 80, 140, 80, VIO, soft(VIO), 2.6, 12);
  b += text(200, 104, 'the rule f', { size: 11, op: 0.75 }) + text(200, 136, 'x² − 1', { size: 20, fill: VIO });
  b += arrow(62, 120, 124, 120, INK, 2.2) + arrow(276, 120, 334, 120, INK, 2.2);
  b += text(40, 128, '3', { size: 24, fill: SKY }) + text(360, 128, '8', { size: 24, fill: EMR });
  b += text(50, 96, 'input x', { size: 11, op: 0.75 }) + text(340, 96, 'output f(x)', { size: 11, op: 0.75 });
  b += text(200, 204, 'f(3) = 3² − 1 = 8', { size: 15 });
  b += text(200, 232, 'each input gives exactly one output', { size: 11, op: 0.75 });
  return art('A function machine. The input 3 goes into the rule x squared minus 1 and the output 8 comes out', b, 'Read f(3) as "f of 3": the output when the input is 3.');
})();

/** The four parent graphs side by side. */
const parentsFig = (() => {
  const u = 13;
  const defs: { cx: number; fn: (x: number) => number; c: string; name: string; rule: string; shape: string; lo: number; from: number }[] = [
    { cx: 56, fn: (x) => x, c: SKY, name: 'linear', rule: 'y = x', shape: 'line', lo: -3, from: -3 },
    { cx: 152, fn: (x) => x * x, c: AMB, name: 'quadratic', rule: 'y = x²', shape: 'U shape', lo: -1, from: -3 },
    { cx: 248, fn: (x) => Math.abs(x), c: EMR, name: 'absolute value', rule: 'y = |x|', shape: 'V shape', lo: -1, from: -3 },
    { cx: 344, fn: (x) => Math.sqrt(x), c: ROSE, name: 'square root', rule: 'y = √x', shape: 'half curve', lo: -1, from: 0 },
  ];
  let b = title('Four parent functions');
  for (const d of defs) {
    const p = plane(d.cx, 148, u, u, [-3, 3], [d.lo, 3]);
    b += p.body + p.curve(d.fn, d.c, 3, undefined, d.from, 3) + p.pt(0, 0, d.c, 4);
    b += text(d.cx, 70, d.shape, { size: 11, op: 0.75 });
    b += text(d.cx, 214, d.name, { size: 11, fill: d.c }) + text(d.cx, 236, d.rule, { size: 13, fill: d.c });
  }
  return art('Four small graphs side by side: the line y equals x, the U-shaped parabola y equals x squared, the V shape y equals the absolute value of x, and the half curve y equals the square root of x', b, 'Every graph passes through (0, 0) and (1, 1).');
})();

/** |x| and 2|x − 3| + 1, with h, k and a marked. */
const transformFig = (() => {
  const p = plane(110, 215, 26, 26, [-3.5, 10], [-0.4, 6.4], { grid: true, xt: [-2, 2, 4, 6, 8], yt: [2, 4, 6], xl: 'x', yl: 'y' });
  let b = title('g(x) = 2|x − 3| + 1') + p.body;
  b += p.curve((x) => Math.abs(x), SKY, 2.6, '6 5') + p.curve((x) => 2 * Math.abs(x - 3) + 1, AMB);
  b += arrow(p.X(0), p.Y(0), p.X(3), p.Y(0), ROSE, 3) + arrow(p.X(3), p.Y(0), p.X(3), p.Y(1) + 7, EMR, 3);
  b += p.pt(0, 0, SKY) + p.pt(3, 1, AMB);
  b += text(36, 120, 'y = |x|', { size: 12, fill: SKY, anchor: 'start' });
  b += text(p.X(1.5), 207, 'h = 3', { size: 12, fill: ROSE });
  b += text(p.X(3) + 9, 207, 'k = 1', { size: 12, fill: EMR, anchor: 'start' });
  b += text(284, 120, 'a = 2: steeper', { size: 12, fill: AMB, anchor: 'start' });
  b += text(284, 138, 'corner at (3, 1)', { size: 11, op: 0.75, anchor: 'start' });
  return art('The V-shaped graph of the absolute value of x drawn dashed, and the solid graph of 2 times the absolute value of x minus 3, plus 1. Its corner is at 3, 1 and its arms are twice as steep', b, 'h moves the corner right 3, k lifts it 1, and a = 2 doubles the steepness.');
})();

/** x² for x ≥ 0 and √x as mirror images in y = x. */
const inverseFig = (() => {
  const p = plane(70, 222, 34, 34, [-0.5, 5.2], [-0.5, 5.2], { grid: true, xt: [1, 2, 3, 4, 5], yt: [1, 2, 3, 4, 5], xl: 'x', yl: 'y' });
  let b = title('A mirror in the line y = x') + p.body;
  b += p.curve((x) => x, INK, 1.6, '5 5', 0, 5.2);
  b += p.curve((x) => x * x, SKY, 2.8, undefined, 0, 5.2) + p.curve((x) => Math.sqrt(x), ROSE, 2.8, undefined, 0, 5.2);
  b += line(p.X(2), p.Y(4), p.X(4), p.Y(2), AMB, 1.8, '4 4');
  b += p.pt(2, 4, SKY) + p.pt(4, 2, ROSE);
  b += text(p.X(2) - 9, p.Y(4) + 4, '(2, 4)', { size: 12, fill: SKY, anchor: 'end' });
  b += text(p.X(4) + 4, p.Y(2) + 22, '(4, 2)', { size: 12, fill: ROSE, anchor: 'start' });
  b += text(150, 40, 'y = x²', { size: 12, fill: SKY });
  b += text(252, 148, 'y = √x', { size: 12, fill: ROSE, anchor: 'start' });
  b += text(252, 56, 'y = x', { size: 12, anchor: 'start' });
  b += text(340, 100, 'swap x and y', { size: 12, fill: AMB });
  b += text(340, 120, '(2, 4) to (4, 2)', { size: 11, op: 0.8 });
  b += text(340, 200, 'x² uses x ≥ 0', { size: 11, op: 0.8 });
  return art('The right half of the parabola y equals x squared and the curve y equals the square root of x, drawn as mirror images in the dashed line y equals x. The point 2, 4 on one reflects to the point 4, 2 on the other', b, 'Squaring (for x ≥ 0) and taking the square root are inverses. Without x ≥ 0, x² has no inverse function: 2 and −2 share the output 4.');
})();

/** √(x + 4) − 1 with its domain and range marked on the axes. */
const domainFig = (() => {
  const p = plane(180, 160, 28, 28, [-5.5, 6.5], [-2, 3.4], { xt: [-4, -2, 2, 4, 6], yt: [-1, 2], xl: 'x', yl: 'y' });
  let b = title('Where the graph lives') + p.body;
  b += line(p.X(-4), p.Y(-1), p.X(-4), 226, SKY, 1.4, '4 4') + line(p.X(-4), p.Y(-1), 16, p.Y(-1), EMR, 1.4, '4 4');
  b += arrow(p.X(-4), 226, 366, 226, SKY, 4) + arrow(16, p.Y(-1), 16, 70, EMR, 4);
  b += p.curve((x) => Math.sqrt(x + 4) - 1, AMB, 3, undefined, -4, 6.5) + p.pt(-4, -1, ROSE);
  b += text(215, 247, 'domain: x ≥ −4', { size: 12, fill: SKY });
  b += text(10, 54, 'range: y ≥ −1', { size: 12, fill: EMR, anchor: 'start' });
  b += text(264, 90, 'y = √(x + 4) − 1', { size: 12, fill: AMB });
  return art('The graph of y equals the square root of x plus 4, minus 1. It starts at the point negative 4, negative 1 and rises to the right. A bar under the graph marks the domain x at least negative 4 and a bar at the left marks the range y at least negative 1', b, 'The starting point (−4, −1) sets both the domain and the range.');
})();

/** x² and (x − 2)² + 3 with the vertex named. */
const shiftExFig = (() => {
  const p = plane(140, 205, 28, 28, [-3.2, 8], [-0.3, 5.6], { grid: true, xt: [-2, 2, 4, 6], yt: [2, 4], xl: 'x', yl: 'y' });
  let b = title('From (0, 0) to (2, 3)') + p.body;
  b += p.curve((x) => x * x, SKY, 2.6, '6 5') + p.curve((x) => (x - 2) ** 2 + 3, AMB);
  b += arrow(p.X(0), p.Y(0), p.X(2), p.Y(0), ROSE, 3) + arrow(p.X(2), p.Y(0), p.X(2), p.Y(3) + 7, EMR, 3);
  b += p.pt(0, 0, SKY) + p.pt(2, 3, AMB);
  b += text(22, 140, 'y = x²', { size: 12, fill: SKY, anchor: 'start' });
  b += text(p.X(1), 242, 'right 2', { size: 12, fill: ROSE });
  b += text(p.X(2) + 8, p.Y(1.4) + 4, 'up 3', { size: 12, fill: EMR, anchor: 'start' });
  b += text(p.X(2) + 16, p.Y(2.5), 'vertex (2, 3)', { size: 12, fill: AMB, anchor: 'start' });
  b += text(270, 88, 'y = (x − 2)² + 3', { size: 11, fill: AMB, anchor: 'start' });
  return art('The dashed parabola y equals x squared with vertex at the origin and the solid parabola y equals x minus 2 squared plus 3 with vertex at 2, 3. Arrows show the move right 2 and up 3', b, 'Every point of the parabola moves right 2 and up 3, the vertex included.');
})();

/** |x|, 2|x| and −2|x| on one grid. */
const stretchFig = (() => {
  const p = plane(200, 130, 30, 20, [-5.5, 5.5], [-4.4, 4.4], { xt: [-4, -2, 2, 4], yt: [-4, -2, 2, 4], xl: 'x', yl: 'y' });
  let b = title('Stretch by 2, then flip') + p.body;
  b += line(p.X(2), p.Y(-4), p.X(2), p.Y(4), INK, 1.2, '3 4', 0.5);
  b += p.curve((x) => Math.abs(x), SKY, 2.4, '6 5') + p.curve((x) => 2 * Math.abs(x), VIO, 2) + p.curve((x) => -2 * Math.abs(x), AMB, 3);
  b += p.pt(2, 2, SKY) + p.pt(2, 4, VIO) + p.pt(2, -4, AMB);
  b += line(284, 156, 298, 156, SKY, 2.4, '5 3') + text(304, 160, 'y = |x|', { size: 12, fill: SKY, anchor: 'start' });
  b += line(284, 176, 298, 176, VIO, 2) + text(304, 180, 'y = 2|x|', { size: 12, fill: VIO, anchor: 'start' });
  b += line(284, 196, 298, 196, AMB, 3) + text(304, 200, 'y = −2|x|', { size: 12, fill: AMB, anchor: 'start' });
  b += text(60, 162, 'at x = 2:', { size: 11, op: 0.8 });
  b += text(60, 180, '|x| = 2', { size: 12, fill: SKY }) + text(60, 198, '2|x| = 4', { size: 12, fill: VIO }) + text(60, 216, '−2|x| = −4', { size: 12, fill: AMB });
  return art('Three V-shaped graphs: the dashed parent y equals the absolute value of x, a steeper V for 2 times the absolute value of x, and a steep upside-down V for negative 2 times the absolute value of x. At x equals 2 their heights are 2, 4 and negative 4', b, 'Multiplying by −2 doubles every height and flips its sign.');
})();

/** Three key points of x² each moved right 2 and up 3. */
const keyPointsFig = (() => {
  const p = plane(120, 215, 34, 34, [-2.4, 5.5], [-0.3, 5], { grid: true, xt: [-2, -1, 1, 2, 3, 4, 5], yt: [1, 2, 3, 4, 5], xl: 'x', yl: 'y' });
  let b = title('Move three points, then join them') + p.body;
  b += p.curve((x) => x * x, SKY, 1.8, '5 5') + p.curve((x) => (x - 2) ** 2 + 3, AMB, 2.2);
  for (const [x, y] of [[-1, 1], [0, 0], [1, 1]]) {
    b += arrow(p.X(x), p.Y(y), p.X(x + 2) - 5, p.Y(y + 3) + 7, VIO, 1.6);
    b += p.pt(x, y, SKY) + p.pt(x + 2, y + 3, AMB);
  }
  b += text(355, 90, '(x, y)', { size: 12, fill: SKY }) + text(355, 110, 'goes to', { size: 11, op: 0.75 }) + text(355, 130, '(x+2, y+3)', { size: 11, fill: AMB });
  return art('Three points on the parabola y equals x squared, at negative 1, 1 and 0, 0 and 1, 1, each joined by an arrow to its image 2 to the right and 3 up: the points 1, 4 and 2, 3 and 3, 4 on the shifted parabola', b, 'Three arrows of the same length and direction carry the whole curve.');
})();

/** f(x) = 2x − 6 and its inverse, mirror images in y = x. */
const inverseLineFig = (() => {
  const p = plane(120, 150, 16, 16, [-7, 9], [-6.6, 6.8], { xt: [-6, -3, 6], yt: [-6, -3, 6], xl: 'x', yl: 'y' });
  let b = title('A line and its inverse') + p.body;
  b += p.curve((x) => x, INK, 1.6, '5 5') + p.curve((x) => 2 * x - 6, SKY) + p.curve((x) => x / 2 + 3, ROSE);
  b += p.pt(0, -6, SKY, 4.5) + p.pt(3, 0, SKY, 4.5) + p.pt(-6, 0, ROSE, 4.5) + p.pt(0, 3, ROSE, 4.5) + p.pt(6, 6, INK, 4.5);
  b += text(p.X(0) + 9, p.Y(-6) + 4, '(0, −6)', { size: 11, fill: SKY, anchor: 'start' });
  b += text(p.X(-6) + 4, 188, '(−6, 0)', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(p.X(3) + 8, 179, '(3, 0)', { size: 11, fill: SKY, anchor: 'start' });
  b += text(p.X(0) - 8, p.Y(3) - 6, '(0, 3)', { size: 11, fill: ROSE, anchor: 'end' });
  b += text(p.X(6) - 10, 50, '(6, 6)', { size: 11, anchor: 'end' });
  b += text(335, 96, 'f(x) = 2x − 6', { size: 12, fill: SKY });
  b += text(335, 120, 'f⁻¹(x) = (x + 6)/2', { size: 11, fill: ROSE });
  b += text(335, 144, 'mirror line y = x', { size: 11, op: 0.8 });
  b += text(335, 190, 'points swap:', { size: 11, op: 0.8 }) + text(335, 208, '(0, −6) and (−6, 0)', { size: 11, op: 0.8 });
  return art('The line f of x equals 2x minus 6 and its inverse, the line x plus 6 over 2, drawn as mirror images in the dashed line y equals x. The point 0, negative 6 on f matches the point negative 6, 0 on the inverse, and the lines cross at 6, 6', b, 'Each point (a, b) on f gives the point (b, a) on the inverse.');
})();

/** The taxi rule run forward and then backward. */
const undoFig = (() => {
  const box = (x: number, y: number, s: string, c: string) => rect(x, y, 80, 40, c, soft(c), 2.4, 8) + text(x + 40, y + 27, s, { size: 18, fill: c });
  let b = title('Forward, then backward');
  b += text(200, 46, 'forward: f(m) = 3m + 5', { size: 11, op: 0.8 });
  b += box(20, 60, '7', SKY) + box(160, 60, '21', VIO) + box(300, 60, '26', EMR);
  b += arrow(104, 80, 156, 80, SKY, 2.2) + arrow(244, 80, 296, 80, SKY, 2.2);
  b += text(130, 72, '× 3', { size: 12, fill: SKY }) + text(270, 72, '+ 5', { size: 12, fill: SKY });
  b += text(60, 118, 'miles', { size: 11, op: 0.75 }) + text(340, 118, 'dollars', { size: 11, op: 0.75 });
  b += box(20, 150, '7', SKY) + box(160, 150, '21', VIO) + box(300, 150, '26', EMR);
  b += arrow(296, 170, 244, 170, ROSE, 2.2) + arrow(156, 170, 104, 170, ROSE, 2.2);
  b += text(270, 162, '− 5', { size: 12, fill: ROSE }) + text(130, 162, '÷ 3', { size: 12, fill: ROSE });
  b += text(200, 216, 'backward: f⁻¹(c) = (c − 5) ÷ 3', { size: 11, op: 0.8 });
  b += text(200, 240, 'undo the last step first', { size: 12, fill: ROSE });
  return art('Two rows of boxes. The top row runs the taxi rule forward: 7 miles, times 3 gives 21, plus 5 gives 26 dollars. The bottom row runs it backward: 26 dollars, minus 5 gives 21, divided by 3 gives 7 miles', b, 'The inverse reverses the order and uses the opposite operations.');
})();

/** x² and (x + 3)²: the shift goes left. */
const trapFig1 = (() => {
  const p = plane(250, 200, 30, 30, [-6.5, 3.5], [-0.3, 5.2], { grid: true, xt: [-6, -3, 3], yt: [2, 4], xl: 'x', yl: 'y' });
  let b = title('Plus inside means left') + p.body;
  b += p.curve((x) => x * x, SKY, 2.6, '6 5') + p.curve((x) => (x + 3) ** 2, AMB);
  b += arrow(p.X(0), p.Y(0), p.X(-3) + 7, p.Y(0), ROSE, 3);
  b += p.pt(0, 0, SKY) + p.pt(-3, 0, AMB);
  b += text(p.X(-3), 38, 'y = (x + 3)²', { size: 12, fill: AMB });
  b += text(262, 62, 'y = x²', { size: 12, fill: SKY, anchor: 'start' });
  b += text(p.X(-1.5), 233, 'left 3', { size: 12, fill: ROSE });
  b += text(200, 250, 'x + 3 = 0 when x = −3', { size: 12 });
  return art('The dashed parabola y equals x squared with vertex at the origin and the solid parabola y equals x plus 3 squared with vertex at negative 3, 0. An arrow shows the move 3 units to the left', b, 'The vertex sits where the inside equals zero, and that is at x = −3.');
})();

/** An upside-down V with corner (−2, 4) through the origin. */
const challengeFig1 = (() => {
  const p = plane(230, 190, 34, 30, [-6, 3.5], [-1.4, 4.6], { grid: true, xt: [-6, -2, 2], yt: [2, 4], xl: 'x', yl: 'y' });
  let b = title('Which rule draws this V?') + p.body;
  b += p.curve((x) => -2 * Math.abs(x + 2) + 4, AMB, 3);
  b += p.pt(-2, 4, ROSE) + p.pt(0, 0, EMR) + p.pt(-4, 0, EMR);
  b += text(p.X(-2), 46, 'corner (−2, 4)', { size: 12, fill: ROSE });
  b += text(p.X(0) + 9, 180, '(0, 0)', { size: 12, fill: EMR, anchor: 'start' });
  b += text(p.X(-4) - 9, 180, '(−4, 0)', { size: 12, fill: EMR, anchor: 'end' });
  b += text(322, 110, 'y = a|x − h| + k', { size: 12 });
  b += text(322, 130, 'find a, h and k', { size: 11, op: 0.75 });
  return art('An upside-down V-shaped graph with its corner at negative 2, 4. It crosses the x-axis at negative 4 and at the origin', b, 'The corner gives h and k. One more point gives a.');
})();

/** The pattern a·f(x − h) + k with each letter named. */
const summaryFig1 = (() => {
  let b = title('One pattern for every graph');
  b += text(200, 82, 'a · f(x − h) + k', { size: 24 });
  const cols: [number, string, string, string, number][] = [[80, 'a', 'stretch or flip', AMB, 112], [200, 'h', 'left or right', ROSE, 226], [320, 'k', 'up or down', EMR, 282]];
  for (const [cx, sym, says, c, tx] of cols) {
    b += line(tx, 92, cx, 128, c, 1.8, '4 4');
    b += rect(cx - 52, 130, 104, 62, c, soft(c), 2.4, 10);
    b += text(cx, 156, sym, { size: 18, fill: c }) + text(cx, 178, says, { size: 11, fill: c });
  }
  b += text(200, 224, 'inverse: swap x and y,', { size: 12 }) + text(200, 244, 'a mirror image in y = x', { size: 12 });
  return art('The pattern a times f of x minus h, plus k, with three boxes under it: a stretches or flips, h moves left or right, k moves up or down. Below, a note that an inverse swaps x and y and is a mirror image in the line y equals x', b, 'Outside numbers act on heights. The inside number acts on inputs.');
})();

// ══════════════════════════ Unit 2 figures ══════════════════════════

const ballH = (t: number) => -5 * t * t + 20 * t + 25;

/** The ball's flight from the roof, drawn as a scene with two questions. */
const ballOpenFig = (() => {
  const X = (t: number) => 90 + 52 * t;
  const Y = (h: number) => 225 - 3.6 * h;
  let d = '';
  for (let i = 0; i <= 50; i++) d += `${i ? ' L' : 'M'} ${r1(X(i / 10))} ${r1(Y(ballH(i / 10)))}`;
  let b = title('A ball thrown from a roof');
  b += line(20, 225, 380, 225, INK, 2.2) + rect(40, Y(25), 50, 90, INK, soft(SKY), 2, 2);
  b += path(d, AMB, 3, 'none', '2 7');
  b += line(X(2), Y(45), X(2), 225, ROSE, 1.6, '5 4');
  b += dot(X(0), Y(25), 5, AMB) + dot(X(2), Y(45), 7, AMB) + dot(X(5), Y(0), 5, AMB);
  b += text(65, 128, 'roof', { size: 11, op: 0.75 }) + text(65, 186, '25 m', { size: 12 });
  b += text(X(2), 48, 'how high?', { size: 12, fill: ROSE });
  b += text(300, 246, 'when does it land?', { size: 12, fill: EMR });
  return art('A ball thrown from the roof of a building 25 meters tall. Its dotted path rises to a peak and then falls to the ground far to the right. Labels ask how high it goes and when it lands', b, 'The path is a parabola. Its vertex is the peak of the flight.');
})();

/** x² − 6x + 5 with the feature each form shows. */
const threeFormsFig = (() => {
  const p = plane(80, 150, 44, 18, [-1, 7], [-5, 5.8], { xt: [2, 4, 6], yt: [-4], xl: 'x', yl: 'y' });
  let b = title('One parabola, three features') + p.body;
  b += p.curve((x) => x * x - 6 * x + 5, AMB, 3);
  b += p.pt(0, 5, SKY) + p.pt(1, 0, EMR) + p.pt(5, 0, EMR) + p.pt(3, -4, ROSE);
  b += text(p.X(0) + 10, p.Y(5) + 4, 'y-intercept 5', { size: 11, fill: SKY, anchor: 'start' });
  b += text(p.X(3), 140, 'zeros 1 and 5', { size: 12, fill: EMR });
  b += text(p.X(3), 240, 'vertex (3, −4)', { size: 12, fill: ROSE });
  return art('The parabola y equals x squared minus 6x plus 5. Its y-intercept is 5, it crosses the x-axis at 1 and 5, and its vertex is at 3, negative 4', b, 'Standard form shows the intercept, factored form the zeros, vertex form the vertex.');
})();

/** A parabola opening up and one opening down, each with its axis. */
const upDownFig = (() => {
  let b = title('Which way does it open?');
  b += line(110, 62, 110, 196, INK, 1.4, '5 4', 0.6) + line(290, 62, 290, 196, INK, 1.4, '5 4', 0.6);
  b += path('M 50 70 Q 110 270 170 70', SKY, 3) + path('M 230 190 Q 290 -10 350 190', AMB, 3);
  b += dot(110, 170, 5.5, ROSE) + dot(290, 90, 5.5, ROSE);
  b += text(110, 50, 'a > 0', { size: 13, fill: SKY }) + text(290, 50, 'a < 0', { size: 13, fill: AMB });
  b += text(110, 216, 'minimum at (h, k)', { size: 11, fill: ROSE }) + text(290, 216, 'maximum at (h, k)', { size: 11, fill: ROSE });
  b += text(200, 244, 'dashed line: axis of symmetry x = h', { size: 11, op: 0.8 });
  return art('Two parabolas. The left one opens upward with its vertex at the bottom, labeled a greater than 0 and minimum at h, k. The right one opens downward with its vertex at the top, labeled a less than 0 and maximum at h, k. A dashed vertical line through each vertex is the axis of symmetry', b, 'The vertex is the lowest point when a is positive and the highest when a is negative.');
})();

/** The area model for x² + 2px: a square, two strips and the missing corner. */
function squareFig(p: number, ttl: string, lines: [string, string, string], alt: string, cap: string): SlideArt {
  const w = 12 * p;
  const x0 = 70, y0 = 56, s = 90;
  let b = title(ttl);
  b += rect(x0, y0, s, s, SKY, soft(SKY), 2.4, 0) + rect(x0 + s, y0, w, s, AMB, soft(AMB), 2.4, 0) + rect(x0, y0 + s, s, w, AMB, soft(AMB), 2.4, 0);
  b += path(`M ${x0 + s} ${y0 + s} h ${w} v ${w} h ${-w} Z`, ROSE, 2.2, soft(ROSE), '5 4');
  b += text(x0 + s / 2, y0 - 8, 'x', { size: 12 }) + text(x0 + s + w / 2, y0 - 8, String(p), { size: 12 });
  b += text(x0 - 10, y0 + s / 2 + 4, 'x', { size: 12, anchor: 'end' }) + text(x0 - 10, y0 + s + w / 2 + 4, String(p), { size: 12, anchor: 'end' });
  b += text(x0 + s / 2, y0 + s / 2 + 6, 'x²', { size: 17, fill: SKY });
  b += text(x0 + s + w / 2, y0 + s / 2 + 4, `${p}x`, { size: 12, fill: AMB }) + text(x0 + s / 2, y0 + s + w / 2 + 4, `${p}x`, { size: 12, fill: AMB });
  b += text(x0 + s + w / 2, y0 + s + w / 2 + 4, String(p * p), { size: 12, fill: ROSE });
  b += brace(x0, x0 + s + w, y0 + s + w + 10, `side x + ${p}`, INK, 12);
  b += text(310, 90, lines[0], { size: 14 }) + text(310, 114, lines[1], { size: 11, op: 0.8 }) + text(310, 150, lines[2], { size: 15, fill: EMR });
  return art(alt, b, cap);
}

const areaFig3 = squareFig(3, 'Completing the square', ['x² + 6x', '+ 9 fills the corner', '= (x + 3)²'],
  'An area model. A square of side x has area x squared. Two strips, each 3 by x, sit on its right and bottom. Together they almost make a square of side x plus 3. The missing corner is 3 by 3, with area 9',
  'Two strips of 3x make the 6x. The dashed corner is what must be added.');

const areaFig4 = squareFig(4, 'x² + 8x needs a corner of 16', ['x² + 8x + 3', 'corner needs 16, has 3', '= (x + 4)² − 13'],
  'An area model. A square of side x has area x squared. Two strips, each 4 by x, sit on its right and bottom. The missing corner is 4 by 4, with area 16. The expression supplies only 3, so the full square of side x plus 4 is 13 short',
  'Half of 8 is 4, so the strips are 4 wide and the corner holds 16.');

/** (x − 3)² = 4: the line y = 4 crosses the parabola at 1 and 5. */
const sqrtFig = (() => {
  const p = plane(60, 200, 44, 26, [-0.6, 7], [-0.5, 6], { xt: [1, 3, 5], yt: [2], xl: 'x', yl: 'y' });
  let b = title('Two crossings, two solutions') + p.body;
  b += line(p.X(-0.6), p.Y(4), p.X(7), p.Y(4), AMB, 2, '6 5');
  b += line(p.X(3), p.Y(0), p.X(3), p.Y(6), INK, 1.2, '3 5', 0.5);
  b += line(p.X(1), p.Y(4), p.X(1), p.Y(0), ROSE, 1.6, '4 4') + line(p.X(5), p.Y(4), p.X(5), p.Y(0), ROSE, 1.6, '4 4');
  b += p.curve((x) => (x - 3) ** 2, SKY, 3);
  b += arrow(p.X(3), p.Y(4), p.X(1) + 8, p.Y(4), EMR, 2.6) + arrow(p.X(3), p.Y(4), p.X(5) - 8, p.Y(4), EMR, 2.6);
  b += p.pt(1, 4, ROSE) + p.pt(5, 4, ROSE);
  b += text(p.X(2), p.Y(4) - 9, '− 2', { size: 12, fill: EMR }) + text(p.X(4), p.Y(4) - 9, '+ 2', { size: 12, fill: EMR });
  b += text(p.X(7), p.Y(4) - 9, 'y = 4', { size: 12, fill: AMB, anchor: 'end' });
  b += text(p.X(3), 40, 'y = (x − 3)²', { size: 12, fill: SKY });
  b += text(p.X(3), 246, 'x = 3 ± 2', { size: 13, fill: ROSE });
  return art('The parabola y equals x minus 3 squared and the horizontal line y equals 4. They cross at x equals 1 and x equals 5, each 2 units from the axis of symmetry x equals 3', b, 'The two solutions sit the same distance either side of x = 3.');
})();

/** f(x) = 2(x − 4)² − 7 with vertex, axis and minimum marked. */
const readVertexFig = (() => {
  const p = plane(70, 110, 40, 13, [-0.8, 7.6], [-8.5, 5], { xt: [1, 7], yt: [-7, 4], xl: 'x', yl: 'y' });
  let b = title('f(x) = 2(x − 4)² − 7') + p.body;
  b += line(p.X(4), p.Y(5), p.X(4), p.Y(-8.5), EMR, 1.8, '6 5');
  b += line(p.X(0), p.Y(-7), p.X(4), p.Y(-7), ROSE, 1.4, '4 4');
  b += p.curve((x) => 2 * (x - 4) ** 2 - 7, AMB, 3) + p.pt(4, -7, ROSE);
  b += text(p.X(4) + 7, 62, 'axis x = 4', { size: 12, fill: EMR, anchor: 'start' });
  b += text(p.X(4), 242, 'vertex (4, −7)', { size: 12, fill: ROSE });
  b += text(p.X(2), p.Y(-7) - 7, 'minimum −7', { size: 11, fill: ROSE });
  return art('The parabola f of x equals 2 times x minus 4 squared, minus 7. It opens upward. Its vertex is at 4, negative 7, the dashed axis of symmetry is the line x equals 4, and the minimum value is negative 7', b, 'h = 4 and k = −7 can be read straight from the rule.');
})();

/** The solutions of (x − 2)² = 9 as three steps either side of 2. */
const numberLineFig = (() => {
  const X = (v: number) => 60 + (v + 2) * 35;
  let b = title('Three steps either side of 2');
  b += arrow(40, 140, 364, 140, INK, 2) + arrow(360, 140, 36, 140, INK, 2);
  for (let v = -2; v <= 6; v++) b += line(X(v), 134, X(v), 146, INK, 1.4) + text(X(v), 164, sg(v), { size: 11, op: 0.7 });
  b += path(`M ${X(2)} 130 Q ${X(0.5)} 66 ${X(-1) + 3} 127`, AMB, 2.4) + head(X(0.5), 66, X(-1) + 3, 127, AMB, 2.4);
  b += path(`M ${X(2)} 130 Q ${X(3.5)} 66 ${X(5) - 3} 127`, AMB, 2.4) + head(X(3.5), 66, X(5) - 3, 127, AMB, 2.4);
  b += dot(X(2), 140, 5.5, EMR) + dot(X(-1), 140, 6, ROSE) + dot(X(5), 140, 6, ROSE);
  b += text(X(0.5), 84, '− 3', { size: 13, fill: AMB }) + text(X(3.5), 84, '+ 3', { size: 13, fill: AMB });
  b += text(X(-1), 192, 'x = −1', { size: 12, fill: ROSE }) + text(X(2), 192, 'start at 2', { size: 12, fill: EMR }) + text(X(5), 192, 'x = 5', { size: 12, fill: ROSE });
  b += text(200, 232, '(x − 2)² = 9 means x − 2 = 3 or −3', { size: 12 });
  return art('A number line from negative 2 to 6. From the point 2, one arrow jumps 3 to the left and lands on negative 1, and another jumps 3 to the right and lands on 5', b, 'A square of 9 means a distance of 3, in either direction.');
})();

/** h(t) = −5t² + 20t + 25 on axes, with start, peak and landing. */
const ballGraphFig = (() => {
  const p = plane(60, 215, 54, 3.6, [-0.3, 5.6], [-3, 50], { xt: [1, 2, 3, 4, 5], yt: [10, 20, 30, 40], xl: 't', yl: 'h' });
  let b = title('h(t) = −5t² + 20t + 25') + p.body;
  b += line(p.X(2), p.Y(45), p.X(2), p.Y(0), ROSE, 1.6, '5 4');
  b += p.curve(ballH, AMB, 3, undefined, 0, 5);
  b += p.pt(0, 25, SKY) + p.pt(2, 45, ROSE) + p.pt(5, 0, EMR);
  b += text(p.X(2), 42, '(2, 45) highest', { size: 12, fill: ROSE });
  b += text(p.X(0) + 12, p.Y(25) + 20, '(0, 25) roof', { size: 11, fill: SKY, anchor: 'start' });
  b += text(p.X(5) + 4, 196, '(5, 0)', { size: 11, fill: EMR, anchor: 'start' });
  b += text(p.X(3.4), 150, 'lands at 5 s', { size: 11, fill: EMR });
  return art('The graph of height against time for the ball. It starts at 0, 25, rises to its highest point at 2, 45 and comes down to the ground at 5, 0', b, 'The vertex (2, 45) is the peak. The zero at t = 5 is the landing.');
})();

/** Adding 9 inside 2( … ) adds 18. */
const trapFig2 = (() => {
  let b = title('What did you really add?');
  b += text(200, 72, '2 ( x² − 6x + 9 )', { size: 20 });
  b += arrow(262, 82, 160, 106, ROSE, 1.8) + arrow(266, 82, 250, 106, ROSE, 1.8);
  b += rect(120, 110, 60, 60, ROSE, soft(ROSE), 2.4, 4) + rect(220, 110, 60, 60, ROSE, soft(ROSE), 2.4, 4);
  b += text(150, 147, '9', { size: 20, fill: ROSE }) + text(250, 147, '9', { size: 20, fill: ROSE });
  b += text(200, 146, '+', { size: 18 });
  b += text(200, 200, 'the 2 outside makes two copies', { size: 12 });
  b += text(200, 228, '2 × 9 = 18 was added, so subtract 18', { size: 12, fill: EMR });
  return art('The expression 2 times the quantity x squared minus 6x plus 9. Arrows from the 9 lead to two tiles of 9, showing that the 2 outside doubles it, so 18 was added in total', b, 'Whatever goes inside the parentheses is multiplied by the number in front.');
})();

/** The garden against a wall: sides x, x and 40 − 2x. */
const fenceFig = (() => {
  let b = title('Three sides of fence, one wall');
  b += line(50, 70, 350, 70, INK, 6) + text(200, 56, 'wall', { size: 12, op: 0.8 });
  b += rect(110, 70, 180, 100, EMR, soft(EMR), 0, 0);
  b += path('M 110 70 V 170 H 290 V 70', EMR, 3.2, 'none', '9 5');
  b += text(98, 126, 'x', { size: 14, fill: EMR, anchor: 'end' }) + text(302, 126, 'x', { size: 14, fill: EMR, anchor: 'start' });
  b += text(200, 192, '40 − 2x', { size: 14, fill: EMR });
  b += text(200, 126, 'area = x(40 − 2x)', { size: 13 });
  b += text(200, 236, '40 m of fence in total', { size: 12, op: 0.8 });
  return art('A rectangular garden with one side along a wall. The two sides touching the wall are each x meters long and the side opposite the wall is 40 minus 2x meters. The area is x times 40 minus 2x', b, 'Two sides use x meters each, so 40 − 2x meters are left for the third.');
})();

/** Standard form to vertex form to what you can read from it. */
const summaryFig2 = (() => {
  const xs = [14, 146, 278];
  const cols = [SKY, VIO, EMR];
  const top = ['standard', 'vertex form', 'read off'];
  const bot = ['ax² + bx + c', 'a(x − h)² + k', 'vertex (h, k)'];
  let b = title('From standard form to the vertex');
  xs.forEach((x, i) => {
    b += rect(x, 70, 108, 64, cols[i], soft(cols[i]), 2.4, 10);
    b += text(x + 54, 96, top[i], { size: 11, fill: cols[i] }) + text(x + 54, 118, bot[i], { size: 12, fill: cols[i] });
    if (i < 2) b += arrow(x + 111, 102, x + 128, 102, INK, 2);
  });
  b += text(134, 158, 'complete the square', { size: 11, op: 0.8 });
  b += text(332, 158, 'max or min is k', { size: 11, op: 0.8 });
  b += text(200, 204, 'to solve: (x − h)² = d', { size: 12 }) + text(200, 228, 'x = h ± √d', { size: 15, fill: ROSE });
  return art('Three boxes in a row: standard form a x squared plus b x plus c, then vertex form a times x minus h squared plus k, then the vertex h, k read from it. Below, the equation x minus h squared equals d is solved by x equals h plus or minus the square root of d', b, 'Complete the square once, then read the vertex or solve with a square root.');
})();

// ══════════════════════════ Unit 1 deck ══════════════════════════

const A2_1: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'One graph, moved around',
    body: 'A function is a rule that turns each input into exactly one output. In this unit you will read function notation, find domains and ranges, and meet four parent graphs. Then you will slide, stretch and flip those graphs, and learn to run a function backward.',
    art: openFig,
  },
  {
    kind: 'concept',
    head: 'Function notation, domain and range',
    body: 'Write f(x) = x² − 1 and read it "f of x". The x is the input and f(x) is the output, so f(3) = 3² − 1 = 8. The DOMAIN is every input the rule accepts. The RANGE is every output it can produce.',
    why: 'The name f lets you talk about the rule itself, and the parentheses hold whatever input you feed it. A function must give one output for each input, because otherwise f(3) would not name a single number. Any number can be squared, so the domain here is all real numbers. Squares are never negative, so the outputs start at −1.',
    formula: {
      tex: 'f(x) = x^{2} - 1',
      note: 'f(3) means: put 3 wherever x appears. It does not mean f times 3.',
      parts: [
        { sym: 'f', means: 'the name of the rule', tone: 'accent' },
        { sym: 'x', means: 'the input, a number taken from the domain', tone: 'ok' },
        { sym: 'f(x)', means: 'the output the rule gives for that input, a number in the range', tone: 'warn' },
      ],
    },
    art: machineFig,
    alt: { title: 'A table instead of a machine', text: 'List inputs in one column and outputs beside them: −2 gives 3, −1 gives 0, 0 gives −1, 1 gives 0, 2 gives 3. The left column samples the domain and the right column samples the range. No input appears twice with different outputs, which is the test for a function. The smallest output in the table, −1, is the bottom of the range.' },
  },
  {
    kind: 'concept',
    head: 'Four parent functions',
    body: 'A PARENT FUNCTION is the simplest graph of its family. Learn four: the line y = x, the parabola y = x², the V shape y = |x| and the half curve y = √x. Every other graph in these families is one of these, moved or stretched.',
    why: 'Each shape comes straight from its rule. Squaring and taking an absolute value both erase the sign of the input, so the left side mirrors the right and no output is negative. A square root only accepts inputs of zero or more, so its graph has no left half at all. Knowing the plain shape means you only need to track how it moves.',
    table: {
      head: ['Parent', 'Shape', 'Domain', 'Range'],
      rows: [
        ['y = x', 'straight line', 'all real x', 'all real y'],
        ['y = x²', 'U shape, vertex (0, 0)', 'all real x', 'y ≥ 0'],
        ['y = |x|', 'V shape, corner (0, 0)', 'all real x', 'y ≥ 0'],
        ['y = √x', 'half curve from (0, 0)', 'x ≥ 0', 'y ≥ 0'],
      ],
      note: 'Only the square root limits its inputs.',
    },
    art: parentsFig,
    alt: { title: 'Three points per parent', text: 'Memorize a few anchor points for each one. The line passes through (−1, −1), (0, 0) and (1, 1). The parabola passes through (−1, 1), (0, 0) and (1, 1), and so does the V shape, but the parabola then climbs to (2, 4) while the V only reaches (2, 2). The square root passes through (0, 0), (1, 1) and (4, 2). Plot the anchors and the shape follows.' },
  },
  {
    kind: 'concept',
    head: 'Reading a, h and k',
    body: 'Start with a parent f. The new function g(x) = a·f(x − h) + k is the same shape after three changes. The number h slides it right, k slides it up, and a stretches it. A negative a also flips it over the x-axis.',
    why: 'The numbers outside f act on outputs, so they do what you expect: multiplying by a scales every height and adding k raises every height. The number inside acts on the input. To get the output the parent had at 0, the new function needs x − h = 0, so x must be h. Every point therefore appears h units further right.',
    formula: {
      tex: 'g(x) = a \\cdot f(x - h) + k',
      note: 'Example: 2|x − 3| + 1 is the V shape moved right 3 and up 1, and twice as steep.',
      parts: [
        { sym: 'a', means: 'vertical stretch by the size of a; a negative a reflects the graph in the x-axis', tone: 'warn' },
        { sym: 'h', means: 'horizontal shift: right when h is positive, left when h is negative', tone: 'bad' },
        { sym: 'k', means: 'vertical shift: up when k is positive, down when k is negative', tone: 'ok' },
      ],
    },
    art: transformFig,
    alt: { title: 'Follow one key point', text: 'Forget the whole curve and watch a single point, the corner of the V at (0, 0). In 2|x − 3| + 1 the inside is zero when x is 3, and then the output is 1. So the corner lands at (3, 1). One step right of the corner the height rises by 2 and not by 1, which shows the stretch. The corner gives the shifts and one neighbor gives the stretch.' },
  },
  {
    kind: 'example',
    head: 'Base case: evaluate f(−2)',
    body: 'Let f(x) = x² − 3x. Find f(−2). Wrap the input in parentheses every time it replaces x, so the signs stay right.',
    steps: {
      steps: [
        { tex: 'f(-2) = (-2)^{2} - 3(-2)', text: 'Replace each x with −2 in parentheses, because the whole input is squared and multiplied.' },
        { tex: '(-2)^{2} = 4', text: 'Square the input first; a negative times a negative is positive, so the result is 4.' },
        { tex: '-3(-2) = +6', text: 'Multiply next; subtracting a negative product is the same as adding 6 to the total.' },
        { tex: '4 + 6 = 10', text: 'Add the two parts together to get the single output that matches this input.' },
      ],
      answer: 'f(-2) = 10',
    },
    table: {
      head: ['x', 'x²', '−3x', 'f(x)'],
      rows: [['−2', '4', '6', '10'], ['0', '0', '0', '0'], ['3', '9', '−9', '0']],
      mark: 0,
      note: 'Each input has exactly one output.',
    },
    alt: { title: 'Factor before you substitute', text: 'The rule x² − 3x can be written as x times (x − 3), since both terms share a factor of x. Now the input −2 gives two simple numbers: the first factor is −2 and the second is −2 − 3, which is −5. Multiply them: negative two times negative five is 10. Factoring first means only one multiplication and no squaring.' },
  },
  {
    kind: 'example',
    head: 'Domain and range from a square root',
    body: 'Find the domain and range of g(x) = √(x + 4) − 1. The inside of a square root cannot be negative. That one fact gives the domain, and the starting point of the graph gives the range.',
    steps: {
      steps: [
        { tex: 'x + 4 \\ge 0', text: 'The quantity under the root must be zero or more, or the output is not real.' },
        { tex: 'x \\ge -4', text: 'Subtract 4 from both sides to find every input that the rule accepts.' },
        { tex: 'g(-4) = \\sqrt{0} - 1 = -1', text: 'At the first allowed input the root is zero, so the output is its smallest value.' },
        { tex: 'y \\ge -1', text: 'A square root only grows as the input grows, so outputs rise from −1 without end.' },
      ],
      answer: '\\text{domain } x \\ge -4, \\quad \\text{range } y \\ge -1',
    },
    art: domainFig,
    alt: { title: 'Shift the parent graph', text: 'The parent square root starts at (0, 0), with domain x at least 0 and range y at least 0. The rule here replaces x with x + 4 and subtracts 1, which moves the graph left 4 and down 1. The starting point lands at (−4, −1). The domain and range move with it, so they become x at least −4 and y at least −1.' },
  },
  {
    kind: 'example',
    head: 'A shift: right 2, up 3',
    body: 'Describe how the graph of g(x) = (x − 2)² + 3 comes from f(x) = x², and name its vertex. Match the rule to a·f(x − h) + k.',
    steps: {
      steps: [
        { tex: 'g(x) = 1 \\cdot (x - 2)^{2} + 3', text: 'Write the rule in the standard pattern so that a, h and k can be read off.' },
        { tex: 'h = 2', text: 'The inside is x minus 2, so h is positive 2 and the graph moves right 2.' },
        { tex: 'k = 3', text: 'Three is added to every output, so each point of the graph rises 3 units.' },
        { tex: '(0, 0) \\to (2, 3)', text: 'The vertex of the parent moves with the graph, right 2 and up 3 from the origin.' },
      ],
      answer: '\\text{right 2, up 3; vertex } (2, 3)',
    },
    art: shiftExFig,
    alt: { title: 'Ask where the square is zero', text: 'A square is smallest when it equals zero. In this rule the squared part is zero exactly when x is 2, and then the output is 0 + 3, which is 3. So the lowest point of the graph is (2, 3). The parent has its lowest point at (0, 0). Comparing the two lowest points gives the move: 2 to the right and 3 up.' },
  },
  {
    kind: 'example',
    head: 'A stretch and a flip',
    body: 'Describe the graph of g(x) = −2|x| compared with f(x) = |x|. There is no h or k here, so nothing slides. Only the number a = −2 is at work.',
    steps: {
      steps: [
        { tex: 'a = -2', text: 'The parent is multiplied by −2, so every output is doubled and its sign is changed.' },
        { tex: '|a| = 2', text: 'The size of a is 2, so each point is twice as far from the x-axis.' },
        { tex: 'a < 0', text: 'Because a is negative, positive heights become negative and the V opens downward instead.' },
        { tex: '(2, 2) \\to (2, -4)', text: 'Check one point: the parent has height 2 at x = 2, and −2 times 2 is −4.' },
      ],
      answer: '\\text{stretched by 2 and reflected in the } x\\text{-axis}',
    },
    art: stretchFig,
    alt: { title: 'Build a table of values', text: 'Pick the inputs −2, −1, 0, 1 and 2. The parent gives the heights 2, 1, 0, 1, 2. Multiply each height by −2 to get −4, −2, 0, −2, −4. Plot these points and join them. The corner stays at the origin, the arms now point down, and they fall 2 units for each step sideways. That is the same stretched and flipped V.' },
  },
  {
    kind: 'example',
    head: 'Another way: move the key points',
    body: 'Graph g(x) = (x − 2)² + 3 again, this time without reading h and k as a formula. Take three easy points on y = x² and move each one right 2 and up 3.',
    table: {
      head: ['Point on y = x²', 'Add 2 to x', 'Add 3 to y', 'Point on g'],
      rows: [['(−1, 1)', '1', '4', '(1, 4)'], ['(0, 0)', '2', '3', '(2, 3)'], ['(1, 1)', '3', '4', '(3, 4)']],
      mark: 1,
      note: 'The middle row is the vertex.',
    },
    steps: {
      steps: [
        { tex: '(-1, 1),\\ (0, 0),\\ (1, 1)', text: 'Choose three points on the parent parabola that are easy to compute and plot.' },
        { tex: '(x, y) \\to (x + 2,\\ y + 3)', text: 'A shift right 2 and up 3 adds 2 to every x and 3 to every y.' },
        { tex: '(1, 4),\\ (2, 3),\\ (3, 4)', text: 'Move each point by that rule and plot the three new points on the grid.' },
        { tex: 'g(1) = (1 - 2)^{2} + 3 = 4', text: 'Check one new point in the rule to confirm that it really lies on g.' },
      ],
      answer: '\\text{vertex } (2, 3) \\text{, through } (1, 4) \\text{ and } (3, 4)',
    },
    art: keyPointsFig,
    alt: { title: 'Slide the axes instead', text: 'Leave the parabola where it is and imagine picking up the axes. Move the origin 2 units left and 3 units down. Measured from the new origin, the old vertex now sits at (2, 3), and every other point has gained 2 in x and 3 in y. Moving the graph one way and moving the axes the opposite way give the same picture.' },
  },
  {
    kind: 'concept',
    head: 'Inverse functions undo each other',
    body: 'The INVERSE of f, written f⁻¹, takes each output of f back to its input. If f(2) = 4, then f⁻¹(4) = 2. To find its rule, write y = f(x), swap x and y, and solve for y. Its graph is the graph of f reflected in the line y = x.',
    why: 'A point (a, b) on the graph of f says that the input a gives the output b. The inverse must send b back to a, so its graph contains (b, a). Swapping the coordinates of every point is exactly what a mirror along the line y = x does. Swapping x and y in the equation is the same swap done with algebra.',
    formula: {
      tex: 'f^{-1}(f(x)) = x',
      note: 'Doing f and then its inverse returns the number you started with.',
      parts: [
        { sym: 'f^{-1}', means: 'the inverse function; the −1 is not an exponent and does not mean 1 over f', tone: 'bad' },
        { sym: 'f(x)', means: 'the output of f, which becomes the input of the inverse', tone: 'accent' },
        { sym: 'x', means: 'the original input, which the inverse gives back', tone: 'ok' },
      ],
    },
    art: inverseFig,
    alt: { title: 'Undo the steps in reverse', text: 'Think of putting on socks and then shoes. To undo it you take off the shoes first and the socks second. A function such as double then add 3 is undone the same way: subtract 3 first, then halve. List the steps of the function in order, reverse the list, and replace each step with its opposite. The result is the inverse.' },
  },
  {
    kind: 'example',
    head: 'Find an inverse: swap and solve',
    body: 'Find the inverse of f(x) = 2x − 6. Write y in place of f(x), swap the two letters, and solve for the new y.',
    steps: {
      steps: [
        { tex: 'y = 2x - 6', text: 'Write y for the output so the equation shows the input and output clearly.' },
        { tex: 'x = 2y - 6', text: 'Swap x and y, because the inverse trades the roles of input and output.' },
        { tex: 'x + 6 = 2y', text: 'Add 6 to both sides to begin isolating the new y on its own.' },
        { tex: 'y = \\frac{x + 6}{2}', text: 'Divide both sides by 2 so that y stands alone, which gives the inverse rule.' },
      ],
      answer: 'f^{-1}(x) = \\frac{x + 6}{2}',
    },
    art: inverseLineFig,
    alt: { title: 'Reverse the two steps', text: 'The function doubles the input and then subtracts 6. Undo the last step first: add 6. Then undo the doubling: divide by 2. So the inverse adds 6 and then halves. Test it with a number. The function sends 5 to 4, and the inverse sends 4 to 10 divided by 2, which is 5 again.' },
  },
  {
    kind: 'example',
    head: 'Word problem: how far was the ride?',
    body: 'A taxi charges a 5 dollar fee plus 3 dollars per mile, so a ride of m miles costs f(m) = 3m + 5 dollars. A ride cost 26 dollars. Picture the rule as two steps, then run them backward.',
    steps: {
      steps: [
        { tex: 'f(m) = 3m + 5', text: 'The rule multiplies the miles by 3 and then adds the fixed fee of 5.' },
        { tex: '26 - 5 = 21', text: 'Undo the last step first by removing the fee, which leaves the cost of the distance.' },
        { tex: '21 \\div 3 = 7', text: 'Undo the multiplication by dividing by the rate of 3 dollars for each mile.' },
        { tex: 'f(7) = 3(7) + 5 = 26', text: 'Check by running the function forward to see that 7 miles really costs 26 dollars.' },
      ],
      answer: 'f^{-1}(26) = 7 \\text{ miles}',
    },
    art: undoFig,
    alt: { title: 'Solve it as an equation', text: 'Skip the idea of an inverse and write what you know: 3m + 5 equals 26. Subtract 5 from both sides to get 3m equals 21. Divide both sides by 3 to get m equals 7. These are the same two moves as before. Finding an inverse value is nothing more than solving the equation where the output is given.' },
  },
  {
    kind: 'protip',
    head: 'Pro tip: track two points',
    body: 'You do not need to redraw a whole curve. Find where the key point (0, 0) of the parent lands: it goes to (h, k). Then use a to place one more point, one step to the right, at height k + a. Two points and the known shape give the graph.',
    compare: {
      cols: [
        { title: 'Key point', tex: '(0, 0) \\to (h,\\ k)', lines: ['Gives both shifts', 'Vertex, corner or start'], tone: 'accent' },
        { title: 'One step right', tex: '(1, 1) \\to (h + 1,\\ k + a)', lines: ['Gives the stretch', 'Negative a: it goes down'], tone: 'ok' },
      ],
      note: 'Works for x², |x| and √x, since each passes through (0, 0) and (1, 1).',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: x + 3 moves LEFT',
    body: 'It is tempting to read (x + 3)² as a move 3 to the right. It moves 3 to the LEFT. Rewrite x + 3 as x − (−3) to see that h = −3. Check with the vertex: the square is zero when x = −3.',
    compare: {
      cols: [
        { title: 'Wrong', lines: ['(x + 3)² shifts right 3', 'Reads the sign as written'], tone: 'bad' },
        { title: 'Right', lines: ['(x + 3)² shifts left 3', 'The vertex is at x = −3'], tone: 'ok' },
      ],
    },
    art: trapFig1,
  },
  {
    kind: 'challenge',
    head: 'Extra credit: write the rule from a graph',
    body: 'A V-shaped graph opens downward. Its corner is at (−2, 4) and it passes through the origin. Find its rule in the form y = a|x − h| + k.',
    steps: {
      steps: [
        { tex: 'h = -2, \\quad k = 4', text: 'The corner of the parent moves from the origin to (−2, 4), which gives both shifts.' },
        { tex: 'y = a|x + 2| + 4', text: 'Put h and k into the pattern; subtracting −2 inside becomes adding 2 to x.' },
        { tex: '0 = a|0 + 2| + 4', text: 'The graph passes through (0, 0), so those coordinates must satisfy the equation we wrote.' },
        { tex: '2a = -4 \\ \\Rightarrow\\ a = -2', text: 'Solve for a; it is negative, which matches a graph that opens downward.' },
      ],
      answer: 'y = -2|x + 2| + 4',
    },
    art: challengeFig1,
  },
  {
    kind: 'summary',
    head: 'Summary',
    body: 'f(x) names the output for the input x. The domain is the set of inputs and the range is the set of outputs. In a·f(x − h) + k, h shifts right, k shifts up and a stretches or flips. An inverse swaps inputs and outputs, and its graph is a mirror image in y = x.',
    art: summaryFig1,
  },
];

// ══════════════════════════ Unit 2 deck ══════════════════════════

const A2_2: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'How high does the ball go?',
    body: 'A ball thrown into the air follows a parabola, the graph of a quadratic function. In this unit you will rewrite quadratics in vertex form by completing the square. That form shows the highest or lowest point at a glance, and it lets you solve the equation with a square root.',
    art: ballOpenFig,
  },
  {
    kind: 'concept',
    head: 'Three forms of one quadratic',
    body: 'The same quadratic can be written three ways. STANDARD form x² − 6x + 5 shows the y-intercept, 5. FACTORED form (x − 1)(x − 5) shows the zeros, 1 and 5. VERTEX form (x − 3)² − 4 shows the vertex, (3, −4).',
    why: 'Multiplying out (x − 1)(x − 5) gives x² − 6x + 5, and so does expanding (x − 3)² − 4, so all three name the same function. Each form makes one feature easy to see because of how it is built. A product is zero when a factor is zero, a square is smallest when it is zero, and setting x to zero leaves only the constant.',
    compare: {
      cols: [
        { title: 'Standard', tex: 'x^{2} - 6x + 5', lines: ['ax² + bx + c', 'y-intercept is c = 5'], tone: 'accent' },
        { title: 'Factored', tex: '(x - 1)(x - 5)', lines: ['a(x − r)(x − s)', 'zeros at 1 and 5'], tone: 'ok' },
        { title: 'Vertex', tex: '(x - 3)^{2} - 4', lines: ['a(x − h)² + k', 'vertex at (3, −4)'], tone: 'warn' },
      ],
      note: 'Expand either of the last two and you get the first.',
    },
    art: threeFormsFig,
    alt: { title: 'Check with a single input', text: 'Pick any input and run it through all three forms. Try 2. Standard form gives 4 − 12 + 5, which is −3. Factored form gives 1 times −3, which is −3. Vertex form gives 1 − 4, which is −3. Three different-looking rules agree at every input you try, which is what it means for them to be the same function.' },
  },
  {
    kind: 'concept',
    head: 'Vertex form: vertex, axis, maximum or minimum',
    body: 'In f(x) = a(x − h)² + k the vertex is (h, k). The vertical line x = h is the AXIS OF SYMMETRY. If a is positive the parabola opens up and k is the minimum value. If a is negative it opens down and k is the maximum value.',
    why: 'A square is never negative, so (x − h)² is at least zero and equals zero only at x = h. With a positive a, the term a(x − h)² can only add to k, so k is the smallest output. With a negative a it can only subtract, so k is the largest. Inputs the same distance left and right of h give the same square, which is why the graph is symmetric.',
    formula: {
      tex: 'f(x) = a(x - h)^{2} + k',
      note: 'Example: 2(x − 4)² − 7 has vertex (4, −7) and minimum value −7.',
      parts: [
        { sym: 'a', means: 'opens up if positive, down if negative; a larger size makes it narrower', tone: 'warn' },
        { sym: 'h', means: 'the x-coordinate of the vertex; the axis of symmetry is x = h', tone: 'accent' },
        { sym: 'k', means: 'the y-coordinate of the vertex; the minimum or maximum value', tone: 'ok' },
      ],
    },
    art: upDownFig,
    alt: { title: 'It is a shifted parent', text: 'Use what Unit 1 taught. The rule is the parent parabola y = x² after the changes a, h and k. The parent has its vertex at the origin and its mirror line along the y-axis. Shifting right h and up k carries the vertex to (h, k) and the mirror line to x = h. A negative a flips the bowl upside down, turning the lowest point into the highest.' },
  },
  {
    kind: 'example',
    head: 'Base case: read the vertex',
    body: 'For f(x) = 2(x − 4)² − 7, name the vertex, the axis of symmetry, and the maximum or minimum value. No algebra is needed. Read a, h and k from the rule.',
    steps: {
      steps: [
        { tex: 'a = 2, \\quad h = 4, \\quad k = -7', text: 'Match the rule to vertex form, taking care that x minus 4 means h is positive 4.' },
        { tex: '\\text{vertex } (4, -7)', text: 'The vertex is the point (h, k), where the squared part of the rule equals zero.' },
        { tex: 'x = 4', text: 'The axis of symmetry is the vertical line that passes through the vertex of the parabola.' },
        { tex: '\\text{minimum } = -7', text: 'Since a is positive the parabola opens up, so the vertex is the lowest point.' },
      ],
      answer: '\\text{vertex } (4, -7),\\ \\text{axis } x = 4,\\ \\text{minimum } -7',
    },
    art: readVertexFig,
    alt: { title: 'Test points on both sides', text: 'Put in 4 and the output is 2 times 0 minus 7, which is −7. Put in 3 or 5 and the output is 2 times 1 minus 7, which is −5. Put in 2 or 6 and it is 2 times 4 minus 7, which is 1. The outputs match in pairs around 4 and rise on both sides, so the lowest point is (4, −7).' },
  },
  {
    kind: 'concept',
    head: 'Completing the square with an area model',
    body: 'Draw x² + 6x as a square of side x with the 6x split into two strips, each 3 wide. The pieces almost form a bigger square. The missing corner is 3 by 3, so adding 9 completes it: x² + 6x + 9 = (x + 3)².',
    why: 'The two strips sit on the right side and the bottom of the x by x square, so the new shape has side length x plus half of b along both edges. The only gap is the corner where the strips do not reach, and its sides are both half of b. Expanding (x + 3)² gives x² + 6x + 9, which confirms the picture with algebra.',
    formula: {
      tex: 'x^{2} + bx + \\left(\\frac{b}{2}\\right)^{2} = \\left(x + \\frac{b}{2}\\right)^{2}',
      note: 'Halve the coefficient of x, then square it. That is the number that completes the square.',
      parts: [
        { sym: 'b', means: 'the coefficient of x, split into two equal strips', tone: 'warn' },
        { sym: '\\frac{b}{2}', means: 'the width of each strip, added to x to make the new side length', tone: 'accent' },
        { sym: '\\left(\\frac{b}{2}\\right)^{2}', means: 'the area of the missing corner', tone: 'bad' },
      ],
    },
    art: areaFig3,
    alt: { title: 'Match the pattern', text: 'Expand a general square: (x + p) times (x + p) is x² + 2px + p². The middle term always has twice p as its coefficient, and the last term is always p squared. So when you see x² + 6x, twice p must be 6, which makes p equal to 3, and the missing last term must be 9. No drawing is needed, only the pattern.' },
  },
  {
    kind: 'example',
    head: 'Complete the square: x² + 8x + 3',
    body: 'Write f(x) = x² + 8x + 3 in vertex form and name the vertex. Add the number that completes the square, and subtract it again so the function does not change.',
    steps: {
      steps: [
        { tex: '\\frac{8}{2} = 4, \\quad 4^{2} = 16', text: 'Halve the coefficient of x and square the result to find the missing corner.' },
        { tex: 'x^{2} + 8x + 16 - 16 + 3', text: 'Add 16 and subtract 16 at once, which changes the form but not the value.' },
        { tex: '(x + 4)^{2} - 16 + 3', text: 'The first three terms now make a perfect square with side length x plus 4.' },
        { tex: '(x + 4)^{2} - 13', text: 'Combine the two leftover constants to finish the vertex form of the function.' },
      ],
      answer: 'f(x) = (x + 4)^{2} - 13, \\quad \\text{vertex } (-4, -13)',
    },
    art: areaFig4,
    alt: { title: 'Borrow from the constant', text: 'The area model needs a corner of 16 unit squares, but the expression only supplies 3. Use those 3 and you are still 13 short. So the expression equals a full square of side x + 4 with 13 unit squares taken away. A shortage of 13 is written as minus 13, which is the same vertex form.' },
  },
  {
    kind: 'example',
    head: 'When a is not 1',
    body: 'Write f(x) = 2x² − 12x + 11 in vertex form. Factor the 2 out of the first two terms before completing the square. Then remember that anything added inside the parentheses is doubled.',
    steps: {
      steps: [
        { tex: '2(x^{2} - 6x) + 11', text: 'Factor 2 from the terms with x so the square inside starts with plain x².' },
        { tex: '2(x^{2} - 6x + 9) + 11 - 18', text: 'Adding 9 inside really adds 2 times 9, so subtract 18 outside to keep balance.' },
        { tex: '2(x - 3)^{2} + 11 - 18', text: 'The three terms inside the parentheses form the perfect square of x minus 3.' },
        { tex: '2(x - 3)^{2} - 7', text: 'Combine the constants; the vertex is (3, −7) and the parabola opens upward.' },
      ],
      answer: 'f(x) = 2(x - 3)^{2} - 7',
    },
    alt: { title: 'Check by expanding', text: 'Work backward from the answer to be sure. The square of x − 3 is x² − 6x + 9. Doubling gives 2x² − 12x + 18. Subtracting 7 gives 2x² − 12x + 11, the function we started with. Expanding takes a few seconds and catches the most common slip, which is forgetting that the number added inside was doubled.' },
  },
  {
    kind: 'example',
    head: 'Another way: the vertex from −b ÷ 2a',
    body: 'Find the vertex of f(x) = 2x² − 12x + 11 without completing the square. The axis of symmetry of ax² + bx + c is always x = −b ÷ (2a). Find that x, then substitute to get the height.',
    formula: {
      tex: 'x = -\\frac{b}{2a}',
      note: 'This is the h of vertex form. Substitute it into f to find k.',
      parts: [
        { sym: 'a', means: 'the coefficient of x² in standard form', tone: 'warn' },
        { sym: 'b', means: 'the coefficient of x in standard form', tone: 'accent' },
      ],
    },
    steps: {
      steps: [
        { tex: 'a = 2, \\quad b = -12', text: 'Read the two coefficients from standard form, keeping the negative sign with the 12.' },
        { tex: 'x = -\\frac{-12}{2(2)} = 3', text: 'Substitute into the formula; the two negatives make a positive, and 12 over 4 is 3.' },
        { tex: 'f(3) = 2(9) - 12(3) + 11 = -7', text: 'Put x = 3 into the function to find the height of the vertex.' },
        { tex: 'f(x) = 2(x - 3)^{2} - 7', text: 'Use the same a with h = 3 and k = −7 to write vertex form.' },
      ],
      answer: '\\text{vertex } (3, -7)',
    },
    alt: { title: 'Use two points at equal height', text: 'Find two inputs with the same output. Setting 2x² − 12x equal to zero gives x = 0 and x = 6, and at both the function equals 11. A parabola is symmetric, so its axis lies halfway between them, at x = 3. Substituting 3 gives 18 − 36 + 11, which is −7. The vertex is (3, −7) again.' },
  },
  {
    kind: 'concept',
    head: 'Solving by square roots',
    body: 'When an equation has the form (x − h)² = d, take the square root of both sides. Remember both roots: x − h = √d or x − h = −√d. So x = h ± √d. For (x − 3)² = 4, the solutions are 3 + 2 = 5 and 3 − 2 = 1.',
    why: 'Two different numbers have the same square, a positive one and its opposite, since a negative times a negative is positive. So knowing the square only tells you the size of x − h, not its sign. On the graph, the horizontal line at height d crosses a parabola twice, at equal distances left and right of the axis of symmetry.',
    formula: {
      tex: '(x - h)^{2} = d \\ \\Rightarrow\\ x = h \\pm \\sqrt{d}',
      note: 'Two solutions when d is positive, one when d is zero, and no real solution when d is negative.',
      parts: [
        { sym: 'h', means: 'the center: the solutions sit the same distance on either side of it', tone: 'accent' },
        { sym: 'd', means: 'the number the square must equal', tone: 'warn' },
        { sym: '\\pm', means: 'plus or minus: both the positive and the negative root work', tone: 'bad' },
      ],
    },
    art: sqrtFig,
    alt: { title: 'Think of distance', text: 'Read (x − 3)² = 4 as a statement about distance on a number line. The quantity x − 3 measures how far x is from 3, with a sign for direction. Its square is 4, so the distance is 2. There are two numbers at distance 2 from 3: go right to reach 5, or go left to reach 1.' },
  },
  {
    kind: 'example',
    head: 'Solve by square roots',
    body: 'Solve 3(x − 2)² − 27 = 0. Get the squared part alone first, as you would isolate x in a linear equation. Then take square roots.',
    steps: {
      steps: [
        { tex: '3(x - 2)^{2} = 27', text: 'Add 27 to both sides so the term with the square stands by itself.' },
        { tex: '(x - 2)^{2} = 9', text: 'Divide both sides by 3 to leave only the squared quantity on the left.' },
        { tex: 'x - 2 = \\pm 3', text: 'Take the square root of both sides, keeping both the positive and negative root.' },
        { tex: 'x = 2 + 3 \\ \\text{ or } \\ x = 2 - 3', text: 'Add 2 in each case to find the two values of x that work.' },
      ],
      answer: 'x = 5 \\ \\text{ or } \\ x = -1',
    },
    art: numberLineFig,
    alt: { title: 'Expand and factor', text: 'Divide the equation by 3 to get (x − 2)² − 9 = 0. Expand the square: x² − 4x + 4 − 9 is x² − 4x − 5. Two numbers that multiply to −5 and add to −4 are −5 and 1, so it factors as (x − 5)(x + 1). The product is zero when x is 5 or −1, the same two solutions.' },
  },
  {
    kind: 'example',
    head: 'Solve by completing the square',
    body: 'Solve x² − 6x − 7 = 0. Move the constant to the other side, complete the square on the left, and then use square roots. This works for every quadratic, even ones that do not factor.',
    steps: {
      steps: [
        { tex: 'x^{2} - 6x = 7', text: 'Add 7 to both sides so only the terms with x remain on the left.' },
        { tex: 'x^{2} - 6x + 9 = 7 + 9', text: 'Half of −6 is −3 and its square is 9, so add 9 to both sides.' },
        { tex: '(x - 3)^{2} = 16', text: 'The left side is now a perfect square, and the right side adds up to 16.' },
        { tex: 'x - 3 = \\pm 4', text: 'Take square roots of both sides, remembering that 16 has two square roots.' },
        { tex: 'x = 3 + 4 \\ \\text{ or } \\ x = 3 - 4', text: 'Add 3 to each root to get the two solutions of the original equation.' },
      ],
      answer: 'x = 7 \\ \\text{ or } \\ x = -1',
    },
    alt: { title: 'Factor it', text: 'This quadratic happens to factor. Look for two numbers that multiply to −7 and add to −6. They are −7 and 1, so the equation is (x − 7)(x + 1) = 0. A product is zero only when one factor is zero, which gives x = 7 or x = −1. Factoring is quicker here, but completing the square never fails.' },
  },
  {
    kind: 'example',
    head: 'Word problem: a ball thrown from a roof',
    body: 'A ball is thrown upward from a roof 25 m high. Its height after t seconds is h(t) = −5t² + 20t + 25 meters. How high does it go, and when does it hit the ground? Sketch the arc first: it starts at 25, rises to a peak, then falls to 0.',
    steps: {
      steps: [
        { tex: '-5(t^{2} - 4t) + 25', text: 'Factor −5 from the first two terms so the square inside begins with t².' },
        { tex: '-5(t^{2} - 4t + 4) + 25 + 20', text: 'Adding 4 inside really adds −20, so add 20 outside to keep the value unchanged.' },
        { tex: 'h(t) = -5(t - 2)^{2} + 45', text: 'This is vertex form, so the peak is 45 m and it happens at 2 seconds.' },
        { tex: '-5(t - 2)^{2} + 45 = 0 \\ \\Rightarrow\\ (t - 2)^{2} = 9', text: 'The ball lands when the height is zero; subtract 45 and divide by −5.' },
        { tex: 't = 2 \\pm 3', text: 'Take square roots to get 5 or −1, and keep 5 because time cannot be negative.' },
      ],
      answer: '\\text{maximum } 45 \\text{ m at } t = 2 \\text{ s; lands at } t = 5 \\text{ s}',
    },
    art: ballGraphFig,
    alt: { title: 'Factor, then use symmetry', text: 'Set the height to zero and divide by −5 to get t² − 4t − 5 = 0, which factors as (t − 5)(t + 1). The zeros are 5 and −1. The peak lies halfway between the zeros, at t = 2. Substituting 2 gives −20 + 40 + 25, which is 45. So the ball peaks at 45 m and lands at 5 s.' },
  },
  {
    kind: 'protip',
    head: 'Pro tip: halve, square, check',
    body: 'The number that completes the square is always (b ÷ 2)². Halve the coefficient of x, then square. Afterward, expand your answer in your head: the middle term should come back as bx. It takes five seconds and catches sign slips.',
    table: {
      head: ['Start', 'Half of b', 'Add', 'Perfect square'],
      rows: [['x² + 6x', '3', '9', '(x + 3)²'], ['x² − 10x', '−5', '25', '(x − 5)²'], ['x² + 3x', '3/2', '9/4', '(x + 3/2)²']],
      note: 'An odd b gives fractions. The method is the same.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: forgetting the number in front',
    body: 'In 2(x² − 6x) + 11, adding 9 inside the parentheses does not add 9 to the function. The 2 outside multiplies it, so 18 was added. To balance, subtract 18, not 9. The correct result is 2(x − 3)² − 7.',
    compare: {
      cols: [
        { title: 'Wrong', tex: '2(x - 3)^{2} + 11 - 9', lines: ['Subtracts only 9', 'Gives +2, which is wrong'], tone: 'bad' },
        { title: 'Right', tex: '2(x - 3)^{2} + 11 - 18', lines: ['Subtracts 2 × 9 = 18', 'Gives −7'], tone: 'ok' },
      ],
    },
    art: trapFig2,
  },
  {
    kind: 'challenge',
    head: 'Extra credit: the biggest garden',
    body: 'You have 40 m of fence to make a rectangular garden against a long wall, so the wall is one side and the fence makes the other three. What dimensions give the largest area, and what is that area?',
    steps: {
      steps: [
        { tex: '\\text{sides } x,\\ x,\\ 40 - 2x', text: 'Call the two sides touching the wall x; the remaining fence makes the third side.' },
        { tex: 'A(x) = x(40 - 2x) = -2x^{2} + 40x', text: 'Area is width times length, and expanding shows that it is a quadratic function.' },
        { tex: '-2(x^{2} - 20x + 100) + 200', text: 'Factor out −2 and add 100 inside, which adds −200, so add 200 outside.' },
        { tex: 'A(x) = -2(x - 10)^{2} + 200', text: 'Vertex form shows a parabola opening down, so the vertex gives the largest area.' },
        { tex: 'x = 10, \\quad 40 - 2(10) = 20', text: 'The best width is 10 m, and the side along the wall is then 20 m.' },
      ],
      answer: '10 \\text{ m by } 20 \\text{ m, area } 200 \\text{ m}^{2}',
    },
    art: fenceFig,
  },
  {
    kind: 'summary',
    head: 'Summary',
    body: 'Vertex form a(x − h)² + k shows the vertex (h, k), the axis x = h, and the maximum or minimum k. Complete the square by adding (b ÷ 2)² and balancing. Solve (x − h)² = d with x = h ± √d. For a thrown ball, the vertex is the peak and a zero is the landing time.',
    art: summaryFig2,
  },
];

export const A2_SLIDES_U01_02: SlideBank = {
  'A2-1': A2_1,
  'A2-2': A2_2,
};
