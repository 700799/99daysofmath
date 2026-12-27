import type { LessonSlide, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, dot, line, path, rect, text } from '../slideArt';

// Sports Odds slide decks, units 11 and 12: real Super Bowls and NBA Finals.
// Every score, spread, total and price is taken from src/data/odds/realFinals.ts.
// Every figure draws the numbers its slide works with.

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const title = (s: string) => text(W / 2, 26, s, { size: 13, fill: VIO });
const soft = (c: string) => `${c}33`;
const neg = (v: number) => String(v).replace('-', '−');

// ══════════════════════════ Unit 11 figures ══════════════════════════

/** The Super Bowl LVI scoreboard with its two lines underneath. */
const scoreboardLviFig = (() => {
  let b = title('Super Bowl LVI, 2022');
  b += rect(60, 44, 280, 96, INK, 'none', 2, 10);
  b += line(200, 56, 200, 130, INK, 1.4, '4 4', 0.5);
  b += text(130, 70, 'Rams', { size: 12, op: 0.75 }) + text(130, 118, '23', { size: 30, fill: SKY });
  b += text(270, 70, 'Bengals', { size: 12, op: 0.75 }) + text(270, 118, '20', { size: 30, fill: ROSE });
  b += rect(36, 158, 158, 48, AMB, soft(AMB), 2.2, 8) + rect(206, 158, 158, 48, VIO, soft(VIO), 2.2, 8);
  b += text(115, 178, 'spread: Rams by 4.5', { size: 11, fill: AMB }) + text(115, 196, 'won by 3: no cover', { size: 11 });
  b += text(285, 178, 'total line: 48.5', { size: 11, fill: VIO }) + text(285, 196, '43 points: under', { size: 11 });
  b += text(200, 236, 'two lines, two separate results', { size: 11, op: 0.75 });
  return art('A scoreboard reading Rams 23, Bengals 20. Below it, one box says the spread was Rams by 4.5 and they won by 3, so no cover. A second box says the total line was 48.5 and 43 points were scored, so under', b, 'One final score answers two different questions.');
})();

/** Super Bowl LX as two bars, with the spread sliced off the favorite. */
const handicapFig = (() => {
  const base = 200, k = 4;
  let b = title('Take the spread off the favorite');
  b += line(40, base, 360, base, INK, 1.8, undefined, 0.6);
  b += rect(70, base - 24.5 * k, 60, 24.5 * k, SKY, soft(SKY), 2.4, 3) + rect(70, base - 29 * k, 60, 4.5 * k, AMB, soft(AMB), 2.4, 3);
  b += rect(250, base - 13 * k, 60, 13 * k, ROSE, soft(ROSE), 2.4, 3);
  b += text(100, 76, '29', { size: 14, fill: SKY }) + text(280, 140, '13', { size: 14, fill: ROSE });
  b += text(138, 97, '−4.5', { size: 12, fill: AMB, anchor: 'start' }) + text(138, 128, '24.5 left', { size: 12, fill: SKY, anchor: 'start' });
  b += line(130, base - 24.5 * k, 330, base - 24.5 * k, SKY, 1.4, '5 4');
  b += text(100, 220, 'Seahawks', { size: 12 }) + text(280, 220, 'Patriots', { size: 12 });
  b += text(200, 246, '24.5 is still more than 13: covered', { size: 11, fill: EMR });
  return art('Two bars for Super Bowl LX. The Seahawks bar of 29 has the top 4.5 points sliced off, leaving 24.5, which is still taller than the Patriots bar of 13', b, 'Covering means the favorite still leads after the spread is taken away.');
})();

/** The Rams' margin on a line cut into lose, win-but-no-cover, and cover. */
const zonesFig = (() => {
  const X = (m: number) => 50 + 25 * (m + 3);
  let b = title('Super Bowl LVI: three zones');
  b += rect(X(-3), 120, X(0) - X(-3), 40, ROSE, soft(ROSE), 1.4, 2) + rect(X(0), 120, X(4.5) - X(0), 40, AMB, soft(AMB), 1.4, 2) + rect(X(4.5), 120, X(9) - X(4.5), 40, EMR, soft(EMR), 1.4, 2);
  b += line(X(-3), 140, X(9), 140, INK, 2);
  for (const m of [-3, 0, 3, 6, 9]) b += line(X(m), 134, X(m), 146, INK, 1.4) + text(X(m), 180, neg(m), { size: 10, op: 0.7 });
  b += text(87, 108, 'lose', { size: 11, fill: ROSE }) + text(181, 108, 'win, no cover', { size: 11, fill: AMB }) + text(294, 108, 'cover', { size: 11, fill: EMR });
  b += line(X(4.5), 90, X(4.5), 166, VIO, 1.8, '4 3') + text(X(4.5), 84, 'spread 4.5', { size: 11, fill: VIO });
  b += dot(X(3), 140, 6, SKY) + text(200, 212, 'Rams won by 3', { size: 12, fill: SKY });
  b += text(200, 240, '3 − 4.5 = −1.5, below zero', { size: 11, op: 0.8 });
  return art('A number line of the Rams winning margin from minus 3 to 9, split into three zones: lose below 0, win but no cover from 0 to 4.5, and cover above 4.5. A point at 3 sits in the middle zone', b, 'Between 0 and the spread, the favorite wins the game and still does not cover.');
})();

/** Line against points scored for three Super Bowls. */
const totalsBarsFig = (() => {
  const base = 205, k = 2;
  const pair = (x: number, ln: number, pts: number, c: string) =>
    rect(x, base - ln * k, 34, ln * k, INK, 'none', 2, 3) + rect(x + 38, base - pts * k, 34, pts * k, c, soft(c), 2.2, 3) +
    text(x + 17, base - ln * k - 6, String(ln), { size: 11 }) + text(x + 55, base - pts * k - 6, String(pts), { size: 11, fill: c });
  let b = title('Line against points scored');
  b += line(36, base, 364, base, INK, 1.8, undefined, 0.6);
  b += pair(50, 49, 74, EMR) + pair(160, 47, 47, AMB) + pair(270, 56, 16, ROSE);
  b += text(86, 222, 'LII: over', { size: 11, fill: EMR }) + text(196, 222, 'LVIII: push', { size: 11, fill: AMB }) + text(306, 222, 'LIII: under', { size: 11, fill: ROSE });
  b += text(200, 246, 'outline = line, filled = points scored', { size: 11, op: 0.75 });
  return art('Three pairs of bars. Super Bowl LII: line 49, 74 points scored, over. Super Bowl LVIII: line 47, 47 points scored, a push. Super Bowl LIII: line 56, 16 points scored, under', b, 'Taller than the outline is over, shorter is under, level is a push.');
})();

/** A sum-and-difference tape diagram for Super Bowl LIV. */
const tapeFig = (() => {
  let b = title('Sum 53, difference 1.5');
  b += rect(50, 70, 220, 34, SKY, soft(SKY), 2.4, 3) + rect(270, 70, 40, 34, AMB, soft(AMB), 2.4, 3);
  b += rect(50, 124, 220, 34, ROSE, soft(ROSE), 2.4, 3);
  b += text(26, 92, 'fav', { size: 11 }) + text(26, 146, 'dog', { size: 11 });
  b += text(160, 92, 'same as underdog', { size: 11, fill: SKY }) + text(290, 60, '+1.5', { size: 12, fill: AMB });
  b += text(160, 146, 'underdog', { size: 11, fill: ROSE });
  b += line(326, 70, 326, 158, VIO, 2) + line(320, 70, 332, 70, VIO, 2) + line(320, 158, 332, 158, VIO, 2);
  b += text(360, 110, 'total', { size: 11, fill: VIO }) + text(360, 128, '53', { size: 14, fill: VIO });
  b += text(200, 190, 'two equal tapes = 53 − 1.5 = 51.5', { size: 12 });
  b += text(200, 214, 'underdog 25.75, favorite 27.25', { size: 12, fill: EMR });
  return art('A tape diagram. The favorite tape is the same length as the underdog tape plus an extra piece of 1.5. Together the two tapes total 53. The underdog is 25.75 and the favorite is 27.25', b, 'Remove the extra 1.5 and two equal tapes are left.');
})();

/** The Chiefs' margin in Super Bowl LIV against the spread of 1.5. */
const lineLivFig = (() => {
  const X = (m: number) => 40 + 16 * (m + 5);
  let b = title('Super Bowl LIV: Chiefs margin');
  b += line(40, 150, 360, 150, INK, 2);
  for (const m of [-5, 0, 5, 10, 15]) b += line(X(m), 144, X(m), 156, INK, 1.4) + text(X(m), 174, neg(m), { size: 10, op: 0.7 });
  b += line(X(1.5), 108, X(1.5), 156, VIO, 1.8, '4 3') + text(X(1.5), 100, 'spread 1.5', { size: 11, fill: VIO });
  b += dot(X(11), 150, 6, EMR) + text(X(11), 130, 'won by 11', { size: 11, fill: EMR });
  b += arrow(X(1.5) + 2, 196, X(11) - 2, 196, AMB, 2.2);
  b += text(220, 218, '11 − 1.5 = 9.5 past the spread', { size: 12, fill: AMB });
  return art('A number line of the Chiefs winning margin from minus 5 to 15. The spread is marked at 1.5 and the real margin at 11, with an arrow of length 9.5 between them', b, 'The margin sits 9.5 points to the right of the spread.');
})();

