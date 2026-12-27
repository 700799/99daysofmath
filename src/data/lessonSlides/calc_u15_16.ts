import type { LessonSlide, SlideArt, SlideBank } from './types';
import type { Axes, Range } from '../slideArt';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, axes, circle, dot, flow, line, path, polygon, rect, rightMark, text } from '../slideArt';

// AP Calculus AB slide decks, units 15-16: derivatives of inverse functions
// and L'Hospital's rule, then the inverse-trig integrals, area with respect to
// y, volumes about other lines, average value and total distance.
// Every number here matches the lesson in src/data/calc/lessons_u15_16.ts.

// ── drawing kit ────────────────────────────────────────────────────────────

type Fn = (x: number) => number;
type Anchor = 'start' | 'middle' | 'end';
const r1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** A headline on the figure itself. */
const cap = (s: string) => text(W / 2, 16, s, { size: 12, fill: VIO });

function grid(r: Range, ticks: { x?: number[]; y?: number[] }, o: { tickText?: (v: number, axis: 'x' | 'y') => string; xLabel?: string; yLabel?: string } = {}): Axes {
  return axes(r, { ticks, grid: true, pad: 32, ...o });
}

/** The region between two curves y = top(x) and y = bottom(x) on [a, b], filled. */
function shade(ax: Axes, top: Fn, bottom: Fn, a: number, b: number, color = AMB, alpha = '33'): string {
  const n = 48;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    pts.push(`${r1(ax.X(x))},${r1(ax.Y(top(x)))}`);
  }
  for (let i = n; i >= 0; i--) {
    const x = a + ((b - a) * i) / n;
    pts.push(`${r1(ax.X(x))},${r1(ax.Y(bottom(x)))}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${color}${alpha}" stroke="none"/>`;
}

/** A curve given by a parameter: used for x = f(y) and for mirror images. */
function para(ax: Axes, p: (t: number) => [number, number], a: number, b: number, color = AMB, w = 2.8, dash?: string): string {
  const n = 80;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const [x, y] = p(a + ((b - a) * i) / n);
    d += `${i ? ' L' : 'M'} ${r1(ax.X(x))} ${r1(ax.Y(y))}`;
  }
  return path(d, color, w, 'none', dash);
}

