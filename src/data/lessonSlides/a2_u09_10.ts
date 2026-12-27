import type { LessonSlide, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, axes, band, circle, dot, line, path, rect, text } from '../slideArt';

// Algebra 2 slide decks, units 09 and 10: exponential functions and
// logarithms. Every figure draws the numbers its slide works with.

const R = String.raw;
const title = (s: string, y = 18) => text(W / 2, y, s, { size: 13, fill: VIO });
const soft = (c: string) => `${c}33`;
const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

// ══════════════════════════ Unit 9 figures ══════════════════════════

/** A line that adds 2 each step against a curve that doubles each step. */
const linExpFig = (() => {
  const ax = axes({ x: [0, 5.3], y: [0, 34] }, { ticks: { x: [1, 2, 3, 4, 5], y: [8, 16, 24, 32] }, grid: true, pad: 40, xLabel: 'x' });
  let b = title('Add 2, or double?') + ax.body;
  b += ax.curve((x) => 2 * x + 2, SKY) + ax.curve((x) => 2 ** x, AMB);
  for (let x = 0; x <= 5; x++) b += dot(ax.X(x), ax.Y(2 * x + 2), 4, SKY) + dot(ax.X(x), ax.Y(2 ** x), 4, AMB);
  b += text(ax.X(5) - 2, ax.Y(12) + 34, 'add 2 each step', { size: 12, fill: SKY, anchor: 'end' });
  b += text(ax.X(3.7), ax.Y(22), 'double each step', { size: 12, fill: AMB, anchor: 'end' });
  b += text(ax.X(5), ax.Y(12) - 10, '12', { size: 12, fill: SKY }) + text(ax.X(5) + 6, ax.Y(32) + 4, '32', { size: 12, fill: AMB, anchor: 'start' });
  return art('A graph of two patterns from x = 0 to x = 5. A straight line that adds 2 each step reaches 12. A curve that doubles each step starts lower, passes the line at x = 3 and reaches 32', b, 'The doubling curve starts below the line but ends far above it.');
})();

/** 2 → 6 → 18 → 54 with a ×3 arrow between each pair. */
const chainFig = (() => {
  const xs = [30, 125, 220, 315];
  const vals = ['2', '6', '18', '54'];
  let b = title('Each step multiplies by 3', 30);
  xs.forEach((x, i) => {
    b += rect(x, 96, 56, 50, i ? SKY : EMR, soft(i ? SKY : EMR), 2.4, 10);
    b += text(x + 28, 128, vals[i], { size: 20, fill: i ? SKY : EMR });
    b += text(x + 28, 168, `x = ${i}`, { size: 11, op: 0.75 });
    if (i < 3) b += arrow(x + 60, 121, x + 90, 121, AMB, 2.2) + text(x + 75, 110, '×3', { size: 12, fill: AMB });
  });
  b += text(100, 214, 'starts at a = 2', { size: 12, fill: EMR }) + text(290, 214, 'factor b = 3', { size: 12, fill: AMB });
  return art('Four boxes holding 2, 6, 18 and 54 for x = 0, 1, 2 and 3, with an arrow labeled times 3 between each pair. The start value a is 2 and the factor b is 3', b, 'The outputs of y = 2·3^x: start at 2, then multiply by 3 for each step of x.');
})();

/** y = 2^x and y = (1/2)^x through the same point (0, 1). */
const growthDecayFig = (() => {
  const ax = axes({ x: [-3, 3], y: [0, 8.5] }, { ticks: { x: [-2, -1, 1, 2], y: [2, 4, 6, 8] }, grid: true, pad: 40 });
  let b = title('Same start, opposite directions') + ax.body;
  b += ax.curve((x) => 2 ** x, EMR) + ax.curve((x) => 0.5 ** x, ROSE) + dot(ax.X(0), ax.Y(1), 5, INK);
  b += text(338, 62, 'b = 2: growth', { size: 12, fill: EMR, anchor: 'end' });
  b += text(62, 62, 'b = ½: decay', { size: 12, fill: ROSE, anchor: 'start' });
  b += text(218, 172, '(0, 1)', { size: 11, anchor: 'start' });
  return art('Two curves through the point (0, 1). The curve with b = 2 rises to the right. The curve with b = one half falls to the right. They are mirror images across the y-axis', b, 'Both curves pass through (0, 1). One climbs, the other falls.');
})();

/** y = 8·(1/2)^x sinking toward the dashed asymptote y = 0. */
const asymFig = (() => {
  const ax = axes({ x: [0, 6], y: [0, 9] }, { ticks: { x: [1, 2, 3, 4, 5], y: [2, 4, 6, 8] }, grid: true, pad: 40 });
  let b = title('Closer to 0, never there') + ax.body;
  b += line(ax.X(0), ax.Y(0), ax.X(6), ax.Y(0), ROSE, 2.6, '6 5');
  b += ax.curve((x) => 8 * 0.5 ** x, AMB);
  ['8', '4', '2', '1', '0.5'].forEach((s, i) => {
    b += dot(ax.X(i), ax.Y(8 * 0.5 ** i), 4.5, AMB) + text(ax.X(i) + 12, ax.Y(8 * 0.5 ** i) - 8, s, { size: 11, fill: AMB });
  });
  b += text(ax.X(5.3), 206, 'asymptote y = 0', { size: 11, fill: ROSE });
  return art('The decay curve y = 8 times one half to the x, with points at heights 8, 4, 2, 1 and 0.5. It sinks toward a dashed line along y = 0 labeled asymptote', b, 'Each step halves the height, so the curve hugs y = 0 without touching it.');
})();

/** 100% + 8% = 108% and 100% − 15% = 85% as bars. */
const multFig = (() => {
  let b = title('Percent change as one multiplier', 24);
  b += text(40, 56, 'grow by 8%', { size: 12, anchor: 'start' });
  b += rect(40, 64, 250, 30, SKY, soft(SKY), 2.2, 4) + text(165, 84, '100%', { size: 13, fill: SKY });
  b += rect(290, 64, 20, 30, EMR, EMR, 2.2, 4) + text(300, 56, '+8%', { size: 11, fill: EMR });
  b += text(355, 84, '× 1.08', { size: 14, fill: EMR });
  b += text(40, 150, 'drop by 15%', { size: 12, anchor: 'start' });
  b += rect(40, 158, 212.5, 30, SKY, soft(SKY), 2.2, 4) + text(146, 178, '85% kept', { size: 13, fill: SKY });
  b += rect(252.5, 158, 37.5, 30, ROSE, 'none', 2, 4) + text(271, 150, '−15%', { size: 11, fill: ROSE });
  b += line(256, 162, 286, 184, ROSE, 1.6) + line(286, 162, 256, 184, ROSE, 1.6);
  b += text(355, 178, '× 0.85', { size: 14, fill: ROSE });
  b += text(200, 232, 'keep the 1, then add or subtract r', { size: 11, op: 0.75 });
  return art('Two bars. The first is a full 100 percent bar with an extra 8 percent piece, labeled times 1.08. The second is a 100 percent bar with 15 percent crossed off, leaving 85 percent, labeled times 0.85', b, 'Up 8% is 108% of the old amount. Down 15% is 85% of it.');
})();

/** y = 3·2^x with its key points and asymptote. */
const graph32Fig = (() => {
  const ax = axes({ x: [-3, 3], y: [0, 13] }, { ticks: { x: [-2, -1, 1, 2], y: [6, 12] }, grid: true, pad: 40 });
  let b = title('The graph of y = 3·2^x') + ax.body;
  b += line(ax.X(-3), ax.Y(0), ax.X(3), ax.Y(0), ROSE, 2.6, '6 5');
  b += ax.curve((x) => 3 * 2 ** x, AMB);
  for (const [x, y] of [[-1, 1.5], [0, 3], [1, 6], [2, 12]]) b += dot(ax.X(x), ax.Y(y), 5, EMR);
  b += text(150, ax.Y(1.5) - 12, '(−1, 1.5)', { size: 11, fill: EMR });
  b += text(218, 192, '(0, 3)', { size: 11, fill: EMR, anchor: 'start' });
  b += text(ax.X(1) + 10, ax.Y(6) + 12, '(1, 6)', { size: 11, fill: EMR, anchor: 'start' });
  b += text(ax.X(2) - 10, ax.Y(12) + 4, '(2, 12)', { size: 11, fill: EMR, anchor: 'end' });
  b += text(40, 170, 'asymptote y = 0', { size: 11, fill: ROSE, anchor: 'start' });
  return art('The curve y = 3 times 2 to the x passing through the points (−1, 1.5), (0, 3), (1, 6) and (2, 12), flattening onto the dashed asymptote y = 0 on the left', b, 'The y-intercept is a = 3. Each step right doubles the height.');
})();

