import type { LessonSlide, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, areaModel, arrow, art, axes, circle, dot, funcGraph, line, parabola, path, polygon, rect, text } from '../slideArt';

// Algebra 2 slide decks, units 03 and 04: complex numbers with the quadratic
// formula, and polynomial arithmetic with division. Every figure draws the
// numbers its slide works with.

const r = String.raw;
const title = (s: string) => text(W / 2, 20, s, { size: 13, fill: VIO });
const soft = (c: string) => `${c}33`;

// ══════════════════════════ Unit 3 figures ══════════════════════════

/** y = x² + 1 floating above the x-axis: no real solution of x² = −1. */
const noRealFig = (() => {
  const ax = axes({ x: [-3, 3], y: [-1, 6] }, { ticks: { x: [-2, -1, 1, 2], y: [2, 3, 4, 5] }, grid: true, pad: 40, xLabel: 'x', yLabel: 'y' });
  let b = title('A parabola that misses the x-axis') + ax.body;
  b += ax.curve((x) => x * x + 1, AMB, 3);
  b += dot(ax.X(0), ax.Y(1), 5.5, EMR);
  b += text(ax.X(0) + 14, ax.Y(1) + 16, 'lowest point (0, 1)', { size: 11, fill: EMR, anchor: 'start' });
  b += text(392, 120, 'y = x² + 1', { size: 12, fill: AMB, anchor: 'end' });
  b += text(208, 250, 'never reaches y = 0', { size: 11, fill: ROSE });
  return art('The parabola y equals x squared plus 1 on a grid. Its lowest point is (0, 1), so it never touches the x-axis', b, 'x² + 1 is at least 1 for every real x, so x² + 1 = 0 has no real solution.');
})();

/** The four powers of i around a wheel. */
const cycleFig = (() => {
  const cx = 200, cy = 140, R = 66;
  let b = title('Powers of i go round in fours');
  b += circle(cx, cy, R, INK, 'none', 1.6, '4 5');
  b += arrow(255, 96, 244, 85, AMB, 2.4) + arrow(156, 85, 145, 96, AMB, 2.4) + arrow(145, 184, 156, 195, AMB, 2.4) + arrow(244, 195, 255, 184, AMB, 2.4);
  b += dot(cx + R, cy, 6, EMR) + dot(cx, cy - R, 6, SKY) + dot(cx - R, cy, 6, ROSE) + dot(cx, cy + R, 6, VIO);
  b += text(cx + R + 12, cy + 5, 'i⁴ = 1', { size: 14, fill: EMR, anchor: 'start' });
  b += text(cx, cy - R - 12, 'i¹ = i', { size: 14, fill: SKY });
  b += text(cx - R - 12, cy + 5, 'i² = −1', { size: 14, fill: ROSE, anchor: 'end' });
  b += text(cx, cy + R + 24, 'i³ = −i', { size: 14, fill: VIO });
  b += text(278, 76, '× i', { size: 12, fill: AMB }) + text(122, 76, '× i', { size: 12, fill: AMB }) + text(122, 212, '× i', { size: 12, fill: AMB }) + text(278, 212, '× i', { size: 12, fill: AMB });
  b += text(cx, cy - 2, '4 steps,', { size: 11, op: 0.75 }) + text(cx, cy + 14, 'back to 1', { size: 11, op: 0.75 });
  return art('A wheel with four stops. Going counterclockwise from 1, each multiplication by i moves one stop: to i, then to negative 1, then to negative i, and back to 1', b, 'Each multiplication by i moves one stop. After four stops you are back at 1.');
})();

/** The point 3 + 2i on the complex plane. */
const planeFig = (() => {
  const ax = axes({ x: [-2, 5], y: [-2, 4] }, { ticks: { x: [-1, 1, 2, 3, 4], y: [-1, 1, 2, 3] }, grid: true, pad: 40, xLabel: 'Re', yLabel: 'Im' });
  let b = title('The complex plane') + ax.body;
  b += line(ax.X(0), ax.Y(2), ax.X(3), ax.Y(2), SKY, 2, '5 4') + line(ax.X(3), ax.Y(0), ax.X(3), ax.Y(2), EMR, 2, '5 4');
  b += dot(ax.X(3), ax.Y(2), 6, AMB);
  b += text(ax.X(3) + 10, ax.Y(2) - 8, '3 + 2i', { size: 13, fill: AMB, anchor: 'start' });
  b += text(ax.X(1.5), ax.Y(2) - 8, '3 across', { size: 11, fill: SKY });
  b += text(ax.X(3) + 8, ax.Y(1) + 4, '2 up', { size: 11, fill: EMR, anchor: 'start' });
  return art('A coordinate plane with a real axis across and an imaginary axis up. The point 3 plus 2i is plotted 3 units across and 2 units up', b, 'The real part is the distance across. The imaginary part is the distance up.');
})();

/** Adding 3 + 2i and 1 − 5i as arrows placed tip to tail. */
const addFig = (() => {
  const ax = axes({ x: [-1, 6], y: [-4, 3] }, { ticks: { x: [1, 2, 3, 4, 5], y: [-3, -2, -1, 1, 2] }, grid: true, pad: 40, xLabel: 'Re', yLabel: 'Im' });
  let b = title('Adding is walking tip to tail') + ax.body;
  b += arrow(ax.X(0), ax.Y(0), ax.X(3), ax.Y(2), SKY, 2.6) + arrow(ax.X(3), ax.Y(2), ax.X(4), ax.Y(-3), ROSE, 2.6) + arrow(ax.X(0), ax.Y(0), ax.X(4), ax.Y(-3), EMR, 2.6);
  b += text(ax.X(3), ax.Y(2) - 10, '3 + 2i', { size: 12, fill: SKY });
  b += text(ax.X(3.6) + 10, ax.Y(1) + 2, '+ (1 − 5i)', { size: 12, fill: ROSE, anchor: 'start' });
  b += text(ax.X(4) + 10, ax.Y(-3) + 6, '4 − 3i', { size: 13, fill: EMR, anchor: 'start' });
  return art('On the complex plane, an arrow from 0 to 3 plus 2i, then an arrow 1 across and 5 down, ending at 4 minus 3i. A third arrow goes straight from 0 to 4 minus 3i', b, 'Go 3 across and 2 up, then 1 across and 5 down. You land on 4 − 3i.');
})();

/** The four partial products of (2 + 3i)(1 − 4i). */
const multFig = areaModel(
  [{ label: '1', w: 1 }, { label: '−4i', w: 1.3 }],
  [{ label: '2', h: 1 }, { label: '3i', h: 1 }],
  [['2', '−8i'], ['3i', '−12i² = +12']],
  {
    title: '(2 + 3i)(1 − 4i) in four pieces',
    total: '2 + 12 − 8i + 3i = 14 − 5i',
    alt: 'An area model with rows 2 and 3i and columns 1 and negative 4i. The four cells hold 2, negative 8i, 3i and negative 12 i squared, which equals positive 12. The total is 14 minus 5i',
    caption: 'The i² piece turns into a real number, because i² = −1.',
  },
);

/** 2 + i and its conjugate 2 − i as mirror images. */
const conjFig = (() => {
  const ax = axes({ x: [-1, 4], y: [-2, 2] }, { ticks: { x: [1, 2, 3], y: [-1, 1] }, grid: true, pad: 40, xLabel: 'Re', yLabel: 'Im' });
  let b = title('A number and its conjugate') + ax.body;
  b += line(ax.X(2), ax.Y(1), ax.X(2), ax.Y(-1), INK, 1.8, '5 4', 0.7);
  b += dot(ax.X(2), ax.Y(1), 6, SKY) + dot(ax.X(2), ax.Y(-1), 6, ROSE);
  b += text(ax.X(2) + 12, ax.Y(1) - 6, '2 + i', { size: 13, fill: SKY, anchor: 'start' });
  b += text(ax.X(2) + 12, ax.Y(-1) + 16, '2 − i', { size: 13, fill: ROSE, anchor: 'start' });
  b += text(392, 58, '(2 + i)(2 − i) = 5', { size: 12, fill: EMR, anchor: 'end' });
  return art('The points 2 plus i and 2 minus i on the complex plane, mirror images of each other across the real axis, with the product 2 plus i times 2 minus i equals 5', b, 'Conjugates are mirror images in the real axis. Their product is real: 2² + 1² = 5.');
})();

/** x² plus two strips with a corner missing: completing the square in general. */
const squareFig = (() => {
  let b = title('Completing the square');
  b += rect(70, 62, 110, 110, SKY, soft(SKY), 2.4, 2);
  b += rect(180, 62, 44, 110, AMB, soft(AMB), 2.4, 2) + rect(70, 172, 110, 44, AMB, soft(AMB), 2.4, 2);
  b += rect(180, 172, 44, 44, ROSE, 'none', 2.2, 2).replace('/>', ' stroke-dasharray="5 4"/>');
  b += text(125, 123, 'x²', { size: 16, fill: SKY });
  b += text(125, 52, 'x', { size: 12 }) + text(202, 52, 'b/2a', { size: 12, fill: AMB });
  b += text(60, 121, 'x', { size: 12, anchor: 'end' }) + text(60, 198, 'b/2a', { size: 12, fill: AMB, anchor: 'end' });
  b += text(202, 199, '?', { size: 15, fill: ROSE });
  b += text(244, 96, 'x² + (b/a)x is a', { size: 12, anchor: 'start' }) + text(244, 114, 'square with one', { size: 12, anchor: 'start' }) + text(244, 132, 'corner missing', { size: 12, anchor: 'start' });
  b += text(244, 190, 'add (b/2a)²', { size: 13, fill: ROSE, anchor: 'start' }) + text(244, 208, 'to fill the corner', { size: 11, fill: ROSE, anchor: 'start' });
  return art('A square of side x with a strip of width b over 2a on its right and another below it. The small corner square is missing, and filling it means adding b over 2a, squared', b, 'The two strips together are (b/a)x. The missing corner is (b/2a)².');
})();