/** Super Bowl XLII scoreboard, with the margin and the miss. */
const scoreXliiFig = (() => {
  let b = title('Super Bowl XLII, 2008');
  b += rect(60, 44, 280, 90, INK, 'none', 2, 10);
  b += line(200, 54, 200, 124, INK, 1.4, '4 4', 0.5);
  b += text(130, 68, 'Patriots', { size: 12, op: 0.75 }) + text(130, 112, '14', { size: 28, fill: SKY });
  b += text(270, 68, 'Giants', { size: 12, op: 0.75 }) + text(270, 112, '17', { size: 28, fill: ROSE });
  b += text(200, 160, 'Patriots favored by 12', { size: 12, fill: VIO });
  b += text(200, 184, 'margin = 14 − 17 = −3', { size: 12 });
  b += text(200, 210, '−3 − 12 = −15', { size: 14, fill: ROSE });
  b += text(200, 238, '15 points short of covering', { size: 11, op: 0.75 });
  return art('A scoreboard reading Patriots 14, Giants 17. The Patriots were favored by 12. The margin is 14 minus 17, which is minus 3, and minus 3 minus 12 is minus 15', b, 'When the underdog wins, the favorite\'s margin is negative.');
})();

/** The two scores of Super Bowl LII stacked end to end against the line of 49. */
const stackLiiFig = (() => {
  const k = 4;
  let b = title('Super Bowl LII: 74 points');
  b += rect(40, 90, 41 * k, 40, EMR, soft(EMR), 2.4, 3) + rect(40 + 41 * k, 90, 33 * k, 40, SKY, soft(SKY), 2.4, 3);
  b += text(122, 115, 'Eagles 41', { size: 12, fill: EMR }) + text(270, 115, 'Patriots 33', { size: 12, fill: SKY });
  b += line(40 + 49 * k, 70, 40 + 49 * k, 150, VIO, 1.8, '4 3') + text(40 + 49 * k, 62, 'line 49', { size: 11, fill: VIO });
  b += arrow(40 + 49 * k + 2, 168, 40 + 74 * k - 2, 168, AMB, 2.2) + text(286, 188, '25 over', { size: 12, fill: AMB });
  b += text(200, 228, '41 + 33 = 74, and 74 > 49', { size: 12 });
  return art('A bar made of Eagles 41 and Patriots 33 placed end to end, reaching 74. A marker at 49 shows the total line, and an arrow of 25 shows how far the bar runs past it', b, 'Put the two scores end to end and see where the line falls.');
})();

/** Whole-number totals on a line: 47 can be hit, 48.5 cannot. */
const pushFig = (() => {
  const X = (t: number) => 50 + 50 * (t - 44);
  let b = title('Super Bowl LVIII: exactly on the line');
  b += line(40, 140, 360, 140, INK, 2);
  for (let t = 44; t <= 50; t++) b += dot(X(t), 140, t === 47 ? 7 : 4, t === 47 ? AMB : INK) + text(X(t), 170, String(t), { size: 10, op: 0.7 });
  b += text(X(47), 116, 'line 47 = 47 points', { size: 12, fill: AMB });
  b += line(X(48.5), 124, X(48.5), 156, VIO, 1.8, '4 3') + text(290, 92, 'a line of 48.5', { size: 11, fill: VIO });
  b += line(X(48.5), 98, X(48.5), 122, VIO, 1.2, undefined, 0.5);
  b += text(200, 208, 'scores are whole numbers', { size: 11, op: 0.8 });
  b += text(200, 230, 'a total can land on 47, never on 48.5', { size: 11, op: 0.8 });
  return art('A number line of total points from 44 to 50 with a dot on each whole number. The dot at 47 is highlighted as the line and the real total. A dashed marker at 48.5 falls between two dots', b, 'A half-point line sits in a gap that no total can reach.');
})();

/** Half the total in the middle, half the spread out each way. */
const middleFig = (() => {
  const X = (v: number) => 40 + 64 * (v - 24);
  let b = title('Start in the middle');
  b += line(40, 146, 360, 146, INK, 2);
  for (let v = 24; v <= 29; v++) b += line(X(v), 140, X(v), 152, INK, 1.4) + text(X(v), 176, String(v), { size: 10, op: 0.7 });
  b += text(200, 100, 'half of 53 = 26.5', { size: 11, fill: VIO }) + line(200, 108, 200, 146, VIO, 1.8, '4 3');
  b += arrow(196, 126, X(25.75) + 2, 126, ROSE, 2) + arrow(204, 126, X(27.25) - 2, 126, SKY, 2);
  b += text(118, 130, '−0.75', { size: 11, fill: ROSE }) + text(282, 130, '+0.75', { size: 11, fill: SKY });
  b += dot(X(25.75), 146, 6, ROSE) + dot(X(27.25), 146, 6, SKY) + dot(200, 146, 4, VIO);
  b += text(X(25.75), 204, '25.75', { size: 12, fill: ROSE }) + text(X(27.25), 204, '27.25', { size: 12, fill: SKY });
  b += text(200, 238, 'half the spread each way: 1.5 ÷ 2 = 0.75', { size: 11, op: 0.8 });
  return art('A number line from 24 to 29. The middle point 26.5 is half of 53. One arrow steps 0.75 left to 25.75 and another steps 0.75 right to 27.25', b, 'The two implied scores sit the same distance either side of half the total.');
})();

/** The total line of 56 against the 16 points really scored in Super Bowl LIII. */
const errorFig = (() => {
  const base = 200, k = 2.5;
  let b = title('Super Bowl LIII: the total');
  b += line(70, base, 340, base, INK, 1.8, undefined, 0.6);
  b += rect(100, base - 56 * k, 60, 56 * k, INK, 'none', 2.2, 4) + rect(230, base - 16 * k, 60, 16 * k, ROSE, soft(ROSE), 2.4, 4);
  b += text(130, 52, '56', { size: 14 }) + text(260, 152, '16', { size: 14, fill: ROSE });
  b += text(130, 220, 'line', { size: 12 }) + text(260, 220, 'actual', { size: 12, fill: ROSE });
  b += line(160, base - 56 * k, 326, base - 56 * k, INK, 1.4, '5 4');
  b += arrow(320, base - 56 * k + 3, 320, base - 16 * k - 2, AMB, 2.2);
  b += text(356, 116, '−40', { size: 14, fill: AMB });
  b += text(200, 246, 'error = actual − line = 16 − 56', { size: 11, op: 0.8 });
  return art('Two bars for the Super Bowl LIII total: a line of 56 and an actual total of 16, with a downward arrow marking the error of minus 40', b, 'A negative error means fewer points than the line said.');
})();

/** The three reads of a final score. */
const threeReadsFig = (() => {
  const rows = ['1. margin − spread: cover, push or not', '2. both scores added, against the total', '3. (total ± spread) ÷ 2: implied scores'];
  const cols = [SKY, AMB, EMR];
  let b = title('Three reads of one game');
  rows.forEach((r, i) => {
    b += rect(50, 44 + i * 60, 300, 44, cols[i], soft(cols[i]), 2.4, 10);
    b += text(200, 71 + i * 60, r, { size: 11, fill: cols[i] });
  });
  b += text(200, 240, 'error = actual − line', { size: 12 });
  return art('Three stacked boxes: margin minus spread tells cover, push or not; both scores added are compared with the total; total plus or minus spread, halved, gives the implied scores. Underneath: error equals actual minus line', b, 'Every question in this unit is one of these three reads, or an error.');
})();

// ══════════════════════════ Unit 12 figures ══════════════════════════

