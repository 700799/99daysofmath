import type { LessonSlide, SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, arrow, art, axes, brace, circle, dot, line, path, polygon, rect, text } from '../slideArt';

// Sports Odds slide decks, units 5 and 6: expected value and the long run,
// then independent results, streaks and series. Every figure is built from the
// shared primitives, and every number drawn is the one the slide works with.

const R = String.raw;
const f = (n: number) => (Math.round(n * 10) / 10).toString();

// ── local figure helpers ───────────────────────────────────────────────────

/** A two-step tree: root, two first-step nodes, four leaves. */
function tree(o: {
  title: string;
  first: [string, string];
  p1: [string, string];
  p2: [string, string, string, string];
  leaves: [string, string, string, string];
  leafColors?: string[];
  foot?: string;
  alt: string;
  caption?: string;
}): SlideArt {
  const root: [number, number] = [30, 135];
  const mid: [number, number][] = [[140, 80], [140, 190]];
  const ends: [number, number][] = [[250, 50], [250, 110], [250, 160], [250, 220]];
  const cols = o.leafColors ?? [INK, INK, INK, INK];
  let b = text(200, 22, o.title, { size: 13, fill: VIO });
  b += line(root[0], root[1], mid[0][0], mid[0][1], SKY, 2.2) + line(root[0], root[1], mid[1][0], mid[1][1], SKY, 2.2);
  ends.forEach((e, i) => {
    const m = mid[i < 2 ? 0 : 1];
    b += line(m[0], m[1], e[0], e[1], AMB, 2.2);
    b += dot(e[0], e[1], 4, cols[i]);
    b += text(e[0] + 10, e[1] + 4, o.leaves[i], { size: 11, fill: cols[i], anchor: 'start' });
  });
  b += dot(root[0], root[1], 5) + dot(mid[0][0], mid[0][1], 5, SKY) + dot(mid[1][0], mid[1][1], 5, SKY);
  b += text(140, 68, o.first[0], { size: 12, fill: SKY }) + text(140, 210, o.first[1], { size: 12, fill: SKY });
  if (o.p1[0]) b += text(68, 98, o.p1[0], { size: 11 });
  if (o.p1[1]) b += text(68, 178, o.p1[1], { size: 11 });
  const spots: [number, number][] = [[195, 54], [195, 111], [195, 164], [195, 221]];
  o.p2.forEach((s, i) => { if (s) b += text(spots[i][0], spots[i][1], s, { size: 11 }); });
  if (o.foot) b += text(200, 252, o.foot, { size: 12, fill: EMR });
  return art(o.alt, b, o.caption);
}

/** Upright bars with a value over each and a name under each. */
function barsFig(o: {
  title: string;
  items: { name: string; value: number; label: string; color?: string; inside?: boolean }[];
  max: number;
  x0?: number;
  gap?: number;
  w?: number;
  refLine?: { at: number; label: string };
  foot?: string;
  labelSize?: number;
  alt: string;
  caption?: string;
}): SlideArt {
  const base = 210, top = 62;
  const x0 = o.x0 ?? 70, gap = o.gap ?? 100, w = o.w ?? 60;
  let b = text(200, 22, o.title, { size: 13, fill: VIO });
  b += line(30, base, 380, base, INK, 1.8, undefined, 0.6);
  o.items.forEach((it, i) => {
    const h = ((base - top) * it.value) / o.max;
    const col = it.color ?? SKY;
    const x = x0 + i * gap;
    b += rect(x, base - h, w, h, col, `${col}44`, 2, 3);
    b += text(x + w / 2, it.inside ? base - h + 15 : base - h - 6, it.label, { size: o.labelSize ?? 12, fill: col });
    b += text(x + w / 2, base + 17, it.name, { size: 11, op: 0.75 });
  });
  if (o.refLine) {
    const y = base - ((base - top) * o.refLine.at) / o.max;
    b += line(30, y, 380, y, AMB, 2, '6 5');
    b += text(392, y - 8, o.refLine.label, { size: 11, fill: AMB, anchor: 'end' });
  }
  if (o.foot) b += text(200, 250, o.foot, { size: 12, fill: EMR });
  return art(o.alt, b, o.caption);
}

/** A 10 by 10 grid of small squares, the first `n` in one colour. */
function grid100(n: number, colA: string, colB: string): string {
  let b = '';
  for (let i = 0; i < 100; i++) {
    const col = i < n ? colA : colB;
    b += rect(30 + (i % 10) * 15, 52 + Math.floor(i / 10) * 15, 12, 12, col, `${col}66`, 1.5, 2);
  }
  return b;
}

/** A plain plot frame with the x-axis along the bottom. */
function frame(xr: [number, number], yr: [number, number], xt: number[], yt: number[], yText = (v: number) => f(v).replace('-', '−')) {
  const L = 48, Rt = 384, T = 40, B = 212;
  const X = (v: number) => L + ((v - xr[0]) / (xr[1] - xr[0])) * (Rt - L);
  const Y = (v: number) => B - ((v - yr[0]) / (yr[1] - yr[0])) * (B - T);
  let b = line(L, T, L, B, INK, 1.8) + line(L, B, Rt, B, INK, 1.8);
  for (const v of xt) b += line(X(v), B, X(v), B + 4, INK, 1.5) + text(X(v), B + 18, f(v), { size: 11, op: 0.7 });
  for (const v of yt) b += line(L - 4, Y(v), L, Y(v), INK, 1.5) + text(L - 8, Y(v) + 4, yText(v), { size: 11, op: 0.7, anchor: 'end' });
  return { X, Y, body: b };
}

// ── Unit 5 figures ─────────────────────────────────────────────────────────

const U5_WEIGH = art(
  'Two result cards, a win of 1.5 points with chance 0.4 and a loss of 1 point with chance 0.6, feeding one box that shows their weighted average is 0',
  rect(30, 44, 150, 70, EMR, `${EMR}22`) + text(105, 74, 'WIN: +1.5 points', { size: 13, fill: EMR }) + text(105, 98, 'chance 0.4', { size: 12 }) +
    rect(220, 44, 150, 70, ROSE, `${ROSE}22`) + text(295, 74, 'LOSE: −1 point', { size: 13, fill: ROSE }) + text(295, 98, 'chance 0.6', { size: 12 }) +
    arrow(105, 118, 170, 168, EMR) + arrow(295, 118, 230, 168, ROSE) +
    rect(90, 172, 220, 60, AMB, `${AMB}22`) + text(200, 196, 'average per game', { size: 13, fill: AMB }) + text(200, 218, '0.4 × 1.5 − 0.6 × 1 = 0', { size: 12 }),
  'Each result is weighed by its chance. Here the two sides cancel.',
);

const U5_SHOT = art(
  'A bar split into 35 percent for a made three-point shot worth 3 points and 65 percent for a miss worth 0, giving an expected value of 1.05 points',
  text(200, 24, "Maya's three-point shot", { size: 13, fill: VIO }) +
    rect(40, 78, 112, 50, EMR, `${EMR}55`, 2, 4) + rect(152, 78, 208, 50, INK, 'none', 2, 4) +
    text(96, 108, '35%', { size: 14, fill: EMR }) + text(256, 108, '65%', { size: 14 }) +
    text(96, 66, 'makes: 3', { size: 12, fill: EMR }) + text(256, 66, 'misses: 0', { size: 12 }) +
    brace(40, 360, 146, 'all of her attempts', INK, 11) +
    text(200, 204, '0.35 × 3 + 0.65 × 0 = 1.05', { size: 16, fill: AMB }),
  'Result times chance, added up: 1.05 points per attempt.',
);