/** The region between x = left(y) and x = right(y) for y in [c, d], filled. */
function shadeY(ax: Axes, right: Fn, left: Fn, c: number, d: number, color = AMB, alpha = '33'): string {
  const n = 48;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const y = c + ((d - c) * i) / n;
    pts.push(`${r1(ax.X(right(y)))},${r1(ax.Y(y))}`);
  }
  for (let i = n; i >= 0; i--) {
    const y = c + ((d - c) * i) / n;
    pts.push(`${r1(ax.X(left(y)))},${r1(ax.Y(y))}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${color}${alpha}" stroke="none"/>`;
}

/** A segment in data coordinates. */
function seg(ax: Axes, x1: number, y1: number, x2: number, y2: number, color = INK, w = 2, dash?: string): string {
  return line(ax.X(x1), ax.Y(y1), ax.X(x2), ax.Y(y2), color, w, dash);
}

/** Text at a data point, nudged by pixels. */
function at(ax: Axes, x: number, y: number, s: string, o: { dx?: number; dy?: number; color?: string; size?: number; anchor?: Anchor; op?: number } = {}): string {
  return text(ax.X(x) + (o.dx ?? 0), ax.Y(y) + (o.dy ?? 0), s, { size: o.size ?? 11, fill: o.color ?? INK, anchor: o.anchor ?? 'middle', op: o.op });
}

/** A marked point with a label beside it. */
function mark(ax: Axes, x: number, y: number, label?: string, o: { dx?: number; dy?: number; color?: string; anchor?: Anchor; size?: number } = {}): string {
  const col = o.color ?? ROSE;
  return dot(ax.X(x), ax.Y(y), 5, col) + (label ? at(ax, x, y, label, { dx: o.dx ?? 0, dy: o.dy ?? -12, color: col, anchor: o.anchor, size: o.size }) : '');
}

/** An open circle: the function has a hole here. */
const hole = (ax: Axes, x: number, y: number, color = ROSE) => circle(ax.X(x), ax.Y(y), 5, color, '#fff', 2.4);

/** Keep a curve to one stretch of x. */
const only = (f: Fn, a: number, b: number): Fn => (x) => (x >= a - 1e-9 && x <= b + 1e-9 ? f(x) : NaN);

function ell(cx: number, cy: number, rx: number, ry: number, stroke: string, fill = 'none', w = 2): string {
  return `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
}

const cube: Fn = (x) => x * x * x + x;
const rt: Fn = (x) => Math.sqrt(Math.max(x, 0));

// ── CALC-15: Inverse functions and L'Hospital's rule ──────────────────────

const mirrorFig = (): SlideArt => {
  const ax = grid({ x: [-1.5, 5.6], y: [-0.6, 3.4] }, { x: [1, 2, 3, 4, 5], y: [1, 2, 3] });
  return art(
    'The curve y = x cubed plus x and its inverse, mirror images in the line y = x, with tangent lines of slope 4 at (1, 2) and slope 1/4 at (2, 1)',
    cap('Mirror images: slopes 4 and 1/4') + ax.body +
      seg(ax, -0.5, -0.5, 3.3, 3.3, INK, 1.6, '5 4') +
      para(ax, (t) => [t, cube(t)], -0.45, 1.26, AMB) +
      para(ax, (t) => [cube(t), t], -0.45, 1.58, SKY) +
      seg(ax, 0.66, 0.64, 1.33, 3.32, ROSE, 2) +
      seg(ax, 0.4, 0.6, 3.9, 1.475, EMR, 2) +
      mark(ax, 1, 2, '(1, 2)', { dx: -10, dy: 0, anchor: 'end' }) +
      mark(ax, 2, 1, '(2, 1)', { dx: 8, dy: 18, color: EMR }) +
      at(ax, 1.42, 3.05, 'slope 4', { color: ROSE, anchor: 'start' }) +
      at(ax, 3.7, 0.85, 'slope 1/4', { color: EMR }) +
      at(ax, -0.8, 2.7, 'y = f(x)', { color: AMB, size: 12 }) +
      at(ax, 4.9, 1.95, 'y = g(x)', { color: SKY, size: 12 }) +
      at(ax, 3.4, 3.1, 'y = x', { anchor: 'start', op: 0.7 }),
    'Reflecting in y = x swaps x and y, so (1, 2) becomes (2, 1).',
  );
};

const triangleSwap = (): SlideArt => {
  const u = 32;
  let b = cap('Swap run and rise: the slope flips over');
  const x0 = 84, y0 = 196;
  b += polygon([[x0, y0], [x0 + u, y0], [x0 + u, y0 - 4 * u]], ROSE, `${ROSE}22`);
  b += text(x0 + u / 2, y0 + 18, 'run 1', { size: 12 }) + text(x0 + u + 8, y0 - 2 * u + 4, 'rise 4', { size: 12, anchor: 'start' });
  b += text(x0 + u / 2, y0 + 44, 'on f: 4/1 = 4', { size: 13, fill: ROSE });
  b += arrow(182, 132, 218, 132, INK, 2.2);
  const x1 = 236;
  b += polygon([[x1, y0], [x1 + 4 * u, y0], [x1 + 4 * u, y0 - u]], EMR, `${EMR}22`);
  b += text(x1 + 2 * u, y0 + 18, 'run 4', { size: 12 }) + text(x1 + 4 * u - 4, y0 - u - 8, 'rise 1', { size: 12, anchor: 'end' });
  b += text(x1 + 2 * u, y0 + 44, 'on g: 1/4', { size: 13, fill: EMR });
  return art('A slope triangle with run 1 and rise 4 on f beside the swapped triangle with run 4 and rise 1 on the inverse g', b, 'The inverse trades inputs for outputs, so its slope is the reciprocal.');
};

const arcsinTriangle = (): SlideArt => {
  const A: [number, number] = [90, 210], B: [number, number] = [290, 210], C: [number, number] = [290, 76];
  let b = cap('y = arcsin x means sin y = x');
  b += polygon([A, B, C], SKY, `${SKY}1f`, 2.6) + rightMark(B[0], B[1], 180, 90);
  b += path('M 130 210 A 40 40 0 0 0 123.2 187.8', AMB, 2.4);
  b += text(146, 199, 'y', { size: 14, fill: AMB });
  b += text(176, 132, '1', { size: 15, fill: VIO });
  b += text(302, 148, 'x', { size: 15, fill: ROSE, anchor: 'start' });
  b += text(190, 232, '√(1 − x²)', { size: 14, fill: EMR });
  b += text(90, 60, 'cos y = √(1 − x²)', { size: 12, fill: EMR });
  return art('A right triangle with angle y, hypotenuse 1, opposite side x and adjacent side root of 1 minus x squared', b, 'The triangle turns cos y back into a formula in x.');
};

const expoFan = (): SlideArt => {
  const ax = grid({ x: [-2.2, 2.2], y: [0, 5] }, { x: [-2, -1, 1, 2], y: [2, 3, 4] });
  const p = (a: number): Fn => (x) => Math.pow(a, x);
  return art(
    'The curves 2 to the x, e to the x and 3 to the x, all through (0, 1), with slopes 0.69, 1 and 1.10 there',
    cap('Same point (0, 1), three different slopes') + ax.body +
      ax.curve(p(2), SKY) + ax.curve(p(Math.E), AMB) + ax.curve(p(3), ROSE) +
      seg(ax, -0.85, 0.15, 1.6, 2.6, AMB, 1.6, '4 3') +
      mark(ax, 0, 1, undefined, { color: VIO }) +
      text(48, 72, '3ˣ: slope ln 3 ≈ 1.10', { size: 11, fill: ROSE, anchor: 'start' }) +
      text(48, 92, 'eˣ: slope ln e = 1', { size: 11, fill: AMB, anchor: 'start' }) +
      text(48, 112, '2ˣ: slope ln 2 ≈ 0.69', { size: 11, fill: SKY, anchor: 'start' }),
    'The slope of aˣ at x = 0 is ln a. The dashed tangent to eˣ has slope exactly 1.',
  );
};

const ratioOfSlopes = (): SlideArt => {
  const ax = grid({ x: [-0.45, 1.05], y: [-0.8, 2.6] }, { x: [0.5, 1], y: [1, 2] });
  return art(
    'Near x = 0, the curve e to the 2x minus 1 follows its tangent y = 2x and the curve sine x follows its tangent y = x; both curves pass through the origin',
    cap('Near 0, each curve is almost its tangent line') + ax.body +
      ax.curve((x) => 2 * x, AMB, 1.6, '5 4') + ax.curve((x) => x, SKY, 1.6, '5 4') +
      ax.curve((x) => Math.exp(2 * x) - 1, AMB) + ax.curve(Math.sin, SKY) +
      mark(ax, 0, 0) +
      at(ax, 0.5, 2.25, 'e²ˣ − 1', { color: AMB, size: 12, anchor: 'end' }) +
      at(ax, 0.98, 1.6, 'y = 2x', { color: AMB, anchor: 'end', dx: 8 }) +
      at(ax, 0.9, 0.46, 'sin x', { color: SKY, size: 12 }) +
      at(ax, 1.0, 1.15, 'y = x', { color: SKY }),
    'Both heights go to 0. Their ratio goes to the ratio of the slopes, 2/1.',
  );
};

const lhopFlow = (): SlideArt =>
  flow(
    [
      { label: '1. Limit of top? Limit of bottom?', color: SKY },
      { label: '2. Both 0, or both ±∞? If not, stop', color: ROSE },
      { label: '3. Take f′ and g′ separately', color: AMB },
      { label: '4. Find lim f′/g′, or go back to 1', color: EMR },
    ],
    { title: 'L’Hospital’s rule, in order', caption: 'Step 2 is the gate. The rule says nothing about any other form.' },
  );

const arctanFig = (): SlideArt => {
  const ax = grid({ x: [-2.4, 2.4], y: [-2, 2] }, { x: [-2, -1, 1, 2], y: [-1, 1] });
  const h = Math.PI / 2;
  return art(
    'The curve y = arctan of 3x with dashed horizontal asymptotes at plus and minus pi over 2 and a tangent line of slope 3 at the origin',
    cap('y = arctan(3x) has slope 3 at x = 0') + ax.body +
      seg(ax, -2.4, h, 2.4, h, INK, 1.4, '5 4') + seg(ax, -2.4, -h, 2.4, -h, INK, 1.4, '5 4') +
      ax.curve((x) => Math.atan(3 * x), AMB) +
      seg(ax, -0.6, -1.8, 0.6, 1.8, ROSE, 2) + mark(ax, 0, 0) +
      at(ax, 0.55, 0.45, 'slope 3', { color: ROSE, anchor: 'start' }) +
      at(ax, -1.7, h, 'y = π/2', { dy: -6, op: 0.75 }) +
      at(ax, 1.7, -h, 'y = −π/2', { dy: 16, op: 0.75 }),
    'Steepest at 0, then flat far out: 3/(1 + 9x²) goes to 0.',
  );
};

const base2Fig = (): SlideArt => {
  const ax = grid({ x: [-4, 13.8], y: [-1, 9] }, { x: [3, 8, 12], y: [3, 8] });
  return art(
    'The curve y = 2 to the x with the point (3, 8) and its mirror image y = log base 2 of x with the point (8, 3)',
    cap('Partner points (3, 8) and (8, 3)') + ax.body +
      seg(ax, -1, -1, 9, 9, INK, 1.4, '5 4') +
      para(ax, (t) => [t, Math.pow(2, t)], -4, 3.15, AMB) +
      para(ax, (t) => [Math.pow(2, t), t], -1, 3.72, SKY) +
      mark(ax, 3, 8, '(3, 8)', { dx: -9, dy: 4, anchor: 'end' }) +
      mark(ax, 8, 3, '(8, 3)', { dx: 6, dy: 20, color: EMR }) +
      at(ax, -2.4, 3.4, 'y = 2ˣ', { color: AMB, size: 12 }) +
      at(ax, 12, 4.4, 'y = log₂ x', { color: SKY, size: 12 }) +
      at(ax, -0.4, 6.4, 'slope 8 ln 2', { color: ROSE, anchor: 'end' }) +
      at(ax, 8.6, 1.0, 'slope 1/(8 ln 2)', { color: EMR, anchor: 'start' }),
    'About 5.545 and 0.180. Multiply them and you get 1.',
  );
};

const holeAtTwo = (): SlideArt => {
  const ax = grid({ x: [-1.2, 1.2], y: [0, 6] }, { x: [-1, -0.5, 0.5, 1], y: [1, 3, 4, 5] });
  const q: Fn = (x) => (Math.abs(x) < 1e-9 ? 2 : (Math.exp(2 * x) - 1) / Math.sin(x));
  return art(
    'The graph of e to the 2x minus 1, over sine x, with an open circle at the height 2 where x = 0',
    cap('The ratio has a hole at (0, 2)') + ax.body + ax.curve(q, AMB) +
      seg(ax, -1.2, 2, 0, 2, ROSE, 1.6, '4 3') + hole(ax, 0, 2) +
      at(ax, 0.1, 1.55, 'limit = 2', { color: ROSE, size: 12, anchor: 'start' }) +
      at(ax, -0.62, 4.4, '(e²ˣ − 1)/sin x', { color: AMB, size: 12 }),
    'The function is undefined at 0, but its values close in on 2 from both sides.',
  );
};

const holeAtHalf = (): SlideArt => {
  const ax = grid({ x: [-7, 7], y: [0, 0.65] }, { x: [-6, -3, 3, 6], y: [0.25] }, { tickText: (v, a) => (a === 'y' ? '1/4' : String(v).replace('-', '−')) });
  const q: Fn = (x) => (Math.abs(x) < 1e-6 ? 0.5 : (1 - Math.cos(x)) / (x * x));
  return art(
    'The graph of 1 minus cosine x over x squared, a hill with an open circle at height one half where x = 0',
    cap('y = (1 − cos x)/x² near x = 0') + ax.body + ax.curve(q, SKY) + hole(ax, 0, 0.5) +
      at(ax, 0.5, 0.57, 'limit 1/2', { color: ROSE, size: 12, anchor: 'start' }),
    'The top of the hill is missing one point, at height 1/2.',
  );
};

const raceFig = (): SlideArt => {
  const ax = grid({ x: [0, 5.4], y: [0, 60] }, { x: [1, 2, 3, 4, 5], y: [20, 40] });
  return art(
    'The curves y = x squared and y = e to the x from 0 to 5; the exponential leaves the parabola far below',
    cap('eˣ outruns x² by a mile') + ax.body + ax.curve((x) => x * x, SKY) + ax.curve(Math.exp, ROSE) +
      seg(ax, 4, 16, 4, Math.exp(4), INK, 1.6, '4 3') +
      mark(ax, 4, 16, '16', { dy: 18, color: SKY }) + mark(ax, 4, Math.exp(4), '54.6', { dx: -10, dy: 4, anchor: 'end' }) +
      at(ax, 5.1, 32, 'x²', { color: SKY, size: 13 }) + at(ax, 2.7, 27, 'eˣ', { color: ROSE, size: 13 }),
    'At x = 4 the ratio is 16/54.6 ≈ 0.29. It keeps shrinking toward 0.',
  );
};

const plainPoint = (): SlideArt => {
  const ax = grid({ x: [-1.4, 3.4], y: [-0.4, 2.4] }, { x: [1, 2, 3], y: [1, 2] });
  return art(
    'The graph of x squared plus 1 over x plus 2 passing through the point (0, 1/2) with no hole',
    cap('No hole here: just plug in x = 0') + ax.body + ax.curve((x) => (x * x + 1) / (x + 2), EMR) +
      mark(ax, 0, 0.5, '(0, 1/2)', { dx: 10, dy: 16, color: EMR, anchor: 'start' }) +
      dot(ax.X(0), ax.Y(0), 5, ROSE) + at(ax, 0, 0, 'false answer 0', { dx: -8, dy: 18, color: ROSE, anchor: 'end' }),
    'The function is continuous at 0, so its limit is its value, 1/2.',
  );
};

const arctanGap = (): SlideArt => {
  const ax = grid({ x: [-0.2, 2], y: [-0.15, 1.6] }, { x: [0.5, 1, 1.5], y: [0.5, 1, 1.5] });
  return art(
    'The line y = x and the curve y = arctan x from 0 to 2, touching at the origin, with the gap between them marked at x = 1',
    cap('The gap between arctan x and x') + ax.body +
      shade(ax, (x) => x, Math.atan, 0, 1.55, VIO, '22') +
      ax.curve((x) => x, SKY) + ax.curve(Math.atan, AMB) +
      seg(ax, 1, Math.atan(1), 1, 1, ROSE, 3.4) +
      at(ax, 1.3, 1.5, 'y = x', { color: SKY, size: 12, anchor: 'end', dx: -6 }) +
      at(ax, 1.75, 0.86, 'arctan x', { color: AMB, size: 12 }) +
      at(ax, 1.05, 0.62, 'gap', { color: ROSE, size: 12, anchor: 'start' }),
    'Near 0 the gap arctan x − x behaves like −x³/3.',
  );
};

const U15: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Slopes of inverses, and limits that say 0/0',
    body: 'A function and its inverse are mirror images, so their slopes are linked. You will use that link to get new derivatives: arcsin, arctan, aˣ and logₐ x. Then you will meet L’Hospital’s rule, which uses derivatives to settle limits of the form 0/0 and ∞/∞.',
    art: mirrorFig(),
    formula: {
      tex: 'g^{\\prime}(x) = \\frac{1}{f^{\\prime}\\big(g(x)\\big)}, \\qquad g = f^{-1}',
      note: 'The slope of the inverse is one over the slope of f at the partner point.',
      parts: [
        { sym: 'g(x)', means: 'the partner input: where f gives x', tone: 'accent' },
        { sym: 'f^{\\prime}(g(x))', means: 'the slope of f there, which must not be 0', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'The derivative of an inverse is a reciprocal',
    body: 'Let f be differentiable with inverse g. If f(a) = b, then g(b) = a, and g′(b) = 1/f′(a), provided f′(a) ≠ 0. Find the partner input a first, then take the reciprocal of the slope there.',
    why: 'By the definition of an inverse, f(g(x)) = x for every x in the domain of g. Differentiate both sides with the chain rule: f′(g(x)) · g′(x) = 1. Divide by f′(g(x)), which is allowed when it is not zero, and the rule appears.',
    art: triangleSwap(),
    formula: {
      tex: 'f(a) = b \\;\\Longrightarrow\\; g^{\\prime}(b) = \\frac{1}{f^{\\prime}(a)}',
      note: 'The same rule, written for one pair of points.',
      parts: [
        { sym: 'a', means: 'the input of f, and the output of g', tone: 'accent' },
        { sym: 'b', means: 'the output of f, and the input of g', tone: 'warn' },
      ],
    },
    alt: { title: 'Think in units', text: 'Suppose f turns hours into miles, and at some moment it grows by 50 miles per hour. The inverse turns miles into hours, so at that same moment it grows by one fiftieth of an hour per mile. It is the same trip at the same instant, with the rate read the other way up.' },
  },
  {
    kind: 'concept',
    head: 'Derivatives of arcsin, arccos and arctan',
    body: 'With angles in radians, the inverse trig functions have derivatives with no trig in them at all. Arcsin and arccos need −1 < x < 1. Arctan works for every real x. If there is an inside function, the chain rule multiplies by its derivative.',
    why: 'Write y = arcsin x as sin y = x and differentiate both sides: cos y · dy/dx = 1, so dy/dx = 1/cos y. In the triangle with hypotenuse 1 and opposite side x, the adjacent side is √(1 − x²), and that is cos y. The same steps with tan y = x give 1/(1 + x²).',
    art: arcsinTriangle(),
    formula: {
      tex: '\\begin{aligned} \\frac{d}{dx}\\arcsin x &= \\frac{1}{\\sqrt{1 - x^{2}}} \\\\ \\frac{d}{dx}\\arccos x &= -\\frac{1}{\\sqrt{1 - x^{2}}} \\\\ \\frac{d}{dx}\\arctan x &= \\frac{1}{1 + x^{2}} \\end{aligned}',
      note: 'Arcsin and arccos differ only by a sign.',
      parts: [
        { sym: '\\sqrt{1 - x^{2}}', means: 'needs −1 < x < 1, so it is real and not 0', tone: 'warn' },
        { sym: '1 + x^{2}', means: 'never 0, so there is no restriction', tone: 'ok' },
      ],
    },
    alt: { title: 'Why arccos is the negative', text: 'The arcsine and the arccosine of the same number always add up to half of pi, because they are the two acute angles of one right triangle when the number is positive. A constant sum has derivative zero. So whatever rate the arcsine gains, the arccosine must lose, and their derivatives are opposites.' },
  },
  {
    kind: 'concept',
    head: 'Other bases: aˣ and logₐ x',
    body: 'For a base a > 0 with a ≠ 1, differentiating aˣ gives aˣ back, times ln a. The derivative of logₐ x is 1/(x ln a) for x > 0. When a = e, ln a = 1 and the extra factor disappears.',
    why: 'Any base can be written with e: aˣ = e^(x ln a), because e^(ln a) = a. The chain rule then multiplies by the derivative of x ln a, which is the constant ln a. For the log, logₐ x = ln x / ln a, so its derivative is 1/x divided by the constant ln a.',
    art: expoFan(),
    formula: {
      tex: '\\frac{d}{dx}\\,a^{x} = a^{x}\\ln a, \\qquad \\frac{d}{dx}\\log_{a} x = \\frac{1}{x \\ln a}',
      note: 'Multiply by ln a for the exponential, divide by ln a for the log.',
      parts: [
        { sym: 'a', means: 'a fixed base, positive and not 1', tone: 'accent' },
        { sym: '\\ln a', means: 'a constant, such as ln 2 ≈ 0.693', tone: 'ok' },
      ],
    },
    alt: { title: 'Compare a doubling with e', text: 'Something that doubles every hour does not grow at a rate equal to its size. Two to the power x grows at about 69 percent of its size, since the natural log of two is about 0.69. The number e is the one base where the growth rate matches the size exactly, which is why its rule has no extra factor.' },
  },
  {
    kind: 'concept',
    head: 'L’Hospital’s rule: compare the slopes',
    body: 'Suppose f/g has the form 0/0 or ∞/∞ as x → a. Then the limit of f/g equals the limit of f′/g′, if that second limit exists or is ±∞. The functions must be differentiable near a, with g′(x) ≠ 0 near a, though not necessarily at a itself.',
    why: 'Take the simplest case, where f(a) = g(a) = 0 and both have continuous derivatives with g′(a) ≠ 0. Near a, each curve is almost its tangent line, so f(x) ≈ f′(a)(x − a) and g(x) ≈ g′(a)(x − a). The factor x − a cancels in the ratio, and only the slopes are left.',
    art: ratioOfSlopes(),
    formula: {
      tex: '\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f^{\\prime}(x)}{g^{\\prime}(x)}',
      note: 'Only for the forms 0/0 and ∞/∞. It also holds for one-sided limits and as x → ±∞.',
      parts: [
        { sym: 'f^{\\prime},\\ g^{\\prime}', means: 'top and bottom, differentiated separately', tone: 'accent' },
        { sym: 'a', means: 'the point approached, or ∞, or −∞', tone: 'ok' },
      ],
    },
    alt: { title: 'Two runners at the line', text: 'Two runners reach a finish line at the same moment. Just before that moment, both have almost no distance left, so asking for the ratio of their remaining distances looks hopeless. But if one runs twice as fast, that runner is always about twice as far from the line. The ratio of the distances is set by the ratio of the speeds.' },
  },
  {
    kind: 'concept',
    head: 'Check the form before you use the rule',
    body: 'Find the limit of the top and the limit of the bottom on their own. Only 0/0 and ∞/∞ let you in. After one use, check again: if the new ratio is still 0/0 or ∞/∞, use the rule again, and if it is not, evaluate and stop.',
    why: 'The forms 0/0 and ∞/∞ are called indeterminate because the limit could be anything: x/x, 5x/x and x²/x are all 0/0 at zero, with limits 1, 5 and 0. In other forms the two limits already settle the answer, or show there is none. Replacing f/g by f′/g′ then has no reason to give the same value.',
    art: lhopFlow(),
    table: {
      head: ['Limit', 'Form', 'Rule allowed?'],
      rows: [
        ['(e²ˣ − 1)/sin x, x → 0', '0/0', 'yes'],
        ['x²/eˣ, x → ∞', '∞/∞', 'yes'],
        ['(x² + 1)/(x + 2), x → 0', '1/2', 'no: the limit is 1/2'],
        ['cos x/x², x → 0', '1/0', 'no: it goes to ∞'],
      ],
      note: 'The last two are settled without any derivatives.',
    },
    alt: { title: 'A tug of war', text: 'In zero over zero, the small top pulls the ratio toward zero while the small bottom pushes it toward infinity. Neither has won yet, so you need speeds to decide. In one over zero there is no contest: the bottom alone sends the size of the ratio to infinity. The rule is only a referee for true contests.' },
  },
  {
    kind: 'example',
    head: 'Start simple: the inverse of x³ + x',
    body: 'Let f(x) = x³ + x and let g be its inverse. Find g′(2). You cannot easily solve for g, and you do not need to.',
    table: {
      head: ['x', 'f(x) = x³ + x', 'f′(x) = 3x² + 1'],
      rows: [['0', '0', '1'], ['1', '2', '4'], ['2', '10', '13']],
      mark: 1,
      note: 'Look for the 2 in the OUTPUT column. Its row holds everything you need.',
    },
    steps: {
      steps: [
        { tex: 'f^{\\prime}(x) = 3x^{2} + 1 > 0', text: 'Check that an inverse exists. The derivative is always positive, so f is always increasing and never repeats an output.' },
        { tex: 'x^{3} + x = 2 \\;\\Rightarrow\\; x = 1', text: 'Find the partner point by asking which input gives the output 2. Trying x = 1 gives 1 + 1 = 2, so g(2) = 1.' },
        { tex: 'f^{\\prime}(1) = 3 + 1 = 4', text: 'Evaluate the slope of f at the partner input 1, not at 2, because the matching point on f is (1, 2).' },
        { tex: 'g^{\\prime}(2) = \\frac{1}{f^{\\prime}(1)} = \\frac{1}{4}', text: 'Take the reciprocal, since the inverse swaps run and rise. The slope of g at x = 2 is 1/4.' },
      ],
      answer: 'g^{\\prime}(2) = \\tfrac{1}{4}',
    },
    alt: { title: 'Check it with nearby numbers', text: 'Move the input of f a little, from 1 to 1.01. The output becomes 1.0303 plus 1.01, which is about 2.0403. So on the inverse, a change of 0.0403 in the input makes a change of 0.01 in the output. Dividing 0.01 by 0.0403 gives about 0.248, very close to one fourth.' },
  },
  {
    kind: 'example',
    head: 'Another way: differentiate x = y³ + y',
    body: 'Find g′(2) again, this time with implicit differentiation. The inverse y = g(x) satisfies x = y³ + y, so you can find dy/dx without the reciprocal formula.',
    steps: {
      steps: [
        { tex: 'x = y^{3} + y', text: 'Swap the roles of x and y in y = x³ + x. This equation describes the inverse y = g(x), even though it is not solved for y.' },
        { tex: '1 = (3y^{2} + 1)\\,\\frac{dy}{dx}', text: 'Differentiate both sides with respect to x. Each y-term picks up a factor of dy/dx by the chain rule.' },
        { tex: '\\frac{dy}{dx} = \\frac{1}{3y^{2} + 1}', text: 'Divide both sides by 3y² + 1, which is safe because it is never zero. The slope is now written in terms of y.' },
        { tex: 'x = 2,\\ y = 1 \\;\\Rightarrow\\; \\frac{dy}{dx} = \\frac{1}{4}', text: 'At x = 2 the equation y³ + y = 2 gives y = 1. Put in y = 1, not 2, and the slope is 1/4, the same as before.' },
      ],
      answer: '\\frac{dy}{dx} = \\tfrac{1}{4}',
    },
    alt: { title: 'Use the tangent line', text: 'The tangent to f at the point (1, 2) is y = 4x − 2. Reflect that line in the diagonal by swapping x and y, which gives x = 4y − 2. Solve for y to get y = x/4 + 1/2. That line touches the inverse at (2, 1), and its slope is one fourth.' },
  },
  {
    kind: 'example',
    head: 'Chain rule: the derivative of arctan(3x)',
    body: 'Differentiate y = arctan(3x). The outside function is arctan and the inside function is 3x, so both the new rule and the chain rule are needed.',
    art: arctanFig(),
    steps: {
      steps: [
        { tex: 'u = 3x,\\quad \\frac{du}{dx} = 3', text: 'Name the inside function u = 3x and find its derivative, 3. The chain rule will multiply by this number at the end.' },
        { tex: '\\frac{dy}{du} = \\frac{1}{1 + u^{2}}', text: 'Differentiate the outside function arctan u with the new rule. Keep the inside untouched while you do this.' },
        { tex: '\\frac{dy}{dx} = \\frac{1}{1 + (3x)^{2}} \\cdot 3', text: 'Multiply the two derivatives. The whole inside gets squared, so (3x)² becomes 9x², not 3x².' },
        { tex: '\\frac{dy}{dx} = \\frac{3}{1 + 9x^{2}}', text: 'Tidy the fraction. At x = 0 it gives 3, which matches the tangent line in the picture.' },
      ],
      answer: '\\frac{dy}{dx} = \\frac{3}{1 + 9x^{2}}',
    },
    alt: { title: 'Go back to the tangent', text: 'Write the equation as tan y = 3x and differentiate both sides. The left side gives secant squared of y times dy/dx, and the right side gives 3. Secant squared is 1 plus tangent squared, which is 1 plus 9x squared here. Dividing gives 3 over 1 plus 9x squared, the same derivative.' },
  },
  {
    kind: 'example',
    head: 'Base 2: slopes of 2ˣ and log₂ x',
    body: 'Find the slope of y = 2ˣ at x = 3 and the slope of y = log₂ x at x = 8. Since 2³ = 8, these are partner points on inverse functions.',
    art: base2Fig(),
    steps: {
      steps: [
        { tex: '\\frac{d}{dx}\\,2^{x} = 2^{x}\\ln 2', text: 'Use the exponential rule with a = 2. The function comes back, multiplied by the constant ln 2 ≈ 0.693.' },
        { tex: '2^{3}\\ln 2 = 8\\ln 2 \\approx 5.545', text: 'Put in x = 3. The curve is rising by about 5.5 units for each unit to the right.' },
        { tex: '\\frac{d}{dx}\\log_{2} x = \\frac{1}{x\\ln 2}', text: 'Use the logarithm rule with a = 2. The constant ln 2 now sits in the denominator beside x.' },
        { tex: '\\frac{1}{8\\ln 2} \\approx 0.180', text: 'Put in x = 8. This is exactly the reciprocal of 8 ln 2, as the inverse rule says it must be.' },
      ],
      answer: '8\\ln 2 \\ \\text{ and } \\ \\tfrac{1}{8\\ln 2}',
    },
    alt: { title: 'Rewrite with base e', text: 'Two to the power x is the same as e to the power x times the natural log of 2. The chain rule brings down the natural log of 2, so at x = 3 the slope is 8 times 0.693, about 5.545. Base 2 log of x is the natural log divided by 0.693, so at x = 8 its slope is one eighth divided by 0.693, about 0.180.' },
  },
  {
    kind: 'example',
    head: 'A 0/0 limit: (e²ˣ − 1)/sin x',
    body: 'Find the limit of (e^(2x) − 1)/sin x as x → 0. There is nothing to factor and nothing to cancel, so check the form and use derivatives.',
    art: holeAtTwo(),
    steps: {
      steps: [
        { tex: '\\lim_{x \\to 0}(e^{2x} - 1) = 0, \\quad \\lim_{x \\to 0}\\sin x = 0', text: 'Check the form first. Both limits are 0, so the ratio has the form 0/0 and L’Hospital’s rule may be used.' },
        { tex: '\\lim_{x \\to 0}\\frac{2e^{2x}}{\\cos x}', text: 'Differentiate the top and the bottom separately. The top gives 2e^(2x) by the chain rule, and the bottom gives cos x.' },
        { tex: '\\frac{2 \\cdot 1}{1} = 2', text: 'Now plug in x = 0. The bottom is 1, not 0, so the new limit is simply the value 2, and so is the original limit.' },
      ],
      answer: '\\lim_{x \\to 0}\\frac{e^{2x} - 1}{\\sin x} = 2',
    },
    alt: { title: 'Split it into known limits', text: 'Divide the top and the bottom by x. The top becomes e to the 2x minus 1, all over x, which is the definition of the derivative of e to the 2x at zero, so it goes to 2. The bottom becomes sin x over x, which goes to 1. Two divided by one is 2.' },
  },
  {
    kind: 'example',
    head: 'Use it twice: (1 − cos x)/x²',
    body: 'Find the limit of (1 − cos x)/x² as x → 0. One use of the rule is not enough here, so check the form again before the second use.',
    art: holeAtHalf(),
    steps: {
      steps: [
        { tex: '1 - \\cos 0 = 0, \\quad 0^{2} = 0', text: 'Check the form. The top goes to 0 and the bottom goes to 0, so it is 0/0 and the rule applies.' },
        { tex: '\\lim_{x \\to 0}\\frac{\\sin x}{2x}', text: 'Differentiate each part. The derivative of 1 − cos x is sin x, and the derivative of x² is 2x.' },
        { tex: '\\sin 0 = 0, \\quad 2 \\cdot 0 = 0', text: 'Check the form again before going on. It is still 0/0, so a second use of the rule is allowed.' },
        { tex: '\\lim_{x \\to 0}\\frac{\\cos x}{2} = \\frac{1}{2}', text: 'Differentiate again to get cos x over 2. The bottom is no longer 0, so stop and plug in x = 0.' },
      ],
      answer: '\\lim_{x \\to 0}\\frac{1 - \\cos x}{x^{2}} = \\tfrac{1}{2}',
    },
    alt: { title: 'Multiply by the conjugate', text: 'Multiply the top and the bottom by 1 plus cos x. The top becomes sine squared, so the fraction is the square of sin x over x, times 1 over 1 plus cos x. The first part goes to 1 and the second part goes to one half. The product is one half, with no derivatives used.' },
  },
  {
    kind: 'example',
    head: 'An ∞/∞ limit: x²/eˣ',
    body: 'Find the limit of x²/eˣ as x → ∞. Both parts grow without bound, so the question is which one grows faster.',
    art: raceFig(),
    steps: {
      steps: [
        { tex: 'x^{2} \\to \\infty, \\quad e^{x} \\to \\infty', text: 'Check the form as x grows. Both parts go to infinity, so it is ∞/∞ and L’Hospital’s rule applies.' },
        { tex: '\\lim_{x \\to \\infty}\\frac{2x}{e^{x}}', text: 'Differentiate each part. The power drops from 2 to 1, but the exponential stays exactly the same.' },
        { tex: '\\lim_{x \\to \\infty}\\frac{2}{e^{x}}', text: 'The form is still ∞/∞, so use the rule once more. The top is now the constant 2.' },
        { tex: '\\frac{2}{e^{x}} \\to 0', text: 'A fixed number over something that grows without bound goes to 0, so the original limit is 0 too.' },
      ],
      answer: '\\lim_{x \\to \\infty}\\frac{x^{2}}{e^{x}} = 0',
    },
    alt: { title: 'Watch one step to the right', text: 'Each time x goes up by 1, the bottom is multiplied by about 2.72. The top is multiplied by the square of x plus 1 over x, which gets close to 1 when x is large. From x = 10 to x = 11 that is only 1.21. So each step cuts the ratio by more than half, and it dies away to zero.' },
  },
  {
    kind: 'protip',
    head: 'With a table, hunt in the output column',
    body: 'AP questions often give values of f and f′ in a table and ask for g′ at a number. Find that number among the OUTPUTS f(x), slide across that row to f′(x), and take the reciprocal. Here g′(5) uses the row where f(x) = 5.',
    table: {
      head: ['x', 'f(x)', 'f′(x)'],
      rows: [['2', '3', '7'], ['4', '5', '6'], ['5', '9', '2']],
      mark: 1,
      note: 'g′(5) = 1/6. The row with x = 5 gives 1/2, and that is the wrong answer waiting for you.',
    },
  },
  {
    kind: 'protip',
    head: 'Show the form with two separate limits',
    body: 'On a free-response question, write the limit of the top and the limit of the bottom as two statements. Then name the rule. Writing “= 0/0” as if it were a value is not correct notation, and it can cost the justification point.',
    compare: {
      cols: [
        { title: 'Write this', tex: '\\lim_{x \\to 0} f(x) = 0,\\ \\lim_{x \\to 0} g(x) = 0', lines: ['Two true statements', 'Then: by L’Hospital’s rule'], tone: 'ok' },
        { title: 'Not this', tex: '\\lim_{x \\to 0}\\frac{f(x)}{g(x)} = \\frac{0}{0}', lines: ['0/0 is a form, not a number', 'A limit cannot equal it'], tone: 'bad' },
      ],
      note: 'It takes ten seconds, and it also forces you to check the form.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: it is not the quotient rule',
    body: 'L’Hospital’s rule differentiates the top and the bottom SEPARATELY. The quotient rule answers a different question: the derivative of a quotient. Using it on a limit gives a new function that has nothing to do with the limit you want.',
    compare: {
      cols: [
        { title: 'Wrong tool', tex: '\\frac{f^{\\prime}g - fg^{\\prime}}{g^{2}}', lines: ['The slope of f/g', 'Not the limit of f/g'], tone: 'bad' },
        { title: 'Right tool', tex: '\\frac{f^{\\prime}}{g^{\\prime}}', lines: ['Top and bottom apart', 'For 0/0 or ∞/∞ only'], tone: 'ok' },
      ],
      note: 'For sin x / x at 0, the right tool gives cos 0 / 1 = 1.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: using the rule on a form that is not 0/0',
    body: 'Find the limit of (x² + 1)/(x + 2) as x → 0. Plugging in gives 1/2, and that is the answer. If you differentiate anyway you get 2x/1, which goes to 0. That is false, because the form was never 0/0 or ∞/∞.',
    art: plainPoint(),
    compare: {
      cols: [
        { title: 'Rule misused', tex: '\\lim_{x \\to 0}\\frac{2x}{1} = 0', lines: ['Form not checked', 'Wrong limit'], tone: 'bad' },
        { title: 'Plug in', tex: '\\frac{0 + 1}{0 + 2} = \\frac{1}{2}', lines: ['Continuous at x = 0', 'Right limit'], tone: 'ok' },
      ],
      note: 'This also bites on a second use: check the form every time.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: (arctan x − x)/x³',
    body: 'Find the limit of (arctan x − x)/x³ as x → 0. You will need the derivative of arctan, one use of L’Hospital’s rule, and some algebra to avoid a second and third use.',
    art: arctanGap(),
    steps: {
      steps: [
        { tex: '\\arctan 0 - 0 = 0, \\quad 0^{3} = 0', text: 'Check the form. The top and the bottom both go to 0, so it is 0/0 and the rule applies.' },
        { tex: '\\lim_{x \\to 0}\\frac{\\frac{1}{1 + x^{2}} - 1}{3x^{2}}', text: 'Differentiate each part. The derivative of arctan x is 1/(1 + x²), the derivative of x is 1, and x³ gives 3x².' },
        { tex: '\\frac{1}{1 + x^{2}} - 1 = \\frac{-x^{2}}{1 + x^{2}}', text: 'This is still 0/0, but algebra is quicker than another derivative. Combine the top over the common denominator 1 + x².' },
        { tex: '\\frac{-x^{2}}{3x^{2}(1 + x^{2})} = \\frac{-1}{3(1 + x^{2})}', text: 'Cancel x² from the top and the bottom. This is allowed because x is near 0 but never equal to 0 in a limit.' },
        { tex: '\\frac{-1}{3(1 + 0)} = -\\frac{1}{3}', text: 'Now plug in x = 0. The negative sign makes sense, because arctan x lies below the line y = x for positive x.' },
      ],
      answer: '\\lim_{x \\to 0}\\frac{\\arctan x - x}{x^{3}} = -\\tfrac{1}{3}',
    },
  },
  {
    kind: 'summary',
    head: 'Inverses and L’Hospital, wrapped up',
    body: 'For an inverse, find the partner input and take the reciprocal of the slope there. Know the derivatives of arcsin, arctan, aˣ and logₐ x, and add the chain rule when there is an inside function. For a limit, check for 0/0 or ∞/∞, then compare the derivatives.',
    table: {
      head: ['You need', 'Use'],
      rows: [
        ['g′(b), where f(a) = b', '1/f′(a), with f′(a) ≠ 0'],
        ['(arcsin x)′', '1/√(1 − x²), −1 < x < 1'],
        ['(arctan x)′', '1/(1 + x²)'],
        ['(aˣ)′ and (logₐ x)′', 'aˣ ln a and 1/(x ln a)'],
        ['lim f/g in form 0/0 or ∞/∞', 'lim f′/g′, then check again'],
      ],
    },
  },
];

// ── CALC-16: More integration and its uses ────────────────────────────────

const sqY: Fn = (y) => y * y;
const lineY: Fn = (y) => 2 * y + 3;

const sidewaysFig = (): SlideArt => {
  const ax = grid({ x: [-1, 10.4], y: [-1.9, 3.7] }, { x: [1, 3, 5, 9], y: [-1, 1, 3] });
  return art(
    'The region between the sideways parabola x = y squared and the line x = 2y plus 3, from y = −1 to y = 3, with one horizontal strip at y = 1 running from x = 1 to x = 5',
    cap('Horizontal strips: right edge minus left edge') + ax.body +
      shadeY(ax, lineY, sqY, -1, 3, SKY, '2b') +
      para(ax, (y) => [sqY(y), y], -1.12, 3.15, AMB) +
      para(ax, (y) => [lineY(y), y], -1.85, 3.5, SKY) +
      seg(ax, 1, 1, 5, 1, ROSE, 7) +
      mark(ax, 1, -1, '(1, −1)', { dx: 14, dy: 14, color: VIO, anchor: 'start' }) + mark(ax, 9, 3, '(9, 3)', { dx: 4, dy: 20, color: VIO }) +
      at(ax, 3, 2.35, 'x = y²', { color: AMB, size: 12 }) +
      at(ax, 5.6, 0.75, 'x = 2y + 3', { color: SKY, size: 12, anchor: 'start' }) +
      at(ax, 3, 1.25, 'strip', { color: ROSE, size: 12 }),
    'Every strip starts on the parabola and ends on the line, so one integral does it.',
  );
};

const arctanArea = (): SlideArt => {
  const ax = grid({ x: [-3, 3], y: [0, 1.25] }, { x: [-2, -1, 1, 2], y: [0.5, 1] });
  const f: Fn = (x) => 1 / (1 + x * x);
  return art(
    'The bell-shaped curve y = 1 over 1 plus x squared with the area from 0 to 1 shaded and labeled pi over 4',
    cap('Area under 1/(1 + x²) from 0 to 1') + ax.body + shade(ax, f, () => 0, 0, 1, EMR, '55') + ax.curve(f, AMB) +
      seg(ax, 1, 0, 1, 0.5, EMR, 2) +
      at(ax, 0.5, 0.33, 'π/4', { size: 14, color: EMR }) +
      at(ax, 1.9, 0.62, 'y = 1/(1 + x²)', { color: AMB, size: 12 }),
    'arctan 1 − arctan 0 = π/4. An angle comes out of an integral with no trig in it.',
  );
};

const completeSquare = (): SlideArt => {
  const x0 = 44, y0 = 52, s = 120, t = 40;
  let b = cap('x² + 4x is a square with a corner missing');
  b += rect(x0, y0, s, s, SKY, `${SKY}33`, 2.2, 2) + text(x0 + s / 2, y0 + s / 2 + 6, 'x²', { size: 18, fill: SKY });
  b += rect(x0 + s, y0, t, s, AMB, `${AMB}33`, 2.2, 2) + text(x0 + s + t / 2, y0 + s / 2 + 5, '2x', { size: 14, fill: AMB });
  b += rect(x0, y0 + s, s, t, AMB, `${AMB}33`, 2.2, 2) + text(x0 + s / 2, y0 + s + t / 2 + 5, '2x', { size: 14, fill: AMB });
  b += path(`M ${x0 + s} ${y0 + s} h ${t} v ${t} h ${-t} Z`, ROSE, 2.2, `${ROSE}22`, '5 4') + text(x0 + s + t / 2, y0 + s + t / 2 + 5, '4', { size: 15, fill: ROSE });
  b += text(x0 + s / 2, y0 + s + t + 18, 'x', { size: 13 }) + text(x0 + s + t / 2, y0 + s + t + 18, '2', { size: 13 });
  b += text(x0 - 10, y0 + s / 2 + 4, 'x', { size: 13, anchor: 'end' }) + text(x0 - 10, y0 + s + t / 2 + 4, '2', { size: 13, anchor: 'end' });
  b += text(312, 92, 'x² + 4x + 13', { size: 14 });
  b += text(312, 122, '= x² + 4x + 4 + 9', { size: 13, fill: ROSE });
  b += text(312, 152, '= (x + 2)² + 9', { size: 15, fill: VIO });
  b += text(312, 186, 'u² + 3², u = x + 2', { size: 12, fill: EMR });
  return art('An area model: a square of side x, two strips of area 2x, and a dashed corner of area 4 that completes the square of side x plus 2', b, 'Take the 4 from the 13. The 9 left over is a².');
};

const twoPowArea = (): SlideArt => {
  const ax = grid({ x: [-0.5, 3.7], y: [0, 9.4] }, { x: [1, 2, 3], y: [2, 4, 6, 8] });
  const f: Fn = (x) => Math.pow(2, x);
  return art(
    'The curve y = 2 to the x with the area from 0 to 3 shaded, equal to 7 over ln 2, about 10.1',
    cap('Area under 2ˣ from 0 to 3') + ax.body + shade(ax, f, () => 0, 0, 3, AMB, '44') + ax.curve(f, AMB) +
      seg(ax, 3, 0, 3, 8, AMB, 2) + mark(ax, 3, 8, '(3, 8)', { dx: -10, dy: 0, anchor: 'end' }) + mark(ax, 0, 1, undefined) +
      at(ax, 2.05, 1.5, '7/ln 2 ≈ 10.1', { size: 13, color: VIO }),
    'Change in height, 8 − 1 = 7, divided by ln 2.',
  );
};

const twoEdges = (): SlideArt => {
  const ax = grid({ x: [-6, 6], y: [-2.6, 2.6] }, { x: [-2, 2], y: [] });
  return art(
    'The region between the curves x = y squared minus 4 on the left and x = 4 minus y squared on the right, with a horizontal strip at y = 1 from x = −3 to x = 3',
    cap('Every strip: left edge to right edge') + ax.body +
      shadeY(ax, (y) => 4 - y * y, (y) => y * y - 4, -2, 2, EMR, '2b') +
      para(ax, (y) => [4 - y * y, y], -2.5, 2.5, SKY) + para(ax, (y) => [y * y - 4, y], -2.5, 2.5, AMB) +
      seg(ax, -3, 1, 3, 1, ROSE, 7) +
      at(ax, 1.5, 0.55, 'length 6', { color: ROSE, size: 12 }) +
      dot(ax.X(0), ax.Y(2), 5, VIO) + dot(ax.X(0), ax.Y(-2), 5, VIO) + at(ax, 5, 2, 'y = 2', { dy: 4, color: VIO }) + at(ax, 5, -2, 'y = −2', { dy: 4, color: VIO }) + seg(ax, 0.3, 2, 4.2, 2, VIO, 1.2, '3 4') + seg(ax, 0.3, -2, 4.2, -2, VIO, 1.2, '3 4') +
      at(ax, -4.4, 1.0, 'left', { color: AMB, size: 12 }) + at(ax, 4.5, 1.0, 'right', { color: SKY, size: 12 }) +
      at(ax, -4.5, -1.3, 'x = y² − 4', { color: AMB, size: 11 }) + at(ax, 4.5, -1.3, 'x = 4 − y²', { color: SKY, size: 11 }),
    'At y = 1 the strip runs from −3 to 3. Its length is 3 − (−3) = 6.',
  );
};

const radiiFig = (): SlideArt => {
  const ax = grid({ x: [-0.4, 5], y: [-1.6, 2.7] }, { x: [1, 2, 3, 4], y: [1, 2] });
  return art(
    'The region under y = root x from 0 to 4 with the dashed line y = −1 below it; the outer radius runs from the line up to the curve and the inner radius from the line up to the x-axis',
    cap('Measure both radii from the line y = −1') + ax.body + shade(ax, rt, () => 0, 0, 4, AMB, '33') + ax.curve(only(rt, 0, 4), AMB) +
      seg(ax, 4, 0, 4, 2, AMB, 1.8) +
      seg(ax, -0.4, -1, 5, -1, ROSE, 2.4, '7 5') +
      seg(ax, 2.4, -1, 2.4, rt(2.4), VIO, 3) + seg(ax, 3.4, -1, 3.4, 0, SKY, 3) +
      at(ax, 2.3, 0.65, 'R = √x + 1', { color: VIO, size: 12, anchor: 'end' }) +
      at(ax, 3.5, -0.72, 'r = 1', { color: SKY, size: 12, anchor: 'start' }) +
      at(ax, 0.55, -1, 'y = −1', { dy: 16, color: ROSE, size: 12 }),
    'The gap between the region and the line becomes the hole.',
  );
};

const avgSine = (): SlideArt => {
  const ax = grid({ x: [0, 3.6], y: [0, 1.25] }, { x: [Math.PI / 2, Math.PI], y: [0.5, 1] }, { tickText: (v, a) => (a === 'y' ? String(v) : v > 2 ? 'π' : 'π/2') });
  const h = 2 / Math.PI, c = Math.asin(h);
  return art(
    'One arch of y = sin x from 0 to pi, with a dashed rectangle of height 2 over pi that has the same area, crossing the curve at two points',
    cap('Average height of one arch of sine: 2/π') + ax.body + shade(ax, Math.sin, () => 0, 0, Math.PI, SKY, '33') + ax.curve(only(Math.sin, 0, Math.PI), AMB) +
      seg(ax, 0, h, Math.PI, h, VIO, 2.2, '6 4') + seg(ax, Math.PI, 0, Math.PI, h, VIO, 2.2, '6 4') +
      mark(ax, c, h) + mark(ax, Math.PI - c, h) +
      at(ax, Math.PI / 2, 0.3, 'area 2', { color: SKY, size: 13 }) + at(ax, Math.PI / 2, h, 'height 2/π ≈ 0.637', { dy: -8, color: VIO, size: 12 }),
    'The rectangle is π wide and 2/π tall, so its area is also 2.',
  );
};

const signedV = (): SlideArt => {
  const ax = grid({ x: [0, 3.5], y: [-4.6, 3] }, { x: [1, 2, 3], y: [-4, -2, 2] }, { xLabel: 't', yLabel: 'v' });
  const v: Fn = (t) => 2 * t - 4;
  return art(
    'The line v = 2t minus 4 from t = 0 to t = 3, with a triangle of area 4 below the axis up to t = 2 and a triangle of area 1 above the axis after it',
    cap('v = 2t − 4: backward, then forward') + ax.body + shade(ax, () => 0, v, 0, 2, ROSE, '44') + shade(ax, v, () => 0, 2, 3, EMR, '55') + ax.curve(only(v, 0, 3), AMB) +
      seg(ax, 3, 0, 3, 2, EMR, 2) + mark(ax, 2, 0, undefined, { color: VIO }) +
      at(ax, 0.55, -1.5, 'area 4', { color: ROSE, size: 13 }) + at(ax, 3.25, 2.3, 'area 1', { color: EMR, size: 13 }) +
      at(ax, 1.5, -3.4, 'displacement −4 + 1 = −3', { size: 11, anchor: 'start' }) + at(ax, 1.5, -4.2, 'distance 4 + 1 = 5', { color: VIO, size: 12, anchor: 'start' }),
    'Displacement lets the areas cancel. Distance adds their sizes.',
  );
};

const divisionFig = (): SlideArt => {
  const c1 = 170, c2 = 228, c3 = 284;
  const t = (x: number, y: number, s: string, fill = INK) => text(x, y, s, { size: 16, fill });
  let b = cap('Divide before you integrate');
  b += t(c2, 58, 'x', EMR) + t(c3, 58, '+ 2', EMR);
  b += path('M 140 98 Q 148 82 142 68 L 316 68', INK, 2);
  b += t(104, 90, 'x + 1', SKY) + t(c1, 90, 'x²') + t(c2, 90, '+ 3x') + t(c3, 90, '+ 5');
  b += t(c1, 116, 'x²', AMB) + t(c2, 116, '+ x', AMB) + text(146, 116, '−', { size: 16, fill: AMB });
  b += line(140, 125, 256, 125, INK, 1.6);
  b += t(c2, 146, '2x') + t(c3, 146, '+ 5');
  b += t(c2, 172, '2x', AMB) + t(c3, 172, '+ 2', AMB) + text(196, 172, '−', { size: 16, fill: AMB });
  b += line(196, 181, 312, 181, INK, 1.6);
  b += t(c3, 203, '3', ROSE);
  b += text(W / 2, 240, 'x + 2 + 3/(x + 1)', { size: 15, fill: VIO });
  return art('The long division of x squared plus 3x plus 5 by x plus 1, giving the quotient x plus 2 and the remainder 3', b, 'Quotient plus remainder over divisor: three easy integrals.');
};

const verticalSplit = (): SlideArt => {
  const ax = grid({ x: [-1, 10.4], y: [-1.9, 3.7] }, { x: [3, 9], y: [-1, 3] });
  const low: Fn = (x) => (x - 3) / 2;
  return art(
    'The same region cut at x = 1: to the left, vertical strips run between the two halves of the parabola; to the right, they run from the line up to the parabola',
    cap('Vertical strips need two integrals') + ax.body +
      shade(ax, rt, (x) => -rt(x), 0, 1, ROSE, '44') + shade(ax, rt, low, 1, 9, EMR, '33') +
      para(ax, (y) => [sqY(y), y], -1.12, 3.15, AMB) + para(ax, (y) => [lineY(y), y], -1.85, 3.5, SKY) +
      seg(ax, 1, -1, 1, 1, VIO, 2.2, '5 4') +
      seg(ax, 0.5, -rt(0.5), 0.5, rt(0.5), ROSE, 5) + seg(ax, 5, 1, 5, rt(5), EMR, 5) +
      at(ax, 1, -1, 'cut at x = 1', { dx: 14, dy: 16, color: VIO, anchor: 'start' }) +
      at(ax, 1.9, 2.5, 'top √x', { color: AMB, size: 12 }) +
      at(ax, 6.3, 0.75, 'bottom (x − 3)/2', { color: SKY, size: 12, anchor: 'start', dx: -14 }),
    'The bottom edge changes at x = 1, so the vertical method has to split there.',
  );
};

const solidBelow = (): SlideArt => {
  const ax = grid({ x: [0, 4.9], y: [-4.4, 2.4] }, { x: [], y: [] });
  const cy = ax.Y(-1), k = ax.Y(0) - ax.Y(1);
  const lo: Fn = (x) => -2 - rt(x);
  let b = cap('Spin about y = −1: a solid with a hole') + ax.body;
  b += shade(ax, rt, () => 0, 0, 4, AMB, '33') + shade(ax, () => -2, lo, 0, 4, AMB, '33') + shade(ax, () => 0, () => -2, 0, 4, SKY, '1f');
  b += ax.curve(only(rt, 0, 4), AMB) + ax.curve(only(lo, 0, 4), AMB) + seg(ax, 0, -2, 4, -2, SKY, 2, '4 3') + seg(ax, 0, 0, 4, 0, SKY, 2, '4 3');
  b += ell(ax.X(4), cy, 13, 3 * k, AMB, `${AMB}33`, 2.4) + ell(ax.X(4), cy, 6, k, SKY, `${SKY}66`, 2);
  b += ell(ax.X(2.25), cy, 12, 2.5 * k, ROSE, `${ROSE}44`, 2.4) + ell(ax.X(2.25), cy, 6, k, SKY, `${SKY}88`, 2);
  b += seg(ax, 0, -1, 4.9, -1, ROSE, 2, '7 5');
  b += at(ax, 0.75, 1.55, 'y = √x', { color: AMB, size: 12 }) + at(ax, 0.75, -1, 'axis y = −1', { dy: -6, color: ROSE, size: 11 }) + at(ax, 2.25, -4.15, 'one washer', { color: ROSE, size: 12 }) + at(ax, 4, -4.4, 'x = 4', { dy: 10, color: AMB, size: 12 });
  return art('The region under y = root x and its mirror image below the line y = −1, forming a solid with a cylindrical hole of radius 1, with one washer highlighted', b, 'The hole is a cylinder of radius 1, all the way through.');
};

const walkFig = (): SlideArt => {
  const X = (v: number) => 90 + v * 165;
  const y = 196;
  let b = cap('Where the particle goes from t = 0 to t = 3');
  b += arrow(50, y, 365, y, INK, 2);
  for (const [v, s] of [[0, '0'], [4 / 3, '4/3']] as [number, string][]) b += line(X(v), y - 6, X(v), y + 6, INK, 2) + text(X(v), y + 24, s, { size: 13 });
  b += text(364, y + 24, 'meters', { size: 11, op: 0.7 });
  b += dot(X(0), 84, 5, EMR) + arrow(X(0), 84, X(4 / 3), 84, EMR, 3) + text((X(0) + X(4 / 3)) / 2, 72, 't: 0 to 1, forward 4/3', { size: 12, fill: EMR });
  b += dot(X(4 / 3), 136, 5, ROSE) + arrow(X(4 / 3), 136, X(0), 136, ROSE, 3) + text((X(0) + X(4 / 3)) / 2, 124, 't: 1 to 3, back 4/3', { size: 12, fill: ROSE });
  b += line(X(0), 92, X(0), y - 8, INK, 1.2, '3 4', 0.5) + line(X(4 / 3), 92, X(4 / 3), y - 8, INK, 1.2, '3 4', 0.5);
  b += text(X(4 / 3) + 9, 114, 'turn', { size: 12, fill: VIO, anchor: 'start' });
  return art('Two arrows over a number line: the particle moves forward 4/3 meters, turns around, and moves back 4/3 meters to where it started', b, 'It ends where it began, yet it traveled 8/3 meters.');
};

const aboutMinusOne = (): SlideArt => {
  const ax = grid({ x: [-3.3, 1.7], y: [-0.25, 1.3] }, { x: [-3, -2, 1], y: [1] });
  const y = 0.36;
  return art(
    'The region between y = x and y = x squared on 0 to 1 and its mirror image across the vertical line x = −1, with the outer radius to the parabola and the inner radius to the line marked at y = 0.36',
    cap('Spin about x = −1: radii are horizontal') + ax.body +
      shadeY(ax, rt, (t) => t, 0, 1, AMB, '44') + shadeY(ax, (t) => -2 - t, (t) => -2 - rt(t), 0, 1, AMB, '22') +
      para(ax, (t) => [t, t], 0, 1, SKY) + para(ax, (t) => [rt(t * t), t * t], 0, 1, AMB) +
      para(ax, (t) => [-2 - t, t], 0, 1, SKY, 1.8, '4 3') + para(ax, (t) => [-2 - t, t * t], 0, 1, AMB, 1.8, '4 3') +
      seg(ax, -1, -0.2, -1, 1.2, ROSE, 2.4, '7 5') +
      seg(ax, -1, y, 0.6, y, VIO, 3) + seg(ax, -1, 0.62, 0.62, 0.62, EMR, 3) +
      at(ax, -0.95, y, 'R = √y + 1', { dy: 16, dx: 4, color: VIO, size: 11, anchor: 'start' }) +
      at(ax, -0.95, 0.62, 'r = y + 1', { dy: -7, dx: 4, color: EMR, size: 11, anchor: 'start' }) +
      at(ax, -1, 1.2, 'x = −1', { dx: -8, dy: 6, color: ROSE, size: 12, anchor: 'end' }) +
      at(ax, 1.05, 0.7, 'y = x²', { color: AMB, size: 11, anchor: 'start' }) + at(ax, 0.7, 1.05, 'y = x', { color: SKY, size: 11 }),
    'At each height, the parabola is farther from the line x = −1 than y = x is.',
  );
};

const U16: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'New antiderivatives, new jobs for them',
    body: 'You will integrate forms that give arctan, arcsin and aˣ, sometimes after a little algebra. Then you will slice regions sideways, spin them about lines that are not axes, find average values, and measure total distance. The region below is much easier to slice sideways.',
    art: sidewaysFig(),
    formula: {
      tex: 'A = \\int_{c}^{d} \\big(\\text{right}(y) - \\text{left}(y)\\big)\\,dy',
      note: 'Horizontal strips: length right − left, thickness dy.',
      parts: [
        { sym: 'c,\\ d', means: 'the lowest and highest y in the region', tone: 'accent' },
        { sym: '\\text{right} - \\text{left}', means: 'the strip length, never negative', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'concept',
    head: 'Integrals that give arctan and arcsin',
    body: 'A sum of squares in the denominator points to arctan. A square root of a constant minus x² points to arcsin. Match the constant to a², with a > 0, and use radians. For arctan there is an extra factor 1/a in front.',
    why: 'Read the derivative rules backward: arctan x has derivative 1/(1 + x²), so 1/(1 + x²) integrates to arctan x. For x² + a², factor out a² and let u = x/a, so dx = a du. That leaves a/a² = 1/a in front. For arcsin the root gives one factor a, which cancels, so nothing is left over.',
    art: arctanArea(),
    formula: {
      tex: '\\int \\frac{dx}{x^{2} + a^{2}} = \\frac{1}{a}\\arctan\\frac{x}{a} + C, \\qquad \\int \\frac{dx}{\\sqrt{a^{2} - x^{2}}} = \\arcsin\\frac{x}{a} + C',
      note: 'With a = 1 these are the derivative rules of Unit 15, read backward.',
      parts: [
        { sym: 'a', means: 'a positive constant: for x² + 9, a = 3', tone: 'accent' },
        { sym: '\\frac{1}{a}', means: 'in front of arctan only, not arcsin', tone: 'warn' },
      ],
    },
    alt: { title: 'Check by differentiating', text: 'Take one third of the arctangent of x over 3 and differentiate it. The rule gives one third, times 1 over 1 plus x squared over 9, times another one third from the inside. That is one ninth over 1 plus x squared over 9. Multiply the top and the bottom by 9 and you get 1 over 9 plus x squared.' },
  },
  {
    kind: 'concept',
    head: 'Algebra first: square it or divide it',
    body: 'Some integrands hide a form you know. If the bottom is a quadratic with no real zeros, complete the square to get u² + a². If the top has degree at least as large as the bottom, do long division first. Neither step changes the function. It only changes how it looks.',
    why: 'There is no rule for integrating a quotient directly, so the goal is always to rewrite it as pieces you can already do. Completing the square turns three terms into a shifted square plus a constant, which a simple shift u = x + h handles. Division turns a top-heavy fraction into a polynomial plus a small remainder.',
    art: completeSquare(),
    compare: {
      cols: [
        { title: 'Complete the square', tex: '\\frac{1}{x^{2} + 4x + 13} = \\frac{1}{(x + 2)^{2} + 9}', lines: ['Constant on top', 'Leads to arctan'], tone: 'accent' },
        { title: 'Long division', tex: '\\frac{x^{2} + 3x + 5}{x + 1} = x + 2 + \\frac{3}{x + 1}', lines: ['Top degree 2, bottom degree 1', 'Leads to powers and ln'], tone: 'ok' },
      ],
      note: 'Look at the degrees first. They tell you which move to make.',
    },
    alt: { title: 'Like a mixed number', text: 'Seventeen fifths is easier to picture as 3 and two fifths. Long division does the same for a fraction of polynomials: a whole part and a small leftover. Completing the square is like moving your origin. If you measure from the bottom of the parabola instead of from zero, the middle term disappears.' },
  },
  {
    kind: 'concept',
    head: 'Integrating aˣ: divide by ln a',
    body: 'For a > 0 and a ≠ 1, the integral of aˣ is aˣ divided by ln a, plus C. For example, the area under 2ˣ from 0 to 3 is (8 − 1)/ln 2 = 7/ln 2 ≈ 10.1. With a = e, ln a = 1 and you get eˣ + C again.',
    why: 'Differentiating aˣ multiplies it by the constant ln a. To undo a multiplication, divide by the same constant. Check: the derivative of aˣ/ln a is aˣ · ln a / ln a = aˣ. The power rule cannot help, because here the variable is in the exponent and the base stays fixed.',
    art: twoPowArea(),
    formula: {
      tex: '\\int a^{x}\\,dx = \\frac{a^{x}}{\\ln a} + C',
      note: 'Differentiate: multiply by ln a. Integrate: divide by ln a.',
      parts: [
        { sym: 'a', means: 'the fixed base, positive and not 1', tone: 'accent' },
        { sym: '\\ln a', means: 'a constant, so it can wait outside', tone: 'ok' },
      ],
    },
    alt: { title: 'Rewrite with base e', text: 'Write 2 to the power x as e to the power x times the natural log of 2. Now let u be that exponent. Then dx is du divided by the natural log of 2, a constant that comes outside. What is left is the integral of e to the u, which is itself, so the answer is 2 to the x over the natural log of 2.' },
  },
  {
    kind: 'concept',
    head: 'Slice sideways: right minus left',
    body: 'Vertical strips use top minus bottom and dx. Horizontal strips use right minus left and dy. Choose the direction in which every strip starts on one curve and ends on another, so one integral is enough. Solve each curve for x, and use y-values as limits.',
    why: 'A horizontal strip at height y has length right(y) − left(y) and thickness dy, so its area is the product. Adding the strips from the lowest y to the highest gives the region. The integrand and the limits must all be in y, because y is the variable that moves from one strip to the next.',
    art: twoEdges(),
    formula: {
      tex: '\\int_{-2}^{2} \\big[(4 - y^{2}) - (y^{2} - 4)\\big]\\,dy = \\int_{-2}^{2} (8 - 2y^{2})\\,dy = \\frac{64}{3}',
      note: 'The region in the picture, in one integral.',
      parts: [
        { sym: '4 - y^{2}', means: 'the right edge, written as x', tone: 'accent' },
        { sym: 'y^{2} - 4', means: 'the left edge, written as x', tone: 'warn' },
        { sym: '-2,\\ 2', means: 'the y-values where the edges meet', tone: 'ok' },
      ],
    },
    alt: { title: 'Turn the page on its side', text: 'Swap the names of x and y and the picture flips across the diagonal. The right edge becomes the top and the left edge becomes the bottom, so it is an ordinary top minus bottom problem. The area does not change when you flip a shape, so the sideways formula is the old one with the letters traded.' },
  },
  {
    kind: 'concept',
    head: 'Spin about any line: radius means distance',
    body: 'When the axis is y = k or x = k, the washer formula stays the same, but each radius is the distance from the curve to THAT line. About y = −1, a point at height y above the line has radius y + 1. Find the outer and the inner radius, square each, and subtract.',
    why: 'Each slice perpendicular to the axis of rotation is a circle centered on that axis, or a ring between two circles. A circle’s radius is the distance from its center to its edge. When the center moves from y = 0 to y = k, the distances change, but the areas πR² and πr² are still found the same way.',
    art: radiiFig(),
    formula: {
      tex: 'V = \\pi\\int_{a}^{b} \\big(R^{2} - r^{2}\\big)\\,dx',
      note: 'For a line y = k. For a line x = k, slice horizontally and integrate in y.',
      parts: [
        { sym: 'R', means: 'distance from the line to the farther edge', tone: 'accent' },
        { sym: 'r', means: 'distance to the nearer edge, 0 if they touch', tone: 'warn' },
      ],
    },
    compare: {
      cols: [
        { title: 'Axis below: y = −1', tex: 'R = \\sqrt{x} + 1,\\ r = 1', lines: ['Curve minus line', 'The curve is farther'], tone: 'accent' },
        { title: 'Axis above: y = 3', tex: 'R = 3,\\ r = 3 - \\sqrt{x}', lines: ['Line minus curve', 'The x-axis is farther'], tone: 'ok' },
      ],
      note: 'Same region under y = √x. Which edge is farther depends on where the line is.',
    },
    alt: { title: 'Move the picture instead', text: 'Slide the whole picture up by 1, so the line y = −1 lands on the x-axis. The curve becomes root x plus 1, and the old x-axis becomes the line y = 1. Sliding does not change any volume. Now it is an ordinary washer problem about the x-axis, with those two heights as the radii.' },
  },
  {
    kind: 'concept',
    head: 'Average value: area divided by width',
    body: 'For a function continuous on [a, b], the average value is the integral divided by b − a. For sin x on [0, π] the integral is 2, so the average is 2/π ≈ 0.637. The Mean Value Theorem for integrals promises at least one c in [a, b] where f(c) equals the average.',
    why: 'Take n evenly spaced values of f and average them: add, then divide by n. Since Δx = (b − a)/n, dividing by n is the same as multiplying by Δx/(b − a). So the average is a Riemann sum divided by b − a, and as n grows the sum becomes the integral.',
    art: avgSine(),
    formula: {
      tex: 'f_{\\text{avg}} = \\frac{1}{b - a}\\int_{a}^{b} f(x)\\,dx',
      note: 'The height of the rectangle with the same area and the same width.',
      parts: [
        { sym: 'b - a', means: 'the width of the interval', tone: 'accent' },
        { sym: '\\int_{a}^{b} f(x)\\,dx', means: 'the signed area under f', tone: 'ok' },
      ],
    },
    compare: {
      cols: [
        { title: 'Average value of f', tex: '\\frac{1}{b - a}\\int_{a}^{b} f(x)\\,dx', lines: ['Integrate f', 'Units of f'], tone: 'ok' },
        { title: 'Average rate of change', tex: '\\frac{f(b) - f(a)}{b - a}', lines: ['Slope of a secant', 'Units of f per unit of x'], tone: 'warn' },
      ],
      note: 'They sound alike. Read the question twice.',
    },
    alt: { title: 'Let the water settle', text: 'Picture the region under the curve as water in a narrow tank, frozen in the shape of a wave. Let it melt. The water settles to a flat level, and the amount of water has not changed. That level is the average value: the same area, spread evenly over the same width.' },
  },
  {
    kind: 'concept',
    head: 'Total distance is the integral of |v|',
    body: 'The integral of velocity is displacement: how far you end up from the start. Total distance counts backward motion as positive too, so integrate |v|. In practice, find where v = 0, split there, and add the sizes of the pieces.',
    why: 'Over a short time dt the particle moves v dt, which is negative when it moves backward. An odometer counts |v| dt instead, because distance never decreases. Adding v dt lets backward steps cancel forward ones. Adding |v| dt does not, and that is exactly the difference between displacement and distance.',
    art: signedV(),
    formula: {
      tex: '\\text{distance} = \\int_{a}^{b} |v(t)|\\,dt, \\qquad \\text{displacement} = \\int_{a}^{b} v(t)\\,dt',
      note: 'They agree only when v never changes from forward to backward.',
      parts: [
        { sym: '|v(t)|', means: 'the speed, which is never negative', tone: 'accent' },
        { sym: 'v(t)', means: 'the velocity, with a sign for direction', tone: 'warn' },
      ],
    },
    alt: { title: 'Walk and look at positions', text: 'Find the position at the start, at each turning time, and at the end. Then add up the jumps between those positions, each taken as positive. If you walk from 0 to 6, back to 2, and stop, your displacement is 2, but your legs did 6 plus 4, which is 10.' },
  },
  {
    kind: 'example',
    head: 'Start simple: an arctan integral',
    body: 'Evaluate the integral of 1/(x² + 9) from 0 to 3. The bottom is a sum of squares with a constant on top, so arctan is the form to match.',
    steps: {
      steps: [
        { tex: 'x^{2} + 9 = x^{2} + 3^{2}', text: 'Match the denominator with x² + a². Here a² = 9, so a = 3, because a is taken to be positive.' },
        { tex: 'F(x) = \\tfrac{1}{3}\\arctan\\tfrac{x}{3}', text: 'Write the antiderivative from the formula, with 1/a = 1/3 in front and x/3 inside the arctangent.' },
        { tex: 'F(3) = \\tfrac{1}{3}\\arctan 1 = \\tfrac{1}{3} \\cdot \\tfrac{\\pi}{4}', text: 'Evaluate at the top limit. The angle whose tangent is 1 is π/4 radians, not 45, because calculus uses radians.' },
        { tex: 'F(3) - F(0) = \\tfrac{\\pi}{12} - 0', text: 'Subtract the value at the bottom limit. Since arctan 0 = 0, the integral is π/12, about 0.262.' },
      ],
      answer: '\\int_{0}^{3} \\frac{dx}{x^{2} + 9} = \\frac{\\pi}{12}',
    },
    alt: { title: 'Trap the size first', text: 'On the interval from 0 to 3 the integrand falls from one ninth to one eighteenth. The width is 3, so the integral lies between one sixth and one third, that is, between 0.167 and 0.333. The answer, pi over 12, is about 0.262. That fits, while leaving out the factor one third would give 0.785, far too big.' },
  },
  {
    kind: 'example',
    head: 'Complete the square: 1/(x² + 4x + 13)',
    body: 'Find the antiderivative of 1/(x² + 4x + 13). The discriminant is 16 − 52 < 0, so the bottom has no real zeros and does not factor. Complete the square.',
    steps: {
      steps: [
        { tex: 'x^{2} + 4x + 13 = (x^{2} + 4x + 4) + 9', text: 'Half of 4 is 2, and 2² = 4. Take that 4 out of the 13, which leaves 9, so the value does not change.' },
        { tex: '= (x + 2)^{2} + 3^{2}', text: 'Write the first three terms as a perfect square. The denominator now has the form u² + a² with a = 3.' },
        { tex: 'u = x + 2, \\quad du = dx', text: 'Substitute for the shifted part. The derivative of x + 2 is 1, so dx becomes du with no extra factor.' },
        { tex: '\\int \\frac{du}{u^{2} + 9} = \\tfrac{1}{3}\\arctan\\tfrac{u}{3} + C', text: 'Use the arctan formula with a = 3, and include the constant because this is an indefinite integral.' },
        { tex: '\\tfrac{1}{3}\\arctan\\tfrac{x + 2}{3} + C', text: 'Replace u by x + 2 to return to x. Differentiating this gives back 1/((x + 2)² + 9), as it should.' },
      ],
      answer: '\\tfrac{1}{3}\\arctan\\Big(\\tfrac{x + 2}{3}\\Big) + C',
    },
    alt: { title: 'Find the center first', text: 'The quadratic has its lowest point at x = −2, halfway between equal values, and its value there is 4 minus 8 plus 13, which is 9. So it must be the square of x plus 2, plus 9. The graph is the curve 1 over x squared plus 9 moved 2 to the left, so its antiderivative moves 2 to the left as well.' },
  },
  {
    kind: 'example',
    head: 'Long division: (x² + 3x + 5)/(x + 1)',
    body: 'Find the antiderivative of (x² + 3x + 5)/(x + 1). The top has degree 2 and the bottom has degree 1, so divide first.',
    art: divisionFig(),
    steps: {
      steps: [
        { tex: 'x^{2} \\div x = x, \\quad 2x \\div x = 2', text: 'Divide leading terms, multiply back and subtract, twice. The quotient is x + 2 and the remainder is 3.' },
        { tex: '\\frac{x^{2} + 3x + 5}{x + 1} = x + 2 + \\frac{3}{x + 1}', text: 'Write quotient plus remainder over divisor. Check: (x + 1)(x + 2) + 3 = x² + 3x + 2 + 3, which is the original top.' },
        { tex: '\\int (x + 2)\\,dx = \\tfrac{x^{2}}{2} + 2x', text: 'Integrate the polynomial part with the reverse power rule, one term at a time.' },
        { tex: '\\int \\frac{3}{x + 1}\\,dx = 3\\ln|x + 1|', text: 'The remainder part is a constant over a linear bottom, which gives a logarithm. Keep the absolute value bars.' },
      ],
      answer: '\\tfrac{x^{2}}{2} + 2x + 3\\ln|x + 1| + C',
    },
    alt: { title: 'Substitute for the bottom', text: 'Let u = x + 1, so x = u − 1. The top becomes u squared plus u plus 3 after you expand and collect. Dividing each term by u gives u plus 1 plus 3 over u, which integrates to half of u squared, plus u, plus 3 times the log of the size of u. In x this matches the answer up to a constant.' },
  },
  {
    kind: 'example',
    head: 'Area with dy: x = y² and x = 2y + 3',
    body: 'Find the area enclosed by x = y² and x = 2y + 3. Both curves are already solved for x, which is a strong hint to use horizontal strips.',
    steps: {
      steps: [
        { tex: 'y^{2} = 2y + 3 \\;\\Rightarrow\\; (y - 3)(y + 1) = 0', text: 'Set the x-values equal to find where the curves meet. The limits are y = −1 and y = 3, both y-values.' },
        { tex: 'y = 0:\\quad 3 > 0', text: 'Test a height between the crossings. At y = 0 the line is at x = 3 and the parabola is at x = 0, so the line is the right edge.' },
        { tex: '\\int_{-1}^{3} (2y + 3 - y^{2})\\,dy', text: 'Set up right minus left. Every horizontal strip between the limits starts on the parabola and ends on the line.' },
        { tex: '\\Big[y^{2} + 3y - \\tfrac{y^{3}}{3}\\Big]_{-1}^{3} = 9 - \\big(-\\tfrac{5}{3}\\big)', text: 'Integrate and evaluate. At 3 it is 9 + 9 − 9 = 9, and at −1 it is 1 − 3 + 1/3 = −5/3.' },
        { tex: '9 + \\tfrac{5}{3} = \\tfrac{32}{3}', text: 'Subtract the negative, which adds. The area is 32/3, about 10.67, and it is positive as an area must be.' },
      ],
      answer: '\\text{area} = \\tfrac{32}{3}',
    },
    alt: { title: 'Shift to a symmetric problem', text: 'The strip length is 2y + 3 − y squared. Complete the square: it equals 4 minus the square of y − 1. Let w = y − 1, which runs from −2 to 2. The area is the integral of 4 − w squared from −2 to 2, which is twice 8 minus 8/3, or 32/3.' },
  },
  {
    kind: 'example',
    head: 'Another way: the same area with dx',
    body: 'Find the same area with vertical strips. The bottom edge changes at x = 1, so this method needs two integrals. It works, but compare the effort.',
    art: verticalSplit(),
    steps: {
      steps: [
        { tex: 'y = \\pm\\sqrt{x}, \\quad y = \\tfrac{x - 3}{2}', text: 'Solve each curve for y. The parabola splits into a top half and a bottom half. The curves meet at (1, −1) and (9, 3).' },
        { tex: '\\int_{0}^{1} \\big(\\sqrt{x} - (-\\sqrt{x})\\big)\\,dx = \\tfrac{4}{3}', text: 'From 0 to 1 each strip runs between the two halves of the parabola. The height is 2√x, and the integral is (4/3)(1) = 4/3.' },
        { tex: '\\int_{1}^{9} \\Big(\\sqrt{x} - \\tfrac{x - 3}{2}\\Big)\\,dx = \\tfrac{52}{3} - 8', text: 'From 1 to 9 the bottom edge is the line. The root gives (2/3)(27 − 1) = 52/3, and the line gives 8, so this piece is 28/3.' },
        { tex: '\\tfrac{4}{3} + \\tfrac{28}{3} = \\tfrac{32}{3}', text: 'Add the two pieces. The total matches the single dy integral, which had no square roots and no split.' },
      ],
      answer: '\\text{area} = \\tfrac{32}{3}',
    },
    alt: { title: 'Count the edges before you start', text: 'Before choosing a direction, slide a ruler across the sketch. Held upright, it leaves the region through the parabola at first and through the line later, so the rule for the bottom changes. Held level, it always enters at the parabola and leaves at the line. The direction with no change of edge needs only one integral.' },
  },
  {
    kind: 'example',
    head: 'Rotate about y = −1',
    body: 'The region under y = √x from x = 0 to 4 is rotated about the line y = −1. Find the volume. The region does not touch the line, so expect washers.',
    art: solidBelow(),
    steps: {
      steps: [
        { tex: 'R = \\sqrt{x} - (-1) = \\sqrt{x} + 1', text: 'The outer radius is the distance from the line y = −1 up to the curve, so subtract −1 from √x.' },
        { tex: 'r = 0 - (-1) = 1', text: 'The inner radius is the distance from the line up to the x-axis, which is the bottom edge of the region.' },
        { tex: 'R^{2} - r^{2} = (x + 2\\sqrt{x} + 1) - 1 = x + 2\\sqrt{x}', text: 'Square each radius first, then subtract. The middle term 2√x comes from squaring the sum, so do not lose it.' },
        { tex: 'V = \\pi\\Big[\\tfrac{x^{2}}{2} + \\tfrac{4}{3}x^{3/2}\\Big]_{0}^{4}', text: 'Integrate with the power rule. The antiderivative of 2√x is 2 · (2/3)x^(3/2), which is (4/3)x^(3/2).' },
        { tex: '\\pi\\Big(8 + \\tfrac{32}{3}\\Big) = \\tfrac{56\\pi}{3}', text: 'At x = 4, x^(3/2) = 8, so the terms are 8 and 32/3. The bottom limit gives 0, so V = 56π/3, about 58.6.' },
      ],
      answer: 'V = \\tfrac{56\\pi}{3}',
    },
    alt: { title: 'Center of area times travel', text: 'The region has area 16/3 and its average height is three fourths, found by balancing thin strips. The balance point is therefore 7/4 above the line y = −1. In one turn it travels 2 pi times 7/4, which is 7 pi over 2. Area times that distance is 16/3 times 7 pi over 2, which is 56 pi over 3. (This is a theorem of Pappus, and it is not on the AP exam.)' },
  },
  {
    kind: 'example',
    head: 'Picture it first: out and back',
    body: 'A particle moves on a line with velocity v(t) = t² − 4t + 3 meters per second for 0 ≤ t ≤ 3. Find its displacement and its total distance. Picture the motion: where does it turn around?',
    art: walkFig(),
    steps: {
      steps: [
        { tex: 'v(t) = (t - 1)(t - 3)', text: 'Factor to find where v = 0: at t = 1 and t = 3. Only t = 1 is inside the interval, so split there.' },
        { tex: 'v(0) = 3 > 0, \\quad v(2) = -1 < 0', text: 'Test a time in each piece for direction. The particle moves forward on (0, 1) and backward on (1, 3).' },
        { tex: '\\int_{0}^{1} v\\,dt = \\Big[\\tfrac{t^{3}}{3} - 2t^{2} + 3t\\Big]_{0}^{1} = \\tfrac{4}{3}', text: 'Integrate on the first piece. The value is 1/3 − 2 + 3 = 4/3, so the particle moves 4/3 meters forward.' },
        { tex: '\\int_{1}^{3} v\\,dt = 0 - \\tfrac{4}{3} = -\\tfrac{4}{3}', text: 'Integrate on the second piece. At t = 3 the antiderivative is 9 − 18 + 9 = 0, so the change is −4/3 meters.' },
        { tex: '\\tfrac{4}{3} - \\tfrac{4}{3} = 0, \\qquad \\tfrac{4}{3} + \\tfrac{4}{3} = \\tfrac{8}{3}', text: 'Add with signs for displacement, and add the sizes for distance. It ends where it started after traveling 8/3 meters.' },
      ],
      answer: '\\text{displacement } 0 \\text{ m}, \\quad \\text{distance } \\tfrac{8}{3} \\text{ m}',
    },
    alt: { title: 'Follow the position', text: 'Suppose the particle starts at position 0. Its position is t cubed over 3, minus 2t squared, plus 3t. At time 1 that is 4/3, and at time 3 it is 0 again. The path is 0, then 4/3, then 0. The two jumps are 4/3 each, so the distance is 8/3 meters and the displacement is 0.' },
  },
  {
    kind: 'protip',
    head: 'Read the top before you choose',
    body: 'Four integrals can share the bottom x² + 9 or 9 − x² and still need different methods. Look at the top, and look for a square root. The numerator tells you whether you want arctan, a logarithm, long division or arcsin.',
    table: {
      head: ['Integrand', 'What you see', 'Antiderivative (+ C)'],
      rows: [
        ['1/(x² + 9)', 'constant on top', '(1/3) arctan(x/3)'],
        ['x/(x² + 9)', 'x on top, so u = x² + 9', '(1/2) ln(x² + 9)'],
        ['x²/(x² + 9)', 'equal degrees, so divide', 'x − 3 arctan(x/3)'],
        ['1/√(9 − x²)', 'root of a constant minus x²', 'arcsin(x/3)'],
      ],
      mark: 0,
      note: 'In row three, x²/(x² + 9) = 1 − 9/(x² + 9).',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: forgetting the line has moved',
    body: 'Rotate the region under y = √x about y = −1. The most common error is to use the inner radius 0, because the region sits on the x-axis. But the x-axis is 1 unit from the line, so r = 1. The other error is to square R − r instead of squaring each radius.',
    compare: {
      cols: [
        { title: 'r = 0', tex: '\\pi\\int_{0}^{4} (\\sqrt{x} + 1)^{2}\\,dx', lines: ['Fills in the hole', 'Too big'], tone: 'bad' },
        { title: '(R − r)²', tex: '\\pi\\int_{0}^{4} (\\sqrt{x})^{2}\\,dx', lines: ['Volume about the x-axis', 'Too small'], tone: 'bad' },
        { title: 'R² − r²', tex: '\\pi\\int_{0}^{4} \\big[(\\sqrt{x} + 1)^{2} - 1^{2}\\big]\\,dx', lines: ['Hole removed', 'Right: 56π/3'], tone: 'ok' },
      ],
      note: 'Sketch the line, then draw both radii starting ON the line.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: rotate about x = −1',
    body: 'The region between y = x and y = x² on [0, 1] is rotated about the vertical line x = −1. Find the volume. The axis is vertical, so the washers are horizontal and everything must be written in y.',
    art: aboutMinusOne(),
    steps: {
      steps: [
        { tex: 'x = y, \\quad x = \\sqrt{y}, \\quad 0 \\le y \\le 1', text: 'Solve each curve for x, because horizontal washers are stacked along y. Use the positive root, since the region has x ≥ 0.' },
        { tex: 'R = \\sqrt{y} + 1, \\quad r = y + 1', text: 'Measure from x = −1. For 0 < y < 1, √y is larger than y, so the parabola is farther from the line and gives the outer radius.' },
        { tex: 'R^{2} - r^{2} = (y + 2\\sqrt{y} + 1) - (y^{2} + 2y + 1)', text: 'Square each radius and then subtract. Each square of a sum has three terms, so write them all out.' },
        { tex: '= 2\\sqrt{y} - y - y^{2}', text: 'Collect like terms. The 1s cancel, and y − 2y leaves −y. This is the integrand, with π waiting outside.' },
        { tex: 'V = \\pi\\Big[\\tfrac{4}{3}y^{3/2} - \\tfrac{y^{2}}{2} - \\tfrac{y^{3}}{3}\\Big]_{0}^{1}', text: 'Integrate each term with the power rule. The antiderivative of 2√y is (4/3)y^(3/2).' },
        { tex: '\\pi\\Big(\\tfrac{4}{3} - \\tfrac{1}{2} - \\tfrac{1}{3}\\Big) = \\tfrac{\\pi}{2}', text: 'Evaluate at 1, since every term is 0 at the bottom limit. The volume is π/2, three times the π/6 you get about the y-axis.' },
      ],
      answer: 'V = \\tfrac{\\pi}{2}',
    },
  },
  {
    kind: 'summary',
    head: 'More integration, wrapped up',
    body: 'Match the form, and use algebra first when it is hidden. For area, choose the slicing direction that keeps the same two edges. For volume, measure every radius from the actual axis. Average value divides the integral by the width, and total distance integrates |v|.',
    table: {
      head: ['Task', 'Recipe'],
      rows: [
        ['∫ dx/(x² + a²)', '(1/a) arctan(x/a) + C'],
        ['∫ dx/√(a² − x²)', 'arcsin(x/a) + C'],
        ['∫ aˣ dx', 'aˣ/ln a + C'],
        ['Area with dy', '∫ (right − left) dy, limits in y'],
        ['Volume about y = k', 'π∫(R² − r²) dx, radii from the line'],
        ['Average value', 'integral ÷ (b − a)'],
        ['Total distance', '∫ |v| dt: split where v = 0'],
      ],
    },
  },
];

export const CALC_SLIDES_U15_16: SlideBank = { 'CALC-15': U15, 'CALC-16': U16 };