/** The 2016 Finals prices as two cards with their implied chances. */
const pricesFig = (() => {
  let b = title('NBA Finals 2016: the prices');
  b += rect(40, 44, 140, 84, SKY, soft(SKY), 2.6, 12) + rect(220, 44, 140, 84, ROSE, soft(ROSE), 2.6, 12);
  b += text(110, 68, 'Warriors', { size: 12, fill: SKY }) + text(110, 110, '−220', { size: 26, fill: SKY });
  b += text(290, 68, 'Cavaliers', { size: 12, fill: ROSE }) + text(290, 110, '+180', { size: 26, fill: ROSE });
  b += rect(40, 150, 220, 18, SKY, SKY, 1, 3) + text(268, 164, '68.75%', { size: 11, fill: SKY, anchor: 'start' });
  b += rect(40, 180, 114.3, 18, ROSE, ROSE, 1, 3) + text(162, 194, '35.7%', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(200, 234, 'Cavaliers won the series 4–3', { size: 12, fill: EMR });
  return art('Two price cards for the 2016 NBA Finals: Warriors minus 220 and Cavaliers plus 180. Bars underneath show implied chances of 68.75 percent and 35.7 percent. The Cavaliers won the series 4 games to 3', b, 'Each price hides a chance. Together the two chances come to more than 100%.');
})();

/** The two implied chances of 2016 laid end to end, running past 100%. */
const overflowFig = (() => {
  const k = 2.8;
  let b = title('More than 100%');
  b += rect(40, 100, 68.75 * k, 44, SKY, soft(SKY), 2.4, 3) + rect(40 + 68.75 * k, 100, 100, 44, ROSE, soft(ROSE), 2.4, 3);
  b += rect(320, 100, 12.5, 44, AMB, AMB, 1, 2);
  b += text(136, 127, '68.75%', { size: 12, fill: SKY }) + text(274, 127, '35.7%', { size: 12, fill: ROSE });
  b += text(136, 90, 'Warriors −220', { size: 11, fill: SKY }) + text(260, 90, 'Cavaliers +180', { size: 11, fill: ROSE });
  b += line(320, 82, 320, 160, INK, 1.8, '4 3') + text(340, 74, '100%', { size: 11 });
  b += text(326, 178, 'margin', { size: 11, fill: AMB }) + text(326, 196, '4.5%', { size: 12, fill: AMB });
  b += text(170, 226, '68.75% + 35.7% ≈ 104.5%', { size: 13 });
  return art('A bar of 68.75 percent for the Warriors followed by a bar of 35.7 percent for the Cavaliers. Together they run past a marker at 100 percent, and the extra piece is labelled margin, 4.5 percent', b, 'The piece that sticks out past 100% is the margin.');
})();

/** A 100-cent contract bar that doubles as a probability bar. */
const centsFig = (() => {
  const k = 3.2;
  let b = title('One contract, 100 cents');
  b += text(200, 64, 'pays 100¢ if Yes, 0¢ if No', { size: 12 });
  b += rect(40, 86, 67 * k, 44, EMR, soft(EMR), 2.4, 3) + rect(40 + 67 * k, 86, 33 * k, 44, VIO, soft(VIO), 2.4, 3);
  b += text(147, 113, 'Seahawks Yes 67¢', { size: 12, fill: EMR }) + text(307, 113, 'Patriots 33¢', { size: 11, fill: VIO });
  b += line(40, 150, 360, 150, INK, 1.8);
  for (const c of [0, 25, 50, 75, 100]) b += line(40 + c * k, 144, 40 + c * k, 156, INK, 1.4) + text(40 + c * k, 174, String(c), { size: 10, op: 0.7 });
  b += text(200, 198, 'cents paid = chance in percent', { size: 11, op: 0.8 });
  b += text(200, 232, '67 + 33 = 100: no extra in the prices', { size: 12, fill: AMB });
  return art('A bar 100 cents long split into 67 cents for a Seahawks Yes contract and 33 cents for the Patriots, above a scale from 0 to 100. The cents paid equal the chance in percent', b, 'The same bar is a price in cents and a chance in percent.');
})();

/** Six boxes, one shaded: a chance of about 1 in 6. */
const sixFig = (() => {
  let b = title('A 1 in 6 chance');
  b += text(200, 66, '+500 implies about 16.7%', { size: 12 });
  for (let i = 0; i < 6; i++) b += rect(47 + i * 52, 86, 46, 46, i === 0 ? AMB : INK, i === 0 ? AMB : 'none', 2.2, 6);
  b += text(70, 113, 'upset', { size: 11, fill: '#fff' });
  b += text(200, 162, 'about 1 series in every 6', { size: 12, fill: AMB });
  b += text(200, 200, '2004: Pistons +500 won', { size: 11, fill: EMR });
  b += text(200, 222, '2025: Pacers +500 lost', { size: 11, fill: ROSE });
  return art('Six boxes in a row with one shaded and labelled upset, showing a chance of about 1 in 6. Notes say the 2004 Pistons at plus 500 won and the 2025 Pacers at plus 500 lost', b, 'A 1 in 6 chance is small, and it still comes up.');
})();

/** Super Bowl favorites: outright, against the spread, and totals. */
const recordFig = (() => {
  const base = 196, k = 3;
  const bar = (x: number, v: number, c: string) => rect(x, base - v * k, 36, v * k, c, soft(c), 2.2, 3) + text(x + 18, base - v * k - 6, String(v), { size: 11, fill: c });
  let b = title('Super Bowls I to LIX');
  b += line(36, base, 364, base, INK, 1.8, undefined, 0.6);
  b += bar(50, 37, EMR) + bar(92, 21, ROSE) + bar(160, 28, EMR) + bar(202, 28, ROSE) + bar(270, 29, SKY) + bar(312, 28, AMB);
  b += text(89, 214, 'won / lost', { size: 11 }) + text(199, 214, 'spread W / L', { size: 11 }) + text(309, 214, 'over / under', { size: 11 });
  b += text(200, 240, '58 with a favorite, 58 with a listed total; pushes: 2 and 1', { size: 11, op: 0.75 });
  return art('Three pairs of bars for Super Bowls I to LIX: in the 58 games with a favorite, 37 wins and 21 losses outright and 28 wins and 28 losses against the spread; in the 58 games with a listed total, 29 overs against 28 unders', b, 'Outright the bars are lopsided. Against the lines they are level.');
})();

/** Stake and profit for each side of the 2016 market. */
const splitFig = (() => {
  let b = title('Stake and profit, in points');
  b += text(40, 60, 'Warriors −220', { size: 11, fill: SKY, anchor: 'start' });
  b += rect(40, 68, 220, 30, SKY, soft(SKY), 2.2, 3) + rect(260, 68, 100, 30, INK, 'none', 2, 3);
  b += text(150, 88, 'stake 220', { size: 11, fill: SKY }) + text(310, 88, 'win 100', { size: 11 });
  b += text(200, 118, '220 ÷ 320 = 68.75%', { size: 12 });
  b += text(40, 150, 'Cavaliers +180', { size: 11, fill: ROSE, anchor: 'start' });
  b += rect(40, 158, 100, 30, ROSE, soft(ROSE), 2.2, 3) + rect(140, 158, 180, 30, INK, 'none', 2, 3);
  b += text(90, 178, 'stake 100', { size: 11, fill: ROSE }) + text(230, 178, 'win 180', { size: 11 });
  b += text(200, 208, '100 ÷ 280 ≈ 35.7%', { size: 12 });
  b += text(200, 240, 'implied chance = stake ÷ total returned', { size: 11, op: 0.75 });
  return art('Two bars. The Warriors bar is a stake of 220 points beside a win of 100, so 220 out of 320 is 68.75 percent. The Cavaliers bar is a stake of 100 beside a win of 180, so 100 out of 280 is about 35.7 percent', b, 'The shaded part of each bar is the implied chance.');
})();

/** Listed chances scaled down so they fill exactly 100%. */
const squeezeFig = (() => {
  const k = 2.8;
  let b = title('Squeeze the sum back to 100%');
  b += text(40, 60, 'listed: 104.5%', { size: 11, anchor: 'start' });
  b += rect(40, 68, 68.75 * k, 28, SKY, soft(SKY), 2.2, 3) + rect(40 + 68.75 * k, 68, 35.714 * k, 28, ROSE, soft(ROSE), 2.2, 3);
  b += text(136, 87, '68.75%', { size: 11, fill: SKY }) + text(282, 87, '35.7%', { size: 11, fill: ROSE });
  b += text(40, 136, 'fair: 100%', { size: 11, anchor: 'start' });
  b += rect(40, 144, 65.81 * k, 28, SKY, soft(SKY), 2.2, 3) + rect(40 + 65.81 * k, 144, 34.19 * k, 28, ROSE, soft(ROSE), 2.2, 3);
  b += text(132, 163, '65.8%', { size: 11, fill: SKY }) + text(272, 163, '34.2%', { size: 11, fill: ROSE });
  b += line(320, 56, 320, 182, INK, 1.6, '4 3') + text(350, 124, '100%', { size: 11 });
  b += arrow(200, 102, 200, 128, AMB, 2) + text(244, 120, '÷ 1.0446', { size: 11, fill: AMB });
  b += text(200, 210, 'each share divided by the same sum', { size: 11, op: 0.8 });
  b += text(200, 234, '65.8% + 34.2% = 100%', { size: 12, fill: EMR });
  return art('Two rows of bars. The listed row shows 68.75 percent and 35.7 percent running past a 100 percent marker. The fair row shows 65.8 percent and 34.2 percent ending exactly at the marker, after dividing by 1.0446', b, 'Dividing both shares by the sum shrinks the bar to exactly 100%.');
})();

/** The fair split of 2016 as 77 parts to 40 parts. */
const ratioTapeFig = (() => {
  const a = (77 / 117) * 320;
  let b = title('The same split as a ratio');
  b += rect(40, 100, a, 40, SKY, soft(SKY), 2.4, 3) + rect(40 + a, 100, 320 - a, 40, ROSE, soft(ROSE), 2.4, 3);
  b += text(145, 125, '77 parts', { size: 12, fill: SKY }) + text(305, 125, '40 parts', { size: 12, fill: ROSE });
  b += text(145, 90, 'Warriors', { size: 11, fill: SKY }) + text(305, 90, 'Cavaliers', { size: 11, fill: ROSE });
  b += line(40, 158, 360, 158, INK, 1.8) + line(40, 152, 40, 164, INK, 1.8) + line(360, 152, 360, 164, INK, 1.8);
  b += text(200, 180, '117 parts in all', { size: 12 });
  b += text(200, 212, '77 ÷ 117 ≈ 65.8%', { size: 13, fill: EMR });
  b += text(200, 236, '40 ÷ 117 ≈ 34.2%', { size: 12, op: 0.8 });
  return art('A tape of 117 equal parts split into 77 parts for the Warriors and 40 parts for the Cavaliers. 77 out of 117 is about 65.8 percent and 40 out of 117 is about 34.2 percent', b, 'A ratio of 77 to 40 already adds to one whole, so no margin is left.');
})();

/** The Seahawks' chance three ways: listed moneyline, fair moneyline, contract. */
const twoMarketsFig = (() => {
  const k = 2.2, x0 = 130;
  const row = (y: number, lab: string, v: number, c: string) =>
    text(x0 - 8, y + 17, lab, { size: 11, anchor: 'end' }) + rect(x0, y, v * k, 26, c, soft(c), 2.2, 3) + text(x0 + v * k + 16, y + 17, `${v}%`, { size: 11, fill: c, anchor: 'start' });
  let b = title('Seahawks, Super Bowl LX');
  b += row(54, '−230 as listed', 69.7, SKY) + row(102, '−230 made fair', 66.9, AMB) + row(150, '67¢ contract', 67, EMR);
  b += line(x0 + 67 * k, 46, x0 + 67 * k, 186, EMR, 1.4, '4 3');
  b += text(200, 216, 'take out the margin: 69.7 ÷ 104.2 ≈ 66.9', { size: 11, op: 0.8 });
  b += text(200, 240, 'the two markets nearly agree', { size: 11, fill: EMR });
  return art('Three bars for the Seahawks in Super Bowl LX: 69.7 percent from the moneyline minus 230 as listed, 66.9 percent once the margin is removed, and 67 percent from a 67 cent contract', b, 'Most of the gap between the two prices is the moneyline\'s margin.');
})();

/** The only winning path from 3 games to 1 down. */
const comebackTreeFig = (() => {
  const win: [number, number][] = [[40, 150], [130, 112], [220, 82], [310, 58]];
  const out: [number, number][] = [[130, 190], [220, 152], [310, 118]];
  let b = title('Down 3–1: three games to win');
  for (let i = 0; i < 3; i++) {
    b += line(win[i][0], win[i][1], win[i + 1][0], win[i + 1][1], EMR, 2.4);
    b += line(win[i][0], win[i][1], out[i][0], out[i][1], ROSE, 1.8, '4 3');
    b += dot(out[i][0], out[i][1], 5, ROSE) + text(out[i][0], out[i][1] + 20, 'out', { size: 11, fill: ROSE });
  }
  b += dot(40, 150, 6, INK) + dot(130, 112, 6, EMR) + dot(220, 82, 6, EMR) + dot(310, 58, 6, EMR);
  b += text(126, 98, 'win G5', { size: 11, fill: EMR }) + text(216, 68, 'win G6', { size: 11, fill: EMR }) + text(322, 44, 'win G7', { size: 11, fill: EMR });
  b += text(76, 122, '½', { size: 12, fill: AMB }) + text(170, 86, '½', { size: 12, fill: AMB }) + text(262, 58, '½', { size: 12, fill: AMB });
  b += text(366, 64, '1/8', { size: 14, fill: VIO });
  b += text(200, 240, '½ × ½ × ½ = 1/8 = 12.5%', { size: 13, fill: EMR });
  return art('A tree for a team trailing 3 games to 1. One path wins game 5, game 6 and game 7, each with chance one half, ending at one eighth. Every other branch is a loss that ends the series', b, 'Only one path wins the series. Every other branch ends it.');
})();

/** Listed chances of five real Finals underdogs. */
const underdogsFig = (() => {
  const base = 190, k = 3;
  const rows: [string, string, number, boolean][] = [['2011', 'Mavericks', 39.2, true], ['2013', 'Spurs', 35.7, false], ['2016', 'Cavaliers', 35.7, true], ['2019', 'Raptors', 30.3, true], ['2021', 'Bucks', 38.5, true]];
  let b = title('Five underdogs, listed chance');
  b += line(30, base, 370, base, INK, 1.8, undefined, 0.6);
  rows.forEach(([yr, team, p, won], i) => {
    const cx = 64 + i * 68, c = won ? EMR : ROSE;
    b += rect(cx - 20, base - p * k, 40, p * k, c, soft(c), 2.2, 3);
    b += text(cx, base - p * k - 6, `${p}%`, { size: 10, fill: c }) + text(cx, 206, yr, { size: 11 }) + text(cx, 222, team, { size: 10, op: 0.8 });
  });
  b += text(200, 247, 'green won the series, red lost', { size: 10, op: 0.75 });
  return art('Five bars of listed underdog chances in NBA Finals: 2011 Mavericks 39.2 percent, 2013 Spurs 35.7 percent, 2016 Cavaliers 35.7 percent, 2019 Raptors 30.3 percent and 2021 Bucks 38.5 percent. Four bars are marked as series won and the Spurs bar as lost', b, 'Each bar is well below one half, and together they add to about 1.8 wins.');
})();

/** A normal curve of margins centered on a spread of 12, with the tail below zero shaded. */
const tailFig = (() => {
  const X = (m: number) => 40 + ((m + 24) / 72) * 320;
  const Y = (m: number) => 190 - 120 * Math.exp(-(((m - 12) / 12) ** 2) / 2);
  let b = title('A 12-point favorite can lose');
  let tail = `M ${n1(X(-24))} 190`;
  for (let m = -24; m <= 0; m += 1) tail += ` L ${n1(X(m))} ${n1(Y(m))}`;
  tail += ` L ${n1(X(0))} 190 Z`;
  b += path(tail, ROSE, 1.2, soft(ROSE));
  let d = '';
  for (let j = 0; j <= 72; j++) d += `${j ? ' L' : 'M'} ${n1(X(-24 + j))} ${n1(Y(-24 + j))}`;
  b += path(d, SKY, 2.6);
  b += line(40, 190, 360, 190, INK, 1.8);
  for (const m of [-24, -12, 0, 12, 24, 36, 48]) b += line(X(m), 186, X(m), 194, INK, 1.4) + text(X(m), 208, neg(m), { size: 10, op: 0.7 });
  b += line(X(0), 190, X(0), 96, ROSE, 1.4, '4 3') + line(X(12), 190, X(12), 70, VIO, 1.2, '3 5', 0.6);
  b += text(200, 56, 'expected: +12', { size: 11, fill: VIO });
  b += text(84, 104, 'underdog wins', { size: 11, fill: ROSE }) + text(84, 122, 'about 16%', { size: 11, fill: ROSE });
  b += arrow(100, 130, 126, 174, ROSE, 1.6);
  b += text(200, 236, 'favorite margin, if spread 12 and SD 12', { size: 11, op: 0.8 });
  return art('A bell curve of the favorite winning margin, centered on plus 12 with a standard deviation of 12. The tail to the left of zero is shaded and labelled underdog wins, about 16 percent', b, 'Zero is one standard deviation below the expected margin of 12.');
})();

/** Real series prices placed on a probability line from 0 to 1. */
const chanceLineFig = (() => {
  const X = (p: number) => 40 + 320 * p;
  const pts: [string, number, string, number, number][] = [['+500', 100 / 600, '17%', 118, 166], ['+180', 100 / 280, '36%', 118, 166], ['−175', 175 / 275, '64%', 118, 166], ['−700', 0.875, '87.5%', 118, 166], ['−2000', 2000 / 2100, '95%', 96, 186]];
  let b = title('Prices on the 0 to 1 line');
  b += line(40, 140, 360, 140, INK, 2) + line(200, 60, 200, 196, INK, 1, '3 5', 0.4);
  for (const [lab, p, pct, yu, yd] of pts) {
    const c = lab.startsWith('+') ? ROSE : SKY;
    b += dot(X(p), 140, 5.5, c) + text(X(p), yu, lab, { size: 11, fill: c }) + text(X(p), yd, pct, { size: 11, op: 0.8 });
  }
  b += text(40, 210, '0', { size: 10, op: 0.7 }) + text(200, 210, '0.5', { size: 10, op: 0.7 }) + text(360, 210, '1', { size: 10, op: 0.7 });
  b += text(200, 240, 'plus prices sit left of 0.5, minus prices right', { size: 11, op: 0.8 });
  return art('A probability line from 0 to 1 with five real series prices marked: plus 500 at about 17 percent, plus 180 at about 36 percent, minus 175 at about 64 percent, minus 700 at 87.5 percent and minus 2000 at about 95 percent', b, 'Underdogs land left of one half and favorites land right of it.');
})();

// ══════════════════════════ Unit 11 deck ══════════════════════════

const ODDS_11: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Two lines for one game',
    body: 'Before Super Bowl LVI the Rams were favored by 4.5 points, and the over/under total was 48.5. The Rams won 23–20. Today you will use subtraction and addition to read what a spread and a total say, and check them against real final scores.',
    art: scoreboardLviFig,
  },
  {
    kind: 'concept',
    head: 'The spread is a handicap',
    body: 'A SPREAD is the number of points the favorite is expected to win by. Find the favorite\'s margin, then subtract the spread. Above zero, the favorite COVERED. Exactly zero is a PUSH. Below zero, the underdog side has it. These are closing lines as one newspaper record lists them. Sportsbooks often closed half a point apart.',
    why: 'Most finals have a clear favorite, so asking only who wins is a lopsided question. Taking a fixed number of points away from the favorite moves the question to the middle, where either answer is about equally likely. Subtracting the spread from the margin is just that handicap written as arithmetic.',
    formula: {
      tex: 'r = m - s',
      note: 'r above 0: covered. r equal to 0: push. r below 0: not covered.',
      parts: [
        { sym: 'm', means: 'the favorite\'s margin: favorite score minus underdog score', tone: 'accent' },
        { sym: 's', means: 'the spread: points the favorite is expected to win by', tone: 'warn' },
        { sym: 'r', means: 'the result against the spread, in points', tone: 'ok' },
      ],
    },
    table: {
      head: ['Super Bowl', 'favorite, spread', 'margin m', 'm − s'],
      rows: [
        ['LX', 'Seahawks, 4.5', '29 − 13 = 16', '+11.5'],
        ['LIV', 'Chiefs, 1.5', '31 − 20 = 11', '+9.5'],
        ['LVI', 'Rams, 4.5', '23 − 20 = 3', '−1.5'],
        ['XLII', 'Patriots, 12', '14 − 17 = −3', '−15'],
      ],
      mark: 0,
      note: 'Only the first two favorites covered.',
    },
    art: handicapFig,
    alt: { title: 'Give the underdog a head start', text: 'Leave the favorite alone and add the spread to the underdog instead. In Super Bowl LX the Patriots would start with 4.5 points, so their 13 becomes 17.5. The Seahawks scored 29, which is still more, so the favorite covered. Adding to one side or subtracting from the other always gives the same verdict.' },
  },
  {
    kind: 'concept',
    head: 'Winning is not the same as covering',
    body: 'In Super Bowl LVI the Rams were favored by 4.5 and beat the Bengals 23–20. They won the game. Their margin was only 3, and 3 − 4.5 = −1.5, so they did not cover. Any margin between 0 and the spread does this.',
    why: 'Winning asks whether the margin is above zero. Covering asks whether the margin is above the spread. The spread is a positive number, so there is always a gap between the two tests. A margin that lands in the gap passes the first test and fails the second one.',
    compare: {
      cols: [
        { title: 'Did the Rams win?', tex: '23 > 20', lines: ['Compare the two scores', 'Yes, by 3 points'], tone: 'ok' },
        { title: 'Did the Rams cover?', tex: '3 - 4.5 = -1.5', lines: ['Compare margin with spread', 'No, short by 1.5'], tone: 'bad' },
      ],
      note: 'Two different questions about the same final score.',
    },
    art: zonesFig,
    alt: { title: 'Count the scores they needed', text: 'With a spread of 4.5, the smallest margin that covers is 5, because margins are whole numbers. The Rams finished 3 ahead. They needed 2 more points to reach a margin of 5. A team can be ahead on the scoreboard and still be short of the number it was expected to win by.' },
  },
  {
    kind: 'concept',
    head: 'The total: over, under or push',
    body: 'The TOTAL, or OVER/UNDER, is a line for both scores added together. Add the two final scores and compare with the line. More is OVER, fewer is UNDER, equal is a PUSH. A line with a half point, such as 48.5, can never push.',
    why: 'Each team\'s score is a whole number, so the sum of the two scores is a whole number as well. A whole number can equal a line like 47, but it can never equal 48.5. That is why many lines carry a half point: every game then lands clearly on one side.',
    formula: {
      tex: 'P = F + U',
      note: 'Compare P with the total line T: over if P > T, under if P < T, push if P = T.',
      parts: [
        { sym: 'P', means: 'the points really scored by both teams together', tone: 'accent' },
        { sym: 'F', means: 'the favorite\'s final score in the game', tone: 'ok' },
        { sym: 'U', means: 'the underdog\'s final score in the game', tone: 'bad' },
      ],
    },
    art: totalsBarsFig,
    alt: { title: 'It ignores who won', text: 'The total does not care which team scored the points. A 41 to 33 game and a 33 to 41 game both have 74 points. So the total is a question about the pace of scoring, and the spread is a question about the gap between the teams. The two lines measure different things.' },
  },
  {
    kind: 'concept',
    head: 'Two lines hide two scores',
    body: 'The total says what the two scores should add to. The spread says how far apart they should be. Two numbers with a known sum and a known difference can be found. For Super Bowl LIV, total 53 and spread 1.5 give IMPLIED SCORES of 27.25 and 25.75.',
    why: 'Adding the total and the spread counts the favorite\'s score twice, because the underdog\'s score cancels out: (F + U) + (F − U) = 2F. Halving gives F. Subtracting instead cancels the favorite and leaves twice the underdog\'s score. It is a system of two equations solved by adding and subtracting.',
    formula: {
      tex: 'F = \\frac{T + s}{2} \\qquad U = \\frac{T - s}{2}',
      note: 'Super Bowl LIV: (53 + 1.5) ÷ 2 = 27.25 and (53 − 1.5) ÷ 2 = 25.75.',
      parts: [
        { sym: 'T', means: 'the total line: what the two scores should add to', tone: 'accent' },
        { sym: 's', means: 'the spread: how far apart the two scores should be', tone: 'warn' },
        { sym: 'F', means: 'the implied score of the favorite', tone: 'ok' },
        { sym: 'U', means: 'the implied score of the underdog', tone: 'bad' },
      ],
    },
    art: tapeFig,
    alt: { title: 'Guess and adjust', text: 'Guess two scores that differ by 1.5, such as 20 and 18.5. They add to 38.5, which is 14.5 short of 53. Share the shortfall equally so the gap stays the same: add 7.25 to each. That gives 27.25 and 25.75. Raising both scores by the same amount changes the sum and keeps the difference.' },
  },
  {
    kind: 'example',
    head: 'Base case: did the Chiefs cover?',
    body: 'Super Bowl LIV: the Chiefs were favored by 1.5 points and beat the 49ers 31–20. Find the margin, subtract the spread, and read the sign.',
    steps: {
      steps: [
        { tex: 'm = 31 - 20 = 11', text: 'Subtract the underdog score from the favorite score, because the margin is always measured from the favorite.' },
        { tex: 'm - s = 11 - 1.5 = 9.5', text: 'Take the spread away from the margin, since the spread is the handicap the favorite must overcome.' },
        { tex: '9.5 > 0', text: 'Read the sign of the result, and a positive number means the favorite covered the spread.' },
      ],
      answer: '+9.5 \\text{ (covered)}',
    },
    art: lineLivFig,
    alt: { title: 'Handicap the score', text: 'Take the 1.5 points off the Chiefs before comparing. Their 31 becomes 29.5. The 49ers scored 20. Since 29.5 is still more than 20, the Chiefs covered, and the gap between 29.5 and 20 is the same 9.5 points. This way you compare two scores and never work with a margin.' },
  },
  {
    kind: 'example',
    head: 'When the underdog wins outright',
    body: 'Super Bowl XLII: the Patriots were favored by 12 points. The Giants won 17–14. Keep the favorite first in the subtraction, even though the favorite lost.',
    steps: {
      steps: [
        { tex: 'm = 14 - 17 = -3', text: 'Subtract favorite minus underdog as always, which gives a negative margin because the favorite lost.' },
        { tex: 'm - s = -3 - 12 = -15', text: 'Take the spread of 12 away from the margin, moving even further below zero on the number line.' },
        { tex: '-15 < 0', text: 'Read the sign of the result, and a negative number means the favorite did not cover.' },
      ],
      answer: '-15 \\text{ (not covered)}',
    },
    art: scoreXliiFig,
    alt: { title: 'Add two shortfalls', text: 'The Patriots were expected to finish 12 points ahead. They finished 3 points behind. To get from 3 behind to 12 ahead you must climb 3 points to reach level and then 12 more. That is 15 points in all, so they missed the spread by 15.' },
  },
  {
    kind: 'example',
    head: 'Over or under?',
    body: 'Super Bowl LII: the total line was 49. The Eagles beat the Patriots 41–33. Picture the two scores placed end to end, then see where the line falls.',
    steps: {
      steps: [
        { tex: 'P = 41 + 33 = 74', text: 'Add the two final scores, because the total is about both teams together and not the winner.' },
        { tex: '74 > 49', text: 'Compare the points scored with the line, and more points than the line means over.' },
        { tex: '74 - 49 = 25', text: 'Subtract the line from the points scored to see how far past the line the game went.' },
      ],
      answer: '\\text{over, by } 25',
    },
    art: stackLiiFig,
    alt: { title: 'Count up from one score', text: 'Start with the Eagles\' 41 points. The line is 49, so only 8 more points from the Patriots would reach it. The Patriots scored 33, which is 25 more than those 8. So the game passed the line with 25 points to spare, and the result is over by 25.' },
  },
  {
    kind: 'example',
    head: 'A total that lands on the line',
    body: 'Super Bowl LVIII: the total line was 47. The Chiefs beat the 49ers 25–22 in overtime. Was the game over or under?',
    steps: {
      steps: [
        { tex: 'P = 25 + 22 = 47', text: 'Add the two final scores to get the points scored by both teams in the whole game.' },
        { tex: '47 = 47', text: 'Compare with the line of 47, and this time the two numbers are exactly the same.' },
        { tex: 'P - T = 0', text: 'Name the result: a difference of zero is a push, so it is neither over nor under.' },
      ],
      answer: '\\text{push}',
    },
    art: pushFig,
    alt: { title: 'Try to break it', text: 'Change the game by a single point either way. A total of 48 would be over and a total of 46 would be under. Only 47 itself sits on the line. With a line of 46.5 or 47.5 no such middle value exists, which is why half-point lines never push.' },
  },
  {
    kind: 'example',
    head: 'Implied scores from two lines',
    body: 'Super Bowl LIV had a spread of 1.5 (Chiefs favored) and a total of 53. What final score do those two lines point to? Use the sum and the difference.',
    steps: {
      steps: [
        { tex: 'F + U = 53 \\qquad F - U = 1.5', text: 'Write the two lines as two equations, since the total is a sum and the spread is a difference.' },
        { tex: 'F = \\frac{53 + 1.5}{2} = \\frac{54.5}{2} = 27.25', text: 'Add the equations so the underdog cancels, then halve to get the favorite alone.' },
        { tex: 'U = \\frac{53 - 1.5}{2} = \\frac{51.5}{2} = 25.75', text: 'Subtract the equations so the favorite cancels, then halve to get the underdog alone.' },
        { tex: '27.25 + 25.75 = 53', text: 'Check that the two implied scores add back to the total line, as they must.' },
      ],
      answer: '27.25 \\text{ and } 25.75',
    },
    alt: { title: 'Find one, subtract for the other', text: 'You only need one formula. Find the favorite as half of 54.5, which is 27.25. The two scores must add to 53, so the underdog is 53 minus 27.25, which is 25.75. No real team scores a quarter point. Implied scores are averages, like an expected value.' },
  },
  {
    kind: 'example',
    head: 'Another way: start from the middle',
    body: 'Go back to Super Bowl LIV, total 53 and spread 1.5. If the teams were even, each would get half the total. Then move half the spread up for the favorite and half down for the underdog.',
    steps: {
      steps: [
        { tex: '53 \\div 2 = 26.5', text: 'Halve the total first, which is the score each team would get if there were no favorite.' },
        { tex: '1.5 \\div 2 = 0.75', text: 'Halve the spread, because each team moves half of the gap away from the middle.' },
        { tex: '26.5 + 0.75 = 27.25', text: 'Step up from the middle by half the spread to reach the implied score of the favorite.' },
        { tex: '26.5 - 0.75 = 25.75', text: 'Step down from the middle by the same amount to reach the implied score of the underdog.' },
      ],
      answer: '27.25 \\text{ and } 25.75',
    },
    art: middleFig,
    alt: { title: 'Balance on the mean', text: 'Half the total, 26.5, is the mean of the two implied scores. Two numbers always sit the same distance from their mean, one above and one below. The whole gap is the spread, 1.5, so each distance is 0.75. This is the formula again, split into total over 2 plus or minus spread over 2.' },
  },
  {
    kind: 'example',
    head: 'How far off was the line?',
    body: 'A line is a forecast, and a forecast has an error: actual minus line. In Super Bowl LIII the Patriots were favored by 2.5, the total was 56, and the Patriots beat the Rams 13–3. Find the error of each line.',
    steps: {
      steps: [
        { tex: 'P = 13 + 3 = 16', text: 'Add the two final scores to get the actual total for the game.' },
        { tex: '16 - 56 = -40', text: 'Subtract the total line from the actual total, and the negative sign shows far fewer points than forecast.' },
        { tex: 'm = 13 - 3 = 10', text: 'Find the actual margin of the favorite, which is the number the spread was forecasting.' },
        { tex: '10 - 2.5 = +7.5', text: 'Subtract the spread from the actual margin, and the positive sign shows a bigger win than forecast.' },
      ],
      answer: '\\text{total: } -40 \\qquad \\text{margin: } +7.5',
    },
    art: errorFig,
    alt: { title: 'Compare team by team', text: 'The lines implied scores of 29.25 for the Patriots and 26.75 for the Rams. The Patriots scored 13, which is 16.25 fewer. The Rams scored 3, which is 23.75 fewer. Adding the two shortfalls gives 40, the error of the total. Their difference, 7.5, is the error of the margin.' },
  },
  {
    kind: 'protip',
    head: 'Pro tip: check implied scores two ways',
    body: 'After finding two implied scores, test them. They must ADD to the total and DIFFER by the spread. If either check fails, an addition or a halving went wrong. The favorite must also be the larger of the two.',
    table: {
      head: ['Super Bowl', 'total', 'spread', 'implied scores'],
      rows: [
        ['LI', '57', '3', '30 and 27'],
        ['LIV', '53', '1.5', '27.25 and 25.75'],
        ['LVI', '48.5', '4.5', '26.5 and 22'],
        ['LX', '45.5', '4.5', '25 and 20.5'],
      ],
      mark: 1,
      note: 'Each pair adds to its total and differs by its spread.',
    },
  },
  {
    kind: 'trap',
    head: 'Trap: using the winner\'s margin',
    body: 'The margin is always favorite minus underdog. When the underdog wins, it is tempting to subtract the other way and use the winner\'s margin. That hides how far the favorite fell short. Keep the favorite first and let the margin go negative.',
    compare: {
      cols: [
        { title: 'Winner first', tex: '(17 - 14) - 12 = -9', lines: ['Uses the Giants\' margin', 'Understates the miss'], tone: 'bad' },
        { title: 'Favorite first', tex: '(14 - 17) - 12 = -15', lines: ['Uses the Patriots\' margin', 'Correct: 15 short'], tone: 'ok' },
      ],
      note: 'Super Bowl XLII: Giants 17, Patriots 14, Patriots favored by 12.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: every error in Super Bowl LX',
    body: 'Super Bowl LX: the Seahawks were favored by 4.5 and the total was 45.5. The Seahawks beat the Patriots 29–13. Find each team\'s implied score and its error. Then show that the two team errors explain the error of the total and the error of the margin.',
    steps: {
      steps: [
        { tex: 'F = \\frac{45.5 + 4.5}{2} = 25 \\qquad U = \\frac{45.5 - 4.5}{2} = 20.5', text: 'Find the two implied scores from the sum and the difference, using half of total plus or minus spread.' },
        { tex: '29 - 25 = +4 \\qquad 13 - 20.5 = -7.5', text: 'Subtract each implied score from the real score, because error is always actual minus line.' },
        { tex: '(29 + 13) - 45.5 = -3.5 = 4 + (-7.5)', text: 'Find the error of the total, and notice it equals the two team errors added together.' },
        { tex: '(29 - 13) - 4.5 = +11.5 = 4 - (-7.5)', text: 'Find the error of the margin, and notice it equals the favorite error minus the underdog error.' },
      ],
      answer: '+4,\\; -7.5,\\; \\text{total } -3.5,\\; \\text{margin } +11.5',
    },
  },
  {
    kind: 'summary',
    head: 'Spreads and totals in three reads',
    body: 'Margin minus spread tells you cover, push or not, and a team can win without covering. Both scores added, against the total, give over, under or push. Half of total plus or minus spread gives the two implied scores. Through Super Bowl LIX, favorites went 28–28–2 against the spread, and the 58 games with a listed total went 29 over, 28 under and 1 push: each line splits results almost in half, which is what it is set to do.',
    art: threeReadsFig,
  },
];

