import type { LessonSlide, SlideArt, SlideBank } from './types';
import type { Axes, Range } from '../slideArt';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, axes, circle, dot, flow, line, path, pill, rect, text } from '../slideArt';

// AP Calculus AB slide deck, unit 17: differential equations. Every number here
// matches the lesson in src/data/calc/lessons_u17.ts. Every slope field is
// computed: each segment's slope comes from the equation named on the figure.

type Fn = (x: number) => number;
type Slope = (x: number, y: number) => number;

/** A headline on the figure itself. */
const cap = (s: string) => text(W / 2, 16, s, { size: 12, fill: VIO });

/** Axes with a headline above them. */
function plane(r: Range, ticks: { x?: number[]; y?: number[] }, o: { grid?: boolean; xLabel?: string; yLabel?: string; tickText?: (v: number, axis: 'x' | 'y') => string } = {}): Axes {
  return axes(r, { ticks, pad: 34, ...o });
}

/** The whole numbers (or steps) from a to b. */
const steps = (a: number, b: number, d = 1): number[] =>
  Array.from({ length: Math.round((b - a) / d) + 1 }, (_, i) => a + i * d);

/**
 * One slope-field segment, centered on (x, y). The slope m is turned into a
 * direction on the canvas first, so the segment is tangent to a curve drawn on
 * the same axes and every segment has the same length in pixels.
 */
function tick(ax: Axes, m: number, x: number, y: number, len: number, color = SKY, w = 2): string {
  const dx = ax.X(x + 1) - ax.X(x);
  const dy = ax.Y(y + m) - ax.Y(y);
  const k = len / 2 / Math.hypot(dx, dy);
  const cx = ax.X(x), cy = ax.Y(y);
  return line(cx - dx * k, cy - dy * k, cx + dx * k, cy + dy * k, color, w);
}

/** A slope field: one segment at every (x, y) where the equation gives a slope. */
function field(ax: Axes, f: Slope, xs: number[], ys: number[], len = 17, color = SKY): string {
  let s = '';
  for (const x of xs) for (const y of ys) {
    const m = f(x, y);
    if (Number.isFinite(m)) s += tick(ax, m, x, y, len, color);
  }
  return s;
}

/** Keep a function to [a, b], so its curve stops at the ends of the domain. */
const on = (f: Fn, a: number, b: number): Fn => (x) => (x >= a && x <= b ? f(x) : NaN);

/** A marked point with a label in a pill, which stays readable on a field. */
function mark(ax: Axes, x: number, y: number, label: string, dx: number, dy: number, color = ROSE): string {
  return dot(ax.X(x), ax.Y(y), 5, color) + pill(ax.X(x) + dx, ax.Y(y) + dy, label, color, 11);
}

/** A label at a data point, nudged by pixels. */
function at(ax: Axes, x: number, y: number, s: string, color = INK, dx = 0, dy = 0, anchor: 'start' | 'middle' | 'end' = 'middle'): string {
  return text(ax.X(x) + dx, ax.Y(y) + dy, s, { size: 11, fill: color, anchor });
}

// ── the figures ────────────────────────────────────────────────────────────

const openerFig = (): SlideArt => {
  const ax = plane({ x: [-3.4, 4.4], y: [-3.4, 3.4] }, {});
  const sol = (C: number): Fn => (x) => x - 1 + C * Math.exp(-x);
  return art(
    'A slope field for dy/dx equals x minus y, with three solution curves that all bend toward the line y equals x minus 1',
    cap('dy/dx = x − y: segments and three solutions') +
      ax.body +
      field(ax, (x, y) => x - y, steps(-3, 4), steps(-3, 3), 18) +
      ax.curve(sol(2.2), AMB, 3) + ax.curve(sol(0), EMR, 3) + ax.curve(sol(-0.6), ROSE, 3),
    'The equation never says what y is. It says which way y is heading at every point.',
  );
};

const familyFig = (): SlideArt => {
  const ax = plane({ x: [-2.6, 2.6], y: [-2.5, 6.4] }, { x: [-2, -1, 1, 2], y: [2, 4, 6] }, { grid: true });
  let b = cap('dy/dx = 2x: the family y = x² + C');
  b += ax.body;
  for (const C of [-2, -1, 0, 1, 3]) b += ax.curve((x) => x * x + C, SKY, 1.8, '5 4');
  b += ax.curve((x) => x * x + 2, AMB, 3.4);
  b += mark(ax, 1, 3, '(1, 3)', 36, 6);
  return art(
    'Six parabolas stacked above each other, with the one through the point (1, 3) drawn solid',
    b,
    'Each C gives one curve. The point (1, 3) picks y = x² + 2.',
  );
};

/** Two small fields side by side, one that depends on x only and one on y only. */
const twoFields = (): SlideArt => {
  const vals = steps(-2, 2);
  const u = 32;
  const panel = (cx: number, f: Slope, title: string, note: string, color: string, stripe: 'col' | 'row') => {
    const cy = 132;
    let s = rect(cx - 82, cy - 82, 164, 164, INK, 'none', 1.2, 6);
    s += stripe === 'col'
      ? rect(cx + u - 14, cy - 80, 28, 160, 'none', `${AMB}33`, 0, 6)
      : rect(cx - 80, cy - u - 14, 160, 28, 'none', `${AMB}33`, 0, 6);
    s += line(cx - 82, cy, cx + 82, cy, INK, 1.2, undefined, 0.5) + line(cx, cy - 82, cx, cy + 82, INK, 1.2, undefined, 0.5);
    for (const x of vals) for (const y of vals) {
      const m = f(x, y);
      const k = 11 / Math.hypot(1, m);
      s += line(cx + x * u - k, cy - y * u + m * k, cx + x * u + k, cy - y * u - m * k, color, 2.4);
    }
    return s + text(cx, 40, title, { size: 13, fill: color }) + text(cx, 236, note, { size: 11 });
  };
  return art(
    'Two slope fields side by side: for dy/dx equals x the segments in each column are parallel, and for dy/dx equals y the segments in each row are parallel',
    cap('What the slope depends on') +
      panel(104, (x) => x, 'dy/dx = x', 'same down a column', SKY, 'col') +
      panel(296, (_x, y) => y, 'dy/dx = y', 'same along a row', EMR, 'row'),
    'No y in the equation: columns match. No x in the equation: rows match.',
  );
};