/** The car's value as three shrinking bars. */
const carBarsFig = (() => {
  const base = 206;
  const hs = [140, 105, 78.75];
  const xs = [60, 175, 290];
  const vals = ['24 000', '18 000', '13 500'];
  const when = ['new', 'after 1 year', 'after 2 years'];
  let b = title('75% of the year before', 24);
  b += line(40, base, 360, base, INK, 1.8, undefined, 0.6);
  xs.forEach((x, i) => {
    b += rect(x, base - hs[i], 50, hs[i], SKY, soft(SKY), 2.4, 4);
    b += text(x + 25, base - hs[i] - 8, vals[i], { size: 12, fill: SKY });
    b += text(x + 25, base + 20, when[i], { size: 11, op: 0.75 });
    if (i < 2) b += arrow(x + 58, 170, x + 108, 170, ROSE, 2.2) + text(x + 83, 160, '× 0.75', { size: 11, fill: ROSE });
  });
  return art('Three bars for the value of a car: 24 000 dollars when new, 18 000 after 1 year and 13 500 after 2 years, with an arrow labeled times 0.75 between each pair', b, 'Each bar is three quarters as tall as the one before.');
})();

/** The same loss as two steps down a staircase. */
const stairFig = (() => {
  let b = title('Two drops, the second one smaller', 24);
  b += line(40, 70, 130, 70, SKY, 3.4) + line(130, 105, 250, 105, SKY, 3.4) + line(250, 131.3, 360, 131.3, SKY, 3.4);
  b += arrow(130, 72, 130, 102, ROSE, 2.2) + arrow(250, 107, 250, 128, ROSE, 2.2);
  b += text(85, 60, '24 000', { size: 12, fill: SKY }) + text(190, 95, '18 000', { size: 12, fill: SKY }) + text(305, 121, '13 500', { size: 12, fill: SKY });
  b += text(124, 96, '−6000', { size: 12, fill: ROSE, anchor: 'end' }) + text(244, 126, '−4500', { size: 12, fill: ROSE, anchor: 'end' });
  b += text(200, 186, '25% of 24 000 = 6000', { size: 12 }) + text(200, 210, '25% of 18 000 = 4500', { size: 12 });
  return art('A staircase going down. The first level is 24 000, a drop of 6000 leads to 18 000, and a smaller drop of 4500 leads to 13 500', b, 'The second loss is a quarter of 18 000, not a quarter of 24 000.');
})();

/** 1000 → 1050 → 1102.50 along a one-year timeline. */
const compoundFig = (() => {
  const xs = [70, 200, 330];
  const vals = ['1000', '1050', '1102.50'];
  const when = ['start', '6 months', '1 year'];
  let b = title('Interest added twice a year', 24);
  b += line(50, 172, 350, 172, INK, 2);
  xs.forEach((x, i) => {
    b += line(x, 164, x, 180, INK, 2) + text(x, 198, when[i], { size: 11, op: 0.75 });
    b += rect(x - 40, 84, 80, 38, i === 2 ? EMR : SKY, soft(i === 2 ? EMR : SKY), 2.4, 8) + text(x, 108, vals[i], { size: 14, fill: i === 2 ? EMR : SKY });
    if (i < 2) b += text(x + 65, 76, '× 1.05', { size: 11, fill: AMB }) + arrow(x + 44, 103, x + 86, 103, AMB, 2.2);
  });
  b += text(135, 150, '+50', { size: 12, fill: AMB }) + text(265, 150, '+52.50', { size: 12, fill: AMB });
  b += text(200, 234, 'the second 5% is taken on 1050', { size: 11, op: 0.75 });
  return art('A timeline of one year with three balances: 1000 at the start, 1050 after 6 months and 1102.50 after 1 year. Each step multiplies by 1.05, adding 50 and then 52.50', b, 'Interest of 5% is added each half year, the second time on a bigger balance.');
})();

/** (1 + 1/n)^n levelling off under the dashed line y = e. */
const eFig = (() => {
  const E = Math.E;
  const ax = axes({ x: [0, 13], y: [1.8, 2.9] }, { ticks: { x: [1, 2, 4, 12], y: [2, 2.5] }, pad: 40, tickText: (v) => String(v), xLabel: 'n' });
  let b = title('The factor (1 + 1/n)^n levels off') + ax.body;
  b += line(ax.X(0), ax.Y(E), ax.X(13), ax.Y(E), ROSE, 2.2, '6 5');
  b += ax.curve((x) => (x > 0.05 ? (1 + 1 / x) ** x : NaN), AMB);
  for (const [x, s] of [[1, '2'], [2, '2.25'], [4, '2.44'], [12, '2.61']] as [number, string][]) {
    const y = (1 + 1 / x) ** x;
    b += dot(ax.X(x), ax.Y(y), 4.5, AMB) + text(ax.X(x) + 8, ax.Y(y) + 16, s, { size: 11, fill: AMB, anchor: 'start' });
  }
  b += text(ax.X(13) - 4, ax.Y(E) - 8, 'e ≈ 2.718', { size: 12, fill: ROSE, anchor: 'end' });
  return art('A curve of the factor 1 plus 1 over n, to the power n. It passes 2 at n = 1, 2.25 at n = 2, 2.44 at n = 4 and 2.61 at n = 12, and flattens under a dashed line at e, about 2.718', b, 'More compounding periods help less and less. The ceiling is e.');
})();

/** 80, 40, 20, 10 mg as halving bars. */
const halfLifeFig = (() => {
  const base = 206;
  const xs = [50, 140, 230, 320];
  const amt = [80, 40, 20, 10];
  let b = title('Half of what is left, every 6 hours', 24);
  b += line(34, base, 386, base, INK, 1.8, undefined, 0.6);
  xs.forEach((x, i) => {
    const h = amt[i] * 1.75;
    b += rect(x, base - h, 50, h, i === 3 ? EMR : VIO, soft(i === 3 ? EMR : VIO), 2.4, 4);
    b += text(x + 25, base - h - 8, `${amt[i]} mg`, { size: 12, fill: i === 3 ? EMR : VIO });
    b += text(x + 25, base + 20, `${6 * i} h`, { size: 11, op: 0.75 });
    if (i < 3) b += text(x + 70, 186, '÷ 2', { size: 11, fill: ROSE }) + arrow(x + 54, 196, x + 86, 196, ROSE, 2);
  });
  return art('Four bars showing the medicine left in the body: 80 mg at 0 hours, 40 mg at 6 hours, 20 mg at 12 hours and 10 mg at 18 hours. Each bar is half the one before', b, 'Three half-lives pass in 18 hours, so the dose is halved three times.');
})();

/** The town's population doubling every 12 years. */
const doublingFig = (() => {
  const ax = axes({ x: [0, 40], y: [0, 44] }, { ticks: { x: [12, 24, 36], y: [10, 20, 30, 40] }, grid: true, pad: 40, xLabel: 'years', yLabel: 'thousands' });
  const f = (x: number) => 5 * 2 ** (x / 12);
  let b = title('Doubling every 12 years') + ax.body + ax.curve(f, AMB);
  for (const [x, s] of [[12, '10 000'], [24, '20 000'], [36, '40 000']] as [number, string][]) {
    b += dot(ax.X(x), ax.Y(f(x)), 5, EMR) + text(ax.X(x) - 8, ax.Y(f(x)) - 6, s, { size: 11, fill: EMR, anchor: 'end' });
  }
  b += dot(ax.X(0), ax.Y(5), 5, EMR) + text(44, ax.Y(5) - 10, '5000', { size: 11, fill: EMR, anchor: 'start' });
  b += circle(ax.X(6), ax.Y(f(6)), 5, ROSE, 'none', 2.4) + text(ax.X(6) + 10, ax.Y(f(6)) + 16, '7071', { size: 11, fill: ROSE, anchor: 'start' });
  return art('A growth curve for a town that starts at 5000 people and doubles every 12 years, with points at 10 000 after 12 years, 20 000 after 24 years and 40 000 after 36 years, and an open point at about 7071 after 6 years', b, 'Three doublings take 36 years. Half a doubling multiplies by √2.');
})();

/** Four cards: growth, decay, percent up, percent down. */
const expSummaryFig = (() => {
  const cards: [number, number, string, string, string][] = [
    [30, 44, 'Growth', 'b > 1', EMR], [210, 44, 'Decay', '0 < b < 1', ROSE],
    [30, 140, 'Up by r', 'b = 1 + r', SKY], [210, 140, 'Down by r', 'b = 1 − r', AMB],
  ];
  let b = title('y = a·b^x at a glance', 26);
  for (const [x, y, h, l, c] of cards) b += rect(x, y, 160, 80, c, soft(c), 2.4, 10) + text(x + 80, y + 32, h, { size: 14, fill: c }) + text(x + 80, y + 58, l, { size: 13 });
  b += text(200, 246, 'start value a, asymptote y = 0', { size: 11, op: 0.75 });
  return art('Four cards. Growth: b greater than 1. Decay: b between 0 and 1. Up by r: b equals 1 plus r. Down by r: b equals 1 minus r. Underneath: start value a, asymptote y = 0', b, 'The factor b tells you everything about the direction and the rate.');
})();

// ══════════════════════════ Unit 10 figures ══════════════════════════

