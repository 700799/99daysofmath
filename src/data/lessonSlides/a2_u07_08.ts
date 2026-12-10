import type { LessonSlide, SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, areaModel, arrow, art, axes, circle, dot, flow, funcGraph, line, path, rect, text } from '../slideArt';
import type { Axes, Range } from '../slideArt';

// Algebra 2 slide decks, units 07 and 08: radical functions and equations,
// then rational expressions and equations. Every figure draws the function or
// the expression its slide works with.

const title = (s: string) => text(W / 2, 26, s, { size: 13, fill: VIO });
const soft = (c: string) => `${c}33`;
const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

/** Axes with a headline, for graphs that need labels funcGraph cannot place. */
const plot = (head: string, r: Range, tx: number[], ty: number[], draw: (ax: Axes) => string, xLabel = 'x', yLabel = 'y'): string => {
  const ax = axes(r, { ticks: { x: tx, y: ty }, grid: true, pad: 40, xLabel, yLabel });
  return text(W / 2, 18, head, { size: 12, fill: VIO }) + ax.body + draw(ax);
};

/** A stacked fraction: top, bar, bottom, centred on x with the bar at y. */
const frac = (x: number, y: number, top: string, bot: string, color = INK, size = 14): string => {
  const hw = (Math.max(top.length, bot.length) * size * 0.6) / 2 + 4;
  return text(x, y - 8, top, { size, fill: color }) + line(x - hw, y, x + hw, y, color, 2) + text(x, y + size + 4, bot, { size, fill: color });
};

/** Two cards side by side, each testing one candidate answer. */
const cards = (
  head: string,
  alt: string,
  caption: string,
  a: { head: string; lines: string[]; verdict: string; ok: boolean },
  b: { head: string; lines: string[]; verdict: string; ok: boolean },
  foot: string,
): SlideArt => {
  let s = title(head);
  [a, b].forEach((c, i) => {
    const x = 30 + i * 180;
    const col = c.ok ? EMR : ROSE;
    s += rect(x, 46, 160, 156, col, soft(col), 2.4, 12);
    s += text(x + 80, 72, c.head, { size: 15, fill: col });
    c.lines.forEach((ln, j) => { s += text(x + 80, 100 + j * 24, ln, { size: 12 }); });
    s += text(x + 80, 186, c.verdict, { size: 13, fill: col });
  });
  s += text(200, 236, foot, { size: 12 });
  return art(alt, s, caption);
};

// ══════════════════════════ Unit 7 figures ══════════════════════════

/** The parent square-root curve with its whole-number points. */
const sqrtOpenFig = funcGraph([{ f: (x) => Math.sqrt(x), label: 'y = √x' }], {
  range: { x: [-1, 10], y: [-1, 4] },
  points: [{ x: 0, y: 0 }, { x: 1, y: 1, label: '(1, 1)' }, { x: 4, y: 2, label: '(4, 2)' }, { x: 9, y: 3, label: '(9, 3)' }],
  title: 'The square-root function',
  alt: 'The graph of y equals the square root of x. It starts at the origin and rises through (1, 1), (4, 2) and (9, 3), getting flatter as it goes',
  caption: 'The curve starts at (0, 0) and climbs more slowly the farther right it goes.',
});

/** A number line: which inputs the square root accepts. */
const domainFig = (() => {
  const X = (v: number) => 30 + ((v + 4) * 340) / 12;
  let b = title('Which inputs does √x accept?');
  b += line(30, 140, X(0), 140, ROSE, 3, '6 5') + line(X(0), 140, 370, 140, EMR, 5);
  for (let v = -4; v <= 8; v += 2) b += line(X(v), 134, X(v), 146, INK, 1.4) + text(X(v), 164, String(v).replace('-', '−'), { size: 10, op: 0.7 });
  b += dot(X(0), 140, 6.5, EMR);
  b += text(X(-2), 112, 'no real root', { size: 11, fill: ROSE }) + text(270, 112, 'real outputs', { size: 11, fill: EMR });
  b += text(86, 200, '√(−4) not real', { size: 11, fill: ROSE }) + text(200, 200, '√0 = 0', { size: 11, fill: EMR }) + text(310, 200, '√4 = 2', { size: 11, fill: EMR });
  b += text(200, 236, 'domain: x ≥ 0', { size: 14, fill: VIO });
  return art('A number line. The part from 0 to the right is solid with a filled dot at 0 and is marked real outputs. The part left of 0 is dashed and marked no real root', b, 'The filled dot shows that 0 itself is allowed.');
})();

/** The parent curve dashed and a shifted copy solid. */
const transformFig = funcGraph(
  [
    { f: (x) => Math.sqrt(x), label: 'y = √x', color: SKY, dash: '6 5' },
    { f: (x) => Math.sqrt(x - 4) + 1, label: 'y = √(x − 4) + 1', color: AMB },
  ],
  {
    range: { x: [-1, 10], y: [-1, 5] },
    points: [{ x: 0, y: 0, color: SKY }, { x: 4, y: 1, label: '(4, 1)', color: AMB }],
    title: 'Right 4 and up 1',
    alt: 'The dashed graph of y equals the square root of x starting at the origin, and a solid copy of it starting at (4, 1), which is the graph of y equals the square root of x minus 4, plus 1',
    caption: 'Here h = 4 and k = 1, so the starting point moves from (0, 0) to (4, 1).',
  },
);

/** The cube-root S-curve with five whole-number points. */
const cbrtFig = funcGraph([{ f: (x) => Math.cbrt(x), label: 'y = ∛x' }], {
  range: { x: [-9, 9], y: [-3, 3] },
  points: [{ x: -8, y: -2, label: '(−8, −2)' }, { x: -1, y: -1 }, { x: 0, y: 0 }, { x: 1, y: 1, label: '(1, 1)' }, { x: 8, y: 2, label: '(8, 2)' }],
  title: 'The cube-root function',
  alt: 'The graph of y equals the cube root of x, an S-shaped curve through (−8, −2), (−1, −1), the origin, (1, 1) and (8, 2), continuing in both directions',
  caption: 'The curve runs left and right forever: every real number has a cube root.',
});

/** The four moves for a radical equation. */
const solveFlowFig = flow(
  [{ label: '1. Isolate the radical' }, { label: '2. Raise both sides to the power' }, { label: '3. Solve what is left' }, { label: '4. Check in the original' }],
  { title: 'Solving a radical equation', alt: 'Four boxes in order: isolate the radical, raise both sides to the power, solve what is left, check in the original equation', caption: 'Step 4 is not optional when the power is even.' },
);

/** y = 2√(x + 1) − 3 with its points. */
const stretchFig = funcGraph([{ f: (x) => 2 * Math.sqrt(x + 1) - 3, label: 'y = 2√(x + 1) − 3' }], {
  range: { x: [-2, 9], y: [-4, 5] },
  points: [{ x: -1, y: -3, color: ROSE }, { x: 0, y: -1 }, { x: 3, y: 1, label: '(3, 1)' }, { x: 8, y: 3, label: '(8, 3)' }],
  title: 'Starts at (−1, −3)',
  alt: 'The graph of y equals 2 times the square root of x plus 1, minus 3. It starts at (−1, −3) and rises through (0, −1), (3, 1) and (8, 3)',
  caption: 'The red dot is the starting point (−1, −3). Nothing is drawn to its left.',
});

/** Both sides of √(x + 5) = 4 as graphs. */
const meetFig = funcGraph(
  [{ f: (x) => Math.sqrt(x + 5), label: 'y = √(x + 5)' }, { f: () => 4, label: 'y = 4', color: SKY }],
  {
    range: { x: [-6, 14], y: [-1, 6] },
    points: [{ x: 11, y: 4, label: '(11, 4)' }],
    title: 'Where the two sides are equal',
    alt: 'The curve y equals the square root of x plus 5 and the horizontal line y equals 4. They cross at the point (11, 4)',
    caption: 'The curve reaches height 4 exactly when x = 11.',
  },
);

/** The two candidates of √(x + 2) = x, tested. */
const testRadicalFig = cards(
  'Test both candidates',
  'Two cards. For x equals 2, the square root of 4 is 2 and the right side is 2, so it works. For x equals negative 1, the square root of 1 is 1 but the right side is negative 1, so it is extraneous',
  'The check uses the original equation, not the squared one.',
  { head: 'x = 2', lines: ['√(2 + 2) = √4 = 2', 'right side: 2', 'equal'], verdict: 'solution', ok: true },
  { head: 'x = −1', lines: ['√(−1 + 2) = √1 = 1', 'right side: −1', 'not equal'], verdict: 'extraneous', ok: false },
  'Only x = 2 solves √(x + 2) = x',
);