/** Three parabolas: two crossings, one touch, none. */
const discFig = (() => {
  const panel = (cx: number, vy: number, c: number, col: string, roots: number[]) => {
    let d = '';
    for (let dx = -42; dx <= 42; dx += 3) d += `${dx === -42 ? 'M' : ' L'} ${cx + dx} ${(vy - c * dx * dx).toFixed(1)}`;
    let s = line(cx - 52, 150, cx + 52, 150, INK, 1.8) + path(d, col, 2.8);
    for (const x of roots) s += dot(cx + x, 150, 5, ROSE);
    return s;
  };
  let b = title('What the discriminant D tells you');
  b += panel(80, 180, 0.04, SKY, [-27.4, 27.4]) + panel(200, 150, 0.04, EMR, [0]) + panel(320, 122, 0.03, VIO, []);
  b += text(80, 56, 'D > 0', { size: 15, fill: SKY }) + text(200, 56, 'D = 0', { size: 15, fill: EMR }) + text(320, 56, 'D < 0', { size: 15, fill: VIO });
  b += text(80, 214, 'crosses twice', { size: 11 }) + text(200, 214, 'touches once', { size: 11 }) + text(320, 214, 'never touches', { size: 11 });
  b += text(80, 234, '2 real', { size: 12, fill: SKY }) + text(200, 234, '1 real', { size: 12, fill: EMR }) + text(320, 234, '2 complex', { size: 12, fill: VIO });
  return art('Three parabolas side by side. The first crosses the x-axis twice and is labeled D greater than 0. The second touches it once, D equals 0. The third floats above it, D less than 0', b, 'Each x-intercept is a real solution. No intercepts means the solutions are complex.');
})();

/** 2x² − 3x − 2 with its two real roots. */
const twoRootsFig = parabola(
  { a: 2, b: -3, c: -2 },
  {
    range: { x: [-2, 4], y: [-4, 10] },
    roots: [-0.5, 2],
    vertex: false,
    title: 'y = 2x² − 3x − 2',
    alt: 'The parabola y equals 2 x squared minus 3x minus 2, crossing the x-axis at x equals negative one half and at x equals 2',
    caption: 'D = 25 is positive, so the parabola crosses the x-axis twice.',
  },
);

/** x² − 4x + 13 floating above the axis with vertex (2, 9). */
const floatFig = parabola(
  { a: 1, b: -4, c: 13 },
  {
    range: { x: [-2, 6], y: [-3, 24] },
    title: 'y = x² − 4x + 13',
    alt: 'The parabola y equals x squared minus 4x plus 13. Its vertex is at (2, 9), well above the x-axis, so it has no x-intercepts',
    caption: 'D = −36 is negative. The parabola never reaches the x-axis.',
  },
);

/** The roots 2 ± 3i on the complex plane. */
const rootsPlaneFig = (() => {
  const ax = axes({ x: [-2, 6], y: [-4, 4] }, { ticks: { x: [-1, 1, 2, 3, 4, 5], y: [-3, -2, -1, 1, 2, 3] }, grid: true, pad: 40, xLabel: 'Re', yLabel: 'Im' });
  let b = title('Where the two solutions sit') + ax.body;
  b += line(ax.X(2), ax.Y(3), ax.X(2), ax.Y(-3), INK, 1.8, '5 4', 0.7);
  b += dot(ax.X(2), ax.Y(3), 6, SKY) + dot(ax.X(2), ax.Y(-3), 6, ROSE);
  b += text(ax.X(2) + 12, ax.Y(3) + 4, '2 + 3i', { size: 13, fill: SKY, anchor: 'start' });
  b += text(ax.X(2) + 12, ax.Y(-3) + 4, '2 − 3i', { size: 13, fill: ROSE, anchor: 'start' });
  b += text(ax.X(2) + 10, ax.Y(1.5) + 4, '3 up', { size: 11, anchor: 'start', op: 0.8 }) + text(ax.X(2) + 10, ax.Y(-1.5) + 4, '3 down', { size: 11, anchor: 'start', op: 0.8 });
  return art('The complex plane with the points 2 plus 3i and 2 minus 3i, one 3 units above and one 3 units below the point 2 on the real axis', b, 'Both solutions have real part 2. One is 3 up and the other is 3 down.');
})();

/** A garden against a wall: 20 m of fence on three sides. */
const gardenFig = (() => {
  let b = title('20 m of fence, three sides');
  b += rect(60, 50, 280, 16, INK, soft(SKY), 2, 2) + text(200, 62, 'wall', { size: 11 });
  b += path('M 100 66 L 100 176 L 300 176 L 300 66', AMB, 3.2);
  b += rect(100, 66, 200, 110, 'none', soft(EMR), 0, 0);
  b += text(88, 126, 'x', { size: 14, fill: AMB, anchor: 'end' }) + text(312, 126, 'x', { size: 14, fill: AMB, anchor: 'start' });
  b += text(200, 196, '20 − 2x', { size: 14, fill: AMB });
  b += text(200, 126, 'area 48 m²', { size: 13, fill: EMR });
  b += text(200, 236, 'x(20 − 2x) = 48', { size: 13 });
  return art('A rectangular garden against a wall. The two sides that leave the wall are each x meters and the side opposite the wall is 20 minus 2x meters. The area is 48 square meters', b, 'Two sides of x use 2x of the fence. The rest, 20 − 2x, is the long side.');
})();

/** The ball's height with the levels 16, 21 and 22 drawn across. */
const ballFig = (() => {
  const ax = axes({ x: [0, 4.5], y: [0, 25] }, { ticks: { x: [1, 2, 3, 4], y: [5, 10, 15, 20] }, grid: true, pad: 40, xLabel: 't', yLabel: 'h' });
  let b = title('Height of the ball') + ax.body;
  b += line(ax.X(0), ax.Y(16), ax.X(4.5), ax.Y(16), SKY, 1.8, '6 5') + line(ax.X(0), ax.Y(21), ax.X(4.5), ax.Y(21), EMR, 1.8, '6 5') + line(ax.X(0), ax.Y(22), ax.X(4.5), ax.Y(22), ROSE, 1.8, '6 5');
  b += ax.curve((t) => -5 * t * t + 20 * t + 1, AMB, 3);
  b += dot(ax.X(2), ax.Y(21), 5.5, EMR) + dot(ax.X(1), ax.Y(16), 5, SKY) + dot(ax.X(3), ax.Y(16), 5, SKY);
  b += text(392, ax.Y(22) - 7, '22: never', { size: 11, fill: ROSE, anchor: 'end' });
  b += text(392, ax.Y(21) + 14, '21: once', { size: 11, fill: EMR, anchor: 'end' });
  b += text(392, ax.Y(16) + 14, '16: twice', { size: 11, fill: SKY, anchor: 'end' });
  return art('The height of a ball against time, a parabola that peaks at 21 meters when t equals 2. A level line at 16 meets it twice, a line at 21 touches it once, and a line at 22 misses it', b, 'A level line can meet the path twice, once or not at all.');
})();

/** From equation to discriminant to the kind of solutions. */
const quadFlowFig = (() => {
  let b = title('One plan for every quadratic');
  b += rect(110, 36, 180, 34, SKY, soft(SKY), 2.4, 10) + text(200, 58, 'ax² + bx + c = 0', { size: 13, fill: SKY });
  b += arrow(200, 72, 200, 88, INK, 2);
  b += rect(110, 90, 180, 34, AMB, soft(AMB), 2.4, 10) + text(200, 112, 'D = b² − 4ac', { size: 13, fill: AMB });
  b += arrow(150, 126, 80, 158, INK, 2) + arrow(200, 126, 200, 158, INK, 2) + arrow(250, 126, 320, 158, INK, 2);
  const xs = [20, 145, 270];
  const cols = [EMR, VIO, ROSE];
  const top = ['D > 0', 'D = 0', 'D < 0'];
  const bot = ['two real', 'one real', 'pair a ± bi'];
  xs.forEach((x, i) => {
    b += rect(x, 162, 110, 56, cols[i], soft(cols[i]), 2.4, 10);
    b += text(x + 55, 185, top[i], { size: 13, fill: cols[i] }) + text(x + 55, 205, bot[i], { size: 12, fill: cols[i] });
  });
  b += text(200, 244, 'then x = (−b ± √D) ÷ 2a', { size: 12 });
  return art('A flow chart. Start with a x squared plus b x plus c equals 0, compute the discriminant D, then branch three ways: D positive gives two real solutions, D zero gives one, D negative gives a complex pair', b, 'Find D first. It tells you what to expect before you finish.');
})();

// ══════════════════════════ Unit 4 figures ══════════════════════════

/** A plot of land (x + 3) by (x + 2) cut into four pieces. */
const plotFig = (() => {
  let b = title('A plot x + 3 long and x + 2 wide');
  b += rect(90, 62, 150, 100, SKY, soft(SKY), 2.4, 2) + rect(240, 62, 66, 100, AMB, soft(AMB), 2.4, 2);
  b += rect(90, 162, 150, 44, AMB, soft(AMB), 2.4, 2) + rect(240, 162, 66, 44, EMR, soft(EMR), 2.4, 2);
  b += text(165, 52, 'x', { size: 13 }) + text(273, 52, '3', { size: 13 });
  b += text(78, 117, 'x', { size: 13, anchor: 'end' }) + text(78, 189, '2', { size: 13, anchor: 'end' });
  b += text(165, 118, 'x²', { size: 16, fill: SKY }) + text(273, 117, '3x', { size: 14, fill: AMB }) + text(165, 189, '2x', { size: 14, fill: AMB }) + text(273, 189, '6', { size: 14, fill: EMR });
  b += text(200, 238, '(x + 3)(x + 2) = x² + 5x + 6', { size: 13, fill: VIO });
  return art('A rectangle with length x plus 3 and width x plus 2, cut into four pieces with areas x squared, 3x, 2x and 6', b, 'The whole area is the sum of the four pieces.');
})();

