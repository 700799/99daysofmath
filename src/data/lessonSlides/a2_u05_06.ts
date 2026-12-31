import type { LessonSlide, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, areaModel, arrow, art, axes, brace, circle, dot, flow, head, line, path, polygon, rect, rightTriangle, tape, text } from '../slideArt';

// Algebra 2 slide decks, units 05 and 06: polynomial functions (zeros and
// graphs) and radicals with rational exponents. Every figure draws the exact
// function or numbers its slide works with.

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const title = (s: string) => text(W / 2, 18, s, { size: 12, fill: VIO });
const soft = (c: string) => `${c}33`;
/** A tick and its number on the x-axis, nudged sideways (or above) so the curve does not run through it. */
const xmark = (ax: ReturnType<typeof axes>, v: number, dx = 0, above = false) =>
  line(ax.X(v), ax.Y(0) - 4, ax.X(v), ax.Y(0) + 4, INK, 1.6, undefined, 0.6) +
  text(ax.X(v) + dx, above ? ax.Y(0) - 9 : ax.Y(0) + 18, String(v).replace('-', '−'), { size: 11, op: 0.7 });

// ══════════════════════════ Unit 5 figures ══════════════════════════

/** A cubic with three zeros, its y-intercept and both ends named. */
const cubicStoryFig = (() => {
  const f = (x: number) => 0.5 * (x + 2) * (x - 1) * (x - 3);
  const ax = axes({ x: [-4, 5], y: [-8, 8] }, { pad: 36, xLabel: 'x', yLabel: 'y' });
  let b = title('Zeros and ends tell the story') + ax.body + ax.curve(f, AMB) + xmark(ax, -2, 12) + xmark(ax, 1, -10) + xmark(ax, 3, 12);
  for (const z of [-2, 1, 3]) b += dot(ax.X(z), ax.Y(0), 5.5, ROSE);
  b += dot(ax.X(0), ax.Y(3), 5, EMR) + text(ax.X(0) + 9, ax.Y(3) - 8, 'y-intercept 3', { size: 11, fill: EMR, anchor: 'start' });
  b += text(95, 215, 'falls left', { size: 11, fill: SKY, anchor: 'start' }) + text(325, 52, 'rises right', { size: 11, fill: SKY, anchor: 'end' });
  return art('The graph of a cubic that falls on the left and rises on the right, crossing the x-axis at negative 2, 1 and 3 and the y-axis at 3', b, 'f(x) = ½(x + 2)(x − 1)(x − 3): three zeros, one y-intercept, two ends.');
})();

/** y = (x − 2)(x + 1) with each factor pointing at its zero. */
const zerosFig = (() => {
  const ax = axes({ x: [-3, 4], y: [-3, 5] }, { ticks: { x: [1, 3], y: [-2, 2, 4] }, grid: true, pad: 36, xLabel: 'x', yLabel: 'y' });
  let b = title('f(x) = (x − 2)(x + 1)') + ax.body + ax.curve((x) => (x - 2) * (x + 1), AMB, 3);
  b += dot(ax.X(-1), ax.Y(0), 6, SKY) + dot(ax.X(2), ax.Y(0), 6, EMR);
  b += text(ax.X(-1) - 14, ax.Y(0) + 20, '−1', { size: 14, fill: SKY }) + text(ax.X(2) + 14, ax.Y(0) + 20, '2', { size: 14, fill: EMR });
  b += text(20, 206, 'x + 1 = 0 here', { size: 13, fill: SKY, anchor: 'start' }) + text(388, 206, 'x − 2 = 0 here', { size: 13, fill: EMR, anchor: 'end' });
  return art('The parabola y = (x − 2)(x + 1) crossing the x-axis at −1, where x + 1 is zero, and at 2, where x − 2 is zero', b, 'Each factor gives one zero, and each zero is a crossing point.');
})();

/** The four end-behavior cases, one small sketch each. */
const endsFig = (() => {
  let b = title('Four kinds of ends');
  const panel = (x: number, y: number, label: string, col: string, p: number[]) => {
    const [x0, y0, c1x, c1y, c2x, c2y, x1, y1] = p;
    return (
      rect(x, y, 170, 100, INK, 'none', 1.2, 8) +
      text(x + 85, y + 18, label, { size: 11, fill: col }) +
      path(`M ${x + x0} ${y + y0} C ${x + c1x} ${y + c1y} ${x + c2x} ${y + c2y} ${x + x1} ${y + y1}`, col, 2.8) +
      head(x + c1x, y + c1y, x + x0, y + y0, col, 2.4) +
      head(x + c2x, y + c2y, x + x1, y + y1, col, 2.4)
    );
  };
  b += panel(20, 30, 'even degree, a > 0', SKY, [35, 36, 60, 112, 110, 112, 135, 36]);
  b += panel(210, 30, 'even degree, a < 0', ROSE, [35, 92, 60, 16, 110, 16, 135, 92]);
  b += panel(20, 142, 'odd degree, a > 0', EMR, [30, 92, 70, 12, 100, 116, 140, 34]);
  b += panel(210, 142, 'odd degree, a < 0', AMB, [30, 34, 70, 116, 100, 12, 140, 92]);
  return art('Four small sketches of end behavior: even degree with positive leading coefficient has both ends up, even with negative has both ends down, odd with positive falls left and rises right, odd with negative rises left and falls right', b, 'Even degree: ends match. Odd degree: ends differ. The sign of a sets the right end.');
})();

/** Multiplicity 1, 2 and 3 at the same zero, side by side. */
const crossBounceFig = (() => {
  let b = title('What the graph does at x = 1');
  const tops = ['(x − 1)¹', '(x − 1)²', '(x − 1)³'];
  const bottoms = ['crosses', 'bounces', 'flattens, crosses'];
  const kinds = ['odd', 'even', 'odd'];
  const cols = [SKY, EMR, AMB];
  [72, 200, 328].forEach((cx, i) => {
    b += line(cx - 50, 130, cx + 50, 130, INK, 1.6);
    if (i === 0) b += path(`M ${cx - 40} 178 L ${cx + 40} 82`, cols[i], 2.8);
    if (i === 1) b += path(`M ${cx - 40} 70 Q ${cx} 190 ${cx + 40} 70`, cols[i], 2.8);
    if (i === 2) b += path(`M ${cx - 40} 190 C ${cx - 10} 130 ${cx + 10} 130 ${cx + 40} 70`, cols[i], 2.8);
    b += dot(cx, 130, 5, ROSE);
    b += text(cx, 52, tops[i], { size: 14, fill: cols[i] });
    b += text(cx, 220, bottoms[i], { size: 11 });
    b += text(cx, 240, kinds[i], { size: 11, fill: VIO });
  });
  return art('Three small graphs near the zero x equals 1. With exponent 1 the line crosses the axis, with exponent 2 the curve touches and bounces back, and with exponent 3 the curve flattens and then crosses', b, 'Odd multiplicity crosses. Even multiplicity bounces.');
})();

/** Where p and q come from in the rational root theorem. */
const candidatesFig = (() => {
  let b = title('Building the list of candidates');
  b += text(200, 62, '2x³ − 3x² − 8x + 12', { size: 18 });
  b += line(103, 70, 103, 96, SKY, 2) + text(103, 112, 'q divides 2', { size: 12, fill: SKY }) + text(103, 130, '1, 2', { size: 12, fill: SKY });
  b += line(292, 70, 292, 96, AMB, 2) + text(292, 112, 'p divides 12', { size: 12, fill: AMB }) + text(292, 130, '1, 2, 3, 4, 6, 12', { size: 12, fill: AMB });
  b += rect(40, 150, 320, 84, VIO, soft(VIO), 2, 10);
  b += text(200, 172, 'candidates p ÷ q', { size: 11, op: 0.75 });
  b += text(200, 196, '±1, ±2, ±3, ±4, ±6, ±12', { size: 14, fill: VIO });
  b += text(200, 220, '±1/2, ±3/2', { size: 14, fill: VIO });
  return art('The polynomial 2 x cubed minus 3 x squared minus 8 x plus 12, with the leading coefficient 2 giving q values 1 and 2, the constant 12 giving p values 1, 2, 3, 4, 6 and 12, and a box listing the sixteen candidates p over q', b, 'Every rational zero of this cubic must be one of these 16 numbers.');
})();