// ══════════════════════════ Unit 12 deck ══════════════════════════

const ODDS_12: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'What did the prices say?',
    body: 'Before the 2016 NBA Finals the Warriors were listed at −220 and the Cavaliers at +180. The Cavaliers won. Today you will turn real series prices into chances, remove the margin, compare them with a prediction-market price, and ask what an upset really shows.',
    art: pricesFig,
  },
  {
    kind: 'concept',
    head: 'From a price to a chance, and the margin',
    body: 'A minus price −a means a stake of a points wins 100. A plus price +b means a stake of 100 points wins b. The IMPLIED PROBABILITY is stake ÷ total returned. For 2016 that is 68.75% and about 35.7%, which add to about 104.5%. The extra is the MARGIN. Prices differ a little between sportsbooks. These are the ones a published record lists.',
    why: 'A price is fair when the stake matches the chance: risking 220 to get back 320 breaks even only if you win 220 times in every 320. Exactly one team wins a series, so true chances total 100%. The listed pair totals more because each price is set a little short of fair, and that shortfall is the margin.',
    formula: {
      tex: 'p_{-a} = \\frac{a}{a + 100} \\qquad p_{+b} = \\frac{100}{b + 100}',
      note: '−220 gives 220 ÷ 320 = 68.75%. +180 gives 100 ÷ 280 ≈ 35.7%.',
      parts: [
        { sym: 'a', means: 'the number after the minus sign: the stake that wins 100 points', tone: 'accent' },
        { sym: 'b', means: 'the number after the plus sign: the points won on a stake of 100', tone: 'bad' },
        { sym: 'p', means: 'the implied probability, a number between 0 and 1', tone: 'ok' },
      ],
    },
    art: overflowFig,
    alt: { title: 'Think in break-even records', text: 'Ask how often each side would have to win for its price to break even. At minus 220 you need 220 wins in every 320 tries. At plus 180 you need 100 wins in every 280 tries. Those two records cannot both happen in the same series, because together they claim more than every try.' },
  },
  {
    kind: 'concept',
    head: 'A prediction market: the price is the percent',
    body: 'A prediction market such as Kalshi quotes a "Yes" contract from 1 to 99 cents. It pays 100 cents if the event happens and 0 if not. So the price in cents IS the implied chance in percent. For Super Bowl LX a table listed Seahawks Yes at 67 cents and Patriots at 33 cents, beside a moneyline of −230 and +190.',
    why: 'Paying c cents for something that returns 100 cents with chance p gives p × 100 cents back on average. The price is fair exactly when p × 100 equals c, so c cents stands for a chance of c percent. A Yes and its opposite then total about 100 cents. Any extra over 100, plus fees, is that market\'s margin.',
    formula: {
      tex: '\\text{average result} = p \\times 100 - c',
      note: 'In cents, for one contract. It is 0 when the true chance matches the price.',
      parts: [
        { sym: 'p', means: 'the true chance that the event happens, as a decimal', tone: 'accent' },
        { sym: '100', means: 'the cents one contract pays if the event happens', tone: 'ok' },
        { sym: 'c', means: 'the price of the contract in cents, from 1 to 99', tone: 'warn' },
      ],
    },
    compare: {
      cols: [
        { title: 'Moneyline', tex: '\\frac{230}{330} \\approx 69.7\\%', lines: ['Seahawks −230, Patriots +190', 'Needs a conversion', 'Pair sums to about 104.2%'], tone: 'accent' },
        { title: 'Contract price', tex: '67\\text{ cents} = 67\\%', lines: ['Seahawks 67, Patriots 33', 'Read the percent directly', 'Pair sums to 100'], tone: 'ok' },
      ],
      note: 'Same game, same day, two ways of quoting a chance.',
    },
    art: centsFig,
    alt: { title: 'Change it into a moneyline', text: 'A 67 cent contract risks 67 cents to gain 33 cents. Scale that up: risking 203 to gain 100 is the same deal, so the contract is like a moneyline near minus 203. The listed moneyline was minus 230, which asks for a bigger stake. The difference between 203 and 230 is the moneyline\'s margin showing up.' },
  },
  {
    kind: 'concept',
    head: 'An upset does not prove the price was wrong',
    body: 'Before the 2004 Finals the Pistons were +500, an implied chance of about 16.7%, or 1 in 6. They won. That does not show the price was wrong. A 1 in 6 event is supposed to happen about one time in six. In 2025 the Pacers were also +500, and they lost.',
    why: 'A probability is a claim about many similar events, not about one. If underdogs priced at 1 in 6 never won, the price would be too high. If they won half the time, it would be too low. One series is a single draw, and a single draw is consistent with almost any chance between 0 and 1.',
    art: sixFig,
    alt: { title: 'Roll a die', text: 'Pick a number from 1 to 6 and roll a fair die once. If your number comes up, nobody says the die was unfair. It had a 1 in 6 chance and this was the time it happened. To test the die you would need many rolls. To test a price you would need many series.' },
  },
  {
    kind: 'concept',
    head: 'How favorites really did',
    body: 'Through Super Bowl LIX, 58 games had a favorite, and the favorite won 37 of them outright, about 64%. Against the spread they were 28 wins, 28 losses and 2 pushes. In the 58 games with a listed total, 29 went over, 28 under and 1 was a push. The handicap turns a lopsided game into something close to a coin flip.',
    why: 'Favorites are the stronger teams, so they should win more than half of their games, and 64% fits that. The spread subtracts the expected winning margin, which removes exactly the advantage that made them favorites. What is left is the unpredictable part of a game, and that part falls either way about equally often.',
    formula: {
      tex: '\\frac{37}{58} \\approx 0.64 \\qquad \\frac{28}{28 + 28} = 0.5',
      note: 'Outright wins as a share of the 58 games with a favorite, and spread wins as a share of the 56 decided games.',
      parts: [
        { sym: '37', means: 'games the favorite won outright, out of 58', tone: 'ok' },
        { sym: '28', means: 'games the favorite covered, and also games it did not', tone: 'warn' },
      ],
    },
    art: recordFig,
    alt: { title: 'A race with a head start', text: 'Picture a fast runner racing a slower one. The fast runner wins most races. Now give the slower runner a head start chosen so that they usually finish side by side. The fast runner is still faster, yet who crosses the line first is now a toss-up. The spread is that head start.' },
  },
  {
    kind: 'example',
    head: 'Base case: both sides of the 2016 Finals',
    body: 'The Warriors were −220 and the Cavaliers +180. Find each implied probability. Remember that the stake goes on top and the total returned goes underneath.',
    steps: {
      steps: [
        { tex: '220 + 100 = 320', text: 'For the minus price, add the 220 staked to the 100 won to get the total returned.' },
        { tex: '\\frac{220}{320} = 0.6875', text: 'Divide the stake by the total returned, because that is the break-even share of wins.' },
        { tex: '100 + 180 = 280', text: 'For the plus price, add the 100 staked to the 180 won to get the total returned.' },
        { tex: '\\frac{100}{280} \\approx 0.357', text: 'Divide the stake by the total returned again, which gives the underdog a chance below one half.' },
      ],
      answer: '68.75\\% \\text{ and } 35.7\\%',
    },
    art: splitFig,
    alt: { title: 'Simplify the fractions first', text: 'Shrink each fraction before dividing. 220 over 320 is 11 over 16, and one sixteenth is 6.25 percent, so eleven of them make 68.75 percent. 100 over 280 is 5 over 14. One fourteenth is about 7.14 percent, so five of them make about 35.7 percent. Small fractions are easier to check by hand.' },
  },
  {
    kind: 'example',
    head: 'Remove the margin',
    body: 'The 2016 implied probabilities are 68.75% and 35.71%. They add to more than 100%. Divide each by the sum to get fair probabilities that add to exactly 100%.',
    formula: {
      tex: 'p_{\\text{fair}} = \\frac{p}{p_{\\text{fav}} + p_{\\text{dog}}}',
      note: 'Divide each listed chance by the sum of both listed chances.',
      parts: [
        { sym: 'p', means: 'the implied probability of the side you want', tone: 'accent' },
        { sym: 'p_{\\text{fav}} + p_{\\text{dog}}', means: 'the two implied probabilities added: more than 1', tone: 'warn' },
      ],
    },
    steps: {
      steps: [
        { tex: '68.75\\% + 35.71\\% = 104.46\\%', text: 'Add the two implied probabilities to see how far above 100% this market runs.' },
        { tex: '\\frac{68.75}{104.46} \\approx 0.658', text: 'Divide the favorite share by the sum, which scales it down by the same factor as the other side.' },
        { tex: '\\frac{35.71}{104.46} \\approx 0.342', text: 'Divide the underdog share by the same sum so the two sides keep their ratio.' },
        { tex: '65.8\\% + 34.2\\% = 100\\%', text: 'Check that the fair probabilities now total exactly 100%, as true chances must.' },
      ],
      answer: '65.8\\% \\text{ and } 34.2\\%',
    },
    art: squeezeFig,
    alt: { title: 'One divide, one subtract', text: 'Only one division is needed. Find the fair chance of the favorite, 68.75 divided by 104.46, which is about 65.8 percent. The two fair chances must total 100 percent, so the underdog gets 100 minus 65.8, which is 34.2 percent. Then divide 35.71 by 104.46 as a check.' },
  },
  {
    kind: 'example',
    head: 'Another way: remove the margin with a ratio',
    body: 'Go back to −220 and +180. The fair split keeps the RATIO of the two implied probabilities. Write both as fractions with the same bottom, read off the ratio, and share out one whole.',
    steps: {
      steps: [
        { tex: '\\frac{220}{320} = \\frac{11}{16} \\qquad \\frac{100}{280} = \\frac{5}{14}', text: 'Simplify both implied probabilities so the numbers stay small for the next step.' },
        { tex: '\\frac{11}{16} = \\frac{77}{112} \\qquad \\frac{5}{14} = \\frac{40}{112}', text: 'Rewrite both over the common bottom 112, because fractions with the same bottom compare by their tops.' },
        { tex: '77 : 40', text: 'Read the ratio of the two chances straight from the tops, favorite to underdog.' },
        { tex: '\\frac{77}{117} \\approx 0.658 \\qquad \\frac{40}{117} \\approx 0.342', text: 'Share one whole in that ratio, using 77 + 40 = 117 parts in total.' },
      ],
      answer: '65.8\\% \\text{ and } 34.2\\%',
    },
    art: ratioTapeFig,
    alt: { title: 'Why the sum became 117', text: 'Over the common bottom 112, the two listed chances are 77 and 40 parts, which is 117 parts out of 112. That is more than a whole, and the 5 spare parts are the margin. Swapping the bottom from 112 to 117 is exactly the same as dividing both chances by their sum.' },
  },
  {
    kind: 'example',
    head: 'Moneyline against a 67-cent contract',
    body: 'Super Bowl LX, game day: the Seahawks were −230 on a moneyline, with the Patriots +190. A prediction market such as Kalshi listed Seahawks Yes at 67 cents and Patriots at 33. Which price gave the Seahawks the larger chance, and why?',
    steps: {
      steps: [
        { tex: '\\frac{230}{330} \\approx 69.7\\% \\qquad \\frac{100}{290} \\approx 34.5\\%', text: 'Convert both moneyline prices with stake over total returned, as for any series price.' },
        { tex: '67\\text{ cents} = 67\\% \\qquad 69.7\\% > 67\\%', text: 'Read the contract price directly as a percent, and see that the moneyline number is larger.' },
        { tex: '69.7\\% + 34.5\\% = 104.2\\% \\qquad 67 + 33 = 100', text: 'Add each pair, which shows a margin inside the moneyline and none inside these contract prices.' },
        { tex: '\\frac{69.7}{104.2} \\approx 66.9\\%', text: 'Remove the moneyline margin by dividing by the sum, and the result nearly matches 67 cents.' },
      ],
      answer: '\\text{moneyline: } 69.7\\% \\to 66.9\\% \\text{ fair, contract: } 67\\%',
    },
    art: twoMarketsFig,
    alt: { title: 'Use the average result', text: 'Suppose the true chance was 67 percent. One contract bought at 67 cents returns 0.67 times 100, which is 67 cents on average, so the average result is zero. A fee of even one cent would make the average result negative. The Seahawks did win, 29 to 13, but one game cannot show the chance was right.' },
  },
  {
    kind: 'example',
    head: 'The 3–1 comeback',
    body: 'In 2016 the Cavaliers trailed the Warriors 3 games to 1 in a best-of-seven series. Suppose every game is an even chance. What is the chance of winning the series from there? Draw the tree first: one loss ends it.',
    steps: {
      steps: [
        { tex: '4 - 1 = 3 \\text{ wins needed}', text: 'Count the wins still needed, since a series is won by the first team to reach four.' },
        { tex: '\\tfrac{1}{2} \\times \\tfrac{1}{2} \\times \\tfrac{1}{2}', text: 'Multiply along the only winning path, because all three games must be won and they are independent.' },
        { tex: '\\frac{1}{8} = 0.125', text: 'Work out the product, which says such a comeback should happen about once in eight tries.' },
      ],
      answer: '\\frac{1}{8} = 12.5\\%',
    },
    art: comebackTreeFig,
    alt: { title: 'Find the leader\'s chance first', text: 'Work from the leading team\'s side. It wins the series unless it loses three games in a row. Losing three even games in a row has chance one eighth, so the leader wins with chance seven eighths. The trailing team gets what is left over, which is one eighth. The Cavaliers won game 7 by 93 to 89.' },
  },
  {
    kind: 'example',
    head: 'Five underdogs: how many should win?',
    body: 'Five real Finals underdogs: 2011 Mavericks +155, 2013 Spurs +180, 2016 Cavaliers +180, 2019 Raptors +230, 2021 Bucks +160. Use the listed chances to find how many of the five you would expect to win. Four did. Note that this list was picked for its famous upsets, so it is not a fair sample.',
    steps: {
      steps: [
        { tex: '\\frac{100}{255},\\ \\frac{100}{280},\\ \\frac{100}{280},\\ \\frac{100}{330},\\ \\frac{100}{260}', text: 'Write each plus price as 100 over the price plus 100, the stake over the total returned.' },
        { tex: '39.2\\%,\\ 35.7\\%,\\ 35.7\\%,\\ 30.3\\%,\\ 38.5\\%', text: 'Turn each fraction into a percent, and notice that every one is well above zero.' },
        { tex: '0.392 + 0.357 + 0.357 + 0.303 + 0.385 \\approx 1.79', text: 'Add the five chances, because the expected number of wins is the sum of the separate chances.' },
        { tex: '1.79 \\approx 2 \\text{ of } 5', text: 'Read the sum as a count: about two of these five underdogs should win on average.' },
      ],
      answer: '\\approx 1.8 \\text{ expected wins}',
    },
    art: underdogsFig,
    alt: { title: 'Use one average chance', text: 'The five listed chances are all close to 36 percent, which is their average. Five series at about 36 percent each give 5 times 0.36, which is 1.8 expected wins. So even before looking at results, nobody should expect zero upsets from this group. If the listed chances were right, no upsets at all would happen only about 1 time in 9.' },
  },
  {
    kind: 'example',
    head: 'A 12-point favorite, as a chance',
    body: 'In Super Bowl XLII the Patriots were favored by 12 and lost. How surprising is that? No price is given, so use the model from unit 9: suppose margins scatter around the spread in a normal curve with a made-up standard deviation of 12 points.',
    steps: {
      steps: [
        { tex: 'z = \\frac{0 - 12}{12} = -1', text: 'Find the z-score of a margin of zero, because the underdog wins when the margin falls below zero.' },
        { tex: '100\\% - 68\\% = 32\\%', text: 'Use the rule that about 68% of games fall within one standard deviation, leaving 32% outside.' },
        { tex: '32\\% \\div 2 = 16\\%', text: 'Halve what is outside, since only the lower tail has the favorite losing the game.' },
        { tex: 'z = \\frac{0 - 18}{12} = -1.5', text: 'Repeat for the Colts, favored by 18 in Super Bowl III, where zero is even further out.' },
      ],
      answer: '\\approx 16\\% \\text{ for a 12-point favorite to lose}',
    },
    art: tailFig,
    alt: { title: 'Compare with a series price', text: 'Sixteen percent is about 1 in 6. That is nearly the same chance as the Pistons had at plus 500 in 2004, once the margin is removed. So under this model a 12 point favorite losing is about as surprising as that series upset. The Colts, at 18 points, sit between the 16 percent and 2.5 percent tails.' },
  },
  {
    kind: 'protip',
    head: 'Pro tip: know which side of 50% you are on',
    body: 'Before dividing, decide where the answer must land. A minus price is a favorite, so its chance is above 50%. A plus price is an underdog, so its chance is below 50%. The bigger the number after the sign, the further from 50% it sits.',
    table: {
      head: ['price', 'stake ÷ total returned', 'implied chance'],
      rows: [
        ['−2000', '2000 ÷ 2100', '95.2%'],
        ['−1075', '1075 ÷ 1175', '91.5%'],
        ['−700', '700 ÷ 800', '87.5%'],
        ['−220', '220 ÷ 320', '68.75%'],
        ['−175', '175 ÷ 275', '63.6%'],
        ['+155', '100 ÷ 255', '39.2%'],
        ['+180', '100 ÷ 280', '35.7%'],
        ['+230', '100 ÷ 330', '30.3%'],
        ['+500', '100 ÷ 600', '16.7%'],
      ],
      mark: 3,
      note: 'All nine are real NBA Finals series prices.',
    },
    art: chanceLineFig,
  },
  {
    kind: 'trap',
    head: 'Trap: the wrong formula for the sign',
    body: 'The two signs use different tops. A minus price puts the price on top. A plus price puts 100 on top. Mix them up and a heavy favorite turns into a long shot. Check the answer against 50% every time.',
    compare: {
      cols: [
        { title: 'Wrong top', tex: '\\frac{100}{700 + 100} = 12.5\\%', lines: ['Lakers −700 in 2004', 'A favorite below 50%: impossible'], tone: 'bad' },
        { title: 'Correct', tex: '\\frac{700}{700 + 100} = 87.5\\%', lines: ['Price on top for a minus', 'Favorite is above 50%'], tone: 'ok' },
      ],
      note: 'The wrong answer and the right answer add to 100%, which is a clue that the top was swapped.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: the same prices, twice',
    body: 'The 2004 Finals (Lakers −700, Pistons +500) and the 2025 Finals (Thunder −700, Pacers +500) had the same prices. Remove the margin to find the fair chance of the underdog. Then, treating the two series as independent, find the chance that at least one of the two underdogs wins.',
    steps: {
      steps: [
        { tex: '\\frac{700}{800} = \\frac{7}{8} \\qquad \\frac{100}{600} = \\frac{1}{6}', text: 'Convert both prices to implied probabilities, keeping them as fractions so the next step is exact.' },
        { tex: '\\frac{7}{8} + \\frac{1}{6} = \\frac{21}{24} + \\frac{4}{24} = \\frac{25}{24}', text: 'Add the two implied probabilities, which come to more than one whole because of the margin.' },
        { tex: '\\frac{1}{6} \\div \\frac{25}{24} = \\frac{4}{25} = 0.16', text: 'Divide the underdog share by the sum to remove the margin and get its fair chance.' },
        { tex: '(1 - 0.16)^{2} = 0.84^{2} = 0.7056', text: 'Find the chance that both favorites win, multiplying because the two series are treated as independent.' },
        { tex: '1 - 0.7056 = 0.2944', text: 'Subtract from one, since at least one upset is the complement of no upsets at all.' },
      ],
      answer: '0.2944 \\approx 29\\%',
    },
  },
  {
    kind: 'summary',
    head: 'Reading real prices',
    body: 'A minus price −a implies a ÷ (a + 100) and a plus price +b implies 100 ÷ (b + 100). The pair adds to more than 100%, and dividing by the sum removes the margin. A prediction-market price in cents is already a percent. An upset is one result, and a 1 in 6 chance comes up about one time in six. Favorites won 64% of Super Bowls outright but only half against the spread, and with a margin built in, the average result of staking is a loss.',
  },
];

export const ODDS_SLIDES_U11_12: SlideBank = {
  'ODDS-11': ODDS_11,
  'ODDS-12': ODDS_12,
};