/** The terms of 4x³ − 2x² + 7x − 5, each in its own box. */
const anatomyFig = (() => {
  const xs = [30, 122, 214, 306];
  const terms = ['4x³', '− 2x²', '+ 7x', '− 5'];
  const cols = [ROSE, SKY, SKY, SKY];
  let b = title('Standard form: powers fall');
  xs.forEach((x, i) => {
    b += rect(x, 86, 64, 46, cols[i], soft(cols[i]), 2.4, 8);
    b += text(x + 32, 116, terms[i], { size: 17, fill: cols[i] });
    b += text(x + 32, 74, `power ${3 - i}`, { size: 11, op: 0.75 });
  });
  b += text(62, 152, 'leading', { size: 11, fill: ROSE }) + text(62, 168, 'coefficient 4', { size: 11, fill: ROSE });
  b += text(338, 152, 'constant', { size: 11, fill: SKY }) + text(338, 168, 'term', { size: 11, fill: SKY });
  b += arrow(120, 204, 280, 204, INK, 2);
  b += text(200, 196, 'highest power first', { size: 11, op: 0.75 });
  b += text(200, 234, 'degree = 3', { size: 14, fill: EMR });
  return art('The polynomial 4 x cubed minus 2 x squared plus 7x minus 5 with each term in its own box, labeled power 3, power 2, power 1 and power 0. The first term has the leading coefficient 4 and the degree is 3', b, 'The degree is the highest power. The leading coefficient sits in front of it.');
})();

/** Like terms lined up in columns for a subtraction. */
const columnsFig = (() => {
  const xs = [150, 215, 280, 345];
  const row = (y: number, cells: string[], col: string) => cells.map((c, i) => text(xs[i], y, c, { size: 14, fill: col })).join('');
  let b = title('Line up like terms');
  xs.forEach((x, i) => { b += rect(x - 28, 44, 56, 150, INK, i % 2 ? soft(SKY) : soft(AMB), 0, 6) + text(x, 64, ['x³', 'x²', 'x', 'number'][i], { size: 11, op: 0.75 }); });
  b += row(96, ['3x³', '+ 2x²', '+ 0x', '− 5'], INK);
  b += row(128, ['− x³', '+ 4x²', '− x', '+ 2'], ROSE);
  b += line(118, 142, 376, 142, INK, 2);
  b += row(172, ['2x³', '+ 6x²', '− x', '− 3'], EMR);
  b += text(104, 96, 'first', { size: 11, anchor: 'end', op: 0.8 }) + text(104, 128, 'signs flipped', { size: 11, fill: ROSE, anchor: 'end' }) + text(104, 172, 'add', { size: 11, fill: EMR, anchor: 'end' });
  b += text(200, 232, 'a missing power gets 0x', { size: 11, op: 0.75 });
  return art('Two polynomials written in columns by power of x. The first row is 3 x cubed plus 2 x squared plus 0x minus 5. The second row, with signs flipped, is minus x cubed plus 4 x squared minus x plus 2. The sum is 2 x cubed plus 6 x squared minus x minus 3', b, 'Subtracting is adding the opposite, one column at a time.');
})();

/** The square of a + b in four pieces. */
const abSquareFig = (() => {
  let b = title('Why (a + b)² has a middle term');
  b += rect(60, 58, 104, 104, SKY, soft(SKY), 2.4, 2) + rect(164, 58, 56, 104, AMB, soft(AMB), 2.4, 2);
  b += rect(60, 162, 104, 56, AMB, soft(AMB), 2.4, 2) + rect(164, 162, 56, 56, EMR, soft(EMR), 2.4, 2);
  b += text(112, 48, 'a', { size: 13 }) + text(192, 48, 'b', { size: 13 }) + text(50, 115, 'a', { size: 13, anchor: 'end' }) + text(50, 195, 'b', { size: 13, anchor: 'end' });
  b += text(112, 116, 'a²', { size: 16, fill: SKY }) + text(192, 115, 'ab', { size: 14, fill: AMB }) + text(112, 195, 'ab', { size: 14, fill: AMB }) + text(192, 195, 'b²', { size: 14, fill: EMR });
  b += text(246, 110, 'one a² square', { size: 12, fill: SKY, anchor: 'start' }) + text(246, 136, 'two ab strips', { size: 12, fill: AMB, anchor: 'start' }) + text(246, 162, 'one b² square', { size: 12, fill: EMR, anchor: 'start' });
  b += text(200, 246, '(a + b)² = a² + 2ab + b²', { size: 13, fill: VIO });
  return art('A square with side a plus b cut into four pieces: a square of area a squared, two strips each of area ab, and a small square of area b squared', b, 'The two strips are the 2ab that is easy to forget.');
})();

/** The six partial products of (2x + 3)(x² − 4x + 5). */
const sixCellFig = areaModel(
  [{ label: 'x²', w: 1.1 }, { label: '−4x', w: 1 }, { label: '5', w: 0.9 }],
  [{ label: '2x', h: 1 }, { label: '3', h: 1 }],
  [['2x³', '−8x²', '10x'], ['3x²', '−12x', '15']],
  {
    title: '(2x + 3)(x² − 4x + 5) in six pieces',
    total: '2x³ − 5x² − 2x + 15',
    alt: 'An area model with rows 2x and 3 and columns x squared, negative 4x and 5. The six cells are 2 x cubed, negative 8 x squared, 10x, 3 x squared, negative 12x and 15',
    caption: 'Like terms sit on the diagonals: −8x² with 3x², and 10x with −12x.',
  },
);

/** 47 = 9 × 5 + 2 as a block of squares with two left over. */
const blockFig = (() => {
  const s = 22;
  let b = title('Division: full rows and a leftover');
  for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) b += rect(50 + j * s, 62 + i * s, s, s, SKY, soft(SKY), 1.4, 2);
  b += rect(270, 62, s, s, ROSE, soft(ROSE), 1.8, 2) + rect(270, 62 + s, s, s, ROSE, soft(ROSE), 1.8, 2);
  b += text(149, 52, 'divisor 9', { size: 12, fill: SKY });
  b += text(149, 190, '5 full rows (quotient)', { size: 11, fill: SKY });
  b += text(300, 82, '2 left over', { size: 11, fill: ROSE, anchor: 'start' }) + text(300, 98, '(remainder)', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(200, 224, '47 = 9 × 5 + 2', { size: 15, fill: VIO });
  b += text(200, 246, 'dividend = divisor × quotient + remainder', { size: 11, op: 0.75 });
  return art('Forty-seven small squares arranged as 5 full rows of 9 with 2 squares left over, showing 47 equals 9 times 5 plus 2', b, 'Polynomial division follows the same sentence as whole-number division.');
})();

const COLS = [150, 205, 260, 315];

/** Long division of 2x³ + 3x² − 8x + 5 by x + 3, set out in columns. */
const longDivFig = (() => {
  const t = (c: number, y: number, s: string, col = INK) => text(COLS[c], y, s, { size: 12, fill: col });
  let b = title('Long division, one term at a time');
  b += t(1, 46, '2x²', EMR) + t(2, 46, '− 3x', EMR) + t(3, 46, '+ 1', EMR);
  b += line(124, 54, 346, 54, INK, 2) + line(124, 54, 124, 78, INK, 2);
  b += text(112, 72, 'x + 3', { size: 12, fill: SKY, anchor: 'end' });
  b += t(0, 72, '2x³') + t(1, 72, '+ 3x²') + t(2, 72, '− 8x') + t(3, 72, '+ 5');
  b += t(0, 94, '2x³', ROSE) + t(1, 94, '+ 6x²', ROSE) + line(130, 100, 232, 100, INK, 1.6);
  b += t(1, 118, '− 3x²') + t(2, 118, '− 8x');
  b += t(1, 140, '− 3x²', ROSE) + t(2, 140, '− 9x', ROSE) + line(180, 146, 287, 146, INK, 1.6);
  b += t(2, 164, 'x') + t(3, 164, '+ 5');
  b += t(2, 186, 'x', ROSE) + t(3, 186, '+ 3', ROSE) + line(240, 192, 342, 192, INK, 1.6);
  b += t(3, 212, '2', AMB);
  b += text(300, 212, 'remainder', { size: 11, fill: AMB, anchor: 'end' });
  b += text(112, 94, 'subtract', { size: 10, fill: ROSE, anchor: 'end' }) + text(112, 140, 'subtract', { size: 10, fill: ROSE, anchor: 'end' }) + text(112, 186, 'subtract', { size: 10, fill: ROSE, anchor: 'end' });
  b += text(200, 244, 'quotient 2x² − 3x + 1, remainder 2', { size: 12, fill: VIO });
  return art('The long division of 2 x cubed plus 3 x squared minus 8x plus 5 by x plus 3, set out in columns. The quotient on top is 2 x squared minus 3x plus 1 and the last line is the remainder 2', b, 'Each red row is the divisor times one term of the quotient.');
})();