/** 2³ = 8 and log₂ 8 = 3 with matching colours for base, exponent and result. */
const twoFormsFig = (() => {
  let b = title('One fact, two ways to write it', 26);
  b += text(168, 92, '2', { size: 34, fill: SKY }) + text(190, 70, '3', { size: 20, fill: AMB }) + text(216, 90, '=', { size: 28 }) + text(248, 92, '8', { size: 34, fill: EMR });
  b += text(130, 184, 'log', { size: 30 }) + text(168, 194, '2', { size: 17, fill: SKY }) + text(192, 184, '8', { size: 30, fill: EMR }) + text(224, 183, '=', { size: 26 }) + text(254, 184, '3', { size: 30, fill: AMB });
  b += line(168, 104, 168, 176, SKY, 1.8, '4 4', 0.8) + line(200, 76, 252, 156, AMB, 1.8, '4 4', 0.8) + line(244, 102, 196, 156, EMR, 1.8, '4 4', 0.8);
  b += text(332, 88, 'exponential form', { size: 11, op: 0.75 }) + text(332, 182, 'log form', { size: 11, op: 0.75 });
  b += text(100, 238, 'base', { size: 12, fill: SKY }) + text(200, 238, 'exponent', { size: 12, fill: AMB }) + text(300, 238, 'result', { size: 12, fill: EMR });
  return art('The equation 2 to the power 3 equals 8 written above log base 2 of 8 equals 3. Dashed lines join the base 2, the exponent 3 and the result 8 in the two forms', b, 'The log form gives the exponent as the answer.');
})();

/** An exponential machine and the log machine that undoes it. */
const machinesFig = (() => {
  const row = (y: number, a: string, ac: string, rule: string, c: string, cc: string) =>
    rect(40, y - 24, 70, 48, ac, soft(ac), 2.4, 10) + text(75, y + 7, a, { size: 20, fill: ac }) + arrow(116, y, 156, y, INK, 2.2) +
    rect(162, y - 30, 110, 60, VIO, soft(VIO), 2.6, 12) + text(217, y + 5, rule, { size: 12, fill: VIO }) + arrow(278, y, 318, y, INK, 2.2) +
    rect(324, y - 24, 60, 48, cc, soft(cc), 2.4, 10) + text(354, y + 7, c, { size: 20, fill: cc });
  let b = title('The log undoes the power', 22);
  b += text(75, 52, 'exponent', { size: 11, fill: AMB }) + text(354, 52, 'result', { size: 11, fill: EMR });
  b += row(90, '3', AMB, '2 to the power', '8', EMR) + row(180, '8', EMR, 'log base 2', '3', AMB);
  b += text(75, 224, 'result', { size: 11, fill: EMR }) + text(354, 224, 'exponent', { size: 11, fill: AMB });
  return art('Two function machines. The first takes the exponent 3, raises 2 to that power and gives the result 8. The second takes 8, applies log base 2 and gives back the exponent 3', b, 'Feed the output of one machine into the other and you get your input back.');
})();

/** y = 2^x and y = log₂ x mirrored across y = x, drawn at equal scales. */
const mirrorFig = (() => {
  const ox = 110, oy = 196, s = 20;
  const X = (v: number) => ox + s * v;
  const Y = (v: number) => oy - s * v;
  let b = title('Mirror images across y = x');
  b += arrow(X(-2), oy, X(9), oy, INK, 1.8) + arrow(ox, Y(-2.2), ox, Y(8.4), INK, 1.8);
  for (const v of [4, 8]) {
    b += line(X(v), oy - 4, X(v), oy + 4, INK, 1.4) + text(X(v), oy + 16, String(v), { size: 10, op: 0.7 });
    b += line(ox - 4, Y(v), ox + 4, Y(v), INK, 1.4) + text(ox - 8, Y(v) + 4, String(v), { size: 10, op: 0.7, anchor: 'end' });
  }
  b += line(X(-2), Y(-2), X(8.2), Y(8.2), INK, 1.6, '5 5', 0.6);
  let d1 = '', d2 = '';
  for (let i = 0; i <= 80; i++) {
    const t = -2 + (5.05 * i) / 80;
    d1 += `${i ? ' L' : 'M'} ${n1(X(t))} ${n1(Y(2 ** t))}`;
    d2 += `${i ? ' L' : 'M'} ${n1(X(2 ** t))} ${n1(Y(t))}`;
  }
  b += path(d1, AMB, 2.8) + path(d2, SKY, 2.8);
  b += line(X(0), Y(1), X(1), Y(0), EMR, 1.6, '3 3') + line(X(2), Y(4), X(4), Y(2), EMR, 1.6, '3 3');
  b += dot(X(0), Y(1), 4.5, EMR) + dot(X(1), Y(0), 4.5, EMR) + dot(X(2), Y(4), 4.5, EMR) + dot(X(4), Y(2), 4.5, EMR);
  b += text(104, 172, '(0, 1)', { size: 11, fill: EMR, anchor: 'end' }) + text(134, 211, '(1, 0)', { size: 11, fill: EMR, anchor: 'start' });
  b += text(160, 104, '(2, 4)', { size: 11, fill: EMR, anchor: 'start' }) + text(190, 174, '(4, 2)', { size: 11, fill: EMR });
  b += text(182, 50, 'y = 2^x', { size: 12, fill: AMB, anchor: 'start' }) + text(294, 36, 'y = x', { size: 12, op: 0.7, anchor: 'start' }) + text(296, 139, 'y = log₂ x', { size: 12, fill: SKY, anchor: 'start' });
  return art('The curve y = 2 to the x and the curve y = log base 2 of x drawn with the dashed line y = x between them. The points (0, 1) and (1, 0) are joined, and so are (2, 4) and (4, 2), showing each point swapped', b, 'Swap the coordinates of a point on one curve to get a point on the other.');
})();

/** A bar of length 3 joined to a bar of length 2: log₂ 8 + log₂ 4 = log₂ 32. */
const addLogsFig = (() => {
  let b = title('Multiply the numbers, add the logs', 26);
  b += text(200, 64, '8 × 4 = 32', { size: 17 });
  b += rect(75, 96, 150, 36, SKY, soft(SKY), 2.4, 4) + rect(225, 96, 100, 36, AMB, soft(AMB), 2.4, 4);
  for (let i = 1; i < 5; i++) if (i !== 3) b += line(75 + 50 * i, 124, 75 + 50 * i, 132, INK, 1.4, undefined, 0.5);
  b += text(150, 119, 'log₂ 8 = 3', { size: 12, fill: SKY }) + text(275, 119, 'log₂ 4 = 2', { size: 12, fill: AMB });
  b += line(75, 152, 325, 152, EMR, 1.8) + line(75, 146, 75, 158, EMR, 1.8) + line(325, 146, 325, 158, EMR, 1.8);
  b += text(200, 174, 'log₂ 32 = 5', { size: 13, fill: EMR });
  b += text(200, 220, '2³ × 2² = 2⁵, so 3 + 2 = 5', { size: 13 });
  return art('A bar of length 3 labeled log base 2 of 8 joined to a bar of length 2 labeled log base 2 of 4. Together they span length 5, labeled log base 2 of 32. Above: 8 times 4 equals 32', b, 'The exponents 3 and 2 add to 5 when the powers 8 and 4 multiply to 32.');
})();

/** Exponents 0..5 with powers of 2 above them, and 10 sitting at 3.32. */
const betweenFig = (() => {
  const X = (v: number) => 50 + 60 * v;
  let b = title('Where does 10 sit among powers of 2?', 26);
  b += line(36, 150, 364, 150, INK, 2);
  [1, 2, 4, 8, 16, 32].forEach((p, i) => {
    b += line(X(i), 143, X(i), 157, INK, 1.8) + text(X(i), 132, String(p), { size: 13, fill: SKY }) + text(X(i), 174, String(i), { size: 12, fill: AMB });
  });
  b += line(X(3.32), 100, X(3.32), 150, EMR, 2, '4 3') + dot(X(3.32), 150, 5, EMR) + text(X(3.32), 92, '10', { size: 14, fill: EMR }) + text(X(3.32), 192, '3.32', { size: 11, fill: EMR });
  b += text(120, 62, 'top row: powers of 2', { size: 11, fill: SKY }) + text(290, 62, 'bottom row: exponents', { size: 11, fill: AMB });
  b += text(200, 232, 'log₂ 10 = log 10 ÷ log 2 ≈ 3.32', { size: 13, fill: EMR });
  return art('A number line of exponents 0 to 5 with the powers of 2 above them: 1, 2, 4, 8, 16, 32. The number 10 sits between 8 and 16, above the exponent 3.32', b, '10 is between 2³ = 8 and 2⁴ = 16, so its log is between 3 and 4.');
})();

/** The powers of 3 as a staircase up to 81. */
const ladderFig = (() => {
  const lab = ['3¹ = 3', '3² = 9', '3³ = 27', '3⁴ = 81'];
  let b = title('Climb the powers of 3');
  for (let i = 1; i <= 4; i++) {
    const x = 40 + 80 * (i - 1);
    const c = i === 4 ? EMR : SKY;
    b += rect(x, 200 - 36 * i, 80, 36 * i, c, soft(c), 2.2, 2);
    b += text(x + 40, 200 - 36 * i - 8, lab[i - 1], { size: 12, fill: c });
    b += text(x + 40, 218, String(i), { size: 12, fill: AMB });
  }
  b += text(200, 242, 'exponent', { size: 11, fill: AMB });
  return art('A staircase of four steps labeled 3 to the 1 equals 3, 3 squared equals 9, 3 cubed equals 27 and 3 to the 4 equals 81. The exponents 1 to 4 run along the bottom and the top step is highlighted', b, 'It takes 4 steps to reach 81, so log₃ 81 = 4.');
})();

