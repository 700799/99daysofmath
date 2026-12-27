import type { SlideArt, SlideBank } from './types';
import { doubleLine, signGrid, AMB, EMR, INK, ROSE, SKY, VIO, W, areaModel, arrow, art, bars, brace, flow, fractionBar, funcGraph, line, lineGraph, numberLine, rect, tape, text } from '../slideArt';

// A1 Units 9–11 — systems of equations, exponent rules, exponential vs.
// linear growth. 14–18 slides per deck: objective → concepts → examples
// (with "Another way" alternates and real-world hooks) → pro tip → traps →
// challenge → summary. Plain text + unicode superscripts only.

const soft = (c: string) => `${c}33`;
const title = (s: string) => text(W / 2, 28, s, { size: 13, fill: VIO });

/** Bars with the value written on top of each one; `hot` is the bar the text is about. */
function valueBars(vals: number[], labels: string[], o: { title: string; caption: string; alt: string; hot?: number; color?: string; show?: string[]; axis?: string }): SlideArt {
  const base = 206, top = 66, step = 330 / vals.length, w = Math.min(44, step - 12), max = Math.max(...vals);
  let b = title(o.title) + line(30, base, W - 30, base, INK, 1.8, undefined, 0.6);
  vals.forEach((v, i) => {
    const x = 35 + step * (i + 0.5), h = Math.max(2, ((base - top) * v) / max);
    const c = i === o.hot ? EMR : (o.color ?? AMB);
    b += rect(x - w / 2, base - h, w, h, c, soft(c), 2.2, 3);
    b += text(x, base - h - 8, o.show?.[i] ?? String(v), { size: 14, fill: c }) + text(x, base + 18, labels[i], { size: 12, op: 0.8 });
  });
  if (o.axis) b += text(W / 2, base + 40, o.axis, { size: 12, op: 0.8 });
  return art(o.alt, b, o.caption);
}

/** A row of boxes with the same move written on every arrow between them. */
function chain(y: number, vals: string[], move: string, color: string): string {
  const w = 58, gap = (W - 48 - w * vals.length) / (vals.length - 1);
  return vals.map((v, i) => {
    const x = 24 + i * (w + gap);
    return rect(x, y, w, 42, color, soft(color), 2.2, 8) + text(x + w / 2, y + 27, v, { size: 17, fill: color }) +
      (i ? arrow(x - gap + 4, y + 21, x - 4, y + 21, INK, 2) + text(x - gap / 2, y + 11, move, { size: 13, fill: ROSE }) : '');
  }).join('');
}

/** "This turns into that" rows: an expression, an arrow, the result. */
function rules(rows: [string, string, string, string][], o: { title: string; caption: string; alt: string }): SlideArt {
  let b = title(o.title);
  rows.forEach(([from, to, says, c], i) => {
    const y = 46 + i * 52;
    b += rect(22, y, 118, 40, c, soft(c), 2.2, 8) + text(81, y + 26, from, { size: 16, fill: c });
    b += arrow(146, y + 20, 172, y + 20, INK, 2) + text(208, y + 26, to, { size: 18, fill: c });
    b += text(246, y + 25, says, { size: 13, anchor: 'start' });
  });
  return art(o.alt, b, o.caption);
}

/** The two rules, and y in one of them traded for the 2x it equals. */
const swapFig = (() => {
  const t = (x: number, y: number, s: string, c = INK) => text(x, y, s, { size: 22, fill: c });
  let b = title('Put 2x where y was');
  b += t(112, 80, 'y', AMB) + t(146, 80, '=') + rect(168, 56, 48, 34, SKY, soft(SKY), 2.4, 7) + t(192, 80, '2x', SKY);
  b += text(300, 78, 'y is the same as 2x', { size: 12, op: 0.8 });
  b += rect(90, 116, 44, 34, AMB, soft(AMB), 2.4, 7) + t(112, 141, 'y', AMB) + t(146, 141, '=') + t(204, 141, '6 − x');
  b += arrow(174, 94, 138, 118, SKY, 2.6);
  b += line(70, 168, 330, 168, INK, 1.2, undefined, 0.4);
  b += rect(88, 184, 48, 34, SKY, soft(SKY), 2.4, 7) + t(112, 208, '2x', SKY) + t(152, 208, '=') + t(204, 208, '6 − x') + text(300, 206, 'only x is left', { size: 13, fill: EMR });
  return art('Two rules, y = 2x and y = 6 − x. An arrow carries 2x from the first rule into the place of y in the second, giving 2x = 6 − x', b, 'Solve 2x = 6 − x: x = 2, and then y = 2 × 2 = 4.');
})();

/** 3x + 2y = 16 over 3x − 2y = 8, added down the columns. */
const stackFig = (() => {
  const t = (x: number, y: number, s: string, c = INK) => text(x, y, s, { size: 20, fill: c });
  let b = title('Add straight down each column');
  b += rect(168, 48, 64, 132, ROSE, `${ROSE}1f`, 1.8, 8);
  b += t(120, 80, '3x', SKY) + t(200, 80, '+ 2y', ROSE) + t(256, 80, '=') + t(300, 80, '16');
  b += t(68, 122, '+') + t(120, 122, '3x', SKY) + t(200, 122, '− 2y', ROSE) + t(256, 122, '=') + t(300, 122, '8');
  b += line(56, 138, 330, 138, INK, 2);
  b += t(120, 168, '6x', SKY) + t(200, 168, '0', ROSE) + t(256, 168, '=') + t(300, 168, '24');
  b += text(200, 200, '+2y and −2y cancel', { size: 13, fill: ROSE }) + text(200, 228, 'so 6x = 24 and x = 4', { size: 15, fill: EMR });
  return art('3x + 2y = 16 written above 3x − 2y = 8 and added column by column: 6x, then 0 for the y column, equals 24', b, 'The y column adds to zero, so only x is left.');
})();

/** x⁵ over x² with the two matching pairs struck out. */
const cancelFig = (() => {
  let b = title('Each bottom x cancels one top x');
  const box = (x: number, y: number, c: string, gone: boolean) =>
    rect(x, y, 42, 42, c, gone ? 'none' : soft(c), 2.2, 6) + text(x + 21, y + 27, 'x', { size: 17, fill: c }) + (gone ? line(x + 5, y + 37, x + 37, y + 5, ROSE, 3) : '');
  b += text(84, 87, 'top: x⁵', { size: 14, anchor: 'end' }) + text(84, 153, 'bottom: x²', { size: 14, anchor: 'end' });
  for (let i = 0; i < 5; i++) b += box(100 + i * 50, 60, i < 2 ? ROSE : EMR, i < 2);
  b += line(94, 114, 348, 114, INK, 2.4);
  for (let i = 0; i < 2; i++) b += box(100 + i * 50, 126, ROSE, true);
  b += brace(200, 342, 134, '3 copies left: x³', EMR, 14);
  b += text(W / 2, 208, '5 − 2 = 3', { size: 17, fill: EMR });
  return art('Five x boxes over two x boxes. Two pairs are crossed out, and three x boxes are left on top', b, 'Canceling in pairs is why dividing subtracts the exponents.');
})();

/** Adding 5 each week against doubling each day. */
const addMultiplyFig = (() => {
  let b = title('Same amount added, or same factor?');
  b += text(24, 62, 'linear: allowance in dollars', { size: 13, fill: SKY, anchor: 'start' }) + chain(72, ['5', '10', '15', '20'], '+5', SKY);
  b += text(24, 152, 'exponential: pennies', { size: 13, fill: AMB, anchor: 'start' }) + chain(162, ['1', '2', '4', '8'], '×2', AMB);
  b += text(W / 2, 236, 'Subtract neighbors: 5. Divide neighbors: 2.', { size: 12 });
  return art('Two rows of boxes: 5, 10, 15, 20 with plus 5 on each arrow, and 1, 2, 4, 8 with times 2 on each arrow', b, 'The top row always adds 5. The bottom row always doubles.');
})();

/** y = 5 · 2ˣ as a start and three doublings. */
const startFactorFig = (() => {
  let b = title('y = 5 · 2ˣ, one hour at a time') + chain(88, ['5', '10', '20', '40'], '×2', AMB);
  const gap = (W - 48 - 58 * 4) / 3;
  ['x = 0', 'x = 1', 'x = 2', 'x = 3'].forEach((s, i) => { b += text(24 + i * (58 + gap) + 29, 150, s, { size: 12, op: 0.8 }); });
  b += text(24, 192, 'start: a = 5', { size: 15, fill: AMB, anchor: 'start' }) + text(W - 24, 192, 'factor: b = 2', { size: 15, fill: ROSE, anchor: 'end' });
  return art('Boxes 5, 10, 20, 40 for x = 0, 1, 2, 3, with times 2 on each arrow. The start a is 5 and the factor b is 2', b, 'After 3 hours there have been 3 doublings: 5 · 2³ = 40.');
})();