const lostFig = (): SlideArt => {
  const ax = plane({ x: [-3.4, 3.4], y: [-1.4, 4.4] }, {});
  return art(
    'A slope field for dy/dx equals y squared, with the flat solution y equals 0 and the curve through (0, 1) climbing beside a dashed vertical line at x equals 1',
    cap('dy/dx = y²: a flat solution and a curve that blows up') +
      ax.body +
      field(ax, (_x, y) => y * y, steps(-3, 3), steps(-1, 4), 18) +
      line(ax.X(1), ax.Y(-1.4), ax.X(1), ax.Y(4.4), VIO, 2, '6 5') +
      ax.curve(() => 0, EMR, 3.4) +
      ax.curve(on((x) => 1 / (1 - x), -3.4, 0.99), AMB, 3.2) +
      mark(ax, 0, 1, '(0, 1)', -34, -14) +
      pill(ax.X(2.3), ax.Y(0.5), 'y = 0', EMR, 11) +
      pill(ax.X(1.75), ax.Y(3.5), 'x = 1', VIO, 11),
    'The flat line is a real solution. The other curve never gets past its asymptote.',
  );
};

const expFig = (): SlideArt => {
  const ax = plane({ x: [0, 6], y: [0, 6.4] }, { x: [2, 4, 6] }, { grid: true, xLabel: 't' });
  return art(
    'Two exponential curves from the same starting height, one growing because k is positive and one decaying because k is negative',
    cap('dy/dt = ky from the same start') +
      ax.body +
      ax.curve((t) => 2 * Math.exp(0.25 * t), EMR, 3.2) +
      ax.curve((t) => 2 * Math.exp(-0.45 * t), ROSE, 3.2) +
      dot(ax.X(0), ax.Y(2), 5, AMB) +
      at(ax, 0, 2, 'y₀', AMB, -8, 4, 'end') +
      at(ax, 2.6, 5, 'k > 0: growth', EMR) +
      at(ax, 4.2, 1.3, 'k < 0: decay', ROSE),
    'A bigger amount changes faster, so growth speeds up and decay slows down.',
  );
};

const wordsFig = (): SlideArt => {
  const rows: [string, string, string][] = [
    ['the rate of change of T', 'dT/dt', SKY],
    ['is proportional to', '= k ×', AMB],
    ['the difference from 20', '(T − 20)', EMR],
  ];
  let b = cap('Translate one phrase at a time');
  rows.forEach(([w, s, c], i) => {
    const y = 38 + i * 54;
    b += rect(18, y, 212, 42, c, `${c}22`, 2, 10) + text(124, y + 26, w, { size: 13, fill: c });
    b += arrow(236, y + 21, 266, y + 21, INK, 2.2);
    b += rect(272, y, 108, 42, c, `${c}22`, 2, 10) + text(326, y + 26, s, { size: 15, fill: c });
  });
  b += pill(W / 2, 222, 'dT/dt = k(T − 20)', VIO, 15);
  return art('Three phrases translated into symbols: the rate of change of T, is proportional to, the difference from 20', b, 'Read the sentence left to right, and write the equation left to right.');
};

const verifyFig = (): SlideArt => {
  const ax = plane({ x: [-0.6, 3.4], y: [0, 6.4] }, { x: [1, 2, 3] });
  return art(
    'A slope field for dy/dx equals 6 minus 2y with the curve y equals e to the minus 2x plus 3 running along its segments down toward the level y equals 3',
    cap('dy/dx = 6 − 2y and the curve y = e^(−2x) + 3') +
      ax.body +
      field(ax, (_x, y) => 6 - 2 * y, steps(-0.4, 3.2, 0.4), [0.75, 1.5, 2.25, 3, 3.75, 4.5, 5.25, 6], 16) +
      ax.curve((x) => Math.exp(-2 * x) + 3, AMB, 3.4) +
      mark(ax, 0, 4, '(0, 4)', 36, -8),
    'The curve is tangent to the field everywhere. That is what the algebra checks.',
  );
};

const readField = (): SlideArt => {
  const ax = plane({ x: [-1.5, 3.5], y: [-1.5, 2.5] }, {});
  const f: Slope = (x, y) => x - y;
  const hot: [number, number][] = [[0, 1], [1, 1], [2, 0]];
  return art(
    'A slope field for dy/dx equals x minus y with three segments picked out: slope minus 1 at (0, 1), slope 0 at (1, 1) and slope 2 at (2, 0)',
    cap('dy/dx = x − y, read at three points') +
      ax.body +
      field(ax, f, steps(-1, 3), steps(-1, 2), 28) +
      ax.curve((x) => x - 1 + 2 * Math.exp(-x), AMB, 2.6) +
      hot.map(([x, y]) => tick(ax, f(x, y), x, y, 34, ROSE, 4) + dot(ax.X(x), ax.Y(y), 4, ROSE)).join('') +
      pill(ax.X(0) + 38, ax.Y(1) - 16, 'slope −1', ROSE, 11) +
      pill(ax.X(1) + 4, ax.Y(1) + 22, 'slope 0', ROSE, 11) +
      pill(ax.X(2) + 46, ax.Y(0) - 12, 'slope 2', ROSE, 11),
    'The solution through (0, 1) starts downhill, then turns where it meets the line y = x.',
  );
};

