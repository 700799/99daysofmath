import type { LessonSlide, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, brace, circle, dot, line, path, rect, text } from '../slideArt';

// Algebra 2 slide decks, units 13 and 14: conic sections, then counting,
// probability and the binomial theorem. Every figure draws the curve or the
// count its slide works with.

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const title = (s: string, y = 22) => text(W / 2, y, s, { size: 13, fill: VIO });
const soft = (c: string) => `${c}33`;
const minus = (v: number) => String(v).replace('-', '−');

/** A small coordinate plane: origin at (ox, oy) pixels, u pixels per unit. */
function plane(ox: number, oy: number, u: number, xr: [number, number], yr: [number, number], tx: number[] = [], ty: number[] = []) {
  const X = (v: number) => ox + v * u;
  const Y = (v: number) => oy - v * u;
  let body = arrow(X(xr[0]), oy, X(xr[1]), oy, INK, 1.6) + arrow(ox, Y(yr[0]), ox, Y(yr[1]), INK, 1.6);
  for (const v of tx) body += line(X(v), oy - 4, X(v), oy + 4, INK, 1.4) + text(X(v), oy + 15, minus(v), { size: 10, op: 0.7 });
  for (const v of ty) body += line(ox - 4, Y(v), ox + 4, Y(v), INK, 1.4) + text(ox - 7, Y(v) + 4, minus(v), { size: 10, op: 0.7, anchor: 'end' });
  return { X, Y, body };
}

/** A sampled curve (x(t), y(t)) in pixel coordinates, as a path string. */
function sampled(fn: (t: number) => [number, number], t0: number, t1: number, n = 80): string {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const [x, y] = fn(t0 + ((t1 - t0) * i) / n);
    d += `${i ? ' L' : 'M'} ${n1(x)} ${n1(y)}`;
  }
  return d;
}

const ellipseD = (cx: number, cy: number, rx: number, ry: number) =>
  sampled((t) => [cx + rx * Math.cos(t), cy - ry * Math.sin(t)], 0, 2 * Math.PI, 120) + ' Z';

/** One branch of a hyperbola opening left or right: x = ±a cosh t, y = b sinh t. */
const branchD = (cx: number, cy: number, a: number, b: number, side: 1 | -1, tMax: number) =>
  sampled((t) => [cx + side * a * Math.cosh(t), cy - b * Math.sinh(t)], -tMax, tMax, 60);

// ══════════════════════════ Unit 13 figures ══════════════════════════

/** The four conics side by side. */
const fourFig = (() => {
  let b = title('Four curves, one family');
  b += circle(56, 120, 34, EMR, soft(EMR), 2.6) + dot(56, 120, 3.5, EMR);
  b += path(ellipseD(152, 120, 42, 25), SKY, 2.6, soft(SKY)) + dot(128, 120, 3.5, SKY) + dot(176, 120, 3.5, SKY);
  b += path(sampled((t) => [248 + t * 36, 150 - t * t * 62], -1, 1, 40), AMB, 2.6);
  b += dot(248, 132, 3.5, AMB) + line(214, 166, 282, 166, AMB, 1.6, '5 4');
  b += path(branchD(344, 120, 12, 16, 1, 1.5), ROSE, 2.6) + path(branchD(344, 120, 12, 16, -1, 1.5), ROSE, 2.6);
  b += line(312, 78, 376, 162, ROSE, 1.2, '4 4', 0.6) + line(312, 162, 376, 78, ROSE, 1.2, '4 4', 0.6);
  b += text(56, 200, 'circle', { size: 12, fill: EMR }) + text(152, 200, 'ellipse', { size: 12, fill: SKY });
  b += text(248, 200, 'parabola', { size: 12, fill: AMB }) + text(344, 200, 'hyperbola', { size: 12, fill: ROSE });
  b += text(56, 222, 'one center', { size: 10, op: 0.75 }) + text(152, 222, 'two foci', { size: 10, op: 0.75 });
  b += text(248, 222, 'focus + line', { size: 10, op: 0.75 }) + text(344, 222, 'two branches', { size: 10, op: 0.75 });
  return art('Four curves in a row: a circle with its center, an ellipse with two foci, a parabola with its focus and directrix, and a hyperbola with two branches and dashed asymptotes', b, 'Each one is the set of points that obey a distance rule.');
})();

/** A circle as all points at distance r from (h, k), with the right triangle inside. */
const circleDefFig = (() => {
  const cx = 190, cy = 138, R = 80;
  const px = cx + R * Math.cos(0.7), py = cy - R * Math.sin(0.7);
  let b = title('Distance to the center is always r');
  b += arrow(40, 236, 372, 236, INK, 1.6) + arrow(60, 250, 60, 38, INK, 1.6);
  b += circle(cx, cy, R, EMR, soft(EMR), 2.8);
  b += line(cx, cy, px, cy, SKY, 2.4) + line(px, cy, px, py, AMB, 2.4) + line(cx, cy, px, py, ROSE, 2.8);
  b += dot(cx, cy, 4.5, INK) + dot(px, py, 4.5, INK);
  b += text(cx - 8, cy + 18, '(h, k)', { size: 12, anchor: 'end' }) + text(px + 8, py - 4, '(x, y)', { size: 12, anchor: 'start' });
  b += text((cx + px) / 2, cy + 16, 'x − h', { size: 12, fill: SKY }) + text(cx + R + 8, (cy + py) / 2 + 6, 'y − k', { size: 12, fill: AMB, anchor: 'start' });
  b += text(cx + 22, cy - 30, 'r', { size: 14, fill: ROSE });
  return art('A circle with center (h, k) and a point (x, y) on it. A right triangle joins them, with legs x minus h and y minus k and hypotenuse r', b, 'The Pythagorean theorem on this triangle is the circle equation.');
})();