/** y = √(x + 2), y = x, and the hidden branch y = −√(x + 2). */
const branchFig = (() => {
  const b = plot('One real crossing, one false one', { x: [-3, 5], y: [-3, 4] }, [-3, -2, -1, 1, 2, 3, 4, 5], [-3, -2, -1, 1, 2, 3, 4], (ax) => {
    let s = ax.curve((x) => -Math.sqrt(x + 2), ROSE, 2.2, '5 5');
    s += ax.curve((x) => Math.sqrt(x + 2), AMB, 2.8) + ax.curve((x) => x, SKY, 2.4);
    s += dot(ax.X(2), ax.Y(2), 5.5, EMR) + circle(ax.X(-1), ax.Y(-1), 5.5, ROSE, 'none', 2.4);
    s += text(ax.X(2), ax.Y(2) - 12, '(2, 2)', { size: 11, fill: EMR });
    s += line(ax.X(-1) - 1, ax.Y(-1) + 8, 114, 204, ROSE, 1.4) + text(110, 216, 'x = −1 fails', { size: 11, fill: ROSE });
    s += text(42, 58, 'y = √(x + 2)', { size: 12, fill: AMB, anchor: 'start' }) + text(42, 76, 'y = x', { size: 12, fill: SKY, anchor: 'start' });
    return s;
  });
  return art('The curve y equals the square root of x plus 2 and the line y equals x cross once, at (2, 2). A dashed lower branch, y equals negative square root of x plus 2, crosses the line at (−1, −1), which is not on the real curve', b, 'The dashed branch is what squaring adds. The line meets the real curve only at (2, 2).');
})();

/** Building ∛(2x − 1) = 3 forwards, then undoing it backwards. */
const undoFig = (() => {
  const xs = [20, 120, 220, 320];
  const top = ['x', '2x', '2x − 1', '3'];
  const bot = ['14', '28', '27', '3'];
  const fwd = ['× 2', '− 1', '∛'];
  const back = ['÷ 2', '+ 1', 'cube'];
  let b = title('Undo the steps in reverse order');
  xs.forEach((x, i) => {
    b += rect(x, 62, 60, 36, SKY, soft(SKY), 2.2, 8) + text(x + 30, 85, top[i], { size: 13, fill: SKY });
    b += rect(x, 150, 60, 36, EMR, soft(EMR), 2.2, 8) + text(x + 30, 173, bot[i], { size: 13, fill: EMR });
    if (i < 3) {
      b += arrow(x + 64, 80, x + 96, 80, INK, 2) + text(x + 80, 56, fwd[i], { size: 11, op: 0.8 });
      b += arrow(x + 96, 168, x + 64, 168, INK, 2) + text(x + 80, 206, back[i], { size: 11, fill: AMB });
    }
  });
  b += text(200, 128, 'forward on top, backward underneath', { size: 11, op: 0.75 });
  b += text(200, 240, 'x = 14', { size: 14, fill: EMR });
  return art('A top row shows x doubled to 2x, then 1 subtracted, then the cube root taken to give 3. A bottom row runs backwards from 3: cube to get 27, add 1 to get 28, divide by 2 to get 14', b, 'Each backward arrow undoes the forward arrow above it.');
})();

/** f(x) = x² + 1 (x ≥ 0), its inverse, and the mirror line. */
const inverseFig = (() => {
  const b = plot('A function and its inverse', { x: [-1, 7], y: [-1, 7] }, [1, 2, 3, 4, 5, 6, 7], [1, 2, 3, 4, 5, 6, 7], (ax) => {
    let s = ax.curve((x) => x, INK, 1.6, '5 5');
    s += ax.curve((x) => (x >= 0 ? x * x + 1 : NaN), AMB, 2.8) + ax.curve((x) => Math.sqrt(x - 1), SKY, 2.8);
    s += dot(ax.X(2), ax.Y(5), 5.5, AMB) + dot(ax.X(5), ax.Y(2), 5.5, SKY);
    s += text(ax.X(2) + 12, ax.Y(5) + 4, '(2, 5)', { size: 11, fill: AMB, anchor: 'start' });
    s += text(ax.X(5), ax.Y(2) + 20, '(5, 2)', { size: 11, fill: SKY });
    s += text(196, 56, 'f(x) = x² + 1', { size: 12, fill: AMB, anchor: 'start' });
    s += text(376, 132, 'f⁻¹(x) = √(x − 1)', { size: 12, fill: SKY, anchor: 'end' });
    s += text(352, 86, 'y = x', { size: 11, op: 0.75, anchor: 'start' });
    return s;
  });
  return art('The right half of the parabola y equals x squared plus 1 through (2, 5), the curve y equals the square root of x minus 1 through (5, 2), and the dashed line y equals x between them as a mirror', b, 'Swapping the coordinates of (2, 5) gives (5, 2). That swap is a reflection in y = x.');
})();

/** Fall time against height, with the 3-second point. */
const fallFig = (() => {
  const b = plot('Fall time: t = √h ÷ 4', { x: [0, 160], y: [0, 4] }, [40, 80, 120, 160], [1, 2, 3, 4], (ax) => {
    let s = ax.curve((h) => Math.sqrt(h) / 4, AMB, 2.8);
    s += line(ax.X(0), ax.Y(3), ax.X(144), ax.Y(3), SKY, 1.6, '5 4') + line(ax.X(144), ax.Y(3), ax.X(144), ax.Y(0), SKY, 1.6, '5 4');
    s += dot(ax.X(144), ax.Y(3), 5.5, EMR) + dot(ax.X(64), ax.Y(2), 4.5, AMB) + dot(ax.X(16), ax.Y(1), 4.5, AMB);
    s += text(ax.X(144) - 8, ax.Y(3) - 12, '(144, 3)', { size: 11, fill: EMR, anchor: 'end' });
    s += text(ax.X(64), ax.Y(2) + 22, '(64, 2)', { size: 11, fill: AMB, anchor: 'start' });
    return s;
  }, 'h (ft)', 't (s)');
  return art('A curve of fall time in seconds against drop height in feet. It passes through (16, 1), (64, 2) and (144, 3). Dashed lines mark the point where the time is 3 seconds and the height is 144 feet', b, 'Read across from t = 3 to the curve, then down to h = 144.');
})();

/** The square of √x + 3 as four areas. */
const squareTrapFig = areaModel(
  [{ label: '√x', w: 2 }, { label: '3', w: 1.5 }],
  [{ label: '√x', h: 2 }, { label: '3', h: 1.5 }],
  [['x', '3√x'], ['3√x', '9']],
  { title: 'A square with side √x + 3', total: 'x + 6√x + 9', alt: 'A square with side length square root of x plus 3, cut into four pieces with areas x, 3 root x, 3 root x and 9', caption: 'Four pieces, not two. The two middle pieces still hold a square root.' },
);

/** The two parent graphs side by side. */
const parentsFig = (() => {
  let b = title('The two parent graphs');
  b += rect(20, 44, 170, 150, SKY, 'none', 1.6, 10) + rect(210, 44, 170, 150, AMB, 'none', 1.6, 10);
  b += line(40, 170, 180, 170, INK, 1.4) + line(40, 180, 40, 58, INK, 1.4);
  let d = '';
  for (let i = 0; i <= 45; i++) { const x = i / 5; d += `${i ? ' L' : 'M'} ${n1(40 + x * 14)} ${n1(170 - Math.sqrt(x) * 30)}`; }
  b += path(d, SKY, 2.8) + dot(40, 170, 4.5, SKY);
  b += text(105, 72, 'y = √x', { size: 12, fill: SKY });
  b += line(220, 119, 370, 119, INK, 1.4) + line(295, 184, 295, 54, INK, 1.4);
  d = '';
  for (let i = -45; i <= 45; i++) { const x = i / 5; d += `${i > -45 ? ' L' : 'M'} ${n1(295 + x * 8)} ${n1(119 - Math.cbrt(x) * 25)}`; }
  b += path(d, AMB, 2.8) + dot(295, 119, 4.5, AMB);
  b += text(252, 72, 'y = ∛x', { size: 12, fill: AMB });
  b += text(105, 214, 'domain x ≥ 0', { size: 11, op: 0.8 }) + text(295, 214, 'domain: all x', { size: 11, op: 0.8 });
  b += text(200, 242, 'a root undoes its power', { size: 12, fill: VIO });
  return art('Two small graphs side by side. On the left the square-root curve starts at the origin and rises to the right. On the right the cube-root curve is an S shape through the origin, running both ways', b, 'One has a starting point. The other runs both ways.');
})();

// ══════════════════════════ Unit 8 figures ══════════════════════════