/** Up 10% and down 20%, drawn to scale against 100%. */
const percentFig = (() => {
  const u = 2.3, x0 = 30;
  let b = title('What do you end with?');
  b += text(x0, 62, 'up 10%', { size: 13, anchor: 'start' }) + rect(x0, 70, 100 * u, 40, SKY, soft(SKY), 2.2, 4) + text(x0 + 50 * u, 95, '100% kept', { size: 14, fill: SKY });
  b += rect(x0 + 100 * u, 70, 10 * u, 40, EMR, `${EMR}88`, 2.2, 4) + text(x0 + 105 * u, 62, '+10%', { size: 12, fill: EMR });
  b += text(342, 96, '× 1.10', { size: 17, fill: EMR });
  b += text(x0, 152, 'down 20%', { size: 13, anchor: 'start' }) + rect(x0, 160, 80 * u, 40, SKY, soft(SKY), 2.2, 4) + text(x0 + 40 * u, 185, '80% kept', { size: 14, fill: SKY });
  b += rect(x0 + 80 * u, 160, 20 * u, 40, ROSE, 'none', 2.2, 4) + line(x0 + 80 * u + 6, 194, x0 + 100 * u - 6, 166, ROSE, 2.4) + text(x0 + 90 * u, 152, '−20%', { size: 12, fill: ROSE });
  b += text(342, 186, '× 0.80', { size: 17, fill: SKY });
  return art('Two bars. The first keeps 100% and adds 10%, labeled times 1.10. The second keeps 80% and crosses out 20%, labeled times 0.80', b, 'Up 10% ends at 110%. Down 20% ends at 80%.');
})();