const lowerCircle = (): SlideArt => {
  // the same number of pixels for each unit on both axes, so the circle is round
  const ax = plane({ x: [-10.4, 10.4], y: [-5.74, 5.74] }, {});
  // drawn by angle, so each half reaches all the way to x = −5 and x = 5
  const half = (sign: 1 | -1) =>
    steps(0, 60).map((i) => {
      const a = (Math.PI * i) / 60;
      return `${i ? 'L' : 'M'} ${ax.X(5 * Math.cos(a)).toFixed(1)} ${ax.Y(sign * 5 * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
  return art(
    'A slope field for dy/dx equals minus x over y, with the lower half of a circle of radius 5 drawn solid through (3, negative 4) and the upper half dashed',
    cap('dy/dx = −x/y: the solution is one half of the circle') +
      ax.body +
      field(ax, (x, y) => (y === 0 ? NaN : -x / y), steps(-9, 9, 1.5), steps(-4.5, 4.5, 1.5), 15) +
      path(half(1), INK, 2, 'none', '5 5') +
      path(half(-1), AMB, 3.6) +
      circle(ax.X(-5), ax.Y(0), 4, VIO, '#fff') + circle(ax.X(5), ax.Y(0), 4, VIO, '#fff') +
      pill(ax.X(-5) - 20, ax.Y(0) - 13, '−5', VIO, 11) + pill(ax.X(5) + 18, ax.Y(0) - 13, '5', VIO, 11) +
      mark(ax, 3, -4, '(3, −4)', 42, 8),
    'The start is below the axis, so the solution is the lower half. The slope has no value at its ends.',
  );
};

const blowUp = (): SlideArt => {
  const ax = plane({ x: [-2.3, 2.3], y: [-1.3, 4.3] }, {});
  return art(
    'A slope field for dy/dx equals 2 x y squared, with a U-shaped solution through (0, 1) held between dashed vertical lines at x equals negative 1 and 1',
    cap('dy/dx = 2xy² and its solution through (0, 1)') +
      ax.body +
      field(ax, (x, y) => 2 * x * y * y, steps(-2, 2, 0.5), steps(-1, 4), 17) +
      line(ax.X(-1), ax.Y(-1.3), ax.X(-1), ax.Y(4.3), VIO, 2, '6 5') +
      line(ax.X(1), ax.Y(-1.3), ax.X(1), ax.Y(4.3), VIO, 2, '6 5') +
      ax.curve(on((x) => 1 / (1 - x * x), -0.99, 0.99), AMB, 3.4) +
      mark(ax, 0, 1, '(0, 1)', 0, 20) +
      pill(ax.X(-1) - 32, ax.Y(3.5), 'x = −1', VIO, 11) + pill(ax.X(1) + 28, ax.Y(3.5), 'x = 1', VIO, 11),
    'The curve climbs along both dashed lines and never crosses them.',
  );
};

const bacteria = (): SlideArt => {
  const ax = plane({ x: [0, 11], y: [0, 4000] }, { x: [2, 4, 6, 8, 10] }, { grid: true, xLabel: 't (hours)' });
  return art(
    'An exponential curve of cell counts rising from 200 at time 0 through 600 at 4 hours to about 3118 at 10 hours',
    cap('Cells in the culture') +
      ax.body +
      ax.curve((t) => 200 * Math.pow(3, t / 4), EMR, 3.2) +
      line(ax.X(10), ax.Y(0), ax.X(10), ax.Y(200 * 3 ** 2.5), AMB, 2, '5 4') +
      mark(ax, 0, 200, '200', 24, -14, SKY) +
      mark(ax, 4, 600, '600', 0, -20, SKY) +
      mark(ax, 10, 200 * 3 ** 2.5, 'about 3118', -56, -6, AMB),
    'Two known points fix y₀ and k. The curve then gives every other time.',
  );
};

const tripling = (): SlideArt => {
  const hs = [0, 4, 8, 12];
  const vs = hs.map((h) => 200 * 3 ** (h / 4));
  let b = cap('Every 4 hours the count is multiplied by 3');
  const base = 206, X = (i: number) => 62 + i * 92;
  b += line(24, base, 384, base, INK, 2);
  vs.forEach((v, i) => {
    const h = (v / 5400) * 138;
    b += rect(X(i) - 20, base - h, 40, h, SKY, `${SKY}44`, 2, 3);
    b += text(X(i), base - h - 8, String(v), { size: 12, fill: SKY });
    b += text(X(i), base + 18, `${hs[i]} h`, { size: 12 });
    if (i) b += pill(X(i) - 46, base + 34, '× 3', AMB, 12);
  });
  return art('Four bars for 0, 4, 8 and 12 hours with heights 200, 600, 1800 and 5400, each three times the one before', b, 'Ten hours is 2.5 tripling times, so the factor is 3 to the power 2.5.');
};

const coffee = (): SlideArt => {
  const ax = plane({ x: [0, 44], y: [0, 100] }, { x: [10, 20, 30, 40], y: [20, 60, 90] }, { grid: true, xLabel: 't (min)' });
  const T: Fn = (t) => 20 + 70 * (4 / 7) ** (t / 10);
  return art(
    'A cooling curve that starts at 90 degrees, passes 60 degrees at 10 minutes and about 42.9 degrees at 20 minutes, and levels off above a dashed line at 20 degrees',
    cap('Coffee cooling toward a 20° room') +
      ax.body +
      line(ax.X(0), ax.Y(20), ax.X(44), ax.Y(20), VIO, 2, '6 5') +
      ax.curve(T, AMB, 3.2) +
      mark(ax, 0, 90, '90°', 28, 0, ROSE) +
      mark(ax, 10, 60, '60°', 26, -8, ROSE) +
      mark(ax, 20, T(20), '42.9°', 30, -10, EMR) +
      at(ax, 34, 12, 'room: 20°', VIO),
    'The gap above 20° shrinks by the same factor, 4/7, every 10 minutes.',
  );
};

const lateC = (): SlideArt => {
  const ax = plane({ x: [-2.2, 1.4], y: [0, 10] }, { x: [-2, -1, 1] });
  return art(
    'A slope field for dy/dx equals y with two curves through (0, 5): 5 e to the x follows the segments, and e to the x plus 4 cuts across them',
    cap('dy/dx = y: which curve follows the field?') +
      ax.body +
      field(ax, (_x, y) => y, steps(-2, 1.2, 0.4), [1, 2.5, 4, 5.5, 7, 8.5], 16) +
      ax.curve((x) => 5 * Math.exp(x), EMR, 3.4) +
      ax.curve((x) => Math.exp(x) + 4, ROSE, 3, '7 5') +
      dot(ax.X(0), ax.Y(5), 5, AMB) +
      pill(ax.X(0.42) - 44, ax.Y(8.6), 'y = 5e^x', EMR, 11) +
      pill(ax.X(0.85), ax.Y(5.2), 'y = e^x + 4', ROSE, 11),
    'Both pass through (0, 5). Only one has slope 5 there, as the equation demands.',
  );
};

const tank = (): SlideArt => {
  const ax = plane({ x: [0, 46], y: [0, 10] }, { x: [10, 20, 30, 40], y: [4, 9] }, { grid: true, xLabel: 't (min)' });
  const h: Fn = (t) => (3 - 0.1 * t) ** 2;
  return art(
    'The depth of water falling from 9 feet to 4 feet at 10 minutes and reaching 0 at 30 minutes, then staying at 0, while the unused half of the parabola is dashed',
    cap('Depth of the water, in feet') +
      ax.body +
      ax.curve(on(h, 30, 46), INK, 2, '5 5') +
      ax.curve(on(h, 0, 30), SKY, 3.4) +
      line(ax.X(30), ax.Y(0), ax.X(46), ax.Y(0), SKY, 4) +
      mark(ax, 0, 9, '9 ft', 30, 0, ROSE) + mark(ax, 10, 4, '4 ft', 30, -8, ROSE) +
      mark(ax, 30, 0, 'empty', 0, -20, EMR) +
      at(ax, 38, 3.4, 'not valid', INK),
    'The formula is only valid until the tank is empty. After that the depth stays at 0.',
  );
};

// ── CALC-17: Differential equations ──────────────────────────────────────

const U17: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Equations that know the slope',
    body: 'Sometimes you do not know a function, but you do know how it changes. An equation with a derivative in it is called a differential equation. Today you will check solutions, draw them from their slopes, solve them by separating the variables, and write them from words.',
    art: openerFig(),
  },
  {
    kind: 'concept',
    head: 'The answer is a function',
    body: 'A solution of a differential equation is a function, not a number. To verify one, find its derivative and substitute both the function and the derivative into the equation. The two sides must agree for every x in an interval, not just at one x.',
    why: 'The equation makes a claim about the function at every point of an interval at once. Agreement at a single x could be luck, because two different functions can cross and even share a slope there. When the two sides simplify to the same expression, the claim holds at every x together.',
    art: flow([{ label: 'Start with the function you are given', color: SKY }, { label: 'Find its derivative', color: AMB }, { label: 'Substitute both into the equation', color: VIO }, { label: 'Left side = right side for every x?', color: EMR }], { title: 'How to verify a solution', caption: 'You never have to solve anything to check an answer.' }),
    formula: {
      tex: 'y = x^{2} + 2 \\;\\Longrightarrow\\; \\frac{dy}{dx} = 2x',
      note: 'So y = x² + 2 is a solution of the differential equation dy/dx = 2x, for every real x.',
      parts: [
        { sym: 'y', means: 'the unknown, which is a whole function', tone: 'accent' },
        { sym: '\\tfrac{dy}{dx}', means: 'the derivative of that function', tone: 'warn' },
        { sym: '2x', means: 'the slope that the equation asks for at x', tone: 'ok' },
      ],
    },
    alt: { title: 'Like checking a root', text: 'You check a root of an ordinary equation by putting the number back in. Here you put a function back in. The only new step is that you must find its derivative first, because the equation mentions the derivative too. If the two sides match for every x, the function passes.' },
  },
  {
    kind: 'concept',
    head: 'A family, then one curve',
    body: 'Solving dy/dx = 2x gives y = x² + C, one curve for each C. That is the general solution. An initial condition such as y(1) = 3 picks one curve from the family, called the particular solution.',
    why: 'The equation only fixes slopes, and sliding a graph of x² straight up or down does not change any slope. So the slopes alone cannot tell you the height. One known point supplies the missing height, and that is enough to find C.',
    art: familyFig(),
    compare: {
      cols: [
        { title: 'General solution', tex: 'y = x^{2} + C', lines: ['A whole family', 'C can be any number'], tone: 'accent' },
        { title: 'Particular solution', tex: 'y = x^{2} + 2', lines: ['One curve', 'Because 3 = 1 + C gives C = 2'], tone: 'ok' },
      ],
      note: 'Here C is added. In other equations C ends up somewhere else, such as multiplying an exponential.',
    },
    alt: { title: 'A map with no start', text: 'Think of directions such as walk north, then turn east. They describe the shape of a route but not where it is. Once someone tells you the starting corner, the route is fixed. The differential equation is the directions, and the initial condition is the starting corner.' },
  },
  {
    kind: 'concept',
    head: 'Slope fields: solutions you can see',
    body: 'Choose a point (x, y), put it into the equation, and draw a short segment with that slope. Do this at many points and you have a slope field. To sketch a solution, start at the given point and let the curve follow the segments both ways.',
    why: 'A curve that solves the equation must have exactly the slope the equation gives at each point it passes through. The segments are small pieces of tangent lines, and near a point a smooth curve looks like its tangent. So a curve that follows the segments everywhere is a solution.',
    art: twoFields(),
    table: {
      head: ['What you see', 'What it tells you'],
      rows: [
        ['Parallel segments down each column', 'The slope depends on x only'],
        ['Parallel segments along each row', 'The slope depends on y only'],
        ['A whole row of flat segments', 'That constant y is a solution'],
      ],
      note: 'To match a field to an equation, test where the slope is zero, then where it is positive.',
    },
    alt: { title: 'Leaves on a river', text: 'Picture arrows showing the current at many spots on a river. Drop a leaf in and it drifts along the arrows. Drop it somewhere else and it takes a different path. A slope field is the map of the current, and each solution curve is the path of one leaf.' },
  },
  {
    kind: 'concept',
    head: 'Separate the variables',
    body: 'An equation is separable if the right side is a function of x times a function of y. Where h(y) is not zero, move every y to the dy side and every x to the dx side. Then integrate both sides, add one + C, and use the initial condition.',
    why: 'Moving dy and dx looks like a trick, but it is the chain rule in reverse. Dividing by h(y) gives (1/h(y))·dy/dx = g(x). Integrate both sides with respect to x, and substitution turns the left integral into one in y alone. The two constants combine into one C.',
    art: flow([{ label: 'Separate: y with dy, x with dx', color: SKY }, { label: 'Integrate both sides, + C once', color: AMB }, { label: 'Use the initial condition to find C', color: VIO }, { label: 'Solve for y and state the domain', color: EMR }], { title: 'Four moves, in this order', caption: 'On the AP exam an answer that never separates the variables usually earns no credit.' }),
    formula: {
      tex: '\\frac{dy}{dx} = g(x)\\,h(y) \\;\\Longrightarrow\\; \\int \\frac{1}{h(y)}\\,dy = \\int g(x)\\,dx',
      note: 'This needs h(y) ≠ 0, because you cannot divide by zero.',
      parts: [
        { sym: 'g(x)', means: 'the factor with only x in it', tone: 'accent' },
        { sym: 'h(y)', means: 'the factor with only y in it, which you divide by', tone: 'warn' },
        { sym: '+\\,C', means: 'one constant, added at the moment you integrate', tone: 'ok' },
      ],
    },
    alt: { title: 'Sorting into two piles', text: 'Think of sorting laundry before you wash it. Anything with a y goes in one pile with dy, and anything with an x goes in the other pile with dx. You may only move things by multiplying or dividing. An equation like dy/dx = x + y is not separable, because a sum cannot be split into two factors that way.' },
  },
  {
    kind: 'concept',
    head: 'Lost solutions, and where one is valid',
    body: 'Before you divide by h(y), ask where it is zero. If h(c) = 0, then the constant y = c is a solution that dividing throws away. After you solve, state the domain: one unbroken interval that contains the starting x.',
    why: 'If y stays at c, then dy/dx is 0 and the right side g(x)·h(c) is also 0, so the constant really works. Dividing by h(y) assumed that never happens. As for the domain, a solution must be differentiable all the way along, so it cannot jump across an asymptote to another piece.',
    art: lostFig(),
    compare: {
      cols: [
        { title: 'Lost by dividing', tex: '\\frac{dy}{dx} = y^{2},\\quad y = 0', lines: ['y² is zero when y is zero', 'No value of C in −1/(x + C) gives it'], tone: 'warn' },
        { title: 'Through (0, 1)', tex: 'y = \\frac{1}{1 - x},\\quad x < 1', lines: ['The formula also works for x > 1', 'That piece never meets the start'], tone: 'ok' },
      ],
      note: 'Use the constant solution only if the initial condition sits on it.',
    },
    alt: { title: 'Canceling in algebra', text: 'You have seen this before. If you solve x squared = 5x by dividing both sides by x, you get x = 5 and lose x = 0. Dividing by an expression in y does the same thing to a differential equation. Set that expression equal to zero first, write down what you find, then divide.' },
  },
  {
    kind: 'concept',
    head: 'Growth and decay: dy/dt = ky',
    body: 'If a quantity changes at a rate proportional to its own size, then dy/dt = ky. Every solution is an exponential, y = y₀e^(kt). When k is positive it grows, and when k is negative it decays.',
    why: 'Separate to get (1/y) dy = k dt, so ln|y| = kt + C. Raising e to both sides gives |y| = e^C·e^(kt), and the constant now multiplies. At t = 0 the exponential is 1, so that multiplier is the starting amount. The lost solution y = 0 comes back when y₀ is 0.',
    art: expFig(),
    formula: {
      tex: '\\frac{dy}{dt} = ky \\;\\Longrightarrow\\; y = y_{0}\\,e^{kt}',
      note: 'On the AP exam you may go straight from the equation to this answer if it is exactly dy/dt = ky.',
      parts: [
        { sym: 'y_{0}', means: 'the amount at time t = 0', tone: 'accent' },
        { sym: 'k', means: 'the constant of proportionality, per unit of time', tone: 'warn' },
        { sym: 't', means: 'time, measured from the starting moment', tone: 'plain' },
      ],
    },
    alt: { title: 'The function that is its own rate', text: 'Ask which functions have a derivative that is a copy of themselves. The function e to the x does exactly that. Put k in the exponent and the chain rule brings down a factor of k, so the derivative is k times the function. That is the whole equation, answered by recognizing it.' },
  },
  {
    kind: 'concept',
    head: 'From words to an equation',
    body: 'Translate one phrase at a time. "The rate of change of T" is dT/dt. "Is proportional to" means equals a constant k times. Whatever comes next goes in parentheses after k.',
    why: 'Two quantities are proportional when their ratio is constant, so one is always k times the other. The phrase "rate of change" with no other variable named means with respect to time. So a sentence about how fast something changes is already a differential equation, written in English.',
    art: wordsFig(),
    table: {
      head: ['Words', 'Equation'],
      rows: [
        ['P grows at a rate proportional to P', 'dP/dt = kP'],
        ['h falls at a rate proportional to √h', 'dh/dt = −k√h, k > 0'],
        ['Water enters at 5 and leaves at 0.1V', 'dV/dt = 5 − 0.1V'],
      ],
      note: 'In a flow problem, the rate of change is the rate in minus the rate out.',
    },
    alt: { title: 'Check the units and sign', text: 'Test your equation instead of rereading the sentence. The left side is an amount per unit of time, so the right side must be too. Then try a value. Coffee hotter than the room must cool, so its rate must be negative. That tells you k is negative in k times the quantity T minus 20.' },
  },
  {
    kind: 'example',
    head: 'Verify a solution',
    body: 'Is y = e^(−2x) + 3 a solution of dy/dx + 2y = 6? You do not have to solve anything. Differentiate, substitute, and see what is left.',
    art: verifyFig(),
    steps: {
      steps: [
        { tex: '\\frac{dy}{dx} = -2e^{-2x}', text: 'Differentiate the given function. The chain rule brings down −2, and the constant 3 disappears.' },
        { tex: '-2e^{-2x} + 2\\left(e^{-2x} + 3\\right)', text: 'Substitute the derivative and the function into the left side, dy/dx + 2y. Keep y in parentheses so the 2 reaches both terms.' },
        { tex: '-2e^{-2x} + 2e^{-2x} + 6 = 6', text: 'Expand and simplify. The exponential terms cancel for every x, so what remains is the constant on the right side.' },
      ],
      answer: '\\text{Yes: the left side is } 6 \\text{ for every real } x',
    },
    alt: { title: 'Solve it and compare', text: 'Rewrite the equation as dy/dx = 6 − 2y, which is separable. Where y is not 3, dividing and integrating gives y = 3 + A times e to the −2x, with A any nonzero number, and the lost constant y = 3 allows A = 0 too. The given function is the member of that family with A = 1.' },
  },
  {
    kind: 'example',
    head: 'Read a slope field',
    body: 'The field for dy/dx = x − y has a segment at every grid point. Find the slope at (0, 1), at (1, 1) and at (2, 0). Then say how the solution through (0, 1) begins.',
    art: readField(),
    steps: {
      steps: [
        { tex: '(0, 1):\\; 0 - 1 = -1', text: 'Put x = 0 and y = 1 into x − y, because the right side is the slope. This segment falls, one down for one across.' },
        { tex: '(1, 1):\\; 1 - 1 = 0', text: 'Do the same at the next point. The slope is zero, as it is wherever x and y are equal, so this segment is flat.' },
        { tex: '(2, 0):\\; 2 - 0 = 2', text: 'Below the line where y equals x, the value x − y is positive. This segment rises steeply, two up for one across.' },
        { text: 'Start at (0, 1) and follow the segments. The curve falls at first, flattens where it meets the line y = x, and then rises.' },
      ],
      answer: '-1,\\; 0,\\; 2',
    },
    alt: { title: 'Sort the plane by sign', text: 'Start with where the slope is zero. That happens when x equals y, so draw that line. Above it y is bigger, so every slope is negative. Below it x is bigger, so every slope is positive. Now you know the sign of every segment before computing a single one, which is the fastest way to match a field to its equation.' },
  },
  {
    kind: 'example',
    head: 'Solve one, and choose the branch',
    body: 'Solve dy/dx = −x/y with y(3) = −4. Separate, integrate, and use the point to find C. The square root at the end has two signs, and the starting point tells you which one is yours.',
    art: lowerCircle(),
    steps: {
      steps: [
        { tex: 'y\\,dy = -x\\,dx', text: 'Multiply both sides by y and by dx, so y sits with dy and x sits with dx. The equation needs y ≠ 0.' },
        { tex: '\\frac{y^{2}}{2} = -\\frac{x^{2}}{2} + C', text: 'Integrate both sides with the reverse power rule, and add one constant right away on the x side.' },
        { tex: '8 = -\\frac{9}{2} + C \\;\\Longrightarrow\\; C = \\frac{25}{2}', text: 'Substitute x = 3 and y = −4 now, while the equation is still simple. This gives x² + y² = 25.' },
        { tex: 'y = -\\sqrt{25 - x^{2}}', text: 'Solve for y and take the negative root, because y(3) = −4 is below the axis. The positive root misses the point.' },
        { tex: '-5 < x < 5', text: 'State the domain. At x = ±5 the value of y is 0 and the slope −x/y has no meaning, so the ends are left out.' },
      ],
      answer: 'y = -\\sqrt{25 - x^{2}},\\quad -5 < x < 5',
    },
    alt: { title: 'See the circle first', text: 'The slope from the origin to a point is y over x. The equation says the solution has slope minus x over y, which is perpendicular to that. A curve that is always perpendicular to its radius is a circle about the origin. The point (3, −4) is 5 away, so the solution is the lower half of the circle of radius 5.' },
  },
  {
    kind: 'example',
    head: 'A lost solution and a short domain',
    body: 'Solve dy/dx = 2xy² with y(0) = 1, and state where the solution is valid. Here you must divide by y², so look at y = 0 before you start.',
    art: blowUp(),
    steps: {
      steps: [
        { tex: 'y = 0 \\text{ makes both sides } 0', text: 'Check the constant first. It is a solution of the equation, but it does not pass through (0, 1), so it is not the one we want.' },
        { tex: 'y^{-2}\\,dy = 2x\\,dx', text: 'Now divide by y², which is allowed because our curve starts at 1 and never reaches 0. Each side has one variable.' },
        { tex: '-\\frac{1}{y} = x^{2} + C', text: 'Integrate both sides. The reverse power rule turns y⁻² into −y⁻¹, and the constant goes in immediately.' },
        { tex: '-1 = 0 + C \\;\\Longrightarrow\\; C = -1', text: 'Use the starting point x = 0, y = 1 to find the constant before doing any more algebra.' },
        { tex: 'y = \\frac{1}{1 - x^{2}}', text: 'Multiply by −1 to get 1/y = 1 − x², then take the reciprocal of both sides to solve for y.' },
        { tex: '-1 < x < 1', text: 'The formula fails at x = ±1. Keep only the unbroken interval that contains the starting value x = 0.' },
      ],
      answer: 'y = \\frac{1}{1 - x^{2}},\\quad -1 < x < 1',
    },
    alt: { title: 'Substitute it back', text: 'Check by differentiating. Write y as (1 − x squared) to the power −1. The chain rule gives 2x times (1 − x squared) to the power −2, which is 2x times y squared. That matches the equation. At x = 0 the function equals 1, so the starting point fits too.' },
  },
  {
    kind: 'example',
    head: 'Growth from two readings',
    body: 'A culture grows at a rate proportional to its size. It has 200 cells at t = 0 and 600 cells at t = 4 hours. How many cells are there at t = 10 hours?',
    art: bacteria(),
    steps: {
      steps: [
        { tex: '\\frac{dy}{dt} = ky \\;\\Longrightarrow\\; y = 200e^{kt}', text: 'The rate is proportional to the size, so the model is exponential, and the starting amount 200 goes in front.' },
        { tex: '600 = 200e^{4k} \\;\\Longrightarrow\\; k = \\frac{\\ln 3}{4}', text: 'Use the second reading to find k. Divide by 200, then take the natural log of both sides.' },
        { tex: 'y(10) = 200e^{10(\\ln 3)/4} = 200 \\cdot 3^{2.5}', text: 'Put t = 10 into the model with the exact k. Rounding k early would spoil the last digits.' },
        { tex: '200 \\cdot 3^{2.5} \\approx 3118', text: 'Evaluate at the end and round to a whole cell. It lies between 1800 at 8 hours and 5400 at 12 hours.' },
      ],
      answer: 'y(10) = 200 \\cdot 3^{2.5} \\approx 3118 \\text{ cells}',
    },
    alt: { title: 'Use the decimal value of k', text: 'With a calculator, k is ln 3 divided by 4, about 0.27465 per hour. At 10 hours the exponent is about 2.7465, and e to that power is about 15.588. Multiply by 200 to get about 3118 cells. Keep at least five decimals in k, because the exponent multiplies any rounding error by 10.' },
  },
  {
    kind: 'example',
    head: 'Another way: count the tripling times',
    body: 'Look at the same culture without finding k. It went from 200 to 600 in 4 hours, so it triples every 4 hours. Ask how many tripling times fit into 10 hours.',
    art: tripling(),
    steps: {
      steps: [
        { tex: '\\frac{600}{200} = 3', text: 'Divide the two readings to get the growth factor. An exponential has the same factor over every 4 hour stretch.' },
        { tex: '\\frac{10}{4} = 2.5', text: 'Divide the time you want by the tripling time. Ten hours holds two and a half tripling times.' },
        { tex: '200 \\cdot 3^{2.5} \\approx 3118', text: 'Multiply by 3 once for each tripling time, which is a power of 3. The half step means a factor of √3.' },
      ],
      answer: 'y(10) = 200 \\cdot 3^{2.5} \\approx 3118 \\text{ cells}',
    },
    alt: { title: 'Step, then half step', text: 'Go to 8 hours by tripling twice: 200, then 600, then 1800. Two more hours is half of a tripling time. Doing that half step twice must multiply by 3, so once multiplies by the square root of 3, about 1.732. Then 1800 times 1.732 is about 3118 cells.' },
  },
  {
    kind: 'example',
    head: 'Coffee in a cool room',
    body: 'Coffee at 90°C sits in a 20°C room. It cools at a rate proportional to the difference between its temperature and the room. After 10 minutes it is 60°C. Picture the gap above 20° shrinking, then find the temperature at 20 minutes.',
    art: coffee(),
    steps: {
      steps: [
        { tex: '\\frac{dT}{dt} = k(T - 20),\\quad T(0) = 90', text: 'Translate the sentence. The constant T = 20 is a solution too, but this coffee starts at 90, so T − 20 is never zero.' },
        { tex: '\\ln|T - 20| = kt + C', text: 'Separate as dT/(T − 20) = k dt and integrate both sides. The logarithm needs its absolute value bars.' },
        { tex: 'T = 20 + 70e^{kt}', text: 'At t = 0 the gap is 90 − 20 = 70. The gap is positive, so drop the bars and raise e to both sides.' },
        { tex: '60 = 20 + 70e^{10k} \\;\\Longrightarrow\\; e^{10k} = \\frac{4}{7}', text: 'Use the reading at 10 minutes. You can stop at this factor, because the next step needs its square and not k itself.' },
        { tex: 'T(20) = 20 + 70\\left(\\frac{4}{7}\\right)^{2} = 20 + \\frac{160}{7}', text: 'Twenty minutes is two stretches of 10, so the gap is multiplied by 4/7 twice. Then add the room temperature back.' },
      ],
      answer: 'T(20) = 20 + \\frac{160}{7} \\approx 42.9^{\\circ}\\text{C}',
    },
    alt: { title: 'Track the gap, not the temperature', text: 'Let D be the difference between the coffee and the room. The room does not change, so D changes at the same rate as T, and D obeys simple decay. D starts at 70 and is 40 after 10 minutes. After another 10 minutes it is 40 times 4/7, about 22.9. Add 20 to get about 42.9 degrees.' },
  },
  {
    kind: 'protip',
    head: 'Find C early, then check twice',
    body: 'Use the initial condition right after you integrate, before you solve for y. The numbers are simpler there. When you finish, make two quick checks: the starting point fits, and the derivative of your answer matches the equation.',
    table: {
      head: ['Check', 'For y = 1/(1 − x²)', 'Result'],
      rows: [
        ['Starting point', 'x = 0 gives y = 1', 'fits y(0) = 1'],
        ['Slope', 'dy/dx = 2x/(1 − x²)²', 'equals 2xy²'],
        ['Domain', 'breaks at x = ±1', 'keep −1 < x < 1'],
      ],
      note: 'The slope check catches a wrong sign. The starting point check catches a wrong C.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: adding C at the end',
    body: 'Solve dy/dx = y with y(0) = 5. If you integrate without C and stick one on at the end, you get y = e^x + 4. It passes through (0, 5), but it is not a solution. The constant belongs inside the logarithm, and it comes out as a multiplier.',
    art: lateC(),
    compare: {
      cols: [
        { title: 'C added late', tex: 'y = e^{x} + 4', lines: ['Slope is e^x', 'The equation wants e^x + 4'], tone: 'bad' },
        { title: 'C added on time', tex: '\\ln|y| = x + C \\;\\Rightarrow\\; y = 5e^{x}', lines: ['Slope is 5e^x', 'The same as y, as required'], tone: 'ok' },
      ],
      note: 'e^(x + C) = e^C · e^x. A constant added in the exponent multiplies outside it.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: when is the tank empty?',
    body: 'Water drains so that its depth h falls at a rate proportional to the square root of h. The depth is 9 ft at the start and 4 ft after 10 minutes. When is the tank empty, and what happens after that?',
    art: tank(),
    steps: {
      steps: [
        { tex: '\\frac{dh}{dt} = -k\\sqrt{h},\\quad k > 0', text: 'Translate the words, with a minus sign because the depth falls. Notice that the constant h = 0 solves this equation too.' },
        { tex: 'h^{-1/2}\\,dh = -k\\,dt \\;\\Longrightarrow\\; 2\\sqrt{h} = -kt + C', text: 'While h > 0, divide by √h and integrate. The reverse power rule gives 2 times the square root.' },
        { tex: '2\\sqrt{9} = C \\;\\Longrightarrow\\; C = 6', text: 'Use the depth of 9 at time 0 to find the constant, before you solve for h.' },
        { tex: '2\\sqrt{4} = -10k + 6 \\;\\Longrightarrow\\; k = 0.2', text: 'Use the second reading, 4 ft at 10 minutes, to find k. The left side is 4, so 10k is 2.' },
        { tex: '\\sqrt{h} = 3 - 0.1t \\;\\Longrightarrow\\; t = 30', text: 'Divide by 2, then set the depth to 0. The right side is 0 at 30 minutes, so that is when the tank is empty.' },
        { tex: 'h = (3 - 0.1t)^{2},\\quad 0 \\le t \\le 30', text: 'State the domain. A square root is never negative, so the formula stops at 30. After that the lost solution h = 0 takes over.' },
      ],
      answer: '\\text{Empty at } t = 30 \\text{ minutes, and } h = 0 \\text{ from then on}',
    },
  },
  {
    kind: 'summary',
    head: 'Differential equations, wrapped up',
    body: 'A solution is a function, and you verify it by substituting. A slope field shows every solution at once. To solve a separable equation, note the constant solutions, separate, integrate with + C, use the initial condition, solve for y, and state one interval as the domain. A rate proportional to the amount gives an exponential.',
    formula: {
      tex: '\\frac{dy}{dt} = ky \\;\\Rightarrow\\; y = y_{0}e^{kt}, \\qquad \\frac{dT}{dt} = k(T - M) \\;\\Rightarrow\\; T = M + (T_{0} - M)e^{kt}',
      note: 'Simple growth or decay, and the same idea measured from a fixed level M.',
      parts: [
        { sym: 'y_{0},\\, T_{0}', means: 'the values at time zero', tone: 'accent' },
        { sym: 'k', means: 'positive for growth, negative for decay', tone: 'warn' },
        { sym: 'M', means: 'the level the gap is measured from, such as room temperature', tone: 'ok' },
      ],
    },
  },
];

export const CALC_SLIDES_U17: SlideBank = {
  'CALC-17': U17,
};
