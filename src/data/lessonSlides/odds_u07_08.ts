import type { LessonSlide, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, dot, line, path, polygon, rect, text } from '../slideArt';

// Sports Odds slide decks, units 07 and 08: Pythagorean expectation and
// Elo-style ratings. Every figure draws the numbers its slide works with.

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const title = (s: string) => text(W / 2, 26, s, { size: 13, fill: VIO });
const soft = (c: string) => `${c}33`;

// ══════════════════════════ Unit 7 figures ══════════════════════════

/** A scoreboard of season totals with the predicted split of games under it. */
const scoreboardFig = (() => {
  let b = title('What the scores predict');
  b += rect(60, 48, 280, 96, INK, 'none', 2, 10);
  b += text(200, 70, 'COMETS SEASON', { size: 12, op: 0.75 });
  b += line(200, 82, 200, 134, INK, 1.4, '4 4', 0.5);
  b += text(130, 96, 'scored', { size: 11, op: 0.75 }) + text(130, 128, '400', { size: 26, fill: SKY });
  b += text(270, 96, 'allowed', { size: 11, op: 0.75 }) + text(270, 128, '300', { size: 26, fill: ROSE });
  b += rect(60, 166, 179.2, 30, EMR, EMR, 2, 4) + rect(239.2, 166, 100.8, 30, INK, 'none', 2, 4);
  b += text(150, 186, 'win 64%', { size: 12, fill: '#0b1020' }) + text(290, 186, 'lose 36%', { size: 12 });
  b += text(200, 228, 'predicted share of games', { size: 11, op: 0.75 });
  return art('A scoreboard showing the Comets scored 400 and allowed 300, above a bar split into 64 percent predicted wins and 36 percent predicted losses', b, 'Two season totals are enough to predict a share of games won.');
})();

/** A 4-by-4 square and a 3-by-3 square: the two squares the formula compares. */
const twoSquaresFig = (() => {
  const u = 28;
  let b = title('Squares of scored and allowed');
  b += rect(40, 172 - 4 * u, 4 * u, 4 * u, SKY, soft(SKY), 2.4, 2);
  b += rect(180, 172 - 3 * u, 3 * u, 3 * u, ROSE, soft(ROSE), 2.4, 2);
  for (let i = 1; i < 4; i++) b += line(40 + i * u, 60, 40 + i * u, 172, SKY, 1, undefined, 0.4) + line(40, 60 + i * u, 152, 60 + i * u, SKY, 1, undefined, 0.4);
  for (let i = 1; i < 3; i++) b += line(180 + i * u, 88, 180 + i * u, 172, ROSE, 1, undefined, 0.4) + line(180, 88 + i * u, 264, 88 + i * u, ROSE, 1, undefined, 0.4);
  b += text(96, 192, 'S = 4', { size: 12, fill: SKY }) + text(222, 192, 'A = 3', { size: 12, fill: ROSE });
  b += text(96, 212, '16 cells', { size: 11, op: 0.75 }) + text(222, 212, '9 cells', { size: 11, op: 0.75 });
  b += text(330, 100, '16', { size: 14, fill: SKY }) + line(300, 108, 360, 108, INK, 1.8) + text(330, 126, '16 + 9', { size: 13 });
  b += text(330, 158, '= 0.64', { size: 15, fill: EMR });
  return art('A 4 by 4 square with 16 cells for points scored beside a 3 by 3 square with 9 cells for points allowed, and the fraction 16 over 16 plus 9 equals 0.64', b, 'Scored 400 and allowed 300 is a 4 to 3 ratio. The squares hold 16 and 9 cells.');
})();

/** A 3-4-5 right triangle with a square on each side, next to the formula's sum of squares. */
const theoremFig = (() => {
  let b = title('Where the name comes from');
  b += polygon([[160, 122], [106, 122], [106, 176], [160, 176]], SKY, soft(SKY), 2);
  b += polygon([[160, 176], [232, 176], [232, 248], [160, 248]], ROSE, soft(ROSE), 2);
  b += polygon([[232, 176], [160, 122], [214, 50], [286, 104]], EMR, soft(EMR), 2);
  b += polygon([[160, 176], [232, 176], [160, 122]], INK, 'none', 2.6);
  b += text(133, 154, 'a²', { size: 14, fill: SKY }) + text(196, 217, 'b²', { size: 14, fill: ROSE }) + text(223, 118, 'c²', { size: 14, fill: EMR });
  b += text(338, 150, 'theorem', { size: 11, op: 0.75 }) + text(338, 168, 'a² + b² = c²', { size: 12 });
  b += text(338, 200, 'our formula', { size: 11, op: 0.75 }) + text(338, 218, 'S² + A²', { size: 13, fill: VIO });
  b += text(56, 60, 'same look,', { size: 11, fill: ROSE }) + text(56, 76, 'no triangle', { size: 11, fill: ROSE });
  return art('A right triangle with a square drawn on each of its three sides, labelled a squared, b squared and c squared, beside the sum S squared plus A squared from the win formula', b, 'The theorem adds two squares. So does the bottom of our formula. That is the whole link.');
})();

/** Expected wins against actual wins, as two bars. */
const expectedActualFig = (() => {
  const base = 200, k = 4;
  let b = title('Comets after 50 games');
  b += line(70, base, 330, base, INK, 1.8, undefined, 0.6);
  b += rect(110, base - 32 * k, 60, 32 * k, SKY, soft(SKY), 2.4, 4) + rect(230, base - 35 * k, 60, 35 * k, EMR, soft(EMR), 2.4, 4);
  b += text(140, 140, '32', { size: 20, fill: SKY }) + text(260, 140, '35', { size: 20, fill: EMR });
  b += text(140, 220, 'expected', { size: 12, fill: SKY }) + text(260, 220, 'actual', { size: 12, fill: EMR });
  b += line(170, base - 32 * k, 300, base - 32 * k, SKY, 1.6, '5 4');
  b += arrow(310, base - 32 * k, 310, base - 35 * k, AMB, 2.2);
  b += text(352, 68, '+3', { size: 15, fill: AMB }) + text(352, 86, 'lucky', { size: 11, fill: AMB });
  return art('Two bars for the Comets after 50 games: 32 expected wins and 35 actual wins, with an arrow marking the gap of plus 3', b, 'Actual minus expected is 35 − 32 = +3: results are running ahead of the scoring.');
})();