/** Sharing 12 among x people: the bars fall as x grows. */
const shareFig = (() => {
  const xs = [1, 2, 3, 4, 6, 12];
  let b = title('Sharing 12 among x people');
  b += line(40, 200, 372, 200, INK, 1.8, undefined, 0.6);
  xs.forEach((x, i) => {
    const h = (12 / x) * 11.5;
    const px = 50 + i * 55;
    b += rect(px, 200 - h, 34, h, AMB, soft(AMB), 2.2, 3);
    b += text(px + 17, 200 - h - 7, String(12 / x), { size: 12, fill: AMB }) + text(px + 17, 218, String(x), { size: 11, op: 0.75 });
  });
  b += text(206, 244, 'x = number of people', { size: 11, op: 0.75 });
  b += text(290, 84, 'each gets 12 ÷ x', { size: 12, fill: VIO });
  return art('Six bars showing 12 divided by x for x equal to 1, 2, 3, 4, 6 and 12. The heights are 12, 6, 4, 3, 2 and 1, falling quickly and then slowly', b, 'The share 12 ÷ x shrinks as x grows, but it never reaches 0.');
})();

/** (x² + 2x)/(x² − 4): factor, strike the common factor, read the result. */
const cancelFig = (() => {
  let b = title('Factor first, then cancel');
  b += frac(88, 104, 'x² + 2x', 'x² − 4', INK, 15);
  b += arrow(146, 104, 172, 104, INK, 2);
  b += frac(245, 104, 'x (x + 2)', '(x − 2)(x + 2)', INK, 14);
  b += line(226, 100, 282, 84, ROSE, 2.4) + line(247, 126, 303, 110, ROSE, 2.4);
  b += arrow(316, 104, 336, 104, INK, 2);
  b += frac(366, 104, 'x', 'x − 2', EMR, 14);
  b += text(200, 180, 'excluded: x = 2 and x = −2', { size: 13, fill: ROSE });
  b += text(200, 206, 'they make the original bottom zero', { size: 11, op: 0.75 });
  return art('The fraction x squared plus 2x over x squared minus 4 is factored into x times (x + 2) over (x − 2) times (x + 2). The factor (x + 2) is struck out on top and bottom, leaving x over x − 2', b, 'The struck factor is the same on top and bottom, so it is a hidden 1.');
})();

/** Two holes on a number line at the excluded values. */
const holesFig = (() => {
  const X = (v: number) => 40 + (v + 5) * 40;
  let b = title('Excluded values of the original');
  b += line(30, 140, 370, 140, INK, 2);
  for (let v = -5; v <= 3; v++) b += line(X(v), 134, X(v), 146, INK, 1.4) + text(X(v), 166, String(v).replace('-', '−'), { size: 11, op: 0.7 });
  b += line(X(-3), 132, X(-3), 118, ROSE, 1.6) + line(X(-2), 132, X(-2), 98, ROSE, 1.6);
  b += circle(X(-3), 140, 6, ROSE, '#fff', 2.6) + circle(X(-2), 140, 6, ROSE, '#fff', 2.6);
  b += text(X(-3) - 4, 112, 'x ≠ −3', { size: 12, fill: ROSE, anchor: 'end' }) + text(X(-2) + 4, 92, 'x ≠ −2', { size: 12, fill: ROSE, anchor: 'start' });
  b += text(200, 204, 'bottom: (x + 2)(x + 3)', { size: 13 });
  b += text(200, 230, 'zero at x = −2 and at x = −3', { size: 11, op: 0.75 });
  return art('A number line from negative 5 to 3 with open circles at negative 3 and negative 2, the two values where the bottom (x + 2)(x + 3) is zero', b, 'Open circles mark inputs the expression cannot take.');
})();

/** Dividing by a fraction is multiplying by its reciprocal. */
const flipFig = (() => {
  let b = title('To divide, flip the second fraction');
  b += frac(70, 92, 'A', 'B', INK, 15) + text(115, 97, '÷', { size: 16 }) + frac(160, 92, 'C', 'D', ROSE, 15);
  b += text(205, 97, '=', { size: 16 });
  b += frac(250, 92, 'A', 'B', INK, 15) + text(295, 97, '×', { size: 16 }) + frac(340, 92, 'D', 'C', EMR, 15);
  b += text(340, 58, 'reciprocal', { size: 11, fill: EMR });
  b += frac(70, 178, '2', '3', INK, 15) + text(115, 183, '÷', { size: 16 }) + frac(160, 178, '4', '5', ROSE, 15);
  b += text(205, 183, '=', { size: 16 });
  b += frac(250, 178, '2', '3', INK, 15) + text(295, 183, '×', { size: 16 }) + frac(340, 178, '5', '4', EMR, 15);
  b += text(200, 240, '= 10/12 = 5/6', { size: 13, fill: EMR });
  return art('A over B divided by C over D equals A over B times D over C. Underneath, the same move with numbers: two thirds divided by four fifths equals two thirds times five fourths, which is five sixths', b, 'The rule for letters is the rule for numbers.');
})();

/** 1/2 + 1/3 as sixths, then the same idea with x. */
const lcdFig = (() => {
  const row = (y: number, shade: string[]) => {
    let s = '';
    for (let i = 0; i < 6; i++) s += rect(40 + i * 40, y, 40, 26, INK, shade[i] ? soft(shade[i]) : 'none', 1.6, 2);
    return s;
  };
  let b = title('Same-size pieces before adding');
  b += row(48, [SKY, SKY, SKY]) + text(292, 66, '1/2 = 3/6', { size: 12, fill: SKY, anchor: 'start' });
  b += row(90, [AMB, AMB]) + text(292, 108, '1/3 = 2/6', { size: 12, fill: AMB, anchor: 'start' });
  b += text(22, 110, '+', { size: 16 }) + line(40, 128, 280, 128, INK, 1.8);
  b += row(140, [SKY, SKY, SKY, AMB, AMB]) + text(292, 158, 'sum = 5/6', { size: 12, fill: EMR, anchor: 'start' });
  b += text(200, 208, 'bottoms x + 1 and x − 2 work the same way', { size: 12 });
  b += text(200, 234, 'LCD = (x + 1)(x − 2)', { size: 13, fill: VIO });
  return art('Three bars cut into sixths. The first has 3 sixths shaded for one half, the second has 2 sixths shaded for one third, and the third has 5 sixths shaded for the sum', b, 'Halves and thirds cannot be added until both are cut into sixths.');
})();

/** 1/x dashed, and its shifted copy with both asymptotes. */
const hyperFig = funcGraph(
  [
    { f: (x) => 1 / x, label: 'y = 1/x', color: SKY, dash: '6 5' },
    { f: (x) => 1 / (x - 2) + 1, label: 'y = 1/(x−2)+1', color: AMB },
  ],
  {
    range: { x: [-4, 7], y: [-4, 5] },
    vAsymptotes: [{ at: 2 }],
    hAsymptote: { at: 1, label: 'y = 1' },
    points: [{ x: 3, y: 2, label: '(3, 2)' }, { x: 1, y: 0 }],
    title: 'Same shape, moved right 2 and up 1',
    alt: 'The dashed graph of y equals 1 over x with its two branches, and a solid copy moved right 2 and up 1. The copy has a dashed vertical asymptote at x equals 2 and a dashed horizontal asymptote at y equals 1, and passes through (3, 2) and (1, 0)',
    caption: 'The red dashed lines are the asymptotes x = 2 and y = 1. The curve never touches them.',
  },
);

/** Building both fractions up to the common denominator. */
const buildFig = (() => {
  let b = title('Give both fractions the same bottom');
  b += frac(60, 82, '2', 'x + 1', SKY) + text(108, 87, '×', { size: 15 }) + frac(152, 82, 'x − 2', 'x − 2', INK) + text(200, 87, '=', { size: 15 }) + frac(296, 82, '2(x − 2)', '(x + 1)(x − 2)', SKY);
  b += frac(60, 160, '3', 'x − 2', AMB) + text(108, 165, '×', { size: 15 }) + frac(152, 160, 'x + 1', 'x + 1', INK) + text(200, 165, '=', { size: 15 }) + frac(296, 160, '3(x + 1)', '(x + 1)(x − 2)', AMB);
  b += text(200, 228, 'tops: 2x − 4 + 3x + 3 = 5x − 1', { size: 13, fill: EMR });
  return art('2 over x + 1 is multiplied by x − 2 over x − 2, and 3 over x − 2 is multiplied by x + 1 over x + 1, so both fractions have the bottom (x + 1)(x − 2). The tops then add to 5x − 1', b, 'Each fraction is multiplied by a form of 1, so its value does not change.');
})();