export const A1_SLIDES_U09_11: SlideBank = {
  'A1-9': [
    {
      kind: 'objective',
      head: 'Two rules, one answer',
      body: 'A system is two equations that must both be true at once. You will solve one in two ways: swap in what y equals (substitution), or stack the equations so a letter cancels (elimination).',
      art: lineGraph([{ m: 1, b: 1, label: 'y = x + 1' }, { m: -1, b: 7, label: 'y = 7 − x' }], { range: { x: [0, 8], y: [0, 9] }, showIntercept: false, points: [{ x: 3, y: 4, label: '(3, 4)' }], title: 'Two lines, one crossing point', caption: 'The solution is (3, 4), the one point that sits on both lines.' }),
    },
    {
      kind: 'concept',
      head: 'A system is a crossing point',
      body: 'Each equation draws a line. The solution is the point where the lines cross. That is the only x and y that make BOTH equations true, like the one spot where two roads meet.',
      formula: { tex: '\\begin{cases} y = 2x \\\\ y = 6 - x \\end{cases}', note: 'The solution is the one point that satisfies BOTH rules at once.', parts: [{ sym: '\\text{both}', means: 'the answer must work in each equation', tone: 'accent' }, { sym: '(x,\\ y)', means: 'a system answer is a point, not a single number', tone: 'ok' }] },
      art: lineGraph([{ m: 2, b: 0, label: 'y = 2x' }, { m: -1, b: 6, label: 'y = 6 − x' }], { range: { x: [0, 7], y: [0, 9] }, showIntercept: false, points: [{ x: 2, y: 4, label: '(2, 4)' }], title: 'Where they meet is the solution', caption: 'Check it: 2 × 2 = 4, and 6 − 2 = 4. The point satisfies both rules.' }),
      why: 'Every point on a line is a pair (x, y) that makes that line\'s equation true. A point that sits on both lines therefore makes both equations true at the same time. Two lines with different slopes meet exactly once, so there is one answer. Parallel lines never meet, so they have no solution, and two equations for the same line share every point. Check (2, 4): 4 = 2 · 2 and 4 = 6 − 2.',
    },
    {
      kind: 'concept',
      head: 'Substitution: swap in what y equals',
      body: 'If one rule says y = 2x, then y and 2x are the same number. So write 2x in place of y in the other rule. Now only one letter is left, and you know how to solve that.',
      formula: { tex: 'y = 2x \\implies 2x = 6 - x', note: 'Trade y for what it equals and two letters become one.', parts: [{ sym: 'y = 2x', means: 'one rule already tells you what y is', tone: 'accent' }, { sym: '\\text{swap it in}', means: 'the other equation now holds only x', tone: 'ok' }] },
      art: swapFig,
      why: 'If y and 2x are equal, then writing 2x where y stood cannot change whether a statement is true, just like calling someone by their nickname instead of their name. That is why the swap is allowed. Check: at the answer x = 2, y = 4, and 2x = 4 and 6 − x = 4 agree.',
    },
    {
      kind: 'concept',
      head: 'Elimination: stack and cancel',
      body: 'Write one equation above the other, lined up. If one has +2y and the other has −2y, adding straight down makes the y terms vanish. What is left has only one letter.',
      formula: { tex: '(3x + 2y) + (3x - 2y) = 6x', note: 'Line them up so one column adds to zero, and that letter disappears.', parts: [{ sym: '+2y,\\ -2y', means: 'equal and opposite, so they cancel on adding', tone: 'accent' }, { sym: '6x', means: 'what is left: one equation, one letter', tone: 'ok' }] },
      art: stackFig,
      why: 'If A = B and C = D, then A + C = B + D, because you are adding equal amounts to equal amounts, so adding two equations is always legal. Opposite terms like +2y and −2y add to zero, so that letter drops out. Tiny check: 2 = 2 and 3 = 3 add to 5 = 5, which is still true.',
    },
    {
      kind: 'concept',
      head: 'Word problems hide two rules',
      body: 'A story usually gives a TOTAL rule and a COMPARE rule. "12 pets" is a total: c + d = 12. "4 more cats than dogs" is a compare: c = d + 4. Write both rules first, then solve.',
      formula: { tex: '\\text{two unknowns} \\implies \\text{two equations}', note: 'Two mysteries need two facts. Find both before you solve.', parts: [{ sym: '\\text{unknowns}', means: 'name each one with its own letter', tone: 'accent' }, { sym: '\\text{equations}', means: 'one per fact the story gives you', tone: 'ok' }] },
      art: lineGraph([{ m: -1, b: 12, label: 'c + d = 12' }, { m: 1, b: -4, label: 'c = d + 4' }], { range: { x: [0, 13], y: [0, 15] }, showIntercept: false, xLabel: 'cats', yLabel: 'dogs', points: [{ x: 8, y: 4, label: '(8, 4)' }], title: 'Two rules, one pair of numbers', alt: 'The lines c + d = 12 and c = d + 4 on a grid of cats across and dogs up, crossing at 8 cats and 4 dogs', caption: '8 cats and 4 dogs is the only pair that fits both rules.' }),
      why: 'One equation with two unknowns has endless answers: c + d = 12 fits (1, 11), (2, 10), (3, 9), and so on. A second fact is needed to pick just one of them. The compare rule c = d + 4 allows only (8, 4), the one pair that sums to 12 and has 4 more cats.',
    },
    {
      kind: 'example',
      head: 'A negative answer: x + y = 1 and x − y = 7',
      body: 'Two equations share the same x and y. Can you add them so one letter cancels, and what happens when the answer for y turns out negative?',
      art: funcGraph([{ f: (x) => 1 - x, label: 'x + y = 1' }, { f: (x) => x - 7, label: 'x − y = 7' }], { range: { x: [-2, 8], y: [-8, 4] }, points: [{ x: 4, y: -3, label: '(4, −3)' }], title: 'They cross below the axis', alt: 'The lines x + y = 1 and x − y = 7 crossing at the point 4, negative 3', caption: 'A solution can sit in any quadrant. Here y comes out negative.' }),
      steps: { steps: [{ tex: '(x + y) + (x - y) = 1 + 7', text: 'Add the two equations straight down. Adding equal amounts to both sides keeps the equations true, and the +y and −y are opposites, so they add to zero and y disappears.' }, { tex: '2x = 8', text: 'Combine what is left. The x-terms give x + x = 2x, and the right sides give 1 + 7 = 8. Now there is one equation with one letter.' }, { tex: 'x = 4', text: 'Divide both sides by 2. Dividing both sides by the same number keeps the equation balanced and leaves x alone on the left.' }, { tex: '4 + y = 1 \\implies y = -3', text: 'Put x = 4 back into the first equation, then subtract 4 from both sides. The answer for y is negative, which is fine; a solution can be in any quadrant.' }, { tex: '4 - (-3) = 7 \\checkmark', text: 'Check in the other equation. Subtracting a negative adds, so 4 − (−3) = 7, which matches. The point works in both equations.' }], answer: '(4,\\ -3)' },
    },
    {
      kind: 'example',
      head: 'Negative coefficients cancel too',
      body: 'Solve 3x − 2y = 12 and 3x + 2y = 6. The −2y and +2y are opposites, so which operation makes y vanish?',
      art: lineGraph([{ m: 1.5, b: -6, label: '3x − 2y = 12' }, { m: -1.5, b: 3, label: '3x + 2y = 6' }], { range: { x: [-1, 7], y: [-7, 5] }, showIntercept: false, points: [{ x: 3, y: -1.5, label: '(3, −1.5)' }], title: 'The lines cross at (3, −1.5)', alt: 'The lines 3x − 2y = 12 and 3x + 2y = 6 crossing at the point 3, negative 1.5', caption: 'Adding the equations finds this crossing point without a graph.' }),
      steps: { steps: [{ tex: '(3x - 2y) + (3x + 2y) = 12 + 6', text: 'Add the two equations. Adding equal amounts to both sides is legal, and −2y + 2y = 0, so the y-terms cancel exactly.' }, { tex: '6x = 18', text: 'Collect what remains. 3x + 3x makes 6x on the left, and 12 + 6 makes 18 on the right.' }, { tex: 'x = 3', text: 'Divide both sides by 6. Dividing by the same number on both sides keeps the equation true and isolates x.' }, { tex: '9 - 2y = 12 \\implies -2y = 3', text: 'Put x = 3 into the first equation: 3 · 3 is 9. Then subtract 9 from both sides, which is allowed because both sides lose the same amount.' }, { tex: 'y = -1.5', text: 'Divide both sides by −2. A positive 3 divided by a negative 2 is negative, so y = −1.5. Check in the second equation: 9 + 2(−1.5) = 6.' }], answer: '(3,\\ -1.5)' },
    },
    {
      kind: 'example',
      head: 'Substitution, step one',
      body: 'Solve y = x + 1 and x + y = 9. One rule already says what y equals, so how can you use it in the other?',
      steps: { steps: [{ tex: 'x + (x + 1) = 9', text: 'Swap x + 1 in for y in the second equation. This is allowed because y and x + 1 are equal. Keep the brackets so the whole expression goes in.' }, { tex: '2x + 1 = 9', text: 'Combine like terms. The two x terms add to 2x, so now one letter is left and the equation is easy to solve.' }, { tex: '2x = 8', text: 'Subtract 1 from both sides. Doing the same thing to both sides keeps the equation balanced and moves the plain number away from the x term.' }, { tex: 'x = 4', text: 'Divide both sides by 2 to get x alone. That is the x-coordinate of the crossing point.' }, { tex: 'y = 4 + 1 = 5', text: 'Go back to the rule that gave y, and put in x = 4. Check in the other equation: 4 + 5 = 9, so it works.' }], answer: '(4,\\ 5)' },
    },
    {
      kind: 'example',
      head: 'Substitution with two steps',
      body: 'Solve y = 2x − 1 and 3x + y = 14. The first rule gives y, so what goes in for y in the second one?',
      art: flow([{ label: 'Rearrange one rule to y = …' }, { label: 'Swap it into the other' }, { label: 'Solve, then back-substitute' }], { title: 'Two steps, then substitute' }),
      steps: { steps: [{ tex: '3x + (2x - 1) = 14', text: 'Swap the whole expression 2x − 1 in for y. Both pieces go in, including the minus 1, because y is equal to all of it.' }, { tex: '5x - 1 = 14', text: 'Combine the x terms: 3x + 2x is 5x. Now there is only one letter, so it is an ordinary equation.' }, { tex: '5x = 15', text: 'Add 1 to both sides. This undoes the minus 1 and keeps both sides equal.' }, { tex: 'x = 3', text: 'Divide both sides by 5. Dividing by the same number on both sides isolates x.' }, { tex: 'y = 2(3) - 1 = 5', text: 'Put x = 3 back into y = 2x − 1. Check in the other equation: 3 · 3 + 5 = 14, so (3, 5) is right.' }], answer: '(3,\\ 5)' },
    },
    {
      kind: 'example',
      head: 'Elimination by adding',
      body: 'Solve x + y = 10 and x − y = 4. The +y and −y line up as opposites, so what should you do with the two equations?',
      steps: { steps: [{ tex: '(x + y) + (x - y) = 10 + 4', text: 'Stack and add the equations. Adding equal amounts to both sides keeps them true, and +y with −y adds to zero, so y is gone.' }, { tex: '2x = 14', text: 'Add what is left: x + x is 2x, and 10 + 4 is 14. One letter, one equation.' }, { tex: 'x = 7', text: 'Divide both sides by 2 to get x by itself. The same operation on both sides keeps the equation balanced.' }, { tex: '7 + y = 10 \\implies y = 3', text: 'Put x = 7 into the first equation, then subtract 7 from both sides to find y.' }, { tex: '7 - 3 = 4 \\checkmark', text: 'Check in the other equation. 7 − 3 is 4, which matches, so (7, 3) works in both.' }], answer: '(7,\\ 3)' },
    },
    {
      kind: 'example',
      head: 'When copies do not match, multiply',
      body: 'Solve 2x + 3y = 19 and x + y = 8. Adding or subtracting right now cancels nothing, so how can you make one column match?',
      steps: { steps: [{ tex: 'x + y = 8 \\to 2x + 2y = 16', text: 'Multiply every term of the second equation by 2. Multiplying both sides by the same number keeps it true, and now both equations start with 2x.' }, { tex: '(2x + 3y) - (2x + 2y) = 19 - 16', text: 'Subtract the new equation from the first. Subtracting equal amounts from equal amounts is legal, and 2x − 2x = 0, so x cancels.' }, { tex: 'y = 3', text: 'Collect what is left: 3y − 2y is y, and 19 − 16 is 3. That gives y directly.' }, { tex: 'x + 3 = 8 \\implies x = 5', text: 'Put y = 3 into x + y = 8, then subtract 3 from both sides to find x.' }, { tex: '2(5) + 3(3) = 19 \\checkmark', text: 'Check in the first equation. 10 + 9 is 19, which matches, so (5, 3) works in both.' }], answer: '(5,\\ 3)' },
    },
    {
      kind: 'example',
      head: 'The phone plan showdown',
      body: 'Plan A: $20 plus $5 a month. Plan B: $10 plus $7 a month. After how many months do they cost the same?',
      art: lineGraph([{ m: 5, b: 20, label: '$20 + $5 a month' }, { m: 7, b: 10, label: '$10 + $7 a month' }], { range: { x: [0, 8], y: [0, 70] }, showIntercept: false, xLabel: 'months', yLabel: '$', points: [{ x: 5, y: 45, label: 'tie at 5 months' }], title: 'Cheaper now vs. cheaper later', caption: 'Before month 5 the low fee (Plan B) wins. After it, the low rate (Plan A) does.' }),
      steps: { steps: [{ tex: '20 + 5m = 10 + 7m', text: 'Write each cost as a rule in months m, then set the rules equal. The two plans cost the same exactly when these two amounts match.' }, { tex: '20 = 10 + 2m', text: 'Subtract 5m from both sides. This is allowed because both sides lose the same amount, and it gathers the m terms on one side.' }, { tex: '10 = 2m', text: 'Subtract 10 from both sides to move the plain number away from the m term.' }, { tex: 'm = 5', text: 'Divide both sides by 2. Dividing by the same number on both sides isolates m.' }, { tex: '20 + 5(5) = 45 \\ \\text{and}\\ 10 + 7(5) = 45', text: 'Check by putting m = 5 into both plans. Both come to $45, so they really do tie at 5 months.' }], answer: '5 \\text{ months, at } \\$45' },
    },
    {
      kind: 'example',
      head: 'Another way: race the gap',
      body: 'Same phone plans, no equations. Think of it as a race: how long until Plan B\'s higher monthly price closes the gap in the starting fees?',
      art: lineGraph([{ m: -2, b: 10, label: 'gap = 10 − 2 × months' }], { range: { x: [0, 7], y: [0, 12] }, showIntercept: false, yLabel: 'gap in $', points: [{ x: 5, y: 0, label: 'gap = 0' }], title: 'The gap closes to zero', caption: 'A $10 gap that shrinks $2 a month is gone after 5 months.' }),
      steps: { steps: [{ tex: '20 - 10 = 10', text: 'Find the starting gap. Plan A charges $20 up front and Plan B charges $10, so Plan A begins $10 higher.' }, { tex: '7 - 5 = 2', text: 'Find how fast the gap shrinks. Each month Plan B adds $7 and Plan A adds $5, so Plan B climbs $2 closer every month.' }, { tex: '10 \\div 2 = 5', text: 'Divide the gap by the closing speed. Closing $2 at a time, a gap of $10 takes 5 months to reach zero.' }, { tex: '20 + 5(5) = 45 = 10 + 7(5)', text: 'Check with the real prices. After 5 months both plans cost $45, matching the algebra answer.' }], answer: '5 \\text{ months}' },
    },
    {
      kind: 'example',
      head: 'Another way: table the tickets',
      body: '3 adult and 2 kid tickets cost $41; 1 adult and 2 kid tickets cost $23. What does one adult ticket cost, using only the receipts?',
      table: { head: ['Receipt', 'Adults', 'Kids', 'Total'], rows: [['First', '3', '2', '$41'], ['Second', '1', '2', '$23'], ['Difference', '2', '0', '$18']], mark: 2, note: 'Subtracting the receipts cancels the kid tickets.' },
      steps: { steps: [{ tex: '41 - 23 = 18', text: 'Compare the receipts by subtracting. Both have the same 2 kid tickets, so those cancel, and the $18 left over pays only for the extra adult tickets.' }, { tex: '3 - 1 = 2', text: 'Count the extra adults. The first receipt has 3 adult tickets and the second has 1, so $18 pays for exactly 2 adult tickets.' }, { tex: '18 \\div 2 = 9', text: 'Split the $18 evenly between the 2 adult tickets. One adult ticket costs $9.' }, { tex: '9 + 2k = 23 \\implies k = 7', text: 'Find a kid ticket too: one adult costs 9, so 2 kids cost 23 − 9 = 14, and one kid costs $7. Check the first receipt: 27 + 14 = 41.' }], answer: '\\text{adult } \\$9,\\ \\text{kid } \\$7' },
    },
    {
      kind: 'protip',
      head: 'Pick the easier weapon',
      body: 'If a rule already starts "y =", substitution is fastest — the swap is sitting right there. If the letters line up with matching or opposite copies, stack and cancel. Lazy in a smart way beats brave in a slow way.',
      art: flow([{ label: 'A rule already says y = …', color: SKY }, { label: 'Then substitute', color: EMR }, { label: 'Matching terms stacked?', color: AMB }, { label: 'Then eliminate', color: VIO }], { title: 'Let the equations choose' }),
    },
    {
      kind: 'trap',
      head: 'Trap: swapping in half the expression',
      body: 'Substituting y = 2x − 1 into 3x + y = 14 gives 3x + 2x − 1 = 14. Dropping the −1 gives 3x + 2x = 14 and x = 2.8 — wrong! Swap in the WHOLE expression, minus signs and all.',
      art: flow([{ label: 'y = 2x − 1', color: SKY }, { label: 'Swap the WHOLE thing in', color: EMR }, { label: 'Leaving off the −1 breaks it', color: ROSE }], { title: 'Substitute all of it, brackets and all' }),
    },
    {
      kind: 'trap',
      head: 'Trap: solving for x and stopping',
      body: '12 pets, and 4 more cats than dogs. How many cats? Swapping gives 2d + 4 = 12, so d = 4. But 4 is the number of DOGS. Cats are d + 4 = 8. Reread the question after you solve.',
      compare: { cols: [{ title: 'Half done', tex: 'd = 4', lines: ['Found one letter', 'Not what was asked'], tone: 'bad' }, { title: 'Finished', tex: 'c = 4 + 4 = 8', lines: ['Both letters found', '8 cats, 4 dogs'], tone: 'ok' }], note: 'A system has two unknowns, so find both before you answer.' },
      art: tape([{ label: 'dogs: 4', boxes: 4, color: SKY }, { label: 'cats: 8', boxes: 8, color: EMR }], { total: 'the question asked for cats: 8', title: 'You found the dogs first', alt: 'A bar of 4 boxes for dogs above a bar of 8 boxes for cats', caption: 'Solving found d = 4. One more step gives the cats.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: the coin jar',
      body: '15 coins, all nickels and dimes, worth 110 cents. Write one rule for how many and one for how much, then solve.',
      art: tape([{ label: 'nickels', boxes: 8, each: '5c', color: SKY }, { label: 'dimes', boxes: 7, each: '10c', color: AMB }], { total: '15 coins: 40c + 70c = 110c', title: 'Count and value are two equations', caption: 'Eight 5-cent coins and seven 10-cent coins fit both rules.' }),
      steps: { steps: [{ tex: 'n + d = 15', text: 'Write the count rule. Nickels n plus dimes d make 15 coins. This is the total rule from the story.' }, { tex: '5n + 10d = 110', text: 'Write the value rule. Each nickel is worth 5 cents and each dime 10 cents, and the coins together are worth 110 cents.' }, { tex: '5n + 10(15 - n) = 110', text: 'Rewrite the count rule as d = 15 − n and swap it into the value rule. This is allowed because d and 15 − n are equal.' }, { tex: '5n + 150 - 10n = 110 \\implies -5n = -40', text: 'Distribute the 10 over the bracket, combine 5n − 10n to get −5n, then subtract 150 from both sides to get −40.' }, { tex: 'n = 8,\\ d = 15 - 8 = 7', text: 'Divide both sides by −5 to find n, then use d = 15 − n. Check: 8 · 5 + 7 · 10 = 40 + 70 = 110 cents.' }], answer: '8 \\text{ nickels and } 7 \\text{ dimes}' },
    },
    {
      kind: 'summary',
      head: 'You crack double codes now',
      body: 'A system is two rules that must both be true — the crossing point of two lines. Substitution swaps in what y equals; elimination stacks and cancels a letter. Write the two hidden rules in word problems, solve, then answer the question actually asked.',
      art: lineGraph([{ m: 1, b: 1, label: 'rule one' }, { m: -1, b: 7, label: 'rule two' }], { range: { x: [0, 8], y: [0, 9] }, showIntercept: false, points: [{ x: 3, y: 4, label: '(3, 4)' }], title: 'One point satisfies both' }),
    },
  ],
  'A1-10': [
    {
      kind: 'objective',
      head: 'Exponents: count the copies',
      body: 'Today you master the exponent rules. An exponent just counts copies being multiplied, and every rule — product, quotient, power, zero, negative — falls out of counting those copies. No memorizing without meaning.',
      art: rules([['x³ · x⁴', 'x⁷', 'multiply: add', SKY], ['x⁵ ÷ x²', 'x³', 'divide: subtract', AMB], ['(x²)³', 'x⁶', 'power of a power', EMR], ['x⁻²', '1/x²', 'negative: one over', VIO]], { title: 'Every rule is counting copies', alt: 'Four rules: x cubed times x to the fourth is x to the seventh, x to the fifth divided by x squared is x cubed, x squared cubed is x to the sixth, and x to the negative 2 is 1 over x squared', caption: 'x³ means x · x · x: three copies of x.' }),
    },
    {
      kind: 'concept',
      head: 'Multiplying powers ADDS exponents',
      body: 'x³ · x⁴ is 3 copies of x times 4 more copies — seven copies in one long chain. So x³ · x⁴ = x⁷. Same base? Combine the copies: add the exponents.',
      formula: { tex: 'x^a \\cdot x^b = x^{a+b}', note: 'Line the copies up in a row and count them. That is the whole rule.', parts: [{ sym: 'x^a', means: 'a copies of x, written short', tone: 'accent' }, { sym: 'a + b', means: 'all the copies from both, counted together', tone: 'ok' }] },
      art: tape([{ label: 'x³', boxes: 3, each: 'x', color: SKY }, { label: 'x⁴', boxes: 4, each: 'x', color: EMR }], { total: '3 + 4 = 7 copies, so x⁷', title: 'Line the copies up and count', caption: 'Three x-copies beside four x-copies is seven x-copies in a row.' }),
      why: 'An exponent is only a count of copies, so x³ is x · x · x and x⁴ is x · x · x · x. Multiplication can be regrouped freely, so joining them just makes one longer chain with no new copies made. Check with numbers: 2³ · 2⁴ = 8 · 16 = 128, and 2⁷ = 128.',
    },
    {
      kind: 'concept',
      head: 'Dividing powers CANCELS copies',
      body: 'x⁵ ÷ x² puts 5 copies upstairs and 2 downstairs. Each bottom copy cancels one top copy, and 3 survive: x³. Same base? Subtract the exponents.',
      formula: { tex: '\\dfrac{x^a}{x^b} = x^{a-b}', note: 'Every copy on the bottom kills one on the top.', parts: [{ sym: 'x^b', means: 'the copies below, each canceling one above', tone: 'accent' }, { sym: 'a - b', means: 'how many copies survive the canceling', tone: 'ok' }] },
      art: cancelFig,
      why: 'x⁵ ÷ x² is a fraction with five x\'s on top and two on the bottom. Any nonzero number divided by itself is 1, so each bottom x cancels one top x, and 5 − 2 = 3 are left. Check: 2⁵ ÷ 2² = 32 ÷ 4 = 8, and 2³ = 8.',
    },
    {
      kind: 'concept',
      head: 'A power of a power MULTIPLIES',
      body: '(x²)³ means 3 groups, each holding 2 copies of x. Count them all: 2 × 3 = 6 copies, so (x²)³ = x⁶. Groups times copies-per-group — it is multiplication.',
      formula: { tex: '(x^a)^b = x^{ab}', note: 'b groups, each holding a copies. Multiply to count them all.', parts: [{ sym: 'b', means: 'how many groups the outer exponent makes', tone: 'accent' }, { sym: 'a', means: 'how many copies sit inside each group', tone: 'ok' }] },
      art: areaModel([{ label: 'x²', w: 1 }, { label: 'x²', w: 1 }, { label: 'x²', w: 1 }], [{ label: '(x²)³', h: 1 }], [['x · x', 'x · x', 'x · x']], { title: '(x²)³ = x⁶', total: 'Three groups of two copies = six', caption: 'The outer exponent counts the groups; the inner one counts the copies in each.' }),
      why: '(x²)³ means the group x² written three times: x² · x² · x². Each group holds two copies and there are three groups, so there are 2 · 3 = 6 copies. Check with x = 2: (2²)³ = 4³ = 64, and 2⁶ = 64.',
    },
    {
      kind: 'concept',
      head: 'Zero and negative exponents',
      body: 'x⁰ = 1, because zero multiplications leave you at 1. A negative exponent puts the power under 1: 2⁻³ = 1 ÷ 2³ = 1/8. Negative exponents make SMALL numbers, not negative ones.',
      formula: { tex: 'x^0 = 1 \\qquad x^{-n} = \\dfrac{1}{x^n}', note: 'Each step down the staircase divides by the base once more.', parts: [{ sym: 'x^0', means: 'one step below x, so it lands on 1', tone: 'accent' }, { sym: 'x^{-n}', means: 'flips to a fraction; it never turns negative', tone: 'warn' }] },
      art: numberLine(-3, 3, [{ at: 3, label: '8', color: EMR }, { at: 2, label: '4', color: EMR }, { at: 1, label: '2', color: EMR }, { at: 0, label: '1', color: VIO }, { at: -1, label: '½', color: SKY }, { at: -2, label: '¼', color: SKY }, { at: -3, label: '⅛', color: SKY }], { title: 'Exponent below, value of 2ˣ above', caption: 'Each step left halves the value. That is why 2⁰ = 1 and 2⁻¹ = ½.' }),
      why: 'We want the product rule to keep working for every exponent. Since 2³ · 2⁰ should equal 2³⁺⁰ = 2³, the 2⁰ must multiply by 1 and change nothing. In the same way 2³ · 2⁻³ must equal 2⁰ = 1, so 2⁻³ is the number that multiplies 8 to make 1, which is 1/8.',
    },
    {
      kind: 'trap',
      head: 'Trap: (−2)² is not the same as −2²',
      body: 'Parentheses decide what gets raised. (−2)² means (−2)(−2) = 4, but −2² means −(2 × 2) = −4.\nWith an odd exponent the two happen to agree: (−2)³ and −2³ are both −8. Look for the parentheses every time.',
      art: signGrid({ mark: '−−', title: 'An even count of negatives gives +', caption: 'Pair the negatives off. An even number cancels to positive; an odd one leaves a minus behind.' }),
      compare: { cols: [{ title: '(−2)²', tex: '(-2)(-2) = 4', lines: ['The minus is in the base', 'Two negatives cancel'], tone: 'ok' }, { title: '−2²', tex: '-(2 \\cdot 2) = -4', lines: ['The minus sits outside', 'It survives to the end'], tone: 'bad' }], note: 'Parentheses are what decide whether the minus is part of the base.' },
    },
    {
      kind: 'example',
      head: 'Negative base: (−3)² and (−3)³',
      body: 'Work out (−3)² and (−3)³. The minus sign is inside the brackets, so how does it behave as you multiply?',
      art: flow([{ label: '(−3)(−3) = +9', color: EMR }, { label: 'now × (−3) again', color: AMB }, { label: '= −27', color: ROSE }], { title: 'Each extra negative flips the sign', caption: 'Two negatives cancel to a plus. A third has no partner, so the answer flips back to negative.' }),
      steps: { steps: [{ tex: '(-3)^2 = (-3)(-3)', text: 'The brackets make the −3 the base, so the exponent 2 means write it as a factor twice. The minus sign is multiplied along with the 3.' }, { tex: '(-3)(-3) = 9', text: 'Multiply the two numbers: 3 · 3 is 9. A negative times a negative is positive, so the answer is 9.' }, { tex: '(-3)^3 = 9 \\times (-3)', text: 'For the cube, take the answer for the square and multiply by one more −3. That keeps the same factors in the same order.' }, { tex: '9 \\times (-3) = -27', text: 'A positive times a negative is negative, and 9 · 3 is 27. The third minus sign has no partner to cancel with, so the answer stays negative.' }], answer: '9 \\text{ and } {-27}' },
    },
    {
      kind: 'example',
      head: 'Negative exponent: 2⁻³',
      body: 'Find 2⁻³. A negative exponent looks scary, so what does the minus sign in the exponent actually tell you to do?',
      art: valueBars([8, 4, 2, 1, 0.5, 0.25, 0.125], ['3', '2', '1', '0', '−1', '−2', '−3'], { title: 'The value of 2ˣ halves at each step', hot: 6, show: ['8', '4', '2', '1', '1/2', '1/4', '1/8'], axis: 'exponent x', alt: 'Bars for 2 to the x as x goes 3, 2, 1, 0, −1, −2, −3. Their values are 8, 4, 2, 1, one half, one fourth and one eighth', caption: 'Keep halving and you reach 1/8. It never turns negative.' }),
      steps: { steps: [{ tex: '2^{-3} = \\dfrac{1}{2^3}', text: 'A negative exponent means take the reciprocal of the power. This rule keeps the product rule working: 2³ · 2⁻³ = 2⁰ = 1, so 2⁻³ must be 1 over 2³.' }, { tex: '2^3 = 2 \\cdot 2 \\cdot 2 = 8', text: 'Work out the power on the bottom first. Three copies of 2 multiply to 8.' }, { tex: '\\dfrac{1}{2^3} = \\dfrac{1}{8}', text: 'Put 8 in the fraction. The answer is one eighth, a small positive number.' }, { tex: '0 < \\tfrac18 < 1', text: 'Sanity check the sign. A negative exponent flips the power under 1 and does not make the answer negative, so −8 would be wrong.' }], answer: '\\tfrac{1}{8}' },
    },
    {
      kind: 'example',
      head: 'Product rule in action',
      body: 'Simplify x³ · x⁴. Both factors have the same base x, so what happens to the exponents?',
      steps: { steps: [{ tex: 'x^3 \\cdot x^4 = (x \\cdot x \\cdot x)(x \\cdot x \\cdot x \\cdot x)', text: 'Write each power out as copies of x. An exponent only counts how many copies are multiplied together.' }, { tex: '3 + 4 = 7 \\text{ copies}', text: 'Multiplication can be regrouped, so the two chains join into one chain. Count all the copies together: 3 plus 4.' }, { tex: 'x^{3+4} = x^7', text: 'Write the count as the new exponent. This is the product rule: when the bases match, add the exponents.' }, { tex: '2^3 \\cdot 2^4 = 8 \\cdot 16 = 128 = 2^7', text: 'Check with x = 2. 8 times 16 is 128, which is 2⁷, so adding is right. Multiplying 3 · 4 would give 2¹² = 4096, which is wrong.' }], answer: 'x^7' },
    },
    {
      kind: 'example',
      head: 'Quotient rule in action',
      body: 'Simplify x⁸ ÷ x³. Both have the base x, so what happens to the copies when you divide?',
      steps: { steps: [{ tex: '\\dfrac{x^8}{x^3} = \\dfrac{x \\cdot x \\cdot x \\cdot x \\cdot x \\cdot x \\cdot x \\cdot x}{x \\cdot x \\cdot x}', text: 'Write it as a fraction and unroll the copies: eight x\'s on top and three on the bottom.' }, { tex: '\\dfrac{x}{x} = 1', text: 'Cancel in pairs. Any nonzero number divided by itself is 1, so each bottom x removes one top x. Three pairs cancel.' }, { tex: '8 - 3 = 5 \\text{ copies left}', text: 'Count what is left on top. Eight copies minus the three that canceled leaves five.' }, { tex: 'x^{8-3} = x^5', text: 'This is the quotient rule: with the same base, subtract the exponents. Check with x = 2: 256 ÷ 8 = 32, and 2⁵ = 32.' }], answer: 'x^5' },
    },
    {
      kind: 'example',
      head: 'Power rule in action',
      body: 'Simplify (x²)⁴. An exponent outside brackets works on a whole group, so how many copies of x end up in the chain?',
      steps: { steps: [{ tex: '(x^2)^4 = x^2 \\cdot x^2 \\cdot x^2 \\cdot x^2', text: 'The outer exponent 4 says to write the group x² as a factor four times. That is just what an exponent means.' }, { tex: 'x^2 = x \\cdot x', text: 'Each group holds two copies of x, so the chain has four groups of two.' }, { tex: '2 + 2 + 2 + 2 = 4 \\times 2 = 8', text: 'Count the copies. Adding the same number four times is multiplication, so the exponents multiply instead of add.' }, { tex: '(x^2)^4 = x^8', text: 'Check with x = 2: (2²)⁴ = 4⁴ = 256, and 2⁸ = 256. The power rule works: multiply the exponents.' }], answer: 'x^8' },
    },
    {
      kind: 'example',
      head: 'Fold a paper into a power',
      body: 'Each fold doubles the layers of paper. How many layers after 5 folds, and what would 10 folds give?',
      art: bars([{ name: 'layers', vals: [2, 4, 8, 16, 32], color: AMB }], { labels: ['1', '2', '3', '4', '5'], title: 'Each fold doubles the layers', caption: 'Five folds give 2⁵ = 32 layers. The exponent is just how many times you folded.' }),
      steps: { steps: [{ tex: '1 \\to 2 \\to 4 \\to 8 \\to 16 \\to 32', text: 'Double the layers once per fold. One layer becomes 2, then 4, then 8, 16 and 32, because each fold multiplies by 2.' }, { tex: '2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2', text: 'Write the five doublings as a power. The exponent counts how many times the factor 2 is used, which is the number of folds.' }, { tex: '2^5 = 32', text: 'Multiply it out: 2 · 2 is 4, 4 · 2 is 8, 8 · 2 is 16, and 16 · 2 is 32 layers.' }, { tex: '2^{10} = 2^5 \\cdot 2^5 = 32 \\cdot 32 = 1024', text: 'Ten folds is five folds followed by five more. By the product rule the exponents add, and 32 times 32 is 1024.' }], answer: '32 \\text{ layers after 5 folds}' },
    },
    {
      kind: 'example',
      head: 'The rumor machine',
      body: 'A rumor spreads in rounds, and each person tells 3 new people. How many people hear it in round 4?',
      art: bars([{ name: 'people told', vals: [3, 9, 27, 81], color: ROSE }], { labels: ['round 1', '2', '3', '4'], title: 'Each round triples it', caption: 'Three people each tell three more. Four rounds reaches 3⁴ = 81.' }),
      steps: { steps: [{ tex: '3', text: 'In round 1 one person tells 3 people. Everyone told hears the rumor for the first time.' }, { tex: '3 \\times 3 = 9', text: 'In round 2 each of those 3 people tells 3 more. Same factor of 3, so multiply: 9 people.' }, { tex: '9 \\times 3 = 27 \\qquad 27 \\times 3 = 81', text: 'Rounds 3 and 4 triple again each time, because the rule never changes: 27 in round 3 and 81 in round 4.' }, { tex: '3 \\cdot 3 \\cdot 3 \\cdot 3 = 3^4 = 81', text: 'Write the repeated multiplying as a power. Round 4 used the factor 3 four times, so the exponent is the round number.' }], answer: '81 \\text{ people}' },
    },
    {
      kind: 'example',
      head: 'Another way: test with real numbers',
      body: 'Is x³ · x⁴ equal to x⁷ or x¹²? Instead of trusting a rule, try a real number for x.',
      art: flow([{ label: 'Unsure of a rule?' }, { label: 'Try it with x = 2' }, { label: 'The numbers settle it' }], { title: 'Test, do not guess' }),
      steps: { steps: [{ tex: 'x = 2', text: 'Pick a small easy number for x. If a rule is true for every x, it must work for 2, so one test can expose a wrong rule.' }, { tex: '2^3 \\cdot 2^4 = 8 \\cdot 16 = 128', text: 'Compute the left side with real numbers. 2³ is 8 and 2⁴ is 16, and 8 times 16 is 128.' }, { tex: '2^7 = 128 \\qquad 2^{12} = 4096', text: 'Compute both candidates. 2⁷ is 128, which matches, and 2¹² is 4096, which does not.' }, { tex: 'x^3 \\cdot x^4 = x^7', text: 'Only the sum of the exponents fits, so the product rule is to add. One failed number is enough to throw out a wrong rule.' }], answer: 'x^7' },
    },
    {
      kind: 'example',
      head: 'Another way: walk down the staircase',
      body: 'Why is 4⁰ equal to 1? Walk down the powers of 4 and see where each step lands.',
      art: numberLine(-2, 4, [{ at: 3, label: '64', color: EMR }, { at: 2, label: '16', color: EMR }, { at: 1, label: '4', color: EMR }, { at: 0, label: '1', color: VIO }, { at: -1, label: '¼', color: SKY }], { title: 'Powers of 4, one step at a time', caption: 'The number line shows the exponent. Each step left divides the value by 4, so it reaches 1 and then fractions.' }),
      steps: { steps: [{ tex: '4^3 = 64 \\qquad 4^2 = 16 \\qquad 4^1 = 4', text: 'List the powers going down. Each step down loses one factor of 4, so you divide by 4: 64 ÷ 4 = 16, and 16 ÷ 4 = 4.' }, { tex: '4^0 = 4 \\div 4', text: 'Take one more step down. The same pattern says divide by 4 again, and 4 divided by 4 is the do-nothing number.' }, { tex: '4^0 = 1', text: 'Any nonzero base follows the same staircase, so x⁰ = 1. It is not zero, because zero copies of multiplying leaves 1.' }, { tex: '4^{-1} = 1 \\div 4 = \\tfrac14', text: 'Keep walking and the pattern gives fractions. One more divide by 4 gives 4⁻¹ = 1/4, which is why negative exponents mean one over.' }], answer: '4^0 = 1' },
    },
    {
      kind: 'protip',
      head: 'When stuck, unroll the copies',
      body: 'Every exponent rule can be rebuilt on the spot: write out the copies and count. x² · x³ becomes (x·x)(x·x·x) — five copies, x⁵. Thirty seconds of unrolling beats guessing which rule to trust.',
      art: tape([{ label: 'x⁵', boxes: 5, each: 'x', color: SKY }], { total: 'five copies, laid out', title: 'Unroll it and the rule is obvious', caption: 'Every exponent rule is visible once the copies are written in a row.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: x³ · x⁴ is NOT x¹²',
      body: 'Multiplying powers ADDS exponents: x³ · x⁴ = x⁷. Multiplying 3 × 4 = 12 counts nothing real — there are 3 + 4 = 7 copies in the chain, not 12. Save multiplying for a power of a power like (x³)⁴ = x¹².',
      compare: { cols: [{ title: 'Correct', tex: 'x^3 \\cdot x^4 = x^7', lines: ['Add when multiplying', 'Seven copies'], tone: 'ok' }, { title: 'Wrong', tex: 'x^3 \\cdot x^4 = x^{12}', lines: ['Multiplied the exponents', 'Twelve copies'], tone: 'bad' }], note: 'Multiplying powers adds. Only a power OF a power multiplies.' },
      art: tape([{ label: 'x³ · x⁴', boxes: 7, each: 'x', color: EMR }], { total: 'seven copies, so x⁷', title: 'Count the copies, not the exponents', caption: 'Multiplying the exponents would claim twelve copies. Lay them out and there are seven.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: 2⁻³ is NOT −8',
      body: 'A negative exponent never makes the answer negative. 2⁻³ means flip it under 1: 1 ÷ 2³ = 1/8, a small positive fraction. −8 would be −(2³) — a completely different creature.',
      art: numberLine(-9, 9, [{ at: 0.125, label: '2⁻³ = ⅛', color: EMR }, { at: -8, label: '−8 (wrong)', color: ROSE }], { title: 'A negative exponent flips, it does not negate', caption: 'A minus in the exponent means one over: the answer stays positive and simply gets small.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: triple combo',
      body: 'Simplify (x³)² · x⁴ ÷ x⁵. Three rules are hiding here, so which one goes first, and in what order do you apply them?',
      art: flow([{ label: 'Power of a power: multiply' }, { label: 'Then multiply: add' }, { label: 'Then divide: subtract' }], { title: 'Apply the rules in order' }),
      steps: { steps: [{ tex: '(x^3)^2 = x^{3 \\cdot 2} = x^6', text: 'Start with the power of a power. Two groups of three copies is six copies, so the exponents multiply.' }, { tex: 'x^6 \\cdot x^4 = x^{6+4} = x^{10}', text: 'Next multiply the powers. The bases match, so add the exponents: six copies and four more make ten.' }, { tex: '\\dfrac{x^{10}}{x^5} = x^{10-5}', text: 'Now divide. The bases match again, and each of the five copies on the bottom cancels one on top, so subtract the exponents.' }, { tex: 'x^{10-5} = x^5', text: 'Finish the subtraction: ten minus five is five. Check with x = 2: 64 · 16 ÷ 32 = 32, and 2⁵ = 32.' }], answer: 'x^5' },
    },
    {
      kind: 'summary',
      head: 'You count copies like a pro',
      body: 'Multiply powers: add exponents. Divide: subtract. Power of a power: multiply. Any nonzero number to the 0 is 1, and a negative exponent flips the power under 1. When in doubt, unroll the copies and count them.',
      art: rules([['xᵃ · xᵇ', 'xᵃ⁺ᵇ', 'multiply: add', SKY], ['xᵃ ÷ xᵇ', 'xᵃ⁻ᵇ', 'divide: subtract', AMB], ['(xᵃ)ᵇ', 'xᵃᵇ', 'power of a power', EMR], ['x⁻ᵃ', '1/xᵃ', 'negative: one over', VIO]], { title: 'Four rules, all from counting', alt: 'Four rules: multiplying powers adds the exponents, dividing subtracts them, a power of a power multiplies them, and a negative exponent means one over the power', caption: 'And x⁰ = 1 for any x that is not zero.' }),
    },
  ],
  'A1-11': [
    {
      kind: 'objective',
      head: 'Adding vs. multiplying growth',
      body: 'LINEAR growth adds the same amount each step. EXPONENTIAL growth multiplies by the same factor each step. You will tell them apart, write the formula y = a · bˣ, and turn percents into factors.',
      art: bars([{ name: 'adds 100', vals: [100, 200, 300, 400, 500], color: SKY }, { name: 'doubles', vals: [100, 200, 400, 800, 1600], color: AMB }], { labels: ['0', '1', '2', '3', '4'], title: 'Same start, very different finish', caption: 'Both begin at 100. By step four the doubling one is more than three times as big and pulling away.' }),
    },
    {
      kind: 'concept',
      head: 'Linear adds, exponential multiplies',
      body: 'A $5-a-week allowance adds the same amount every week. That is linear, and its graph is a straight line. A penny that doubles every day multiplies by 2 each step. That is exponential, and its graph curves up.',
      formula: { tex: 'y = mx + b \\quad \\text{vs} \\quad y = a \\cdot b^x', note: 'One grows by the same amount each step; the other by the same factor.', parts: [{ sym: 'mx + b', means: 'adds m every step: a straight line', tone: 'accent' }, { sym: 'a \\cdot b^x', means: 'multiplies by b every step: a curve', tone: 'ok' }] },
      art: addMultiplyFig,
      why: 'Adding the same amount each step makes equal gaps between neighbors, which is a straight line. Multiplying by the same factor makes equal ratios instead, and the amount gained keeps growing because it is a share of a bigger total. Doubling 3, 6, 12, 24 gains 3, then 6, then 12.',
    },
    {
      kind: 'concept',
      head: 'The formula: start times factor',
      body: 'Exponential rules look like y = a · bˣ. The a is where you START. The b is the FACTOR you multiply by each step. Bacteria that start at 5 and double every hour follow y = 5 · 2ˣ.',
      formula: { tex: 'y = a \\cdot b^x', note: 'Begin at a, then multiply by b once for every step.', parts: [{ sym: 'a', means: 'the starting amount, before any growth', tone: 'accent' }, { sym: 'b', means: 'the factor you multiply by each step', tone: 'ok' }, { sym: 'x', means: 'how many steps of growth have happened', tone: 'warn' }] },
      art: startFactorFig,
      why: 'After one step you have a · b. After two steps you have a · b · b, which is a · b². After x steps you have multiplied by b exactly x times. At x = 0 the power b⁰ is 1, so you still have just a. Check: 5 · 2³ = 5 · 8 = 40.',
    },
    {
      kind: 'concept',
      head: 'Turn a percent into a factor',
      body: 'Up 10% means keep 100% and gain 10%: multiply by 1.10. Down 20% means keep only 80%: multiply by 0.80. The factor is the percent you END with, written as a decimal.',
      formula: { tex: '\\begin{gathered} \\text{up } p\\% \\to 1 + \\tfrac{p}{100} \\\\ \\text{down } p\\% \\to 1 - \\tfrac{p}{100} \\end{gathered}', note: 'A drop of 20% keeps 80%, so the factor is what REMAINS.', parts: [{ sym: '1 + \\tfrac{p}{100}', means: 'growth: you keep everything and add more', tone: 'ok' }, { sym: '1 - \\tfrac{p}{100}', means: 'decay: the share that survives the drop', tone: 'accent' }] },
      art: percentFig,
      why: 'Up 10% means you keep all of the original, which is 100%, and you add 10% more, so you have 110% = 1.10 times the original. Down 20% means you lose 20% of the 100%, which leaves 80% = 0.80. Check with $100: it becomes $110 going up 10%, and $80 going down 20%.',
    },
    {
      kind: 'example',
      head: 'Decay: a phone worth $600 losing 20% a year',
      body: 'A phone worth $600 loses 20% of its value each year. What is it worth after two years, and what factor do you multiply by?',
      art: valueBars([600, 480, 384], ['now', 'year 1', 'year 2'], { title: 'Each year keeps 80% of the last', hot: 2, color: SKY, show: ['$600', '$480', '$384'], alt: 'Three bars falling from $600 to $480 to $384', caption: 'Each bar is 80% as tall as the one before it.' }),
      steps: { steps: [{ tex: '1 - 0.20 = 0.80', text: 'Turn the percent into a factor. Losing 20% means you keep 80%, so multiply by 0.80, not by minus 0.20 and not by 0.20.' }, { tex: '600 \\times 0.80 = 480', text: 'Apply the factor for year 1. Keeping 80% of $600 leaves $480, so the phone lost $120.' }, { tex: '480 \\times 0.80 = 384', text: 'Apply the same factor to the new value for year 2. It is 80% of $480, and 480 times 0.8 is 384.' }, { tex: '600 \\times 0.80^2 = 600 \\times 0.64 = 384', text: 'Check with a power. Two years means 0.80 squared, which is 0.64, and 600 times 0.64 is 384, the same answer. The value falls but never goes negative.' }], answer: '\\$384' },
    },
    {
      kind: 'concept',
      head: 'A negative exponent runs the clock backwards',
      body: 'In y = a · bˣ, a negative x asks what the value was BEFORE you started. Take y = 80 · 2ˣ at x = −3: divide 80 by 2 three times to get 10. Smaller than the start, but still positive.',
      art: valueBars([10, 20, 40, 80, 160], ['x = −3', 'x = −2', 'x = −1', 'x = 0', 'x = 1'], { title: 'y = 80 · 2ˣ, before and after the start', hot: 3, alt: 'Bars for y = 80 times 2 to the x: 10, 20, 40, 80 and 160 as x goes from −3 to 1. The start, 80, is highlighted', caption: 'The start is 80. Each step left halves it.' }),
      formula: { tex: 'b^{-n} = \\dfrac{1}{b^n}', note: 'A negative exponent divides; it never makes the value negative.', parts: [{ sym: '-n', means: 'how many times to divide rather than multiply', tone: 'accent' }, { sym: '> 0', means: 'the result stays positive, just smaller', tone: 'ok' }] },
      why: 'Going from x = 0 to x = 1 multiplies by b. So going back from x = 0 to x = −1 must undo that, which means dividing by b. For y = 80 · 2ˣ the values going left are 80, 40, 20, 10. Each is half the last, so they get smaller but never reach zero or turn negative.',
    },
    {
      kind: 'concept',
      head: 'The multiplier always wins eventually',
      body: 'A linear pattern takes the same step forever. An exponential pattern takes a bigger step every round, because it grows a share of all it already has. The adder may lead early, but the multiplier passes it.',
      formula: { tex: 'b^x \\ \\text{overtakes} \\ mx + c \\ \\text{for large } x', note: 'Adding may lead at first. Multiplying is patient, then unstoppable.', parts: [{ sym: 'b > 1', means: 'any factor above one eventually runs away', tone: 'accent' }, { sym: '\\text{large } x', means: 'given enough steps, the curve always wins', tone: 'ok' }] },
      art: bars([{ name: '+100 a day', vals: [10, 110, 210, 310, 410, 510, 610, 710] }, { name: 'doubles daily', vals: [10, 20, 40, 80, 160, 320, 640, 1280] }], { labels: ['0', '1', '2', '3', '4', '5', '6', '7'], title: 'Days 0 to 7: slow start, then runaway', alt: 'Paired bars for days 0 to 7. Adding 100 a day leads through day 5, and doubling passes it on day 6', caption: 'Both start at 10. Doubling passes on day 6: 640 against 610.' }),
      why: 'A linear pattern gains the same fixed amount every step. An exponential pattern gains a fixed percent of a total that keeps growing, so its gain per step keeps rising. Once its gain per step beats the fixed step, the gap shrinks every round and eventually flips. Check: doubling from 10 gains 320 on the 6th step, but +100 can only ever gain 100.',
    },
    {
      kind: 'example',
      head: 'Spot the pattern type',
      body: 'Is 3, 6, 12, 24 linear or exponential? Is 3, 6, 9, 12? Decide by testing neighbors two ways.',
      steps: { steps: [{ tex: '6 - 3 = 3 \\qquad 12 - 6 = 6 \\qquad 24 - 12 = 12', text: 'Subtract neighbors in pattern one. The differences 3, 6, 12 are not all the same, so it does not add a fixed amount and is not linear.' }, { tex: '6 \\div 3 = 2 \\qquad 12 \\div 6 = 2 \\qquad 24 \\div 12 = 2', text: 'Divide each term by the one before it. The ratio is 2 every time, so each step multiplies by the same factor 2. Pattern one is exponential.' }, { tex: '6 - 3 = 3 \\qquad 9 - 6 = 3 \\qquad 12 - 9 = 3', text: 'Now subtract neighbors in pattern two. Every difference is +3, the same amount each step, so it adds a fixed amount. Pattern two is linear.' }, { tex: '6 \\div 3 = 2 \\qquad 9 \\div 6 = 1.5', text: 'As a check, divide neighbors in pattern two. The ratios 2 and 1.5 are different, so it has no constant factor and cannot be exponential.' }], answer: '\\text{pattern 1: exponential } (\\times 2); \\ \\text{pattern 2: linear } (+3)' },
    },
    {
      kind: 'example',
      head: 'Bacteria on the clock',
      body: 'A dish starts with 5 bacteria and doubles every hour, so y = 5 · 2ˣ. How many are there after 3 hours?',
      art: valueBars([5, 10, 20, 40], ['0', '1', '2', '3'], { title: 'Doubling every hour from 5', hot: 3, axis: 'hours', alt: 'Bars of 5, 10, 20 and 40 bacteria at hours 0, 1, 2 and 3', caption: 'Three hours means three doublings.' }),
      steps: { steps: [{ tex: 'a = 5,\\ b = 2,\\ x = 3', text: 'Read the formula. The start a is 5, the factor b is 2 because the count doubles, and x is 3 hours, so three doublings happen.' }, { tex: '2^3 = 2 \\cdot 2 \\cdot 2 = 8', text: 'Do the exponent first. Order of operations puts powers before multiplication, and the three doublings multiply the count by 8.' }, { tex: 'y = 5 \\times 8 = 40', text: 'Multiply the start by the growth factor. The 5 multiplies once, after the power is done.' }, { tex: '5 \\to 10 \\to 20 \\to 40', text: 'Check by doubling one hour at a time. The same answer, 40, comes out.' }], answer: '40 \\text{ bacteria}' },
    },
    {
      kind: 'example',
      head: 'Your phone loses value',
      body: 'A $500 phone loses 20% of its value each year. What is it worth after 2 years?',
      art: valueBars([500, 400, 320], ['new', 'year 1', 'year 2'], { title: 'Keeping 80% each year', hot: 2, color: SKY, show: ['$500', '$400', '$320'], alt: 'Three bars falling from $500 to $400 to $320', caption: 'The first drop is $100. The second is only $80.' }),
      steps: { steps: [{ tex: '1 - 0.20 = 0.80', text: 'Turn the percent into a factor. Losing 20% means you keep 80%, so each year you multiply by 0.80, not by 0.20.' }, { tex: '500 \\times 0.80 = 400', text: 'Apply the factor for year 1. Keeping 80% of $500 leaves $400, and the phone lost $100.' }, { tex: '400 \\times 0.80 = 320', text: 'Apply the same factor to the new value for year 2. It is 80% of $400, not of $500, which is the key to decay.' }, { tex: '400 - 320 = 80', text: 'Compare the losses. The phone lost $100 in year 1 but only $80 in year 2, because 20% of a smaller value is smaller.' }], answer: '\\$320' },
    },
    {
      kind: 'example',
      head: 'Plug into y = a · bˣ',
      body: 'For y = 3 · 2ˣ, find y when x = 4. Which part do you work out first, the power or the 3?',
      steps: { steps: [{ tex: 'y = 3 \\cdot 2^4', text: 'Substitute x = 4. The exponent belongs only to the 2, because the 3 is the start and sits outside the power.' }, { tex: '2^4 = 2 \\cdot 2 \\cdot 2 \\cdot 2 = 16', text: 'Do the power first. Order of operations does exponents before multiplying, and four 2s multiply to 16.' }, { tex: '3 \\times 16 = 48', text: 'Now multiply by the start. The 3 multiplies just once, at the end, so y = 48.' }, { tex: '6^4 = 1296 \\ne 48', text: 'Watch the trap. Gluing 3 and 2 into 6 would raise the start to the fourth power too, and 1296 is far too large.' }], answer: '48' },
    },
    {
      kind: 'example',
      head: 'A negative exponent: y = 80 · 2ˣ at x = −2',
      body: 'Find y for y = 80 · 2ˣ at x = −2. What does a negative exponent do to the 2?',
      art: bars([{ name: 'value', vals: [20, 40, 80, 160], color: AMB }], { labels: ['x=−2', 'x=−1', 'x=0', 'x=1'], title: 'Negative x sits left of the start', caption: 'Each step left halves it. The bars shrink toward zero and never dip below the axis.' }),
      steps: { steps: [{ tex: 'y = 80 \\cdot 2^{-2}', text: 'Substitute x = −2. The negative sign sits on the exponent only, so the 2 is raised to −2, and 80 is the start.' }, { tex: '2^{-2} = \\dfrac{1}{2^2} = \\dfrac14', text: 'A negative exponent means one over the power. So 2⁻² is 1 over 2², and 2² is 4.' }, { tex: '80 \\times \\tfrac14 = 20', text: 'Multiply the start by 1/4. That is the same as dividing 80 by 4.' }, { tex: '80 \\to 40 \\to 20', text: 'Check by running the clock backwards from x = 0. Halve once for x = −1 and again for x = −2, and y stays positive.' }], answer: '20' },
    },
    {
      kind: 'example',
      head: 'Follower race: double vs. +100',
      body: 'Account A: 10 followers, doubling every week. Account B: 10 followers, +100 every week. In which week does A first pass B?',
      art: bars([{ name: '+100 a week', vals: [10, 110, 210, 310, 410, 510, 610], color: SKY }, { name: 'doubles weekly', vals: [10, 20, 40, 80, 160, 320, 640], color: AMB }], { labels: ['wk 0', '1', '2', '3', '4', '5', '6'], title: 'Adder leads, then the doubler passes', caption: 'B leads through week 5 (510 vs 320). In week 6 A reaches 640 and B has 610.' }),
      steps: { steps: [{ tex: 'A = 10 \\cdot 2^w \\qquad B = 10 + 100w', text: 'Write a rule for each account in weeks w. A multiplies by 2 each week, so it is exponential, and B adds 100 each week, so it is linear.' }, { tex: 'w = 5:\\ A = 10 \\cdot 32 = 320,\\ B = 10 + 500 = 510', text: 'Test week 5. 2⁵ is 32, so A has 320, while B has 10 plus five lots of 100, which is 510. B still leads.' }, { tex: 'w = 6:\\ A = 10 \\cdot 64 = 640,\\ B = 10 + 600 = 610', text: 'Test week 6. 2⁶ is 64, so A has 640 and B has 610. A is ahead for the first time.' }, { tex: 'w = 7:\\ A = 1280,\\ B = 710', text: 'Check that it stays that way. A\'s weekly gain is now 640, far above 100, so B can never catch up again.' }], answer: '\\text{Week } 6' },
    },
    {
      kind: 'example',
      head: 'Another way: watch the jumps',
      body: 'Same race, but look only at how much each account gains each week. When does A\'s weekly jump beat B\'s, and why does the lead flip?',
      art: doubleLine({ label: 'B jump', vals: [100, 100, 100, 100, 100, 100] }, { label: 'A jump', vals: [10, 20, 40, 80, 160, 320] }, { title: 'Weekly gains: fixed vs. doubling', caption: 'B gains 100 each week. A\'s gain doubles each week, so it passes 100 in week 5.' }),
      steps: { steps: [{ tex: 'B: +100, +100, +100, +100, +100, +100', text: 'List B\'s weekly jumps. B adds the same fixed amount of 100 every week, which is what linear growth means.' }, { tex: 'A: +10, +20, +40, +80, +160, +320', text: 'List A\'s jumps. Doubling adds as many followers as A already has, so its jump equals its current size and keeps doubling.' }, { tex: '160 > 100', text: 'Find the first week A\'s jump beats B\'s. That happens in week 5, when A gains 160 and B only gains 100.' }, { tex: '510 - 320 = 190 \\to 640 - 610 = -30', text: 'Follow the gap. B leads by 190 after week 5, and A gains 220 more than B in week 6, so A finishes 30 ahead, and its jumps only grow.' }], answer: '\\text{A takes the lead in week 6}' },
    },
    {
      kind: 'example',
      head: 'Another way: test $100',
      body: 'How can you find the factor for a percent change without a formula? Send $100 through the change and see what comes out.',
      art: flow([{ label: 'Try the rule on $100' }, { label: 'Up 8% → ×1.08 → $108' }, { label: 'The number checks the factor' }], { title: 'A friendly number tests a factor' }),
      steps: { steps: [{ tex: '100 \\to 110', text: 'For up 10%, take 10% of 100, which is 10, and add it. The $100 becomes $110.' }, { tex: '110 \\div 100 = 1.10', text: 'Divide the new amount by the old amount. Since the old amount was 100, the ratio is the factor, 1.10.' }, { tex: '100 - 20 = 80 \\implies 80 \\div 100 = 0.80', text: 'For down 20%, take 20 off the 100 to get 80. The new amount divided by the old amount gives the factor 0.80.' }, { tex: '100 \\times 1.08 = 108', text: 'Check the idea on another percent. Up 8% would be ×1.08, and $100 becomes $108. The $100 test always shows the factor as a decimal.' }], answer: '\\times 1.10 \\text{ and } \\times 0.80' },
    },
    {
      kind: 'protip',
      head: 'Divide neighbors to unmask growth',
      body: 'Given a table, divide each value by the one before it. If you get the same number every time, that number is the growth factor b — the pattern is exponential. If dividing gives different answers but the differences match, it is linear.',
      art: doubleLine({ label: 'this term', vals: [3, 6, 12] }, { label: 'next term', vals: [6, 12, 24] }, { title: 'Next ÷ this = 2 every time', caption: 'Divide each bottom number by the one above it: 6 ÷ 3, 12 ÷ 6 and 24 ÷ 12 all give 2, the growth factor.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: down 20% is NOT ×0.20',
      body: 'A $500 phone that loses 20% is worth 500 × 0.80 = $400 after one year. Multiplying by 0.20 gives $100, which is the part it LOST. The factor is what you keep.',
      compare: { cols: [{ title: 'Correct', tex: '\\times 0.80', lines: ['Keeps 80%', 'A 20% drop'], tone: 'ok' }, { title: 'Wrong', tex: '\\times 0.20', lines: ['Keeps only 20%', 'An 80% drop'], tone: 'bad' }], note: 'The factor is what survives, not what was taken away.' },
      art: fractionBar(10, 8, { label: 'down 20% keeps 8 of 10', second: { parts: 10, shaded: 2, label: '×0.20 would keep only 2 of 10' }, title: 'Keeping 80% vs. keeping 20%', caption: 'A 20% drop leaves most of it behind. Multiplying by 0.20 throws away four-fifths.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: 3 · 2⁴ is NOT 6⁴',
      body: 'In y = 3 · 2⁴, the exponent belongs to the 2 alone. Compute 2⁴ = 16 first, then 3 × 16 = 48. Merging into 6⁴ = 1296 multiplies the start four times instead of once.',
      art: tape([{ label: '2⁴ = 16', boxes: 4, each: '2', color: SKY }, { label: 'then × 3', boxes: 3, each: '16', color: AMB }], { total: '3 × 16 = 48, not 1296', title: 'The 3 is not part of the base', caption: 'Only the 2 is raised to the fourth. The 3 multiplies afterwards.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two years of growth',
      body: 'A town of 2000 people grows 10% per year. How many people live there after 2 years, and why is that more than adding 200 twice?',
      art: bars([{ name: 'people', vals: [2000, 2200, 2420], color: EMR }], { labels: ['start', 'yr 1', 'yr 2'], title: 'Growth on the growth', caption: 'Year 2 adds 220, more than the 200 added in year 1, because it grows a bigger total.' }),
      steps: { steps: [{ tex: '1 + 0.10 = 1.10', text: 'Turn the percent into a factor. Growing 10% means you keep all the people and add 10% more, so multiply by 1.10.' }, { tex: '2000 \\times 1.10 = 2200', text: 'Apply the factor for year 1. Ten percent of 2000 is 200, and 2000 plus 200 is 2200.' }, { tex: '2200 \\times 1.10 = 2420', text: 'Apply the factor again to the new total. Year 2 grows 10% of 2200, which is 220, so it adds more than year 1.' }, { tex: '2000 \\times 1.10^2 = 2000 \\times 1.21 = 2420', text: 'Check with the formula y = a · bˣ. 1.10² is 1.21, and 2000 times 1.21 is 2420, the same answer.' }, { tex: '2000 + 200 + 200 = 2400', text: 'Compare with a linear guess. Adding 200 twice gives 2400, which is 20 short, because year 2 also grows the 200 new people.' }], answer: '2420 \\text{ people}' },
    },
    {
      kind: 'summary',
      head: 'You see growth in two speeds',
      body: 'Linear adds the same amount. Exponential multiplies by the same factor: y = a · bˣ, start times factor. A percent change hides the factor: up 10% is ×1.10, down 20% is ×0.80.',
      art: bars([{ name: 'adds', vals: [10, 20, 30, 40], color: SKY }, { name: 'doubles', vals: [10, 20, 40, 80], color: AMB }], { labels: ['0', '1', '2', '3'], title: 'Straight line vs runaway curve' }),
    },
  ],
};