const U5_TWO_SHOTS = barsFig({
  title: 'expected points per shot',
  items: [
    { name: 'three: makes 35%', value: 1.05, label: '1.05', color: EMR },
    { name: 'two: makes 45%', value: 0.9, label: '0.90', color: SKY },
  ],
  max: 1.2, x0: 90, gap: 150, w: 70,
  alt: 'Two bars: the three-point shot is worth 1.05 expected points and the two-point shot 0.90',
  caption: 'The shot that goes in less often is still worth more on average.',
});

const U5_FREE_THROWS = (() => {
  const fig = barsFig({
    title: 'points from two free throws',
    items: [
      { name: '0 points', value: 0.0625, label: '0.0625', color: ROSE },
      { name: '1 point', value: 0.375, label: '0.375', color: SKY },
      { name: '2 points', value: 0.5625, label: '0.5625', color: EMR },
    ],
    max: 0.75,
    alt: 'Bars for the chance of scoring 0, 1 or 2 points from two free throws: 0.0625, 0.375 and 0.5625, with the average of 1.5 points marked',
    caption: 'The average, 1.5, sits between the two tallest bars.',
  });
  const extra = line(250, 60, 250, 210, AMB, 2, '6 5') + text(250, 52, 'average 1.5', { size: 12, fill: AMB });
  return { ...fig, svg: fig.svg.replace('</svg>', `${extra}</svg>`) };
})();

const U5_STAKE = art(
  'A bar split into a win part with chance p and profit d minus 1, and a lose part with chance 1 minus p and loss 1',
  text(200, 24, 'a 1-point stake at decimal odds d', { size: 13, fill: VIO }) +
    rect(40, 84, 140, 50, EMR, `${EMR}55`, 2, 4) + rect(180, 84, 180, 50, ROSE, `${ROSE}44`, 2, 4) +
    text(110, 114, 'chance p', { size: 13, fill: EMR }) + text(270, 114, 'chance 1 − p', { size: 13, fill: ROSE }) +
    text(110, 72, 'win: + (d − 1)', { size: 12, fill: EMR }) + text(270, 72, 'lose: − 1', { size: 12, fill: ROSE }) +
    text(200, 190, 'EV = p(d − 1) − (1 − p)', { size: 16, fill: AMB }),
  'Two results, each weighed by its chance.',
);

const U5_BALANCE = art(
  'A level balance beam with 0.4 times 1.5 on the win side and 0.6 times 1 on the lose side, both equal to 0.6',
  text(200, 24, 'true chance 0.40 at odds 2.50', { size: 13, fill: VIO }) +
    line(60, 130, 340, 130, INK, 3) + polygon([[200, 130], [180, 170], [220, 170]], INK, `${AMB}44`) +
    rect(50, 62, 130, 62, EMR, `${EMR}22`) + text(115, 86, 'win side', { size: 12, fill: EMR }) + text(115, 108, '0.4 × 1.5 = 0.6', { size: 12 }) +
    rect(220, 62, 130, 62, ROSE, `${ROSE}22`) + text(285, 86, 'lose side', { size: 12, fill: ROSE }) + text(285, 108, '0.6 × 1 = 0.6', { size: 12 }) +
    text(200, 214, 'level beam: EV = 0', { size: 16, fill: AMB }),
  'When the two sides weigh the same, the price is fair.',
);

const U5_HUNDRED = art(
  'A grid of 100 games: 50 wins that each gain 0.8 points and 50 losses that each cost 1 point, for a net of minus 10 points',
  text(200, 24, '100 games at odds 1.80, chance 0.5', { size: 13, fill: VIO }) +
    grid100(50, EMR, ROSE) +
    text(200, 84, '50 wins × 0.8 = +40', { size: 12, fill: EMR, anchor: 'start' }) +
    text(200, 114, '50 losses × 1 = −50', { size: 12, fill: ROSE, anchor: 'start' }) +
    line(200, 128, 340, 128, INK, 1.6) +
    text(200, 152, 'net: −10 points', { size: 13, anchor: 'start' }) +
    text(200, 182, 'per game: −0.10', { size: 13, fill: AMB, anchor: 'start' }) +
    text(105, 228, 'green = win, red = loss', { size: 11, op: 0.7 }),
  'Half the games gain 0.8. Half lose 1. The losses are bigger.',
);

const U5_RETURN = art(
  'Two horizontal bars: 1 point staked, and 0.90 points coming back on average, leaving a gap of 0.10',
  text(200, 24, 'what goes out and what comes back', { size: 13, fill: VIO }) +
    text(100, 88, 'staked', { size: 12, anchor: 'end' }) + rect(110, 66, 240, 36, INK, 'none', 2, 4) + text(230, 89, '1.00', { size: 13 }) +
    text(100, 148, 'comes back', { size: 12, fill: SKY, anchor: 'end' }) + rect(110, 126, 216, 36, SKY, `${SKY}44`, 2, 4) + text(218, 149, '0.5 × 1.80 = 0.90', { size: 13, fill: SKY }) +
    line(326, 110, 326, 178, ROSE, 1.6, '4 4') + line(350, 110, 350, 178, ROSE, 1.6, '4 4') +
    text(338, 198, 'short by 0.10', { size: 12, fill: ROSE }) +
    text(200, 236, 'EV = 0.90 − 1 = −0.10', { size: 13, fill: AMB }),
  'On average, less comes back than went out.',
);

const U5_BREAKEVEN = (() => {
  const X = (v: number) => 40 + v * 320;
  const y = 140;
  let b = text(200, 26, 'odds 1.80: break-even = 1 ÷ 1.80', { size: 13, fill: VIO });
  b += line(X(0), y, X(0.556), y, ROSE, 6) + line(X(0.556), y, X(1), y, EMR, 6);
  for (const v of [0, 0.25, 0.5, 0.75, 1]) b += line(X(v), y - 8, X(v), y + 8, INK, 1.6) + text(X(v), y + 24, v.toString(), { size: 11, op: 0.7 });
  b += line(X(0.556), y - 44, X(0.556), y + 10, AMB, 2.4) + text(X(0.556), y - 52, 'break-even 0.556', { size: 12, fill: AMB });
  b += text(110, y - 16, 'EV below 0', { size: 12, fill: ROSE }) + text(304, y - 16, 'EV above 0', { size: 12, fill: EMR });
  b += dot(X(0.5), y, 6, VIO) + arrow(X(0.5), y + 62, X(0.5), y + 34, VIO) + text(X(0.5), y + 80, 'true chance 0.50', { size: 12, fill: VIO });
  return art('A probability line from 0 to 1 with the break-even point 0.556 for odds 1.80 marked, and a true chance of 0.50 sitting to its left where the expected value is below 0', b, 'The true chance sits left of the break-even point, so the expected value is negative.');
})();

const U5_EV_LINE = (() => {
  const ax = axes({ x: [0, 0.5], y: [-1, 1] }, { ticks: { x: [0.5], y: [-1, 1] }, xLabel: 'p', yLabel: 'EV', pad: 30 });
  let b = text(230, 14, 'EV = 4p − 1 at odds 4.00', { size: 12, fill: VIO }) + ax.body;
  b += ax.curve((p) => 4 * p - 1, AMB, 2.8);
  b += dot(ax.X(0.25), ax.Y(0), 6, VIO) + text(ax.X(0.25) - 10, ax.Y(0) - 12, 'p = 0.25, EV = 0', { size: 11, fill: VIO, anchor: 'end' });
  b += dot(ax.X(0.2), ax.Y(-0.2), 6, ROSE) + text(ax.X(0.2) + 12, ax.Y(-0.2) + 18, 'p = 0.20, EV = −0.20', { size: 11, fill: ROSE, anchor: 'start' });
  return art('A straight line showing the expected value at odds 4.00 rising with the true chance p, crossing zero at p equals 0.25, with the point p equals 0.20 below zero', b, 'The line crosses zero at the break-even probability.');
})();