/** A complex fraction as a top box over a bottom box. */
const complexFig = (() => {
  let b = title('A fraction made of fractions');
  b += rect(50, 48, 160, 50, SKY, soft(SKY), 2.2, 10) + text(130, 80, '1 + 1/x', { size: 16, fill: SKY });
  b += line(40, 110, 220, 110, INK, 3);
  b += rect(50, 122, 160, 50, AMB, soft(AMB), 2.2, 10) + text(130, 154, '1 − 1/x²', { size: 16, fill: AMB });
  b += arrow(232, 110, 258, 110, INK, 2);
  b += text(322, 96, 'top ÷ bottom', { size: 13 });
  b += text(322, 122, 'the main bar', { size: 11, op: 0.75 }) + text(322, 138, 'means divide', { size: 11, op: 0.75 });
  b += text(200, 212, 'simplifies to x/(x − 1)', { size: 14, fill: EMR });
  b += text(200, 238, 'x ≠ 0, 1, −1', { size: 11, fill: ROSE });
  return art('A large fraction whose top is 1 plus 1 over x and whose bottom is 1 minus 1 over x squared. An arrow says the main bar means top divided by bottom, and the result is x over x minus 1', b, 'Treat the top and the bottom as two separate jobs, then divide.');
})();

/** The two candidates of the rational equation, tested. */
const testRationalFig = cards(
  'Test both candidates',
  'Two cards. For x equals negative 3 both sides equal four fifths, so it is a solution. For x equals 2 the bottom x minus 2 is zero, so it is extraneous',
  'A candidate that makes any original bottom zero is rejected at once.',
  { head: 'x = −3', lines: ['left: −1/5 + 1 = 4/5', 'right: 4/5', 'equal'], verdict: 'solution', ok: true },
  { head: 'x = 2', lines: ['bottom: x − 2 = 0', 'division by zero', 'not allowed'], verdict: 'extraneous', ok: false },
  'Only x = −3 solves the equation',
);

/** One hour of each hose, in sixths of the pool. */
const hosesFig = (() => {
  const row = (y: number, n: number, c: string) => {
    let s = '';
    for (let i = 0; i < 6; i++) s += rect(100 + i * 36, y, 36, 30, INK, i < n ? soft(c) : 'none', 1.6, 2);
    return s;
  };
  let b = title('What gets filled in one hour');
  b += row(48, 1, SKY) + text(92, 68, 'hose A', { size: 12, fill: SKY, anchor: 'end' }) + text(326, 68, '1/6', { size: 12, fill: SKY, anchor: 'start' });
  b += row(92, 2, AMB) + text(92, 112, 'hose B', { size: 12, fill: AMB, anchor: 'end' }) + text(326, 112, '2/6', { size: 12, fill: AMB, anchor: 'start' });
  b += row(136, 3, EMR) + text(92, 156, 'both', { size: 12, fill: EMR, anchor: 'end' }) + text(326, 156, '3/6 = 1/2', { size: 12, fill: EMR, anchor: 'start' });
  b += text(200, 204, 'half the pool every hour', { size: 13 });
  b += text(200, 232, 'full pool in 2 hours', { size: 14, fill: EMR });
  return art('Three bars, each a pool cut into six equal parts. In one hour hose A fills 1 part, hose B fills 2 parts, and both together fill 3 parts, which is half the pool', b, 'Rates add. Times do not.');
})();

/** The LCD method as four moves. */
const clearFlowFig = flow(
  [{ label: '1. Find the LCD of every bottom' }, { label: '2. Multiply every term by it' }, { label: '3. Solve the equation left over' }, { label: '4. Reject values that zero a bottom' }],
  { title: 'Clearing the fractions', alt: 'Four boxes in order: find the LCD of every bottom, multiply every term by it, solve the equation left over, reject values that make a bottom zero', caption: 'After step 2 there are no fractions left.' },
);

/** Striking the x in (x + 3)/(x + 5) is wrong; x = 1 shows it. */
const termsFig = (() => {
  let b = title('Terms do not cancel');
  b += frac(100, 100, 'x + 3', 'x + 5', INK, 17);
  b += line(72, 98, 88, 80, ROSE, 2.6) + line(72, 127, 88, 109, ROSE, 2.6);
  b += text(160, 107, '≠', { size: 20, fill: ROSE });
  b += frac(210, 100, '3', '5', ROSE, 17);
  b += text(320, 82, 'try x = 1', { size: 12, op: 0.8 }) + text(320, 108, '4/6 = 2/3', { size: 14, fill: EMR }) + text(320, 132, 'not 3/5', { size: 13, fill: ROSE });
  b += text(200, 192, 'x is added here, not multiplied', { size: 12 });
  b += text(200, 218, 'only common FACTORS cancel', { size: 12, fill: VIO });
  return art('The fraction x + 3 over x + 5 with each x struck out in red, marked as not equal to 3 over 5. Testing x equals 1 gives 4 over 6, which is two thirds and not three fifths', b, 'One test value is enough to show the shortcut is false.');
})();

// ══════════════════════════ Unit 7 deck ══════════════════════════