/** Exponents −3..3 under the powers of 2 from 1/8 to 8. */
const powersLineFig = (() => {
  const X = (v: number) => 200 + 50 * v;
  const vals = ['1/8', '1/4', '1/2', '1', '2', '4', '8'];
  let b = title('Powers of 2 on both sides of 1', 26);
  b += line(30, 150, 370, 150, INK, 2);
  for (let v = -3; v <= 3; v++) {
    b += line(X(v), 143, X(v), 157, INK, 1.8) + text(X(v), 128, vals[v + 3], { size: 13, fill: v < 0 ? ROSE : v > 0 ? EMR : INK }) + text(X(v), 176, String(v).replace('-', '−'), { size: 12, fill: AMB });
  }
  b += circle(X(-3), 150, 8, ROSE, 'none', 2.4);
  b += text(110, 84, 'less than 1: negative log', { size: 11, fill: ROSE }) + text(300, 84, 'more than 1: positive', { size: 11, fill: EMR });
  b += line(200, 70, 200, 104, INK, 1.4, '4 4', 0.5);
  b += text(200, 226, 'log₂ (1/8) = −3', { size: 14, fill: ROSE });
  return art('A number line of exponents from −3 to 3 with the powers of 2 above them: one eighth, one quarter, one half, 1, 2, 4 and 8. The exponent −3 under one eighth is circled', b, 'Each step left divides by 2. Three steps left of 1 is 1/8.');
})();

