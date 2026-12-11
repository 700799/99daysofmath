import type { LessonSlide, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, axes, band, brace, circle, dot, funcGraph, line, path, rect, text } from '../slideArt';

// Algebra 2 slide decks, units 11 and 12: systems and matrices, then
// sequences and series. Every figure draws the numbers its slide works with.

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const title = (s: string) => text(W / 2, 22, s, { size: 13, fill: VIO });
const soft = (c: string) => `${c}33`;

/** A matrix as TeX. */
const M = (rows: (string | number)[][]) => `\\begin{bmatrix} ${rows.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;

/** A matrix drawn with square brackets. (x, y) is its top-left corner. */
function mat(
  x: number,
  y: number,
  rows: string[][],
  o: { cw?: number; rh?: number; size?: number; color?: string; fills?: (string | undefined)[][] } = {},
): string {
  const { cw = 34, rh = 28, size = 14, color = INK } = o;
  const w = rows[0].length * cw;
  const h = rows.length * rh;
  let b = path(`M ${x + 6} ${y} L ${x} ${y} L ${x} ${y + h} L ${x + 6} ${y + h}`, color, 2.2);
  b += path(`M ${x + w - 6} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x + w - 6} ${y + h}`, color, 2.2);
  rows.forEach((r, i) =>
    r.forEach((c, j) => {
      b += text(x + (j + 0.5) * cw, y + (i + 0.5) * rh + size * 0.36, c, { size, fill: o.fills?.[i]?.[j] ?? color });
    }),
  );
  return b;
}

// ══════════════════════════ Unit 11 figures ══════════════════════════

/** A 2 × 2 system rewritten as coefficient matrix × unknowns = totals. */
const sysToMatFig = (() => {
  let b = title('One system, two ways to write it');
  b += text(100, 108, '4x + 3y = 18', { size: 15 }) + text(100, 136, '2x + 2y = 10', { size: 15 });
  b += arrow(172, 116, 208, 116, AMB, 2.4);
  b += mat(222, 88, [['4', '3'], ['2', '2']], { cw: 30, color: SKY });
  b += mat(294, 88, [['x'], ['y']], { cw: 26, color: EMR });
  b += text(334, 121, '=', { size: 15 });
  b += mat(350, 88, [['18'], ['10']], { cw: 34, color: ROSE });
  b += text(252, 166, 'coefficients', { size: 11, fill: SKY }) + text(307, 184, 'unknowns', { size: 11, fill: EMR }) + text(367, 166, 'totals', { size: 11, fill: ROSE });
  b += text(200, 228, 'A grid of numbers holds the whole system', { size: 12, op: 0.8 });
  return art('The system 4x + 3y = 18 and 2x + 2y = 10 on the left, and on the right the same system written as a matrix of coefficients times a column of unknowns equal to a column of totals', b, 'The same two equations, written as one matrix equation.');
})();

/** 3 equations → 2 equations → 1 equation, then back up. */
const elimLadderFig = (() => {
  let b = title('Shrink the system, then climb back');
  b += rect(60, 44, 200, 40, SKY, soft(SKY), 2) + text(160, 69, '3 equations: x, y, z', { size: 13 });
  b += arrow(160, 86, 160, 108, ROSE, 2.2) + text(232, 101, 'eliminate z', { size: 11, fill: ROSE });
  b += rect(80, 110, 160, 40, SKY, soft(SKY), 2) + text(160, 135, '2 equations: x, y', { size: 13 });
  b += arrow(160, 152, 160, 174, ROSE, 2.2) + text(232, 167, 'eliminate y', { size: 11, fill: ROSE });
  b += rect(100, 176, 120, 40, SKY, soft(SKY), 2) + text(160, 201, '1 equation: x', { size: 13 });
  b += arrow(310, 206, 310, 56, EMR, 2.4);
  b += text(352, 124, 'substitute', { size: 11, fill: EMR }) + text(352, 140, 'back', { size: 11, fill: EMR });
  b += text(200, 246, 'Solve the smallest system first', { size: 11, op: 0.8 });
  return art('Three boxes stacked from top to bottom: 3 equations in x, y and z, then 2 equations in x and y, then 1 equation in x, joined by arrows marked eliminate z and eliminate y, with an arrow back up marked substitute back', b, 'Each elimination removes one letter. Substitution brings the letters back one at a time.');
})();

/** Three small panels: a line cutting, touching and missing a parabola. */
const meetCountFig = (() => {
  let b = title('A line and a parabola: 2, 1 or 0 points');
  const panels: { cx: number; a: number; s: number; label: string }[] = [
    { cx: 75, a: 120, s: -16, label: '2 points' },
    { cx: 200, a: 173.6, s: -36, label: '1 point' },
    { cx: 325, a: 204, s: -10, label: '0 points' },
  ];
  for (const p of panels) {
    let d = '';
    for (let i = 0; i <= 40; i++) {
      const t = -1 + i / 20;
      d += `${i ? ' L' : 'M'} ${n1(p.cx + 45 * t)} ${n1(170 - 90 * t * t)}`;
    }
    b += path(d, AMB, 2.8);
    b += line(p.cx - 54, p.a + p.s * -1.2, p.cx + 54, p.a + p.s * 1.2, SKY, 2.4);
    // where 170 − 90t² = a + s·t
    const disc = p.s * p.s - 4 * 90 * (p.a - 170);
    if (disc > -1) {
      const r = Math.sqrt(Math.max(0, disc));
      for (const t of disc > 1 ? [(-p.s - r) / 180, (-p.s + r) / 180] : [-p.s / 180]) b += dot(p.cx + 45 * t, 170 - 90 * t * t, 5, ROSE);
    }
    b += text(p.cx, 238, p.label, { size: 12, fill: ROSE });
  }
  b += text(75, 52, 'crosses', { size: 11, op: 0.8 }) + text(200, 52, 'touches', { size: 11, op: 0.8 }) + text(325, 52, 'misses', { size: 11, op: 0.8 });
  return art('Three small graphs of the same parabola. In the first a line crosses it at two points, in the second a line touches it at one point, and in the third a line passes below it and never meets it', b, 'The quadratic you get by setting the rules equal has 2, 1 or 0 real solutions.');
})();

/** A 2 × 3 matrix with its rows and columns named and one entry located. */
const matrixSizeFig = (() => {
  let b = title('Rows go across, columns go down');
  b += band(152, 118, 128, 32, SKY);
  b += mat(150, 80, [['2', '5', '−1'], ['0', '3', '4']], { cw: 44, rh: 36, size: 16 });
  for (let j = 0; j < 3; j++) b += text(172 + 44 * j, 68, `col ${j + 1}`, { size: 11, op: 0.75 });
  b += text(138, 103, 'row 1', { size: 11, op: 0.75, anchor: 'end' }) + text(138, 139, 'row 2', { size: 11, fill: SKY, anchor: 'end' });
  b += circle(260, 134, 15, ROSE, 'none', 2.2) + line(276, 134, 304, 134, ROSE, 1.8);
  b += text(340, 130, 'row 2,', { size: 11, fill: ROSE }) + text(340, 146, 'column 3', { size: 11, fill: ROSE });
  b += text(200, 196, 'size 2 × 3', { size: 16, fill: EMR });
  b += text(200, 222, 'rows first, then columns', { size: 12, op: 0.8 });
  return art('A matrix with rows 2, 5, negative 1 and 0, 3, 4. The rows and columns are labelled, the entry 4 in row 2 and column 3 is circled, and the size is given as 2 by 3', b, 'Two rows and three columns: a 2 × 3 matrix.');
})();

/** The two diagonals of a 2 × 2 matrix and the determinant ad − bc. */
const detFig = (() => {
  let b = title('The determinant uses both diagonals');
  b += line(84, 84, 156, 156, EMR, 7, undefined, 0.35) + line(156, 84, 84, 156, ROSE, 7, undefined, 0.35);
  b += mat(70, 70, [['a', 'b'], ['c', 'd']], { cw: 50, rh: 50, size: 18 });
  b += text(290, 96, 'det = ad − bc', { size: 16 });
  b += text(290, 126, 'down diagonal: ad', { size: 11, fill: EMR }) + text(290, 144, 'up diagonal: bc', { size: 11, fill: ROSE });
  b += text(200, 206, 'Inverse: swap a and d, flip the signs of b and c,', { size: 11, op: 0.85 });
  b += text(200, 224, 'then divide every entry by the determinant', { size: 11, op: 0.85 });
  return art('A 2 by 2 matrix with entries a, b, c, d. A green stripe runs down the diagonal from a to d and a red stripe runs along the other diagonal from c to b, beside the rule det = ad minus bc', b, 'Multiply down one diagonal, multiply along the other, and subtract.');
})();

/** Two additions that each cancel z, leading to the solution. */
const addPairsFig = (() => {
  let b = title('Add pairs so z cancels');
  // Each plus sign is emitted straight after its second equation so the
  // labels read in order when the drawing is turned into text.
  b += text(105, 62, 'x + y + z = 6', { size: 13 }) + text(105, 84, 'x + 2y − z = 2', { size: 13 }) + text(28, 84, '+', { size: 14, fill: ROSE });
  b += line(42, 93, 168, 93, INK, 1.8) + text(105, 113, '2x + 3y = 8', { size: 13, fill: EMR });
  b += text(295, 62, '2x − y + z = 3', { size: 13 }) + text(295, 84, 'x + 2y − z = 2', { size: 13 }) + text(218, 84, '+', { size: 14, fill: ROSE });
  b += line(232, 93, 358, 93, INK, 1.8) + text(295, 113, '3x + y = 5', { size: 13, fill: EMR });
  b += arrow(120, 122, 160, 144, INK, 1.8) + arrow(280, 122, 240, 144, INK, 1.8);
  b += rect(105, 148, 190, 34, SKY, soft(SKY), 2) + text(200, 170, 'two equations in x and y', { size: 12 });
  b += arrow(200, 184, 200, 204, INK, 1.8);
  b += text(200, 228, 'x = 1,  y = 2,  z = 3', { size: 15, fill: AMB });
  return art('Two stacked additions. The first adds x + y + z = 6 and x + 2y − z = 2 to give 2x + 3y = 8. The second adds 2x − y + z = 3 and x + 2y − z = 2 to give 3x + y = 5. Arrows lead to a box of two equations and then to the solution x = 1, y = 2, z = 3', b, 'The third equation has −z, so adding it to either of the others removes z.');
})();

const lineParabolaFig = funcGraph(
  [
    { f: (x) => x * x - 2 * x - 3, label: 'y = x² − 2x − 3' },
    { f: (x) => x + 1, label: 'y = x + 1', color: SKY },
  ],
  {
    range: { x: [-3, 6], y: [-5, 8] },
    points: [
      { x: -1, y: 0, label: '(−1, 0)', color: ROSE },
      { x: 4, y: 5, label: '(4, 5)', color: ROSE },
    ],
    title: 'The line cuts the parabola twice',
    alt: 'The parabola y = x squared minus 2x minus 3 and the line y = x + 1 on one grid, crossing at the marked points (negative 1, 0) and (4, 5)',
    caption: 'The two solutions of x² − 3x − 4 = 0 are the x-coordinates of the crossing points.',
  },
);

/** 2A + B laid out as matrices. */
const scaleAddFig = (() => {
  let b = title('2A + B, entry by entry');
  b += text(38, 123, '2', { size: 16, fill: AMB });
  b += mat(52, 90, [['2', '−1'], ['0', '3']], { cw: 32 });
  b += text(134, 123, '+', { size: 16 });
  b += mat(152, 90, [['1', '4'], ['−2', '5']], { cw: 32 });
  b += text(234, 123, '=', { size: 16 });
  b += mat(252, 90, [['5', '2'], ['−2', '11']], { cw: 36, color: EMR });
  b += text(84, 76, 'A', { size: 12, op: 0.75 }) + text(184, 76, 'B', { size: 12, op: 0.75 });
  b += text(200, 188, '2A doubles each entry: 4, −2, 0, 6', { size: 12, fill: AMB });
  b += text(200, 212, 'then add the entries in matching positions', { size: 12, op: 0.85 });
  return art('The number 2 times the matrix with rows 2, negative 1 and 0, 3, plus the matrix with rows 1, 4 and negative 2, 5, equals the matrix with rows 5, 2 and negative 2, 11', b, 'For example the top left entry is 2 × 2 + 1 = 5.');
})();

/** Row 1 of the first matrix meeting column 2 of the second. */
const rowColFig = (() => {
  let b = title('Each entry is a row times a column');
  b += band(53, 82, 62, 26, SKY) + band(177, 82, 28, 56, ROSE) + band(288, 82, 36, 26, AMB);
  b += mat(50, 80, [['1', '2'], ['3', '4']], { rh: 30 });
  b += mat(140, 80, [['5', '6'], ['7', '8']], { rh: 30 });
  b += text(228, 115, '=', { size: 16 });
  b += mat(246, 80, [['19', '22'], ['43', '50']], { cw: 40, rh: 30 });
  b += text(84, 164, 'row 1', { size: 11, fill: SKY }) + text(191, 164, 'column 2', { size: 11, fill: ROSE });
  b += text(306, 164, 'row 1, col 2', { size: 11, fill: AMB });
  b += text(200, 212, '1 × 6 + 2 × 8 = 22', { size: 15, fill: AMB });
  return art('The product of the matrix with rows 1, 2 and 3, 4 and the matrix with rows 5, 6 and 7, 8. Row 1 of the first and column 2 of the second are shaded, and the entry 22 of the answer is shaded, with 1 times 6 plus 2 times 8 equals 22', b, 'Row 1 and column 2 make the entry in row 1, column 2.');
})();

/** A numeric matrix turned into its inverse. */
const inverseFig = (() => {
  let b = title('Building the inverse of A');
  b += mat(34, 84, [['4', '3'], ['2', '2']], { cw: 36, rh: 32 });
  b += text(70, 72, 'A', { size: 12, op: 0.75 });
  b += text(76, 178, 'det = 8 − 6 = 2', { size: 12, fill: AMB });
  b += arrow(118, 116, 152, 116, INK, 2);
  b += text(172, 110, '1', { size: 14 }) + line(164, 115, 180, 115, INK, 1.8) + text(172, 132, '2', { size: 14 });
  b += mat(190, 84, [['2', '−3'], ['−2', '4']], { cw: 38, rh: 32, fills: [[EMR, ROSE], [ROSE, EMR]] });
  b += text(284, 121, '=', { size: 15 });
  b += mat(300, 84, [['1', '−1.5'], ['−1', '2']], { cw: 44, rh: 32, color: VIO });
  b += text(228, 168, 'swapped', { size: 11, fill: EMR }) + text(228, 186, 'signs flipped', { size: 11, fill: ROSE });
  b += text(344, 72, 'A⁻¹', { size: 12, fill: VIO });
  b += text(200, 232, 'Check: A × A⁻¹ is the identity matrix', { size: 11, op: 0.85 });
  return art('The matrix A with rows 4, 3 and 2, 2 has determinant 2. Its inverse is one half times the matrix with rows 2, negative 3 and negative 2, 4, which equals the matrix with rows 1, negative 1.5 and negative 1, 2', b, 'Swap 4 and 2, change the signs of 3 and 2, then divide by the determinant.');
})();

const twoLinesFig = funcGraph(
  [
    { f: (x) => (18 - 4 * x) / 3, label: '4x + 3y = 18' },
    { f: (x) => 5 - x, label: '2x + 2y = 10', color: SKY },
  ],
  {
    range: { x: [-1, 6], y: [-1, 7] },
    points: [{ x: 3, y: 2, label: '(3, 2)', color: ROSE }],
    title: 'The solution is where the lines cross',
    alt: 'The lines 4x + 3y = 18 and 2x + 2y = 10 on one grid, crossing at the marked point (3, 2)',
    caption: 'X = A⁻¹B gives the crossing point (3, 2) without drawing anything.',
  },
);

/** Subtracting stacked equations to cancel x. */
const stackSubtractFig = (() => {
  let b = title('Subtract to cancel x');
  b += text(200, 58, 'second equation doubled', { size: 11, op: 0.75 });
  b += text(200, 92, '4x + 4y = 20', { size: 16 }) + text(200, 120, '4x + 3y = 18', { size: 16 });
  b += text(116, 120, '−', { size: 16, fill: ROSE });
  b += line(104, 132, 296, 132, INK, 1.8);
  b += text(200, 158, 'y = 2', { size: 16, fill: EMR });
  b += arrow(200, 168, 200, 192, INK, 1.8);
  b += text(200, 218, 'then 2x + 4 = 10, so x = 3', { size: 13, fill: AMB });
  return art('The equation 4x + 4y = 20 written above 4x + 3y = 18 with a subtraction sign. Below the line is y = 2, and an arrow leads to 2x + 4 = 10, so x = 3', b, 'Matching x terms cancel when one equation is subtracted from the other.');
})();

const parallelFig = funcGraph(
  [
    { f: (x) => (8 - 2 * x) / 4, label: '2x + 4y = 8' },
    { f: (x) => (1 - x) / 2, label: 'x + 2y = 1', color: ROSE },
  ],
  {
    range: { x: [-2, 6], y: [-3, 4] },
    title: 'det = 0: these lines never meet',
    alt: 'The parallel lines 2x + 4y = 8 and x + 2y = 1 on one grid. They have the same slope and never cross',
    caption: 'The matrix with rows 2, 4 and 1, 2 has determinant 2 × 2 − 4 × 1 = 0.',
  },
);

// ══════════════════════════ Unit 12 figures ══════════════════════════

/** Arithmetic dots in a line beside geometric dots on a curve. */
const twoPatternsFig = (() => {
  let b = title('Two kinds of pattern');
  b += text(105, 48, 'arithmetic', { size: 13, fill: SKY }) + text(295, 48, 'geometric', { size: 13, fill: ROSE });
  b += line(30, 200, 180, 200, INK, 1.6, undefined, 0.6) + line(220, 200, 370, 200, INK, 1.6, undefined, 0.6);
  const A = [3, 5, 7, 9, 11];
  const G = [1, 2, 4, 8, 16];
  let dA = '';
  let dG = '';
  A.forEach((v, i) => { dA += `${i ? ' L' : 'M'} ${45 + 30 * i} ${200 - v * 12}`; });
  G.forEach((v, i) => { dG += `${i ? ' L' : 'M'} ${235 + 30 * i} ${n1(200 - v * 8.5)}`; });
  b += path(dA, SKY, 1.8, 'none', '4 4') + path(dG, ROSE, 1.8, 'none', '4 4');
  A.forEach((v, i) => { b += dot(45 + 30 * i, 200 - v * 12, 5, SKY) + text(45 + 30 * i, 216, String(v), { size: 11, op: 0.8 }); });
  G.forEach((v, i) => { b += dot(235 + 30 * i, 200 - v * 8.5, 5, ROSE) + text(235 + 30 * i, 216, String(v), { size: 11, op: 0.8 }); });
  b += text(105, 240, 'add 2 each step', { size: 11, fill: SKY }) + text(295, 240, 'times 2 each step', { size: 11, fill: ROSE });
  return art('On the left the arithmetic sequence 3, 5, 7, 9, 11 plotted as dots that rise in a straight line. On the right the geometric sequence 1, 2, 4, 8, 16 plotted as dots that rise along a steepening curve', b, 'Adding the same number gives a straight line of dots. Multiplying by the same number gives a curve.');
})();

/** 3, 7, 11, 15, 19 as equal jumps on a number line. */
const jumpsFig = (() => {
  let b = title('Arithmetic: the same step every time');
  b += line(40, 150, 360, 150, INK, 2);
  const vals = [3, 7, 11, 15, 19];
  const sub = ['a₁', 'a₂', 'a₃', 'a₄', 'a₅'];
  vals.forEach((v, i) => {
    const x = 60 + 70 * i;
    b += dot(x, 150, 5, SKY) + text(x, 174, String(v), { size: 14 }) + text(x, 194, sub[i], { size: 11, op: 0.7 });
    if (i < 4) b += path(`M ${x} 144 Q ${x + 35} 96 ${x + 70} 144`, AMB, 2.2) + text(x + 35, 108, '+4', { size: 12, fill: AMB });
  });
  b += text(200, 232, 'a₅ = 3 + 4 × 4 = 19', { size: 13, fill: EMR });
  b += text(200, 66, '4 jumps take you from term 1 to term 5', { size: 11, op: 0.8 });
  return art('A number line with dots at 3, 7, 11, 15 and 19, labelled a1 to a5. Four equal arcs marked +4 join neighbours, and below is a5 = 3 + 4 times 4 = 19', b, 'Five terms, but only four jumps between them.');
})();

/** Bars 2, 6, 18, 54. */
const triplingFig = (() => {
  let b = title('Geometric: multiply by 3 every time');
  const vals = [2, 6, 18, 54];
  b += line(50, 205, 370, 205, INK, 1.8, undefined, 0.6);
  vals.forEach((v, i) => {
    const x = 70 + 80 * i;
    const h = v * 2.8;
    b += rect(x, 205 - h, 40, h, ROSE, soft(ROSE), 2.2, 3);
    b += text(x + 20, 205 - h - 7, String(v), { size: 13, fill: ROSE });
    if (i < 3) b += arrow(x + 44, 224, x + 76, 224, AMB, 1.8) + text(x + 60, 244, '× 3', { size: 11, fill: AMB });
  });
  return art('Four bars of height 2, 6, 18 and 54. Arrows marked times 3 lead from each bar to the next', b, 'Each bar is three times as tall as the one before it.');
})();

/** 1 to 10 paired from the outside in. */
const pairingFig = (() => {
  let b = title('Pair the ends: 1 + 2 + … + 10');
  const X = (k: number) => 40 + 35.5 * k;
  const cols = [ROSE, AMB, EMR, SKY, VIO];
  for (let i = 0; i < 5; i++) {
    const x1 = X(i);
    const x2 = X(9 - i);
    b += path(`M ${n1(x1)} 134 Q ${n1((x1 + x2) / 2)} ${134 - (9 - 2 * i) * 12} ${n1(x2)} 134`, cols[i], 2.2);
  }
  for (let k = 0; k < 10; k++) b += text(X(k), 154, String(k + 1), { size: 14 });
  b += text(200, 62, 'every pair adds to 11', { size: 13, fill: EMR });
  b += text(200, 196, '5 pairs × 11 = 55', { size: 15, fill: AMB });
  b += text(200, 224, 'pairs = n ÷ 2,  each pair = first + last', { size: 11, op: 0.85 });
  return art('The numbers 1 to 10 in a row. Arcs join 1 with 10, 2 with 9, 3 with 8, 4 with 7 and 5 with 6. Every pair adds to 11, and 5 pairs times 11 is 55', b, 'Five arcs, each joining two numbers that total 11.');
})();

/** A unit square filled by 1/2, 1/4, 1/8, … */
const squareFig = (() => {
  let b = title('Halves that never overflow');
  b += rect(40, 50, 80, 160, SKY, soft(SKY), 2, 0) + text(80, 136, '1/2', { size: 16, fill: SKY });
  b += rect(120, 50, 80, 80, ROSE, soft(ROSE), 2, 0) + text(160, 95, '1/4', { size: 14, fill: ROSE });
  b += rect(120, 130, 40, 80, EMR, soft(EMR), 2, 0) + text(140, 174, '1/8', { size: 11, fill: EMR });
  b += rect(160, 130, 40, 40, AMB, soft(AMB), 2, 0) + text(180, 153, '1/16', { size: 9, fill: AMB });
  b += rect(160, 170, 20, 40, VIO, soft(VIO), 2, 0) + rect(180, 170, 20, 20, SKY, soft(SKY), 2, 0) + rect(180, 190, 10, 20, ROSE, soft(ROSE), 2, 0);
  b += rect(40, 50, 160, 160, INK, 'none', 2.4, 0);
  b += text(300, 92, '1/2 + 1/4 + 1/8 + …', { size: 12 }) + text(300, 114, 'fills the square', { size: 12, op: 0.85 });
  b += text(300, 158, 'sum = 1', { size: 18, fill: EMR });
  b += text(300, 194, 'a₁ = 1/2,  r = 1/2', { size: 11, op: 0.8 });
  return art('A square of area 1 cut into a half, a quarter, an eighth, a sixteenth and ever smaller pieces that together fill it, beside the statement one half plus one quarter plus one eighth and so on has sum 1', b, 'Each piece is half of the one before. All of them together are exactly the square.');
})();

/** From term 1 to term 20 in 19 steps of 3. */
const farTermFig = (() => {
  let b = title('Term 20 is 19 steps past term 1');
  b += line(50, 120, 150, 120, INK, 2) + line(150, 120, 290, 120, INK, 2, '3 7') + line(290, 120, 350, 120, INK, 2);
  const pts: [number, string, string][] = [[50, '5', 'a₁'], [84, '8', 'a₂'], [118, '11', 'a₃'], [350, '62', 'a₂₀']];
  for (const [x, v, s] of pts) b += dot(x, 120, 5, x === 350 ? EMR : SKY) + text(x, 144, v, { size: 13, fill: x === 350 ? EMR : INK }) + text(x, 100, s, { size: 11, op: 0.75 });
  b += path('M 50 112 Q 67 86 84 112', AMB, 2) + path('M 84 112 Q 101 86 118 112', AMB, 2);
  b += text(67, 80, '+3', { size: 11, fill: AMB }) + text(101, 80, '+3', { size: 11, fill: AMB });
  b += brace(50, 350, 168, '19 steps of +3 = 57', AMB);
  b += text(200, 228, 'a₂₀ = 5 + 57 = 62', { size: 14, fill: EMR });
  return art('A number line that starts at 5, 8 and 11, labelled a1, a2 and a3, then skips ahead to 62, labelled a20. A brace under the line reads 19 steps of +3 = 57, and below is a20 = 5 + 57 = 62', b, 'Count the gaps, not the terms: 20 terms have 19 gaps.');
})();

/** The parts of a sigma expression. */
const sigmaFig = (() => {
  let b = title('How to read sigma notation');
  b += text(130, 150, 'Σ', { size: 60, fill: VIO });
  b += text(130, 86, '5', { size: 14 }) + text(130, 184, 'k = 1', { size: 14 });
  b += text(206, 140, '(2k + 1)', { size: 22 });
  b += line(142, 80, 252, 80, ROSE, 1.6) + text(300, 84, 'stop at k = 5', { size: 11, fill: ROSE });
  b += line(162, 182, 250, 196, SKY, 1.6) + text(300, 202, 'start at k = 1', { size: 11, fill: SKY });
  b += text(324, 128, 'rule for', { size: 11, fill: EMR }) + text(324, 144, 'each term', { size: 11, fill: EMR });
  b += line(262, 134, 290, 134, EMR, 1.6);
  b += text(200, 240, '3 + 5 + 7 + 9 + 11 = 35', { size: 14, fill: AMB });
  return art('A large sigma with 5 above it and k = 1 below it, followed by the rule 2k + 1. Labels mark the start value, the stop value and the rule for each term. Below it is 3 + 5 + 7 + 9 + 11 = 35', b, 'Start at the bottom number, stop at the top number, and add every term the rule makes.');
})();

/** Twenty rows of seats widening from 12 to 50. */
const theaterFig = (() => {
  let b = title('A theater that widens row by row');
  for (let i = 0; i < 20; i++) {
    const w = (12 + 2 * i) * 5;
    b += rect(170 - w / 2, 40 + 9.2 * i, w, 6, i === 0 ? SKY : i === 19 ? ROSE : INK, i === 0 ? SKY : i === 19 ? ROSE : 'none', 1.2, 2);
  }
  b += text(304, 48, 'row 1: 12', { size: 11, fill: SKY, anchor: 'start' });
  b += text(304, 222, 'row 20: 50', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(348, 128, '+2 seats', { size: 11, op: 0.85 }) + text(348, 144, 'each row', { size: 11, op: 0.85 });
  b += text(170, 248, '20 rows in all', { size: 11, op: 0.8 });
  return art('Twenty rows of seats drawn as bars that widen evenly from the front row of 12 seats to the back row of 50 seats, each row 2 seats longer than the one before', b, 'The row lengths 12, 14, 16, …, 50 form an arithmetic sequence.');
})();

/** The forward list and the backward list stacked into a rectangle. */
const rectangleFig = (() => {
  let b = title('Two copies make a rectangle');
  for (let i = 0; i < 20; i++) {
    const a = 12 + 2 * i;
    const x = 60 + 14 * i;
    b += rect(x, 190 - 2 * a, 14, 2 * a, SKY, soft(SKY), 1.2, 0) + rect(x, 66, 14, 124 - 2 * a, ROSE, soft(ROSE), 1.2, 0);
  }
  b += text(100, 54, 'backward', { size: 11, fill: ROSE }) + text(300, 54, 'forward', { size: 11, fill: SKY });
  b += line(350, 66, 350, 190, EMR, 1.8) + line(345, 66, 355, 66, EMR, 1.8) + line(345, 190, 355, 190, EMR, 1.8);
  b += text(372, 133, '62', { size: 14, fill: EMR });
  b += brace(60, 340, 200, '20 columns', INK, 11);
  b += text(200, 246, '2S = 20 × 62, so S = 620', { size: 13, fill: AMB });
  return art('Twenty columns. In each column a blue bar for the forward list 12, 14, up to 50 sits under a red bar for the backward list 50, 48, down to 12, so every column has total height 62 and together they form a rectangle 20 wide and 62 tall', b, 'Every column totals 62. The blue staircase alone is half the rectangle.');
})();

/** S and 3S lined up so the middle terms cancel. */
const cancelFig = (() => {
  let b = title('Multiply by the ratio, then subtract');
  b += band(142, 62, 188, 64, AMB);
  const cols = [110, 160, 210, 260, 310, 362];
  const S = ['2', '6', '18', '54', '162'];
  const T = ['6', '18', '54', '162', '486'];
  b += text(56, 85, 'S =', { size: 14 }) + text(56, 117, '3S =', { size: 14 });
  S.forEach((v, i) => { b += text(cols[i], 85, v, { size: 14 }); if (i < 4) b += text(cols[i] + 25, 85, '+', { size: 12, op: 0.6 }); });
  T.forEach((v, i) => { b += text(cols[i + 1], 117, v, { size: 14 }); if (i < 4) b += text(cols[i + 1] + (i === 3 ? 27 : 25), 117, '+', { size: 12, op: 0.6 }); });
  b += line(30, 132, 384, 132, INK, 1.8);
  b += text(56, 158, '2S =', { size: 14, fill: EMR }) + text(236, 158, '486 − 2', { size: 14, fill: EMR });
  b += text(200, 194, 'the shaded terms appear in both rows and cancel', { size: 11, op: 0.85 });
  b += text(200, 228, 'S = 484 ÷ 2 = 242', { size: 15, fill: AMB });
  return art('The sum S = 2 + 6 + 18 + 54 + 162 written above 3S = 6 + 18 + 54 + 162 + 486, with the shared terms 6, 18, 54 and 162 shaded. Subtracting leaves 2S = 486 minus 2, so S = 242', b, 'Only the first term of S and the last term of 3S survive the subtraction.');
})();

/** Partial sums of 12 + 6 + 3 + … climbing to 24. */
const partialSumsFig = (() => {
  const ax = axes({ x: [0, 7], y: [0, 28] }, { ticks: { x: [1, 2, 3, 4, 5, 6], y: [6, 12, 18, 24] }, grid: true, pad: 40, xLabel: 'n', yLabel: 'sum' });
  let b = text(W / 2, 18, 'Partial sums climb toward 24', { size: 12, fill: VIO }) + ax.body;
  b += line(ax.X(0), ax.Y(24), ax.X(7), ax.Y(24), ROSE, 2, '6 5');
  b += text(ax.X(7) - 4, ax.Y(24) - 8, 'limit 24', { size: 11, fill: ROSE, anchor: 'end' });
  const sums = [12, 18, 21, 22.5, 23.25, 23.625];
  let d = '';
  sums.forEach((s, i) => { d += `${i ? ' L' : 'M'} ${n1(ax.X(i + 1))} ${n1(ax.Y(s))}`; });
  b += path(d, AMB, 1.8, 'none', '4 4');
  sums.forEach((s, i) => { b += dot(ax.X(i + 1), ax.Y(s), 5, AMB); });
  ['12', '18', '21'].forEach((s, i) => { b += text(ax.X(i + 1) + 9, ax.Y(sums[i]) + 16, s, { size: 11, fill: AMB, anchor: 'start' }); });
  return art('A graph of the running totals of 12 + 6 + 3 + 1.5 and so on. The dots at 12, 18, 21, 22.5, 23.25 and 23.625 rise toward a dashed horizontal line at 24 without crossing it', b, 'Each new term closes half of the remaining gap to 24.');
})();

/** A ball dropped from 10 m bouncing to 60% each time. */
const bounceFig = (() => {
  let b = title('Each bounce reaches 60% of the last');
  b += line(30, 200, 372, 200, INK, 2);
  b += arrow(50, 42, 50, 196, ROSE, 2.2) + circle(50, 36, 6, ROSE, ROSE, 1);
  b += text(22, 124, '10 m', { size: 11, fill: ROSE });
  const hs = [6, 3.6, 2.16, 1.296];
  const ws = [80, 62, 48, 36];
  let x = 50;
  hs.forEach((h, i) => {
    b += path(`M ${x} 200 Q ${x + ws[i] / 2} ${n1(200 - 32 * h)} ${x + ws[i]} 200`, SKY, 2.4);
    if (i < 3) b += text(x + ws[i] / 2, 200 - 16 * h - 8, ['6 m', '3.6 m', '2.16 m'][i], { size: 11, fill: SKY });
    x += ws[i];
  });
  b += text(300, 192, '…', { size: 14 });
  b += text(200, 230, 'down 10, then up and down 6, 3.6, 2.16, …', { size: 11, op: 0.85 });
  return art('A ball dropped from 10 meters. Its path falls straight down, then makes arcs that peak at 6 meters, 3.6 meters and 2.16 meters, each lower than the one before', b, 'The first drop is traveled once. Every bounce height is traveled twice.');
})();

// ══════════════════════════ Unit 11 deck ══════════════════════════

const U11: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Systems and matrices',
    body: 'A system is a set of equations that must all be true at once. You will solve systems with three unknowns, find where a line meets a parabola, and learn matrices, which store a whole system in a grid of numbers. By the end, a matrix inverse will solve a system in one multiplication.',
    art: sysToMatFig,
  },
  {
    kind: 'concept',
    head: 'Three unknowns: remove one letter at a time',
    body: 'A system with x, y and z needs three equations. Pick one letter and eliminate it twice, using two different pairs of equations. That leaves two equations in two letters, which you already know how to solve. Then substitute back to find the letter you removed.',
    why: 'Adding two true equations gives another true equation, so any combination you build is still satisfied by the solution. Choosing the combination so that one letter cancels shrinks the problem without changing its answer. Each equation is a flat plane in space, and three planes usually meet in exactly one point.',
    art: elimLadderFig,
    alt: { title: 'Substitute instead of eliminating', text: 'Solve one equation for a single letter, for example z = 6 − x − y. Replace z with that expression in the other two equations. They now contain only x and y, so you have a two by two system again. This is slower when no letter has a coefficient of 1, but it uses nothing except substitution.' },
  },
  {
    kind: 'concept',
    head: 'A line and a parabola can meet 2, 1 or 0 times',
    body: 'When both equations say "y =", set the two right sides equal. That gives one quadratic equation in x. Each real solution is the x-coordinate of a meeting point. Put each x back into the line to get its y.',
    why: 'A point lies on both graphs only when its coordinates satisfy both equations. Setting the two expressions for y equal asks exactly that question. The result is a quadratic, and a quadratic has two, one or no real solutions, which matches a line that crosses, touches or misses the curve.',
    formula: {
      tex: 'x^{2} + bx + c = mx + k',
      note: 'At a meeting point both graphs have the same y, so their rules are equal there.',
      parts: [
        { sym: 'x^{2} + bx + c', means: 'the height of the parabola at x', tone: 'warn' },
        { sym: 'mx + k', means: 'the height of the line at the same x', tone: 'accent' },
      ],
    },
    art: meetCountFig,
    alt: { title: 'Count with the discriminant', text: 'Move everything to one side so the quadratic equals zero, then look at b squared minus 4ac. A positive value means two meeting points. Zero means the line just touches the parabola at one point, so it is a tangent. A negative value means the line misses the parabola completely. You can count the meeting points before solving anything.' },
  },
  {
    kind: 'concept',
    head: 'A matrix is a grid of numbers',
    body: 'A matrix with 2 rows and 3 columns has size 2 × 3. Rows come first. Add two matrices of the same size by adding the entries in matching positions. Multiply by a plain number, called a SCALAR, by multiplying every entry. To multiply two matrices, each new entry is a row of the first times a column of the second.',
    why: 'Adding and scaling work entry by entry because each entry is a separate quantity, like the sales of one item on one day. Multiplication uses rows times columns because that is exactly what a system does: the row 4, 3 times the column x, y gives 4x + 3y, the left side of an equation.',
    compare: {
      cols: [
        { title: 'Add', tex: `${M([[1, 2], [3, 4]])} + ${M([[5, 0], [1, 2]])} = ${M([[6, 2], [4, 6]])}`, lines: ['Same size only', 'Match the positions'], tone: 'accent' },
        { title: 'Scalar multiple', tex: `3${M([[1, 2], [3, 4]])} = ${M([[3, 6], [9, 12]])}`, lines: ['Every entry is tripled'], tone: 'ok' },
        { title: 'Row times column', tex: `${M([['a', 'b']])}${M([['p'], ['q']])} = ap + bq`, lines: ['Multiply in pairs', 'Then add'], tone: 'warn' },
      ],
    },
    art: matrixSizeFig,
    alt: { title: 'Think of a spreadsheet', text: 'A matrix is a small spreadsheet. Adding two matrices is like adding the Saturday sheet to the Sunday sheet, cell by cell. A scalar multiple is like doubling every cell because prices doubled. A row times a column is like a price list times a shopping list: multiply each price by its quantity and add the results to get one total.' },
  },
  {
    kind: 'concept',
    head: 'The determinant and the inverse of a 2 × 2 matrix',
    body: 'The DETERMINANT of a 2 × 2 matrix is ad − bc. The INVERSE, written A⁻¹, is the matrix that undoes A: A times A⁻¹ is the identity matrix, which acts like the number 1. To build it, swap a and d, change the signs of b and c, and divide by the determinant. If the determinant is 0, there is no inverse.',
    why: 'Multiply the matrix with rows a, b and c, d by the matrix with rows d, −b and −c, a. The corners come out as ad − bc and the other two entries cancel to 0. Dividing by ad − bc turns those corners into 1, which is the identity. Division by zero is impossible, so a zero determinant blocks the inverse.',
    formula: {
      tex: `A = ${M([['a', 'b'], ['c', 'd']])} \\qquad A^{-1} = \\frac{1}{ad - bc}${M([['d', '-b'], ['-c', 'a']])}`,
      note: 'Swap the main diagonal, flip the signs on the other diagonal, divide by the determinant.',
      parts: [
        { sym: 'ad - bc', means: 'the determinant of A; it must not be 0', tone: 'warn' },
        { sym: 'd,\\ a', means: 'the main diagonal entries, swapped', tone: 'ok' },
        { sym: '-b,\\ -c', means: 'the other two entries with their signs changed', tone: 'bad' },
      ],
    },
    art: detFig,
    alt: { title: 'Like a reciprocal', text: 'For plain numbers, the reciprocal of 5 is one fifth because 5 times one fifth is 1. To solve 5x = 20 you multiply both sides by one fifth. The inverse matrix plays the same part for matrices. The number 0 has no reciprocal, and a matrix with determinant 0 has no inverse for the same kind of reason.' },
  },
  {
    kind: 'example',
    head: 'Three equations, three unknowns',
    body: 'Solve x + y + z = 6, 2x − y + z = 3 and x + 2y − z = 2. The third equation has −z, so adding it to either of the others removes z.',
    steps: {
      steps: [
        { tex: '(x + y + z) + (x + 2y - z) = 6 + 2 \\;\\Rightarrow\\; 2x + 3y = 8', text: 'Add the first and third equations, because +z and −z cancel and leave only x and y.' },
        { tex: '(2x - y + z) + (x + 2y - z) = 3 + 2 \\;\\Rightarrow\\; 3x + y = 5', text: 'Add the second and third equations to remove z again, giving a second equation in x and y.' },
        { tex: 'y = 5 - 3x \\;\\Rightarrow\\; 2x + 3(5 - 3x) = 8 \\;\\Rightarrow\\; x = 1', text: 'Solve the smaller system by substitution, since y has coefficient 1 in the second new equation.' },
        { tex: 'y = 5 - 3(1) = 2, \\qquad z = 6 - 1 - 2 = 3', text: 'Substitute back to find y, then use the first original equation to find z.' },
      ],
      answer: '(x,\\ y,\\ z) = (1,\\ 2,\\ 3)',
    },
    art: addPairsFig,
    alt: { title: 'Substitute for z first', text: 'From the first equation, z = 6 − x − y. Put that into the second equation to get x − 2y = −3, and into the third to get 2x + 3y = 8. From the first of these, x = 2y − 3. Then 2(2y − 3) + 3y = 8 gives 7y = 14, so y = 2, x = 1 and z = 3. The same point appears.' },
  },
  {
    kind: 'example',
    head: 'Where a line meets a parabola',
    body: 'Find the points where y = x² − 2x − 3 meets y = x + 1. Both rules give y, so set them equal and solve the quadratic.',
    steps: {
      steps: [
        { tex: 'x^{2} - 2x - 3 = x + 1', text: 'Set the two expressions equal, because the graphs share the same y at a meeting point.' },
        { tex: 'x^{2} - 3x - 4 = 0', text: 'Subtract x and 1 from both sides so the quadratic equals zero and can be factored.' },
        { tex: '(x - 4)(x + 1) = 0 \\;\\Rightarrow\\; x = 4 \\text{ or } x = -1', text: 'Factor into two brackets, since −4 and 1 multiply to −4 and add to −3.' },
        { tex: 'y = 4 + 1 = 5, \\qquad y = -1 + 1 = 0', text: 'Put each x into the line, the easier rule, to get the matching y value.' },
      ],
      answer: '(4,\\ 5) \\text{ and } (-1,\\ 0)',
    },
    table: {
      head: ['x', 'x² − 2x − 3', 'x + 1'],
      rows: [['−1', '0', '0'], ['0', '−3', '1'], ['2', '−3', '3'], ['4', '5', '5']],
      note: 'The outputs match only at x = −1 and x = 4.',
    },
    art: lineParabolaFig,
    alt: { title: 'Read it from a table', text: 'Make a table of values for both rules. At x = −1 the parabola gives 1 + 2 − 3 = 0 and the line gives 0. At x = 4 the parabola gives 16 − 8 − 3 = 5 and the line gives 5. The two rows where the outputs match are the meeting points. Between them the line is above the parabola.' },
  },
  {
    kind: 'example',
    head: 'Scale, then add',
    body: 'Let A have rows 2, −1 and 0, 3. Let B have rows 1, 4 and −2, 5. Find 2A + B. Do the scalar multiple first, then add matching entries.',
    steps: {
      steps: [
        { tex: `2A = ${M([[4, -2], [0, 6]])}`, text: 'Multiply every entry of A by 2, because a scalar multiplies the whole matrix.' },
        { tex: `2A + B = ${M([['4 + 1', '-2 + 4'], ['0 + (-2)', '6 + 5']])}`, text: 'Add entries that sit in the same row and the same column of the two matrices.' },
        { tex: `2A + B = ${M([[5, 2], [-2, 11]])}`, text: 'Simplify each of the four sums to get the entries of the final matrix.' },
      ],
      answer: `2A + B = ${M([[5, 2], [-2, 11]])}`,
    },
    art: scaleAddFig,
    alt: { title: 'One entry at a time', text: 'You can skip writing 2A. For each position, double the entry of A and add the entry of B straight away. Top left is 2 times 2 plus 1, which is 5. Top right is 2 times −1 plus 4, which is 2. Bottom left is 0 minus 2, which is −2. Bottom right is 6 plus 5, which is 11.' },
  },
  {
    kind: 'example',
    head: 'Multiply two 2 × 2 matrices',
    body: 'Multiply the matrix with rows 1, 2 and 3, 4 by the matrix with rows 5, 6 and 7, 8. Each entry of the answer uses one row of the first matrix and one column of the second.',
    formula: {
      tex: `${M([['a', 'b'], ['c', 'd']])}${M([['p', 'q'], ['r', 's']])} = ${M([['ap + br', 'aq + bs'], ['cp + dr', 'cq + ds']])}`,
      note: 'The entry in row i, column j is row i of the first matrix times column j of the second.',
      parts: [
        { sym: 'ap + br', means: 'row 1 times column 1', tone: 'accent' },
        { sym: 'aq + bs', means: 'row 1 times column 2', tone: 'warn' },
        { sym: 'cq + ds', means: 'row 2 times column 2', tone: 'ok' },
      ],
    },
    steps: {
      steps: [
        { tex: '1(5) + 2(7) = 19', text: 'Row 1 times column 1 gives the top left entry: multiply in pairs, then add.' },
        { tex: '1(6) + 2(8) = 22', text: 'Row 1 times column 2 gives the top right entry, using the same row again.' },
        { tex: '3(5) + 4(7) = 43, \\qquad 3(6) + 4(8) = 50', text: 'Row 2 times each column gives the two bottom entries in exactly the same way.' },
      ],
      answer: M([[19, 22], [43, 50]]),
    },
    art: rowColFig,
    alt: { title: 'Split into columns', text: 'Treat the second matrix as two separate columns, 5, 7 and 6, 8. Multiply the first matrix by the column 5, 7 to get the column 19, 43. Multiply it by the column 6, 8 to get the column 22, 50. Place those two answer columns side by side. A matrix product is just several matrix times column products done together.' },
  },
  {
    kind: 'example',
    head: 'Find a determinant and an inverse',
    body: 'Let A have rows 4, 3 and 2, 2. Find its determinant and its inverse. Check the determinant first, because the inverse exists only when it is not 0.',
    steps: {
      steps: [
        { tex: '\\det A = 4(2) - 3(2) = 2', text: 'Multiply down the main diagonal and subtract the product of the other diagonal.' },
        { tex: M([[2, -3], [-2, 4]]), text: 'Swap the main diagonal entries 4 and 2, and change the signs of the other entries, 3 and 2.' },
        { tex: `A^{-1} = \\frac{1}{2}${M([[2, -3], [-2, 4]])} = ${M([[1, '-\\tfrac{3}{2}'], [-1, 2]])}`, text: 'Divide every entry by the determinant 2, which is the same as multiplying by one half.' },
        { tex: `${M([[4, 3], [2, 2]])}${M([[1, '-\\tfrac{3}{2}'], [-1, 2]])} = ${M([[1, 0], [0, 1]])}`, text: 'Multiply A by the result to check that the product is the identity matrix.' },
      ],
      answer: `\\det A = 2, \\qquad A^{-1} = ${M([[1, '-\\tfrac{3}{2}'], [-1, 2]])}`,
    },
    art: inverseFig,
    alt: { title: 'Solve for the inverse directly', text: 'Call the unknown inverse the matrix with rows p, q and r, s. Multiplying A by it must give the identity, so 4p + 3r = 1 and 2p + 2r = 0. The second says r = −p, so p = 1 and r = −1. In the same way 4q + 3s = 0 and 2q + 2s = 1 give q = −1.5 and s = 2.' },
  },
  {
    kind: 'example',
    head: 'Solve a system with the inverse',
    body: 'Solve 4x + 3y = 18 and 2x + 2y = 10. Written with matrices this is AX = B, where A holds the coefficients. Multiply both sides by A⁻¹ to get X.',
    formula: {
      tex: 'AX = B \\;\\Longrightarrow\\; X = A^{-1}B',
      note: 'Multiply by the inverse on the left of both sides.',
      parts: [
        { sym: 'A', means: 'the matrix of coefficients', tone: 'accent' },
        { sym: 'X', means: 'the column of unknowns x and y', tone: 'ok' },
        { sym: 'B', means: 'the column of totals on the right', tone: 'bad' },
      ],
    },
    steps: {
      steps: [
        { tex: `${M([[4, 3], [2, 2]])}${M([['x'], ['y']])} = ${M([[18], [10]])}`, text: 'Write the system as a coefficient matrix times the column of unknowns equals the totals.' },
        { tex: `A^{-1} = ${M([[1, '-\\tfrac{3}{2}'], [-1, 2]])}`, text: 'Use the inverse found in the last example, since the coefficient matrix is the same A.' },
        { tex: `${M([['x'], ['y']])} = A^{-1}B = ${M([['1(18) - \\tfrac{3}{2}(10)'], ['-1(18) + 2(10)']])}`, text: 'Multiply the inverse by the column of totals, taking each row times the column.' },
        { tex: `${M([['x'], ['y']])} = ${M([[3], [2]])}`, text: 'Simplify each entry, then read x from the top and y from the bottom.' },
      ],
      answer: 'x = 3,\\quad y = 2',
    },
    art: twoLinesFig,
    alt: { title: 'Graph the two lines', text: 'Each equation is a straight line. The first passes through 0, 6 and 4.5, 0. The second passes through 0, 5 and 5, 0. Draw both and they cross at the point 3, 2. That crossing point is the only pair of values that makes both equations true, so it is the solution.' },
  },
  {
    kind: 'example',
    head: 'Another way: elimination on the same system',
    body: 'Solve 4x + 3y = 18 and 2x + 2y = 10 again, this time without matrices. Doubling the second equation makes the x terms match, so subtracting removes x.',
    steps: {
      steps: [
        { tex: '2(2x + 2y) = 2(10) \\;\\Rightarrow\\; 4x + 4y = 20', text: 'Double the second equation so that both equations contain exactly the term 4x.' },
        { tex: '(4x + 4y) - (4x + 3y) = 20 - 18 \\;\\Rightarrow\\; y = 2', text: 'Subtract the first equation from the new one, because the 4x terms cancel out.' },
        { tex: '2x + 2(2) = 10 \\;\\Rightarrow\\; x = 3', text: 'Substitute y = 2 into the second original equation and solve for x.' },
      ],
      answer: 'x = 3,\\quad y = 2',
    },
    art: stackSubtractFig,
    alt: { title: 'Substitution', text: 'Divide the second equation by 2 to get x + y = 5, so y = 5 − x. Replace y in the first equation: 4x + 3(5 − x) = 18. That simplifies to x + 15 = 18, so x = 3 and then y = 2. Three methods, inverse, elimination and substitution, all land on the same point.' },
  },
  {
    kind: 'protip',
    head: 'Check the determinant before anything else',
    body: 'Find ad − bc first. If it is 0, stop: the matrix has no inverse, and the system has either no solution or infinitely many. If it is not 0, there is exactly one solution.',
    compare: {
      cols: [
        { title: 'det is not 0', tex: '4(2) - 3(2) = 2', lines: ['The inverse exists', 'The lines cross once'], tone: 'ok' },
        { title: 'det = 0', tex: '2(2) - 4(1) = 0', lines: ['No inverse', 'The lines are parallel or identical'], tone: 'bad' },
      ],
      note: 'One subtraction tells you what kind of answer to expect.',
    },
    art: parallelFig,
  },
  {
    kind: 'trap',
    head: 'Trap: AB is usually not BA',
    body: 'With numbers, 3 × 5 and 5 × 3 are equal. With matrices the order matters. Swapping the order changes which rows meet which columns, so the product usually changes. Keep the order the problem gives, and put A⁻¹ on the left when you solve AX = B.',
    compare: {
      cols: [
        { title: 'A times B', tex: `${M([[1, 2], [3, 4]])}${M([[0, 1], [1, 0]])} = ${M([[2, 1], [4, 3]])}`, lines: ['The columns of A trade places'], tone: 'accent' },
        { title: 'B times A', tex: `${M([[0, 1], [1, 0]])}${M([[1, 2], [3, 4]])} = ${M([[3, 4], [1, 2]])}`, lines: ['The rows of A trade places'], tone: 'warn' },
      ],
      note: 'Same two matrices, different order, different answer.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: three ticket prices',
    body: 'A cinema sells adult, student and child tickets. One of each costs 24 dollars. Two adult, one student and three child tickets cost 46 dollars. Three adult, two student and one child ticket cost 52 dollars. Find each price.',
    steps: {
      steps: [
        { tex: 'a + s + c = 24, \\quad 2a + s + 3c = 46, \\quad 3a + 2s + c = 52', text: 'Name the three prices and write one equation for each order described in the story.' },
        { tex: '(2a + s + 3c) - (a + s + c) = 46 - 24 \\;\\Rightarrow\\; a + 2c = 22', text: 'Subtract the first equation from the second, because each has exactly one s to cancel.' },
        { tex: '(3a + 2s + c) - 2(a + s + c) = 52 - 48 \\;\\Rightarrow\\; a - c = 4', text: 'Subtract twice the first equation from the third so that the 2s terms cancel too.' },
        { tex: '(a + 2c) - (a - c) = 22 - 4 \\;\\Rightarrow\\; 3c = 18 \\;\\Rightarrow\\; c = 6', text: 'Subtract the two new equations to remove a, leaving one equation in c alone.' },
        { tex: 'a = 4 + 6 = 10, \\qquad s = 24 - 10 - 6 = 8', text: 'Substitute back into a − c = 4, then into the first equation, to find a and s.' },
      ],
      answer: '\\text{adult } 10,\\ \\text{student } 8,\\ \\text{child } 6 \\text{ dollars}',
    },
  },
  {
    kind: 'summary',
    head: 'Systems and matrices on one page',
    body: 'Three unknowns: eliminate one letter twice, solve the 2 × 2 system, substitute back.\nLine and parabola: set the rules equal and solve the quadratic. Expect 2, 1 or 0 points.\nMatrices: add and scale entry by entry, multiply rows by columns, and keep the order.\nFor a 2 × 2 matrix, det = ad − bc. When it is not 0, X = A⁻¹B solves AX = B.',
    table: {
      head: ['Task', 'What to do'],
      rows: [
        ['3 unknowns', 'eliminate, eliminate, substitute back'],
        ['Line and parabola', 'set equal, solve the quadratic'],
        ['A + B, kA', 'work entry by entry'],
        ['AB', 'row times column for each entry'],
        ['Inverse', 'swap, flip signs, divide by ad − bc'],
      ],
    },
  },
];

// ══════════════════════════ Unit 12 deck ══════════════════════════

const U12: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Sequences and series',
    body: 'A SEQUENCE is an ordered list of numbers that follows a rule. A SERIES is what you get when you add the terms of a sequence. You will write rules for arithmetic and geometric sequences, read sigma notation, and find sums quickly, including one sum that goes on forever.',
    art: twoPatternsFig,
  },
  {
    kind: 'concept',
    head: 'Arithmetic sequences: add the same number each time',
    body: 'In an ARITHMETIC sequence each term is the one before plus a fixed number d, the common difference. The RECURSIVE rule says how to get the next term from the last one. The EXPLICIT rule jumps straight to term n. For 3, 7, 11, 15 the difference is d = 4.',
    why: 'To reach term n from term 1 you take one step for each gap between them, and there are n − 1 gaps, not n. Every step adds d, so the total added is (n − 1) times d. That is why the rule has n − 1 in it, and why the graph of the terms is a straight line with slope d.',
    formula: {
      tex: 'a_n = a_1 + (n - 1)d',
      note: 'Start at the first term and take n − 1 steps of size d.',
      parts: [
        { sym: 'a_n', means: 'the term in position n', tone: 'accent' },
        { sym: 'a_1', means: 'the first term of the sequence', tone: 'ok' },
        { sym: 'd', means: 'the common difference between neighbors', tone: 'warn' },
        { sym: 'n - 1', means: 'the number of steps from term 1 to term n', tone: 'plain' },
      ],
    },
    compare: {
      cols: [
        { title: 'Recursive', tex: 'a_1 = 3,\\quad a_n = a_{n-1} + 4', lines: ['Needs the term before', 'Good for building a list'], tone: 'accent' },
        { title: 'Explicit', tex: 'a_n = 3 + 4(n - 1)', lines: ['Needs only n', 'Good for far-away terms'], tone: 'ok' },
      ],
      note: 'Both rules describe 3, 7, 11, 15, …',
    },
    art: jumpsFig,
    alt: { title: 'A line with whole-number inputs', text: 'Plot the term number across and the term value up. The points 1, 3 and 2, 7 and 3, 11 lie on a straight line, because the value rises by the same 4 for every step of 1. The common difference is the slope. An arithmetic sequence is a linear function whose inputs are only 1, 2, 3 and so on.' },
  },
  {
    kind: 'concept',
    head: 'Geometric sequences: multiply by the same number each time',
    body: 'In a GEOMETRIC sequence each term is the one before times a fixed number r, the common ratio. For 2, 6, 18, 54 the ratio is r = 3. Find r by dividing any term by the term before it. The recursive rule is aₙ = r × aₙ₋₁.',
    why: 'Going from term 1 to term n takes n − 1 multiplications by r, and repeated multiplication is what an exponent counts. So the terms behave like an exponential function with base r. When r is bigger than 1 the terms grow faster and faster, and when r is between 0 and 1 they shrink toward 0.',
    formula: {
      tex: 'a_n = a_1 \\cdot r^{\\,n-1}',
      note: 'Start at the first term and multiply by r a total of n − 1 times.',
      parts: [
        { sym: 'a_1', means: 'the first term of the sequence', tone: 'ok' },
        { sym: 'r', means: 'the common ratio between neighbors', tone: 'warn' },
        { sym: 'n - 1', means: 'how many times you multiply by r', tone: 'plain' },
      ],
    },
    art: triplingFig,
    alt: { title: 'Compare with unit 9', text: 'This is the exponential growth from unit 9, sampled only at whole-number inputs. A savings balance that grows 5 percent a year forms a geometric sequence with ratio 1.05. A dose of medicine that halves every hour forms one with ratio one half. The ratio is the growth factor, and the first term is the starting amount.' },
  },
  {
    kind: 'concept',
    head: 'Sigma notation and the arithmetic series',
    body: 'The Greek letter Σ (sigma) means "add up". The number below is where the counter k starts, the number above is where it stops, and the rule beside it makes each term. For an arithmetic series, pair the first term with the last: every pair has the same total. So the sum is the number of terms times the average of the first and last.',
    why: 'Moving one place in from the left adds d, and moving one place in from the right subtracts d. The two changes cancel, so the second pair has the same total as the first pair, and so does every other pair. There are n ÷ 2 pairs, each worth the first plus the last, which gives the formula.',
    formula: {
      tex: 'S_n = \\sum_{k=1}^{n} a_k = \\frac{n(a_1 + a_n)}{2}',
      note: 'Number of terms times the average of the first and last term.',
      parts: [
        { sym: 'S_n', means: 'the sum of the first n terms', tone: 'accent' },
        { sym: 'n', means: 'how many terms are added', tone: 'plain' },
        { sym: 'a_1 + a_n', means: 'the first term plus the last term; every pair has this total', tone: 'ok' },
      ],
    },
    art: pairingFig,
    alt: { title: 'Average times count', text: 'The terms of an arithmetic sequence are evenly spaced, so their average sits exactly halfway between the first and the last. For 1 to 10 the average is 5.5. A sum is always the average times the number of items, so the total is 5.5 times 10, which is 55. This view also works when the number of terms is odd.' },
  },
  {
    kind: 'concept',
    head: 'Geometric series: finite and infinite',
    body: 'To add n terms of a geometric sequence, use Sₙ = a₁(1 − rⁿ) ÷ (1 − r). If the ratio is between −1 and 1, the terms shrink so fast that even infinitely many of them have a finite sum: S = a₁ ÷ (1 − r). If |r| ≥ 1 the infinite sum does not exist.',
    why: 'Write the sum S, then multiply it by r. The two lists share every term except the first of S and the last of rS. Subtracting leaves S − rS = a₁ − a₁rⁿ, and dividing by 1 − r gives the formula. When |r| < 1 the power rⁿ gets as close to 0 as you like, so only a₁ ÷ (1 − r) remains.',
    formula: {
      tex: 'S_n = \\frac{a_1(1 - r^{n})}{1 - r} \\qquad S_\\infty = \\frac{a_1}{1 - r}\\ \\ (|r| < 1)',
      note: 'The second formula is the first one after rⁿ has shrunk to 0.',
      parts: [
        { sym: 'a_1', means: 'the first term of the series', tone: 'ok' },
        { sym: 'r', means: 'the common ratio, which must not equal 1', tone: 'warn' },
        { sym: 'r^{n}', means: 'shrinks toward 0 as n grows when |r| < 1', tone: 'plain' },
      ],
    },
    art: squareFig,
    alt: { title: 'Walk halfway to the wall', text: 'Stand one meter from a wall. Walk half the distance, then half of what is left, then half again. Your steps are one half, one quarter, one eighth and so on. You never pass the wall, and you get as close as you like, so the steps add up to exactly 1 meter. The formula agrees: one half divided by one half is 1.' },
  },
  {
    kind: 'example',
    head: 'Find a far-away term',
    body: 'The sequence 5, 8, 11, 14, … is arithmetic. Find its 20th term. Writing out twenty terms is slow, so use the explicit rule.',
    steps: {
      steps: [
        { tex: 'd = 8 - 5 = 3', text: 'Subtract neighbors to find the common difference, and check that 11 − 8 matches it.' },
        { tex: 'a_{20} = 5 + (20 - 1)(3)', text: 'Use the explicit rule with 19 steps, since term 20 is 19 gaps after term 1.' },
        { tex: 'a_{20} = 5 + 57 = 62', text: 'Multiply 19 by 3 first, then add the starting term 5 to finish.' },
      ],
      answer: 'a_{20} = 62',
    },
    art: farTermFig,
    alt: { title: 'Rewrite as a line', text: 'Simplify the rule first. 5 plus 3 times n − 1 is 3n + 2. Check it: n = 1 gives 5 and n = 2 gives 8. Now term 20 is 3 times 20 plus 2, which is 62. The simplified rule looks like y = mx + b, with the common difference as the slope.' },
  },
  {
    kind: 'example',
    head: 'Find a term of a geometric sequence',
    body: 'The sequence 3, 6, 12, 24, … is geometric. Find its 8th term. First find the ratio, then use the explicit rule.',
    steps: {
      steps: [
        { tex: 'r = \\frac{6}{3} = 2', text: 'Divide a term by the one before it to find the common ratio, and check 12 ÷ 6.' },
        { tex: 'a_8 = 3 \\cdot 2^{\\,8-1} = 3 \\cdot 2^{7}', text: 'Use the explicit rule with exponent 7, because term 8 is 7 multiplications after term 1.' },
        { tex: 'a_8 = 3 \\cdot 128 = 384', text: 'Work out the power 2⁷ = 128 first, then multiply by the first term 3.' },
      ],
      answer: 'a_8 = 384',
    },
    table: {
      head: ['n', 'aₙ'],
      rows: [['1', '3'], ['2', '6'], ['3', '12'], ['4', '24'], ['5', '48'], ['6', '96'], ['7', '192'], ['8', '384']],
      note: 'Each entry is double the one above it.',
    },
    alt: { title: 'Keep doubling', text: 'Eight terms is short enough to list. Start at 3 and double each time: 3, 6, 12, 24, 48, 96, 192, 384. Count the positions to be sure the last one is the eighth. Listing is safe for small term numbers, and it is a good check on the exponent in the formula.' },
  },
  {
    kind: 'example',
    head: 'Read sigma notation',
    body: 'Evaluate the sum of 2k + 1 for k from 1 to 5. The counter k takes each whole number from the bottom value to the top value. Substitute each one into the rule and add the results.',
    steps: {
      steps: [
        { tex: 'k = 1, 2, 3, 4, 5 \\;\\to\\; 3,\\ 5,\\ 7,\\ 9,\\ 11', text: 'Substitute each value of k into the rule 2k + 1 to produce the five terms.' },
        { tex: '\\sum_{k=1}^{5} (2k + 1) = 3 + 5 + 7 + 9 + 11', text: 'Write the sigma as a plain addition, which is all the symbol really means.' },
        { tex: '\\frac{5(3 + 11)}{2} = 35', text: 'The terms are arithmetic, so use pairs: five terms times the average of 3 and 11.' },
      ],
      answer: '\\sum_{k=1}^{5} (2k + 1) = 35',
    },
    art: sigmaFig,
    alt: { title: 'Split the sum', text: 'Add the two parts of the rule separately. The sum of 2k for k from 1 to 5 is 2 times 1 + 2 + 3 + 4 + 5, which is 2 times 15, or 30. The sum of the constant 1 taken five times is 5. Together that is 35. Splitting works because addition can be done in any order.' },
  },
  {
    kind: 'example',
    head: 'Word problem: seats in a theater',
    body: 'A theater has 20 rows. The front row has 12 seats and each row behind it has 2 more seats than the row in front. How many seats are there in all? Picture the rows first: they form an arithmetic sequence.',
    steps: {
      steps: [
        { tex: 'a_1 = 12, \\quad d = 2, \\quad n = 20', text: 'Read the first term, the common difference and the number of terms from the story.' },
        { tex: 'a_{20} = 12 + 19(2) = 50', text: 'Find the last row with the explicit rule, because the sum formula needs the last term.' },
        { tex: 'S_{20} = \\frac{20(12 + 50)}{2}', text: 'Pair the first row with the last row, which makes ten pairs of 62 seats.' },
        { tex: 'S_{20} = 10 \\cdot 62 = 620', text: 'Multiply the number of pairs by the total of each pair to get the sum.' },
      ],
      answer: 'S_{20} = 620 \\text{ seats}',
    },
    art: theaterFig,
    alt: { title: 'Use the average row', text: 'The rows grow evenly from 12 seats to 50 seats, so the average row has 12 plus 50, divided by 2, which is 31 seats. Twenty rows with an average of 31 seats hold 20 times 31, which is 620 seats. Thinking of the average row turns the whole sum into one multiplication.' },
  },
  {
    kind: 'example',
    head: 'Another way: add the list forward and backward',
    body: 'Find the theater total again. Write the sum once from row 1 to row 20 and once from row 20 to row 1. Then add the two lists column by column.',
    steps: {
      steps: [
        { tex: 'S = 12 + 14 + \\dots + 48 + 50', text: 'Write the sum forward, from the smallest row to the largest row of seats.' },
        { tex: 'S = 50 + 48 + \\dots + 14 + 12', text: 'Write the same sum backward underneath, so each column holds one small and one large row.' },
        { tex: '2S = 62 + 62 + \\dots + 62 = 20 \\cdot 62 = 1240', text: 'Add the columns: each of the 20 columns totals 62, since one list rises by 2 while the other falls by 2.' },
        { tex: 'S = \\frac{1240}{2} = 620', text: 'Halve the result, because the two lists together counted every seat exactly twice.' },
      ],
      answer: 'S = 620 \\text{ seats}',
    },
    art: rectangleFig,
    alt: { title: 'Build a rectangle', text: 'Draw the rows as bars that step up from 12 to 50. Make a second copy, turn it upside down, and fit it on top. The two staircases lock into a rectangle that is 20 bars wide and 62 tall, so it holds 1240 seats. The theater is half of that rectangle, which is 620 seats.' },
  },
  {
    kind: 'example',
    head: 'Add a finite geometric series',
    body: 'Find 2 + 6 + 18 + 54 + 162. Each term is 3 times the one before, so this is a geometric series with five terms.',
    steps: {
      steps: [
        { tex: 'a_1 = 2, \\quad r = 3, \\quad n = 5', text: 'Identify the first term, the common ratio and the number of terms being added.' },
        { tex: 'S_5 = \\frac{2(1 - 3^{5})}{1 - 3}', text: 'Substitute into the finite geometric sum formula, keeping the brackets around each part.' },
        { tex: 'S_5 = \\frac{2(1 - 243)}{-2} = \\frac{-484}{-2}', text: 'Work out 3⁵ = 243 first, then simplify the top and the bottom separately.' },
        { tex: 'S_5 = 242', text: 'Divide the two negative numbers, which gives a positive sum as expected here.' },
      ],
      answer: 'S_5 = 242',
    },
    art: cancelFig,
    alt: { title: 'Multiply and subtract', text: 'Call the sum S. Three times S is 6 + 18 + 54 + 162 + 486. Subtract S from it. The terms 6, 18, 54 and 162 appear in both lists and cancel, leaving 2S = 486 − 2 = 484. So S is 242. This is the trick that proves the formula, done with actual numbers.' },
  },
  {
    kind: 'example',
    head: 'Add an infinite geometric series',
    body: 'Find 12 + 6 + 3 + 1.5 + … if the pattern continues forever. Each term is half the one before. Since the ratio is between −1 and 1, the sum exists.',
    steps: {
      steps: [
        { tex: 'r = \\frac{6}{12} = \\frac{1}{2}', text: 'Divide neighbors to find the ratio, and confirm that its size is less than 1.' },
        { tex: 'S = \\frac{a_1}{1 - r} = \\frac{12}{1 - \\frac{1}{2}}', text: 'Use the infinite sum formula, which is allowed only because the terms shrink toward zero.' },
        { tex: 'S = \\frac{12}{\\frac{1}{2}} = 24', text: 'Dividing by one half is the same as multiplying by 2, so the sum is 24.' },
      ],
      answer: 'S = 24',
    },
    art: partialSumsFig,
    alt: { title: 'Watch the partial sums', text: 'Add the terms one at a time: 12, then 18, then 21, then 22.5, then 23.25. Each new total closes half of the remaining gap to 24. The gap goes 12, 6, 3, 1.5 and keeps halving, so it shrinks toward 0 but the total never passes 24. The sum of the whole series is the number being approached, 24.' },
  },
  {
    kind: 'protip',
    head: 'Subtract or divide to name the sequence',
    body: 'Test neighbors two ways. If the differences are all equal, the sequence is arithmetic. If the quotients are all equal, it is geometric. Check at least two pairs before you decide.',
    compare: {
      cols: [
        { title: '2, 5, 8, 11', tex: '5 - 2 = 8 - 5 = 3', lines: ['Same difference', 'Arithmetic, d = 3'], tone: 'accent' },
        { title: '2, 6, 18, 54', tex: '\\frac{6}{2} = \\frac{18}{6} = 3', lines: ['Same ratio', 'Geometric, r = 3'], tone: 'ok' },
        { title: '1, 4, 9, 16', tex: '3,\\ 5,\\ 7 \\qquad 4,\\ 2.25', lines: ['Neither stays constant', 'Not arithmetic, not geometric'], tone: 'warn' },
      ],
    },
  },
  {
    kind: 'trap',
    head: 'Trap: the exponent is n − 1, not n',
    body: 'The first term has had zero steps applied to it, so term n has had n − 1 steps. For 3, 6, 12, … the 5th term is 3 × 2⁴ = 48, not 3 × 2⁵ = 96. Test your rule with n = 1: it must give back the first term.',
    compare: {
      cols: [
        { title: 'Correct', tex: 'a_5 = 3 \\cdot 2^{4} = 48', lines: ['n = 1 gives 3', 'Matches the list'], tone: 'ok' },
        { title: 'Off by one', tex: '3 \\cdot 2^{5} = 96', lines: ['n = 1 gives 6', 'That is the 6th term'], tone: 'bad' },
      ],
      note: 'The list is 3, 6, 12, 24, 48, 96.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: the bouncing ball',
    body: 'A ball is dropped from 10 meters. After each bounce it rises to 60% of the height it just fell from. If it could bounce forever, how far would it travel in total? Split the trip into the first drop and the bounces.',
    steps: {
      steps: [
        { tex: '10 \\cdot 0.6 = 6', text: 'Find the first bounce height, which is 60 percent of the 10 meter drop.' },
        { tex: '6 + 3.6 + 2.16 + \\dots = \\frac{6}{1 - 0.6} = 15', text: 'The bounce heights form an infinite geometric series with first term 6 and ratio 0.6.' },
        { tex: '2 \\cdot 15 = 30', text: 'Each bounce is traveled twice, once going up and once coming down, so double it.' },
        { tex: '10 + 30 = 40', text: 'Add the first drop of 10 meters, which is traveled only once.' },
      ],
      answer: '40 \\text{ meters}',
    },
    art: bounceFig,
  },
  {
    kind: 'summary',
    head: 'Sequences and series on one page',
    body: 'Arithmetic sequences add d at each step. Geometric sequences multiply by r at each step.\nSigma means add the rule for every k from the bottom number to the top number.\nThe explicit rules use n − 1, because the first term has had no steps yet.\nAn infinite geometric series has a sum only when |r| < 1.',
    table: {
      head: ['', 'Arithmetic', 'Geometric'],
      rows: [
        ['Pattern', 'add d', 'multiply by r'],
        ['Term n', 'a₁ + (n − 1)d', 'a₁ × rⁿ⁻¹'],
        ['Sum of n terms', 'n(a₁ + aₙ) ÷ 2', 'a₁(1 − rⁿ) ÷ (1 − r)'],
        ['Infinite sum', 'none', 'a₁ ÷ (1 − r) if |r| < 1'],
      ],
    },
  },
];

export const A2_SLIDES_U11_12: SlideBank = {
  'A2-11': U11,
  'A2-12': U12,
};