const A2_7: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Radical functions and equations',
    body: 'A RADICAL FUNCTION has its variable under a root sign, such as y = √x. In this unit you graph these functions, find which inputs they accept, and solve equations that contain roots. You also learn why some answers must be thrown away.',
    art: sqrtOpenFig,
  },
  {
    kind: 'concept',
    head: 'The square-root function and its domain',
    body: 'The function f(x) = √x gives the number that is 0 or more and squares to x. So √9 = 3, not −3. No real number squares to a negative number, so the inputs must be 0 or more. For any square-root function, find the DOMAIN by setting the inside ≥ 0.',
    why: 'A real number times itself is never negative: a positive times a positive is positive, and a negative times a negative is also positive. So nothing on the number line squares to −4, and √(−4) has no real value. The graph can only exist where the inside is at least 0.',
    formula: {
      tex: 'f(x) = \\sqrt{x}, \\qquad x \\ge 0',
      note: 'The output is also 0 or more, so the range is y ≥ 0.',
      parts: [
        { sym: '\\sqrt{x}', means: 'the number, 0 or more, whose square is x', tone: 'accent' },
        { sym: 'x \\ge 0', means: 'the domain: the inside cannot be negative', tone: 'warn' },
      ],
    },
    art: domainFig,
    alt: { title: 'Read the domain from the graph', text: 'Look at the graph of the square-root function and run your finger along the x-axis. There is no curve above or below any negative x, so those inputs have no output. The curve begins exactly at x = 0 and continues to the right forever. The domain is the shadow the graph casts on the x-axis, which is every x from 0 onward.' },
  },
  {
    kind: 'concept',
    head: 'Moving the graph: y = a√(x − h) + k',
    body: 'Unit 1 showed how h and k slide a graph. The same rules work here. The starting point moves from (0, 0) to (h, k). The number a stretches the curve up and down, and a negative a flips it over. The domain becomes x ≥ h.',
    why: 'Replacing x with x − h means the inside reaches 0 when x = h, not when x = 0, so every point happens h units later, to the right. Adding k afterward raises every output by k. The starting point is where the inside is 0, and there the output is exactly k.',
    formula: {
      tex: 'y = a\\sqrt{x - h} + k',
      note: 'Example: y = √(x − 4) + 1 starts at (4, 1).',
      parts: [
        { sym: 'h', means: 'shift right by h (left if h is negative)', tone: 'accent' },
        { sym: 'k', means: 'shift up by k (down if k is negative)', tone: 'ok' },
        { sym: 'a', means: 'vertical stretch; a negative a flips the graph', tone: 'warn' },
      ],
    },
    art: transformFig,
    alt: { title: 'Move three points instead', text: 'Take the three easy points of the parent graph: (0, 0), (1, 1) and (4, 2). To graph the shifted function with h = 4 and k = 1, add 4 to each x and 1 to each y. The points become (4, 1), (5, 2) and (8, 3). Plot them and draw the same curve through them. No formula is needed, only the two moves.' },
  },
  {
    kind: 'concept',
    head: 'The cube-root function',
    body: 'The cube root ∛x is the number whose cube is x. Since (−2)³ = −8, we get ∛(−8) = −2. Negative inputs are fine, so the domain is all real numbers. The graph is an S shape through (−8, −2), (0, 0) and (8, 2).',
    why: 'Cubing keeps the sign of a number, because a negative times a negative times a negative is negative. So every real number, positive or negative, is the cube of exactly one real number. That is why the cube root never runs out of inputs, while the square root stops at 0.',
    compare: {
      cols: [
        { title: 'Square root', tex: 'y = \\sqrt{x}', lines: ['Domain: x ≥ 0', 'Range: y ≥ 0', 'Has a starting point'], tone: 'accent' },
        { title: 'Cube root', tex: 'y = \\sqrt[3]{x}', lines: ['Domain: all real x', 'Range: all real y', 'No starting point'], tone: 'ok' },
      ],
      note: 'Even roots need an inside of 0 or more. Odd roots accept anything.',
    },
    art: cbrtFig,
    alt: { title: 'Turn the cubic on its side', text: 'Start with a table for the cubing function: 1 goes to 1, 2 goes to 8, and −2 goes to −8. Swap the two columns and you have a table for the cube root: 1 goes to 1, 8 goes to 2, and −8 goes to −2. The cube-root graph is the cubic graph with its x and y traded, which is the cubic lying on its side.' },
  },
  {
    kind: 'concept',
    head: 'Solving a radical equation',
    body: 'Get the radical alone on one side. Then raise both sides to the matching power: square a square root, cube a cube root. Solve the equation that is left. Squaring can add a false answer, called an EXTRANEOUS SOLUTION, so check every answer in the original equation.',
    why: 'Squaring is safe in one direction only. If two numbers are equal, their squares are equal. But 3 and −3 are different and their squares are the same. So the squared equation is true for the real solutions and also for any x that makes one side the opposite of the other. Checking removes those.',
    formula: {
      tex: '\\left(\\sqrt{A}\\right)^{2} = A \\qquad \\left(\\sqrt[3]{A}\\right)^{3} = A',
      note: 'A root and its matching power undo each other.',
      parts: [
        { sym: 'A', means: 'whatever is under the radical, such as x + 5', tone: 'accent' },
        { sym: '(\\ )^{2}', means: 'squaring: removes a square root, may add a false answer', tone: 'warn' },
        { sym: '(\\ )^{3}', means: 'cubing: removes a cube root, adds no false answers', tone: 'ok' },
      ],
    },
    art: solveFlowFig,
    alt: { title: 'Think of two graphs', text: 'Each side of the equation is a graph. A solution is an x where the two graphs meet. Squaring quietly adds the lower half of the sideways parabola, the mirror image of the square-root curve below the axis. A crossing on that added lower half is an extraneous solution: it is on the squared picture but not on the real one.' },
  },
  {
    kind: 'example',
    head: 'Graph y = 2√(x + 1) − 3',
    body: 'Find the domain, the starting point and the range. Then plot a few easy points. Here a = 2, h = −1 and k = −3.',
    steps: {
      steps: [
        { tex: 'x + 1 \\ge 0 \\;\\Rightarrow\\; x \\ge -1', text: 'The inside of a square root must be 0 or more, and solving that gives the domain.' },
        { tex: 'f(-1) = 2\\sqrt{0} - 3 = -3', text: 'The graph starts where the inside equals 0, so the starting point is (−1, −3).' },
        { tex: 'f(0) = -1 \\qquad f(3) = 1 \\qquad f(8) = 3', text: 'Choose inputs that make the inside a perfect square, so that every output is a whole number.' },
        { tex: 'y \\ge -3', text: 'The root part is never negative, so the outputs can never drop below the starting height of −3.' },
      ],
      answer: '\\text{starts at } (-1,\\,-3), \\quad x \\ge -1, \\quad y \\ge -3',
    },
    art: stretchFig,
    alt: { title: 'Transform the parent points', text: 'Start from the parent points (0, 0), (1, 1), (4, 2) and (9, 3). Double each y because a = 2, giving heights 0, 2, 4 and 6. Then move every point left 1 and down 3. The points land on (−1, −3), (0, −1), (3, 1) and (8, 3), the same four points as the table gave.' },
  },
  {
    kind: 'example',
    head: 'Solve √(x + 5) = 4',
    body: 'The radical is already alone on the left. One squaring step removes it. Then check the answer in the original equation.',
    steps: {
      steps: [
        { tex: '\\left(\\sqrt{x + 5}\\right)^{2} = 4^{2}', text: 'Square both sides, because squaring is the move that undoes a square root.' },
        { tex: 'x + 5 = 16', text: 'The square and the root cancel on the left, and 4 squared is 16 on the right.' },
        { tex: 'x = 11', text: 'Subtract 5 from both sides so that x is alone on the left side.' },
        { tex: '\\sqrt{11 + 5} = \\sqrt{16} = 4', text: 'Put 11 back into the original equation to confirm both sides really are equal.' },
      ],
      answer: 'x = 11',
    },
    art: meetFig,
    alt: { title: 'Ask what the inside must be', text: 'Read the equation as a question: the square root of what number is 4? Only 16 has a square root of 4. So the inside, x + 5, has to equal 16. That makes x equal to 11. This is the same work as squaring, but done by thinking about what a square root means.' },
  },
  {
    kind: 'example',
    head: 'An answer that does not work: √(x + 2) = x',
    body: 'Squaring this equation gives a quadratic with two answers. Only one of them solves the original. The check at the end finds which.',
    steps: {
      steps: [
        { tex: 'x + 2 = x^{2}', text: 'Square both sides to remove the root, since the radical is already alone on the left.' },
        { tex: 'x^{2} - x - 2 = 0', text: 'Move every term to one side so the quadratic is set equal to zero for factoring.' },
        { tex: '(x - 2)(x + 1) = 0 \\;\\Rightarrow\\; x = 2 \\text{ or } x = -1', text: 'Factor and set each factor to zero, which gives two candidates, not yet two solutions.' },
        { tex: '\\sqrt{2 + 2} = 2 \\ \\checkmark \\qquad \\sqrt{-1 + 2} = 1 \\ne -1', text: 'Check both in the original equation, because a square root can never equal a negative number.' },
      ],
      answer: 'x = 2 \\quad (x = -1 \\text{ is extraneous})',
    },
    art: testRadicalFig,
    alt: { title: 'Rule out negatives first', text: 'Before any algebra, notice that the left side is a square root, so it is 0 or more. The right side is x, so x must be 0 or more for the two sides to match. That rules out every negative candidate in advance. When the quadratic gives 2 and −1, you already know −1 cannot be a solution.' },
  },
  {
    kind: 'example',
    head: 'Another way: read √(x + 2) = x from a graph',
    body: 'Graph each side as its own function: y = √(x + 2) and y = x. A solution is an x where the two graphs cross. The picture also shows where the false answer came from.',
    steps: {
      steps: [
        { tex: 'y = \\sqrt{x + 2} \\qquad y = x', text: 'Treat each side as a function, because the equation asks where their outputs are equal.' },
        { tex: '(2,\\ 2)', text: 'The curve and the line cross at exactly one point, and its x-coordinate is 2.' },
        { tex: 'y = -\\sqrt{x + 2} \\text{ meets } y = x \\text{ at } (-1,\\,-1)', text: 'The dashed lower branch is what squaring adds, and the line crosses it at x = −1.' },
      ],
      answer: 'x = 2',
    },
    art: branchFig,
    alt: { title: 'Check with a short table', text: 'Make a table of both sides for a few values of x. At x = 0 the left side is about 1.41 and the right is 0. At x = 1 they are about 1.73 and 1. At x = 2 they are 2 and 2, a match. At x = 3 they are about 2.24 and 3. The sides agree only at 2.' },
  },
  {
    kind: 'example',
    head: 'A cube-root equation: ∛(2x − 1) = 3',
    body: 'For a cube root, cube both sides. Cubing keeps the sign of a number, so it never adds a false answer. A quick check is still a good habit.',
    steps: {
      steps: [
        { tex: '\\left(\\sqrt[3]{2x - 1}\\right)^{3} = 3^{3}', text: 'Cube both sides, because the third power is the move that undoes a cube root.' },
        { tex: '2x - 1 = 27', text: 'The cube and the cube root cancel on the left, and 3 cubed is 27.' },
        { tex: '2x = 28 \\;\\Rightarrow\\; x = 14', text: 'Add 1 to both sides and then divide by 2 so that x stands alone.' },
        { tex: '\\sqrt[3]{2(14) - 1} = \\sqrt[3]{27} = 3', text: 'Substitute 14 into the original equation to confirm the left side equals 3.' },
      ],
      answer: 'x = 14',
    },
    art: undoFig,
    alt: { title: 'Work backward from 3', text: 'The equation describes a chain: take x, double it, subtract 1, take the cube root, and get 3. Run the chain backward with opposite moves. Cube 3 to get 27. Add 1 to get 28. Halve it to get 14. Each backward move undoes one forward move, so 14 is where the chain started.' },
  },
  {
    kind: 'example',
    head: 'Inverse of a power function',
    body: 'Find the inverse of f(x) = x² + 1 for x ≥ 0. An inverse undoes the function: it takes each output back to its input. Swap x and y, then solve for y.',
    steps: {
      steps: [
        { tex: 'y = x^{2} + 1 \\;\\longrightarrow\\; x = y^{2} + 1', text: 'Swap the two letters, because the inverse trades the roles of input and output.' },
        { tex: 'y^{2} = x - 1', text: 'Subtract 1 from both sides to get the squared term alone before taking a root.' },
        { tex: 'y = \\sqrt{x - 1}', text: 'Take the positive square root, because the original inputs were 0 or more and those are now the outputs.' },
        { tex: 'f(2) = 5 \\qquad f^{-1}(5) = \\sqrt{4} = 2', text: 'Test with one value: the function sends 2 to 5, and the inverse sends 5 back to 2.' },
      ],
      answer: 'f^{-1}(x) = \\sqrt{x - 1}, \\quad x \\ge 1',
    },
    art: inverseFig,
    alt: { title: 'Undo the steps in reverse', text: 'The function does two things to its input: it squares, then adds 1. To undo this, reverse the order and use opposite moves: subtract 1 first, then take the square root. So the inverse takes x, subtracts 1, and takes the square root. This is the same result as swapping the letters, found by thinking about the steps.' },
  },
  {
    kind: 'example',
    head: 'Word problem: how high is the bridge?',
    body: 'A dropped stone falls h feet in t seconds, where t = √h ÷ 4. A stone dropped from a bridge takes 3 seconds to reach the water. How high is the bridge? Picture the curve first: you know the height on the t-axis and want the h underneath it.',
    steps: {
      steps: [
        { tex: '3 = \\frac{\\sqrt{h}}{4}', text: 'Replace t with 3 seconds, since that is the fall time that was measured.' },
        { tex: '\\sqrt{h} = 12', text: 'Multiply both sides by 4 to get the radical alone before squaring anything.' },
        { tex: 'h = 12^{2} = 144', text: 'Square both sides to undo the square root and find the height in feet.' },
        { tex: '\\frac{\\sqrt{144}}{4} = \\frac{12}{4} = 3', text: 'Check in the original formula that a 144 foot drop really takes 3 seconds.' },
      ],
      answer: 'h = 144 \\text{ feet}',
    },
    art: fallFig,
    alt: { title: 'Use the squared form', text: 'The formula comes from a simpler rule: the distance fallen in feet is 16 times the square of the time in seconds. With that rule there is no root to undo. The time is 3 seconds, its square is 9, and 16 times 9 is 144 feet. The radical formula and the squared formula are inverses of each other.' },
  },
  {
    kind: 'protip',
    head: 'Pro tip: isolate first, then raise',
    body: 'Before you square, move everything that is not the radical to the other side. Squaring a lone radical removes it completely. Squaring a sum that contains a radical leaves a new radical behind.',
    compare: {
      cols: [
        { title: 'Isolate first', tex: '\\sqrt{x} + 3 = 7', lines: ['Subtract 3: √x = 4', 'Square: x = 16', 'Done in two moves'], tone: 'ok' },
        { title: 'Square too early', tex: '(\\sqrt{x} + 3)^{2} = 49', lines: ['x + 6√x + 9 = 49', 'A root is still there', 'More work, not less'], tone: 'bad' },
      ],
      note: 'Both start from √x + 3 = 7. Only the left column makes progress.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: (√x + 3)² is not x + 9',
    body: 'A power does not spread over a sum. Squaring √x + 3 means multiplying it by itself, which gives four pieces, not two. The middle pieces, 3√x twice, are the ones that get forgotten.',
    formula: {
      tex: '\\left(\\sqrt{x} + 3\\right)^{2} = x + 6\\sqrt{x} + 9',
      note: 'Test x = 4: (2 + 3)² = 25, and 4 + 12 + 9 = 25. But 4 + 9 is only 13.',
      parts: [
        { sym: 'x', means: 'the square of the first term, √x times √x', tone: 'accent' },
        { sym: '6\\sqrt{x}', means: 'the two middle pieces, each 3 times √x', tone: 'bad' },
        { sym: '9', means: 'the square of the second term, 3 times 3', tone: 'ok' },
      ],
    },
    art: squareTrapFig,
  },
  {
    kind: 'challenge',
    head: 'Extra credit: two radicals',
    body: 'Solve √(3x + 1) − √(x − 1) = 2. With two radicals, isolate one and square, then isolate the other and square again. Check every candidate at the end.',
    steps: {
      steps: [
        { tex: '\\sqrt{3x + 1} = 2 + \\sqrt{x - 1}', text: 'Move one radical to the right so the left side is a single radical alone.' },
        { tex: '3x + 1 = 4 + 4\\sqrt{x - 1} + (x - 1)', text: 'Square both sides, remembering the middle term when the right side is multiplied by itself.' },
        { tex: '2x - 2 = 4\\sqrt{x - 1} \\;\\Rightarrow\\; x - 1 = 2\\sqrt{x - 1}', text: 'Collect the plain terms on the left, then divide by 2 to isolate the remaining radical.' },
        { tex: '(x - 1)^{2} = 4(x - 1) \\;\\Rightarrow\\; (x - 1)(x - 5) = 0', text: 'Square again, move everything to one side, and factor out the common factor x − 1.' },
        { tex: '\\sqrt{4} - \\sqrt{0} = 2 \\qquad \\sqrt{16} - \\sqrt{4} = 2', text: 'Check x = 1 and x = 5 in the original equation, and this time both candidates work.' },
      ],
      answer: 'x = 1 \\text{ or } x = 5',
    },
  },
  {
    kind: 'summary',
    head: 'Radical functions and equations: the short version',
    body: 'y = a√(x − h) + k starts at (h, k) and needs x ≥ h. The cube root accepts every real number.\nTo solve: isolate the radical, raise both sides to the matching power, solve, then check in the original equation.\nA root and its power are inverses, and their graphs mirror each other in the line y = x.',
    art: parentsFig,
  },
];