/** A parabola: every point is as far from the focus as from the directrix. */
const parabolaDefFig = (() => {
  const { X, Y } = plane(200, 170, 22, [-8, 8], [-3, 6.4]);
  let b = title('Same distance to focus and line');
  b += arrow(X(-8), Y(0), X(8), Y(0), INK, 1.4) + arrow(X(0), Y(-3), X(0), Y(6.2), INK, 1.4);
  b += path(sampled((t) => [X(t), Y((t * t) / 8)], -6.5, 6.5), AMB, 2.8);
  b += line(X(-8), Y(-2), X(8), Y(-2), ROSE, 2, '6 5');
  b += line(X(0), Y(2), X(6), Y(4.5), SKY, 2.4) + line(X(6), Y(4.5), X(6), Y(-2), EMR, 2.4, '5 4');
  b += dot(X(0), Y(2), 5, SKY) + dot(X(6), Y(4.5), 4.5, INK) + dot(X(0), Y(0), 4, AMB);
  b += text(X(0) - 8, Y(2) + 4, 'focus (0, p)', { size: 11, fill: SKY, anchor: 'end' });
  b += text(X(-7.6), Y(-2) + 16, 'directrix y = −p', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(X(0) + 8, Y(0) + 15, 'vertex', { size: 11, fill: AMB, anchor: 'start' });
  b += text(X(3), Y(3.25) - 8, 'd', { size: 13, fill: SKY }) + text(X(6) + 8, Y(1.2), 'd', { size: 13, fill: EMR, anchor: 'start' });
  return art('A parabola opening upward with its focus above the vertex and a dashed directrix below. From one point on the curve, the segment to the focus and the vertical segment to the directrix are both marked d', b, 'The vertex sits halfway between the focus and the directrix.');
})();

/** An ellipse with foci, the two distances to a point, and a, b, c marked. */
const ellipseDefFig = (() => {
  const cx = 200, cy = 135, rx = 140, ry = 84, c = 112;
  const px = cx + rx * Math.cos(Math.PI / 3), py = cy - ry * Math.sin(Math.PI / 3);
  let b = title('The two distances always add to 2a');
  b += path(ellipseD(cx, cy, rx, ry), SKY, 2.8, soft(SKY));
  b += line(cx - rx, cy, cx + rx, cy, INK, 1.4, '4 4', 0.6) + line(cx, cy - ry, cx, cy + ry, INK, 1.4, '4 4', 0.6);
  b += line(cx - c, cy, px, py, AMB, 2.4) + line(cx + c, cy, px, py, EMR, 2.4);
  b += dot(cx - c, cy, 5, ROSE) + dot(cx + c, cy, 5, ROSE) + dot(px, py, 4.5, INK) + dot(cx - rx, cy, 4, SKY) + dot(cx + rx, cy, 4, SKY);
  b += text(cx - c, cy + 20, 'F₁', { size: 12, fill: ROSE }) + text(cx + c, cy + 20, 'F₂', { size: 12, fill: ROSE });
  b += text(170, 92, 'd₁', { size: 12, fill: AMB }) + text(300, 96, 'd₂', { size: 12, fill: EMR, anchor: 'start' });
  b += text(260, 150, 'a', { size: 13, fill: SKY }) + text(208, 80, 'b', { size: 13, fill: SKY, anchor: 'start' }) + text(150, 150, 'c', { size: 13, fill: ROSE });
  b += text(200, 246, 'd₁ + d₂ = 2a   and   c² = a² − b²', { size: 12 });
  return art('An ellipse with its two foci F1 and F2 on the long axis. Segments from each focus meet at a point on the curve. The half-lengths a and b and the focus distance c are marked', b, 'a reaches a vertex, b reaches the top, c reaches a focus.');
})();

/** A hyperbola with its box, dashed asymptotes, vertices and foci. */
const hyperbolaDefFig = (() => {
  const cx = 200, cy = 134, a = 54, bb = 72, c = 90;
  let b = title('Two branches between two asymptotes', 16);
  b += line(cx - 78, cy + 104, cx + 78, cy - 104, ROSE, 1.8, '6 5') + line(cx - 78, cy - 104, cx + 78, cy + 104, ROSE, 1.8, '6 5');
  b += rect(cx - a, cy - bb, 2 * a, 2 * bb, INK, 'none', 1.2, 0);
  b += line(cx - 130, cy, cx + 130, cy, INK, 1.2, undefined, 0.5);
  b += path(branchD(cx, cy, a, bb, 1, 1.1), AMB, 2.8) + path(branchD(cx, cy, a, bb, -1, 1.1), AMB, 2.8);
  b += dot(cx - a, cy, 4.5, AMB) + dot(cx + a, cy, 4.5, AMB) + dot(cx - c, cy, 5, SKY) + dot(cx + c, cy, 5, SKY);
  b += text(cx - c - 10, cy + 4, 'F₁', { size: 12, fill: SKY, anchor: 'end' }) + text(cx + c + 10, cy + 4, 'F₂', { size: 12, fill: SKY, anchor: 'start' });
  b += text(cx + 27, cy + 16, 'a', { size: 13, fill: AMB }) + text(cx + a - 6, cy - 34, 'b', { size: 13, anchor: 'end' });
  b += text(cx + 100, cy - 92, 'y = (b/a)x', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(cx + 100, cy + 100, 'y = −(b/a)x', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(60, 60, 'c² = a² + b²', { size: 12, fill: SKY });
  return art('A hyperbola with two branches opening left and right. A box of half-width a and half-height b sits between them, and the dashed asymptotes run through the corners of the box. The foci lie beyond the vertices', b, 'The asymptotes are the diagonals of the a-by-b box.');
})();

/** The circle (x − 3)² + (y + 2)² = 16 on a grid. */
const circleReadFig = (() => {
  const { X, Y, body } = plane(150, 90, 20, [-3, 9], [-7, 3.2], [2, 4, 6, 8], [2, -6]);
  let b = title('Center (3, −2), radius 4', 16) + body;
  b += circle(X(3), Y(-2), 80, EMR, soft(EMR), 2.8);
  b += line(X(3), Y(-2), X(7), Y(-2), ROSE, 2.6) + dot(X(3), Y(-2), 4.5, INK) + dot(X(7), Y(-2), 4, ROSE);
  b += text(X(5), Y(-2) - 7, 'r = 4', { size: 12, fill: ROSE }) + text(X(3), Y(-2) + 20, '(3, −2)', { size: 12 });
  return art('A coordinate grid with a circle centered at (3, negative 2). A radius of length 4 runs from the center to the point (7, negative 2)', b, 'x − 3 gives h = 3. y + 2 is y − (−2), so k = −2.');
})();

/** The bookkeeping of completing two squares. */
const twoSquaresFig = (() => {
  let b = title('Complete each square, keep the balance');
  const row = (y: number, start: string, add: string, done: string, col: string, note: string) => {
    let o = rect(24, y, 104, 40, col, soft(col), 2.2, 8) + text(76, y + 25, start, { size: 13, fill: col });
    o += arrow(134, y + 20, 176, y + 20, INK, 2) + text(155, y + 12, add, { size: 12, fill: ROSE });
    o += rect(182, y, 104, 40, col, soft(col), 2.2, 8) + text(234, y + 25, done, { size: 13, fill: col });
    o += text(24, y + 58, note, { size: 11, op: 0.8, anchor: 'start' });
    return o;
  };
  b += row(44, 'x² − 6x', '+ 9', '(x − 3)²', SKY, 'half of −6 is −3, and (−3)² = 9');
  b += row(130, 'y² + 4y', '+ 4', '(y + 2)²', EMR, 'half of 4 is 2, and 2² = 4');
  b += line(300, 44, 300, 170, INK, 1.4, '4 4', 0.5);
  b += text(348, 78, 'right side', { size: 11, op: 0.75 }) + text(348, 100, '12 + 9 + 4', { size: 12, fill: ROSE });
  b += text(348, 124, '= 25', { size: 16, fill: AMB });
  b += text(200, 236, '(x − 3)² + (y + 2)² = 25', { size: 14, fill: VIO });
  return art('Two rows of boxes. x squared minus 6x gains 9 and becomes (x minus 3) squared. y squared plus 4y gains 4 and becomes (y plus 2) squared. The right side grows from 12 to 25', b, 'Whatever is added on the left is added on the right.');
})();

/** The circle with center (3, −2) and radius 5, read off the coefficients. */
const coefFig = (() => {
  const { X, Y, body } = plane(140, 80, 18, [-3, 8.6], [-8, 3.6], [3], [3, -2, -7]);
  let b = body;
  b += circle(X(3), Y(-2), 90, EMR, soft(EMR), 2.8);
  b += line(X(3), Y(-2), X(6), Y(-6), ROSE, 2.6) + dot(X(3), Y(-2), 4.5, INK) + dot(X(6), Y(-6), 4, ROSE);
  b += text(X(4.5) + 8, Y(-4) - 2, '5', { size: 13, fill: ROSE, anchor: 'start' });
  b += text(300, 70, 'D = −6', { size: 12, fill: SKY, anchor: 'start' }) + text(300, 90, 'E = 4', { size: 12, fill: SKY, anchor: 'start' });
  b += text(300, 110, 'F = −12', { size: 12, fill: SKY, anchor: 'start' });
  b += text(300, 146, 'center', { size: 11, op: 0.75, anchor: 'start' }) + text(300, 164, '(3, −2)', { size: 13, anchor: 'start' });
  b += text(300, 196, 'r² = 25', { size: 13, fill: ROSE, anchor: 'start' });
  return art('A circle of radius 5 centered at (3, negative 2) on a grid, beside the coefficients D equals negative 6, E equals 4 and F equals negative 12 that produce it', b, 'Halve D and E and flip the signs to land on the center.');
})();

/** The parabola x² = 12y with focus (0, 3) and directrix y = −3. */
const parabolaExFig = (() => {
  const { X, Y } = plane(200, 170, 14, [-12, 12], [-4.5, 9.5]);
  let b = title('x² = 12y, so p = 3');
  b += arrow(X(-12), Y(0), X(12), Y(0), INK, 1.4) + arrow(X(0), Y(-4.5), X(0), Y(9.3), INK, 1.4);
  b += path(sampled((t) => [X(t), Y((t * t) / 12)], -10.4, 10.4), AMB, 2.8);
  b += line(X(-12), Y(-3), X(12), Y(-3), ROSE, 2, '6 5');
  b += line(X(0), Y(3), X(6), Y(3), SKY, 2.4) + line(X(6), Y(3), X(6), Y(-3), EMR, 2.4, '5 4');
  b += dot(X(0), Y(3), 5, SKY) + dot(X(6), Y(3), 4.5, INK);
  b += text(X(0) - 8, Y(3) - 6, 'F (0, 3)', { size: 11, fill: SKY, anchor: 'end' }) + text(X(6) + 12, Y(3) + 13, '(6, 3)', { size: 11, anchor: 'start' });
  b += text(X(3), Y(3) - 7, '6', { size: 13, fill: SKY }) + text(X(6) + 8, Y(0.6), '6', { size: 13, fill: EMR, anchor: 'start' });
  b += text(X(-11.4), Y(-3) - 7, 'y = −3', { size: 11, fill: ROSE, anchor: 'start' });
  return art('The parabola x squared equals 12y with focus (0, 3) and dashed directrix y equals negative 3. The point (6, 3) on the curve is 6 units from the focus and 6 units from the directrix', b, 'Check with the point (6, 3): both distances are 6.');
})();

/** The ellipse x²/25 + y²/9 = 1 with its 3-4-5 triangle. */
const ellipseExFig = (() => {
  const cx = 200, cy = 128, u = 30;
  let b = path(ellipseD(cx, cy, 5 * u, 3 * u), SKY, 2.8, soft(SKY));
  b += line(cx - 5 * u, cy, cx + 5 * u, cy, INK, 1.4, '4 4', 0.6) + line(cx, cy - 3 * u, cx, cy + 3 * u, INK, 1.4, '4 4', 0.6);
  b += line(cx, cy, cx + 4 * u, cy, ROSE, 2.6) + line(cx, cy, cx, cy - 3 * u, EMR, 2.6) + line(cx, cy - 3 * u, cx + 4 * u, cy, AMB, 2.6);
  b += dot(cx - 4 * u, cy, 5, ROSE) + dot(cx + 4 * u, cy, 5, ROSE) + dot(cx - 5 * u, cy, 4, SKY) + dot(cx + 5 * u, cy, 4, SKY);
  b += dot(cx, cy - 3 * u, 4, SKY) + dot(cx, cy + 3 * u, 4, SKY);
  b += text(396, cy + 22, '(5, 0)', { size: 11, anchor: 'end' }) + text(4, cy + 22, '(−5, 0)', { size: 11, anchor: 'start' });
  b += text(cx + 8, 32, '(0, 3)', { size: 11, anchor: 'start' }) + text(cx + 8, 238, '(0, −3)', { size: 11, anchor: 'start' });
  b += text(cx + 4 * u, cy - 10, '(4, 0)', { size: 11, fill: ROSE }) + text(cx - 4 * u, cy - 10, '(−4, 0)', { size: 11, fill: ROSE });
  b += text(cx + 60, cy + 17, 'c = 4', { size: 12, fill: ROSE }) + text(cx - 8, cy - 40, 'b = 3', { size: 12, fill: EMR, anchor: 'end' });
  b += text(cx + 68, cy - 54, 'a = 5', { size: 12, fill: AMB, anchor: 'start' });
  b += text(100, 252, 'c² = 25 − 9 = 16', { size: 12 });
  return art('The ellipse x squared over 25 plus y squared over 9 equals 1. Vertices at (5, 0) and (negative 5, 0), co-vertices at (0, 3) and (0, negative 3), foci at (4, 0) and (negative 4, 0). A right triangle inside has legs 3 and 4 and hypotenuse 5', b, 'From the top of the ellipse to a focus is exactly a = 5.');
})();

/** The hyperbola x²/9 − y²/16 = 1 with asymptotes and foci. */
const hyperbolaExFig = (() => {
  const cx = 200, cy = 130, u = 17;
  let b = line(cx - 84, cy + 112, cx + 84, cy - 112, ROSE, 1.8, '6 5') + line(cx - 84, cy - 112, cx + 84, cy + 112, ROSE, 1.8, '6 5');
  b += rect(cx - 3 * u, cy - 4 * u, 6 * u, 8 * u, INK, 'none', 1.2, 0);
  b += line(cx - 150, cy, cx + 150, cy, INK, 1.2, undefined, 0.5) + line(cx, cy - 116, cx, cy + 116, INK, 1.2, undefined, 0.5);
  b += path(branchD(cx, cy, 3 * u, 4 * u, 1, 1.22), AMB, 2.8) + path(branchD(cx, cy, 3 * u, 4 * u, -1, 1.22), AMB, 2.8);
  b += dot(cx - 3 * u, cy, 4.5, AMB) + dot(cx + 3 * u, cy, 4.5, AMB) + dot(cx - 5 * u, cy, 5, SKY) + dot(cx + 5 * u, cy, 5, SKY);
  b += text(cx + 3 * u - 6, cy - 8, '(3, 0)', { size: 11, fill: AMB, anchor: 'end' }) + text(cx - 3 * u + 6, cy + 17, '(−3, 0)', { size: 11, fill: AMB, anchor: 'start' });
  b += text(cx + 5 * u + 6, cy - 10, '(5, 0)', { size: 11, fill: SKY, anchor: 'start' }) + text(cx - 5 * u - 6, cy - 10, '(−5, 0)', { size: 11, fill: SKY, anchor: 'end' });
  b += text(cx + 102, 30, 'y = (4/3)x', { size: 11, fill: ROSE, anchor: 'start' }) + text(cx + 102, 240, 'y = −(4/3)x', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(16, 34, 'a = 3', { size: 12, anchor: 'start' }) + text(16, 54, 'b = 4', { size: 12, anchor: 'start' }) + text(16, 74, 'c = 5', { size: 12, fill: SKY, anchor: 'start' });
  return art('The hyperbola x squared over 9 minus y squared over 16 equals 1. Vertices at (3, 0) and (negative 3, 0), foci at (5, 0) and (negative 5, 0), and dashed asymptotes with slopes four thirds and negative four thirds through the corners of a 6 by 8 box', b, 'The box is 2a = 6 wide and 2b = 8 tall.');
})();

/** A solar cooker dish: parallel rays reflect to the focus. */
const dishFig = (() => {
  const X = (v: number) => 200 + v * 11;
  const Y = (v: number) => 212 - v * 11;
  let b = title('Solar cooker, side view (inches)');
  b += path(sampled((t) => [X(t), Y((t * t) / 36)], -12, 12), AMB, 3.2);
  b += line(X(-12), Y(4), X(12), Y(4), INK, 1.4, '4 4', 0.6);
  for (const x of [-8, 8]) {
    b += arrow(X(x), 40, X(x), Y((x * x) / 36) - 2, AMB, 1.8) + line(X(x), Y((x * x) / 36), X(0), Y(9), AMB, 1.8, '3 3');
  }
  b += line(X(0), Y(0), X(0), Y(9), SKY, 2.2) + dot(X(0), Y(9), 5.5, SKY) + dot(X(12), Y(4), 4, INK) + dot(X(0), Y(0), 4, AMB);
  b += text(X(0) + 10, Y(9) - 6, 'focus', { size: 12, fill: SKY, anchor: 'start' });
  b += text(X(0) + 8, Y(5.6), 'p', { size: 13, fill: SKY, anchor: 'start' });
  b += text(X(12) + 6, Y(4) - 6, '(12, 4)', { size: 11, anchor: 'start' });
  b += text(8, Y(4) + 4, '24 across', { size: 11, anchor: 'start' }) + text(X(0), Y(0) + 18, 'vertex (0, 0)', { size: 11, fill: AMB });
  return art('The cross-section of a dish shaped like a parabola, 24 inches across and 4 inches deep, with the rim point (12, 4) marked. Two vertical rays hit the dish and reflect to the focus above the vertex', b, 'Put the vertex at the origin. The rim gives a point on the curve.');
})();

/** A decision chart for telling the four conics apart. */
const classifyFig = (() => {
  const q = (y: number, s: string) => rect(30, y, 180, 34, INK, 'none', 2, 8) + text(120, y + 22, s, { size: 11 });
  const out = (y: number, s: string, col: string) => arrow(214, y + 17, 276, y + 17, INK, 1.8) + text(244, y + 11, 'no', { size: 11, op: 0.8 }) + rect(282, y, 100, 34, col, soft(col), 2.2, 8) + text(332, y + 22, s, { size: 12, fill: col });
  const down = (y: number) => arrow(120, y + 36, 120, y + 64, INK, 1.8) + text(132, y + 55, 'yes', { size: 11, op: 0.8, anchor: 'start' });
  let b = q(14, 'x² and y² both there?') + out(14, 'parabola', AMB) + down(14);
  b += q(82, 'same sign on both?') + out(82, 'hyperbola', ROSE) + down(82);
  b += q(150, 'same coefficient?') + out(150, 'ellipse', SKY) + down(150);
  b += rect(70, 218, 100, 32, EMR, soft(EMR), 2.2, 8) + text(120, 239, 'circle', { size: 12, fill: EMR });
  return art('A decision chart with three questions. Are both squared terms present? If not, a parabola. Do they have the same sign? If not, a hyperbola. Do they have the same coefficient? If not, an ellipse, and if so, a circle', b, 'Three questions about the squared terms sort every conic.');
})();

/** The shifted, tall ellipse from the challenge. */
const tallEllipseFig = (() => {
  const { X, Y, body } = plane(150, 110, 26, [-1.6, 5.4], [-5, 3], [], [2, -4]);
  let b = body;
  b += path(ellipseD(X(2), Y(-1), 52, 78), SKY, 2.8, soft(SKY));
  b += line(X(2), Y(2), X(2), Y(-4), INK, 1.4, '4 4', 0.6);
  b += dot(X(2), Y(-1), 4.5, INK) + dot(X(2), Y(2), 4, SKY) + dot(X(2), Y(-4), 4, SKY);
  b += dot(X(2), Y(-1 + Math.sqrt(5)), 4.5, ROSE) + dot(X(2), Y(-1 - Math.sqrt(5)), 4.5, ROSE);
  b += text(X(2) + 8, Y(2) - 6, '(2, 2)', { size: 11, anchor: 'start' }) + text(X(2) + 8, Y(-4) + 16, '(2, −4)', { size: 11, anchor: 'start' });
  b += text(X(2) + 62, Y(-1) + 4, 'center (2, −1)', { size: 11, anchor: 'start' });
  b += text(X(2) + 9, Y(-1 + Math.sqrt(5)) + 4, 'F', { size: 11, fill: ROSE, anchor: 'start' }) + text(X(2) + 9, Y(-1 - Math.sqrt(5)) + 4, 'F', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(290, 44, 'a = 3 (tall)', { size: 12, fill: SKY, anchor: 'start' }) + text(290, 64, 'b = 2', { size: 12, fill: SKY, anchor: 'start' });
  b += text(290, 84, 'c = √5', { size: 12, fill: ROSE, anchor: 'start' });
  return art('A tall ellipse centered at (2, negative 1) on a grid. Its vertices are (2, 2) and (2, negative 4), and its two foci lie on the vertical axis between the center and each vertex', b, 'The larger denominator sits under y, so the long axis is vertical.');
})();

// ══════════════════════════ Unit 14 figures ══════════════════════════

/** A tree of 3 shirts, each with 2 choices of bottoms. */
const outfitTreeFig = (() => {
  let b = title('Outfits: 3 × 2 = 6', 18);
  const shirts: [string, string][] = [['red', ROSE], ['blue', SKY], ['green', EMR]];
  let k = 1;
  shirts.forEach(([name, col], i) => {
    const y = 66 + i * 70;
    b += line(46, 136, 136, y, col, 2.2) + dot(140, y, 5, col) + text(140, i === 2 ? y + 20 : y - 10, name, { size: 12, fill: col });
    ['jeans', 'shorts'].forEach((bot, j) => {
      const yy = y + (j ? 20 : -20);
      b += line(146, y, 268, yy, INK, 1.8) + dot(272, yy, 4, INK) + text(282, yy + 4, bot, { size: 11, anchor: 'start' });
      b += text(366, yy + 4, String(k++), { size: 12, fill: AMB });
    });
  });
  b += dot(42, 136, 5.5, INK) + text(42, 160, 'start', { size: 11, op: 0.75 }) + text(366, 22, 'count', { size: 11, fill: AMB });
  return art('A tree diagram. From the start there are three branches for a red, blue or green shirt. Each shirt has two branches for jeans or shorts, giving six numbered endings', b, 'Every path from left to right is one outfit.');
})();

/** A row of choice slots that multiply. */
function slots(head: string, items: { top: string; n: string; col: string }[], total: string, note: string) {
  const bw = 56, gap = 30;
  const x0 = (W - (items.length * bw + (items.length - 1) * gap)) / 2;
  let b = title(head);
  items.forEach((it, i) => {
    const x = x0 + i * (bw + gap);
    b += rect(x, 96, bw, 56, it.col, soft(it.col), 2.4, 8) + text(x + bw / 2, 133, it.n, { size: 22, fill: it.col });
    b += text(x + bw / 2, 84, it.top, { size: 11, op: 0.8 });
    if (i < items.length - 1) b += text(x + bw + gap / 2, 131, '×', { size: 16 });
  });
  b += text(W / 2, 196, total, { size: 15, fill: EMR }) + text(W / 2, 226, note, { size: 11, op: 0.8 });
  return b;
}

const lunchFig = art(
  'Three boxes in a row holding 4, 3 and 2, labeled mains, sides and drinks, with multiplication signs between them and the product 24 underneath',
  slots('One box for each decision', [{ top: 'mains', n: '4', col: SKY }, { top: 'sides', n: '3', col: AMB }, { top: 'drinks', n: '2', col: VIO }], '4 × 3 × 2 = 24 lunches', 'each main pairs with every side and every drink'),
  'Write the number of choices in each box, then multiply.',
);

const codeFig = art(
  'Four boxes in a row holding 5, 5, 10 and 10, labeled letter, letter, digit and digit, with the product 2500 underneath',
  slots('A code: 2 letters, then 2 digits', [{ top: 'letter', n: '5', col: SKY }, { top: 'letter', n: '5', col: SKY }, { top: 'digit', n: '10', col: AMB }, { top: 'digit', n: '10', col: AMB }], '5 × 5 × 10 × 10 = 2500', 'repeats are allowed, so no box shrinks'),
  'Four decisions, four boxes.',
);

/** A podium: 5 choices for first, 4 left for second, 3 left for third. */
const podiumFig = (() => {
  let b = title('Medals for 5 runners');
  ['A', 'B', 'C', 'D', 'E'].forEach((s, i) => { b += circle(44, 62 + i * 32, 12, INK, 'none', 1.8) + text(44, 66 + i * 32, s, { size: 12 }); });
  b += rect(190, 96, 64, 96, AMB, soft(AMB), 2.4, 2) + rect(126, 126, 64, 66, SKY, soft(SKY), 2.4, 2) + rect(254, 146, 64, 46, EMR, soft(EMR), 2.4, 2);
  b += text(222, 136, '1st', { size: 14, fill: AMB }) + text(158, 164, '2nd', { size: 14, fill: SKY }) + text(286, 176, '3rd', { size: 14, fill: EMR });
  b += text(222, 86, '5 choices', { size: 11, fill: AMB }) + text(152, 116, '4 left', { size: 11, fill: SKY }) + text(290, 136, '3 left', { size: 11, fill: EMR });
  b += text(222, 226, '5 × 4 × 3 = 60 ways', { size: 15, fill: VIO });
  return art('Five runners labeled A to E beside a podium. First place has 5 choices, second place has 4 left and third place has 3 left, giving 5 times 4 times 3 equals 60 ways', b, 'Each place filled leaves one fewer runner for the next.');
})();

/** The 12 ordered pairs from A, B, C, D grouped into 6 unordered pairs. */
const groupsFig = (() => {
  const pairs = ['AB', 'AC', 'AD', 'BC', 'BD', 'CD'];
  let b = title('12 ordered pairs, 6 groups');
  pairs.forEach((p, i) => {
    const x = 50 + i * 60;
    b += rect(x - 22, 46, 44, 66, SKY, soft(SKY), 2, 8);
    b += text(x, 72, p, { size: 14 }) + text(x, 100, p[1] + p[0], { size: 14 });
    b += text(x, 132, `{${p[0]},${p[1]}}`, { size: 11, fill: SKY });
  });
  b += text(200, 180, '12 ÷ 2! = 6', { size: 16, fill: EMR });
  b += text(200, 212, 'each group was counted 2! = 2 times', { size: 11, op: 0.8 });
  return art('Six boxes. Each box holds two ordered pairs of letters that use the same two letters, such as AB and BA, with the single group written underneath. Twelve ordered pairs make six groups', b, 'Dividing by 2! removes the repeats that differ only in order.');
})();

/** Pascal's triangle with chosen entries ringed. */
function pascal(rows: number, dy: number, dx: number, y0: number, rings: { r: number; k: number; col: string }[]) {
  let b = '';
  let row = [1];
  for (let r = 0; r <= rows; r++) {
    row.forEach((v, k) => {
      const x = 200 + (k - r / 2) * dx;
      const ring = rings.find((g) => g.r === r && g.k === k);
      if (ring) b += circle(x, y0 + r * dy - 5, 13, ring.col, soft(ring.col), 2.2);
      b += text(x, y0 + r * dy, String(v), { size: 14, fill: ring ? ring.col : INK });
    });
    row = [1, ...row.slice(1).map((v, i) => v + row[i]), 1];
  }
  return b;
}

const pascalFig = (() => {
  let b = pascal(5, 32, 48, 52, [{ r: 4, k: 1, col: AMB }, { r: 4, k: 2, col: AMB }, { r: 5, k: 2, col: EMR }]);
  b += line(160, 185.4, 168, 196.6, EMR, 1.8) + line(192, 185.4, 184, 196.6, EMR, 1.8);
  for (let r = 0; r <= 5; r++) b += text(8, 52 + r * 32, `row ${r}`, { size: 10, op: 0.7, anchor: 'start' });
  b += text(200, 246, '4 + 6 = 10: each entry is the sum of the two above', { size: 11, fill: EMR });
  return art('Pascal\'s triangle from row 0 to row 5. The entries 4 and 6 in row 4 are ringed, and the 10 below and between them in row 5 is ringed', b, 'Row n lists the combinations of n things: C(n, 0) to C(n, n).');
})();

const pascal7Fig = (() => {
  let b = pascal(7, 27, 44, 34, [{ r: 7, k: 3, col: EMR }]);
  b += line(60, 232, 340, 232, INK, 1.2, '4 4', 0.5);
  b += text(4, 34 + 7 * 27, 'row 7', { size: 10, op: 0.7, anchor: 'start' });
  b += text(200, 252, 'count along row 7 from 0: entry 3 is 35', { size: 11, fill: EMR });
  return art('Pascal\'s triangle from row 0 to row 7. Row 7 reads 1, 7, 21, 35, 35, 21, 7, 1, and the entry 35 in position 3 is ringed', b, 'Positions start at 0, so position 3 is the fourth number.');
})();

/** (x + 2)⁴ built column by column. */
const expandFig = (() => {
  const xs = [0, 1, 2, 3, 4].map((i) => 74 + i * 72);
  const coef = ['1', '4', '6', '4', '1'];
  const xp = ['x⁴', 'x³', 'x²', 'x', '1'];
  const tp = ['1', '2', '4', '8', '16'];
  const out = ['x⁴', '8x³', '24x²', '32x', '16'];
  let b = title('(x + 2)⁴, one column per term');
  xs.forEach((x, i) => {
    b += rect(x - 28, 42, 56, 106, i % 2 ? SKY : AMB, soft(i % 2 ? SKY : AMB), 1.6, 8);
    b += text(x, 66, coef[i], { size: 14, fill: VIO }) + text(x, 100, xp[i], { size: 14 }) + text(x, 134, tp[i], { size: 14, fill: ROSE });
    b += arrow(x, 152, x, 176, INK, 1.6) + text(x, 200, out[i], { size: 15, fill: EMR });
    if (i < 4) b += text(x + 36, 200, '+', { size: 14 });
  });
  b += text(4, 66, 'row 4', { size: 10, fill: VIO, anchor: 'start' }) + text(4, 100, 'x', { size: 11, anchor: 'start' }) + text(4, 134, '2', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(200, 238, 'multiply down each column, then add across', { size: 11, op: 0.8 });
  return art('Five columns for the five terms of (x plus 2) to the fourth power. Each column holds a coefficient from row 4 of Pascal\'s triangle, a power of x that falls from 4 to 0, and a power of 2 that rises from 0 to 4. The products are x to the fourth, 8 x cubed, 24 x squared, 32x and 16', b, 'Powers of x fall as powers of 2 rise. The exponents in every column add to 4.');
})();

/** Nine marbles: choose 2 of the 5 red and 1 of the 4 blue. */
const marblesFig = (() => {
  let b = '';
  for (let i = 0; i < 9; i++) {
    const col = i < 5 ? ROSE : SKY;
    b += circle(40 + i * 40, 40, 14, col, soft(col), 2.4);
    if (i === 1 || i === 3 || i === 6) b += circle(40 + i * 40, 40, 19, INK, 'none', 2.2, '4 3');
  }
  b += brace(26, 214, 70, 'C(5, 2) = 10', ROSE) + brace(226, 374, 70, 'C(4, 1) = 4', SKY);
  b += text(200, 130, '10 × 4 = 40 picks with 2 red, 1 blue', { size: 13 });
  b += line(90, 146, 310, 146, INK, 1.2, undefined, 0.5);
  b += text(200, 168, 'C(9, 3) = 84 picks of any 3', { size: 13 });
  b += text(200, 216, 'P = 40/84 = 10/21', { size: 16, fill: EMR });
  return art('Nine marbles in a row, five red and four blue. Two red marbles and one blue marble are ringed. Below: 10 ways times 4 ways is 40 good picks out of 84 picks in all, a probability of 10 over 21', b, 'Count the good picks, count all the picks, then divide.');
})();

/** Choosing 8 of 10 is the same as choosing the 2 to leave out. */
const leaveOutFig = (() => {
  let b = title('Pick 8 to play, or pick 2 to sit out');
  for (let i = 0; i < 10; i++) {
    const inn = i < 8;
    b += circle(38 + i * 36, 90, 12, inn ? EMR : ROSE, inn ? EMR : 'none', 2.4);
  }
  b += brace(24, 304, 118, '8 in', EMR) + brace(312, 376, 118, '2 out', ROSE);
  b += text(200, 186, 'C(10, 8) = C(10, 2) = 45', { size: 16, fill: VIO });
  b += text(200, 216, '(10 × 9) ÷ 2 = 45', { size: 12, op: 0.8 });
  return art('Ten players in a row. Eight are filled in as chosen and two are left hollow. Choosing the eight is the same as choosing the two left out, and both counts equal 45', b, 'Every choice of 8 leaves exactly one pair behind.');
})();

/** All 210 teams, split into the 15 with no junior and the 195 with at least one. */
const complementFig = (() => {
  const w = (320 * 15) / 210;
  let b = title('All 210 possible teams');
  b += rect(40, 96, w, 46, ROSE, ROSE, 2, 2) + rect(40 + w, 96, 320 - w, 46, EMR, soft(EMR), 2, 2);
  b += text(212, 124, '195 with at least one junior', { size: 12, fill: EMR });
  b += text(40, 84, '15 all seniors', { size: 11, fill: ROSE, anchor: 'start' });
  b += brace(40, 360, 158, 'C(10, 4) = 210', INK);
  b += text(200, 222, 'P = 195/210 = 13/14', { size: 16, fill: VIO });
  return art('A bar of 210 teams. A thin slice of 15 is the teams with only seniors. The remaining 195 teams have at least one junior, giving a probability of 13 over 14', b, 'Count the one case you do not want and subtract it.');
})();

// ══════════════════════════ Unit 13 deck ══════════════════════════

const A2_13: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Four curves from one idea',
    body: 'A circle, an ellipse, a parabola and a hyperbola are called CONIC SECTIONS. Each one is the set of all points that obey a rule about distance. Today you will write the equation of each, read its key points from the equation, and tell the four apart.',
    art: fourFig,
  },
  {
    kind: 'concept',
    head: 'The circle: one center, one radius',
    body: 'A CIRCLE is every point at the same distance r from a center (h, k). Its equation is (x − h)² + (y − k)² = r². The numbers subtracted from x and y give the center. The right side is the radius squared, not the radius.',
    why: 'Pick any point (x, y) on the circle and draw the right triangle from the center. Its legs are x − h across and y − k up, and its hypotenuse is the radius. The Pythagorean theorem says the squares of the legs add to the square of the hypotenuse, which is exactly the equation.',
    formula: {
      tex: '(x - h)^{2} + (y - k)^{2} = r^{2}',
      note: 'Standard form of a circle: the squared distance from (x, y) to the center equals the radius squared.',
      parts: [
        { sym: '(h,\\,k)', means: 'the center of the circle', tone: 'accent' },
        { sym: 'r', means: 'the radius, the distance from the center to any point on the circle', tone: 'bad' },
        { sym: '(x,\\,y)', means: 'any point on the circle', tone: 'plain' },
      ],
    },
    art: circleDefFig,
    alt: { title: 'A shifted copy', text: 'Start with the circle of radius r around the origin, where x squared plus y squared equals r squared. Slide the whole circle h units right and k units up. As in Unit 1, a slide to the right replaces x with x minus h, and a slide up replaces y with y minus k. The shape and the radius do not change. Only the center moves.' },
  },
  {
    kind: 'concept',
    head: 'The parabola: a focus and a line',
    body: 'A PARABOLA is every point that is the same distance from a point, the FOCUS, as from a line, the DIRECTRIX. Put the vertex at the origin, the focus at (0, p) and the directrix at y = −p. Then the equation is x² = 4py. The vertex is halfway between the focus and the directrix.',
    why: 'A point (x, y) is y + p above the directrix. Its distance to the focus (0, p) is the square root of x² + (y − p)². Set the two equal and square both sides: x² + (y − p)² = (y + p)². Expanding gives x² − 2py = 2py, so x² = 4py. The y² and p² terms cancel.',
    formula: {
      tex: 'x^{2} = 4py',
      note: 'A parabola with vertex (0, 0) that opens up when p is positive and down when p is negative. Trade the letters for a sideways one: y² = 4px, with focus (p, 0). To move the vertex to (h, k), use x − h and y − k.',
      parts: [
        { sym: 'p', means: 'the distance from the vertex to the focus, counted as negative when the focus is below', tone: 'accent' },
        { sym: '(0,\\,p)', means: 'the focus, a point inside the curve', tone: 'ok' },
        { sym: 'y = -p', means: 'the directrix, a line outside the curve', tone: 'bad' },
      ],
    },
    art: parabolaDefFig,
    alt: { title: 'Link to y = ax²', text: 'You already know parabolas written as y equals a times x squared. Solve x squared equals 4py for y and you get y equals x squared divided by 4p. So a equals 1 divided by 4p. A small p means a large a and a narrow curve that hugs its focus. A large p means a wide, shallow curve with the focus far from the vertex.' },
  },
  {
    kind: 'concept',
    head: 'The ellipse: two foci, one total',
    body: 'An ELLIPSE is every point whose distances to two foci add to the same total, 2a. Centered at the origin with its long axis on the x-axis, its equation is x²/a² + y²/b² = 1. The VERTICES are (±a, 0), the co-vertices are (0, ±b), and the foci are (±c, 0) where c² = a² − b².',
    why: 'Stand at the top of the ellipse, the point (0, b). By symmetry it is equally far from both foci, and the two distances total 2a, so each is a. That distance is the hypotenuse of a right triangle with legs b and c. So b² + c² = a², which rearranges to c² = a² − b².',
    formula: {
      tex: '\\frac{x^{2}}{a^{2}} + \\frac{y^{2}}{b^{2}} = 1, \\qquad c^{2} = a^{2} - b^{2}',
      note: 'Here a is the larger number. If the larger denominator is under y², the long axis is vertical.',
      parts: [
        { sym: 'a', means: 'half the long (major) axis: center to a vertex', tone: 'accent' },
        { sym: 'b', means: 'half the short (minor) axis: center to a co-vertex', tone: 'ok' },
        { sym: 'c', means: 'the distance from the center to each focus', tone: 'bad' },
      ],
    },
    art: ellipseDefFig,
    alt: { title: 'A stretched circle', text: 'Take the circle of radius 1 around the origin. Stretch it sideways by a factor of a and up and down by a factor of b. Every x on the circle becomes a times as large and every y becomes b times as large. Undo the stretch by dividing x by a and y by b, and the point lands back on the unit circle. That is what the equation says.' },
  },
  {
    kind: 'concept',
    head: 'The hyperbola: two branches',
    body: 'A HYPERBOLA is every point whose distances to two foci DIFFER by the same amount, 2a. Opening left and right, its equation is x²/a² − y²/b² = 1. The vertices are (±a, 0), the ASYMPTOTES are y = ±(b/a)x, and the foci are (±c, 0) where c² = a² + b².',
    why: 'Solve the equation for y: y² = (b²/a²)(x² − a²). When x is very large, subtracting a² hardly changes x², so y² is close to (b²/a²)x² and y is close to ±(b/a)x. The curve gets nearer and nearer to those two lines without touching them. No point has x between −a and a, because y² would be negative.',
    formula: {
      tex: '\\frac{x^{2}}{a^{2}} - \\frac{y^{2}}{b^{2}} = 1, \\qquad c^{2} = a^{2} + b^{2}',
      note: 'The positive term tells you which way it opens. Here x² is positive, so the branches open left and right.',
      parts: [
        { sym: 'a', means: 'the distance from the center to each vertex', tone: 'accent' },
        { sym: 'b', means: 'half the height of the box that sets the asymptotes', tone: 'plain' },
        { sym: 'c', means: 'the distance from the center to each focus, the longest of the three', tone: 'ok' },
      ],
    },
    art: hyperbolaDefFig,
    alt: { title: 'Draw the box first', text: 'To sketch a hyperbola by hand, mark a units left and right of the center and b units up and down. Draw the rectangle through those four marks. Its two diagonals are the asymptotes. The vertices are the midpoints of the left and right sides. Each branch starts at a vertex and bends toward the diagonals. The distance from the center to a corner of the box is c.' },
  },
  {
    kind: 'example',
    head: 'Read the center and radius',
    body: 'Find the center and radius of the circle (x − 3)² + (y + 2)² = 16. Match the equation to the standard form one piece at a time. Watch the sign inside each bracket.',
    steps: {
      steps: [
        { tex: '(x - 3)^{2} \\;\\Rightarrow\\; h = 3', text: 'The standard form has x − h, and here it is x − 3, so h is 3.' },
        { tex: '(y + 2)^{2} = (y - (-2))^{2} \\;\\Rightarrow\\; k = -2', text: 'The form needs a subtraction, so rewrite y + 2 as y minus negative 2.' },
        { tex: 'r^{2} = 16 \\;\\Rightarrow\\; r = 4', text: 'The right side is the radius squared, so take the positive square root of 16.' },
      ],
      answer: '\\text{center } (3,\\,-2), \\quad r = 4',
    },
    art: circleReadFig,
    alt: { title: 'Ask what makes each bracket zero', text: 'The center is the point where both brackets equal zero. The bracket x minus 3 is zero when x is 3. The bracket y plus 2 is zero when y is negative 2. So the center is at 3, negative 2. Then test a point 4 to the right, at 7, negative 2. It gives 16 plus 0, which matches the right side, so the radius is 4.' },
  },
  {
    kind: 'example',
    head: 'Complete the square to find a circle',
    body: 'The equation x² + y² − 6x + 4y − 12 = 0 is a circle in disguise. Group the x terms and the y terms, then complete the square on each group, the same move as in Unit 2. Add the same numbers to both sides.',
    steps: {
      steps: [
        { tex: '(x^{2} - 6x) + (y^{2} + 4y) = 12', text: 'Group the x terms together and the y terms together, and move the constant to the right.' },
        { tex: '(x^{2} - 6x + 9) + (y^{2} + 4y + 4) = 12 + 9 + 4', text: 'Half of −6 squared is 9 and half of 4 squared is 4, so add both to each side.' },
        { tex: '(x - 3)^{2} + (y + 2)^{2} = 25', text: 'Each group is now a perfect square, so write it as a squared bracket.' },
        { tex: 'h = 3, \\quad k = -2, \\quad r = \\sqrt{25} = 5', text: 'Read the center from the brackets and take the square root of the right side.' },
      ],
      answer: '\\text{center } (3,\\,-2), \\quad r = 5',
    },
    art: twoSquaresFig,
    alt: { title: 'Check with easy points', text: 'Test the answer in the original equation. The center is at 3, negative 2 and the radius is 5, so the point 8, negative 2 should be on the circle. Substituting gives 64 plus 4 minus 48 minus 8 minus 12, which is 0. The point 3, 3 gives 9 plus 9 minus 18 plus 12 minus 12, which is also 0. Both points fit.' },
  },
  {
    kind: 'example',
    head: 'Another way: read it from the coefficients',
    body: 'Solve the same problem, x² + y² − 6x + 4y − 12 = 0, with a shortcut. For x² + y² + Dx + Ey + F = 0 the center is (−D/2, −E/2). Then r² is h² + k² − F. This is completing the square done once for every circle.',
    steps: {
      steps: [
        { tex: 'D = -6, \\quad E = 4, \\quad F = -12', text: 'Name the three coefficients, keeping the sign that sits in front of each one.' },
        { tex: 'h = -\\tfrac{D}{2} = 3, \\qquad k = -\\tfrac{E}{2} = -2', text: 'Halve D and E and change the signs, because the brackets subtract the center.' },
        { tex: 'r^{2} = h^{2} + k^{2} - F = 9 + 4 + 12 = 25', text: 'The squares 9 and 4 were added to both sides, and F moved across with its sign changed.' },
        { tex: 'r = 5', text: 'Take the positive square root of 25, since a radius is a length.' },
      ],
      answer: '\\text{center } (3,\\,-2), \\quad r = 5',
    },
    art: coefFig,
    alt: { title: 'Find the widest points', text: 'Set y equal to the center height, negative 2, in the original equation. It becomes x squared minus 6x minus 16 equals 0, which factors as x minus 8 times x plus 2. So the circle crosses that level at x equals 8 and x equals negative 2. Those points are 10 apart, which is the diameter, so the radius is 5 and the center is midway, at x equals 3.' },
  },
  {
    kind: 'example',
    head: 'A parabola from its focus and directrix',
    body: 'A parabola has its vertex at the origin, its focus at (0, 3) and its directrix at y = −3. Write its equation. Then check the point (6, 3).',
    steps: {
      steps: [
        { tex: 'p = 3', text: 'The focus is 3 units above the vertex, and p is that distance.' },
        { tex: 'x^{2} = 4py = 4(3)y', text: 'The focus is on the y-axis above the vertex, so use the form that opens upward.' },
        { tex: 'x^{2} = 12y', text: 'Multiply 4 by 3 to finish the equation of this parabola.' },
        { tex: '6^{2} = 36 = 12(3)', text: 'Check: the point (6, 3) satisfies the equation, and it is 6 from the focus and 6 from the directrix.' },
      ],
      answer: 'x^{2} = 12y',
    },
    art: parabolaExFig,
    alt: { title: 'Build it from the distance rule', text: 'Skip the formula and use the definition. A point x, y is y plus 3 above the line. Its squared distance to the focus is x squared plus the square of y minus 3. Set that equal to the square of y plus 3. Expanding both squares, the y squared terms and the 9s cancel, leaving x squared minus 6y equals 6y. So x squared equals 12y.' },
  },
  {
    kind: 'example',
    head: 'Vertices and foci of an ellipse',
    body: 'Find the vertices, co-vertices and foci of x²/25 + y²/9 = 1. The larger denominator is under x², so the long axis lies on the x-axis.',
    steps: {
      steps: [
        { tex: 'a^{2} = 25,\\; a = 5 \\qquad b^{2} = 9,\\; b = 3', text: 'The larger denominator is a squared, and the smaller one is b squared.' },
        { tex: '(\\pm 5,\\,0) \\quad \\text{and} \\quad (0,\\,\\pm 3)', text: 'Vertices are a units along the long axis, and co-vertices are b units along the short axis.' },
        { tex: 'c^{2} = a^{2} - b^{2} = 25 - 9 = 16', text: 'For an ellipse, subtract, because a is the hypotenuse of the triangle with legs b and c.' },
        { tex: 'c = 4 \\;\\Rightarrow\\; \\text{foci } (\\pm 4,\\,0)', text: 'Take the square root and place the foci on the long axis, inside the vertices.' },
      ],
      answer: '\\text{vertices } (\\pm 5, 0), \\;\\; \\text{foci } (\\pm 4, 0)',
    },
    art: ellipseExFig,
    alt: { title: 'Test the sum of distances', text: 'Check the foci with the definition. From the vertex at 5, 0 the distances to the foci at 4, 0 and negative 4, 0 are 1 and 9, which total 10. From the top point at 0, 3 each distance is the hypotenuse of a 3, 4, 5 triangle, so the total is 5 plus 5, which is 10 again. Both totals equal 2a, so the foci are right.' },
  },
  {
    kind: 'example',
    head: 'Vertices, asymptotes and foci of a hyperbola',
    body: 'Find the vertices, asymptotes and foci of x²/9 − y²/16 = 1. The x² term is positive, so the branches open left and right.',
    steps: {
      steps: [
        { tex: 'a^{2} = 9,\\; a = 3 \\qquad b^{2} = 16,\\; b = 4', text: 'In a hyperbola a squared is under the positive term, even when it is the smaller number.' },
        { tex: '\\text{vertices } (\\pm 3,\\,0)', text: 'The vertices are a units from the center along the axis the curve opens on.' },
        { tex: 'y = \\pm\\tfrac{b}{a}x = \\pm\\tfrac{4}{3}x', text: 'The asymptotes pass through the corners of the box, which has rise b and run a.' },
        { tex: 'c^{2} = a^{2} + b^{2} = 9 + 16 = 25 \\;\\Rightarrow\\; c = 5', text: 'For a hyperbola, add, because the foci lie beyond the vertices and c is the largest.' },
      ],
      answer: '(\\pm 3, 0), \\quad y = \\pm\\tfrac{4}{3}x, \\quad \\text{foci } (\\pm 5, 0)',
    },
    art: hyperbolaExFig,
    alt: { title: 'Get the asymptotes by replacing 1 with 0', text: 'Change the right side of the equation from 1 to 0. Then x squared over 9 equals y squared over 16. Take square roots of both sides to get y over 4 equals plus or minus x over 3, so y equals plus or minus four thirds of x. Far from the center the 1 is tiny next to the squared terms, which is why the curve follows these lines.' },
  },
  {
    kind: 'example',
    head: 'Word problem: where does the pot go?',
    body: 'A solar cooker is a dish whose cross-section is a parabola. It is 24 inches across and 4 inches deep. Sunlight reflects to the focus, so the pot goes there. How far above the bottom of the dish is the focus? Draw it first with the vertex at the origin.',
    steps: {
      steps: [
        { tex: 'x^{2} = 4py', text: 'Place the lowest point of the dish at the origin, so the parabola opens upward.' },
        { tex: '(12,\\,4)', text: 'The rim is half of 24 inches from the center and 4 inches up, which gives a point on the curve.' },
        { tex: '12^{2} = 4p(4) \\;\\Rightarrow\\; 144 = 16p', text: 'Substitute the rim point into the equation, leaving p as the only unknown.' },
        { tex: 'p = 9', text: 'Divide 144 by 16 to find the distance from the vertex up to the focus.' },
      ],
      answer: '9 \\text{ inches above the bottom}',
    },
    art: dishFig,
    alt: { title: 'Use y = ax² instead', text: 'Write the dish as y equals a times x squared. The rim point has x equal to 12 and y equal to 4, so 4 equals 144a and a is one thirty-sixth. The link between the two forms is that a equals 1 divided by 4p. So 4p equals 36 and p equals 9. The focus is 9 inches above the bottom, which is above the rim.' },
  },
  {
    kind: 'protip',
    head: 'Tell them apart by the squared terms',
    body: 'Look only at the x² and y² terms. One squared term means a parabola. Two with opposite signs mean a hyperbola. Two with the same sign mean an ellipse, and a circle if the coefficients are also equal.',
    table: {
      head: ['Equation', 'Squared terms', 'Conic'],
      rows: [
        ['x² + y² = 49', 'same sign, same coefficient', 'circle'],
        ['4x² + 9y² = 36', 'same sign, different coefficients', 'ellipse'],
        ['9x² − 4y² = 36', 'opposite signs', 'hyperbola'],
        ['x² = 8y', 'only one squared term', 'parabola'],
      ],
      note: 'Linear terms such as −6x only move the curve. They do not change its type.',
    },
    art: classifyFig,
  },
  {
    kind: 'trap',
    head: 'Minus for the ellipse, plus for the hyperbola',
    body: 'The focus rules look alike and are easy to swap. In an ellipse the foci are INSIDE the vertices, so c is smaller than a and c² = a² − b². In a hyperbola the foci are OUTSIDE the vertices, so c is larger than a and c² = a² + b².',
    compare: {
      cols: [
        { title: 'Ellipse', tex: 'c^{2} = a^{2} - b^{2}', lines: ['Plus sign in the equation', 'Foci inside the vertices', 'a is the largest of a, b, c'], tone: 'accent' },
        { title: 'Hyperbola', tex: 'c^{2} = a^{2} + b^{2}', lines: ['Minus sign in the equation', 'Foci outside the vertices', 'c is the largest of a, b, c'], tone: 'bad' },
      ],
      note: 'The sign in the focus rule is the opposite of the sign in the equation.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: name it, then find everything',
    body: 'Identify the conic 9x² + 4y² − 36x + 8y + 4 = 0. Then find its center, vertices and foci. Both squared terms are positive with different coefficients, so expect an ellipse. Factor out each coefficient before completing the square.',
    steps: {
      steps: [
        { tex: '9(x^{2} - 4x) + 4(y^{2} + 2y) = -4', text: 'Group by variable, factor out the coefficient of each square, and move the constant across.' },
        { tex: '9(x^{2} - 4x + 4) + 4(y^{2} + 2y + 1) = -4 + 36 + 4', text: 'Adding 4 inside the first bracket really adds 9 times 4, and adding 1 inside the second adds 4.' },
        { tex: '9(x - 2)^{2} + 4(y + 1)^{2} = 36', text: 'Write each bracket as a perfect square and add up the numbers on the right side.' },
        { tex: '\\frac{(x - 2)^{2}}{4} + \\frac{(y + 1)^{2}}{9} = 1', text: 'Divide every term by 36 so that the right side becomes 1, the standard form.' },
        { tex: 'a = 3,\\; b = 2,\\; c = \\sqrt{9 - 4} = \\sqrt{5}', text: 'The larger denominator is under the y term, so the long axis is vertical and a is 3.' },
        { tex: '(2,\\,-1 \\pm 3) \\quad \\text{and} \\quad (2,\\,-1 \\pm \\sqrt{5})', text: 'Move a units and then c units up and down from the center (2, −1).' },
      ],
      answer: '\\text{ellipse: center } (2,-1),\\; \\text{vertices } (2,2),\\,(2,-4),\\; \\text{foci } (2,\\,-1 \\pm \\sqrt{5})',
    },
    art: tallEllipseFig,
  },
  {
    kind: 'summary',
    head: 'What to remember',
    body: 'Circle: (x − h)² + (y − k)² = r², and completing the square finds the center and radius. Parabola: x² = 4py, with focus (0, p) and directrix y = −p. Ellipse: x²/a² + y²/b² = 1 with c² = a² − b². Hyperbola: x²/a² − y²/b² = 1 with asymptotes y = ±(b/a)x and c² = a² + b².',
    compare: {
      cols: [
        { title: 'Closed curves', lines: ['Circle: one center, radius r', 'Ellipse: sum of distances is 2a', 'c² = a² − b²'], tone: 'accent' },
        { title: 'Open curves', lines: ['Parabola: focus and directrix', 'Hyperbola: difference of distances is 2a', 'c² = a² + b²'], tone: 'warn' },
      ],
      note: 'To classify, look at the squared terms first.',
    },
  },
];

// ══════════════════════════ Unit 14 deck ══════════════════════════

const A2_14: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'How many ways?',
    body: 'Three shirts and two kinds of bottoms make six outfits. Listing works for small cases, but not for a class of 30 or a 4-character code. Today you will count without listing, expand (a + b)ⁿ with the same counts, and use them to find probabilities.',
    art: outfitTreeFig,
  },
  {
    kind: 'concept',
    head: 'The counting principle: multiply the choices',
    body: 'If one decision can be made in m ways and a second in n ways, the two together can be made in m × n ways. This is the COUNTING PRINCIPLE. It extends to any number of decisions. A lunch with 4 mains, 3 sides and 2 drinks can be built in 4 × 3 × 2 = 24 ways.',
    why: 'Each of the m first choices starts its own group of n second choices, as the branches of a tree show. That makes m equal groups of n, and counting equal groups is what multiplication does. A third decision splits every one of those endings again, so the product grows by one more factor.',
    art: lunchFig,
    alt: { title: 'See it as a grid', text: 'For two decisions, draw a table. Give each first choice its own row and each second choice its own column. Every cell of the table is one combined result, and no result is missed or repeated. A table with m rows and n columns has m times n cells. A third decision stacks copies of the table, one for each of its options.' },
  },
  {
    kind: 'concept',
    head: 'Factorials and permutations: order matters',
    body: 'The product n × (n − 1) × … × 2 × 1 is written n! and read "n FACTORIAL". It counts the ways to put n different things in order, and 0! is defined as 1. A PERMUTATION is an ordered arrangement of r things chosen from n. The count is nPr = n! ÷ (n − r)!.',
    why: 'There are n choices for the first place. One item is now used, so n − 1 remain for the second place, then n − 2, and so on for r places. That product is the start of n! with the tail (n − r)! cut off. Dividing n! by (n − r)! cancels exactly that tail.',
    formula: {
      tex: '{}_{n}P_{r} = \\frac{n!}{(n - r)!}',
      note: 'The number of ways to fill r ordered places from n different things, with no repeats.',
      parts: [
        { sym: 'n', means: 'how many different things there are to choose from', tone: 'accent' },
        { sym: 'r', means: 'how many ordered places are being filled', tone: 'ok' },
        { sym: 'n!', means: 'n factorial: n times every whole number below it down to 1', tone: 'plain' },
      ],
    },
    art: podiumFig,
    alt: { title: 'Just fill the places', text: 'You never have to compute large factorials for a permutation. Draw r empty places. Write n in the first, then one less in each place after it, and multiply. For 5 runners and 3 medals that is 5 times 4 times 3, which is 60. The formula with factorials is a short way of writing this same falling product.' },
  },
  {
    kind: 'concept',
    head: 'Combinations: order does not matter',
    body: 'A COMBINATION is a group of r things chosen from n where the order is ignored. The count is nCr = n! ÷ (r! (n − r)!). It is also written C(n, r) and read "n choose r". From 4 letters there are 12 ordered pairs but only 12 ÷ 2 = 6 pairs when order is ignored.',
    why: 'Count ordered arrangements first: there are nPr of them. Every group of r things can be arranged in r! different orders, so each group appears r! times in that count. Dividing by r! leaves each group counted once. That is why the combination formula is the permutation formula with an extra r! on the bottom.',
    formula: {
      tex: '{}_{n}C_{r} = \\binom{n}{r} = \\frac{n!}{r!\\,(n - r)!}',
      note: 'The number of ways to choose a group of r from n when order does not matter.',
      parts: [
        { sym: 'n', means: 'how many different things there are to choose from', tone: 'accent' },
        { sym: 'r', means: 'how many are chosen for the group', tone: 'ok' },
        { sym: 'r!', means: 'the number of orders of one group, divided out because order is ignored', tone: 'bad' },
      ],
    },
    art: groupsFig,
    alt: { title: 'Choosing is the same as labeling', text: 'Line up all n things and give each a label, IN or OUT, with exactly r labels reading IN. Each way of placing the labels is one group. Shuffling all n things gives n factorial orders, but shuffling the IN things among themselves or the OUT things among themselves changes nothing. Divide by both of those counts and you get the combination formula.' },
  },
  {
    kind: 'concept',
    head: 'Pascal\'s triangle and the binomial theorem',
    body: 'PASCAL\'S TRIANGLE starts with 1 and has 1 at each end of every row. Each inside entry is the sum of the two above it. Entry r of row n is C(n, r), counting from 0. The BINOMIAL THEOREM says these entries are the coefficients when you expand (a + b)ⁿ.',
    why: 'Write (a + b)ⁿ as n brackets multiplied together. Each term of the product takes a or b from every bracket. A term with r copies of b arises once for each way of choosing which r brackets give the b, and that is C(n, r) ways. So like terms collect with coefficient C(n, r).',
    formula: {
      tex: '(a + b)^{n} = \\sum_{r=0}^{n} \\binom{n}{r} a^{\\,n-r} b^{\\,r}',
      note: 'For n = 3: (a + b)³ = a³ + 3a²b + 3ab² + b³, with coefficients 1, 3, 3, 1 from row 3.',
      parts: [
        { sym: '\\binom{n}{r}', means: 'entry r of row n of Pascal\'s triangle', tone: 'accent' },
        { sym: 'a^{\\,n-r}', means: 'the power of a, which falls from n down to 0', tone: 'ok' },
        { sym: 'b^{\\,r}', means: 'the power of b, which rises from 0 up to n', tone: 'warn' },
      ],
    },
    art: pascalFig,
    alt: { title: 'Why each entry is a sum', text: 'Suppose you choose r people from n, and one of them is named Ana. Either Ana is in the group or she is not. If she is in, you choose the other r minus 1 from the remaining n minus 1 people. If she is out, you choose all r from those n minus 1. The two cases added together give every group, which is the adding rule of the triangle.' },
  },
  {
    kind: 'example',
    head: 'Count the codes',
    body: 'A locker code is 2 letters followed by 2 digits. The letters come from A, B, C, D, E and the digits from 0 to 9. Repeats are allowed. How many codes are possible?',
    steps: {
      steps: [
        { tex: '5 \\times 5', text: 'Each letter place has 5 choices, and a repeat is allowed, so the second place still has 5.' },
        { tex: '10 \\times 10', text: 'Each digit place has 10 choices, because the digits run from 0 through 9.' },
        { tex: '5 \\times 5 \\times 10 \\times 10 = 2500', text: 'The four decisions are made one after another, so multiply the four counts together.' },
      ],
      answer: '2500 \\text{ codes}',
    },
    art: codeFig,
    alt: { title: 'Split into two halves', text: 'Count the letter part and the digit part separately. Two letters from five with repeats give 5 times 5, which is 25 letter pairs. Two digits give every number from 00 to 99, which is 100 digit pairs. Any letter pair can sit in front of any digit pair, so there are 25 times 100 codes, which is 2500.' },
  },
  {
    kind: 'example',
    head: 'Arrange books on a shelf',
    body: 'You own 6 different books and a shelf has room for 4 of them in a row. How many different rows can you make? The order on the shelf matters, so this is a permutation.',
    steps: {
      steps: [
        { tex: 'n = 6, \\quad r = 4', text: 'There are 6 books to choose from and 4 ordered places on the shelf to fill.' },
        { tex: '{}_{6}P_{4} = \\frac{6!}{(6 - 4)!} = \\frac{6!}{2!}', text: 'Order matters and no book repeats, so use the permutation formula with these values.' },
        { tex: '\\frac{6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2!}{2!} = 6 \\cdot 5 \\cdot 4 \\cdot 3', text: 'The 2! on the bottom cancels the tail of 6!, leaving four falling factors.' },
        { tex: '6 \\cdot 5 \\cdot 4 \\cdot 3 = 360', text: 'Multiply the four factors: 30 times 4 is 120, and 120 times 3 is 360.' },
      ],
      answer: '360 \\text{ rows}',
    },
    alt: { title: 'Choose first, then arrange', text: 'Break the job into two decisions. First choose which 4 of the 6 books go on the shelf, ignoring order. That can be done in 15 ways. Then arrange those 4 books in a row, which can be done in 4 factorial ways, or 24. By the counting principle the total is 15 times 24, which is 360 rows.' },
  },
  {
    kind: 'example',
    head: 'Choose pizza toppings',
    body: 'A pizza shop offers 7 toppings. You pick 3 different ones. How many different pizzas are possible? A pizza with ham, corn and olives is the same pizza in any order, so this is a combination.',
    steps: {
      steps: [
        { tex: '{}_{7}C_{3} = \\frac{7!}{3!\\,4!}', text: 'Order does not matter, so use the combination formula with n equal to 7 and r equal to 3.' },
        { tex: '\\frac{7 \\cdot 6 \\cdot 5 \\cdot 4!}{3! \\cdot 4!} = \\frac{7 \\cdot 6 \\cdot 5}{3 \\cdot 2 \\cdot 1}', text: 'Cancel the 4! from the top and bottom, which leaves three factors over 3 factorial.' },
        { tex: '\\frac{210}{6} = 35', text: 'The top is 210 ordered picks, and dividing by 6 removes the repeated orders of each trio.' },
      ],
      answer: '35 \\text{ pizzas}',
    },
    alt: { title: 'Count the ones left off', text: 'Picking 3 toppings to put on is the same as picking 4 toppings to leave off. So 7 choose 3 equals 7 choose 4. You can also check the size of the answer. There are 7 times 6 times 5 ordered picks, which is 210, and each pizza is counted once for each of the 6 orders of its three toppings. 210 divided by 6 is 35.' },
  },
  {
    kind: 'example',
    head: 'Another way: read it from Pascal\'s triangle',
    body: 'Find 7C3 again, the number of 3-topping pizzas from 7 toppings, without any factorials. Build Pascal\'s triangle down to row 7 by adding. Then count along the row, starting from 0.',
    steps: {
      steps: [
        { tex: '1 \\quad 6 \\quad 15 \\quad 20 \\quad 15 \\quad 6 \\quad 1', text: 'Row 6 comes from adding neighbors in row 5, which is 1, 5, 10, 10, 5, 1.' },
        { tex: '1 \\quad 7 \\quad 21 \\quad 35 \\quad 35 \\quad 21 \\quad 7 \\quad 1', text: 'Add neighbors in row 6 to get row 7: 1 + 6, 6 + 15, 15 + 20, and so on.' },
        { tex: '\\binom{7}{0} = 1,\\; \\binom{7}{1} = 7,\\; \\binom{7}{2} = 21,\\; \\binom{7}{3} = 35', text: 'Count positions from 0 at the left end until you reach position 3 of row 7.' },
      ],
      answer: '{}_{7}C_{3} = 35',
    },
    art: pascal7Fig,
    alt: { title: 'One addition is enough', text: 'If you already know row 6, you only need two of its entries. The entry in position 3 of row 7 is the sum of positions 2 and 3 of row 6. Those are 15 and 20, and 15 plus 20 is 35. In words: either the first topping is on the pizza and you pick 2 more from 6, or it is off and you pick 3 from 6.' },
  },
  {
    kind: 'example',
    head: 'Expand (x + 2)⁴',
    body: 'Use the binomial theorem with a = x, b = 2 and n = 4. Row 4 of Pascal\'s triangle gives the coefficients 1, 4, 6, 4, 1. The powers of x fall while the powers of 2 rise.',
    steps: {
      steps: [
        { tex: '1,\\; 4,\\; 6,\\; 4,\\; 1', text: 'Row 4 of the triangle gives the five coefficients, one for each term of the expansion.' },
        { tex: '1x^{4}(2)^{0} + 4x^{3}(2)^{1} + 6x^{2}(2)^{2} + 4x^{1}(2)^{3} + 1x^{0}(2)^{4}', text: 'Attach falling powers of x and rising powers of 2, so the exponents in each term total 4.' },
        { tex: 'x^{4} + 4x^{3}(2) + 6x^{2}(4) + 4x(8) + 16', text: 'Work out each power of 2 before multiplying it by its coefficient from the triangle.' },
        { tex: 'x^{4} + 8x^{3} + 24x^{2} + 32x + 16', text: 'Multiply the numbers in each term to finish, and keep the terms in falling powers of x.' },
      ],
      answer: 'x^{4} + 8x^{3} + 24x^{2} + 32x + 16',
    },
    table: {
      head: ['r', 'C(4, r)', 'x part', '2 part', 'term'],
      rows: [
        ['0', '1', 'x⁴', '1', 'x⁴'],
        ['1', '4', 'x³', '2', '8x³'],
        ['2', '6', 'x²', '4', '24x²'],
        ['3', '4', 'x', '8', '32x'],
        ['4', '1', '1', '16', '16'],
      ],
      note: 'Check with x = 1: (1 + 2)⁴ = 81 and 1 + 8 + 24 + 32 + 16 = 81.',
    },
    art: expandFig,
    alt: { title: 'Square it twice', text: 'A fourth power is a square of a square. First, x plus 2 squared is x squared plus 4x plus 4. Now square that trinomial by multiplying it by itself term by term and collecting like terms. The result is x to the fourth plus 8 x cubed plus 24 x squared plus 32x plus 16. It matches, but takes more multiplying than the theorem does.' },
  },
  {
    kind: 'example',
    head: 'Find one term without expanding',
    body: 'What is the coefficient of x³ in (2x − 1)⁵? Here a = 2x, b = −1 and n = 5. You only need the one term where the power of 2x is 3.',
    steps: {
      steps: [
        { tex: 'n - r = 3 \\;\\Rightarrow\\; r = 2', text: 'The power of a is n minus r, and it must be 3, so r is 2.' },
        { tex: '\\binom{5}{2}(2x)^{3}(-1)^{2}', text: 'Write the general term of the binomial theorem with n equal to 5 and r equal to 2.' },
        { tex: '\\binom{5}{2} = 10, \\quad (2x)^{3} = 8x^{3}, \\quad (-1)^{2} = 1', text: 'Work out the three pieces separately, cubing the 2 as well as the x.' },
        { tex: '10 \\cdot 8x^{3} \\cdot 1 = 80x^{3}', text: 'Multiply the three pieces together to get the whole term, then read off its coefficient.' },
      ],
      answer: '80',
    },
    alt: { title: 'Pick from five brackets', text: 'Think of five copies of the bracket multiplied together. To make x cubed you take 2x from three brackets and negative 1 from the other two. There are 10 ways to choose which two brackets give the negative 1. Each way contributes 2 times 2 times 2 times x cubed, times negative 1 twice, which is 8 x cubed. Ten of those add up to 80 x cubed.' },
  },
  {
    kind: 'example',
    head: 'Word problem: probability with combinations',
    body: 'A bag holds 5 red and 4 blue marbles. You take out 3 at once without looking. What is the probability that exactly 2 are red? Every group of 3 is equally likely, so count the good groups and divide by all the groups.',
    steps: {
      steps: [
        { tex: '\\binom{9}{3} = \\frac{9 \\cdot 8 \\cdot 7}{3 \\cdot 2 \\cdot 1} = 84', text: 'Count all the groups of 3 from the 9 marbles, since order does not matter in a handful.' },
        { tex: '\\binom{5}{2} = 10, \\qquad \\binom{4}{1} = 4', text: 'A good group needs 2 of the 5 red marbles and 1 of the 4 blue marbles.' },
        { tex: '10 \\times 4 = 40', text: 'Any red pair can go with any blue marble, so multiply by the counting principle.' },
        { tex: 'P = \\frac{40}{84} = \\frac{10}{21}', text: 'Divide the good groups by all the groups and simplify by the common factor 4.' },
      ],
      answer: '\\dfrac{10}{21}',
    },
    art: marblesFig,
    alt: { title: 'Draw one at a time', text: 'Take the marbles one by one. The order red, red, blue has probability 5 ninths times 4 eighths times 4 sevenths, which is 80 over 504. The blue marble could come first, second or third, and each of those three orders has the same probability. Three times 80 over 504 is 240 over 504, which simplifies to 10 over 21.' },
  },
  {
    kind: 'protip',
    head: 'Choose the smaller side',
    body: 'Choosing r things to take is the same as choosing n − r things to leave. So C(n, r) = C(n, n − r). Use the smaller of the two numbers. C(10, 8) looks long, but it equals C(10, 2), which is (10 × 9) ÷ 2 = 45.',
    art: leaveOutFig,
  },
  {
    kind: 'trap',
    head: 'Does the order matter?',
    body: 'Before picking a formula, ask whether swapping two chosen items makes a different result. If it does, count permutations. If it does not, count combinations. Using the wrong one makes the answer r! times too large or too small.',
    compare: {
      cols: [
        { title: 'Order matters', tex: '{}_{5}P_{3} = 60', lines: ['Gold, silver, bronze from 5 runners', 'A code or a seating order', 'Use permutations'], tone: 'accent' },
        { title: 'Order does not matter', tex: '{}_{5}C_{3} = 10', lines: ['A team of 3 from 5 players', 'A hand of cards or a committee', 'Use combinations'], tone: 'ok' },
      ],
      note: '60 ÷ 3! = 10. The two counts always differ by a factor of r!.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: at least one',
    body: 'A team of 4 is chosen at random from 6 seniors and 4 juniors. What is the probability that the team has at least one junior? "At least one" covers many cases. It is quicker to count the one case left out, a team with no juniors, and subtract.',
    steps: {
      steps: [
        { tex: '\\binom{10}{4} = \\frac{10 \\cdot 9 \\cdot 8 \\cdot 7}{4 \\cdot 3 \\cdot 2 \\cdot 1} = 210', text: 'Count every possible team of 4 from the 10 students, ignoring order.' },
        { tex: '\\binom{6}{4} = \\binom{6}{2} = \\frac{6 \\cdot 5}{2} = 15', text: 'A team with no juniors takes all 4 members from the 6 seniors.' },
        { tex: 'P(\\text{no junior}) = \\frac{15}{210} = \\frac{1}{14}', text: 'Divide the all-senior teams by all the teams to get the probability of the unwanted case.' },
        { tex: 'P(\\text{at least one junior}) = 1 - \\frac{1}{14} = \\frac{13}{14}', text: 'The two cases cover everything, so their probabilities add to 1, and subtracting gives the answer.' },
      ],
      answer: '\\dfrac{13}{14}',
    },
    art: complementFig,
  },
  {
    kind: 'summary',
    head: 'What to remember',
    body: 'Multiply the choices for decisions made one after another. Ordered arrangements are permutations: nPr = n! ÷ (n − r)!. Groups where order does not matter are combinations: nCr = n! ÷ (r!(n − r)!). The numbers nCr fill Pascal\'s triangle and are the coefficients of (a + b)ⁿ. A probability is good outcomes divided by all outcomes when each is equally likely.',
    compare: {
      cols: [
        { title: 'Counting', lines: ['Counting principle: m × n', 'Permutations: order matters', 'Combinations: order ignored'], tone: 'accent' },
        { title: 'Using the counts', lines: ['Row n of Pascal: C(n, 0) to C(n, n)', 'Coefficients of (a + b)ⁿ', 'P = good groups ÷ all groups'], tone: 'ok' },
      ],
      note: 'First question every time: does order matter?',
    },
  },
];

export const A2_SLIDES_U13_14: SlideBank = {
  'A2-13': A2_13,
  'A2-14': A2_14,
};