const U5_LONG_RUN = (() => {
  const fr = frame([0, 200], [-1, 0.8], [50, 100, 150, 200], [-1, -0.5, 0, 0.5]);
  let s = 41 * 7919, tot = 0;
  let d = '';
  for (let i = 1; i <= 200; i++) {
    s = (s * 48271) % 2147483647;
    tot += s / 2147483647 < 0.5 ? 0.8 : -1;
    d += `${i === 1 ? 'M' : 'L'} ${f(fr.X(i))} ${f(fr.Y(tot / i))} `;
  }
  let b = text(200, 22, 'average result after each game', { size: 13, fill: VIO }) + fr.body;
  b += line(fr.X(0), fr.Y(0), fr.X(200), fr.Y(0), INK, 1, undefined, 0.25);
  b += line(fr.X(0), fr.Y(-0.1), fr.X(200), fr.Y(-0.1), AMB, 2, '6 5');
  b += path(d.trim(), SKY, 2.2);
  b += text(380, fr.Y(0.4), 'expected value −0.10', { size: 12, fill: AMB, anchor: 'end' });
  b += text(216, 250, 'games played', { size: 11, op: 0.7 });
  return art('A running average over 200 simulated games at odds 1.80 with a true chance of 0.5: it swings widely at first, then settles near the dashed line at minus 0.10', b, 'Wild at first, then close to −0.10.');
})();

const U5_MARGIN = art(
  'Two bars for an even game: the true chances total 100 percent, while the chances implied by odds of 1.90 on each team total 105.3 percent, and the extra 5.3 percent is the margin',
  text(40, 40, 'true chances: total 100%', { size: 12, anchor: 'start' }) +
    rect(40, 50, 150, 40, SKY, `${SKY}44`, 2, 4) + rect(190, 50, 150, 40, VIO, `${VIO}44`, 2, 4) +
    text(115, 75, 'Comets 50%', { size: 12, fill: SKY }) + text(265, 75, 'Falcons 50%', { size: 12, fill: VIO }) +
    text(40, 132, 'chances the prices imply: total 105.3%', { size: 12, anchor: 'start' }) +
    rect(40, 142, 158, 40, SKY, `${SKY}44`, 2, 4) + rect(198, 142, 158, 40, VIO, `${VIO}44`, 2, 4) +
    text(119, 167, 'Comets 52.6%', { size: 12, fill: SKY }) + text(277, 167, 'Falcons 52.6%', { size: 12, fill: VIO }) +
    line(340, 44, 340, 200, ROSE, 1.8, '5 4') +
    text(390, 222, 'extra 5.3% = the margin', { size: 12, fill: ROSE, anchor: 'end' }),
  'The priced bar is longer than the real one. The overhang is the margin.',
);

// ── Unit 6 figures ─────────────────────────────────────────────────────────

const U6_TREE_PLAIN = tree({
  title: 'two games, four ways the night can end',
  first: ['game 1: win', 'game 1: lose'],
  p1: ['', ''],
  p2: ['', '', '', ''],
  leaves: ['win, then win', 'win, then lose', 'lose, then win', 'lose, then lose'],
  alt: 'A tree diagram: the first game branches into win or lose, and each of those branches again for the second game, giving four end points',
  caption: 'Each path through the tree is one way the two games can go.',
});

const U6_AREA = (() => {
  const x0 = 120, y0 = 46, S = 180;
  const vx = x0 + 0.7 * S, hy = y0 + 0.6 * S;
  let b = rect(x0, y0, 0.7 * S, 0.6 * S, EMR, `${EMR}55`, 2, 0) + rect(vx, y0, 0.3 * S, 0.6 * S, INK, 'none', 1.6, 0);
  b += rect(x0, hy, 0.7 * S, 0.4 * S, INK, 'none', 1.6, 0) + rect(vx, hy, 0.3 * S, 0.4 * S, INK, 'none', 1.6, 0);
  b += text(x0 + 63, 36, 'Comets win 0.7', { size: 11, fill: SKY }) + text(vx + 27, 36, 'lose 0.3', { size: 11, op: 0.7 });
  b += text(x0 - 8, 96, 'Falcons', { size: 11, fill: VIO, anchor: 'end' }) + text(x0 - 8, 110, 'win 0.6', { size: 11, fill: VIO, anchor: 'end' });
  b += text(x0 - 8, hy + 40, 'lose 0.4', { size: 11, op: 0.7, anchor: 'end' });
  b += text(x0 + 63, 96, 'both win', { size: 12, fill: EMR }) + text(x0 + 63, 118, '0.42', { size: 16, fill: EMR });
  b += text(vx + 27, 106, '0.18', { size: 12, op: 0.7 }) + text(x0 + 63, hy + 40, '0.28', { size: 12, op: 0.7 }) + text(vx + 27, hy + 40, '0.12', { size: 12, op: 0.7 });
  b += text(210, 248, '0.7 × 0.6 = 0.42 of the square', { size: 12, fill: AMB });
  return art('A unit square cut at 0.7 across and 0.6 down. The corner where the Comets win and the Falcons win is shaded and has area 0.42', b, 'Width 0.7 times height 0.6 gives the shaded part.');
})();

const U6_TREE_TEAMS = tree({
  title: 'Comets game, then Falcons game',
  first: ['Comets win', 'Comets lose'],
  p1: ['0.7', '0.3'],
  p2: ['0.6', '0.4', '0.6', '0.4'],
  leaves: ['0.7 × 0.6 = 0.42', '0.7 × 0.4 = 0.28', '0.3 × 0.6 = 0.18', '0.3 × 0.4 = 0.12'],
  leafColors: [EMR, INK, INK, INK],
  alt: 'A tree diagram with branch chances 0.7 and 0.3 for the Comets, then 0.6 and 0.4 for the Falcons. The top path, both win, multiplies to 0.42',
  caption: 'Multiply along a path. The four ends add to 1.',
});

const U6_CHAIN = (() => {
  let b = text(200, 22, 'four favorites, each 0.8', { size: 13, fill: VIO });
  const run = ['0.8', '0.64', '0.512', '0.4096'];
  for (let i = 0; i < 4; i++) {
    const x = 30 + i * 92;
    b += rect(x, 58, 64, 44, SKY, `${SKY}33`) + text(x + 32, 50, `game ${i + 1}`, { size: 11, op: 0.7 }) + text(x + 32, 86, '0.8', { size: 16, fill: SKY });
    if (i < 3) b += text(x + 78, 86, '×', { size: 16 });
    b += arrow(x + 32, 106, x + 32, 126, AMB, 1.8) + text(x + 32, 144, run[i], { size: 13, fill: AMB });
  }
  b += text(200, 170, 'chance that every game so far is a win', { size: 11, op: 0.7 });
  b += rect(30, 190, 340, 26, INK, 'none', 1.6, 4) + rect(30, 190, 139, 26, EMR, `${EMR}66`, 2, 4);
  b += text(100, 208, '41%', { size: 13, fill: EMR }) + text(270, 208, 'at least one loses: 59%', { size: 11, op: 0.8 });
  return art('Four boxes of 0.8 multiplied in a row, with the running product falling from 0.8 to 0.64 to 0.512 to 0.4096, and a bar showing that all four win only 41 percent of the time', b, 'Each extra game shrinks the chance again.');
})();

const U6_COMPLEMENT = art(
  'A whole bar of probability 1 split into a part of 0.25 for no makes and a part of 0.75 for at least one make',
  text(200, 24, 'two shots, each made half the time', { size: 13, fill: VIO }) +
    rect(40, 84, 80, 50, ROSE, `${ROSE}55`, 2, 4) + rect(120, 84, 240, 50, EMR, `${EMR}55`, 2, 4) +
    text(80, 114, 'none 0.25', { size: 12, fill: ROSE }) + text(240, 114, 'at least one 0.75', { size: 13, fill: EMR }) +
    text(80, 72, 'miss, miss', { size: 11, op: 0.7 }) + text(240, 72, 'every other case', { size: 11, op: 0.7 }) +
    brace(40, 360, 152, 'all cases together = 1', INK, 12) +
    text(200, 216, '1 − 0.25 = 0.75', { size: 16, fill: AMB }),
  'Take away "none" and what is left is "at least one".',
);