/** A synthetic division grid: top row, middle row, bottom row. */
const synth = (heading: string, c: string, top: string[], mid: string[], bot: string[], foot: string, o: { zeros?: number[]; note?: string } = {}) => {
  const n = top.length;
  const xs = n === 4 ? COLS : [140, 190, 240, 290, 340];
  let b = title(heading);
  for (const z of o.zeros ?? []) b += rect(xs[z] - 20, 70, 40, 30, AMB, soft(AMB), 2, 6);
  b += rect(62, 70, 44, 30, SKY, soft(SKY), 2.2, 6) + text(84, 91, c, { size: 14, fill: SKY });
  b += line(118, 66, 118, 142, INK, 2) + line(118, 142, xs[n - 1] + 32, 142, INK, 2);
  top.forEach((s, i) => { b += text(xs[i], 91, s, { size: 14 }); });
  mid.forEach((s, i) => { b += text(xs[i + 1], 128, s, { size: 14, fill: ROSE }); });
  bot.forEach((s, i) => { b += text(xs[i], 172, s, { size: 15, fill: i === n - 1 ? AMB : EMR }); });
  b += rect(xs[n - 1] - 22, 152, 44, 30, AMB, 'none', 2, 6);
  b += text(84, 128, 'multiply', { size: 10, fill: ROSE }) + text(84, 172, 'add down', { size: 10, fill: EMR });
  b += text(200, 214, foot, { size: 12, fill: VIO });
  if (o.note) b += text(200, 240, o.note, { size: 11, op: 0.75 });
  return b;
};

const synthFig = art(
  'A synthetic division grid using negative 3. The top row holds the coefficients 2, 3, negative 8 and 5. The middle row holds negative 6, 9 and negative 3. The bottom row holds 2, negative 3, 1 and a boxed 2',
  synth('Synthetic division by x + 3', '−3', ['2', '3', '−8', '5'], ['−6', '9', '−3'], ['2', '−3', '1', '2'], 'quotient 2x² − 3x + 1, remainder 2', { note: 'only the coefficients are written' }),
  'Bring down, multiply by −3, add. The boxed number is the remainder.',
);

const zerosSynthFig = art(
  'A synthetic division grid for x cubed minus 8 divided by x minus 2. The top row is 1, 0, 0 and negative 8, with the two zeros highlighted. The bottom row is 1, 2, 4 and a boxed 0',
  synth('x³ − 8 has two missing powers', '2', ['1', '0', '0', '−8'], ['2', '4', '8'], ['1', '2', '4', '0'], 'x³ − 8 = (x − 2)(x² + 2x + 4)', { zeros: [1, 2], note: 'the zeros hold the x² and x places' }),
  'Without the two zeros the columns would not line up.',
);

/** P(x) = x³ − 3x² − x + 3: remainder at 2, factor at 3. */
const theoremFig = (() => {
  const ax = axes({ x: [-2, 4], y: [-6, 6] }, { ticks: { x: [-1, 1, 2, 3], y: [-4, -2, 2, 4] }, grid: true, pad: 40, xLabel: 'x', yLabel: 'y' });
  let b = title('P(x) = x³ − 3x² − x + 3') + ax.body;
  b += ax.curve((x) => x * x * x - 3 * x * x - x + 3, AMB, 3);
  b += line(ax.X(2), ax.Y(0), ax.X(2), ax.Y(-3), SKY, 1.8, '5 4');
  b += dot(ax.X(2), ax.Y(-3), 5.5, SKY) + dot(ax.X(3), ax.Y(0), 6, ROSE);
  b += text(ax.X(2) - 10, ax.Y(-3) + 18, 'P(2) = −3', { size: 12, fill: SKY, anchor: 'end' });
  b += text(ax.X(3) - 8, ax.Y(0) - 10, 'P(3) = 0', { size: 12, fill: ROSE, anchor: 'end' });
  return art('The graph of P of x equals x cubed minus 3 x squared minus x plus 3. The point at x equals 2 has height negative 3, and the curve crosses the x-axis at x equals 3', b, 'Dividing by x − 2 leaves remainder −3. Dividing by x − 3 leaves 0, so x − 3 is a factor.');
})();

/** f(x) = x⁴ − 3x² + 2x − 5 with the point (2, 3). */
const quarticFig = funcGraph(
  [{ f: (x) => x ** 4 - 3 * x * x + 2 * x - 5 }],
  {
    range: { x: [-3, 3], y: [-12, 8] },
    points: [{ x: 2, y: 3, label: 'f(2) = 3' }],
    title: 'f(x) = x⁴ − 3x² + 2x − 5',
    alt: 'The graph of f of x equals x to the fourth minus 3 x squared plus 2x minus 5, with the point (2, 3) marked on the curve',
    caption: 'The height of the curve at x = 2 is the remainder on dividing by x − 2.',
  },
);

/** A box whose height is x + 1. */
const boxFig = (() => {
  let b = title('Volume = base area × height');
  b += polygon([[90, 110], [250, 110], [250, 200], [90, 200]], SKY, soft(SKY), 2.4);
  b += polygon([[90, 110], [140, 70], [300, 70], [250, 110]], EMR, soft(EMR), 2.4);
  b += polygon([[250, 110], [300, 70], [300, 160], [250, 200]], SKY, soft(SKY), 2.4);
  b += text(78, 159, 'x + 1', { size: 13, fill: SKY, anchor: 'end' });
  b += text(196, 95, 'base area = ?', { size: 12, fill: EMR });
  b += text(200, 44, 'V = x³ + 6x² + 11x + 6', { size: 13 });
  b += text(200, 234, 'base area = V ÷ (x + 1)', { size: 13, fill: VIO });
  return art('A box drawn in three dimensions. Its height is labeled x plus 1, its volume is x cubed plus 6 x squared plus 11x plus 6, and its base area is unknown', b, 'Dividing the volume by the height gives the area of the base.');
})();

/** (x + 3)² with the two 3x strips that x² + 9 leaves out. */
const trapSquareFig = (() => {
  let b = title('(x + 3)² is more than x² + 9');
  b += rect(70, 56, 110, 110, SKY, soft(SKY), 2.4, 2) + rect(180, 56, 50, 110, ROSE, soft(ROSE), 2.4, 2);
  b += rect(70, 166, 110, 50, ROSE, soft(ROSE), 2.4, 2) + rect(180, 166, 50, 50, SKY, soft(SKY), 2.4, 2);
  b += text(125, 46, 'x', { size: 13 }) + text(205, 46, '3', { size: 13 }) + text(60, 116, 'x', { size: 13, anchor: 'end' }) + text(60, 196, '3', { size: 13, anchor: 'end' });
  b += text(125, 117, 'x²', { size: 16, fill: SKY }) + text(205, 116, '3x', { size: 14, fill: ROSE }) + text(125, 196, '3x', { size: 14, fill: ROSE }) + text(205, 196, '9', { size: 14, fill: SKY });
  b += text(252, 110, 'x² + 9 counts', { size: 12, fill: SKY, anchor: 'start' }) + text(252, 128, 'only two pieces', { size: 12, fill: SKY, anchor: 'start' });
  b += text(252, 166, 'it leaves out', { size: 12, fill: ROSE, anchor: 'start' }) + text(252, 184, '3x + 3x = 6x', { size: 12, fill: ROSE, anchor: 'start' });
  b += text(200, 246, '(x + 3)² = x² + 6x + 9', { size: 13, fill: VIO });
  return art('A square with side x plus 3 cut into four pieces. The pieces x squared and 9 are one color and the two strips of area 3x, which the wrong answer leaves out, are another', b, 'The two strips are part of the square too.');
})();

/** x³ − 4x² + x + 6 with its three zeros. */
const cubicZerosFig = funcGraph(
  [{ f: (x) => x * x * x - 4 * x * x + x + 6 }],
  {
    range: { x: [-2, 5], y: [-6, 8] },
    zeros: [{ at: -1 }, { at: 2 }, { at: 3 }],
    title: 'P(x) = x³ − 4x² + x + 6',
    alt: 'The graph of P of x equals x cubed minus 4 x squared plus x plus 6, crossing the x-axis at x equals negative 1, at 2 and at 3',
    caption: 'Three x-intercepts, three factors: (x + 1)(x − 2)(x − 3).',
  },
);

/** Divide, read the remainder, decide about a factor. */
const polyFlowFig = (() => {
  const rows: [string, string, string][] = [
    ['divide P(x) by x − c', 'long or synthetic division', SKY],
    ['remainder = P(c)', 'the remainder theorem', AMB],
    ['P(c) = 0 means factor', 'the factor theorem', EMR],
  ];
  let b = title('From division to factors');
  rows.forEach(([a, c, col], i) => {
    const y = 40 + i * 70;
    b += rect(70, y, 260, 50, col, soft(col), 2.4, 10);
    b += text(200, y + 22, a, { size: 13, fill: col }) + text(200, y + 40, c, { size: 11, op: 0.75 });
    if (i < 2) b += arrow(200, y + 52, 200, y + 68, INK, 2);
  });
  b += text(200, 250, 'P(x) = (x − c) × Q(x) + R', { size: 12, fill: VIO });
  return art('Three boxes in a column joined by arrows: divide P of x by x minus c, the remainder equals P of c, and P of c equals 0 means x minus c is a factor', b, 'Division, then the remainder, then the factor test.');
})();

// ══════════════════════════ Unit 3 deck ══════════════════════════