/** y = log₂(x − 1) with its asymptote x = 1. */
const shiftedLogFig = (() => {
  const ax = axes({ x: [0, 9.5], y: [-3, 3.5] }, { ticks: { x: [4, 6, 8], y: [-2, -1, 1, 2, 3] }, grid: true, pad: 30 });
  let b = title('Shifted 1 unit to the right') + ax.body;
  b += line(ax.X(1), ax.Y(-3), ax.X(1), ax.Y(3.5), ROSE, 2.2, '6 5');
  b += ax.curve((x) => (x > 1 ? Math.log2(x - 1) : NaN), SKY);
  for (const [x, y] of [[2, 0], [3, 1], [5, 2]]) b += dot(ax.X(x), ax.Y(y), 5, EMR);
  b += text(117, 152, '(2, 0)', { size: 11, fill: EMR, anchor: 'start' }) + text(ax.X(3), ax.Y(1) - 12, '(3, 1)', { size: 11, fill: EMR }) + text(ax.X(5), ax.Y(2) - 12, '(5, 2)', { size: 11, fill: EMR });
  b += text(ax.X(1) + 6, 44, 'x = 1', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(390, 104, 'y = log₂(x − 1)', { size: 12, fill: SKY, anchor: 'end' });
  return art('The curve y = log base 2 of x minus 1. It has a dashed vertical asymptote at x = 1, crosses the x-axis at (2, 0) and passes through (3, 1) and (5, 2)', b, 'The curve lives only to the right of the asymptote x = 1.');
})();

/** 2 log₆ 2 + log₆ 9 condensed in two moves. */
const condenseFig = (() => {
  let b = title('Two properties, one answer', 22);
  b += rect(100, 40, 200, 40, SKY, soft(SKY), 2.4, 10) + text(200, 65, '2 log₆ 2 + log₆ 9', { size: 14, fill: SKY });
  b += arrow(200, 84, 200, 104, INK, 2.2) + text(214, 99, 'power property', { size: 11, op: 0.75, anchor: 'start' });
  b += rect(100, 108, 200, 40, VIO, soft(VIO), 2.4, 10) + text(200, 133, 'log₆ 4 + log₆ 9', { size: 14, fill: VIO });
  b += arrow(200, 152, 200, 172, INK, 2.2) + text(214, 167, 'product property', { size: 11, op: 0.75, anchor: 'start' });
  b += rect(100, 176, 200, 40, EMR, soft(EMR), 2.4, 10) + text(200, 201, 'log₆ 36 = 2', { size: 14, fill: EMR });
  b += text(200, 242, 'because 6² = 36', { size: 11, op: 0.75 });
  return art('Three boxes joined by arrows. The first holds 2 log base 6 of 2 plus log base 6 of 9. The power property turns it into log base 6 of 4 plus log base 6 of 9. The product property turns that into log base 6 of 36, which equals 2', b, 'Move the 2 up as an exponent, then multiply 4 by 9.');
})();

/** y = 2^x crossing the height 10 at x ≈ 3.32. */
const crossFig = (() => {
  const ax = axes({ x: [0, 4.5], y: [0, 17] }, { ticks: { x: [1, 2, 3, 4], y: [4, 8, 12, 16] }, grid: true, pad: 40 });
  const xs = Math.log2(10);
  let b = title('Where 2^x reaches 10') + ax.body;
  b += line(ax.X(0), ax.Y(10), ax.X(xs), ax.Y(10), SKY, 2, '6 5') + line(ax.X(xs), ax.Y(10), ax.X(xs), ax.Y(0), EMR, 2, '6 5');
  b += ax.curve((x) => 2 ** x, AMB) + dot(ax.X(3), ax.Y(8), 4.5, AMB) + dot(ax.X(4), ax.Y(16), 4.5, AMB) + dot(ax.X(xs), ax.Y(10), 5.5, EMR);
  b += text(44, ax.Y(10) - 6, 'y = 10', { size: 11, fill: SKY, anchor: 'start' });
  b += text(ax.X(xs) + 6, 214, 'x ≈ 3.32', { size: 11, fill: EMR, anchor: 'start' });
  b += text(258, 132, '(3, 8)', { size: 11, fill: AMB, anchor: 'end' }) + text(335, 50, '(4, 16)', { size: 11, fill: AMB, anchor: 'end' });
  return art('The curve y = 2 to the x with the points (3, 8) and (4, 16) marked. A dashed line at height 10 meets the curve between them, and a dashed line drops from there to x is about 3.32 on the x-axis', b, 'The solution is the x-value where the curve reaches height 10.');
})();

/** A number line with the allowed region x > 2, the rejected −2 and the solution 4. */
const domainFig = (() => {
  const X = (v: number) => 60 + (v + 3) * 32;
  let b = title('Test the candidates against the domain', 26);
  b += band(X(2), 120, 370 - X(2), 40, EMR);
  b += arrow(40, 140, 372, 140, INK, 2) + arrow(372, 140, 40, 140, INK, 2);
  for (let v = -3; v <= 6; v++) b += line(X(v), 134, X(v), 146, INK, 1.6) + text(X(v), 176, String(v).replace('-', '−'), { size: 11, op: 0.75 });
  b += circle(X(2), 140, 6, EMR, '#fff', 2.4) + dot(X(4), 140, 6.5, EMR);
  b += line(X(-2) - 7, 133, X(-2) + 7, 147, ROSE, 3) + line(X(-2) + 7, 133, X(-2) - 7, 147, ROSE, 3);
  b += text(X(-2), 106, 'x = −2 rejected', { size: 11, fill: ROSE }) + text(X(4), 106, 'x = 4 works', { size: 11, fill: EMR });
  b += text(290, 204, 'allowed: x > 2', { size: 12, fill: EMR });
  b += text(200, 236, 'log₂ x needs x > 0, log₂(x − 2) needs x > 2', { size: 11, op: 0.75 });
  return art('A number line from −3 to 6. The region to the right of 2 is shaded as the allowed values. The candidate x = −2 is crossed out, and the candidate x = 4 is marked as working', b, 'Only x = 4 lies in the region where both logs exist.');
})();

/** 1.06^t reaching 2 at about 11.9 years. */
const doubleMoneyFig = (() => {
  const ax = axes({ x: [0, 14], y: [0.8, 2.3] }, { ticks: { x: [2, 4, 6, 8, 10, 12], y: [1, 1.5, 2] }, grid: true, pad: 40, tickText: (v) => String(v), xLabel: 'years' });
  const ts = Math.log(2) / Math.log(1.06);
  let b = title('Growth factor 1.06^t') + ax.body;
  b += line(ax.X(0), ax.Y(2), ax.X(ts), ax.Y(2), SKY, 2, '6 5') + line(ax.X(ts), ax.Y(2), ax.X(ts), ax.Y(0.8), EMR, 2, '6 5');
  b += ax.curve((x) => 1.06 ** x, AMB) + dot(ax.X(ts), ax.Y(2), 5.5, EMR) + dot(ax.X(0), ax.Y(1), 4.5, AMB);
  b += text(44, ax.Y(2) - 6, 'double', { size: 11, fill: SKY, anchor: 'start' });
  b += text(44, 218, 'start = 1', { size: 11, fill: AMB, anchor: 'start' });
  b += text(ax.X(ts) - 6, 214, 't ≈ 11.9', { size: 11, fill: EMR, anchor: 'end' });
  return art('The curve of 1.06 to the power t, starting at 1 and rising slowly. A dashed line at height 2 meets it, and a dashed line drops from that point to t is about 11.9 years', b, 'The balance doubles when the growth factor reaches 2.');
})();

/** Four cards: meaning, graph, rules, solving. */
const logSummaryFig = (() => {
  const cards: [number, number, string, string, string][] = [
    [30, 44, 'Meaning', 'the exponent on b', VIO], [210, 44, 'Graph', '(1, 0), x > 0', SKY],
    [30, 140, 'Rules', '× to +, ÷ to −', AMB], [210, 140, 'Solve', 'check inputs > 0', EMR],
  ];
  let b = title('Logarithms at a glance', 26);
  for (const [x, y, h, l, c] of cards) b += rect(x, y, 160, 80, c, soft(c), 2.4, 10) + text(x + 80, y + 32, h, { size: 14, fill: c }) + text(x + 80, y + 58, l, { size: 13 });
  b += text(200, 246, 'log_b x = y means b^y = x', { size: 12, op: 0.8 });
  return art('Four cards. Meaning: the exponent on b. Graph: through (1, 0), with x greater than 0. Rules: times becomes plus, divide becomes minus. Solve: check that inputs are greater than 0', b, 'Every log fact comes from reading an exponential fact backward.');
})();

// ══════════════════════════ Unit 9 deck ══════════════════════════

const U9: LessonSlide[] = [
  {
    kind: 'objective', head: 'Growth that multiplies',
    body: 'A linear pattern adds the same amount each step. An exponential pattern multiplies by the same factor each step. In this unit you will write, graph and use functions of the form y = a·b^x.',
    art: linExpFig,
  },
  {
    kind: 'concept', head: 'The exponential function',
    body: 'In y = a·b^x the input x sits in the exponent. The number a is the starting value, because b^0 = 1. The number b is the factor you multiply by each time x goes up by 1.',
    formula: {
      tex: R`y = a \cdot b^{x}`,
      note: 'Start at a, then multiply by b once for every step of x.',
      parts: [
        { sym: 'a', means: 'the starting value, the output when x = 0', tone: 'ok' },
        { sym: 'b', means: 'the factor for one step, positive and not 1', tone: 'accent' },
        { sym: 'x', means: 'the input, which counts the steps', tone: 'plain' },
      ],
    },
    art: chainFig,
    why: 'Raising x by 1 puts one more factor of b into the product, since b^(x+1) = b^x · b. So each step multiplies the output by b, no matter where you are on the graph. At x = 0 there are no factors of b at all, which leaves just a.',
    alt: { title: 'See it as repeated multiplication', text: 'Write out the first few outputs of y = 2·3^x without exponents: 2, then 2×3, then 2×3×3, then 2×3×3×3. The exponent only counts how many threes have been multiplied on. A table where each row is the row above times the same number is always an exponential function.' },
  },
  {
    kind: 'concept', head: 'Growth or decay: look at b',
    body: 'If b is greater than 1, each step makes the output bigger. This is exponential growth. If b is between 0 and 1, each step makes the output smaller. This is exponential decay.',
    compare: {
      cols: [
        { title: 'Growth: b > 1', tex: R`y = 2^{x}`, lines: ['Outputs 1, 2, 4, 8', 'Rises faster and faster'], tone: 'ok' },
        { title: 'Decay: 0 < b < 1', tex: R`y = \left(\tfrac{1}{2}\right)^{x}`, lines: ['Outputs 1, ½, ¼, ⅛', 'Falls, then levels off'], tone: 'warn' },
      ],
    },
    art: growthDecayFig,
    why: 'Multiplying a positive number by something bigger than 1 makes it larger, and multiplying by something between 0 and 1 makes it smaller. Doing the same multiplication again and again keeps pushing the output in that one direction. We keep b positive and not equal to 1, because b = 1 would give a flat line.',
    alt: { title: 'A mirror image', text: 'The graph of y = (½)^x is the graph of y = 2^x flipped across the y-axis. That is because (½)^x equals 2^(−x). Walking left on a growth curve looks exactly like walking right on a decay curve. Both pass through the point (0, 1).' },
  },
  {
    kind: 'concept', head: 'The asymptote',
    body: 'Halve a number again and again and it gets close to 0 but never reaches it. So the graph of y = a·b^x hugs the line y = 0 without touching it. That line is the horizontal asymptote. Adding a constant k to the function moves the asymptote up to y = k.',
    table: { head: ['x', '8·(½)^x'], rows: [['0', '8'], ['1', '4'], ['2', '2'], ['3', '1'], ['4', '0.5']], note: 'Each output is half the one before. None of them is 0.' },
    art: asymFig,
    why: 'A positive number times a positive factor is still positive, so no output can ever be 0 or below. Yet each step cuts the distance to 0 by the same fraction, so that distance can be made as small as you like. Close forever, but never there, is exactly what an asymptote means.',
    alt: { title: 'Walk a growth curve backward', text: 'A growth curve has the same asymptote. Follow y = 2^x to the left: 1, then one half, one quarter, one eighth. Going left divides by 2 each step, so the curve flattens onto the x-axis on its left side. Decay curves flatten on the right, growth curves on the left.' },
  },
  {
    kind: 'concept', head: 'Percent change is a multiplier',
    body: 'To grow by 8 percent, keep the whole 100 percent and add 8 percent more. That is 108 percent, so multiply by 1.08. To drop by 15 percent, keep 85 percent, so multiply by 0.85.',
    formula: {
      tex: R`b = 1 + r \quad\text{(growth)} \qquad b = 1 - r \quad\text{(decay)}`,
      note: 'After x periods the amount is a(1 + r)^x or a(1 − r)^x.',
      parts: [
        { sym: 'r', means: 'the percent change written as a decimal', tone: 'accent' },
        { sym: '1', means: 'the whole amount you had, 100 percent', tone: 'plain' },
        { sym: 'b', means: 'the factor you multiply by each period', tone: 'ok' },
      ],
    },
    art: multFig,
    why: 'Growing by r means new = old + r × old. Factoring out the old amount gives old × (1 + r). So adding a percent of something is the same as one multiplication, and repeating it for x periods gives the factor (1 + r) raised to the power x.',
    alt: { title: 'Think in hundredths', text: 'Picture 100 small squares. Growth of 8 percent adds 8 more squares, so you now hold 108 squares for every 100 you had, a ratio of 1.08. A drop of 15 percent removes 15 squares and leaves 85 for every 100, a ratio of 0.85.' },
  },
  {
    kind: 'example', head: 'Write the rule from a table',
    body: 'A table gives the outputs 5, 10, 20, 40 for x = 0, 1, 2, 3. Write the function, then find y when x = 6.',
    table: { head: ['x', 'y'], rows: [['0', '5'], ['1', '10'], ['2', '20'], ['3', '40']], note: 'Each output is double the one before.' },
    steps: {
      steps: [
        { tex: R`a = 5`, text: 'The starting value a is the output at x = 0, which the table shows is 5.' },
        { tex: R`b = \frac{10}{5} = 2`, text: 'Divide any output by the one before it to find the factor b, which here is 2.' },
        { tex: R`y = 5 \cdot 2^{x}`, text: 'Put a and b into the form y = a·b^x to get the rule for the table.' },
        { tex: R`y = 5 \cdot 2^{6} = 5 \cdot 64 = 320`, text: 'Substitute x = 6, work out the power first, and then multiply the result by 5.' },
      ],
      answer: R`y = 5 \cdot 2^{x}, \qquad y(6) = 320`,
    },
    alt: { title: 'Keep doubling the table', text: 'Skip the formula and extend the pattern. Each output is double the last, so continue 40, 80, 160, 320. Count the steps carefully: 40 belongs to x = 3, so 80 is x = 4, 160 is x = 5 and 320 is x = 6. Same answer, and it checks the rule.' },
  },
  {
    kind: 'example', head: 'Graph y = 3·2^x',
    body: 'Plot a few points, then draw a smooth curve through them. Mark the y-intercept and the asymptote.',
    steps: {
      steps: [
        { tex: R`x = 0:\ y = 3 \cdot 2^{0} = 3`, text: 'At x = 0 the power equals 1, so the y-intercept is the starting value 3.' },
        { tex: R`x = 1:\ y = 6 \qquad x = 2:\ y = 12`, text: 'Each step to the right multiplies the output by the factor 2, so the curve climbs.' },
        { tex: R`x = -1:\ y = 3 \cdot 2^{-1} = 1.5`, text: 'Each step to the left divides by 2, so the outputs shrink toward 0.' },
        { tex: R`y = 0`, text: 'The outputs never reach 0, so the x-axis is the horizontal asymptote of the graph.' },
      ],
      answer: R`\text{through } (0, 3),\ (1, 6),\ (2, 12); \text{ asymptote } y = 0`,
    },
    art: graph32Fig,
    alt: { title: 'Stretch the parent graph', text: 'Start from the graph of y = 2^x, which passes through (0, 1), (1, 2) and (2, 4). Multiplying by 3 stretches every point three times as far from the x-axis, giving (0, 3), (1, 6) and (2, 12). The asymptote stays at y = 0 because 3 times 0 is still 0.' },
  },
  {
    kind: 'example', head: 'A car loses value',
    body: 'A car costs 24 000 dollars and loses 25 percent of its value each year. What is it worth after 2 years?',
    steps: {
      steps: [
        { tex: R`b = 1 - 0.25 = 0.75`, text: 'Losing 25 percent means keeping 75 percent, so the yearly factor is 0.75.' },
        { tex: R`V = 24\,000 \cdot 0.75^{t}`, text: 'The starting value is 24 000, so that number is a in the function.' },
        { tex: R`0.75^{2} = 0.5625`, text: 'Two years means two factors of 0.75, so square the factor before anything else.' },
        { tex: R`24\,000 \times 0.5625 = 13\,500`, text: 'Multiply the starting value by 0.5625 to get the value after two years.' },
      ],
      answer: R`13\,500 \text{ dollars}`,
    },
    art: carBarsFig,
    alt: { title: 'Use fractions instead', text: 'The factor 0.75 is three quarters. Three quarters of 24 000 is 18 000, and three quarters of 18 000 is 13 500. Working with quarters avoids decimals altogether: divide by 4, then multiply by 3, once for each year.' },
  },
  {
    kind: 'example', head: 'Another way: take off 25 percent each year',
    body: 'You can also subtract the loss one year at a time. The loss is 25 percent of the value at the start of that year, so the second loss is smaller than the first.',
    steps: {
      steps: [
        { tex: R`0.25 \times 24\,000 = 6000`, text: 'In year one the car loses a quarter of 24 000, which is 6000 dollars.' },
        { tex: R`24\,000 - 6000 = 18\,000`, text: 'Subtract the loss to get the value at the end of the first year.' },
        { tex: R`0.25 \times 18\,000 = 4500`, text: 'In year two the loss is a quarter of the new value, not of the old one.' },
        { tex: R`18\,000 - 4500 = 13\,500`, text: 'Subtract again to reach the same value the formula gave, 13 500 dollars.' },
      ],
      answer: R`13\,500 \text{ dollars}`,
    },
    art: stairFig,
    alt: { title: 'Why not subtract 50 percent?', text: 'Two losses of 25 percent do not make a loss of 50 percent. Half of 24 000 is 12 000, which is too low. The second loss is taken from a smaller amount, so in total the car loses 43.75 percent, and keeps 56.25 percent, of its first value.' },
  },
  {
    kind: 'example', head: 'Compound interest',
    body: 'You put 1000 dollars in an account that pays 10 percent a year, compounded twice a year. Each half year the bank adds half of the yearly rate. What is the balance after 1 year?',
    formula: {
      tex: R`A = P\left(1 + \frac{r}{n}\right)^{nt}`,
      note: 'The rate is shared over n periods a year, and there are nt periods in all.',
      parts: [
        { sym: 'P', means: 'the principal, the amount you start with', tone: 'ok' },
        { sym: 'r', means: 'the yearly interest rate as a decimal', tone: 'accent' },
        { sym: 'n', means: 'how many times a year interest is added', tone: 'warn' },
        { sym: 't', means: 'the number of years', tone: 'plain' },
      ],
    },
    steps: {
      steps: [
        { tex: R`\frac{r}{n} = \frac{0.10}{2} = 0.05`, text: 'The yearly rate is shared over 2 periods, so each period pays 5 percent.' },
        { tex: R`nt = 2 \cdot 1 = 2`, text: 'There are 2 periods a year for 1 year, so the factor is used twice.' },
        { tex: R`A = 1000(1.05)^{2}`, text: 'Substitute the principal, the factor for one period and the number of periods.' },
        { tex: R`A = 1000 \times 1.1025 = 1102.50`, text: 'Square 1.05 first, then multiply by the principal to get the balance.' },
      ],
      answer: R`A = 1102.50 \text{ dollars}`,
    },
    art: compoundFig,
    alt: { title: 'Follow the money', text: 'After six months the bank adds 5 percent of 1000, which is 50, making 1050. After the next six months it adds 5 percent of 1050, which is 52.50, making 1102.50. The extra 2.50 over simple interest is interest earned on the first 50 of interest.' },
  },
  {
    kind: 'example', head: 'The number e and continuous growth',
    body: 'At a rate of 100 percent, compound more and more often and the yearly factor (1 + 1/n)^n creeps up toward a fixed number, e ≈ 2.718. When interest is added every instant, the formula is A = Pe^(rt). Find the balance when 500 dollars grows at 4 percent, compounded continuously, for 25 years.',
    formula: {
      tex: R`A = Pe^{rt}`,
      note: 'Continuous growth: interest is added at every instant.',
      parts: [
        { sym: 'e', means: 'a constant, about 2.718, that (1 + 1/n)^n approaches', tone: 'accent' },
        { sym: 'P', means: 'the starting amount', tone: 'ok' },
        { sym: 'r', means: 'the yearly rate as a decimal', tone: 'warn' },
        { sym: 't', means: 'the time in years', tone: 'plain' },
      ],
    },
    table: { head: ['n, times a year', '(1 + 1/n)^n'], rows: [['1', '2'], ['2', '2.25'], ['12', '2.613'], ['365', '2.7146'], ['every instant', 'e = 2.71828...']], mark: 4 },
    steps: {
      steps: [
        { tex: R`rt = 0.04 \times 25 = 1`, text: 'Multiply the rate by the time to find the exponent that sits on e.' },
        { tex: R`A = 500e^{1}`, text: 'Substitute the principal 500 and the exponent 1 into the continuous growth formula.' },
        { tex: R`A \approx 500 \times 2.71828 = 1359.14`, text: 'Use the e key on a calculator, or the value 2.71828, and multiply by 500.' },
      ],
      answer: R`A \approx 1359.14 \text{ dollars}`,
    },
    art: eFig,
    alt: { title: 'Compare with yearly compounding', text: 'Compounded once a year, the balance would be 500 times 1.04 to the power 25, about 1332.92. Continuous compounding gives about 1359.14. Adding interest every instant instead of once a year earns only about 26 dollars more over 25 years. The number e sets a ceiling on what faster compounding can do.' },
  },
  {
    kind: 'example', head: 'Half-life',
    body: 'A dose of 80 mg of medicine has a half-life of 6 hours. That means half of what is left leaves the body every 6 hours. How much is left after 18 hours?',
    formula: {
      tex: R`A = A_0 \left(\tfrac{1}{2}\right)^{t/h}`,
      note: 'For a doubling time d, use the factor 2 and the exponent t/d.',
      parts: [
        { sym: 'A_0', means: 'the amount at the start', tone: 'ok' },
        { sym: 'h', means: 'the half-life, the time for one halving', tone: 'accent' },
        { sym: 't', means: 'the time that has passed', tone: 'plain' },
      ],
    },
    steps: {
      steps: [
        { tex: R`\frac{t}{h} = \frac{18}{6} = 3`, text: 'Divide the time by the half-life to count how many halvings happen.' },
        { tex: R`A = 80\left(\tfrac{1}{2}\right)^{3}`, text: 'Each halving is one factor of one half, so use that factor three times.' },
        { tex: R`A = 80 \cdot \tfrac{1}{8} = 10`, text: 'One half cubed is one eighth, and one eighth of 80 is 10.' },
      ],
      answer: R`10 \text{ mg}`,
    },
    art: halfLifeFig,
    alt: { title: 'Halve it three times', text: 'List the amounts at each half-life. At 0 hours there are 80 mg, at 6 hours 40 mg, at 12 hours 20 mg and at 18 hours 10 mg. A short list like this is quick when the time is a whole number of half-lives.' },
  },
  {
    kind: 'protip', head: 'Test a table by dividing',
    body: 'Not sure if a table is linear or exponential? Subtract neighbors and divide neighbors. Equal differences mean linear. Equal ratios mean exponential, and the ratio is b.',
    compare: {
      cols: [
        { title: 'Linear', tex: R`3,\ 7,\ 11,\ 15`, lines: ['Differences: 4, 4, 4', 'y = 4x + 3'], tone: 'plain' },
        { title: 'Exponential', tex: R`3,\ 6,\ 12,\ 24`, lines: ['Ratios: 2, 2, 2', 'y = 3·2^x'], tone: 'accent' },
      ],
      note: 'Both tables start at 3 when x = 0.',
    },
  },
  {
    kind: 'trap', head: 'The multiplier is not the percent',
    body: 'Growth of 8 percent is not times 0.08, and it is not times 1.8. Times 0.08 gives only the growth, not the new amount. Keep the whole 1 and add 0.08 to get 1.08.',
    compare: {
      cols: [
        { title: 'Wrong', tex: R`500 \times 0.08 = 40`, lines: ['This is only the increase', 'It is not the new amount'], tone: 'bad' },
        { title: 'Right', tex: R`500 \times 1.08 = 540`, lines: ['100% + 8% = 108%', 'The new amount'], tone: 'ok' },
      ],
      note: 'For a loss of 8 percent the factor is 1 − 0.08 = 0.92.',
    },
  },
  {
    kind: 'challenge', head: 'A town that doubles',
    body: 'A town of 5000 people doubles every 12 years. Find its population after 6 years, and find when it reaches 40 000.',
    steps: {
      steps: [
        { tex: R`P = 5000 \cdot 2^{t/12}`, text: 'One doubling takes 12 years, so the exponent t ÷ 12 counts the doublings so far.' },
        { tex: R`P(6) = 5000 \cdot 2^{1/2} = 5000\sqrt{2} \approx 7071`, text: 'Six years is half a doubling, and the power one half means a square root.' },
        { tex: R`\frac{40\,000}{5000} = 8 = 2^{3}`, text: 'To reach 40 000 the town must grow by a factor of 8, which is three doublings.' },
        { tex: R`\frac{t}{12} = 3 \ \Rightarrow\ t = 36`, text: 'Three doublings of 12 years each take 36 years from the start.' },
      ],
      answer: R`\approx 7071 \text{ people after 6 years; } 40\,000 \text{ after 36 years}`,
    },
    art: doublingFig,
  },
  {
    kind: 'summary', head: 'Exponential functions in one page',
    body: 'y = a·b^x starts at a and multiplies by b each step. b > 1 is growth, 0 < b < 1 is decay, and y = 0 is the asymptote. A percent change r gives b = 1 + r or 1 − r. Compound interest uses (1 + r/n)^(nt), continuous growth uses e^(rt), and half-life uses (½)^(t/h).',
    art: expSummaryFig,
  },
];

// ══════════════════════════ Unit 10 deck ══════════════════════════

const U10: LessonSlide[] = [
  {
    kind: 'objective', head: 'A logarithm is an exponent',
    body: 'An exponential function takes an exponent and gives a result. A logarithm runs the other way: it takes the result and gives back the exponent. In this unit you will evaluate logs, graph them, use their properties and solve equations.',
    art: twoFormsFig,
  },
  {
    kind: 'concept', head: 'The exponent question',
    body: 'log_b x asks: b to what power gives x? So log₂ 8 = 3, because 2³ = 8. The two statements say the same thing in different forms.',
    formula: {
      tex: R`\log_b x = y \iff b^{y} = x`,
      note: 'Read log_b x as "the power of b that gives x".',
      parts: [
        { sym: 'b', means: 'the base, a positive number other than 1', tone: 'accent' },
        { sym: 'x', means: 'the result, which must be positive', tone: 'ok' },
        { sym: 'y', means: 'the exponent, which is the value of the log', tone: 'warn' },
      ],
    },
    art: machinesFig,
    why: 'The function b^x never gives the same output for two different inputs, so each positive result comes from exactly one exponent. That lets us run the function backward. The logarithm is the name for that backward run, which is why it undoes the exponential and the exponential undoes it.',
    alt: { title: 'Count the multiplications', text: 'Start at 1 and keep multiplying by the base until you reach the number. To reach 8 with base 2 you multiply three times: 2, 4, 8. So the log is 3. For numbers between the powers, the log falls between whole numbers.' },
  },
  {
    kind: 'concept', head: 'The graph of a log function',
    body: 'Swap x and y in every point of y = 2^x and you get the graph of y = log₂ x. It is the mirror image across the line y = x. It crosses the x-axis at (1, 0), has the vertical asymptote x = 0, and only exists for x > 0.',
    compare: {
      cols: [
        { title: 'Exponential', tex: R`y = 2^{x}`, lines: ['Through (0, 1)', 'Asymptote y = 0', 'Domain: all x', 'Range: y > 0'], tone: 'warn' },
        { title: 'Logarithm', tex: R`y = \log_2 x`, lines: ['Through (1, 0)', 'Asymptote x = 0', 'Domain: x > 0', 'Range: all y'], tone: 'accent' },
      ],
    },
    art: mirrorFig,
    why: 'An inverse function swaps the roles of input and output, so the point (a, c) on one graph becomes (c, a) on the other. The exponential only produces positive outputs, so the log only accepts positive inputs. The horizontal asymptote y = 0 turns into the vertical asymptote x = 0 under the same swap.',
    alt: { title: 'Build it from a table', text: 'Choose x values that are powers of 2 so the logs are whole numbers. For x equal to one half, 1, 2, 4 and 8 the outputs are negative 1, 0, 1, 2 and 3. Plot those five points. The curve climbs slowly on the right and dives beside the y-axis on the left.' },
  },
  {
    kind: 'concept', head: 'Three properties of logs',
    body: 'Logs are exponents, so they follow the exponent rules. Multiplying numbers adds their logs. Dividing subtracts their logs. A power comes out in front as a multiplier.',
    formula: {
      tex: R`\begin{aligned}\log_b (MN) &= \log_b M + \log_b N\\ \log_b \tfrac{M}{N} &= \log_b M - \log_b N\\ \log_b M^{p} &= p\,\log_b M\end{aligned}`,
      note: 'Product, quotient and power. Every log must have the same base.',
      parts: [
        { sym: 'M', means: 'a positive number inside the log', tone: 'ok' },
        { sym: 'N', means: 'a second positive number inside the log', tone: 'ok' },
        { sym: 'p', means: 'any real exponent on M', tone: 'accent' },
      ],
    },
    art: addLogsFig,
    why: 'Write M = b^m and N = b^n. Then MN = b^(m+n), so the exponent that gives MN is m + n, the sum of the two logs. Dividing gives b^(m−n), and raising M to the power p gives b^(mp). Each log property is an exponent rule read from the exponent side.',
    alt: { title: 'Check with powers of 2', text: 'Test each rule with numbers you know. The log base 2 of 8 is 3 and of 4 is 2. Their product 32 has log 5, which is 3 plus 2. Their quotient 2 has log 1, which is 3 minus 2. And 8 squared is 64, with log 6, which is 2 times 3.' },
  },
  {
    kind: 'concept', head: 'Change of base',
    body: 'A calculator has two log keys: log means base 10 and ln means base e. For any other base, divide two logs. For example, log₂ 10 = log 10 ÷ log 2 ≈ 3.32.',
    formula: {
      tex: R`\log_b x = \frac{\log x}{\log b} = \frac{\ln x}{\ln b}`,
      note: 'Top and bottom must use the same base.',
      parts: [
        { sym: R`\log`, means: 'the common log, which has base 10', tone: 'accent' },
        { sym: R`\ln`, means: 'the natural log, which has base e', tone: 'ok' },
        { sym: 'b', means: 'the base you were asked about', tone: 'warn' },
      ],
    },
    art: betweenFig,
    why: 'Let y = log_b x, so b^y = x. Take the base 10 log of both sides and use the power property: y · log b = log x. Dividing by log b gives y = log x ÷ log b. Any base works on the right, as long as the top and bottom use the same one.',
    alt: { title: 'Estimate before you divide', text: 'Trap the answer between whole numbers first. Since 2 cubed is 8 and 2 to the fourth is 16, and 10 lies between them, the log base 2 of 10 must be between 3 and 4, and closer to 3. A calculator answer of 3.32 fits. An answer like 5 would signal a slip.' },
  },
  {
    kind: 'example', head: 'Evaluate log₃ 81',
    body: 'Turn the log into its question: 3 to what power gives 81? Then climb the powers of 3 until you get there.',
    steps: {
      steps: [
        { tex: R`\log_3 81 = y`, text: 'Give the unknown exponent a name so that you can write an equation.' },
        { tex: R`3^{y} = 81`, text: 'Rewrite the log statement in exponential form, with base 3 and result 81.' },
        { tex: R`81 = 3^{4}`, text: 'Climb the powers of 3, which are 3, 9, 27 and then 81.' },
        { tex: R`y = 4`, text: 'The bases match, so the exponents must be equal, and y is 4.' },
      ],
      answer: R`\log_3 81 = 4`,
    },
    art: ladderFig,
    alt: { title: 'Split 81 into a product', text: 'Use the product property. Since 81 is 9 times 9, its log is the log of 9 plus the log of 9. In base 3 each of those is 2, because 3 squared is 9. Adding gives 2 plus 2, which is 4.' },
  },
  {
    kind: 'example', head: 'A log can be negative',
    body: 'Evaluate log₂ (1/8). The input is less than 1, so the base must be raised to a negative power to reach it.',
    steps: {
      steps: [
        { tex: R`2^{y} = \tfrac{1}{8}`, text: 'Write the question in exponential form: 2 to what power gives one eighth?' },
        { tex: R`\tfrac{1}{8} = \tfrac{1}{2^{3}} = 2^{-3}`, text: 'Eight is 2 cubed, and a reciprocal is written with a negative exponent.' },
        { tex: R`y = -3`, text: 'Both sides are now powers of 2, so the two exponents are equal.' },
      ],
      answer: R`\log_2 \tfrac{1}{8} = -3`,
    },
    art: powersLineFig,
    alt: { title: 'Use the quotient property', text: 'One eighth is 1 divided by 8, so its log is the log of 1 minus the log of 8. The log of 1 is 0 in any base, and the log base 2 of 8 is 3. So the answer is 0 minus 3, which is negative 3.' },
  },
  {
    kind: 'example', head: 'Graph y = log₂(x − 1)',
    body: 'This is y = log₂ x shifted 1 unit to the right. The asymptote and the domain shift with it.',
    steps: {
      steps: [
        { tex: R`x - 1 > 0 \ \Rightarrow\ x > 1`, text: 'A log needs a positive input, so set the inside greater than 0 to find the domain.' },
        { tex: R`x = 1`, text: 'The graph dives beside the edge of the domain, so the vertical asymptote is x = 1.' },
        { tex: R`x - 1 = 1 \ \Rightarrow\ x = 2`, text: 'The log is 0 when its input is 1, which gives the x-intercept (2, 0).' },
        { tex: R`(3, 1), \quad (5, 2)`, text: 'Choose x so that x − 1 is a power of 2: inputs 2 and 4 give outputs 1 and 2.' },
      ],
      answer: R`\text{domain } x > 1,\ \text{asymptote } x = 1,\ \text{through } (2,0),\ (3,1),\ (5,2)`,
    },
    art: shiftedLogFig,
    alt: { title: 'Shift the parent points', text: 'The parent graph passes through (1, 0), (2, 1) and (4, 2), with asymptote x = 0. Replacing x by x minus 1 moves everything 1 unit right. Add 1 to each x-coordinate to get (2, 0), (3, 1) and (5, 2), and move the asymptote to x = 1.' },
  },
  {
    kind: 'example', head: 'Condense, then evaluate',
    body: 'Evaluate 2 log₆ 2 + log₆ 9. Neither log is a whole number by itself, but together they are.',
    steps: {
      steps: [
        { tex: R`2\log_6 2 = \log_6 2^{2} = \log_6 4`, text: 'Use the power property to move the 2 in front back up as an exponent.' },
        { tex: R`\log_6 4 + \log_6 9 = \log_6 36`, text: 'Use the product property: a sum of logs is the log of the product.' },
        { tex: R`6^{2} = 36 \ \Rightarrow\ \log_6 36 = 2`, text: 'Ask the exponent question for base 6: the power 2 gives 36.' },
      ],
      answer: R`2\log_6 2 + \log_6 9 = 2`,
    },
    art: condenseFig,
    alt: { title: 'Split the base into factors', text: 'Notice that 6 is 2 times 3, so the log base 6 of 2 plus the log base 6 of 3 equals 1. The expression is 2 logs of 2 plus 2 logs of 3, since 9 is 3 squared. That is 2 times the sum, so 2 times 1, which is 2.' },
  },
  {
    kind: 'example', head: 'Solve 2^x = 10',
    body: 'Ten is not a power of 2, so matching bases will not work. Take the log of both sides to bring x down from the exponent.',
    steps: {
      steps: [
        { tex: R`\log 2^{x} = \log 10`, text: 'Take the base 10 log of both sides, which keeps the equation balanced.' },
        { tex: R`x \log 2 = 1`, text: 'The power property moves x to the front, and the log of 10 is 1.' },
        { tex: R`x = \frac{1}{\log 2} \approx \frac{1}{0.30103}`, text: 'Divide both sides by log 2 so that x stands alone on the left.' },
        { tex: R`x \approx 3.32`, text: 'Check the size: 2 cubed is 8 and 2 to the fourth is 16, so 3.32 fits.' },
      ],
      answer: R`x = \frac{\log 10}{\log 2} \approx 3.32`,
    },
    art: crossFig,
    alt: { title: 'Use the definition directly', text: 'The equation says x is the power of 2 that gives 10. That is exactly the log base 2 of 10. Then the change of base formula turns it into log 10 divided by log 2, the same quotient, without taking the log of both sides.' },
  },
  {
    kind: 'example', head: 'Another way: use ln in place of log',
    body: 'Any base works when you take logs of both sides. Here is 2^x = 10 again, this time with the natural log.',
    compare: {
      cols: [
        { title: 'With log', tex: R`x = \frac{1}{0.3010}`, lines: ['log 10 = 1', 'log 2 ≈ 0.3010', 'x ≈ 3.32'], tone: 'accent' },
        { title: 'With ln', tex: R`x = \frac{2.3026}{0.6931}`, lines: ['ln 10 ≈ 2.3026', 'ln 2 ≈ 0.6931', 'x ≈ 3.32'], tone: 'ok' },
      ],
      note: 'The two quotients are equal, because both are log₂ 10.',
    },
    steps: {
      steps: [
        { tex: R`\ln 2^{x} = \ln 10`, text: 'Take the natural log of both sides in place of the base 10 log.' },
        { tex: R`x \ln 2 = \ln 10`, text: 'The power property works in every base, so x comes down in front.' },
        { tex: R`x = \frac{\ln 10}{\ln 2} \approx \frac{2.3026}{0.6931} \approx 3.32`, text: 'Divide by ln 2, and the quotient matches the answer found with log.' },
      ],
      answer: R`x \approx 3.32`,
    },
    alt: { title: 'Squeeze it with a table', text: 'Without any log key, trap x by trying exponents. Since 2 to the 3.3 is about 9.85 and 2 to the 3.4 is about 10.56, x lies between 3.3 and 3.4. Trying 3.32 gives about 9.99, so x is about 3.32.' },
  },
  {
    kind: 'example', head: 'Solve a log equation and check the domain',
    body: 'Solve log₂ x + log₂(x − 2) = 3. Solving can create a value that makes a log undefined, so test every answer in the original equation.',
    steps: {
      steps: [
        { tex: R`\log_2 [x(x - 2)] = 3`, text: 'Use the product property to combine the two logs into a single log.' },
        { tex: R`x(x - 2) = 2^{3} = 8`, text: 'Rewrite in exponential form, because a base 2 log equal to 3 means 2 cubed.' },
        { tex: R`x^{2} - 2x - 8 = 0 \ \Rightarrow\ (x - 4)(x + 2) = 0`, text: 'Move everything to one side and factor the quadratic to find the candidates.' },
        { tex: R`x = 4 \quad\text{or}\quad x = -2`, text: 'A log needs a positive input, and x = −2 makes log₂ x undefined, so reject it.' },
        { tex: R`\log_2 4 + \log_2 2 = 2 + 1 = 3`, text: 'Substitute x = 4 into the original equation to confirm that it really works.' },
      ],
      answer: R`x = 4`,
    },
    art: domainFig,
    alt: { title: 'Find the domain first', text: 'Before solving, note what x is allowed. The first log needs x above 0 and the second needs x above 2, so only values above 2 can be solutions. When the quadratic gives 4 and negative 2, you can discard negative 2 at once, with no substitution needed.' },
  },
  {
    kind: 'protip', head: 'Try a common base first',
    body: 'If both sides can be written as powers of the same base, you do not need logs at all. Rewrite, then set the exponents equal. In 4^x = 8^(x − 1), both 4 and 8 are powers of 2.',
    table: {
      head: ['Move', 'Result'],
      rows: [['Rewrite each base', '(2²)^x = (2³)^(x − 1)'], ['Multiply the exponents', '2^(2x) = 2^(3x − 3)'], ['Set the exponents equal', '2x = 3x − 3'], ['Solve', 'x = 3']],
      mark: 3,
      note: 'Check: 4³ = 64 and 8² = 64.',
    },
  },
  {
    kind: 'trap', head: 'The log of a sum',
    body: 'log(a + b) is not log a + log b. The product property is about multiplying inside the log, never adding. Test it: log 10 + log 10 = 2, but log 20 is only about 1.3.',
    compare: {
      cols: [
        { title: 'Wrong', tex: R`\log(10 + 10) = \log 10 + \log 10`, lines: ['Left side: log 20 ≈ 1.30', 'Right side: 1 + 1 = 2'], tone: 'bad' },
        { title: 'Right', tex: R`\log(10 \cdot 10) = \log 10 + \log 10`, lines: ['Left side: log 100 = 2', 'Right side: 1 + 1 = 2'], tone: 'ok' },
      ],
      note: 'A sum inside a log cannot be split.',
    },
  },
  {
    kind: 'challenge', head: 'How long to double your money?',
    body: 'An account earns 6 percent a year, compounded once a year. How many years until the balance is double what you put in? The unknown is in the exponent, so this needs a log.',
    steps: {
      steps: [
        { tex: R`P(1.06)^{t} = 2P`, text: 'The balance after t years is the start times 1.06 to the t, and we want twice the start.' },
        { tex: R`1.06^{t} = 2`, text: 'Divide both sides by P, which shows the answer does not depend on the amount.' },
        { tex: R`t \log 1.06 = \log 2`, text: 'Take the log of both sides and bring t down with the power property.' },
        { tex: R`t = \frac{\log 2}{\log 1.06} \approx \frac{0.30103}{0.025306} \approx 11.9`, text: 'Divide by log 1.06 to isolate t, then compute the quotient on a calculator.' },
      ],
      answer: R`t \approx 11.9 \text{ years}`,
    },
    art: doubleMoneyFig,
  },
  {
    kind: 'summary', head: 'Logarithms in one page',
    body: 'log_b x is the exponent that b needs to make x. Its graph mirrors b^x, passes through (1, 0) and has the asymptote x = 0. Products add, quotients subtract and powers come out in front. To solve, match bases or take logs, and always check that every log input is positive.',
    art: logSummaryFig,
  },
];

export const A2_SLIDES_U09_10: SlideBank = { 'A2-9': U9, 'A2-10': U10 };