const U6_GRID = art(
  'A grid of 100 trips to the free-throw line: 4 squares where both shots miss and 96 squares where at least one shot goes in',
  text(200, 24, '100 trips, two shots each, 80% shooter', { size: 13, fill: VIO }) +
    grid100(4, ROSE, EMR) +
    text(200, 84, '4 of 100: both miss', { size: 12, fill: ROSE, anchor: 'start' }) +
    text(200, 104, '0.2 × 0.2 = 0.04', { size: 12, fill: ROSE, anchor: 'start' }) +
    text(200, 146, '96 of 100: at least', { size: 12, fill: EMR, anchor: 'start' }) +
    text(200, 164, 'one shot goes in', { size: 12, fill: EMR, anchor: 'start' }) +
    text(200, 190, '1 − 0.04 = 0.96', { size: 13, fill: AMB, anchor: 'start' }),
  'Only 4 squares in 100 have no make at all.',
);

const U6_TREE_MAYA = tree({
  title: "Maya's two free throws",
  first: ['make', 'miss'],
  p1: ['0.8', '0.2'],
  p2: ['0.8', '0.2', '0.8', '0.2'],
  leaves: ['make, make: 0.64', 'make, miss: 0.16', 'miss, make: 0.16', 'miss, miss: 0.04'],
  leafColors: [EMR, EMR, EMR, ROSE],
  foot: '0.64 + 0.16 + 0.16 = 0.96',
  alt: 'A tree diagram of two free throws with chances 0.8 and 0.2 on each branch. Three of the four ends include a make, and they add to 0.96',
  caption: 'Three green ends contain at least one make.',
});

const U6_COINS = (() => {
  let b = text(200, 24, 'five heads in a row. What next?', { size: 13, fill: VIO });
  for (let i = 0; i < 5; i++) b += circle(45 + i * 62, 100, 22, SKY, `${SKY}33`) + text(45 + i * 62, 106, 'H', { size: 16, fill: SKY });
  b += circle(355, 100, 22, AMB, `${AMB}33`, 2.4, '5 4') + text(355, 106, '?', { size: 16, fill: AMB });
  b += brace(23, 315, 140, 'already happened', SKY, 12);
  b += arrow(355, 128, 355, 160, AMB) + text(355, 180, 'heads 0.5', { size: 12, fill: AMB }) + text(355, 198, 'tails 0.5', { size: 12, fill: AMB });
  b += text(170, 232, 'the coin does not remember the streak', { size: 12, op: 0.8 });
  return art('Five coins in a row showing heads, then a sixth coin with a question mark. The sixth is still heads with chance 0.5 and tails with chance 0.5', b, 'The next flip is a fresh 50-50.');
})();

const U6_STREAK_BARS = barsFig({
  title: 'two different questions',
  items: [
    { name: 'all five, at the start', value: 0.03125, label: '1/32 = 0.031', color: ROSE },
    { name: 'game 5, after four wins', value: 0.5, label: '0.5', color: EMR },
  ],
  max: 0.6, x0: 70, gap: 190, w: 70,
  alt: 'Two bars: the chance of winning all five games asked before the streak starts is about 0.031, while the chance of winning the fifth game after four wins is 0.5',
  caption: 'A whole streak is rare. One more game is not.',
});

const U6_SERIES_WAYS = (() => {
  const rows: { seq: string[]; label: string }[] = [
    { seq: ['W', 'W'], label: 'p × p' },
    { seq: ['W', 'L', 'W'], label: 'p × (1 − p) × p' },
    { seq: ['L', 'W', 'W'], label: '(1 − p) × p × p' },
  ];
  let b = text(200, 24, 'three ways to win a best-of-three', { size: 13, fill: VIO });
  rows.forEach((r, i) => {
    const y = 52 + i * 58;
    r.seq.forEach((g, k) => {
      const col = g === 'W' ? EMR : ROSE;
      b += rect(40 + k * 44, y, 36, 36, col, `${col}44`) + text(58 + k * 44, y + 24, g, { size: 15, fill: col });
    });
    b += arrow(180, y + 18, 206, y + 18, INK, 1.6) + text(218, y + 23, r.label, { size: 13, fill: AMB, anchor: 'start' });
  });
  b += text(200, 240, 'add the three rows to get the series chance', { size: 12, op: 0.8 });
  return art('Three rows of game results that win a best-of-three series: win win, win lose win, and lose win win, each with its product of chances', b, 'Multiply along a row, then add the rows.');
})();

const U6_BO3_BAR = (() => {
  const x0 = 40, Wd = 320;
  const seg = [
    { w: 0.36, name: 'W W', v: '0.36', col: EMR },
    { w: 0.144, name: 'W L W', v: '0.144', col: EMR },
    { w: 0.144, name: 'L W W', v: '0.144', col: EMR },
    { w: 0.352, name: 'series lost', v: '0.352', col: ROSE },
  ];
  let b = text(200, 22, 'best-of-three when one game is 0.6', { size: 13, fill: VIO });
  let x = x0;
  seg.forEach((s, i) => {
    const w = s.w * Wd;
    b += rect(x, 96, w, 44, s.col, `${s.col}${i === 3 ? '33' : '55'}`, 2, 3);
    b += text(x + w / 2, 123, s.v, { size: 11, fill: s.col }) + text(x + w / 2, 86, s.name, { size: i === 0 || i === 3 ? 11 : 9, op: 0.8 });
    x += w;
  });
  b += brace(x0, x0 + 0.648 * Wd, 156, 'series won: 0.648', EMR, 12);
  const gx = x0 + 0.6 * Wd;
  b += line(gx, 200, gx, 226, AMB, 2.4) + line(x0, 213, gx, 213, AMB, 2) + text(x0 + 0.3 * Wd, 240, 'one game: 0.6', { size: 12, fill: AMB });
  return art('A bar of length 1 split into the three winning orders of a best-of-three, 0.36, 0.144 and 0.144, and the losing part 0.352. The winning parts total 0.648, a little more than the single-game chance of 0.6', b, 'The series chance is a bit longer than the single-game chance.');
})();

const U6_BO5_BARS = barsFig({
  title: 'how a 0.6 team wins a best-of-five',
  items: [
    { name: 'wins 3 to 0', value: 0.216, label: '0.216', color: EMR },
    { name: 'wins 3 to 1', value: 0.2592, label: '0.2592', color: SKY },
    { name: 'wins 3 to 2', value: 0.20736, label: '0.20736', color: VIO },
  ],
  max: 0.32,
  foot: 'total: 0.68256',
  alt: 'Three bars for the chance a 0.6 team wins a best-of-five by 3 games to 0, 3 to 1 and 3 to 2: 0.216, 0.2592 and 0.20736, totalling 0.68256',
  caption: 'Three separate ways to win, added together.',
});

const U6_POWERS = barsFig({
  title: 'chance that n favorites at 0.9 all win',
  items: [0.9, 0.81, 0.729, 0.6561, 0.59049, 0.531441, 0.4782969, 0.43046721].map((v, i) => ({
    name: `n = ${i + 1}`, value: v, label: v.toFixed(2), color: v < 0.5 ? ROSE : SKY, inside: v < 0.5,
  })),
  max: 1.1, x0: 44, gap: 42, w: 28, labelSize: 10,
  refLine: { at: 0.5, label: 'one half' },
  alt: 'Eight bars showing 0.9 raised to the powers 1 to 8, falling from 0.90 to 0.43. The bars drop below the dashed one-half line at n equals 7',
  caption: 'The seventh bar is the first one under one half.',
});

// ── Unit 5 deck ────────────────────────────────────────────────────────────