const U3: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'A number whose square is negative',
    body: 'The parabola y = x² + 1 never touches the x-axis, so x² + 1 = 0 has no real solution. Today you will meet a new number, i, that fixes this. Then you will use the quadratic formula to solve every quadratic equation, and read the discriminant to know what kind of solutions to expect.',
    art: noRealFig,
  },
  {
    kind: 'concept',
    head: 'The imaginary unit i',
    body: 'The IMAGINARY UNIT i is defined by i² = −1. It lets you write the square root of any negative number: √(−9) = √9 × √(−1) = 3i. The powers of i repeat every four steps: i, −1, −i, 1, and around again. So i²³ = i³ = −i, because 23 leaves remainder 3 when divided by 4.',
    why: 'Squaring a positive number gives a positive result, and squaring a negative number gives a positive result too, so the real number line has no square root of −1. Mathematicians added one new number and kept every usual rule of arithmetic. Then i⁴ = (i²)² = (−1)² = 1, so after four multiplications the pattern has to start over.',
    formula: {
      tex: r`i^{2} = -1 \qquad \sqrt{-n} = i\sqrt{n}`,
      note: 'For a positive number n, pull out the square root of −1 as i and take the ordinary root of what is left.',
      parts: [
        { sym: 'i', means: 'the imaginary unit, a number whose square is −1', tone: 'accent' },
        { sym: 'n', means: 'any positive real number under the root', tone: 'plain' },
        { sym: r`i\sqrt{n}`, means: 'an imaginary number, such as 3i when n = 9', tone: 'ok' },
      ],
    },
    table: {
      head: ['Exponent ÷ 4 leaves', 'Power of i equals', 'Example'],
      rows: [['remainder 1', 'i', 'i⁵ = i'], ['remainder 2', '−1', 'i⁶ = −1'], ['remainder 3', '−i', 'i²³ = −i'], ['remainder 0', '1', 'i¹² = 1']],
      mark: 2,
      note: 'Only the remainder matters, because every full group of four multiplies to 1.',
    },
    art: cycleFig,
    alt: { title: 'A quarter turn', text: 'Think of multiplying by i as a quarter turn counterclockwise. Start at 1 on the number line and turn once to reach i, pointing straight up. Turn again and you face the opposite way, at negative 1. So two quarter turns are the same as multiplying by negative 1, which is exactly what i squared means. Four turns bring you back to the start.' },
  },
  {
    kind: 'concept',
    head: 'Complex numbers and the complex plane',
    body: 'A COMPLEX NUMBER has the form a + bi. The number a is its real part and b is its imaginary part. Plot a + bi as the point a units across and b units up. The horizontal axis is the real axis and the vertical axis is the imaginary axis. Every real number is also complex, with b = 0.',
    why: 'A real number needs one measurement, so it sits on a line. A complex number carries two separate measurements, a real amount and an imaginary amount, and neither can be turned into the other. Two separate measurements are exactly what a flat plane with two axes records, the same way a map needs both an east distance and a north distance.',
    formula: {
      tex: r`z = a + bi`,
      note: 'Two complex numbers are equal only when their real parts match and their imaginary parts match.',
      parts: [
        { sym: 'a', means: 'the real part: how far across on the plane', tone: 'accent' },
        { sym: 'b', means: 'the imaginary part: how far up (a real number)', tone: 'ok' },
        { sym: 'i', means: 'the imaginary unit, with i² = −1', tone: 'warn' },
      ],
    },
    art: planeFig,
    alt: { title: 'Like a street address', text: 'In a city laid out as a grid, an address such as 3 blocks east and 2 blocks north names one corner. You cannot trade east blocks for north blocks. A complex number works the same way. The real part says how far east to go and the imaginary part says how far north, and together they name exactly one point. The straight-line distance from 0 to that point comes from the Pythagorean theorem: for 3 + 2i it is √(3² + 2²) = √13.' },
  },
  {
    kind: 'example',
    head: 'Add and subtract: combine like parts',
    body: 'Let z = 3 + 2i and w = 1 − 5i. Find z + w and z − w. Treat i like a variable: real parts combine with real parts, and imaginary parts combine with imaginary parts.',
    steps: {
      steps: [
        { tex: r`(3 + 1) + (2 - 5)i = 4 - 3i`, text: 'To add, combine the two real parts and then the two imaginary parts, because they are like terms.' },
        { tex: r`(3 + 2i) - (1 - 5i) = 3 + 2i - 1 + 5i`, text: 'To subtract, change the sign of both parts of the second number, since the minus applies to all of it.' },
        { tex: r`(3 - 1) + (2 + 5)i = 2 + 7i`, text: 'Combine the real parts and the imaginary parts again to write the difference in the form a + bi.' },
      ],
      answer: r`z + w = 4 - 3i \qquad z - w = 2 + 7i`,
    },
    art: addFig,
    alt: { title: 'Walk it on the plane', text: 'Start at zero on the complex plane. Walk 3 across and 2 up to reach the first number. From there walk 1 more across and 5 down, which is what the second number tells you to do. You finish 4 across and 3 below the real axis. That landing point is the sum, 4 minus 3i.' },
  },
  {
    kind: 'example',
    head: 'Multiply: four products, then use i² = −1',
    body: 'Multiply (2 + 3i)(1 − 4i). Work as you would with two binomials. One of the four products contains i², and that piece becomes a real number.',
    steps: {
      steps: [
        { tex: r`2 \cdot 1 + 2(-4i) + 3i \cdot 1 + 3i(-4i)`, text: 'Multiply each term of the first number by each term of the second, giving four separate products.' },
        { tex: r`2 - 8i + 3i - 12i^{2}`, text: 'Write out the four products, keeping the i squared in the last one for one more line.' },
        { tex: r`-12i^{2} = -12(-1) = 12`, text: 'Replace i squared with negative 1, which turns the last product into the real number 12.' },
        { tex: r`(2 + 12) + (-8 + 3)i`, text: 'Collect the two real numbers together and the two imaginary terms together, since those are like parts.' },
      ],
      answer: r`14 - 5i`,
    },
    art: multFig,
    alt: { title: 'Distribute in two rounds', text: 'Split the first number into 2 and 3i. Two times the second number is 2 minus 8i. Then 3i times the second number is 3i minus 12 i squared, which is 12 plus 3i. Add the two rows: the real parts 2 and 12 make 14, and the imaginary parts negative 8 and 3 make negative 5. The result is 14 minus 5i.' },
  },
  {
    kind: 'example',
    head: 'Divide: multiply by the conjugate',
    body: 'Divide (5 + 5i) ÷ (2 + i). The CONJUGATE of a + bi is a − bi, and their product a² + b² is real. Multiplying the top and bottom by the conjugate of the bottom clears i from the bottom.',
    formula: {
      tex: r`(a + bi)(a - bi) = a^{2} + b^{2}`,
      note: 'The middle terms cancel, and −b²i² becomes +b². The product has no imaginary part.',
      parts: [
        { sym: r`a + bi`, means: 'the number on the bottom of the fraction', tone: 'accent' },
        { sym: r`a - bi`, means: 'its conjugate: same real part, opposite imaginary part', tone: 'bad' },
        { sym: r`a^{2} + b^{2}`, means: 'a real number that is never negative', tone: 'ok' },
      ],
    },
    steps: {
      steps: [
        { tex: r`\frac{5 + 5i}{2 + i} \cdot \frac{2 - i}{2 - i}`, text: 'Multiply by the conjugate over itself, which equals 1 and so does not change the value.' },
        { tex: r`(2 + i)(2 - i) = 4 + 1 = 5`, text: 'Work out the bottom first, where the conjugate pair gives the real number 2 squared plus 1 squared.' },
        { tex: r`(5 + 5i)(2 - i) = 10 - 5i + 10i - 5i^{2} = 15 + 5i`, text: 'Expand the top as four products and replace i squared with negative 1 to simplify it.' },
        { tex: r`\frac{15 + 5i}{5} = 3 + i`, text: 'Divide the real part and the imaginary part by 5 separately, because the bottom is now real.' },
      ],
      answer: r`\frac{5 + 5i}{2 + i} = 3 + i`,
    },
    art: conjFig,
    alt: { title: 'Solve for the unknown parts', text: 'Call the answer p + qi. Then 2 + i times p + qi must equal 5 + 5i. Multiplying out gives a real part of 2p − q and an imaginary part of p + 2q. So 2p − q = 5 and p + 2q = 5. Solving this pair of equations gives p = 3 and q = 1, so the answer is 3 + i.' },
  },
  {
    kind: 'concept',
    head: 'The quadratic formula comes from completing the square',
    body: 'Completing the square solved quadratics one at a time in Unit 2. Do it once with the letters a, b and c and you get a formula that solves them all. For ax² + bx + c = 0 with a ≠ 0, the solutions are x = (−b ± √(b² − 4ac)) ÷ (2a).',
    why: 'Each line of the derivation is a legal move on an equation: dividing both sides by a, adding the same amount to both sides, and taking square roots of both sides. The letters a, b and c stand for any numbers with a not zero, so the last line is true for every quadratic equation at once. The formula is completing the square done ahead of time.',
    formula: {
      tex: r`x = \frac{-b \pm \sqrt{b^{2} - 4ac}}{2a}`,
      note: 'The ± gives two answers: one with plus and one with minus.',
      parts: [
        { sym: 'a', means: 'the coefficient of x² (never zero)', tone: 'accent' },
        { sym: 'b', means: 'the coefficient of x, with its sign', tone: 'ok' },
        { sym: 'c', means: 'the constant term, with its sign', tone: 'warn' },
        { sym: r`b^{2} - 4ac`, means: 'the discriminant, the number under the root', tone: 'bad' },
      ],
    },
    steps: {
      steps: [
        { tex: r`x^{2} + \frac{b}{a}x = -\frac{c}{a}`, text: 'Divide every term by a and move the constant across, so the left side is ready to become a square.' },
        { tex: r`\left(x + \frac{b}{2a}\right)^{2} = \frac{b^{2} - 4ac}{4a^{2}}`, text: 'Add the square of half the x coefficient to both sides, then write the right side over one denominator.' },
        { tex: r`x + \frac{b}{2a} = \pm\frac{\sqrt{b^{2} - 4ac}}{2a}`, text: 'Take the square root of both sides, remembering that a square has both a positive and a negative root.' },
        { tex: r`x = \frac{-b \pm \sqrt{b^{2} - 4ac}}{2a}`, text: 'Subtract b over 2a from both sides and join the two fractions, which already share the denominator 2a.' },
      ],
    },
    art: squareFig,
    alt: { title: 'Two steps out from the middle', text: 'The graph of a quadratic is a parabola with a line of symmetry at x equal to negative b over 2a. The two solutions sit the same distance to the left and right of that line. The formula says exactly this: start at the line of symmetry, then step out by the square root of the discriminant divided by 2a in each direction.' },
  },
  {
    kind: 'example',
    head: 'Two real solutions',
    body: 'Solve 2x² − 3x − 2 = 0 with the quadratic formula. Name a, b and c first, with their signs. Then find the number under the root before anything else.',
    steps: {
      steps: [
        { tex: r`a = 2 \qquad b = -3 \qquad c = -2`, text: 'Read the three coefficients from the equation in standard form, keeping the minus signs attached to b and c.' },
        { tex: r`b^{2} - 4ac = (-3)^{2} - 4(2)(-2) = 9 + 16 = 25`, text: 'Compute the number under the root first, since it is the part where sign mistakes usually happen.' },
        { tex: r`x = \frac{-(-3) \pm \sqrt{25}}{2(2)} = \frac{3 \pm 5}{4}`, text: 'Substitute into the formula, noting that the opposite of negative 3 is positive 3 on the top.' },
        { tex: r`x = \frac{3 + 5}{4} = 2 \qquad x = \frac{3 - 5}{4} = -\frac{1}{2}`, text: 'Use the plus sign for one solution and the minus sign for the other, then simplify each fraction.' },
      ],
      answer: r`x = 2 \quad\text{or}\quad x = -\tfrac{1}{2}`,
    },
    art: twoRootsFig,
    alt: { title: 'Factor it', text: 'This quadratic happens to factor. Look for two binomials whose product is 2x squared minus 3x minus 2. The pair 2x + 1 and x − 2 works, because the outer and inner products are negative 4x and x, which combine to negative 3x. Setting each factor equal to zero gives x = negative one half and x = 2, the same solutions.' },
  },
  {
    kind: 'concept',
    head: 'The discriminant: how many and what kind',
    body: 'The DISCRIMINANT is D = b² − 4ac, the number under the root in the formula. If D > 0 there are two different real solutions. If D = 0 there is exactly one real solution. If D < 0 there are two complex solutions, and they are conjugates of each other.',
    why: 'The formula takes the square root of D. A positive number has two square roots, one positive and one negative, so the plus-or-minus produces two different real answers. Zero has only one square root, so both choices give the same answer. A negative number has only imaginary square roots, so the answers leave the real number line as a matching pair.',
    formula: {
      tex: r`D = b^{2} - 4ac`,
      note: 'You can find D without solving the equation.',
      parts: [
        { sym: 'D > 0', means: 'two real solutions; the parabola crosses the x-axis twice', tone: 'accent' },
        { sym: 'D = 0', means: 'one real solution; the vertex sits on the x-axis', tone: 'ok' },
        { sym: 'D < 0', means: 'two complex solutions; the parabola misses the x-axis', tone: 'bad' },
      ],
    },
    art: discFig,
    alt: { title: 'Look at the vertex', text: 'Think about a parabola that opens upward. If its vertex is below the x-axis, the curve must cross the axis twice. If the vertex sits exactly on the axis, it touches once. If the vertex is above the axis, it never reaches it. The sign of the discriminant reports which of these three pictures you have without drawing anything.' },
  },
  {
    kind: 'example',
    head: 'Two complex solutions',
    body: 'Solve x² − 4x + 13 = 0. The graph of y = x² − 4x + 13 has its vertex at (2, 9), above the x-axis, so expect a negative discriminant and complex solutions.',
    steps: {
      steps: [
        { tex: r`D = (-4)^{2} - 4(1)(13) = 16 - 52 = -36`, text: 'Find the discriminant with a equal to 1, b equal to negative 4 and c equal to 13.' },
        { tex: r`\sqrt{-36} = 6i`, text: 'Take the square root of the negative number by pulling out i and rooting the 36 that is left.' },
        { tex: r`x = \frac{4 \pm 6i}{2}`, text: 'Substitute into the formula, where the opposite of b is positive 4 and 2a is 2.' },
        { tex: r`x = 2 \pm 3i`, text: 'Divide both the real part and the imaginary part by 2, since the whole top is over 2.' },
      ],
      answer: r`x = 2 + 3i \quad\text{or}\quad x = 2 - 3i`,
    },
    art: floatFig,
    alt: { title: 'Check with sum and product', text: 'The two solutions of x squared minus 4x plus 13 equals zero must add to 4 and multiply to 13. Try 2 plus 3i and 2 minus 3i. Their sum is 4, because the imaginary parts cancel. Their product is 2 squared plus 3 squared, which is 4 plus 9, or 13. Both checks pass, so these are the solutions.' },
  },
  {
    kind: 'example',
    head: 'Another way: complete the square',
    body: 'Solve x² − 4x + 13 = 0 again, this time by completing the square as in Unit 2. The formula was built from this method, so the two must agree.',
    steps: {
      steps: [
        { tex: r`x^{2} - 4x = -13`, text: 'Move the constant to the right side so the left side holds only the x squared and x terms.' },
        { tex: r`x^{2} - 4x + 4 = -13 + 4`, text: 'Add 4 to both sides, because half of negative 4 is negative 2 and its square is 4.' },
        { tex: r`(x - 2)^{2} = -9`, text: 'Write the left side as a perfect square and simplify the right side to negative 9.' },
        { tex: r`x - 2 = \pm 3i`, text: 'Take square roots of both sides, where the square roots of negative 9 are 3i and negative 3i.' },
      ],
      answer: r`x = 2 \pm 3i`,
    },
    art: rootsPlaneFig,
    alt: { title: 'Shift the variable', text: 'Let u stand for x minus 2, so that x equals u plus 2. Substituting gives u squared plus 4u plus 4, minus 4u minus 8, plus 13, which is u squared plus 9. So u squared equals negative 9 and u is 3i or negative 3i. Adding 2 back gives the same two solutions.' },
  },
  {
    kind: 'example',
    head: 'Word problem: a garden against a wall',
    body: 'Mia has 20 m of fence for a rectangular garden against a wall, so the fence covers only three sides. She wants an area of 48 m². Draw it first: two sides of length x leave the wall, and the third side is 20 − 2x. How long can x be?',
    steps: {
      steps: [
        { tex: r`x(20 - 2x) = 48`, text: 'Write area as width times length, using the two labels from the sketch of the garden.' },
        { tex: r`2x^{2} - 20x + 48 = 0 \;\Rightarrow\; x^{2} - 10x + 24 = 0`, text: 'Expand, move everything to one side, and divide by 2 to make the numbers smaller.' },
        { tex: r`D = (-10)^{2} - 4(1)(24) = 4`, text: 'Find the discriminant, which is positive, so there are two real values of x to check.' },
        { tex: r`x = \frac{10 \pm 2}{2} = 6 \text{ or } 4`, text: 'Apply the quadratic formula and work out both the plus case and the minus case.' },
      ],
      answer: r`x = 4\text{ m (garden 4 by 12)} \quad\text{or}\quad x = 6\text{ m (garden 6 by 8)}`,
    },
    art: gardenFig,
    alt: { title: 'Try whole numbers', text: 'Make a short table. If x is 3 the long side is 14 and the area is 42. If x is 4 the long side is 12 and the area is 48. If x is 5 the area is 50, and if x is 6 the long side is 8 and the area is 48 again. So x can be 4 or 6.' },
  },
  {
    kind: 'protip',
    head: 'Complex solutions come in conjugate pairs',
    body: 'When a, b and c are real and D < 0, the two solutions are always a conjugate pair, such as 2 + 3i and 2 − 3i. The ± in the formula is the reason. So once you have one complex solution, you can write the other at once by flipping the sign of the imaginary part.',
    compare: {
      cols: [
        { title: 'One solution', tex: r`2 + 3i`, lines: ['From the + sign', '3 above the real axis'], tone: 'accent' },
        { title: 'The other', tex: r`2 - 3i`, lines: ['From the − sign', '3 below the real axis'], tone: 'ok' },
      ],
      note: 'Their sum, 4, is −b ÷ a and their product, 13, is c ÷ a for x² − 4x + 13 = 0.',
    },
  },
  {
    kind: 'trap',
    head: 'Signs in the formula, and i² is not 1',
    body: 'Two slips cause most wrong answers. First, when b is negative, −b is positive and b² is positive too. Second, the whole top is divided by 2a, not just the root. And when multiplying, remember 3i × 4i = 12i² = −12, a real number.',
    compare: {
      cols: [
        { title: 'Wrong', tex: r`x = -4 \pm \frac{\sqrt{-36}}{2}`, lines: ['Kept −b as −4', 'Divided only the root'], tone: 'bad' },
        { title: 'Right', tex: r`x = \frac{4 \pm 6i}{2} = 2 \pm 3i`, lines: ['−b = −(−4) = 4', 'Everything over 2a'], tone: 'ok' },
      ],
      note: 'Both lines are for x² − 4x + 13 = 0, where b = −4.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: a height reached exactly once',
    body: 'A ball is thrown upward. Its height after t seconds is h = −5t² + 20t + 1 meters. For which height k does the ball reach k meters at exactly one moment? Does it ever reach 22 m? Let the discriminant decide.',
    steps: {
      steps: [
        { tex: r`-5t^{2} + 20t + 1 = k \;\Rightarrow\; 5t^{2} - 20t + (k - 1) = 0`, text: 'Set the height equal to k and move every term to one side to get a quadratic in t.' },
        { tex: r`D = (-20)^{2} - 4(5)(k - 1) = 420 - 20k`, text: 'Write the discriminant in terms of k, using a equal to 5, b equal to negative 20 and c equal to k minus 1.' },
        { tex: r`420 - 20k = 0 \;\Rightarrow\; k = 21`, text: 'Exactly one moment means exactly one solution, and that happens only when the discriminant is zero.' },
        { tex: r`k = 22:\; D = 420 - 440 = -20 < 0`, text: 'Test 22 meters, where the discriminant is negative, so no real time exists and the ball never gets there.' },
      ],
      answer: r`k = 21\text{ m (the top of the flight); it never reaches } 22\text{ m}`,
    },
    art: ballFig,
  },
  {
    kind: 'summary',
    head: 'Complex numbers and the quadratic formula',
    body: 'i² = −1, and the powers of i repeat every four. Add, subtract and multiply a + bi like binomials, and divide by multiplying by the conjugate. The quadratic formula solves every quadratic. The discriminant D = b² − 4ac tells you first: two real, one real, or a complex conjugate pair.',
    art: quadFlowFig,
  },
];