// ══════════════════════════ Unit 8 deck ══════════════════════════

const A2_8: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Rational expressions and equations',
    body: 'A RATIONAL EXPRESSION is a fraction with polynomials on the top and bottom, such as 12/x. In this unit you simplify these fractions and add, subtract, multiply and divide them. Then you solve equations that contain them, graph y = 1/x, and solve shared-work problems.',
    art: shareFig,
  },
  {
    kind: 'concept',
    head: 'Simplify, and remember the excluded values',
    body: 'Factor the top and the bottom, then cancel any factor they share. Division by zero has no meaning, so an x that makes the bottom zero is an EXCLUDED VALUE. Find the excluded values from the original bottom, before you cancel anything.',
    why: 'A factor that appears on top and bottom is that factor divided by itself, which equals 1, and multiplying by 1 changes nothing. That is why canceling is allowed. But the original expression still has no value where its bottom was zero, so the simplified form must carry the same restriction to describe the same function.',
    formula: {
      tex: '\\frac{A \\cdot C}{B \\cdot C} = \\frac{A}{B} \\qquad (B \\ne 0,\\ C \\ne 0)',
      note: 'Only a FACTOR of the whole top and the whole bottom can cancel.',
      parts: [
        { sym: 'C', means: 'a factor shared by the top and the bottom', tone: 'bad' },
        { sym: 'A', means: 'what is left on top after canceling', tone: 'accent' },
        { sym: 'B', means: 'what is left on the bottom after canceling', tone: 'ok' },
      ],
    },
    art: cancelFig,
    alt: { title: 'Compare with a number fraction', text: 'Simplify 6/10 the long way. Write 6 as 2 times 3 and 10 as 2 times 5. The shared 2 cancels and 3/5 is left. A rational expression works the same way, with factors such as x + 2 playing the part of the 2. The only new idea is that a factor with x in it can be zero, so some inputs must be ruled out.' },
  },
  {
    kind: 'concept',
    head: 'Multiplying and dividing',
    body: 'Multiply top by top and bottom by bottom, the same as with number fractions. Factor first and cancel across before you multiply, so the pieces stay small. To divide, flip the second fraction and multiply.',
    why: 'Dividing asks how many times one amount fits into another. Dividing by one half gives twice as much, because two halves fit into each whole. In general, dividing by C over D and multiplying by D over C always give the same result, because C over D times D over C is 1.',
    formula: {
      tex: '\\frac{A}{B} \\div \\frac{C}{D} = \\frac{A}{B} \\cdot \\frac{D}{C} = \\frac{AD}{BC}',
      note: 'B, C and D must all be non-zero: each one sits on a bottom at some point.',
      parts: [
        { sym: '\\frac{D}{C}', means: 'the reciprocal of the second fraction: its top and bottom trade places', tone: 'ok' },
        { sym: 'AD', means: 'the new top, the product of the two tops after flipping', tone: 'accent' },
        { sym: 'BC', means: 'the new bottom, the product of the two bottoms after flipping', tone: 'warn' },
      ],
    },
    art: flipFig,
    alt: { title: 'Check with a missing factor', text: 'Division asks for a missing factor. Ten divided by 2 is 5 because 5 times 2 gives back 10. In the same way, the answer to a division of fractions, multiplied by the second fraction, must give back the first. Multiply the claimed answer AD over BC by C over D. The C and the D cancel, and A over B is left, so the rule holds.' },
  },
  {
    kind: 'concept',
    head: 'Adding and subtracting need a common bottom',
    body: 'Fractions can be added only when their bottoms match. Build the LEAST COMMON DENOMINATOR, or LCD, from the factors of each bottom. Rewrite each fraction over the LCD, then add or subtract the tops. The bottom stays the same.',
    why: 'The bottom of a fraction names the size of its pieces and the top counts them. Halves and thirds are different sizes, so counting them together means nothing until both are cut into sixths. Multiplying the top and bottom of a fraction by the same expression re-cuts the pieces without changing the amount.',
    formula: {
      tex: '\\frac{A}{B} + \\frac{C}{D} = \\frac{AD}{BD} + \\frac{BC}{BD} = \\frac{AD + BC}{BD}',
      note: 'This uses BD as the common bottom. If B and D share a factor, the LCD is smaller.',
      parts: [
        { sym: 'BD', means: 'a common bottom: both B and D divide it', tone: 'accent' },
        { sym: 'AD', means: 'the first top, scaled by the factor its bottom was missing', tone: 'ok' },
        { sym: 'BC', means: 'the second top, scaled by the factor its bottom was missing', tone: 'warn' },
      ],
    },
    art: lcdFig,
    alt: { title: 'Test the rule with numbers', text: 'Pick a value for x and treat the expressions as ordinary numbers. With x = 3, the fractions 2/(x + 1) and 3/(x − 2) are 2/4 and 3/1, which add to 3.5. The combined form (5x − 1)/((x + 1)(x − 2)) gives 14/4, which is also 3.5. One test does not prove the algebra, but a mismatch would show a mistake at once.' },
  },
  {
    kind: 'concept',
    head: 'The graph of y = 1/x and its asymptotes',
    body: 'The graph of y = 1/x has two branches. Near x = 0 the outputs get huge, and far from 0 they get close to 0. The lines x = 0 and y = 0 are ASYMPTOTES: the curve gets closer and closer but never touches. The graph of y = 1/(x − h) + k has asymptotes x = h and y = k.',
    why: 'There is no output at x = 0 because division by zero is undefined, so the curve cannot cross that vertical line. And 1 divided by any number is never 0, so the curve cannot touch y = 0 either. Replacing x with x − h and adding k slides the whole picture, asymptotes included.',
    formula: {
      tex: 'y = \\frac{1}{x - h} + k',
      note: 'Example: y = 1/(x − 2) + 1 has asymptotes x = 2 and y = 1.',
      parts: [
        { sym: 'x = h', means: 'the vertical asymptote, where the bottom is zero', tone: 'bad' },
        { sym: 'y = k', means: 'the horizontal asymptote, the height the curve approaches', tone: 'warn' },
      ],
    },
    art: hyperFig,
    alt: { title: 'Read a table of values', text: 'Try inputs that shrink toward zero: 1, then 0.1, then 0.01. The outputs are 1, 10 and 100, growing without limit. Now try inputs that grow: 10, 100 and 1000. The outputs are 0.1, 0.01 and 0.001, shrinking toward zero but never reaching it. The two tables describe the two asymptotes without any picture.' },
  },
  {
    kind: 'example',
    head: 'Simplify (x² − 9)/(x² + 5x + 6)',
    body: 'Factor both parts, write down the excluded values from the original bottom, and then cancel the shared factor.',
    steps: {
      steps: [
        { tex: '\\frac{x^{2} - 9}{x^{2} + 5x + 6} = \\frac{(x - 3)(x + 3)}{(x + 2)(x + 3)}', text: 'Factor the top as a difference of squares and the bottom as a simple trinomial.' },
        { tex: 'x \\ne -2, \\quad x \\ne -3', text: 'Set each factor of the original bottom to zero to find the excluded values.' },
        { tex: '\\frac{(x - 3)\\cancel{(x + 3)}}{(x + 2)\\cancel{(x + 3)}} = \\frac{x - 3}{x + 2}', text: 'Cancel the factor x + 3, which appears on both top and bottom and so equals 1.' },
      ],
      answer: '\\frac{x - 3}{x + 2}, \\quad x \\ne -2,\\ -3',
    },
    art: holesFig,
    alt: { title: 'Test a value both ways', text: 'Choose an allowed input and compare the two forms. With x = 1 the original is (1 − 9)/(1 + 5 + 6), which is −8/12 or −2/3. The simplified form is (1 − 3)/(1 + 2), also −2/3. Agreement at a test value is good evidence that the factoring and canceling were done correctly.' },
  },
  {
    kind: 'example',
    head: 'Divide two rational expressions',
    body: 'Work out (x² − 4)/(x + 3) ÷ (x − 2)/(2x + 6). Flip the second fraction, factor everything, and cancel before multiplying.',
    steps: {
      steps: [
        { tex: '\\frac{x^{2} - 4}{x + 3} \\cdot \\frac{2x + 6}{x - 2}', text: 'Change the division into multiplication by the reciprocal of the second fraction.' },
        { tex: '\\frac{(x - 2)(x + 2)}{x + 3} \\cdot \\frac{2(x + 3)}{x - 2}', text: 'Factor every part completely so that any shared factors become easy to see.' },
        { tex: '\\frac{\\cancel{(x - 2)}(x + 2)}{\\cancel{(x + 3)}} \\cdot \\frac{2\\cancel{(x + 3)}}{\\cancel{(x - 2)}} = 2(x + 2)', text: 'Cancel x − 2 and x + 3, since each appears once on a top and once on a bottom.' },
      ],
      answer: '2(x + 2) = 2x + 4, \\quad x \\ne -3,\\ 2',
    },
    alt: { title: 'Check with a number', text: 'Put x = 4 into the original problem. The first fraction is 12/7 and the second is 2/14, which is 1/7. Twelve sevenths divided by one seventh is 12. The simplified answer gives 2 times 6, which is also 12. The two agree, so the canceling was right.' },
  },
  {
    kind: 'example',
    head: 'Add with different bottoms',
    body: 'Add 2/(x + 1) + 3/(x − 2). The bottoms share no factor, so the LCD is their product, (x + 1)(x − 2).',
    steps: {
      steps: [
        { tex: '\\text{LCD} = (x + 1)(x - 2)', text: 'The two bottoms have no factor in common, so the LCD needs both of them.' },
        { tex: '\\frac{2(x - 2)}{(x + 1)(x - 2)} + \\frac{3(x + 1)}{(x + 1)(x - 2)}', text: 'Multiply the top and bottom of each fraction by the factor its bottom is missing.' },
        { tex: '\\frac{2x - 4 + 3x + 3}{(x + 1)(x - 2)}', text: 'Now the bottoms match, so add the tops and keep the common bottom unchanged.' },
        { tex: '\\frac{5x - 1}{(x + 1)(x - 2)}', text: 'Combine like terms on top, and note that nothing cancels with the bottom.' },
      ],
      answer: '\\frac{5x - 1}{(x + 1)(x - 2)}',
    },
    art: buildFig,
    alt: { title: 'Use the cross-multiply pattern', text: 'For two fractions, the sum always has the product of the bottoms underneath. On top, each numerator is multiplied by the other fraction’s bottom. Here that gives 2 times (x − 2) plus 3 times (x + 1), which is 5x − 1. This pattern is quick when the bottoms share no factor, as they do here.' },
  },
  {
    kind: 'example',
    head: 'A complex fraction',
    body: 'Simplify (1 + 1/x) ÷ (1 − 1/x²), written as one tall fraction. Combine the top into one fraction, combine the bottom into one fraction, and then divide.',
    steps: {
      steps: [
        { tex: '1 + \\frac{1}{x} = \\frac{x + 1}{x}', text: 'Write 1 as x over x so the top becomes a single fraction over x.' },
        { tex: '1 - \\frac{1}{x^{2}} = \\frac{x^{2} - 1}{x^{2}}', text: 'Write 1 as x squared over x squared so the bottom is a single fraction too.' },
        { tex: '\\frac{x + 1}{x} \\cdot \\frac{x^{2}}{(x - 1)(x + 1)}', text: 'The main bar means divide, so multiply by the reciprocal and factor the difference of squares.' },
        { tex: '\\frac{x}{x - 1}', text: 'Cancel x + 1, and cancel one x from the x squared against the x below.' },
      ],
      answer: '\\frac{x}{x - 1}, \\quad x \\ne 0,\\ 1,\\ -1',
    },
    art: complexFig,
    alt: { title: 'Try a number first', text: 'Put x = 2 into the tall fraction. The top is 1 + 1/2, which is 3/2. The bottom is 1 − 1/4, which is 3/4. Three halves divided by three quarters is 2. The simplified form gives 2/(2 − 1), which is also 2. A number check like this catches a wrong cancel quickly.' },
  },
  {
    kind: 'example',
    head: 'Another way: clear the small fractions with the LCD',
    body: 'The small fractions inside (1 + 1/x) ÷ (1 − 1/x²) have bottoms x and x². Their LCD is x². Multiply the top and the bottom of the tall fraction by x² and every small fraction disappears in one move.',
    steps: {
      steps: [
        { tex: '\\frac{\\left(1 + \\frac{1}{x}\\right) \\cdot x^{2}}{\\left(1 - \\frac{1}{x^{2}}\\right) \\cdot x^{2}}', text: 'Multiply top and bottom by x squared, which is a form of 1 and changes nothing.' },
        { tex: '\\frac{x^{2} + x}{x^{2} - 1}', text: 'Distribute x squared to every term, and each small fraction turns into a polynomial.' },
        { tex: '\\frac{x(x + 1)}{(x - 1)(x + 1)} = \\frac{x}{x - 1}', text: 'Factor the top and the bottom, then cancel the shared factor x + 1 as before.' },
      ],
      answer: '\\frac{x}{x - 1}, \\quad x \\ne 0,\\ 1,\\ -1',
    },
    compare: {
      cols: [
        { title: 'Combine, then divide', lines: ['Two single fractions', 'Flip and multiply', 'Good for long tops'], tone: 'accent' },
        { title: 'Multiply by the LCD', lines: ['One move clears all', 'Then factor', 'Good for short pieces'], tone: 'ok' },
      ],
      note: 'Both methods give x/(x − 1).',
    },
    alt: { title: 'Why the LCD works', text: 'Multiplying the top and bottom of any fraction by the same non-zero number does not change its value. Here that number is x squared. It was chosen because both small bottoms, x and x squared, divide into it evenly. So every small fraction becomes a whole expression, and the tall fraction becomes an ordinary one.' },
  },
  {
    kind: 'example',
    head: 'Solve 1/(x − 2) + 1 = 4/(x² − 4)',
    body: 'Factor the bottoms first: x² − 4 = (x − 2)(x + 2). The LCD is (x − 2)(x + 2), and x cannot be 2 or −2. Multiply every term by the LCD, solve, and then check.',
    steps: {
      steps: [
        { tex: '(x + 2) + (x^{2} - 4) = 4', text: 'Multiply every term by the LCD, so each bottom cancels and no fractions remain.' },
        { tex: 'x^{2} + x - 6 = 0', text: 'Collect all terms on the left side to put the quadratic into standard form.' },
        { tex: '(x + 3)(x - 2) = 0 \\;\\Rightarrow\\; x = -3 \\text{ or } x = 2', text: 'Factor and set each factor to zero, which gives two candidates to test.' },
        { tex: 'x = 2: \\ x - 2 = 0 \\qquad x = -3: \\ \\tfrac{1}{-5} + 1 = \\tfrac{4}{5}', text: 'Reject 2 because it makes a bottom zero, and confirm that −3 makes both sides four fifths.' },
      ],
      answer: 'x = -3 \\quad (x = 2 \\text{ is extraneous})',
    },
    art: testRationalFig,
    alt: { title: 'Combine the left side first', text: 'Write the left side as one fraction: 1/(x − 2) plus 1 is (x − 1)/(x − 2). The right side is 4 over (x − 2)(x + 2). Multiply both sides by x − 2, which is allowed when x is not 2. That leaves x − 1 = 4/(x + 2), so (x − 1)(x + 2) = 4, and the only allowed answer is −3.' },
  },
  {
    kind: 'example',
    head: 'Word problem: two hoses, one pool',
    body: 'One hose fills a pool in 6 hours. A second hose fills it in 3 hours. How long do they take together? Picture one hour of work first: what part of the pool does each hose fill in that hour?',
    steps: {
      steps: [
        { tex: '\\text{rates: } \\frac{1}{6} \\text{ and } \\frac{1}{3} \\text{ pool per hour}', text: 'A job that takes t hours is done at a rate of 1 over t per hour.' },
        { tex: '\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{6} + \\frac{2}{6} = \\frac{1}{2}', text: 'Add the rates with a common bottom, because both hoses run during the same hour.' },
        { tex: '\\frac{1}{t} = \\frac{1}{2} \\;\\Rightarrow\\; t = 2', text: 'A combined rate of half a pool per hour means the whole pool takes 2 hours.' },
      ],
      answer: 't = 2 \\text{ hours}',
    },
    art: hosesFig,
    alt: { title: 'Count pools in six hours', text: 'Imagine both hoses running for 6 hours with as many pools as they need. The slow hose fills 1 pool in that time. The fast hose fills 2 pools. Together they fill 3 pools in 6 hours, so one pool takes 6 divided by 3, which is 2 hours. No fractions are needed.' },
  },
  {
    kind: 'protip',
    head: 'Pro tip: multiply every term by the LCD',
    body: 'In an EQUATION you may multiply both sides by the LCD, and every fraction disappears. For 6/x + 1 = 4, multiply each term by x to get 6 + x = 4x, so x = 2. Do not skip the terms that are not fractions: the 1 and the 4 get multiplied too.',
    art: clearFlowFig,
  },
  {
    kind: 'trap',
    head: 'Trap: canceling terms',
    body: 'In (x + 3)/(x + 5) it is tempting to cross out the two x’s and write 3/5. That is wrong. The x is ADDED to 3 and to 5, so it is a term, not a factor. Only something that multiplies the whole top and the whole bottom can cancel.',
    art: termsFig,
    compare: {
      cols: [
        { title: 'Factors: cancel', tex: '\\frac{3x}{5x} = \\frac{3}{5}', lines: ['x multiplies the top', 'x multiplies the bottom'], tone: 'ok' },
        { title: 'Terms: do not cancel', tex: '\\frac{x + 3}{x + 5} \\ne \\frac{3}{5}', lines: ['x is added on top', 'x is added below'], tone: 'bad' },
      ],
      note: 'If you are unsure, test a number such as x = 1.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: who paints faster?',
    body: 'Two painters finish a room in 4 hours working together. Alone, the slower painter needs 6 hours more than the faster one. How long does each take alone? Let x be the faster painter’s time in hours.',
    table: {
      head: ['painter', 'time alone', 'rate per hour'],
      rows: [
        ['faster', 'x', '1/x'],
        ['slower', 'x + 6', '1/(x + 6)'],
        ['together', '4', '1/4'],
      ],
      mark: 2,
      note: 'The two single rates add up to the shared rate.',
    },
    steps: {
      steps: [
        { tex: '\\frac{1}{x} + \\frac{1}{x + 6} = \\frac{1}{4}', text: 'Rates add when people work together, so the two single rates sum to one quarter.' },
        { tex: '4(x + 6) + 4x = x(x + 6)', text: 'Multiply every term by the LCD, 4x(x + 6), so that all three fractions clear.' },
        { tex: 'x^{2} - 2x - 24 = 0', text: 'Expand both sides and move everything to one side to get a standard quadratic.' },
        { tex: '(x - 6)(x + 4) = 0 \\;\\Rightarrow\\; x = 6', text: 'Factor, and reject −4 because a time to paint a room cannot be negative.' },
        { tex: '\\frac{1}{6} + \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}', text: 'Check that painters who need 6 and 12 hours really share the job in 4 hours.' },
      ],
      answer: '6 \\text{ hours and } 12 \\text{ hours}',
    },
  },
  {
    kind: 'summary',
    head: 'Rational expressions and equations: the short version',
    body: 'Factor first. Cancel common factors, never terms, and keep the excluded values of the original bottom.\nMultiply straight across, divide by flipping, and add or subtract over the LCD.\nTo solve an equation, multiply every term by the LCD, then reject any answer that makes a bottom zero.\ny = 1/(x − h) + k has asymptotes x = h and y = k. In work problems, rates add.',
  },
];

export const A2_SLIDES_U07_08: SlideBank = {
  'A2-7': A2_7,
  'A2-8': A2_8,
};