/** The real graph of −3x⁵ + 2x² − 7, to show its two ends. */
const quinticEndsFig = (() => {
  const f = (x: number) => -3 * x ** 5 + 2 * x ** 2 - 7;
  const ax = axes({ x: [-2, 2], y: [-60, 60] }, { ticks: { y: [-40, 40] }, pad: 36, xLabel: 'x', yLabel: 'y' });
  let b = title('f(x) = −3x⁵ + 2x² − 7') + ax.body + ax.curve(f, AMB) + xmark(ax, -1, 0, true) + xmark(ax, 1, 0, true);
  b += text(70, 56, 'rises on the left', { size: 11, fill: SKY, anchor: 'start' });
  b += text(340, 215, 'falls on the right', { size: 11, fill: ROSE, anchor: 'end' });
  b += text(300, 70, 'leading term −3x⁵', { size: 12, fill: VIO });
  return art('The graph of f of x equals negative 3 x to the fifth plus 2 x squared minus 7. It comes down from the top left and leaves at the bottom right', b, 'Odd degree, negative leading coefficient: up on the left, down on the right.');
})();

/** (x + 3)(x − 1)²: a crossing at −3 and a bounce at 1. */
const crossAndBounceGraphFig = (() => {
  const f = (x: number) => (x + 3) * (x - 1) ** 2;
  const ax = axes({ x: [-4.5, 3], y: [-6, 12] }, { pad: 36, xLabel: 'x', yLabel: 'y' });
  let b = title('f(x) = (x + 3)(x − 1)²') + ax.body + ax.curve(f, AMB) + xmark(ax, -3, 13) + xmark(ax, 1);
  b += dot(ax.X(-3), ax.Y(0), 5.5, SKY) + dot(ax.X(1), ax.Y(0), 5.5, EMR);
  b += dot(ax.X(0), ax.Y(3), 5, ROSE) + text(ax.X(0) + 9, ax.Y(3) - 8, '(0, 3)', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(ax.X(-3) + 9, ax.Y(0) + 40, 'crosses here', { size: 11, fill: SKY, anchor: 'start' });
  b += text(ax.X(1), ax.Y(0) + 40, 'bounces here', { size: 11, fill: EMR });
  return art('The graph of f of x equals x plus 3 times x minus 1 squared. It crosses the x-axis at negative 3, passes through 0, 3, and touches the x-axis at 1 before rising again', b, 'Multiplicity 1 at −3 crosses. Multiplicity 2 at 1 bounces.');
})();

/** Grouping x³ + 2x² − 9x − 18, laid out as a ladder. */
const groupingFig = (() => {
  let b = title('Group, then pull out the shared bracket');
  b += text(130, 54, 'x³ + 2x²', { size: 17 }) + text(270, 54, '− 9x − 18', { size: 17 });
  b += brace(80, 180, 68, 'x²(x + 2)', SKY, 13) + brace(220, 320, 68, '−9(x + 2)', AMB, 13);
  b += arrow(200, 98, 200, 120, INK, 2);
  b += text(200, 146, '(x + 2)(x² − 9)', { size: 16, fill: EMR });
  b += arrow(200, 158, 200, 180, INK, 2);
  b += text(200, 206, '(x + 2)(x − 3)(x + 3)', { size: 16, fill: VIO });
  b += text(200, 240, 'zeros: −2, 3, −3', { size: 12, op: 0.8 });
  return art('The four terms x cubed plus 2 x squared minus 9 x minus 18 split into two pairs. The pairs become x squared times x plus 2 and negative 9 times x plus 2, then x plus 2 times x squared minus 9, then three linear factors', b, 'Both pairs leave the same bracket, (x + 2). That is what makes grouping work.');
})();

/** x⁴ − 5x² + 4: a W-shaped graph with four zeros. */
const quarticFig = (() => {
  const f = (x: number) => x ** 4 - 5 * x ** 2 + 4;
  const ax = axes({ x: [-3, 3], y: [-4, 8] }, { pad: 36, xLabel: 'x', yLabel: 'y' });
  let b = title('y = x⁴ − 5x² + 4') + ax.body + ax.curve(f, AMB) + xmark(ax, -2, -13) + xmark(ax, -1, 13) + xmark(ax, 1, -11) + xmark(ax, 2, 11);
  for (const z of [-2, -1, 1, 2]) b += dot(ax.X(z), ax.Y(0), 5.5, ROSE);
  b += text(ax.X(0), 244, 'x² = 1 or x² = 4', { size: 11, fill: VIO });
  return art('The W-shaped graph of y equals x to the fourth minus 5 x squared plus 4, crossing the x-axis at negative 2, negative 1, 1 and 2', b, 'Two values of u = x² give four values of x.');
})();

/** Synthetic division of 2x³ − 3x² − 8x + 12 by (x − 2). */
const syntheticFig = (() => {
  let b = title('Testing x = 2 by synthetic division');
  b += text(240, 52, 'coefficients of f', { size: 11, op: 0.7 });
  b += text(90, 58, 'x = 2', { size: 11, fill: SKY });
  b += text(90, 82, '2', { size: 15, fill: SKY });
  b += line(118, 62, 118, 134, INK, 1.8) + line(118, 134, 362, 134, INK, 1.8);
  const xs = [150, 210, 270, 330];
  ['2', '−3', '−8', '12'].forEach((s, i) => { b += text(xs[i], 82, s, { size: 15 }); });
  ['4', '2', '−12'].forEach((s, i) => { b += text(xs[i + 1], 120, s, { size: 14, fill: SKY }); });
  ['2', '1', '−6'].forEach((s, i) => { b += text(xs[i], 160, s, { size: 15, fill: AMB }); });
  b += circle(330, 155, 13, EMR, soft(EMR), 2) + text(330, 160, '0', { size: 15, fill: EMR });
  b += text(190, 198, 'quotient: 2x² + x − 6', { size: 12, fill: AMB }) + text(330, 198, 'remainder 0', { size: 11, fill: EMR });
  b += text(200, 238, 'so f(x) = (x − 2)(2x² + x − 6)', { size: 13, fill: VIO });
  return art('A synthetic division layout. The test value 2 sits beside the coefficients 2, negative 3, negative 8 and 12. The bottom row is 2, 1, negative 6 and a remainder of 0', b, 'Remainder 0 means x = 2 is a zero. The bottom row holds the quotient.');
})();

/** The three zeros of 2x³ − 3x² − 8x + 12 on a number line with their factors. */
const zerosLineFig = (() => {
  const X = (v: number) => 200 + v * 55;
  let b = title('Same three zeros, found by grouping');
  b += arrow(200, 140, 378, 140, INK, 2) + arrow(200, 140, 22, 140, INK, 2);
  for (let v = -3; v <= 3; v++) b += line(X(v), 135, X(v), 145, INK, 1.5, undefined, 0.55) + text(X(v), 162, String(v).replace('-', '−'), { size: 11, op: 0.65 });
  b += dot(X(-2), 140, 6, ROSE) + dot(X(1.5), 140, 6, ROSE) + dot(X(2), 140, 6, ROSE);
  b += text(X(-2), 120, '−2', { size: 13, fill: ROSE }) + text(X(1.5), 120, '3/2', { size: 13, fill: ROSE }) + text(X(2), 120, '2', { size: 13, fill: ROSE });
  b += line(X(-2), 170, X(-2), 190, SKY, 1.4) + line(X(1.5), 148, 262, 190, AMB, 1.4) + line(X(2), 170, 330, 190, EMR, 1.4);
  b += text(X(-2), 206, '(x + 2)', { size: 12, fill: SKY }) + text(256, 206, '(2x − 3)', { size: 12, fill: AMB }) + text(334, 206, '(x − 2)', { size: 12, fill: EMR });
  return art('A number line from negative 3 to 3 with the zeros negative 2, three halves and 2 marked, each joined to its factor: x plus 2, 2 x minus 3 and x minus 2', b, 'Each factor of (2x − 3)(x − 2)(x + 2) gives one point on the axis.');
})();

/** −(x + 1)²(x − 2), the challenge sketch. */
const challengeSketchFig = (() => {
  const f = (x: number) => -((x + 1) ** 2) * (x - 2);
  const ax = axes({ x: [-3, 4], y: [-6, 8] }, { pad: 36, xLabel: 'x', yLabel: 'y' });
  let b = title('f(x) = −x³ + 3x + 2') + ax.body + ax.curve(f, AMB) + xmark(ax, -1) + xmark(ax, 2, -11);
  b += dot(ax.X(-1), ax.Y(0), 5.5, EMR) + dot(ax.X(2), ax.Y(0), 5.5, SKY);
  b += dot(ax.X(0), ax.Y(2), 5, ROSE) + text(ax.X(0) - 9, ax.Y(2) - 8, '(0, 2)', { size: 11, fill: ROSE, anchor: 'end' });
  b += text(ax.X(-1), ax.Y(0) + 40, 'bounce', { size: 11, fill: EMR });
  b += text(ax.X(2) - 10, ax.Y(0) + 40, 'cross', { size: 11, fill: SKY, anchor: 'end' });
  b += text(80, 50, 'rises left', { size: 11, fill: VIO, anchor: 'start' }) + text(318, 216, 'falls right', { size: 11, fill: VIO, anchor: 'start' });
  return art('The graph of f of x equals negative x cubed plus 3 x plus 2. It comes down from the top left, touches the x-axis at negative 1, passes through 0, 2, crosses the x-axis at 2 and falls to the bottom right', b, 'Ends, zeros, cross or bounce, y-intercept: four facts fix the sketch.');
})();

// ══════════════════════════ Unit 6 figures ══════════════════════════

/** A square of area 49 and a cube of volume 64. */
const squareCubeFig = (() => {
  let b = title('Roots undo powers');
  b += rect(50, 60, 110, 110, SKY, soft(SKY), 2.4, 2) + text(105, 120, 'area 49', { size: 14, fill: SKY });
  b += text(105, 196, 'side = √49 = 7', { size: 12 });
  b += polygon([[240, 80], [268, 54], [358, 54], [330, 80]], AMB, soft(AMB), 2.2) + polygon([[330, 80], [358, 54], [358, 144], [330, 170]], AMB, soft(AMB), 2.2);
  b += rect(240, 80, 90, 90, AMB, soft(AMB), 2.4, 2) + text(285, 130, 'volume 64', { size: 13, fill: AMB });
  b += text(295, 196, 'edge = ∛64 = 4', { size: 12 });
  b += text(200, 236, 'a root asks: which number was raised?', { size: 11, op: 0.75 });
  return art('A square with area 49 whose side is the square root of 49, which is 7, beside a cube with volume 64 whose edge is the cube root of 64, which is 4', b, 'A square root finds a side from an area. A cube root finds an edge from a volume.');
})();

/** Why an even power gives two roots and an odd power gives one. */
const twoRootsOneRootFig = (() => {
  let b = title('How many real roots?');
  // left: y = x², hit twice by y = 9
  const LX = (x: number) => 105 + x * 22;
  const LY = (y: number) => 190 - y * 12;
  b += line(25, 190, 185, 190, INK, 1.6) + line(105, 56, 105, 196, INK, 1.6);
  let d = '';
  for (let i = 0; i <= 66; i++) { const x = -3.3 + i * 0.1; d += `${i ? ' L' : 'M'} ${n1(LX(x))} ${n1(LY(x * x))}`; }
  b += path(d, SKY, 2.6);
  b += line(25, LY(9), 185, LY(9), ROSE, 1.8, '6 5') + text(70, LY(9) - 8, 'y = 9', { size: 11, fill: ROSE });
  for (const z of [-3, 3]) b += line(LX(z), LY(9), LX(z), 190, ROSE, 1.4, '3 4') + dot(LX(z), LY(9), 4.5, ROSE) + text(LX(z), 208, String(z).replace('-', '−'), { size: 11, fill: ROSE });
  b += text(105, 240, 'x² = 9 has two roots', { size: 11, fill: SKY });
  // right: y = x³, hit once by y = −8
  const RX = (x: number) => 305 + x * 30;
  const RY = (y: number) => 130 - y * 9;
  b += line(225, 130, 385, 130, INK, 1.6) + line(305, 44, 305, 216, INK, 1.6);
  d = '';
  for (let i = 0; i <= 42; i++) { const x = -2.1 + i * 0.1; d += `${i ? ' L' : 'M'} ${n1(RX(x))} ${n1(RY(x ** 3))}`; }
  b += path(d, AMB, 2.6);
  b += line(225, RY(-8), 385, RY(-8), ROSE, 1.8, '6 5') + text(350, RY(-8) - 8, 'y = −8', { size: 11, fill: ROSE });
  b += line(RX(-2), RY(-8), RX(-2), 130, ROSE, 1.4, '3 4') + dot(RX(-2), RY(-8), 4.5, ROSE) + text(RX(-2), 122, '−2', { size: 11, fill: ROSE });
  b += text(305, 240, 'x³ = −8 has one root', { size: 11, fill: AMB });
  return art('On the left the parabola y equals x squared is cut by the line y equals 9 at two points, x equals negative 3 and 3. On the right the cubic y equals x cubed is cut by the line y equals negative 8 at one point, x equals negative 2', b, 'A level line meets x² twice, once (at 0) or never, but meets x³ exactly once.');
})();

/** The prime factors of 72: pairs leave the square root, the single stays. */
const pairsFig = (() => {
  let b = title('Pairs leave the square root');
  b += text(200, 48, '72 = 2 × 2 × 3 × 3 × 2', { size: 13 });
  const chip = (x: number, s: string, c: string) => circle(x, 90, 16, c, soft(c), 2) + text(x, 95, s, { size: 15, fill: c });
  b += chip(80, '2', SKY) + chip(124, '2', SKY) + chip(190, '3', EMR) + chip(234, '3', EMR) + chip(310, '2', ROSE);
  b += rect(58, 68, 88, 44, SKY, 'none', 1.6, 22) + rect(168, 68, 88, 44, EMR, 'none', 1.6, 22);
  b += arrow(102, 116, 102, 148, SKY, 2) + arrow(212, 116, 212, 148, EMR, 2) + arrow(310, 110, 310, 148, ROSE, 2);
  b += text(102, 172, '2', { size: 18, fill: SKY }) + text(212, 172, '3', { size: 18, fill: EMR }) + text(310, 172, '√2', { size: 18, fill: ROSE });
  b += text(102, 192, 'one comes out', { size: 10, op: 0.75 }) + text(212, 192, 'one comes out', { size: 10, op: 0.75 }) + text(310, 192, 'stays inside', { size: 10, op: 0.75 });
  b += text(200, 232, '√72 = 2 × 3 × √2 = 6√2', { size: 15, fill: VIO });
  return art('The prime factors of 72 drawn as five circles: a pair of twos, a pair of threes and a single two. Each pair sends one number outside the root and the single two stays inside, giving 6 root 2', b, 'Under a square root, every pair of equal factors comes out as one.');
})();

/** Two equal multiplying hops from 1 to 9: each one is 9^(1/2). */
const hopsFig = (() => {
  let b = title('Half the exponent, half the trip');
  b += line(40, 150, 360, 150, INK, 1.6);
  b += path('M 70 142 Q 135 70 200 142', AMB, 2.6) + head(170, 110, 200, 142, AMB, 2.4);
  b += path('M 200 142 Q 265 70 330 142', SKY, 2.6) + head(300, 110, 330, 142, SKY, 2.4);
  b += dot(70, 150, 6, INK) + dot(200, 150, 6, EMR) + dot(330, 150, 6, INK);
  b += text(70, 176, '1', { size: 15 }) + text(200, 176, '3', { size: 15, fill: EMR }) + text(330, 176, '9', { size: 15 });
  b += text(135, 92, '× 9^(1/2)', { size: 13, fill: AMB }) + text(265, 92, '× 9^(1/2)', { size: 13, fill: SKY });
  b += text(135, 130, '× 3', { size: 11, op: 0.75 }) + text(265, 130, '× 3', { size: 11, op: 0.75 });
  b += text(200, 214, '9^(1/2) × 9^(1/2) = 9¹ = 9', { size: 14, fill: VIO });
  b += text(200, 238, 'so 9^(1/2) = 3 = √9', { size: 13, fill: EMR });
  return art('A line with the points 1, 3 and 9. Two equal hops, each multiplying by 9 to the one half, carry 1 to 3 and then 3 to 9, so 9 to the one half equals 3', b, 'Two equal multiplying steps that make ×9 must each be ×3.');
})();

/** √2 + √3 and √5 as different points on a number line. */
const unlikeSumFig = (() => {
  const X = (v: number) => 40 + v * 80;
  let b = title('Unlike radicals do not merge');
  b += arrow(200, 130, 384, 130, INK, 2) + line(30, 130, 200, 130, INK, 2);
  for (let v = 0; v <= 4; v++) b += line(X(v), 125, X(v), 135, INK, 1.5, undefined, 0.55) + text(X(v), 152, String(v), { size: 11, op: 0.65 });
  const r2 = Math.SQRT2, r3 = Math.sqrt(3), r5 = Math.sqrt(5);
  b += dot(X(r2), 130, 5, SKY) + dot(X(r3), 130, 5, SKY) + dot(X(r5), 130, 6, ROSE) + dot(X(r2 + r3), 130, 6, EMR);
  b += text(X(r2), 110, '√2', { size: 13, fill: SKY }) + text(X(r3), 110, '√3', { size: 13, fill: SKY });
  b += text(X(r5), 110, '√5', { size: 13, fill: ROSE }) + text(X(r2 + r3), 110, '√2 + √3', { size: 13, fill: EMR });
  b += text(X(r5), 186, '≈ 2.24', { size: 11, fill: ROSE }) + text(X(r2 + r3), 186, '≈ 3.15', { size: 11, fill: EMR });
  b += text(200, 228, '√2 + √3 is not √(2 + 3)', { size: 13, fill: VIO });
  return art('A number line from 0 to 4. The points root 2 and root 3 are marked, root 5 sits near 2.24, and the sum root 2 plus root 3 sits farther right near 3.15', b, 'The sum lands at about 3.15, far from √5 at about 2.24.');
})();

/** 1/2 + 1/3 = 5/6 on a bar cut into sixths. */
const sixthsFig = (() => {
  let b = title('Add the exponents in sixths');
  for (let i = 0; i < 6; i++) {
    const c = i < 3 ? AMB : i < 5 ? SKY : INK;
    b += rect(50 + i * 50, 100, 50, 44, c, i < 5 ? soft(c) : 'none', 2, 2);
  }
  b += text(125, 88, '1/2 = 3/6', { size: 12, fill: AMB }) + text(250, 88, '1/3 = 2/6', { size: 12, fill: SKY });
  b += brace(50, 300, 162, '5/6 in all', EMR, 12);
  b += text(200, 226, 'x^(1/2) × x^(1/3) = x^(5/6)', { size: 14, fill: VIO });
  return art('A bar cut into six equal cells. Three cells are shaded for one half and two more for one third, so five of the six cells are shaded', b, 'Three sixths and two sixths make five sixths.');
})();

// ══════════════════════════ Unit 5 deck ══════════════════════════

const A2_5: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'What does a polynomial graph look like?',
    body: 'You can predict the graph of a polynomial without plotting dozens of points. Read where its ends go, find where it meets the x-axis, and decide whether it crosses or bounces there. Then sketch it.',
    art: cubicStoryFig,
  },
  {
    kind: 'concept',
    head: 'End behavior: the leading term decides',
    body: 'END BEHAVIOR is where the graph heads far to the left and far to the right. Only the leading term matters. Even degree: both ends go the same way. Odd degree: opposite ways. If the leading coefficient a is positive, the right end rises.',
    why: 'When x is huge, the highest power is far bigger than every other term put together. For x = 100, x⁴ is 100 times x³ and 10,000 times x². So the lower terms change the output by only a tiny share, and the leading term alone sets the sign of the output at both ends.',
    formula: {
      tex: 'f(x) = a_n x^{n} + \\dots + a_1 x + a_0',
      note: 'Far from the origin, f(x) behaves like its leading term alone.',
      parts: [
        { sym: 'a_n', means: 'the leading coefficient: its sign sets the right end', tone: 'accent' },
        { sym: 'n', means: 'the degree: even means matching ends, odd means opposite ends', tone: 'ok' },
        { sym: 'a_0', means: 'the constant term, which is also the y-intercept', tone: 'plain' },
      ],
    },
    art: endsFig,
    alt: { title: 'Plug in a big number', text: 'Test the leading term with x = 10 and x = −10. For −2x⁴ both inputs give −20 000, so both ends are far below the axis. For 3x³ you get 3 000 and −3 000, so the right end is high and the left end is low. Two quick substitutions replace the whole rule.' },
  },
  {
    kind: 'concept',
    head: 'Zeros, factors and x-intercepts',
    art: zerosFig,
    body: 'A ZERO of f is an input c with f(c) = 0. The number c is a zero exactly when (x − c) is a factor. On the graph, each real zero is a point where the curve meets the x-axis.',
    why: 'A product is 0 only when one of its factors is 0. If f(x) = (x − 2)(x + 1), then putting x = 2 makes the first factor 0 and wipes out the whole product. No other input can give 0 unless it makes some factor 0, so the factors list every zero.',
    table: {
      head: ['Factor', 'Zero', 'x-intercept'],
      rows: [
        ['(x − 2)', '2', '(2, 0)'],
        ['(x + 1)', '−1', '(−1, 0)'],
        ['(2x − 3)', '3/2', '(3/2, 0)'],
      ],
      note: 'Set the factor equal to 0 and solve for x.',
    },
    alt: { title: 'Run it backward', text: 'Start from the zeros you want and build the polynomial. Zeros at 2 and at −1 need the factors x − 2 and x + 1, so one such polynomial is their product, x² − x − 2. Multiplying by any nonzero number keeps the same zeros. Going from zeros to factors is the same link read in the other direction.' },
  },
  {
    kind: 'concept',
    head: 'Multiplicity: cross or bounce',
    body: 'The MULTIPLICITY of a zero is how many times its factor appears. In (x + 3)(x − 1)², the zero −3 has multiplicity 1 and the zero 1 has multiplicity 2. Odd multiplicity crosses the axis. Even multiplicity touches it and turns back.',
    why: 'Near x = 1 the factor (x − 1) is negative on the left and positive on the right. An odd power keeps that sign change, so the output changes sign and the graph must cross. An even power is never negative, so the output keeps one sign on both sides and the graph only touches.',
    art: crossBounceFig,
    compare: {
      cols: [
        { title: 'Odd multiplicity', tex: '(x-1)^{1},\\ (x-1)^{3}', lines: ['The sign of f changes', 'The graph crosses the axis'], tone: 'accent' },
        { title: 'Even multiplicity', tex: '(x-1)^{2},\\ (x-1)^{4}', lines: ['The sign of f stays the same', 'The graph bounces off the axis'], tone: 'ok' },
      ],
      note: 'Read the multiplicity from the exponent on the factor.',
    },
    alt: { title: 'Check a point each side', text: 'Take f(x) = (x − 1)² and try inputs just beside the zero. At 0.9 the output is 0.01 and at 1.1 it is also 0.01. Both are positive, so the curve comes down, touches zero and goes back up. Do the same with x − 1 and you get −0.1 and 0.1, a change of sign, which is a crossing.' },
  },
  {
    kind: 'concept',
    head: 'The rational root theorem',
    body: 'The RATIONAL ROOT THEOREM gives a short list of numbers to test. If the coefficients are integers, every rational zero is p ÷ q or its negative, where p divides the constant term and q divides the leading coefficient.',
    why: 'Suppose the fraction p/q in lowest terms is a zero. Substitute it and multiply through by q cubed. Every term except the last then contains p, so p must divide the constant term times a power of q. Since p shares no factor with q, it divides the constant term. The same argument from the other end shows q divides the leading coefficient.',
    formula: {
      tex: 'x = \\pm\\frac{p}{q}',
      note: 'The theorem lists candidates. Testing decides which ones really are zeros.',
      parts: [
        { sym: 'p', means: 'a whole number that divides the constant term', tone: 'warn' },
        { sym: 'q', means: 'a whole number that divides the leading coefficient', tone: 'accent' },
        { sym: '\\pm', means: 'try both the positive and the negative value', tone: 'plain' },
      ],
    },
    art: candidatesFig,
    alt: { title: 'Think of the factored form', text: 'If 2x − 3 is a factor, then multiplying out all the factors must rebuild the polynomial. The x-coefficients of the factors multiply to the leading coefficient, so 2 divides it. The constants of the factors multiply to the constant term, so 3 divides it. The zero of 2x − 3 is 3 over 2: a divisor of the constant over a divisor of the leading coefficient.' },
  },
  {
    kind: 'example',
    head: 'Base case: end behavior of −3x⁵ + 2x² − 7',
    body: 'Describe the ends of f(x) = −3x⁵ + 2x² − 7. Find the leading term first. Then ask two questions: is the degree even or odd, and is the leading coefficient positive or negative?',
    steps: {
      steps: [
        { tex: '-3x^{5}', text: 'Pick out the leading term, because the highest power outgrows all the other terms.' },
        { tex: 'n = 5 \\text{ (odd)}', text: 'The degree is odd, so the two ends of the graph go in opposite directions.' },
        { tex: 'a_n = -3 < 0', text: 'The leading coefficient is negative, so the right end falls as x grows large.' },
        { tex: 'x \\to -\\infty:\\ f(x) \\to \\infty', text: 'The left end must do the opposite of the right end, so it rises.' },
      ],
      answer: '\\text{rises on the left, falls on the right}',
    },
    art: quinticEndsFig,
    alt: { title: 'Test two large inputs', text: 'Put x = 10 into the leading term: −3 times 100 000 is −300 000, far below the axis, so the right end falls. Put x = −10: an odd power keeps the minus sign, so you get −3 times −100 000, which is 300 000. The left end is far above the axis, so it rises.' },
  },
  {
    kind: 'example',
    head: 'Zeros and multiplicity of (x + 3)(x − 1)²',
    body: 'Find the zeros of f(x) = (x + 3)(x − 1)² and say what the graph does at each. The polynomial is already factored, so read each zero from its factor and the multiplicity from the exponent.',
    steps: {
      steps: [
        { tex: 'x+3=0 \\Rightarrow x=-3', text: 'Set the first factor equal to zero, because a zero factor makes the whole product zero.' },
        { tex: '(x-1)^{2}=0 \\Rightarrow x=1', text: 'Set the squared factor equal to zero to find the second zero of the function.' },
        { tex: '-3:\\ \\text{multiplicity } 1', text: 'The factor appears once, an odd count, so the graph crosses the axis at −3.' },
        { tex: '1:\\ \\text{multiplicity } 2', text: 'The factor appears twice, an even count, so the graph bounces off the axis at 1.' },
      ],
      answer: 'x=-3 \\text{ (cross)},\\quad x=1 \\text{ (bounce)}',
    },
    art: crossAndBounceGraphFig,
    alt: { title: 'Use a sign chart', text: 'Pick one test input in each region. At −4 the output is −1 times 25, which is negative. At 0 it is 3 times 1, positive. At 2 it is 5 times 1, positive. The sign changes at −3, so the graph crosses there. It stays positive on both sides of 1, so the graph only touches the axis there.' },
  },
  {
    kind: 'example',
    head: 'Factor by grouping: x³ + 2x² − 9x − 18',
    body: 'Find the zeros of f(x) = x³ + 2x² − 9x − 18. Four terms are a signal to try grouping. Factor the first pair and the last pair separately, and look for the same bracket in both.',
    steps: {
      steps: [
        { tex: '(x^{3}+2x^{2})+(-9x-18)', text: 'Split the four terms into two pairs so each pair has its own common factor.' },
        { tex: 'x^{2}(x+2)-9(x+2)', text: 'Factor x² from the first pair and −9 from the second, which leaves matching brackets.' },
        { tex: '(x+2)(x^{2}-9)', text: 'The bracket (x + 2) is common to both parts, so factor it out in front.' },
        { tex: '(x+2)(x-3)(x+3)', text: 'The second factor is a difference of squares, so it splits into two linear factors.' },
      ],
      answer: 'x=-2,\\ 3,\\ -3',
    },
    art: groupingFig,
    alt: { title: 'Rational root theorem instead', text: 'The constant is −18 and the leading coefficient is 1, so try divisors of 18. Testing 3 gives 27 + 18 − 27 − 18, which is 0, so x − 3 is a factor. Dividing leaves x² + 5x + 6, which factors as x + 2 times x + 3. The same three zeros appear: 3, −2 and −3.' },
  },
  {
    kind: 'example',
    head: 'A difference of cubes: 8x³ − 27',
    body: 'Factor 8x³ − 27 and find its real zeros. Both terms are perfect cubes: 8x³ = (2x)³ and 27 = 3³. Use the cube pattern with a = 2x and b = 3.',
    formula: {
      tex: 'a^{3} \\pm b^{3} = (a \\pm b)(a^{2} \\mp ab + b^{2})',
      note: 'The first sign matches the original. The middle sign is the opposite. The last sign is always plus.',
      parts: [
        { sym: 'a', means: 'the cube root of the first term, here 2x', tone: 'accent' },
        { sym: 'b', means: 'the cube root of the second term, here 3', tone: 'ok' },
        { sym: '\\mp', means: 'the opposite sign to the one between the cubes', tone: 'warn' },
      ],
    },
    steps: {
      steps: [
        { tex: '8x^{3}=(2x)^{3},\\quad 27=3^{3}', text: 'Write each term as a cube so that a and b can be read off.' },
        { tex: '(2x-3)\\big((2x)^{2}+(2x)(3)+3^{2}\\big)', text: 'Substitute a = 2x and b = 3 into the difference of cubes pattern.' },
        { tex: '(2x-3)(4x^{2}+6x+9)', text: 'Simplify each term in the second bracket to finish the factored form.' },
        { tex: '6^{2}-4(4)(9)=-108<0', text: 'The discriminant of the quadratic is negative, so it gives no more real zeros.' },
      ],
      answer: '(2x-3)(4x^{2}+6x+9),\\quad \\text{one real zero } x=\\tfrac{3}{2}',
    },
    alt: { title: 'Find the zero, then divide', text: 'Solve 8x³ = 27 directly: x³ is 27 over 8, so x is 3 over 2. That means 2x − 3 is a factor. Divide 8x³ − 27 by 2x − 3 with long division and the quotient is 4x² + 6x + 9. You reach the same factored form without remembering the pattern.' },
  },
  {
    kind: 'example',
    head: 'Quadratic form: x⁴ − 5x² + 4 = 0',
    body: 'Solve x⁴ − 5x² + 4 = 0. The powers are 4, 2 and 0: each is double a power in a quadratic. Let u = x². Then x⁴ = u², and the equation becomes a quadratic in u.',
    steps: {
      steps: [
        { tex: 'u^{2}-5u+4=0', text: 'Replace x² with u so the equation becomes an ordinary quadratic to factor.' },
        { tex: '(u-1)(u-4)=0', text: 'Factor the quadratic by finding two numbers that multiply to 4 and add to −5.' },
        { tex: 'x^{2}=1 \\quad\\text{or}\\quad x^{2}=4', text: 'Put x² back in place of u, because the question asks for x, not u.' },
        { tex: 'x=\\pm 1,\\quad x=\\pm 2', text: 'Take both square roots of each value, since a positive number has two roots.' },
      ],
      answer: 'x=-2,\\ -1,\\ 1,\\ 2',
    },
    art: quarticFig,
    alt: { title: 'Factor without substituting', text: 'Factor the expression directly as x² − 1 times x² − 4, checking that the product gives the middle term −5x². Each bracket is a difference of squares, so the full factoring is x − 1, x + 1, x − 2 and x + 2 multiplied together. Four linear factors give the four zeros at once.' },
  },
  {
    kind: 'example',
    head: 'Rational root theorem: 2x³ − 3x² − 8x + 12',
    body: 'Find every zero of f(x) = 2x³ − 3x² − 8x + 12. List the candidates p ÷ q, test them, and divide out the first zero you find. The quotient is a quadratic, which you already know how to factor.',
    steps: {
      steps: [
        { tex: '\\pm 1,\\pm 2,\\pm 3,\\pm 4,\\pm 6,\\pm 12,\\pm\\tfrac12,\\pm\\tfrac32', text: 'List divisors of 12 over divisors of 2, since every rational zero has that form.' },
        { tex: 'f(1)=2-3-8+12=3 \\ne 0', text: 'Test the simplest candidate first; the output is not zero, so 1 is not a zero.' },
        { tex: 'f(2)=16-12-16+12=0', text: 'Test the next candidate; the output is zero, so (x − 2) is a factor.' },
        { tex: 'f(x)=(x-2)(2x^{2}+x-6)', text: 'Divide by (x − 2) with synthetic division to find the remaining quadratic factor.' },
        { tex: '(x-2)(2x-3)(x+2)', text: 'Factor the quadratic, then set each factor to zero to read all three zeros.' },
      ],
      answer: 'x=-2,\\ \\tfrac{3}{2},\\ 2',
    },
    art: syntheticFig,
    alt: { title: 'Test by substitution only', text: 'You can skip the division and keep testing candidates. Trying −2 gives −16 − 12 + 16 + 12, which is 0. Trying 3 over 2 gives 6.75 − 6.75 − 12 + 12, which is also 0. A cubic has at most three zeros, so once 2, −2 and 3 over 2 all work, the list is complete.' },
  },
  {
    kind: 'example',
    head: 'Another way: group the same cubic',
    body: 'The cubic 2x³ − 3x² − 8x + 12 has four terms, so grouping is worth a try before testing candidates. Here it works, and it is faster than the theorem.',
    steps: {
      steps: [
        { tex: '(2x^{3}-3x^{2})+(-8x+12)', text: 'Split the four terms into two pairs and look for a factor in each.' },
        { tex: 'x^{2}(2x-3)-4(2x-3)', text: 'Factor x² from the first pair and −4 from the second to get matching brackets.' },
        { tex: '(2x-3)(x^{2}-4)', text: 'Take out the shared bracket (2x − 3), leaving a difference of squares behind.' },
        { tex: '(2x-3)(x-2)(x+2)', text: 'Split the difference of squares, giving the same three factors as the theorem did.' },
      ],
      answer: 'x=-2,\\ \\tfrac{3}{2},\\ 2',
    },
    art: zerosLineFig,
    alt: { title: 'Read the zeros from a table', text: 'Make a table of outputs for whole-number inputs from −3 to 3. The outputs are −45, 0, 15, 12, 3, 0 and 15. Zeros show at −2 and at 2. Between 1 and 2 the curve dips just below the axis before returning to zero at 2, so a third zero sits between them. Testing 1.5 gives 0 and confirms it.' },
  },
  {
    kind: 'protip',
    head: 'Sketch any polynomial in four moves',
    body: 'First mark the end behavior from the leading term. Second, factor and plot the zeros. Third, decide cross or bounce at each zero from its multiplicity. Fourth, plot the y-intercept f(0) and join everything with one smooth curve.',
    art: flow(
      [{ label: '1. Ends: degree and sign' }, { label: '2. Zeros: factor' }, { label: '3. Cross or bounce' }, { label: '4. y-intercept, then draw' }],
      { title: 'The sketching checklist', alt: 'A flow of four steps for sketching a polynomial: find the ends, find the zeros, decide cross or bounce, then plot the y-intercept and draw', caption: 'Four facts are enough for an honest sketch.' },
    ),
  },
  {
    kind: 'trap',
    head: 'A bounce is not a crossing',
    body: 'It is tempting to make the graph cross at every zero. For f(x) = (x + 3)(x − 1)², the output is positive just left of 1 and just right of 1. So the curve touches the axis and turns back up.',
    compare: {
      cols: [
        { title: 'Wrong sketch', lines: ['Crosses at −3', 'Crosses at 1', 'Negative for x > 1'], tone: 'bad' },
        { title: 'Right sketch', lines: ['Crosses at −3', 'Bounces at 1', 'Positive for x > 1'], tone: 'ok' },
      ],
      note: 'Check with one input: f(2) = 5 × 1 = 5, which is positive.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: sketch f(x) = −x³ + 3x + 2',
    body: 'Nothing is factored for you. Use the rational root theorem to find a zero, factor completely, and then use all four sketching moves.',
    steps: {
      steps: [
        { tex: 'f(-1)=1-3+2=0', text: 'Candidates are ±1 and ±2; testing −1 gives zero, so (x + 1) is a factor.' },
        { tex: 'f(x)=-(x+1)(x^{2}-x-2)', text: 'Divide by (x + 1) and pull out the minus sign to leave a simple quadratic.' },
        { tex: 'f(x)=-(x+1)^{2}(x-2)', text: 'Factor the quadratic as (x − 2)(x + 1), so the factor (x + 1) appears twice.' },
        { tex: 'x=-1 \\text{ bounce},\\quad x=2 \\text{ cross}', text: 'Multiplicity 2 means a bounce at −1, and multiplicity 1 means a crossing at 2.' },
        { tex: '-x^{3}:\\ \\text{up left, down right}', text: 'Odd degree with a negative leading coefficient makes the left end rise and the right end fall.' },
        { tex: 'f(0)=2', text: 'The y-intercept is the constant term, which gives one more point to steer the curve.' },
      ],
      answer: 'f(x)=-(x+1)^{2}(x-2)',
    },
    art: challengeSketchFig,
  },
  {
    kind: 'summary',
    head: 'Polynomial graphs on one page',
    body: 'The leading term sets the ends. Factors give the zeros, and multiplicity says cross or bounce. Grouping, the cube patterns, quadratic form and the rational root theorem are the tools that find the factors.',
    table: {
      head: ['Clue', 'What it tells you'],
      rows: [
        ['Even degree', 'Both ends go the same way'],
        ['Odd degree', 'The ends go opposite ways'],
        ['Leading coefficient > 0', 'The right end rises'],
        ['Odd multiplicity', 'The graph crosses the axis'],
        ['Even multiplicity', 'The graph bounces off the axis'],
        ['p ÷ q', 'The possible rational zeros'],
      ],
    },
  },
];