/** Win% against the scoring ratio for exponents 1, 2 and 3. */
const exponentFig = (() => {
  const X = (r: number) => 60 + ((r - 0.5) / 1.5) * 300;
  const Y = (p: number) => 210 - 160 * p;
  let b = title('Bigger k, steeper curve');
  b += line(60, 210, 366, 210, INK, 1.8) + line(60, 210, 60, 44, INK, 1.8);
  for (const r of [0.5, 1, 1.5, 2]) b += line(X(r), 206, X(r), 214, INK, 1.4) + text(X(r), 228, String(r), { size: 10, op: 0.7 });
  for (const p of [0, 0.5, 1]) b += line(56, Y(p), 64, Y(p), INK, 1.4) + text(50, Y(p) + 4, String(p), { size: 10, op: 0.7, anchor: 'end' });
  b += line(60, Y(0.5), 360, Y(0.5), INK, 1, '3 5', 0.4) + line(X(1), 210, X(1), 50, INK, 1, '3 5', 0.4);
  const cols = [AMB, SKY, ROSE];
  [1, 2, 3].forEach((k, i) => {
    let d = '';
    for (let j = 0; j <= 60; j++) {
      const r = 0.5 + (1.5 * j) / 60;
      const p = r ** k / (r ** k + 1);
      d += `${j ? ' L' : 'M'} ${n1(X(r))} ${n1(Y(p))}`;
    }
    b += path(d, cols[i], 2.6);
  });
  b += dot(X(1), Y(0.5), 5, INK);
  b += text(366, 112, 'k=1', { size: 11, fill: AMB, anchor: 'start' }) + text(366, 88, 'k=2', { size: 11, fill: SKY, anchor: 'start' }) + text(366, 66, 'k=3', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(210, 248, 'scored ÷ allowed', { size: 11, op: 0.75 }) + text(28, 40, 'win%', { size: 11, op: 0.75 });
  return art('Three curves of predicted win percentage against the ratio of points scored to points allowed, for exponents 1, 2 and 3. All pass through one half when the ratio is 1, and the higher exponent rises more steeply', b, 'Every curve passes through 0.5 when scored equals allowed.');
})();

/** The bar of S² + A² for 400 and 300, split into its two parts. */
const squaresBarFig = (() => {
  let b = title('Share of the squared total');
  b += rect(40, 104, 204.8, 44, SKY, soft(SKY), 2.4, 4) + rect(244.8, 104, 115.2, 44, ROSE, soft(ROSE), 2.4, 4);
  b += text(142, 92, '160,000', { size: 13, fill: SKY }) + text(302, 92, '90,000', { size: 13, fill: ROSE });
  b += text(142, 131, '400²', { size: 13, fill: SKY }) + text(302, 131, '300²', { size: 13, fill: ROSE });
  b += line(40, 166, 360, 166, INK, 1.8) + line(40, 160, 40, 172, INK, 1.8) + line(360, 160, 360, 172, INK, 1.8);
  b += text(200, 186, '250,000 in total', { size: 12 });
  b += text(200, 224, '160,000 ÷ 250,000 = 0.64', { size: 14, fill: EMR });
  return art('A bar of length 250,000 split into a part of 160,000 for 400 squared and a part of 90,000 for 300 squared, with 160,000 divided by 250,000 equals 0.64', b, 'The win% is the blue part of the whole bar.');
})();

/** Two equal squares on a level beam. */
const levelFig = (() => {
  let b = title('Equal squares balance');
  b += polygon([[200, 174], [184, 206], [216, 206]], INK, 'none', 2.2);
  b += line(80, 172, 320, 172, INK, 3);
  b += rect(90, 110, 60, 60, SKY, soft(SKY), 2.4, 2) + rect(250, 110, 60, 60, ROSE, soft(ROSE), 2.4, 2);
  b += text(120, 145, '250²', { size: 13, fill: SKY }) + text(280, 145, '250²', { size: 13, fill: ROSE });
  b += text(120, 98, 'scored', { size: 12, fill: SKY }) + text(280, 98, 'allowed', { size: 12, fill: ROSE });
  b += text(200, 236, 'half each: win% = 0.5', { size: 13, fill: EMR });
  return art('A level beam holding two equal squares, 250 squared for points scored and 250 squared for points allowed, with the result win percentage equals 0.5', b, 'Equal squares make two equal halves of the total.');
})();

/** A number line of wins from 0 to 50 with expected 18 and actual 21. */
const falconsLineFig = (() => {
  const X = (w: number) => 40 + 6.4 * w;
  let b = title('Falcons: wins out of 50');
  b += line(40, 150, 360, 150, INK, 2);
  for (let w = 0; w <= 50; w += 10) b += line(X(w), 144, X(w), 156, INK, 1.4) + text(X(w), 174, String(w), { size: 10, op: 0.7 });
  b += dot(X(18), 150, 6, SKY) + dot(X(21), 150, 6, EMR);
  b += line(X(18), 150, X(18), 122, SKY, 1.6, '4 3') + line(X(21), 150, X(21), 122, EMR, 1.6, '4 3');
  b += text(X(18) - 4, 114, 'expected 18', { size: 12, fill: SKY, anchor: 'end' }) + text(X(21) + 4, 114, 'actual 21', { size: 12, fill: EMR, anchor: 'start' });
  b += text(200, 216, '21 − 18 = 3 wins above expectation', { size: 12, fill: AMB });
  return art('A number line of wins from 0 to 50 with a point at 18 for expected wins and a point at 21 for actual wins', b, 'The Falcons sit 3 wins to the right of where their scoring puts them.');
})();

/** Twenty-five equal parts: 16 for and 9 against. */
const partsFig = (() => {
  const bw = 12.8;
  let b = title('The ratio, squared');
  b += text(200, 58, '4 : 3 squared is 16 : 9', { size: 12 });
  for (let i = 0; i < 25; i++) {
    const c = i < 16 ? SKY : ROSE;
    b += rect(40 + i * bw, 100, bw, 40, c, soft(c), 1.6, 1);
  }
  b += text(142, 90, '16 parts', { size: 13, fill: SKY }) + text(302, 90, '9 parts', { size: 13, fill: ROSE });
  b += text(200, 184, '16 of 25 parts = 0.64', { size: 14, fill: EMR });
  b += text(200, 214, 'each part is 4% of the whole', { size: 11, op: 0.75 });
  return art('A strip of 25 equal parts, 16 shaded for the squared points scored and 9 for the squared points allowed, showing 16 of 25 parts equals 0.64', b, 'Shrinking 400 : 300 to 4 : 3 keeps the same split with small numbers.');
})();

/** Share of points against predicted win%, for 2-to-1 and 3-to-1 scoring. */
const marginFig = (() => {
  const base = 200, s = 140;
  const bar = (x: number, v: number, c: string) => rect(x, base - v * s, 40, v * s, c, soft(c), 2.2, 3);
  let b = title('Squaring stretches a lead');
  b += rect(60, 37, 12, 12, AMB, AMB, 1, 2) + text(78, 47, 'share of points', { size: 11, anchor: 'start' });
  b += rect(230, 37, 12, 12, EMR, EMR, 1, 2) + text(248, 47, 'predicted win%', { size: 11, anchor: 'start' });
  b += line(50, base, 350, base, INK, 1.8, undefined, 0.6);
  b += bar(70, 2 / 3, AMB) + bar(115, 0.8, EMR) + bar(230, 0.75, AMB) + bar(275, 0.9, EMR);
  b += text(90, 100, '0.67', { size: 11, fill: AMB }) + text(135, 82, '0.80', { size: 11, fill: EMR });
  b += text(250, 89, '0.75', { size: 11, fill: AMB }) + text(295, 68, '0.90', { size: 11, fill: EMR });
  b += text(112, 220, 'scores 2 to 1', { size: 12 }) + text(272, 220, 'scores 3 to 1', { size: 12 });
  return art('Paired bars. A team that scores 2 to 1 has 0.67 of the points and a predicted win percentage of 0.80. A team that scores 3 to 1 has 0.75 of the points and a predicted win percentage of 0.90', b, 'The win% bar is always taller than the share-of-points bar for the stronger team.');
})();

/** The whole method as four boxes. */
const pythFlowFig = (() => {
  const xs = [16, 112, 208, 304];
  const cols = [SKY, VIO, EMR, AMB];
  const top = ['scored S', 'S² ÷', 'win%', '× games'];
  const bot = ['allowed A', '(S² + A²)', '0 to 1', '= wins'];
  let b = title('From scores to expected wins');
  xs.forEach((x, i) => {
    b += rect(x, 92, 80, 60, cols[i], soft(cols[i]), 2.4, 10);
    b += text(x + 40, 118, top[i], { size: 11, fill: cols[i] }) + text(x + 40, 136, bot[i], { size: 11, fill: cols[i] });
    if (i < 3) b += arrow(x + 82, 122, x + 94, 122, INK, 2);
  });
  b += text(200, 196, 'then compare with actual wins', { size: 12 });
  b += text(200, 220, 'above = lucky, below = unlucky', { size: 11, op: 0.75 });
  return art('Four boxes in a row: the totals scored and allowed, the formula S squared over S squared plus A squared, a win percentage from 0 to 1, and multiplying by games to get expected wins', b, 'Four moves, always in this order.');
})();

// ══════════════════════════ Unit 8 figures ══════════════════════════

/** Two rating cards and the gap between them. */
const cardsFig = (() => {
  let b = title('Two ratings, one gap');
  b += rect(40, 60, 130, 100, SKY, soft(SKY), 2.6, 12) + rect(230, 60, 130, 100, ROSE, soft(ROSE), 2.6, 12);
  b += text(105, 88, 'Comets', { size: 13, fill: SKY }) + text(105, 134, '1700', { size: 28, fill: SKY });
  b += text(295, 88, 'Falcons', { size: 13, fill: ROSE }) + text(295, 134, '1500', { size: 28, fill: ROSE });
  b += text(200, 116, 'vs', { size: 13, op: 0.7 });
  b += arrow(200, 186, 105, 186, INK, 1.8) + arrow(200, 186, 295, 186, INK, 1.8);
  b += text(200, 210, 'gap of 200 points', { size: 12 });
  b += text(200, 240, 'Comets expected score 0.76', { size: 12, fill: EMR });
  return art('Two cards, the Comets rated 1700 and the Falcons rated 1500, with the gap of 200 points marked and the Comets expected score of 0.76', b, 'The prediction comes from the gap, not from either rating alone.');
})();

/** Four teams on a vertical rating scale. */
const ladderFig = (() => {
  const Y = (r: number) => 230 - ((r - 1300) / 400) * 170;
  let b = title('A rating ladder');
  b += line(120, 56, 120, 234, INK, 2);
  for (let r = 1300; r <= 1700; r += 100) b += line(114, Y(r), 126, Y(r), INK, 1.4) + text(104, Y(r) + 4, String(r), { size: 10, op: 0.7, anchor: 'end' });
  const teams: [string, number, string][] = [['Comets', 1700, SKY], ['Falcons', 1500, ROSE], ['Owls', 1400, AMB], ['Rockets', 1300, EMR]];
  for (const [name, r, c] of teams) b += dot(120, Y(r), 6, c) + text(138, Y(r) + 4, name, { size: 12, fill: c, anchor: 'start' });
  b += arrow(300, 200, 300, 80, VIO, 2.2);
  b += text(300, 66, 'stronger', { size: 12, fill: VIO }) + text(300, 222, 'weaker', { size: 12, fill: VIO });
  return art('A vertical rating scale from 1300 to 1700 with four teams placed on it: Comets at 1700, Falcons at 1500, Owls at 1400 and Rockets at 1300', b, 'One number per team puts the whole league in order.');
})();

/** The Elo expected-score curve with the five table values marked. */
const eloCurveFig = (() => {
  const X = (d: number) => 60 + ((d + 400) / 800) * 300;
  const Y = (p: number) => 210 - 160 * p;
  const E = (d: number) => 1 / (1 + 10 ** (-d / 400));
  let b = title('Expected score from the gap');
  b += line(54, 210, 366, 210, INK, 1.8) + line(60, 214, 60, 44, INK, 1.8);
  for (const d of [-400, -200, 0, 200, 400]) b += line(X(d), 206, X(d), 214, INK, 1.4) + text(X(d), 230, d > 0 ? `+${d}` : String(d).replace('-', '−'), { size: 10, op: 0.7 });
  for (const p of [0, 0.5, 1]) b += line(56, Y(p), 64, Y(p), INK, 1.4) + text(50, Y(p) + 4, String(p), { size: 10, op: 0.7, anchor: 'end' });
  b += line(60, Y(0.5), 360, Y(0.5), INK, 1, '3 5', 0.4) + line(X(0), 210, X(0), 50, INK, 1, '3 5', 0.4);
  let d = '';
  for (let j = 0; j <= 80; j++) {
    const g = -400 + 10 * j;
    d += `${j ? ' L' : 'M'} ${n1(X(g))} ${n1(Y(E(g)))}`;
  }
  b += path(d, SKY, 2.8);
  const pts: [number, string, number, number][] = [[-400, '0.09', 24, -16], [-200, '0.24', -18, -10], [0, '0.50', -20, -8], [200, '0.76', -18, -10], [400, '0.91', -18, -10]];
  for (const [g, lab, dx, dy] of pts) b += dot(X(g), Y(E(g)), 5, AMB) + text(X(g) + dx, Y(E(g)) + dy, lab, { size: 10, fill: AMB });
  b += text(210, 250, 'rating gap (team − opponent)', { size: 11, op: 0.75 }) + text(28, 40, 'E', { size: 12, op: 0.75 });
  return art('An S-shaped curve of expected score against rating gap from minus 400 to plus 400, with points marked at 0.09, 0.24, 0.50, 0.76 and 0.91', b, 'The curve never reaches 0 or 1: no gap makes a result certain.');
})();

/** One game shared 0.76 to 0.24. */
const shareFig = (() => {
  let b = title('One game, shared out');
  b += rect(40, 100, 243.2, 46, SKY, SKY, 2, 4) + rect(283.2, 100, 76.8, 46, ROSE, ROSE, 2, 4);
  b += text(161, 128, 'Comets 0.76', { size: 13, fill: '#0b1020' }) + text(322, 128, '0.24', { size: 13, fill: '#0b1020' });
  b += text(322, 90, 'Falcons', { size: 12, fill: ROSE });
  b += line(40, 166, 360, 166, INK, 1.8) + line(40, 160, 40, 172, INK, 1.8) + line(360, 160, 360, 172, INK, 1.8);
  b += text(200, 188, '0.76 + 0.24 = 1', { size: 13 });
  b += text(200, 218, 'what one side gains, the other gives up', { size: 11, op: 0.75 });
  return art('A bar of length 1 split into 0.76 for the Comets and 0.24 for the Falcons', b, 'The whole bar is one game. The two expected scores fill it exactly.');
})();

/** Old rating, plus K times the surprise, gives the new rating. */
const updateFlowFig = (() => {
  let b = title('The update rule');
  b += rect(20, 90, 100, 56, SKY, soft(SKY), 2.4, 10) + rect(150, 90, 110, 56, AMB, soft(AMB), 2.4, 10) + rect(290, 90, 90, 56, EMR, soft(EMR), 2.4, 10);
  b += text(70, 122, 'old rating', { size: 11, fill: SKY }) + text(205, 122, '+ K × surprise', { size: 11, fill: AMB }) + text(335, 122, 'new rating', { size: 11, fill: EMR });
  b += arrow(122, 118, 146, 118, INK, 2) + arrow(262, 118, 286, 118, INK, 2);
  b += arrow(205, 188, 205, 152, AMB, 1.8);
  b += text(205, 206, 'surprise = actual − expected', { size: 11, fill: AMB });
  b += text(205, 232, 'win 1, draw 0.5, loss 0', { size: 11, op: 0.75 });
  return art('Three boxes: old rating, plus K times surprise, new rating. A note says surprise is actual minus expected, where a win is 1, a draw is 0.5 and a loss is 0', b, 'A rating only moves when the result differs from the prediction.');
})();

/** Two equal ratings on a level beam. */
const evenFig = (() => {
  let b = title('No gap, no favorite');
  b += polygon([[200, 162], [184, 196], [216, 196]], INK, 'none', 2.2);
  b += line(80, 160, 320, 160, INK, 3);
  b += `<circle cx="110" cy="130" r="28" fill="${soft(SKY)}" stroke="${SKY}" stroke-width="2.4"/><circle cx="290" cy="130" r="28" fill="${soft(AMB)}" stroke="${AMB}" stroke-width="2.4"/>`;
  b += text(110, 135, '1500', { size: 13, fill: SKY }) + text(290, 135, '1500', { size: 13, fill: AMB });
  b += text(110, 90, 'Comets', { size: 12, fill: SKY }) + text(290, 90, 'Owls', { size: 12, fill: AMB });
  b += text(110, 184, 'E = 0.5', { size: 12, fill: SKY }) + text(290, 184, 'E = 0.5', { size: 12, fill: AMB });
  b += text(200, 236, 'gap 0: each side expects half', { size: 12, fill: EMR });
  return art('A level beam with two teams both rated 1500, each with an expected score of 0.5', b, 'Equal ratings split the game evenly.');
})();

/** Eleven parts: ten for the team 400 ahead, one for the other. */
const elevenFig = (() => {
  let b = title('A 400-point lead');
  b += text(200, 58, '400 points ahead: a 10 to 1 edge', { size: 12 });
  for (let i = 0; i < 11; i++) {
    const c = i < 10 ? SKY : ROSE;
    b += rect(46 + i * 28, 100, 28, 40, c, soft(c), 1.8, 2);
  }
  b += text(186, 90, '10 parts', { size: 13, fill: SKY }) + text(340, 90, '1 part', { size: 13, fill: ROSE });
  b += text(200, 184, '10 ÷ 11 ≈ 0.91', { size: 14, fill: EMR });
  b += text(200, 214, 'the other team keeps 1 ÷ 11 ≈ 0.09', { size: 11, op: 0.75 });
  return art('A strip of 11 equal parts, 10 for the team that leads by 400 rating points and 1 for its opponent, showing 10 divided by 11 is about 0.91', b, 'Every 400 points of lead multiplies the edge by 10.');
})();

/** A short step up the rating line after an expected win. */
const smallStepFig = (() => {
  const X = (r: number) => 50 + (r - 1700) * 15;
  let b = title('Favorite wins: a small step');
  b += line(40, 150, 360, 150, INK, 2);
  for (let r = 1700; r <= 1720; r += 5) b += line(X(r), 144, X(r), 156, INK, 1.4) + text(X(r), 174, String(r), { size: 10, op: 0.7 });
  b += dot(X(1700), 150, 6, INK) + dot(X(1704.8), 150, 6, EMR);
  b += arrow(X(1700), 130, X(1704.8), 130, EMR, 2.4);
  b += text(86, 120, '+4.8', { size: 13, fill: EMR }) + text(158, 100, '1704.8', { size: 12, fill: EMR });
  b += text(200, 216, '20 × (1 − 0.76) = 4.8', { size: 13 });
  return art('A rating line from 1700 to 1720 with a short arrow from 1700 to 1704.8, a gain of 4.8 points', b, 'The win was expected, so there is little to correct.');
})();

/** Rating change after an expected win and after an upset. */
const upsetBarsFig = (() => {
  let b = title('Same K, different surprise');
  b += text(60, 78, 'favorite wins: +4.8', { size: 12, fill: SKY, anchor: 'start' }) + rect(60, 88, 76.8, 26, SKY, soft(SKY), 2.2, 4);
  b += text(60, 150, 'underdog wins: +15.2', { size: 12, fill: AMB, anchor: 'start' }) + rect(60, 160, 243.2, 26, AMB, soft(AMB), 2.2, 4);
  b += text(200, 226, 'K = 20 in both games', { size: 11, op: 0.75 });
  return art('Two bars of rating change with K equal to 20: a short bar of 4.8 points when the favorite wins and a long bar of 15.2 points when the underdog wins', b, 'The upset moves the winner more than three times as far.');
})();

/** Points passing from the loser to the winner. */
const transferFig = (() => {
  let b = title('Ratings trade points');
  b += rect(30, 76, 130, 84, ROSE, soft(ROSE), 2.4, 12) + rect(240, 76, 130, 84, SKY, soft(SKY), 2.4, 12);
  b += text(95, 102, 'Falcons', { size: 13, fill: ROSE }) + text(95, 126, '1700', { size: 12, op: 0.7 }) + text(95, 148, '1684.8', { size: 14, fill: ROSE });
  b += text(305, 102, 'Comets', { size: 13, fill: SKY }) + text(305, 126, '1500', { size: 12, op: 0.7 }) + text(305, 148, '1515.2', { size: 14, fill: SKY });
  b += arrow(166, 120, 234, 120, AMB, 2.6);
  b += text(200, 108, '15.2', { size: 13, fill: AMB });
  b += text(200, 204, 'total before 3200, after 3200', { size: 12 });
  return art('Two boxes. The Falcons fall from 1700 to 1684.8 and the Comets rise from 1500 to 1515.2, with an arrow carrying 15.2 points from one to the other', b, 'With the same K for both teams, the points lost equal the points gained.');
})();

/** The home bonus stacked on the home team's rating. */
const homeFig = (() => {
  const base = 210;
  let b = title('Home bonus stacks on top');
  b += line(70, base, 330, base, INK, 1.8, undefined, 0.6);
  b += rect(100, base - 100, 70, 100, SKY, SKY, 2, 3) + rect(100, base - 150, 70, 50, AMB, AMB, 2, 3) + rect(230, base - 150, 70, 150, ROSE, ROSE, 2, 3);
  b += text(135, 166, '1500', { size: 14, fill: '#0b1020' }) + text(135, 90, '+100', { size: 14, fill: '#0b1020' }) + text(265, 140, '1600', { size: 14, fill: '#0b1020' });
  b += text(135, 230, 'Comets (home)', { size: 12, fill: SKY }) + text(265, 230, 'Falcons', { size: 12, fill: ROSE });
  b += line(90, base - 150, 312, base - 150, INK, 1.4, '5 4');
  b += text(352, 64, 'level: 1600', { size: 11, op: 0.8 });
  return art('Two bars. The Comets bar is 1500 with a home bonus of 100 stacked on top, reaching the same height as the Falcons bar at 1600', b, 'For this game only, the Comets count as a 1600 team.');
})();

/** Three numbered steps for a full rating problem. */
const threeStepsFig = (() => {
  const rows = ['1. Find the rating gap', '2. Read the expected score E', '3. new = old + K × (actual − E)'];
  const cols = [SKY, AMB, EMR];
  let b = title('Predict, then update');
  rows.forEach((r, i) => {
    b += rect(60, 46 + i * 62, 280, 44, cols[i], soft(cols[i]), 2.4, 10);
    b += text(200, 73 + i * 62, r, { size: 12, fill: cols[i] });
    if (i < 2) b += arrow(200, 92 + i * 62, 200, 106 + i * 62, INK, 2);
  });
  b += text(200, 244, 'home team first gets its bonus', { size: 11, op: 0.75 });
  return art('Three stacked boxes: find the rating gap, read the expected score E, then new equals old plus K times actual minus E', b, 'Every ratings question in this unit is these three steps.');
})();

// ══════════════════════════ Unit 7 deck ══════════════════════════

const ODDS_7: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Can points predict wins?',
    body: 'The Comets scored 400 points this season and allowed 300. Today you will turn those two totals into a predicted share of games won. Then you will compare the prediction with the real record to see if a team has been lucky or unlucky.',
    art: scoreboardFig,
  },
  {
    kind: 'concept',
    head: 'The formula: scored squared over the sum of squares',
    body: 'S is the points a team scored and A is the points it allowed. Square both. The predicted win% is the scored square as a share of the two squares together. For a ratio of 4 to 3, that is 16 out of 16 + 9, or 0.64.',
    why: 'A team wins a game when it outscores its opponent, so a team whose season total is well ahead should win most of its games. The fraction compares the scored part with the whole, so it can never leave the range 0 to 1. Analysts kept the squares because that version matched real season records well.',
    formula: {
      tex: '\\text{win\\%} \\approx \\frac{S^{2}}{S^{2} + A^{2}}',
      note: 'Square both totals, then take the scored square as a share of the two squares together.',
      parts: [
        { sym: 'S', means: 'points (or runs, or goals) the team scored all season', tone: 'accent' },
        { sym: 'A', means: 'points the team allowed its opponents to score', tone: 'bad' },
        { sym: '\\approx', means: 'about equal: this is a prediction, not an exact count', tone: 'warn' },
      ],
    },
    art: twoSquaresFig,
    alt: { title: 'Think of it as a share', text: 'Picture one pile holding the square of the points scored and a second pile holding the square of the points allowed. Push the piles together. The win percentage is simply the fraction of the combined pile that came from the scored side. A bigger scored pile means a bigger share, and two equal piles mean exactly half.' },
  },
  {
    kind: 'concept',
    head: 'Why is it called "Pythagorean"?',
    body: 'The Pythagorean theorem adds two squares: a² + b² = c². The bottom of our formula, S² + A², also adds two squares. That is the only link. There is no triangle in a season, so the formula just borrows the name.',
    why: 'The theorem is a proven fact about lengths in a right triangle. The win formula is a pattern found by comparing many seasons of scores with records, so it is only approximately true. They share a shape on the page, a sum of two squares, and nothing more. Knowing this stops you from hunting for a hidden triangle.',
    art: theoremFig,
    compare: {
      cols: [
        { title: 'Pythagorean theorem', tex: 'a^{2} + b^{2} = c^{2}', lines: ['About side lengths', 'Exactly true, proven'], tone: 'accent' },
        { title: 'Pythagorean expectation', tex: '\\frac{S^{2}}{S^{2} + A^{2}}', lines: ['About scores and wins', 'A good estimate only'], tone: 'warn' },
      ],
      note: 'Same sum of squares, different meaning.',
    },
    alt: { title: 'A nickname, not a proof', text: 'Names in mathematics are often nicknames. A "bell curve" is not a bell and a "tree diagram" does not grow. The person who wrote this formula down saw two squares being added and was reminded of the famous triangle rule, so the nickname stuck. Treat the name as a memory aid for the shape of the formula.' },
  },
  {
    kind: 'concept',
    head: 'Expected wins, and lucky or unlucky',
    body: 'Expected wins = win% × games played. For the Comets that is 0.64 × 50 = 32, but they won 35. The gap is 35 − 32 = +3, so they won more than their scoring suggests. That is called lucky. A negative gap is unlucky.',
    why: 'A win% is a rate per game, so multiplying by the number of games turns it into a count, the same way a speed times a time gives a distance. Close games can fall either way, so a real record wanders around the expected count. The gap measures how far it has wandered so far.',
    formula: {
      tex: '\\text{expected wins} = \\text{win\\%} \\times G',
      note: 'For the Comets: 0.64 × 50 = 32 expected wins. They actually won 35.',
      parts: [
        { sym: '\\text{win\\%}', means: 'the Pythagorean prediction, written as a decimal', tone: 'accent' },
        { sym: 'G', means: 'the number of games the team has played', tone: 'ok' },
      ],
    },
    art: expectedActualFig,
    alt: { title: 'Out of every hundred games', text: 'Read 0.64 as 64 wins in every 100 games. The Comets played 50 games, which is half of 100, so they are expected to win half of 64, which is 32. Their real total of 35 is 3 more. Thinking in wins per hundred lets you scale to any season length without the formula.' },
  },
  {
    kind: 'concept',
    head: 'Other sports, other exponents',
    body: 'The power 2 is not special. Each sport has its own best exponent k in win% ≈ S^k ÷ (S^k + A^k). Sports with lots of scoring, such as basketball, need a much bigger k. Whatever k is, equal scoring still gives exactly one half.',
    why: 'In a high-scoring sport, luck evens out inside a single game, so even a small scoring edge wins most games and the curve must be steep. In a low-scoring sport one lucky goal can decide a game, so the curve is gentler. The exponent k is the dial that sets this steepness.',
    formula: {
      tex: '\\text{win\\%} \\approx \\frac{S^{k}}{S^{k} + A^{k}}',
      note: 'k = 2 gives the original formula. A question will always tell you which k to use.',
      parts: [
        { sym: 'k', means: 'the exponent chosen to fit one particular sport', tone: 'warn' },
        { sym: 'S^{k}', means: 'points scored, raised to the power k', tone: 'accent' },
        { sym: 'A^{k}', means: 'points allowed, raised to the power k', tone: 'bad' },
      ],
    },
    art: exponentFig,
    alt: { title: 'Try the extremes', text: 'Imagine k equal to 1. Then the formula is just the share of points, and a team scoring twice what it allows gets two thirds. Now imagine a huge k. The bigger total swamps the smaller one and the prediction rushes toward 1. Real sports sit between these two extremes, and k says where.' },
  },
  {
    kind: 'example',
    head: 'Base case: 400 scored, 300 allowed',
    body: 'The Comets scored 400 points and allowed 300. What share of games does the formula predict they win? Square first, then add, then divide.',
    steps: {
      steps: [
        { tex: '\\begin{aligned} 400^{2} &= 160{,}000 \\\\ 300^{2} &= 90{,}000 \\end{aligned}', text: 'Square both season totals first, because the formula compares the squares and not the raw points.' },
        { tex: '160{,}000 + 90{,}000 = 250{,}000', text: 'Add the two squares to get the bottom of the fraction, which is the whole amount being shared.' },
        { tex: '\\frac{160{,}000}{250{,}000} = 0.64', text: 'Divide the scored square by that total, because the win% is the scored part of the whole.' },
      ],
      answer: '\\text{win\\%} \\approx 0.64',
    },
    art: squaresBarFig,
    alt: { title: 'Drop the zeros', text: 'Both totals are in hundreds, so work with 4 and 3 instead of 400 and 300. Four squared is 16 and three squared is 9. Sixteen out of 25 is 0.64. Dividing both totals by the same number never changes the answer, because only the ratio of scored to allowed matters.' },
  },
  {
    kind: 'example',
    head: 'Scored equals allowed',
    body: 'The Owls scored 250 points and allowed 250. What does the formula predict? You may guess the answer before you calculate. The working shows why the guess is right.',
    steps: {
      steps: [
        { tex: '250^{2} = 62{,}500', text: 'Square the total once, since the scored and allowed totals are the same number here.' },
        { tex: '62{,}500 + 62{,}500 = 125{,}000', text: 'Add the two equal squares, so the bottom of the fraction is exactly double the top.' },
        { tex: '\\frac{62{,}500}{125{,}000} = \\frac{1}{2}', text: 'Divide the top by the bottom, and a number over its own double is always one half.' },
      ],
      answer: '\\text{win\\%} = 0.5',
    },
    art: levelFig,
    alt: { title: 'Use symmetry', text: 'Swap the words scored and allowed and nothing changes for the Owls, because the two totals are equal. So the formula must give the Owls the same chance of winning as of losing. Two equal shares that add to one whole are each one half. No squaring is needed at all.' },
  },
  {
    kind: 'example',
    head: 'From win% to expected wins',
    body: 'The Comets have a Pythagorean win% of 0.64 and have played 50 games. How many wins does the formula expect? Use expected wins = win% × games.',
    steps: {
      steps: [
        { tex: '\\text{expected wins} = \\text{win\\%} \\times G', text: 'Write the rule first, because a win% is a rate and needs a number of games.' },
        { tex: '0.64 \\times 50 = 32', text: 'Multiply the rate by the 50 games played to turn the share into a count of wins.' },
        { tex: '32 > 25', text: 'Check the size: 32 is more than half of 50, which fits a team that outscores opponents.' },
      ],
      answer: '32 \\text{ expected wins}',
    },
    alt: { title: 'Halve the percent', text: 'A win percentage of 0.64 means 64 wins in 100 games. Fifty games is half of one hundred games, so halve the 64 to get 32 wins. This shortcut works any time the number of games is a simple fraction of one hundred, such as 50, 25 or 20.' },
  },
  {
    kind: 'example',
    head: 'Lucky or unlucky?',
    body: 'The Falcons scored 300 points and allowed 400 in 50 games. They won 21. Draw a line of wins from 0 to 50 and mark both numbers. Are the Falcons ahead of or behind their expected wins?',
    steps: {
      steps: [
        { tex: '\\frac{300^{2}}{300^{2} + 400^{2}} = \\frac{9}{9 + 16} = 0.36', text: 'Find the win% from the totals, using the ratio 3 to 4 to keep the squares small.' },
        { tex: '0.36 \\times 50 = 18', text: 'Multiply by the 50 games played, because the comparison needs a count of expected wins.' },
        { tex: '21 - 18 = 3', text: 'Subtract expected wins from actual wins, since a positive gap means results ran ahead of scoring.' },
      ],
      answer: '+3 \\text{ wins (lucky)}',
    },
    art: falconsLineFig,
    alt: { title: 'Mirror the Comets', text: 'The Falcons have the Comets\' totals swapped: 300 scored and 400 allowed instead of 400 and 300. Swapping the totals swaps winning and losing, so the Falcons get 1 minus 0.64, which is 0.36. Over 50 games that is 18 expected wins, and 21 actual wins is 3 more.' },
  },
  {
    kind: 'example',
    head: 'Another way: shrink the ratio first',
    body: 'Go back to the Comets with 400 scored and 300 allowed. Only the ratio of the two totals matters, so make the numbers small before you square them. The answer is the same 0.64.',
    steps: {
      steps: [
        { tex: '400 : 300 = 4 : 3', text: 'Divide both totals by 100, because scaling both by the same number keeps the ratio unchanged.' },
        { tex: '4^{2} : 3^{2} = 16 : 9', text: 'Square each part of the small ratio, which is far easier than squaring the hundreds.' },
        { tex: '\\frac{16}{16 + 9} = \\frac{16}{25} = 0.64', text: 'Take the scored parts as a share of all 25 parts, exactly as the formula says.' },
      ],
      answer: '\\text{win\\%} \\approx 0.64',
    },
    art: partsFig,
    alt: { title: 'Count in four percents', text: 'There are 25 parts in the whole, and 100 percent shared among 25 parts gives 4 percent for each part. The scored side owns 16 parts, and 16 lots of 4 percent is 64 percent. The allowed side owns 9 parts, which is 36 percent. Together they make the full 100 percent.' },
  },
  {
    kind: 'example',
    head: 'Why squaring rewards a big margin',
    body: 'The Rockets score 2 points for every 1 they allow: 200 scored, 100 allowed. Compare their share of all the points with their Pythagorean win%. Which is bigger?',
    steps: {
      steps: [
        { tex: '\\frac{200}{200 + 100} = \\frac{2}{3} \\approx 0.67', text: 'Find the plain share of points first, so there is something to compare the formula against.' },
        { tex: '2^{2} = 4 \\qquad 1^{2} = 1', text: 'Square the ratio 2 to 1, and notice the lead grows from double to four times.' },
        { tex: '\\frac{4}{4 + 1} = 0.8', text: 'Take the share of the squares, which is what the Pythagorean formula actually asks for.' },
        { tex: '0.8 > 0.67', text: 'Compare the two results: squaring has stretched the stronger team\'s share well past its points share.' },
      ],
      answer: '\\text{win\\%} \\approx 0.8',
    },
    art: marginFig,
    alt: { title: 'Think game by game', text: 'A team that doubles its opponents over a season usually leads comfortably in most single games. A game won by twenty counts as one win, just like a game won by two. So a team with two thirds of the points collects much more than two thirds of the wins. Squaring is how the formula captures that.' },
  },
  {
    kind: 'example',
    head: 'A different exponent: k = 3',
    body: 'In a made-up league the exponent that fits best is k = 3. The Rockets scored 200 and allowed 100. Use win% ≈ S³ ÷ (S³ + A³). A calculator is expected for the last division.',
    steps: {
      steps: [
        { tex: '200 : 100 = 2 : 1', text: 'Shrink the totals to a small ratio first, because only the ratio matters for any k.' },
        { tex: '2^{3} = 8 \\qquad 1^{3} = 1', text: 'Raise each part to the power 3 this time, since the question gives k as 3.' },
        { tex: '\\frac{8}{8 + 1} = \\frac{8}{9} \\approx 0.889', text: 'Divide the scored cube by the sum of the cubes, the same pattern as before.' },
      ],
      answer: '\\text{win\\%} \\approx 0.889',
    },
    alt: { title: 'Line up three exponents', text: 'Keep the ratio 2 to 1 and change only the exponent. With exponent 1 the share is 2 out of 3, about 0.67. With exponent 2 it is 4 out of 5, which is 0.8. With exponent 3 it is 8 out of 9, about 0.89. Each step up pushes the stronger team closer to 1.' },
  },
  {
    kind: 'protip',
    head: 'Pro tip: learn a few ratios by heart',
    body: 'The formula only cares about the ratio S : A. Shrink the totals to a small ratio and many answers become mental arithmetic. These common ratios (with k = 2) are worth knowing.',
    table: {
      head: ['S : A', 'squares', 'win%'],
      rows: [
        ['1 : 1', '1 and 1', '1/2 = 0.5'],
        ['4 : 3', '16 and 9', '16/25 = 0.64'],
        ['3 : 2', '9 and 4', '9/13 ≈ 0.69'],
        ['2 : 1', '4 and 1', '4/5 = 0.8'],
        ['3 : 1', '9 and 1', '9/10 = 0.9'],
      ],
      mark: 1,
      note: 'Flip a ratio and the win% flips too: 3 : 4 gives 1 − 0.64 = 0.36.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: forgetting to square',
    body: 'A common slip is to divide the raw totals. That gives the share of points, which is a different number. Another slip is to divide S² by A² alone. The bottom must be the sum of both squares.',
    compare: {
      cols: [
        { title: 'Not squared', tex: '\\begin{array}{l} \\frac{400}{400 + 300} \\\\ \\approx 0.57 \\end{array}', lines: ['This is the share of points', 'Not the win%'], tone: 'bad' },
        { title: 'Wrong bottom', tex: '\\begin{array}{l} \\frac{400^{2}}{300^{2}} \\\\ \\approx 1.78 \\end{array}', lines: ['Bigger than 1', 'Cannot be a win%'], tone: 'bad' },
        { title: 'Correct', tex: '\\begin{array}{l} \\frac{400^{2}}{400^{2} + 300^{2}} \\\\ = 0.64 \\end{array}', lines: ['Squares on top and bottom', 'Between 0 and 1'], tone: 'ok' },
      ],
      note: 'Quick check: a win% above 1 or below 0 is always a mistake.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: the Stars after 26 games',
    body: 'The Stars have played 26 games. They have scored 90 goals and allowed 60, and they have won 20 games. Are they lucky or unlucky, and by how many wins? Keep the win% as a fraction until the end.',
    steps: {
      steps: [
        { tex: '90 : 60 = 3 : 2', text: 'Shrink the totals by dividing both by 30, because a small ratio makes squaring easy.' },
        { tex: '\\frac{3^{2}}{3^{2} + 2^{2}} = \\frac{9}{13}', text: 'Apply the formula to the small ratio and leave the answer as a fraction for now.' },
        { tex: '\\frac{9}{13} \\times 26 = 18', text: 'Multiply by the 26 games played, and the 13 cancels neatly to give expected wins.' },
        { tex: '20 - 18 = 2', text: 'Subtract expected from actual wins, since a positive result means the record is ahead of scoring.' },
      ],
      answer: '+2 \\text{ wins (lucky)}',
    },
  },
  {
    kind: 'summary',
    head: 'Pythagorean expectation in four moves',
    body: 'Square the points scored and the points allowed. Divide the scored square by the sum of both. Multiply by the games played to get expected wins, then compare with the actual wins. Other sports swap the 2 for their own exponent k.',
    art: pythFlowFig,
  },
];

// ══════════════════════════ Unit 8 deck ══════════════════════════

const ODDS_8: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'One number per team',
    body: 'The Comets are rated 1700 and the Falcons 1500. Today you will turn the gap between two ratings into an expected score for each team. Then you will update the ratings after the game is played.',
    art: cardsFig,
  },
  {
    kind: 'concept',
    head: 'A rating measures strength',
    body: 'A rating is a single number that stands for how strong a team is. Higher means stronger. A new or average team often starts near 1500. For a prediction, only the gap between the two ratings matters.',
    why: 'Wins and losses alone do not say who the opponents were, so two teams with the same record can be very different in strength. A rating rises more for beating strong teams than weak ones, so over many games it gathers the quality of every opponent into one number that can be compared directly.',
    art: ladderFig,
    alt: { title: 'Like heights on a wall', text: 'Think of marking heights on a wall. The marks themselves could start from the floor or from a table top. What tells you who is taller is the distance between two marks. Ratings work the same way: adding 100 to every team changes nothing, because every gap stays the same.' },
  },
  {
    kind: 'concept',
    head: 'From rating gap to expected score',
    body: 'The Elo formula turns a rating gap into an expected score, E, from 0 to 1. Equal ratings give 0.5. A lead of 200 gives about 0.76, and a lead of 400 gives about 0.91. A bigger lead means a higher expected score.',
    why: 'The formula is built so that every 400 points of lead multiplies a team\'s edge by 10. A lead of 400 means a 10 to 1 edge, which is 10 parts out of 11, about 0.91. A lead of zero means a 1 to 1 edge, which is one half. Gaps in between slide smoothly along the curve.',
    formula: {
      tex: 'E = \\frac{1}{1 + 10^{(R_{\\text{opp}} - R_{\\text{team}}) / 400}}',
      note: 'The opponent\'s rating comes first in the subtraction.',
      parts: [
        { sym: 'E', means: 'expected score: 1 for a sure win, 0.5 for an even game', tone: 'accent' },
        { sym: 'R_{\\text{team}}', means: 'the rating of the team you are predicting for', tone: 'ok' },
        { sym: 'R_{\\text{opp}}', means: 'the rating of the team it is playing against', tone: 'bad' },
        { sym: '400', means: 'the scale: 400 points of lead is a 10 to 1 edge', tone: 'warn' },
      ],
    },
    table: {
      head: ['gap (team − opponent)', 'E'],
      rows: [['−400', '0.09'], ['−200', '0.24'], ['0', '0.50'], ['+200', '0.76'], ['+400', '0.91']],
      mark: 2,
      note: 'Values rounded to two decimals. Use a calculator for any other gap.',
    },
    art: eloCurveFig,
    alt: { title: 'Read it as an average', text: 'Count a win as 1 point, a draw as half a point and a loss as 0. The expected score is the average number of points a team would collect per game if this same match were played many times. An expected score of 0.76 means about 76 points from 100 such games.' },
  },
  {
    kind: 'concept',
    head: 'The two expected scores add to 1',
    body: 'Each game hands out exactly one point: 1 for a win and 0 for a loss, or 0.5 each for a draw. So the two teams\' expected scores must add to 1. If the Comets expect 0.76, the Falcons expect 1 − 0.76 = 0.24.',
    why: 'Whatever happens, the points given out in one game total 1, so the averages must total 1 as well. The formula agrees: swapping the two ratings flips the sign of the exponent, and the two fractions that result always sum to one whole. You never need to compute both.',
    formula: {
      tex: 'E_{\\text{team}} + E_{\\text{opp}} = 1',
      note: 'Find one expected score, then subtract from 1 to get the other.',
      parts: [
        { sym: 'E_{\\text{team}}', means: 'the expected score of one team in the game', tone: 'accent' },
        { sym: 'E_{\\text{opp}}', means: 'the expected score of the team it plays', tone: 'bad' },
      ],
    },
    art: shareFig,
    alt: { title: 'Mirror the table', text: 'Look at the table of gaps. A lead of 200 gives 0.76 and a deficit of 200 gives 0.24. A lead of 400 gives 0.91 and a deficit of 400 gives 0.09. Each pair adds to 1. The bottom half of the table is the top half seen from the other bench.' },
  },
  {
    kind: 'concept',
    head: 'Updating a rating after a game',
    body: 'After a game, a rating moves by K × surprise. The surprise is the actual result (win 1, draw 0.5, loss 0) minus the expected score. K sets the step size, often 20 or 32. An upset is a big surprise, so ratings move more.',
    why: 'If a team does exactly as well as predicted on average, its rating is about right and should stay put. Doing better than predicted is evidence the rating is too low, so it rises, and the bigger the surprise the stronger the evidence. Multiplying by K keeps any single game from changing a rating too much.',
    formula: {
      tex: 'R_{\\text{new}} = R_{\\text{old}} + K \\times (\\text{actual} - E)',
      note: 'A favorite that wins gains a little. An underdog that wins gains a lot.',
      parts: [
        { sym: 'K', means: 'the largest number of points one game can move a rating', tone: 'warn' },
        { sym: '\\text{actual}', means: 'the real result: 1 for a win, 0.5 for a draw, 0 for a loss', tone: 'ok' },
        { sym: 'E', means: 'the expected score worked out before the game', tone: 'accent' },
      ],
    },
    art: updateFlowFig,
    alt: { title: 'A weather forecaster', text: 'Picture a forecaster who says rain is 90 percent likely. If it rains, nobody is surprised and the forecaster changes little. If the sun shines all day, the forecaster should adjust a lot. A rating system behaves the same way: it learns most from the results it did not see coming.' },
  },
  {
    kind: 'example',
    head: 'Base case: equal ratings',
    body: 'The Comets and the Owls are both rated 1500. Use the formula to find the Comets\' expected score. No calculator is needed, because the exponent turns out to be 0.',
    steps: {
      steps: [
        { tex: 'R_{\\text{opp}} - R_{\\text{team}} = 1500 - 1500 = 0', text: 'Subtract the ratings, opponent first, because the formula starts from the gap between the two teams.' },
        { tex: '10^{0 / 400} = 10^{0} = 1', text: 'Divide the gap by 400 and raise 10 to that power, remembering any number to the power 0 is 1.' },
        { tex: 'E = \\frac{1}{1 + 1} = 0.5', text: 'Put the 1 into the bottom of the fraction and divide to get the expected score.' },
      ],
      answer: 'E = 0.5',
    },
    art: evenFig,
    alt: { title: 'Use the sum rule', text: 'The two expected scores must add to 1. The teams have the same rating, so nothing in the formula can tell them apart and they must receive the same expected score. Two equal numbers that add to 1 are each one half, so both teams get 0.5.' },
  },
  {
    kind: 'example',
    head: 'A 400-point gap',
    body: 'The Comets, now rated 1900, play the Falcons, rated 1500. Find the Comets\' expected score with the formula. A calculator is expected for the last division.',
    steps: {
      steps: [
        { tex: '\\begin{aligned} R_{\\text{opp}} - R_{\\text{team}} &= 1500 - 1900 \\\\ &= -400 \\end{aligned}', text: 'Subtract with the opponent first, which gives a negative gap because the Comets are the stronger side.' },
        { tex: '10^{-400 / 400} = 10^{-1} = 0.1', text: 'Divide by 400 to get the exponent, then note that 10 to the power negative 1 is one tenth.' },
        { tex: 'E = \\frac{1}{1 + 0.1} = \\frac{1}{1.1} \\approx 0.91', text: 'Add 1 and divide, using a calculator, to turn the edge into an expected score.' },
      ],
      answer: 'E \\approx 0.91',
    },
    art: elevenFig,
    alt: { title: 'Ten parts out of eleven', text: 'Multiply the top and the bottom of 1 over 1.1 by 10 and it becomes 10 over 11. So a team that leads by 400 points holds 10 of the 11 equal parts of the game, and the other team holds 1 part. Ten elevenths is about 0.91, and one eleventh is about 0.09.' },
  },
  {
    kind: 'example',
    head: 'Update after an expected win',
    body: 'The Falcons (1700) beat the Comets (1500), as predicted. The table gives the Falcons E = 0.76. With K = 20, what is the Falcons\' new rating?',
    steps: {
      steps: [
        { tex: '\\text{actual} - E = 1 - 0.76 = 0.24', text: 'Find the surprise first, using actual equals 1 because the Falcons won the game.' },
        { tex: 'K \\times 0.24 = 20 \\times 0.24 = 4.8', text: 'Multiply the surprise by K to turn it into a number of rating points.' },
        { tex: '1700 + 4.8 = 1704.8', text: 'Add the points to the old rating, since a result better than expected raises it.' },
      ],
      answer: 'R_{\\text{new}} = 1704.8',
    },
    art: smallStepFig,
    alt: { title: 'Share out the K points', text: 'A win can be worth at most K points, here 20. The Falcons were already expected to collect 76 percent of the game, so that part earns nothing new. Only the unexpected 24 percent pays out. Twenty-four percent of 20 points is 4.8 points, so the rating rises to 1704.8.' },
  },
  {
    kind: 'example',
    head: 'Update after an upset',
    body: 'Replay the game with the other result: the Comets (1500) beat the Falcons (1700). The Comets\' expected score was 0.24. With K = 20, what is the Comets\' new rating?',
    steps: {
      steps: [
        { tex: '\\text{actual} - E = 1 - 0.24 = 0.76', text: 'Find the surprise for the Comets, which is large because a win was not expected.' },
        { tex: '20 \\times 0.76 = 15.2', text: 'Multiply by the same K of 20 to convert the surprise into rating points.' },
        { tex: '1500 + 15.2 = 1515.2', text: 'Add the points to the old rating to get the new rating for the Comets.' },
      ],
      answer: 'R_{\\text{new}} = 1515.2',
    },
    art: upsetBarsFig,
    alt: { title: 'Compare with the favorite', text: 'When the favorite won, it gained 4.8 points. Now the underdog wins and gains 15.2 points. The two gains add up to 20, which is K, because the two surprises 0.24 and 0.76 add up to 1. The less likely a win was, the larger its slice of K.' },
  },
  {
    kind: 'example',
    head: 'Another way: ratings trade points',
    body: 'In the upset, the Comets gained 15.2 points. What is the Falcons\' new rating? You could use the update formula again. A quicker way is to notice that the loser gives up what the winner gains.',
    steps: {
      steps: [
        { tex: '\\text{Comets: } +15.2', text: 'Start from the gain already found for the winner, so no new expected score is needed.' },
        { tex: '\\text{Falcons: } -15.2', text: 'Give the loser the opposite change, because both teams use the same K and opposite surprises.' },
        { tex: '1700 - 15.2 = 1684.8', text: 'Subtract the points from the old Falcons rating to find where they finish.' },
        { tex: '1700 + 20 \\times (0 - 0.76) = 1684.8', text: 'Check with the full formula, using actual equals 0 for a loss, and get the same value.' },
      ],
      answer: 'R_{\\text{new}} = 1684.8',
    },
    art: transferFig,
    alt: { title: 'Keep the total fixed', text: 'Before the game the two ratings add to 3200. Points only pass from one team to the other, so the total afterwards is still 3200. The Comets finish on 1515.2, so the Falcons must finish on 3200 minus 1515.2, which is 1684.8. The total acts as a built-in check.' },
  },
  {
    kind: 'example',
    head: 'What a draw does',
    body: 'The Falcons (1700, E = 0.76) and the Comets (1500, E = 0.24) play a draw. K = 20. A draw counts as actual = 0.5 for both teams. Find both new ratings.',
    steps: {
      steps: [
        { tex: '0.5 - 0.76 = -0.26', text: 'Find the surprise for the Falcons, which is negative because a draw is below their expectation.' },
        { tex: '1700 + 20 \\times (-0.26) = 1694.8', text: 'Multiply by K and add, so the favorite loses 5.2 points for failing to win.' },
        { tex: '0.5 - 0.24 = +0.26', text: 'Find the surprise for the Comets, which is positive because a draw beats their expectation.' },
        { tex: '1500 + 20 \\times 0.26 = 1505.2', text: 'Multiply by K and add, so the underdog gains the same 5.2 points.' },
      ],
      answer: '1694.8 \\text{ and } 1505.2',
    },
    alt: { title: 'Halfway between win and loss', text: 'A draw is worth half a win, so its effect sits halfway between a win and a loss. A Falcons win would add 4.8 points and a Falcons loss would take away 15.2 points. Halfway between plus 4.8 and minus 15.2 is minus 5.2, which matches the formula.' },
  },
  {
    kind: 'example',
    head: 'Home advantage',
    body: 'Teams tend to do better at home. A rating system can allow for this by adding points to the home team before finding the gap. Here the home bonus is 100. The Comets (1500) host the Falcons (1600). What is the Comets\' expected score?',
    steps: {
      steps: [
        { tex: '1500 + 100 = 1600', text: 'Add the home bonus to the home team only, because the Comets are the ones playing at home.' },
        { tex: '1600 - 1600 = 0', text: 'Find the gap using the adjusted rating, since the prediction should include the home effect.' },
        { tex: 'E = 0.5', text: 'Read the table at a gap of zero, which gives an even game for the two teams.' },
      ],
      answer: 'E = 0.5',
    },
    art: homeFig,
    alt: { title: 'Adjust the gap instead', text: 'Leave both ratings alone and work with the gap. The Comets are 100 points behind the Falcons. Playing at home is worth 100 points in their favor, which cancels the deficit exactly. A gap of zero means an even game, so the expected score is one half for each side.' },
  },
  {
    kind: 'protip',
    head: 'Pro tip: predict the direction first',
    body: 'Before any arithmetic, decide which way each rating must move. A win or a better-than-expected draw moves it up. A loss or a worse-than-expected draw moves it down. If your answer moves the wrong way, a sign has slipped.',
    table: {
      head: ['result for the team', 'actual − E', 'rating'],
      rows: [
        ['favorite wins', 'small, positive', 'up a little'],
        ['underdog wins', 'large, positive', 'up a lot'],
        ['favorite loses', 'large, negative', 'down a lot'],
        ['underdog loses', 'small, negative', 'down a little'],
      ],
      note: 'The change can never be bigger than K.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: subtracting the ratings the wrong way',
    body: 'In the exponent the opponent\'s rating comes first. If you put your own team first, you get the other team\'s expected score. Check the answer: the higher-rated team must have E above 0.5.',
    compare: {
      cols: [
        { title: 'Wrong way round', tex: '\\begin{array}{l} \\frac{1}{1 + 10^{(1700 - 1500)/400}} \\\\ \\approx 0.24 \\end{array}', lines: ['Says the 1700 team is the underdog', 'That is the opponent\'s E'], tone: 'bad' },
        { title: 'Correct', tex: '\\begin{array}{l} \\frac{1}{1 + 10^{(1500 - 1700)/400}} \\\\ \\approx 0.76 \\end{array}', lines: ['Opponent minus team', 'Stronger team is above 0.5'], tone: 'ok' },
      ],
      note: 'If you do swap them by accident, 1 minus your answer is the right one.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: home upset with K = 32',
    body: 'Home advantage is worth 100 points and K = 32. The Comets (1400) host the Falcons (1700), and the Comets win. Find the Comets\' new rating. The home bonus is used only for the prediction. The update starts from the real rating, 1400.',
    steps: {
      steps: [
        { tex: '1400 + 100 = 1500', text: 'Add the home bonus to the Comets for the prediction, because they are the home team.' },
        { tex: '1500 - 1700 = -200 \\;\\Rightarrow\\; E = 0.24', text: 'Find the adjusted gap and read the table, which makes the Comets the clear underdog.' },
        { tex: '1 - 0.24 = 0.76', text: 'Work out the surprise with actual equal to 1, since the Comets won the game.' },
        { tex: '32 \\times 0.76 = 24.32', text: 'Multiply the surprise by K, which is 32 here, to get the rating points gained.' },
        { tex: '1400 + 24.32 = 1424.32', text: 'Add the gain to the real rating of 1400, not the adjusted 1500 used for predicting.' },
      ],
      answer: 'R_{\\text{new}} = 1424.32',
    },
  },
  {
    kind: 'summary',
    head: 'Ratings in three steps',
    body: 'The gap between two ratings gives each team an expected score. The two expected scores add to 1. After the game, add K × (actual − expected) to the old rating, so upsets move ratings the most. A home team gets bonus points before you find the gap.',
    art: threeStepsFig,
  },
];

export const ODDS_SLIDES_U07_08: SlideBank = {
  'ODDS-7': ODDS_7,
  'ODDS-8': ODDS_8,
};