const ODDS_5: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'What is one game worth on average?',
    body: 'A single game can go either way. Expected value is the average result you would see if the same game were played again and again. This unit builds that average from chances and results, and uses it to judge whether a price is fair.',
    art: U5_WEIGH,
  },
  {
    kind: 'concept',
    head: 'Expected value: each result times its chance',
    body: 'List every possible result and its probability. Multiply each result by its probability, then add the products. The total is the expected value, the long-run average per try.',
    formula: {
      tex: R`\text{EV} = p_1 x_1 + p_2 x_2 + \cdots`,
      note: 'Each result times its probability, all added up.',
      parts: [
        { sym: 'x_1', means: 'a possible result, such as points scored', tone: 'accent' },
        { sym: 'p_1', means: 'the probability of that result', tone: 'ok' },
      ],
    },
    art: U5_SHOT,
    why: 'Over 100 shots Maya makes about 35 and misses about 65. The makes give 35 × 3 = 105 points, so the average is 105 ÷ 100 = 1.05 per shot. Multiplying by the probabilities does that division in advance.',
    alt: { title: 'Picture 100 tries', text: 'Skip the formula and imagine 100 attempts. Write down how many times each result should happen, add up all the points from those 100 attempts, and divide by 100. For Maya that is 35 makes worth 105 points and 65 misses worth nothing, so 105 points over 100 shots, or 1.05 each.' },
  },
  {
    kind: 'example',
    head: 'Which shot is worth more?',
    body: 'Maya makes 35% of her three-point shots and 45% of her two-point shots. A miss scores 0. Find the expected points for each kind of shot.',
    steps: {
      steps: [
        { tex: R`0.35 \times 3 = 1.05`, text: 'Multiply the three points by the chance of making it, because a miss adds nothing.' },
        { tex: R`0.45 \times 2 = 0.90`, text: 'Do the same for the two-point shot, using its own chance of going in.' },
        { tex: R`1.05 > 0.90`, text: 'Compare the two averages to see which shot gives more points over many attempts.' },
      ],
      answer: R`\text{three-point shot: } 1.05 \text{ points}`,
    },
    art: U5_TWO_SHOTS,
    alt: { title: 'Count 20 shots of each', text: 'Take 20 three-point shots. At 35 percent, 7 go in, worth 21 points. Take 20 two-point shots. At 45 percent, 9 go in, worth 18 points. The threes gave 21 points and the twos gave 18 from the same number of shots, so the three-point shot is worth more on average.' },
  },
  {
    kind: 'example',
    head: 'Two free throws',
    body: 'Jo makes 75% of her free throws, and each shot is independent. She takes two shots worth 1 point each. Find her expected points for the trip.',
    steps: {
      steps: [
        { tex: R`P(0) = 0.25 \times 0.25 = 0.0625`, text: 'Scoring 0 means missing both shots, and each miss has chance 0.25.' },
        { tex: R`P(2) = 0.75 \times 0.75 = 0.5625`, text: 'Scoring 2 means making both shots, so multiply the two chances of a make.' },
        { tex: R`\begin{aligned} P(1) &= 1 - 0.0625 - 0.5625 \\ &= 0.375 \end{aligned}`, text: 'The three chances must add to 1, so the chance of exactly 1 point is what remains.' },
        { tex: R`\begin{aligned} &0(0.0625) + 1(0.375) \\ &+ 2(0.5625) = 1.5 \end{aligned}`, text: 'Multiply each score by its chance and add, which is the expected value rule.' },
      ],
      answer: R`1.5 \text{ points}`,
    },
    art: U5_FREE_THROWS,
    alt: { title: 'Add shot by shot', text: 'Each free throw on its own is worth 0.75 points on average, because it scores 1 point 75 percent of the time. Expected values add, so two free throws are worth 0.75 plus 0.75, which is 1.5 points. No table of 0, 1 and 2 is needed.' },
  },
  {
    kind: 'concept',
    head: 'The expected value of a 1-point stake',
    body: 'Decimal odds d mean a winning 1-point stake comes back as d points, a profit of d − 1. A losing stake loses the 1 point. Weigh those two results by their chances.',
    formula: {
      tex: R`\text{EV} = p(d-1) - (1-p) = p\,d - 1`,
      note: 'Chance of winning times the profit, minus chance of losing times the 1 point lost.',
      parts: [
        { sym: 'p', means: 'the true chance that the stake wins', tone: 'ok' },
        { sym: 'd', means: 'decimal odds: points returned per point staked on a winner', tone: 'accent' },
        { sym: '1-p', means: 'the chance that the staked point is lost', tone: 'bad' },
      ],
    },
    art: U5_STAKE,
    why: 'There are only two results: gain d − 1 with chance p, or lose 1 with chance 1 − p. Expected value multiplies each by its chance and adds. Expanding gives pd − p − 1 + p, and the two p terms cancel to leave pd − 1.',
    alt: { title: 'Follow the point out and back', text: 'Think of the stake as a point that always leaves your hand. With chance p it comes back as d points, and otherwise nothing comes back. So the average amount coming back is p times d. Take away the 1 point that went out and you have the expected value.' },
  },
  {
    kind: 'example',
    head: 'A fair price',
    body: 'The Falcons have a true win chance of 0.40. The decimal odds on them are 2.50. Find the expected value of a 1-point stake.',
    steps: {
      steps: [
        { tex: R`d - 1 = 2.50 - 1 = 1.50`, text: 'Find the profit on a win, since the returned 2.50 includes the 1 point staked.' },
        { tex: R`0.40 \times 1.50 = 0.60`, text: 'Weigh the profit by the chance of winning to get the win side.' },
        { tex: R`0.60 \times 1 = 0.60`, text: 'Weigh the 1-point loss by the chance of losing, which is 1 − 0.40.' },
        { tex: R`0.60 - 0.60 = 0`, text: 'Subtract the lose side from the win side to get the expected value.' },
      ],
      answer: R`\text{EV} = 0 \text{ (a fair price)}`,
    },
    art: U5_BALANCE,
    alt: { title: 'Play it ten times', text: 'Imagine ten games with a 1-point stake on each. The Falcons win 4 of them, and each win gains 1.5 points, for 6 points gained. They lose the other 6 games, costing 6 points. Six gained and six lost leaves exactly zero, so nothing is won or lost on average.' },
  },
  {
    kind: 'example',
    head: 'A coin-flip game at odds 1.80',
    body: 'The Comets and the Rockets are evenly matched, so each wins with chance 0.5. The decimal odds on the Comets are 1.80. Find the expected value of a 1-point stake on them.',
    steps: {
      steps: [
        { tex: R`d - 1 = 0.80`, text: 'A win returns 1.80 points, so the profit on a win is 0.80 points.' },
        { tex: R`0.5 \times 0.80 = 0.40`, text: 'Weigh that profit by the chance of winning, which is one half.' },
        { tex: R`0.5 \times 1 = 0.50`, text: 'Weigh the 1-point loss by the chance of losing, which is also one half.' },
        { tex: R`0.40 - 0.50 = -0.10`, text: 'Subtract to find the average result, which comes out below zero this time.' },
      ],
      answer: R`\text{EV} = -0.10 \text{ points}`,
    },
    art: U5_HUNDRED,
    alt: { title: 'Check the break-even chance', text: 'At odds 1.80 a stake breaks even only if it wins 1 divided by 1.80 of the time, which is about 55.6 percent. The Comets win only 50 percent of the time. The true chance is lower than the break-even chance, so the expected value has to be negative.' },
  },
  {
    kind: 'example',
    head: 'Another way: p × d − 1',
    body: 'Take the same coin-flip game at odds 1.80. This time use the short form of the rule. Then scale the answer up to 100 stakes.',
    steps: {
      steps: [
        { tex: R`p \times d = 0.5 \times 1.80 = 0.90`, text: 'Chance times odds gives the average number of points that come back per stake.' },
        { tex: R`0.90 - 1 = -0.10`, text: 'Subtract the 1 point that was staked, because it leaves every single time.' },
        { tex: R`100 \times (-0.10) = -10`, text: 'Multiply by 100 stakes to see the average result over a long run of games.' },
      ],
      answer: R`-0.10 \text{ per stake, about } -10 \text{ points per 100}`,
    },
    art: U5_RETURN,
    alt: { title: 'Ten games in your head', text: 'Stake 1 point on each of ten games, so 10 points go out. Five games win and each returns 1.8 points, so 9 points come back. Ten out and nine back is a loss of 1 point over ten games, which is 0.1 points per game.' },
  },
  {
    kind: 'concept',
    head: 'Break-even probability: 1 ÷ d',
    body: 'The break-even probability is the win chance that makes the expected value zero: p × d − 1 = 0, so p = 1 ÷ d. At odds 1.80 it is about 0.556. A true chance of 0.50 is lower, so the expected value is negative.',
    formula: {
      tex: R`p_{\text{even}} = \frac{1}{d}`,
      note: 'The win chance at which a stake neither gains nor loses on average.',
      parts: [
        { sym: R`p_{\text{even}}`, means: 'the break-even probability for this price', tone: 'accent' },
        { sym: 'd', means: 'the decimal odds being offered', tone: 'plain' },
      ],
    },
    art: U5_BREAKEVEN,
    why: 'A stake only averages out to zero when the points coming back, p × d, equal the 1 point going in. Solving p × d = 1 gives p = 1 ÷ d. Longer odds return more per win, so they need fewer wins to balance.',
    alt: { title: 'Count wins needed', text: 'At odds 4.00 one win returns 4 points. That pays for four 1-point stakes: the winning one and three losing ones. So winning 1 game in every 4 is exactly enough to come out level, and 1 in 4 is the same number as 1 divided by 4.00.' },
  },
  {
    kind: 'example',
    head: 'Break-even at odds 4.00',
    body: 'The Rockets are priced at decimal odds 4.00. Their true win chance is 0.20. Find the break-even probability and the expected value of a 1-point stake.',
    steps: {
      steps: [
        { tex: R`\frac{1}{4.00} = 0.25`, text: 'Divide 1 by the odds to find the win chance needed to break even.' },
        { tex: R`0.20 < 0.25`, text: 'Compare the true chance with the break-even chance, which tells the sign of the answer.' },
        { tex: R`0.20 \times 4.00 - 1 = -0.20`, text: 'Use chance times odds minus 1 to get the size of the expected value.' },
      ],
      answer: R`p_{\text{even}} = 0.25,\quad \text{EV} = -0.20`,
    },
    art: U5_EV_LINE,
    alt: { title: 'Twenty games', text: 'Stake 1 point on the Rockets in each of twenty games, so 20 points go out. They win 4 of the 20, and each win returns 4 points, so 16 points come back. That is 4 points short over twenty games, or 0.2 points lost per game.' },
  },
  {
    kind: 'concept',
    head: 'The law of large numbers',
    body: 'One game at odds 1.80 ends at +0.8 or −1, never at −0.10. Over many games the average result settles close to the expected value. The more games there are, the closer the average tends to sit.',
    art: U5_LONG_RUN,
    why: 'Each game adds a little luck, good or bad. In an average over many games the lucky and unlucky results mostly cancel, and whatever is left over is divided by a larger and larger number of games. What remains is the expected value.',
    alt: { title: 'Think of a free-throw shooter', text: 'An 80 percent shooter can miss three in a row on a bad night. That is luck over a few shots. Over 500 shots, though, she will make very close to 400. Short runs wander. Long runs show the true rate. Expected value behaves in the same way.' },
  },
  {
    kind: 'example',
    head: 'A margin on both sides',
    body: 'A game is a true 50-50, with no draw. Both teams are priced at decimal odds 1.90. Find the expected value of a 1-point stake on either team, and the average result over 200 such stakes.',
    steps: {
      steps: [
        { tex: R`\frac{1}{1.90} \approx 0.5263`, text: 'Find the break-even probability, which is the chance each price claims for its team.' },
        { tex: R`0.5263 + 0.5263 = 1.0526`, text: 'Add both sides: the total is over 1, and the extra, about 0.053, is the margin.' },
        { tex: R`0.5 \times 1.90 - 1 = -0.05`, text: 'Use the true chance of one half to find the expected value on either team.' },
        { tex: R`200 \times (-0.05) = -10`, text: 'Scale up to 200 stakes, where the law of large numbers makes the average show.' },
      ],
      answer: R`\text{EV} = -0.05,\quad \text{about } -10 \text{ points per 200 stakes}`,
    },
    art: U5_MARGIN,
    alt: { title: 'Stake on both teams', text: 'Put 1 point on each team in the same game, so 2 points go out. Exactly one team wins and returns 1.90 points. Every time, 2 go out and 1.90 comes back, a certain loss of 0.10 for 2 points staked. That is 0.05 lost per point, with no luck involved.' },
  },
  {
    kind: 'protip',
    head: 'Compare the true chance with 1 ÷ d',
    body: 'The sign of the expected value comes from one comparison. Work out the break-even probability and set it beside the true chance. When a margin is built in, the break-even sits above the true chance, so the average result of staking is a loss.',
    compare: {
      cols: [
        { title: 'True chance below 1 ÷ d', tex: R`p\,d - 1 < 0`, lines: ['Negative expected value', 'The usual case when a margin is built in'], tone: 'bad' },
        { title: 'True chance equals 1 ÷ d', tex: R`p\,d - 1 = 0`, lines: ['Expected value of zero', 'This is what a fair price means'], tone: 'plain' },
      ],
      note: 'Nobody knows a true chance exactly, which is one more reason to be careful with this comparison.',
    },
  },
  {
    kind: 'trap',
    head: 'Likely to win is not the same as worth it',
    body: 'The Comets win 80% of the time and are priced at odds 1.20. They usually win, yet the expected value is 0.80 × 1.20 − 1 = −0.04. A high chance of winning says nothing until it is compared with the price.',
    compare: {
      cols: [
        { title: 'The tempting thought', lines: ['They win 4 games in 5', 'So a stake on them must gain on average'], tone: 'bad' },
        { title: 'The check', tex: R`1 \div 1.20 \approx 0.833`, lines: ['Break-even is 83.3%', 'True chance is 80%, so the average is a loss'], tone: 'ok' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: fair price and offered price',
    body: 'The Hawks have a true win chance of 0.32. Find the fair decimal odds. They are offered at 2.90 instead. Find the expected value of a 1-point stake and the average result over 500 stakes.',
    steps: {
      steps: [
        { tex: R`d_{\text{fair}} = \frac{1}{0.32} = 3.125`, text: 'A fair price has break-even equal to the true chance, so divide 1 by 0.32.' },
        { tex: R`0.32 \times 2.90 = 0.928`, text: 'At the offered price, find how many points come back per stake on average.' },
        { tex: R`0.928 - 1 = -0.072`, text: 'Subtract the staked point to get the expected value, which is negative because 2.90 is below 3.125.' },
        { tex: R`500 \times (-0.072) = -36`, text: 'Multiply by 500 stakes to get the long-run average result in points.' },
      ],
      answer: R`d_{\text{fair}} = 3.125,\quad \text{EV} = -0.072,\quad -36 \text{ points per 500}`,
    },
  },
  {
    kind: 'summary',
    head: 'Expected value in one table',
    body: 'Expected value is the long-run average: each result times its chance, added up. A fair price has expected value 0. A price with a margin has a negative expected value for the person staking, and many games make that average show.',
    table: {
      head: ['Idea', 'Rule', 'Example'],
      rows: [
        ['Expected value', 'result × chance', '0.35 × 3 = 1.05'],
        ['1-point stake', 'p × d − 1', '0.5 × 1.80 − 1 = −0.10'],
        ['Break-even', '1 ÷ d', '1 ÷ 4.00 = 0.25'],
        ['Fair price', 'true chance = 1 ÷ d', '0.40 at odds 2.50'],
        ['Long run', 'stakes × EV', '100 × (−0.10) = −10'],
      ],
    },
  },
];

// ── Unit 6 deck ────────────────────────────────────────────────────────────

const ODDS_6: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Putting several results together',
    body: 'One game has one chance. Two games, a streak or a whole series need several chances combined. This unit shows when to multiply, when to subtract from 1, and why a streak tells you nothing about the next independent game.',
    art: U6_TREE_PLAIN,
  },
  {
    kind: 'concept',
    head: 'Independent results multiply',
    body: 'Two results are independent when one does not change the chance of the other. Two games in different cities are a good example. For independent results, the chance that both happen is the product of their chances.',
    formula: {
      tex: R`P(A \text{ and } B) = P(A) \times P(B)`,
      note: 'Only for independent results.',
      parts: [
        { sym: 'P(A)', means: 'the chance of the first result', tone: 'accent' },
        { sym: 'P(B)', means: 'the chance of the second result', tone: 'ok' },
      ],
    },
    art: U6_AREA,
    why: 'Independent means the first result does not change the second. So among the nights the Comets win, the Falcons still win 0.6 of the time. Taking 0.6 of the 0.7 is a fraction of a fraction, and that is multiplication.',
    alt: { title: 'Count 100 nights', text: 'Imagine 100 nights when both teams play. The Comets win on about 70 of them. On those 70 nights the Falcons win 6 times in 10, which is 42 nights. So both teams win on 42 nights out of 100, matching 0.7 times 0.6.' },
  },
  {
    kind: 'example',
    head: 'Both teams win',
    body: 'The Comets win tonight with chance 0.7. The Falcons play a different opponent and win with chance 0.6. The games are independent. Find the chance that both win.',
    steps: {
      steps: [
        { tex: R`\begin{aligned} P(\text{Comets}) &= 0.7 \\ P(\text{Falcons}) &= 0.6 \end{aligned}`, text: 'Write down the two chances and check that one game cannot affect the other.' },
        { tex: R`0.7 \times 0.6`, text: 'The results are independent, so the chance of both is the product of the two.' },
        { tex: R`= 0.42`, text: 'Carry out the multiplication, and notice the answer is smaller than either chance alone.' },
      ],
      answer: R`0.42`,
    },
    art: U6_TREE_TEAMS,
    alt: { title: 'Use the other three paths', text: 'Find every path that is not both winning. Comets win and Falcons lose is 0.28. Comets lose and Falcons win is 0.18. Both lose is 0.12. Those add to 0.58. All four paths must total 1, so both winning is 1 minus 0.58, which is 0.42.' },
  },
  {
    kind: 'example',
    head: 'Four favorites in a row',
    body: 'Four different teams each win with chance 0.8, and their games are independent. Each one is a clear favorite. Find the chance that all four win.',
    steps: {
      steps: [
        { tex: R`0.8 \times 0.8 = 0.64`, text: 'Multiply the first two chances, because both of those wins must happen.' },
        { tex: R`0.64 \times 0.8 = 0.512`, text: 'Bring in the third favorite by multiplying again, which shrinks the chance further.' },
        { tex: R`0.512 \times 0.8 = 0.4096`, text: 'Multiply by the fourth chance to finish, giving a result below one half.' },
      ],
      answer: R`0.8^4 = 0.4096`,
    },
    art: U6_CHAIN,
    alt: { title: 'Pair them up', text: 'Split the four games into two pairs. Each pair has both favorites winning with chance 0.8 times 0.8, which is 0.64. Now both pairs must come through, so multiply 0.64 by 0.64. That gives 0.4096, the same answer with one fewer step to keep track of.' },
  },
  {
    kind: 'concept',
    head: 'At least one: go through "none"',
    body: '"At least one" covers many cases at once. "None" is a single case, so it is easier to find. Work out the chance of none, then subtract it from 1.',
    formula: {
      tex: R`P(\text{at least one}) = 1 - P(\text{none})`,
      note: 'The complement rule.',
      parts: [
        { sym: R`P(\text{none})`, means: 'the chance that it never happens, found by multiplying', tone: 'bad' },
        { sym: '1', means: 'the total probability of all cases together', tone: 'plain' },
      ],
    },
    art: U6_COMPLEMENT,
    why: 'Every possible outcome either contains no success or contains at least one. Those two groups do not overlap and together they cover everything, so their chances add to exactly 1. Knowing one of them gives the other by subtraction.',
    alt: { title: 'List every case', text: 'Two shots, each made half the time, can go four ways: make make, make miss, miss make, miss miss. Each way has chance one quarter. Three of the four contain a make, so the chance of at least one make is three quarters. The complement rule reaches the same answer without the list.' },
  },
  {
    kind: 'example',
    head: 'At least one free throw',
    body: 'Maya makes 80% of her free throws, and her shots are independent. She takes two. Find the chance she makes at least one.',
    steps: {
      steps: [
        { tex: R`P(\text{miss}) = 1 - 0.8 = 0.2`, text: 'Start with a single miss, since "none" means every shot is a miss.' },
        { tex: R`P(\text{none}) = 0.2 \times 0.2 = 0.04`, text: 'The shots are independent, so multiply to get the chance of missing both.' },
        { tex: R`1 - 0.04 = 0.96`, text: 'Subtract from 1, because everything other than two misses has at least one make.' },
      ],
      answer: R`0.96`,
    },
    art: U6_GRID,
    alt: { title: 'One shot at a time', text: 'She makes the first shot 80 percent of the time, and then the job is already done. In the other 20 percent she still has a second shot, which she makes 80 percent of the time. Eighty percent of 20 is 16. So 80 plus 16 gives 96 percent.' },
  },
  {
    kind: 'example',
    head: 'Another way: add the branches',
    body: 'Check the free-throw answer with a tree diagram. Find every path that contains at least one make. Add the chances of those paths.',
    steps: {
      steps: [
        { tex: R`0.8 \times 0.8 = 0.64`, text: 'The make then make path multiplies two chances of 0.8 along its branches.' },
        { tex: R`0.8 \times 0.2 = 0.16,\quad 0.2 \times 0.8 = 0.16`, text: 'There are two paths with exactly one make, and each has chance 0.16.' },
        { tex: R`0.64 + 0.16 + 0.16 = 0.96`, text: 'The paths cannot happen together, so their chances add to give the total.' },
      ],
      answer: R`0.96`,
    },
    art: U6_TREE_MAYA,
    alt: { title: 'Compare the two methods', text: 'Adding branches needed three products and a sum. The complement needed one product and one subtraction. With five shots the tree has 32 ends and 31 of them contain a make, but the complement still needs only one product. For at least one, the complement saves a lot of work.' },
  },
  {
    kind: 'concept',
    head: 'A streak does not change the next result',
    body: 'A fair coin has landed heads five times in a row. The next flip is still heads with chance 0.5. Believing that tails is now "due" is called the gambler\'s fallacy.',
    art: U6_COINS,
    why: 'A coin has no memory. Nothing about the earlier flips changes its shape or the way it is tossed, so the chance is the same on every flip. Independent results are exactly the ones where the past gives no information about what comes next.',
    alt: { title: 'Compare two exact sequences', text: 'Six heads in a row has chance 1 in 64. Five heads and then a tail also has chance 1 in 64. The two sequences are equally likely. So once five heads have already happened, heads and tails on the sixth flip are still level.' },
  },
  {
    kind: 'example',
    head: 'Five in a row, or just the fifth?',
    body: 'The Rockets win each game with chance 0.5, independently. Before the season, what is the chance they win their first five games? After they have won four, what is the chance they win the fifth?',
    steps: {
      steps: [
        { tex: R`0.5^5 = \frac{1}{32} \approx 0.031`, text: 'Before any game is played, all five wins are needed, so multiply five chances.' },
        { tex: R`P(\text{game 5}) = 0.5`, text: 'After four wins those games are settled, and only one independent game is left.' },
        { tex: R`0.031 \ne 0.5`, text: 'The two questions differ: one asks about a whole streak, the other about one game.' },
      ],
      answer: R`\tfrac{1}{32} \text{ at the start; } 0.5 \text{ for the fifth game}`,
    },
    art: U6_STREAK_BARS,
    alt: { title: 'Split the streak in two', text: 'The chance of the first four wins is 1 in 16. Winning the fifth as well halves that to 1 in 32. That halving step is the fifth game on its own, with chance one half. The streak is rare because of the four games before it, not because of the fifth.' },
  },
  {
    kind: 'concept',
    head: 'Winning a series',
    body: 'In a best-of-three, the first team to win 2 games takes the series. List every order of results that ends in a series win. Multiply along each order, then add the orders.',
    formula: {
      tex: R`P(\text{series}) = p^2 + 2\,p^2(1-p)`,
      note: 'Best-of-three, when each game is won independently with chance p.',
      parts: [
        { sym: 'p^2', means: 'winning the first two games: W W', tone: 'ok' },
        { sym: '1-p', means: 'the chance of losing one game', tone: 'bad' },
        { sym: '2', means: 'two orders have one loss: W L W and L W W', tone: 'accent' },
      ],
    },
    art: U6_SERIES_WAYS,
    why: 'The orders W W, W L W and L W W cannot happen at the same time, so their chances add. Inside each order the games are independent, so the chances multiply. Every series win is exactly one of these three orders.',
    alt: { title: 'Play all three games anyway', text: 'Pretend the third game is always played, even when the series is already decided. The team takes the series when it wins at least two of the three games. For a chance of 0.6 per game, winning all three is 0.216 and winning exactly two is 0.432, which total 0.648.' },
  },
  {
    kind: 'example',
    head: 'Best-of-three at 0.6 per game',
    body: 'The Comets beat the Falcons in a single game with chance 0.6. Each game is independent. Find the chance the Comets win a best-of-three series.',
    steps: {
      steps: [
        { tex: R`\text{W W}: 0.6 \times 0.6 = 0.36`, text: 'Winning the first two games ends the series, so this order has two factors.' },
        { tex: R`\text{W L W}: 0.6 \times 0.4 \times 0.6 = 0.144`, text: 'A loss in the middle has chance 0.4, and the series is won in game three.' },
        { tex: R`\text{L W W}: 0.4 \times 0.6 \times 0.6 = 0.144`, text: 'Losing first and then winning twice has the same three factors in another order.' },
        { tex: R`0.36 + 0.144 + 0.144 = 0.648`, text: 'Add the three orders, since they are separate ways to win the series.' },
      ],
      answer: R`0.648`,
    },
    art: U6_BO3_BAR,
    alt: { title: 'Find the Falcons first', text: 'Work out the series for the Falcons, who win each game with chance 0.4. Two straight wins is 0.16. Each order with one loss is 0.4 times 0.6 times 0.4, which is 0.096, and there are two of them. That totals 0.352. Someone must win, so the Comets have 1 minus 0.352, or 0.648.' },
  },
  {
    kind: 'example',
    head: 'Best-of-five at 0.6 per game',
    body: 'Now the Comets and Falcons play a best-of-five, first to 3 wins. The Comets still win each game with chance 0.6. Find the chance the Comets win the series.',
    steps: {
      steps: [
        { tex: R`3\text{-}0:\ 0.6^3 = 0.216`, text: 'A sweep has only one order, three wins in a row, so cube the chance.' },
        { tex: R`3\text{-}1:\ 3 \times 0.6^3 \times 0.4 = 0.2592`, text: 'The last game must be a win, so the one loss sits in any of the first three games.' },
        { tex: R`3\text{-}2:\ 6 \times 0.6^3 \times 0.4^2 = 0.20736`, text: 'Two losses among the first four games can be placed in six different ways.' },
        { tex: R`0.216 + 0.2592 + 0.20736 = 0.68256`, text: 'Add the three final scores, because the series can end in only one of them.' },
      ],
      answer: R`0.68256 \approx 0.683`,
    },
    art: U6_BO5_BARS,
    alt: { title: 'Play all five games anyway', text: 'Pretend all five games are played. The Comets take the series when they win at least three of five. Exactly three wins can be arranged in 10 ways, giving 0.3456. Exactly four wins can be arranged in 5 ways, giving 0.2592. Five wins is 0.07776. The total is 0.68256 again.' },
  },
  {
    kind: 'protip',
    head: 'Test a series answer with an even match',
    body: 'When two teams are even, with 0.5 per game, either one must win the series with chance 0.5. Put 0.5 into your working as a check. A longer series also helps the better team more, as the table shows.',
    table: {
      head: ['Chance per game', 'One game', 'Best-of-three', 'Best-of-five'],
      rows: [
        ['0.5', '0.5', '0.5', '0.5'],
        ['0.6', '0.6', '0.648', '0.683'],
        ['0.7', '0.7', '0.784', '0.837'],
      ],
      mark: 1,
      note: 'More games give luck less room, so the stronger team wins more often.',
    },
  },
  {
    kind: 'trap',
    head: 'Likely parts do not make a likely whole',
    body: 'Five favorites each win with chance 0.8. It is tempting to say all five will "probably" win. Multiply instead: 0.8 five times is about 0.33, so it happens only about one time in three.',
    compare: {
      cols: [
        { title: 'The slip', tex: R`0.8 + 0.8 = 1.6`, lines: ['Adding chances for "all win"', 'A chance can never be more than 1'], tone: 'bad' },
        { title: 'The rule', tex: R`0.8^5 \approx 0.328`, lines: ['Multiply independent chances', 'Each extra game shrinks the result'], tone: 'ok' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: how many favorites is too many?',
    body: 'Every team in a list wins with chance 0.9, independently. How many teams must be in the list before the chance that all of them win drops below one half? What is the chance of at least one loss at that point?',
    steps: {
      steps: [
        { tex: R`P(\text{all } n \text{ win}) = 0.9^n`, text: 'Independent wins multiply, so the chance for n teams is 0.9 raised to the power n.' },
        { tex: R`0.9^5 \approx 0.590,\quad 0.9^6 \approx 0.531`, text: 'Keep multiplying by 0.9 and watch the value, which is still above one half at six.' },
        { tex: R`0.9^7 \approx 0.478 < 0.5`, text: 'One more multiplication takes it below one half, so seven teams is the first such list.' },
        { tex: R`1 - 0.478 = 0.522`, text: 'Use the complement to find the chance that at least one of the seven loses.' },
      ],
      answer: R`n = 7,\quad P(\text{at least one loss}) \approx 0.522`,
    },
    art: U6_POWERS,
  },
  {
    kind: 'summary',
    head: 'Combining results in one table',
    body: 'Multiply the chances of independent results that must all happen. For at least one, subtract the chance of none from 1. A streak does not change the next independent result, and a series is the sum of its winning orders.',
    table: {
      head: ['Question', 'Rule', 'Example'],
      rows: [
        ['Both win', 'multiply', '0.7 × 0.6 = 0.42'],
        ['All four win', 'multiply', '0.8⁴ = 0.4096'],
        ['One or more', '1 − none', '1 − 0.2 × 0.2 = 0.96'],
        ['After a streak', 'no change', 'still 0.5'],
        ['A series', 'add the orders', '0.36 + 0.144 + 0.144 = 0.648'],
      ],
    },
  },
];

// Sports Odds slide decks, units 05 and 06.
export const ODDS_SLIDES_U05_06: SlideBank = {
  'ODDS-5': ODDS_5,
  'ODDS-6': ODDS_6,
};