// ══════════════════════════ Unit 6 deck ══════════════════════════

const A2_6: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Roots undo powers',
    body: 'A square of area 49 has side 7, because 7² = 49. A cube of volume 64 has edge 4, because 4³ = 64. A root runs a power backward. You will simplify roots and write them as fractional exponents.',
    art: squareCubeFig,
  },
  {
    kind: 'concept',
    head: 'The nth root',
    body: 'The NTH ROOT of a is the number b with bⁿ = a. The small n is the INDEX. Odd roots always exist: ∛(−8) = −2. An even root of a negative number is not real, and √9 means only the positive root, 3.',
    why: 'Squaring, or any even power, turns both 3 and −3 into the same positive number, so two inputs share one output and no real input reaches a negative one. Cubing, or any odd power, keeps the sign, so every output comes from exactly one input and the root is never in doubt.',
    formula: {
      tex: '\\sqrt[n]{a} = b \\iff b^{n} = a',
      note: 'For even n, a must be at least 0 and b is the root that is not negative.',
      parts: [
        { sym: 'n', means: 'the index: which root is being taken', tone: 'accent' },
        { sym: 'a', means: 'the radicand: the number under the radical sign', tone: 'warn' },
        { sym: 'b', means: 'the root: the number whose nth power is a', tone: 'ok' },
      ],
    },
    art: twoRootsOneRootFig,
    alt: { title: 'Ask a multiplication question', text: 'Read the cube root of 125 as a question: what number, used as a factor three times, makes 125? Five times five times five is 125, so the answer is 5. For the fourth root of 81, ask what number used four times makes 81. Three works, since 3 times 3 times 3 times 3 is 81.' },
  },
  {
    kind: 'concept',
    head: 'Simplifying with the product rule',
    body: 'A root of a product is the product of the roots. To simplify, split off the largest perfect nth power and take its root. So √72 = √36 × √2 = 6√2. A radical is simplified when no perfect nth power is left inside.',
    why: 'Check by squaring. The square of √a × √b is √a × √a × √b × √b, which is a × b. So √a × √b is a number that is not negative and whose square is ab, and that is exactly what √(ab) means. The same check with n factors works for any index.',
    formula: {
      tex: '\\sqrt[n]{ab} = \\sqrt[n]{a}\\cdot\\sqrt[n]{b}',
      note: 'Works for multiplying and dividing, never for adding. For even n, a and b must not be negative.',
      parts: [
        { sym: 'a', means: 'choose this to be the largest perfect nth power', tone: 'accent' },
        { sym: 'b', means: 'what is left over, which stays under the radical', tone: 'warn' },
      ],
    },
    art: pairsFig,
    alt: { title: 'Use prime factors', text: 'Break 72 into primes: 2, 2, 2, 3, 3. A square root lets each matching pair leave as a single number. The pair of twos sends out one 2 and the pair of threes sends out one 3. The lonely 2 stays inside. Outside you have 2 times 3, so the result is 6 root 2.' },
  },
  {
    kind: 'concept',
    head: 'Rational exponents',
    body: 'A fractional exponent is a root. The bottom of the fraction is which root, and the top is the power. So 9^(1/2) = √9 = 3, and 27^(2/3) = (∛27)² = 3² = 9. The usual exponent rules still hold.',
    why: 'The rule for multiplying powers says to add exponents. If 9^(1/2) is to obey it, then 9^(1/2) × 9^(1/2) must equal 9¹, which is 9. A positive number that multiplies by itself to give 9 is the square root of 9. So the meaning of a fractional exponent is forced by the rules we already trust.',
    formula: {
      tex: 'a^{m/n} = \\left(\\sqrt[n]{a}\\right)^{m} = \\sqrt[n]{a^{m}}',
      note: 'Taking the root first keeps the numbers small.',
      parts: [
        { sym: 'n', means: 'the denominator: the index of the root', tone: 'accent' },
        { sym: 'm', means: 'the numerator: the power to raise to', tone: 'ok' },
        { sym: 'a', means: 'the base, which must not be negative when n is even', tone: 'plain' },
      ],
    },
    table: {
      head: ['Rule', 'With fractions'],
      rows: [
        ['Multiply: add exponents', 'x^(1/2) × x^(1/3) = x^(5/6)'],
        ['Divide: subtract exponents', 'x^(3/4) ÷ x^(1/4) = x^(1/2)'],
        ['Power of a power: multiply', '(x^(2/3))^(3/4) = x^(1/2)'],
        ['Negative: reciprocal', 'x^(−1/2) = 1 ÷ x^(1/2)'],
      ],
    },
    art: hopsFig,
    alt: { title: 'Two equal hops', text: 'Picture growing from 1 to 9 by multiplying in two equal steps. Each step must multiply by the same number, and doing it twice gives 9, so each step multiplies by 3. Half of the journey is the exponent one half. In the same way, three equal steps from 1 to 8 each multiply by 2, so 8 to the one third is 2.' },
  },
  {
    kind: 'concept',
    head: 'Adding and multiplying radicals',
    body: 'LIKE RADICALS have the same index and the same number inside. Add them like like terms: 3√2 + 5√2 = 8√2. Unlike ones such as √2 + √3 stay separate. Multiplying always works for numbers that are not negative: √2 × √3 = √6.',
    why: 'Adding 3√2 and 5√2 is counting: three copies of a length plus five copies of the same length make eight copies. With √2 + √3 the two lengths are different, so there is nothing to count together. The sum is about 3.15, while √5 is about 2.24, so the roots cannot simply merge.',
    compare: {
      cols: [
        { title: 'Can combine', tex: '3\\sqrt{2}+5\\sqrt{2}=8\\sqrt{2}', lines: ['Same index', 'Same radicand'], tone: 'ok' },
        { title: 'Cannot combine', tex: '\\sqrt{2}+\\sqrt{3}', lines: ['Different radicands', 'Leave it as it is'], tone: 'bad' },
      ],
      note: 'Simplify first: √8 + √18 = 2√2 + 3√2 = 5√2.',
    },
    art: unlikeSumFig,
    alt: { title: 'Treat the root like x', text: 'Replace root 2 with the letter x for a moment. Then 3x + 5x is 8x, and nobody would write 3x + 5y as 8 of anything. Radicals follow the same bookkeeping. Simplify each radical first, though, because root 8 and root 18 look unlike but become 2 root 2 and 3 root 2, which do combine.' },
  },
  {
    kind: 'example',
    head: 'Base case: three roots',
    body: 'Find ∛(−27), ⁴√16 and √(−16). For each one, ask which number raised to the index gives the radicand, and check whether the index is even or odd.',
    steps: {
      steps: [
        { tex: '\\sqrt[3]{-27}=-3', text: 'Negative three cubed is −27, and an odd root of a negative number is allowed.' },
        { tex: '\\sqrt[4]{16}=2', text: 'Two to the fourth power is 16, and the radical sign means the positive root only.' },
        { tex: '\\sqrt{-16}\\ \\text{is not real}', text: 'No real number squared is negative, so an even root of a negative has no real value.' },
      ],
      answer: '-3,\\quad 2,\\quad \\text{not a real number}',
    },
    alt: { title: 'Check by raising to the power', text: 'Work each one backward. Multiply −3 by itself three times: 9, then −27, which matches. Multiply 2 by itself four times: 4, 8, 16, which matches. For the last one, try 4 and −4. Both squares are positive 16, never −16, so no real number can be the answer.' },
  },
  {
    kind: 'example',
    head: 'Simplify √48 and ∛54',
    body: 'Look for the largest perfect square inside 48 and the largest perfect cube inside 54. Split it off with the product rule and take its root.',
    steps: {
      steps: [
        { tex: '\\sqrt{48}=\\sqrt{16\\cdot 3}', text: 'Write 48 as its largest perfect square, 16, times what is left over.' },
        { tex: '\\sqrt{16}\\cdot\\sqrt{3}=4\\sqrt{3}', text: 'Split the root with the product rule and take the square root of 16.' },
        { tex: '\\sqrt[3]{54}=\\sqrt[3]{27\\cdot 2}', text: 'For a cube root, look for a perfect cube instead; 27 divides 54 exactly.' },
        { tex: '\\sqrt[3]{27}\\cdot\\sqrt[3]{2}=3\\sqrt[3]{2}', text: 'Split the root again and take the cube root of 27, which is 3.' },
      ],
      answer: '4\\sqrt{3} \\quad\\text{and}\\quad 3\\sqrt[3]{2}',
    },
    art: flow(
      [{ label: '√48 = √(16 × 3)' }, { label: '√16 × √3' }, { label: '4√3' }],
      { title: 'Split off the largest square', alt: 'A flow of three steps: root 48 is written as the root of 16 times 3, then as root 16 times root 3, then as 4 root 3', caption: '16 is the largest perfect square that divides 48.' },
    ),
    alt: { title: 'Smaller squares, more steps', text: 'You do not have to spot 16 at once. Pull out a 4 first: root 48 is 2 root 12. Then 12 still hides another 4, so root 12 is 2 root 3, and the total is 2 times 2 root 3, which is 4 root 3. Taking small squares repeatedly reaches the same answer as taking the largest one.' },
  },
  {
    kind: 'example',
    head: 'Evaluate 27^(2/3) and 16^(−3/4)',
    body: 'Read the exponent in three parts: the denominator is the root, the numerator is the power, and a minus sign is a reciprocal. Take the root first so the numbers stay small.',
    steps: {
      steps: [
        { tex: '27^{2/3}=\\left(\\sqrt[3]{27}\\right)^{2}', text: 'The denominator 3 means cube root and the numerator 2 means square the result.' },
        { tex: '3^{2}=9', text: 'The cube root of 27 is 3, and squaring 3 gives the value 9.' },
        { tex: '16^{-3/4}=\\frac{1}{\\left(\\sqrt[4]{16}\\right)^{3}}', text: 'The negative sign moves the power to the denominator; then take the fourth root.' },
        { tex: '\\frac{1}{2^{3}}=\\frac{1}{8}', text: 'The fourth root of 16 is 2, and 2 cubed is 8, under a 1.' },
      ],
      answer: '27^{2/3}=9,\\qquad 16^{-3/4}=\\tfrac{1}{8}',
    },
    art: flow(
      [{ label: '27' }, { label: '∛27 = 3' }, { label: '3² = 9' }],
      { horizontal: true, title: '27^(2/3): root first, then power', alt: 'A flow of three boxes: start with 27, take the cube root to get 3, then square to get 9', caption: 'Denominator 3 is the cube root. Numerator 2 is the square.' },
    ),
    alt: { title: 'Rewrite the base as a power', text: 'Write 27 as 3 cubed. Then 27 to the two thirds is 3 to the power 3 times two thirds, and that exponent is 2, giving 9. Write 16 as 2 to the fourth. Then the exponent is 4 times negative three fourths, which is negative 3, and 2 to the negative 3 is one eighth.' },
  },
  {
    kind: 'example',
    head: 'Another way: power first, then root',
    body: 'The formula also allows a^(m/n) = ⁿ√(aᵐ). Try 27^(2/3) again by squaring first. The answer must agree, but the numbers get large.',
    steps: {
      steps: [
        { tex: '27^{2/3}=\\sqrt[3]{27^{2}}', text: 'This time apply the numerator first, so the square goes inside the cube root.' },
        { tex: '27^{2}=729', text: 'Square 27 to get 729, a much larger number than before to handle.' },
        { tex: '\\sqrt[3]{729}=9', text: 'Nine cubed is 729, so the cube root is 9, matching the first method.' },
      ],
      answer: '9',
    },
    compare: {
      cols: [
        { title: 'Root first', tex: '\\left(\\sqrt[3]{27}\\right)^{2}=3^{2}', lines: ['Small numbers', 'Usually easier'], tone: 'ok' },
        { title: 'Power first', tex: '\\sqrt[3]{27^{2}}=\\sqrt[3]{729}', lines: ['Large numbers', 'Same answer'], tone: 'warn' },
      ],
    },
    alt: { title: 'Split the exponent', text: 'Two thirds is one third plus one third. So 27 to the two thirds is 27 to the one third times 27 to the one third, by the rule for adding exponents. Each of those is the cube root of 27, which is 3, and 3 times 3 is 9 once more.' },
  },
  {
    kind: 'example',
    head: 'Exponent rules with fractions',
    body: 'Simplify x^(1/2) × x^(1/3), and then (x^(2/3))^(3/4), for positive x. The rules are the ones you know. The only new skill is fraction arithmetic in the exponent.',
    steps: {
      steps: [
        { tex: 'x^{1/2}\\cdot x^{1/3}=x^{1/2+1/3}', text: 'Multiplying powers of the same base means adding the exponents, even when they are fractions.' },
        { tex: '\\tfrac12+\\tfrac13=\\tfrac36+\\tfrac26=\\tfrac56', text: 'Use the common denominator 6 to add the two fractions in the exponent.' },
        { tex: '\\left(x^{2/3}\\right)^{3/4}=x^{\\frac23\\cdot\\frac34}', text: 'A power raised to a power means multiplying the two exponents together.' },
        { tex: '\\tfrac23\\cdot\\tfrac34=\\tfrac{6}{12}=\\tfrac12', text: 'Multiply the fractions and reduce, so the result is x to the one half.' },
      ],
      answer: 'x^{5/6} \\quad\\text{and}\\quad x^{1/2}=\\sqrt{x}',
    },
    art: sixthsFig,
    alt: { title: 'Test with a real number', text: 'Let x be 64, which has both a square root and a cube root. The square root is 8 and the cube root is 4, and their product is 32. Now check the answer: the sixth root of 64 is 2, and 2 to the fifth power is 32. Both sides agree, so adding the exponents gave the right result.' },
  },
  {
    kind: 'example',
    head: 'Word problem: edging a triangle',
    body: 'A triangular garden bed has sides of √50, √18 and √8 meters. How much edging goes all the way around? Picture each side cut into pieces of length √2.',
    steps: {
      steps: [
        { tex: '\\sqrt{50}=5\\sqrt{2}', text: 'Simplify the first side by pulling out the perfect square 25 from 50.' },
        { tex: '\\sqrt{18}=3\\sqrt{2},\\quad \\sqrt{8}=2\\sqrt{2}', text: 'Simplify the other two sides the same way, pulling out 9 and then 4.' },
        { tex: '5\\sqrt{2}+3\\sqrt{2}+2\\sqrt{2}=10\\sqrt{2}', text: 'All three are like radicals now, so add the numbers in front: 5 + 3 + 2.' },
        { tex: '10\\sqrt{2}\\approx 14.1', text: 'Multiply by 1.414 to turn the exact answer into a length you can measure.' },
      ],
      answer: '10\\sqrt{2}\\ \\text{m} \\approx 14.1\\ \\text{m}',
    },
    art: tape(
      [{ label: '√50', boxes: 5, each: '√2', color: SKY }, { label: '√18', boxes: 3, each: '√2', color: AMB }, { label: '√8', boxes: 2, each: '√2', color: EMR }],
      { title: 'Every side in pieces of √2', alt: 'A tape diagram with three rows: 5 boxes of root 2 for root 50, 3 boxes of root 2 for root 18 and 2 boxes of root 2 for root 8', caption: '5 + 3 + 2 = 10 pieces, so the perimeter is 10√2 meters.' },
    ),
    alt: { title: 'Estimate with decimals', text: 'Find each root on a calculator: root 50 is about 7.07, root 18 is about 4.24 and root 8 is about 2.83. Adding gives about 14.14 meters. That agrees with 10 times 1.414. The decimal route is quick, but only the radical form shows that the perimeter is exactly ten copies of root 2.' },
  },
  {
    kind: 'example',
    head: 'Rationalize 6 ÷ √3',
    body: 'A simplified answer has no root in the denominator. Multiply the top and the bottom of 6 ÷ √3 by √3. That is multiplying by 1, so the value does not change.',
    steps: {
      steps: [
        { tex: '\\frac{6}{\\sqrt{3}}\\cdot\\frac{\\sqrt{3}}{\\sqrt{3}}', text: 'Multiply by root 3 over root 3, which equals 1 and so keeps the value.' },
        { tex: '\\frac{6\\sqrt{3}}{3}', text: 'Root 3 times root 3 is exactly 3, so the denominator is now a whole number.' },
        { tex: '2\\sqrt{3}', text: 'Divide 6 by 3 to reduce the fraction and reach the simplest form.' },
      ],
      answer: '2\\sqrt{3}',
    },
    alt: { title: 'Split the numerator', text: 'Write 6 as 2 times 3, and write 3 as root 3 times root 3. The fraction is then 2 times root 3 times root 3, all over root 3. One root 3 on top cancels the one on the bottom. What is left is 2 root 3, with no multiplying step needed.' },
  },
  {
    kind: 'protip',
    head: 'Two terms below? Use the conjugate',
    body: 'For a denominator like 3 − √5, multiplying by √5 does not clear the root. Multiply top and bottom by the CONJUGATE, 3 + √5. The product is a difference of squares, 9 − 5 = 4, with no root left. So 4 ÷ (3 − √5) = 4(3 + √5) ÷ 4 = 3 + √5.',
    formula: {
      tex: '(a-\\sqrt{b})(a+\\sqrt{b}) = a^{2}-b',
      note: 'The two middle terms cancel, so the root disappears.',
      parts: [
        { sym: 'a-\\sqrt{b}', means: 'the two-term denominator you start with', tone: 'warn' },
        { sym: 'a+\\sqrt{b}', means: 'its conjugate: the same terms with the opposite middle sign', tone: 'accent' },
      ],
    },
  },
  {
    kind: 'trap',
    head: 'A root does not split over a sum',
    body: 'The product rule tempts people to write √(9 + 16) = √9 + √16, which gives 3 + 4 = 7. The true value is √25 = 5. The triangle shows it: the long side, 5, is shorter than 3 + 4.',
    art: rightTriangle({ opp: '3', adj: '4', hyp: '5', title: 'The hypotenuse is √(9 + 16)', alt: 'A right triangle with legs 3 and 4 and hypotenuse 5, showing that the root of 9 plus 16 is 5 and not 3 plus 4', caption: '√(9 + 16) = √25 = 5, but √9 + √16 = 7.' }),
    compare: {
      cols: [
        { title: 'Wrong', tex: '\\sqrt{9+16}=3+4=7', lines: ['Split the root over a sum'], tone: 'bad' },
        { title: 'Right', tex: '\\sqrt{9+16}=\\sqrt{25}=5', lines: ['Add inside first, then take the root'], tone: 'ok' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: (√6 + √2) ÷ (√6 − √2)',
    body: 'Both the top and the bottom have two terms. Multiply by the conjugate of the denominator, expand the top with an area model, and simplify the radical that appears.',
    steps: {
      steps: [
        { tex: '\\frac{\\sqrt{6}+\\sqrt{2}}{\\sqrt{6}-\\sqrt{2}}\\cdot\\frac{\\sqrt{6}+\\sqrt{2}}{\\sqrt{6}+\\sqrt{2}}', text: 'Multiply top and bottom by the conjugate of the denominator to clear its roots.' },
        { tex: '(\\sqrt{6}-\\sqrt{2})(\\sqrt{6}+\\sqrt{2})=6-2=4', text: 'The denominator is a difference of squares, so the roots vanish and leave 4.' },
        { tex: '(\\sqrt{6}+\\sqrt{2})^{2}=6+2\\sqrt{12}+2', text: 'Expand the numerator as a square, with two equal middle terms of root 12.' },
        { tex: '8+2\\sqrt{12}=8+4\\sqrt{3}', text: 'Simplify root 12 to 2 root 3, since 12 holds the perfect square 4.' },
        { tex: '\\frac{8+4\\sqrt{3}}{4}=2+\\sqrt{3}', text: 'Divide both terms of the numerator by 4 to reach the simplest form.' },
      ],
      answer: '2+\\sqrt{3}',
    },
    art: areaModel(
      [{ label: '√6', w: 1 }, { label: '√2', w: 1 }],
      [{ label: '√6', h: 1 }, { label: '√2', h: 1 }],
      [['6', '√12'], ['√12', '2']],
      { title: 'The numerator (√6 + √2)² as an area', total: '6 + 2√12 + 2 = 8 + 4√3', alt: 'An area model for root 6 plus root 2, squared. The four cells are 6, root 12, root 12 and 2, which add to 8 plus 4 root 3', caption: 'The two matching cells make 2√12, which is 4√3.' },
    ),
  },
  {
    kind: 'summary',
    head: 'Radicals and rational exponents on one page',
    body: 'A root undoes a power, and a fractional exponent is a root written another way. Simplify with the product rule, add only like radicals, and clear roots from a denominator by multiplying by 1 in a useful form.',
    table: {
      head: ['Idea', 'Rule or example'],
      rows: [
        ['nth root', 'ⁿ√a = b means bⁿ = a'],
        ['Product rule', '√72 = √36 × √2 = 6√2'],
        ['Rational exponent', '27^(2/3) = (∛27)² = 9'],
        ['Like radicals', '3√2 + 5√2 = 8√2'],
        ['Rationalize', '6 ÷ √3 = 2√3'],
        ['Conjugate', '(3 − √5)(3 + √5) = 4'],
      ],
    },
  },
];

export const A2_SLIDES_U05_06: SlideBank = {
  'A2-5': A2_5,
  'A2-6': A2_6,
};
