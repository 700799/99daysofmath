// The Math Story for the Algebra 2 course: how the cubic equation forced
// imaginary numbers on mathematicians. Illustrated the way the high-school and
// AP stories are, with a figure on every beat and no video.
import type { Story } from './stories';
import { tex, draw, label, line, arrow, INK, DIM, HI, OK, NO, SKY } from './mathFigure';

const box = (x: number, y: number, w: number, h: number, stroke: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="${stroke}" stroke-width="3"/>`;

const dot = (x: number, y: number, fill: string, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;

/** A sampled curve y = f(x), mapped to pixels by X and Y. */
function curve(f: (x: number) => number, x0: number, x1: number, X: (x: number) => number, Y: (y: number) => number, stroke: string): string {
  const n = 80;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    d += `${i ? ' L' : 'M'} ${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`;
  }
  return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="3.5"/>`;
}

/** The parabola y = x² + 1, which never comes down to the x-axis. */
const parabolaFigure = draw(
  'The parabola y equals x squared plus 1 on a grid. Its lowest point is at height 1, so it never touches the x-axis',
  line(40, 240, 360, 240, DIM, 2) +
    line(200, 285, 200, 50, DIM, 2) +
    curve((x) => x * x + 1, -2, 2, (x) => 200 + 50 * x, (y) => 240 - 38 * y, HI) +
    dot(200, 202, HI) +
    label(200, 28, 'y = x² + 1 never reaches 0', { size: 15, fill: INK }) +
    label(214, 226, 'lowest value 1', { size: 13, fill: HI, anchor: 'start' }) +
    label(360, 262, 'y = 0', { size: 13, fill: DIM, anchor: 'end' }) +
    label(200, 306, 'so x² = −1 has no real solution', { size: 14, fill: NO }),
);

/** The cubic y = x³ − 15x − 4, which crosses the axis at x = 4. */
const cubicFigure = (() => {
  const X = (x: number) => 200 + 34 * x;
  const Y = (y: number) => 165 - 1.6 * y;
  return draw(
    'The graph of y equals x cubed minus 15x minus 4. It crosses the x-axis at x equals 4, marked with a dot',
    line(24, 165, 376, 165, DIM, 2) +
      line(200, 270, 200, 60, DIM, 2) +
      curve((x) => x * x * x - 15 * x - 4, -5, 5, X, Y, SKY) +
      dot(X(4), Y(0), HI, 7) +
      arrow(300, 138, 328, 158, HI, 3) +
      label(296, 134, 'x = 4', { size: 16, fill: HI, anchor: 'end' }) +
      label(200, 32, 'x³ = 15x + 4', { size: 17, fill: INK }) +
      label(40, 70, 'y = x³ − 15x − 4', { size: 13, fill: SKY, anchor: 'start' }) +
      label(200, 302, '4³ = 64 and 15 × 4 + 4 = 64', { size: 14, fill: OK }),
  );
})();

/** Bombelli's cube: square first, then multiply once more. */
const bombelliFigure = draw(
  'Two boxes joined by an arrow. The first says (2 plus root negative 1) squared equals 3 plus 4 root negative 1. Multiplying once more by 2 plus root negative 1 gives the second: the cube equals 2 plus 11 root negative 1',
  label(200, 36, 'cubing 2 + √−1', { size: 15, fill: INK }) +
    box(50, 60, 300, 52, HI) +
    label(200, 92, '(2 + √−1)² = 3 + 4√−1', { size: 16, fill: HI }) +
    arrow(200, 116, 200, 142, INK, 3) +
    label(216, 134, '× (2 + √−1)', { size: 13, fill: DIM, anchor: 'start' }) +
    box(50, 146, 300, 52, OK) +
    label(200, 178, '(2 + √−1)³ = 2 + 11√−1', { size: 16, fill: OK }) +
    label(200, 238, 'using (√−1)² = −1', { size: 14, fill: DIM }) +
    label(200, 278, 'and 11√−1 = √−121', { size: 15, fill: HI }),
);

/** The two cube roots added: the root parts cancel and 4 is left. */
const cancelFigure = draw(
  'Two boxes holding 2 plus root negative 1 and 2 minus root negative 1, with a plus sign between them. Lines lead down from both to the single answer 4',
  label(200, 40, 'add the two cube roots', { size: 15, fill: INK }) +
    box(30, 76, 150, 62, HI) +
    box(220, 76, 150, 62, SKY) +
    label(105, 114, '2 + √−1', { size: 18, fill: HI }) +
    label(295, 114, '2 − √−1', { size: 18, fill: SKY }) +
    label(200, 114, '+', { size: 20, fill: INK }) +
    line(105, 142, 190, 196, HI, 3) +
    line(295, 142, 210, 196, SKY, 3) +
    label(200, 232, '2 + 2 = 4', { size: 24, fill: OK }) +
    label(200, 274, 'the √−1 parts cancel', { size: 14, fill: DIM }),
);

/** The complex plane with 2 + i, 2 − i and their sum 4. */
const planeFigure = (() => {
  const X = (x: number) => 110 + 55 * x;
  const Y = (y: number) => 170 - 55 * y;
  return draw(
    'A plane with a real axis across and an imaginary axis up. The points 2 plus i and 2 minus i sit above and below the real axis, and their sum, 4, lies on the real axis',
    arrow(40, 170, 372, 170, DIM, 2) +
      arrow(110, 292, 110, 40, DIM, 2) +
      line(X(0), Y(0), X(2), Y(1), HI, 2, '6 5') +
      line(X(0), Y(0), X(2), Y(-1), SKY, 2, '6 5') +
      line(X(2), Y(1), X(4), Y(0), SKY, 2, '6 5') +
      line(X(2), Y(-1), X(4), Y(0), HI, 2, '6 5') +
      [1, 2, 3].map((v) => line(X(v), 165, X(v), 175, DIM, 2)).join('') +
      line(105, Y(1), 115, Y(1), DIM, 2) +
      line(105, Y(-1), 115, Y(-1), DIM, 2) +
      dot(X(2), Y(1), HI) +
      dot(X(2), Y(-1), SKY) +
      dot(X(4), Y(0), OK, 7) +
      label(X(2) + 10, Y(1) - 10, '2 + i', { size: 15, fill: HI, anchor: 'start' }) +
      label(X(2) + 10, Y(-1) + 22, '2 − i', { size: 15, fill: SKY, anchor: 'start' }) +
      label(X(4) + 4, Y(0) - 14, '4', { size: 18, fill: OK, anchor: 'start' }) +
      label(100, Y(1) + 5, 'i', { size: 13, fill: DIM, anchor: 'end' }) +
      label(100, Y(-1) + 5, '−i', { size: 13, fill: DIM, anchor: 'end' }) +
      label(372, 194, 'real', { size: 12, fill: DIM, anchor: 'end' }) +
      label(120, 48, 'imaginary', { size: 12, fill: DIM, anchor: 'start' }),
  );
})();

export const A2_STORIES: Story[] = [
  // ── Algebra 2 · Unit 3 Complex numbers and the quadratic formula ───────
  {
    id: 'A2-3-imaginary-numbers',
    domain: 'A2',
    unit: 3,
    title: 'Story: The numbers nobody wanted',
    subtitle: 'How one cubic equation with a plain answer forced the square root of a negative number into mathematics',
    learned:
      'The square root of a negative number is not a dead end. Treat it as a number that follows the usual rules, with i² = −1, and it can carry you to an ordinary real answer.',
    learnedFigure: tex(['i^2 = -1', '(2 + i) + (2 - i) = 4'], 'Imaginary parts can cancel and leave a real answer'),
    beats: [
      {
        head: 'A square is never negative',
        body: 'Square any real number and the result is zero or positive. Three squared is 9, and negative three squared is also 9. So among the real numbers the equation x² = −1 has no solution. On a graph you can see it: the parabola y = x² + 1 never comes down to the x-axis. It was easy to say that such an equation has no answer and move on.',
        figure: parabolaFigure,
      },
      {
        head: 'A formula for the cubic',
        body: 'In 1545 Gerolamo Cardano published a book called Ars Magna. In it was a formula for solving cubic equations, the ones with x³ in them. For a cubic written as x³ = px + q, the formula builds the answer out of the numbers p and q using a square root and two cube roots. The formula works. But for some cubics it does something nobody expected.',
        figure: tex(
          ['x^3 = px + q', 'D = \\left(\\tfrac{q}{2}\\right)^2 - \\left(\\tfrac{p}{3}\\right)^3', 'x = \\sqrt[3]{\\tfrac{q}{2} + \\sqrt{D}} + \\sqrt[3]{\\tfrac{q}{2} - \\sqrt{D}}'],
          'The cubic formula, in modern notation',
        ),
      },
      {
        head: 'An equation with a plain answer',
        body: 'Take the cubic x³ = 15x + 4. You can find a solution just by trying numbers. Put in x = 4. The left side is 4³, which is 64. The right side is 15 times 4 plus 4, which is also 64. So x = 4 is plainly a solution. Nothing strange so far. The trouble starts when you ask the formula for the same answer.',
        figure: cubicFigure,
      },
      {
        head: 'What the formula said',
        body: 'Here p is 15 and q is 4. Half of q is 2, and a third of p is 5. Under the square root the formula puts 2² − 5³, which is 4 − 125, or −121. So the formula asks for the square root of −121. With a quadratic you could stop there and say there is no solution. Here you cannot, because you already know the answer is 4.',
        figure: tex(
          ['D = 2^2 - 5^3 = 4 - 125 = -121', 'x = \\sqrt[3]{2 + \\sqrt{-121}} + \\sqrt[3]{2 - \\sqrt{-121}}'],
          'A real answer, hidden behind the square root of a negative',
        ),
      },
      {
        head: 'Bombelli keeps going',
        body: 'Rafael Bombelli took up the problem in his Algebra of 1572. He worked with those square roots anyway. He treated √−1 like any other number, with one extra rule: its square is −1. Then he multiplied. He showed that (2 + √−1)³ comes out as 2 + 11√−1, and 11√−1 is the same as √−121. So a cube root of 2 + √−121 is simply 2 + √−1.',
        figure: bombelliFigure,
      },
      {
        head: 'The impossible parts cancel',
        body: 'In the same way Bombelli showed that (2 − √−1)³ = 2 − 11√−1. So the two cube roots in the formula are 2 + √−1 and 2 − √−1. Now add them, as the formula says. The √−1 parts are opposites and cancel. What is left is 2 + 2 = 4, the answer everyone could see from the start. The formula had been right all along.',
        figure: cancelFigure,
      },
      {
        head: 'From a trick to a plane',
        body: 'Later, Leonhard Euler introduced the symbol i for √−1. In the years around 1800, Wessel, Argand and Gauss pictured numbers such as 2 + i as points in a plane: 2 across and 1 up. In Unit 3 of this course you will add and multiply these complex numbers yourself, and use them in the quadratic formula when the number under the square root is negative.',
        figure: planeFigure,
      },
    ],
  },
];