// ══════════════════════════ Unit 4 deck ══════════════════════════

const U4: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Arithmetic with whole expressions',
    body: 'A plot of land is x + 3 meters long and x + 2 meters wide. Its area is a polynomial, x² + 5x + 6. Today you will add, subtract, multiply and divide polynomials, and learn two theorems that connect division to factors.',
    art: plotFig,
  },
  {
    kind: 'concept',
    head: 'Degree and standard form',
    body: 'A POLYNOMIAL is a sum of terms like 4x³ − 2x² + 7x − 5, with whole-number powers of x. STANDARD FORM writes the powers from highest to lowest. The DEGREE is the highest power, here 3. The LEADING COEFFICIENT is the number in front of that power, here 4.',
    why: 'For large values of x the highest power is far bigger than all the other terms put together, so it controls the size and the shape of the polynomial. Writing the terms in falling order puts that most important term first. It also gives every power a fixed position, which keeps like terms lined up when you add, multiply or divide.',
    table: {
      head: ['Polynomial', 'Standard form', 'Degree', 'Leading coefficient'],
      rows: [['7 − 2x + x²', 'x² − 2x + 7', '2', '1'], ['5x − 3x⁴ + 1', '−3x⁴ + 5x + 1', '4', '−3'], ['9', '9', '0', '9']],
      note: 'A constant such as 9 is a polynomial of degree 0.',
    },
    art: anatomyFig,
    alt: { title: 'Like place value', text: 'A whole number such as 4275 is really 4 thousands plus 2 hundreds plus 7 tens plus 5 ones, written from the biggest place to the smallest. A polynomial in standard form does the same thing with powers of x in place of powers of ten. The degree says how big the leading place is, the way thousands does in 4275.' },
  },
  {
    kind: 'example',
    head: 'Add and subtract: combine like terms',
    body: 'Subtract (3x³ + 2x² − 5) − (x³ − 4x² + x − 2). LIKE TERMS have the same power of x, and only like terms combine. The minus sign in front of the second bracket reaches every term inside it.',
    steps: {
      steps: [
        { tex: r`3x^{3} + 2x^{2} - 5 - x^{3} + 4x^{2} - x + 2`, text: 'Remove the brackets, changing the sign of every term in the polynomial that is being subtracted.' },
        { tex: r`(3x^{3} - x^{3}) + (2x^{2} + 4x^{2}) - x + (-5 + 2)`, text: 'Group terms that have the same power of x, because only like terms can be combined.' },
        { tex: r`2x^{3} + 6x^{2} - x - 3`, text: 'Add the coefficients inside each group and keep the powers of x exactly as they were.' },
      ],
      answer: r`2x^{3} + 6x^{2} - x - 3`,
    },
    art: columnsFig,
    alt: { title: 'Check with a number', text: 'Put x = 1 into everything. The first polynomial becomes 3 plus 2 minus 5, which is 0. The second becomes 1 minus 4 plus 1 minus 2, which is negative 4. Their difference is 4. The answer gives 2 plus 6 minus 1 minus 3, which is also 4, so the result passes the check.' },
  },
  {
    kind: 'concept',
    head: 'Multiplying, and three special products',
    body: 'To multiply polynomials, give every term of one a turn with every term of the other, then combine like terms. An area model keeps the pieces in order. Three patterns come up so often that they are worth knowing by heart: the square of a sum, the square of a difference, and a sum times a difference.',
    why: 'Multiplication distributes over addition, so a number times a sum equals the sum of the separate products. Using that rule twice means every term of the first polynomial meets every term of the second exactly once. An area model shows the same fact: the area of a whole rectangle equals the total area of the pieces it is cut into.',
    formula: {
      tex: r`(a + b)^{2} = a^{2} + 2ab + b^{2}`,
      note: 'The square of a sum has three terms, not two.',
      parts: [
        { sym: r`a^{2}`, means: 'the square of the first term', tone: 'accent' },
        { sym: r`2ab`, means: 'twice the product of the two terms', tone: 'warn' },
        { sym: r`b^{2}`, means: 'the square of the second term', tone: 'ok' },
      ],
    },
    compare: {
      cols: [
        { title: 'Square of a sum', tex: r`(a + b)^{2} = a^{2} + 2ab + b^{2}`, lines: ['Middle term is positive'], tone: 'accent' },
        { title: 'Square of a difference', tex: r`(a - b)^{2} = a^{2} - 2ab + b^{2}`, lines: ['Middle term is negative'], tone: 'warn' },
        { title: 'Sum times difference', tex: r`(a + b)(a - b) = a^{2} - b^{2}`, lines: ['Middle terms cancel'], tone: 'ok' },
      ],
      note: 'In all three, a and b can be any terms, such as 2x and 5.',
    },
    art: abSquareFig,
    alt: { title: 'Like multiplying 23 by 45', text: 'Multiplying whole numbers by hand already works this way. To find 23 times 45 you multiply 20 by 40, 20 by 5, 3 by 40 and 3 by 5, then add the four results. Each part of one number meets each part of the other. Polynomials follow the same plan, with powers of x in place of tens and ones.' },
  },
  {
    kind: 'example',
    head: 'Multiply with an area model',
    body: 'Multiply (2x + 3)(x² − 4x + 5). Two terms times three terms makes six products. Put 2x and 3 down the side of a grid and x², −4x and 5 across the top, then fill in each cell.',
    steps: {
      steps: [
        { tex: r`2x(x^{2} - 4x + 5) = 2x^{3} - 8x^{2} + 10x`, text: 'Multiply 2x by each of the three terms, adding the exponents of x each time to fill the top row.' },
        { tex: r`3(x^{2} - 4x + 5) = 3x^{2} - 12x + 15`, text: 'Multiply 3 by each of the three terms to fill the bottom row of the grid.' },
        { tex: r`2x^{3} + (-8 + 3)x^{2} + (10 - 12)x + 15`, text: 'Collect the like terms from the two rows, which sit along the diagonals of the grid.' },
      ],
      answer: r`2x^{3} - 5x^{2} - 2x + 15`,
    },
    art: sixCellFig,
    alt: { title: 'Stack it like long multiplication', text: 'Write x squared minus 4x plus 5 on one line and 2x plus 3 beneath it. Multiply the top line by 3 and write the result. Multiply the top line by 2x and write that result one place to the left, so like powers share a column. Adding the columns gives 2x cubed minus 5x squared minus 2x plus 15.' },
  },
  {
    kind: 'example',
    head: 'A special product: square of a sum',
    body: 'Expand (2x + 5)². Match it to the pattern (a + b)² = a² + 2ab + b² with a = 2x and b = 5. Square the whole first term, including the 2.',
    steps: {
      steps: [
        { tex: r`a^{2} = (2x)^{2} = 4x^{2}`, text: 'Square the first term, remembering that both the 2 and the x are squared inside the bracket.' },
        { tex: r`2ab = 2(2x)(5) = 20x`, text: 'Find twice the product of the two terms, which gives the middle term of the answer.' },
        { tex: r`b^{2} = 5^{2} = 25`, text: 'Square the second term to get the constant, and then add the three pieces together.' },
      ],
      answer: r`(2x + 5)^{2} = 4x^{2} + 20x + 25`,
    },
    table: {
      head: ['Piece', 'In the pattern', 'Value'],
      rows: [['first term squared', 'a²', '4x²'], ['twice the product', '2ab', '20x'], ['second term squared', 'b²', '25']],
      mark: 1,
      note: 'The middle row is the one that goes missing most often.',
    },
    alt: { title: 'Multiply it out the long way', text: 'Write the square as 2x plus 5 times 2x plus 5. The four products are 4x squared, 10x, 10x and 25. The two middle products are equal, which is why the pattern doubles them. Adding gives 4x squared plus 20x plus 25, the same result as the shortcut.' },
  },
  {
    kind: 'concept',
    head: 'Division: quotient and remainder',
    body: 'Dividing 47 by 9 gives 5 with 2 left over, so 47 = 9 × 5 + 2. Polynomials divide the same way: dividend = divisor × quotient + remainder. The division stops when the remainder has a lower degree than the divisor.',
    why: 'Division asks how many copies of the divisor fit inside the dividend. Each round of long division removes the largest matching piece, which lowers the degree of what is left. The process has to stop when the leftover has a smaller degree than the divisor, because then no further copy fits. What was removed plus what is left equals what you started with.',
    formula: {
      tex: r`P(x) = D(x) \cdot Q(x) + R(x)`,
      note: 'Multiply the divisor by the quotient, add the remainder, and you get the dividend back.',
      parts: [
        { sym: 'P(x)', means: 'the dividend: the polynomial being divided', tone: 'accent' },
        { sym: 'D(x)', means: 'the divisor: what you divide by', tone: 'warn' },
        { sym: 'Q(x)', means: 'the quotient: the result of the division', tone: 'ok' },
        { sym: 'R(x)', means: 'the remainder, of lower degree than D(x)', tone: 'bad' },
      ],
    },
    art: blockFig,
    alt: { title: 'Undo a multiplication', text: 'Division is multiplication run backward. If you multiply x plus 3 by some quotient and add a remainder, you get the dividend. So you can find the quotient one term at a time by asking what must be multiplied by x to produce the current leading term. Each answer fixes one more term of the quotient.' },
  },
  {
    kind: 'example',
    head: 'Long division by x + 3',
    body: 'Divide 2x³ + 3x² − 8x + 5 by x + 3. Repeat three moves: divide the leading terms, multiply the divisor by the result, and subtract. Then bring down the next term.',
    steps: {
      steps: [
        { tex: r`2x^{3} \div x = 2x^{2}`, text: 'Divide the leading term of the dividend by the leading term of the divisor to get the first quotient term.' },
        { tex: r`(2x^{3} + 3x^{2}) - (2x^{3} + 6x^{2}) = -3x^{2}`, text: 'Multiply the divisor by 2x squared and subtract, which removes the cubic term and leaves negative 3x squared.' },
        { tex: r`-3x^{2} \div x = -3x, \quad (-3x^{2} - 8x) - (-3x^{2} - 9x) = x`, text: 'Bring down negative 8x, divide the leading terms again, then multiply and subtract to leave a single x.' },
        { tex: r`x \div x = 1, \quad (x + 5) - (x + 3) = 2`, text: 'Bring down the 5, divide once more, and subtract to leave 2, which has a lower degree than the divisor.' },
      ],
      answer: r`2x^{2} - 3x + 1 + \frac{2}{x + 3}`,
    },
    art: longDivFig,
    alt: { title: 'Check by multiplying back', text: 'Multiply the divisor x plus 3 by the quotient 2x squared minus 3x plus 1. The products combine to 2x cubed plus 3x squared minus 8x plus 3. Adding the remainder 2 gives 2x cubed plus 3x squared minus 8x plus 5. That is the dividend, so the division is correct.' },
  },
  {
    kind: 'example',
    head: 'Another way: synthetic division',
    body: 'Divide 2x³ + 3x² − 8x + 5 by x + 3 again, using only the coefficients. The divisor x + 3 is x − (−3), so the number in the box is −3. Bring down, multiply, add, and repeat.',
    steps: {
      steps: [
        { tex: r`-3 \;\big|\; 2 \quad 3 \quad -8 \quad 5`, text: 'Write negative 3 in the box and list the coefficients of the dividend in order of falling powers.' },
        { tex: r`2 \;\to\; 2(-3) = -6 \;\to\; 3 + (-6) = -3`, text: 'Bring down the 2, multiply it by negative 3, and add the result to the next coefficient.' },
        { tex: r`-3(-3) = 9 \;\to\; -8 + 9 = 1`, text: 'Multiply the new bottom number by negative 3 and add it to the next coefficient in line.' },
        { tex: r`1(-3) = -3 \;\to\; 5 + (-3) = 2`, text: 'Repeat one last time; the final number in the bottom row is the remainder of the division.' },
      ],
      answer: r`2x^{2} - 3x + 1 \text{ remainder } 2`,
    },
    art: synthFig,
    alt: { title: 'Why the shortcut works', text: 'Synthetic division is long division with the letters left out. Because the divisor is x minus a number, each subtraction step only needs the coefficients. Using negative 3 and adding does the same job as using positive 3 and subtracting, so the signs take care of themselves. The columns keep track of which power each number belongs to.' },
  },
  {
    kind: 'concept',
    head: 'The remainder theorem and the factor theorem',
    body: 'REMAINDER THEOREM: when P(x) is divided by x − c, the remainder is P(c). FACTOR THEOREM: x − c is a factor of P(x) exactly when P(c) = 0. For P(x) = x³ − 3x² − x + 3, P(2) = −3 is a remainder, and P(3) = 0 shows that x − 3 is a factor.',
    why: 'Dividing by x − c gives P(x) = (x − c) × Q(x) + R, where R is a plain number because its degree must be below 1. Now put x = c. The bracket becomes zero and wipes out the whole first part, leaving P(c) = R. If R is zero, nothing is left over, so x − c divides evenly and is a factor.',
    formula: {
      tex: r`P(x) = (x - c)\,Q(x) + R \;\Longrightarrow\; P(c) = R`,
      note: 'Substituting c makes the bracket zero, so only the remainder survives.',
      parts: [
        { sym: 'c', means: 'the number that makes the divisor x − c equal zero', tone: 'accent' },
        { sym: 'R', means: 'the remainder, a single number', tone: 'warn' },
        { sym: 'P(c) = 0', means: 'no remainder, so x − c is a factor of P(x)', tone: 'ok' },
      ],
    },
    art: theoremFig,
    alt: { title: 'Zeros on the graph', text: 'On a graph, P of c is the height of the curve above the point c. The factor theorem says that x minus c is a factor exactly when that height is zero, which means the curve crosses or touches the x-axis there. So every x-intercept of the graph hands you one factor of the polynomial.' },
  },
  {
    kind: 'example',
    head: 'A remainder without dividing',
    body: 'Find the remainder when f(x) = x⁴ − 3x² + 2x − 5 is divided by x − 2. The remainder theorem says it equals f(2), so substitution replaces the whole division.',
    steps: {
      steps: [
        { tex: r`x - 2 = 0 \;\Rightarrow\; c = 2`, text: 'Find the number that makes the divisor zero, because that is the value to substitute into f.' },
        { tex: r`f(2) = 2^{4} - 3(2)^{2} + 2(2) - 5`, text: 'Replace every x in the polynomial with 2, keeping each power and each sign in place.' },
        { tex: r`16 - 12 + 4 - 5 = 3`, text: 'Work out the powers first, then the products, and then add and subtract from left to right.' },
      ],
      answer: r`\text{remainder} = f(2) = 3`,
    },
    art: quarticFig,
    alt: { title: 'Synthetic division with a zero', text: 'Enter the coefficients 1, 0, negative 3, 2 and negative 5, with a zero for the missing cube term. Using 2 in the box, the bottom row comes out as 1, 2, 1, 4 and finally 3. The last number is the remainder, so synthetic division agrees that the remainder is 3.' },
  },
  {
    kind: 'example',
    head: 'Word problem: the base of a box',
    body: 'A shipping box has volume V = x³ + 6x² + 11x + 6 cubic centimeters and height x + 1 centimeters. Picture it: volume is base area times height, so the base area is V ÷ (x + 1). Find the base area and the two side lengths of the base.',
    steps: {
      steps: [
        { tex: r`V(-1) = -1 + 6 - 11 + 6 = 0`, text: 'Check with the factor theorem that x plus 1 really is a factor, by substituting negative 1.' },
        { tex: r`-1 \;\big|\; 1 \quad 6 \quad 11 \quad 6 \;\to\; 1 \quad 5 \quad 6 \quad 0`, text: 'Divide by synthetic division with negative 1; the bottom row gives the quotient and a remainder of zero.' },
        { tex: r`x^{2} + 5x + 6 = (x + 2)(x + 3)`, text: 'Read the quotient as the base area, then factor it to find the two sides of the base.' },
      ],
      answer: r`\text{base area } x^{2} + 5x + 6,\ \text{sides } x + 2 \text{ and } x + 3`,
    },
    art: boxFig,
    alt: { title: 'Test with a number', text: 'Let x be 1. Then the volume is 1 plus 6 plus 11 plus 6, which is 24, and the height is 2. So the base area should be 12. The answer gives 1 plus 5 plus 6, which is 12, and the sides 3 and 4 also multiply to 12. The numbers agree.' },
  },
  {
    kind: 'protip',
    head: 'Hold every place with a zero',
    body: 'Before dividing, write the dividend in standard form and put a 0 in for any missing power. For x³ − 8 the coefficients are 1, 0, 0, −8, not 1, −8. The zeros keep each power in its own column, in long division and in synthetic division alike.',
    art: zerosSynthFig,
  },
  {
    kind: 'trap',
    head: 'The square of a sum is not the sum of the squares',
    body: 'It is tempting to write (x + 3)² = x² + 9. Check with x = 1: the left side is 4² = 16, but the right side is 1 + 9 = 10. The middle term 2ab = 6x is missing. The correct result is x² + 6x + 9.',
    compare: {
      cols: [
        { title: 'Wrong', tex: r`(x + 3)^{2} = x^{2} + 9`, lines: ['Squared each term only', 'x = 1 gives 16 on the left, 10 on the right'], tone: 'bad' },
        { title: 'Right', tex: r`(x + 3)^{2} = x^{2} + 6x + 9`, lines: ['Includes 2ab = 6x', 'x = 1 gives 16 on both sides'], tone: 'ok' },
      ],
    },
    art: trapSquareFig,
  },
  {
    kind: 'challenge',
    head: 'Extra credit: find k, then factor completely',
    body: 'The polynomial P(x) = x³ − 4x² + kx + 6 has x − 3 as a factor. Find the number k. Then write P(x) as a product of three linear factors.',
    steps: {
      steps: [
        { tex: r`P(3) = 27 - 36 + 3k + 6 = 3k - 3`, text: 'Substitute 3 for x, because the factor theorem says P of 3 must be zero when x minus 3 is a factor.' },
        { tex: r`3k - 3 = 0 \;\Rightarrow\; k = 1`, text: 'Set that expression equal to zero and solve the small linear equation for the unknown k.' },
        { tex: r`3 \;\big|\; 1 \quad -4 \quad 1 \quad 6 \;\to\; 1 \quad -1 \quad -2 \quad 0`, text: 'Divide x cubed minus 4x squared plus x plus 6 by x minus 3 using synthetic division.' },
        { tex: r`x^{2} - x - 2 = (x - 2)(x + 1)`, text: 'Factor the quadratic quotient by finding two numbers that multiply to negative 2 and add to negative 1.' },
      ],
      answer: r`k = 1, \quad P(x) = (x - 3)(x - 2)(x + 1)`,
    },
    art: cubicZerosFig,
  },
  {
    kind: 'summary',
    head: 'Polynomial arithmetic and division',
    body: 'Write polynomials in standard form and combine only like terms. Multiply every term by every term, and know the three special products. Divide with long division, or with synthetic division when the divisor is x − c. The remainder is P(c), and P(c) = 0 means x − c is a factor.',
    art: polyFlowFig,
  },
];

export const A2_SLIDES_U03_04: SlideBank = {
  'A2-3': U3,
  'A2-4': U4,
};
