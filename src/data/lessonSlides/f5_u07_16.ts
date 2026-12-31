import type { SlideArt, SlideBank } from './types';
import {
  AMB, EMR, INK, ROSE, SKY, VIO, W,
  areaModel, art, bars, doubleLine, fades, flow, line, numberLine, plotGrid,
  polygon, rect, rightMark, tape, text,
} from '../slideArt';
import { cubeBox, jumps, placeChart, shareOut, takeParts, walkTo, wholesCut, xPlot } from './f5';

// 5.F — Grade-5 Foundations decks, units 7-16. Same shape as units 1-6: a big
// idea, three key ideas, a ladder of worked examples with an "Another way",
// then a pro tip, a trap, a challenge, and a wrap-up.

/** A 10 × 10 hundredths grid with a cols × rows block shaded: tenths × tenths. */
function hundredthsGrid(cols: number, rows: number, label: string): SlideArt {
  const s = 17, x0 = (W - 10 * s) / 2, y0 = 40;
  let b = text(W / 2, 15, `${cols} tenths × ${rows} tenths`, { size: 12, fill: VIO });
  b += fades(rect(x0, y0, cols * s, rows * s, AMB, `${AMB}55`, 0, 0), 0.2);
  for (let i = 0; i <= 10; i++) {
    b += line(x0 + i * s, y0, x0 + i * s, y0 + 10 * s, INK, i % 10 === 0 ? 2 : 1, undefined, i % 10 === 0 ? 0.9 : 0.35);
    b += line(x0, y0 + i * s, x0 + 10 * s, y0 + i * s, INK, i % 10 === 0 ? 2 : 1, undefined, i % 10 === 0 ? 0.9 : 0.35);
  }
  b += text(x0 + (cols * s) / 2, y0 - 6, `0.${cols}`, { size: 12, fill: SKY });
  b += text(x0 - 8, y0 + (rows * s) / 2 + 4, `0.${rows}`, { size: 12, fill: EMR, anchor: 'end' });
  b += fades(text(W / 2, y0 + 10 * s + 22, label, { size: 14, fill: ROSE }), 0.5);
  return art(`A 10 by 10 grid of hundredths with a ${cols} by ${rows} block shaded`, b, 'Each small square is one hundredth of the whole grid.');
}

/** 7 − 0.4: six wholes stay whole, the seventh is cut into tenths and loses four. */
function sevenMinusFourTenths(): SlideArt {
  let b = text(W / 2, 26, '7 − 0.4: cut one whole into tenths', { size: 13, fill: VIO });
  for (let i = 0; i < 7; i++) {
    const last = i === 6, x = 22 + i * 51;
    b += fades(rect(x, 44, 46, 46, last ? AMB : SKY, last ? 'none' : `${SKY}55`, 2.4, 4), 0.06 * i) + text(x + 23, 73, '1', { size: 18 });
  }
  b += text(22, 110, '6 wholes stay', { size: 14, fill: SKY, anchor: 'start' });
  b += line(330, 92, 22, 136, AMB, 1.6, '4 4', 0.8) + line(374, 92, 378, 136, AMB, 1.6, '4 4', 0.8);
  for (let k = 0; k < 10; k++) {
    const x = 22 + k * 35.6, gone = k >= 6;
    b += fades(rect(x, 138, 35.6, 40, gone ? ROSE : AMB, gone ? 'none' : `${AMB}66`, 2, 0), 0.3 + 0.04 * k);
    if (gone) b += line(x + 8, 148, x + 27.6, 168, ROSE, 2.6) + line(x + 27.6, 148, x + 8, 168, ROSE, 2.6);
  }
  b += text(129, 198, '6 tenths stay', { size: 14, fill: AMB }) + text(307, 198, 'take away 4 tenths', { size: 14, fill: ROSE });
  b += text(W / 2, 234, '6 + 0.6 = 6.6', { size: 18 });
  return art('Seven wholes, with the last one cut into 10 tenths. Four of the tenths are crossed out, leaving 6 wholes and 6 tenths', b, 'So 7.0 − 0.4 = 6.6.');
}

/** One copy of 245 + 17 above three copies of it. */
function threeCopies(): SlideArt {
  const bw = 112, x0 = 32;
  let b = text(W / 2, 26, 'three copies of the same sum', { size: 13, fill: VIO });
  const row = (y: number, n: number, col: string, name: string) => {
    let o = text(x0, y - 10, name, { size: 15, fill: col, anchor: 'start' });
    for (let i = 0; i < n; i++) o += fades(rect(x0 + i * bw, y, bw - 4, 46, col, `${col}44`, 2.4, 5), 0.1 * i) + text(x0 + (i + 0.5) * bw - 2, y + 29, '245 + 17', { size: 16 });
    return o;
  };
  b += row(68, 1, SKY, '245 + 17') + row(158, 3, AMB, '3 × (245 + 17)');
  b += text(W / 2, 232, '3 times as long', { size: 15, fill: AMB });
  return art('One bar labeled 245 + 17 above a bar made of three of the same piece', b, 'The bottom bar is three of the top bar. No adding needed.');
}

/** Savings week by week, with the amount written on every bar. */
function savingsBars(): SlideArt {
  const base = 206, k = 5.6;
  let b = text(W / 2, 24, 'Leo always has double', { size: 13, fill: VIO }) + line(26, base, W - 26, base, INK, 1.8);
  b += rect(34, 42, 13, 13, SKY, `${SKY}66`, 2, 2) + text(54, 54, 'Maya: +$3 a week', { size: 13, fill: SKY, anchor: 'start' });
  b += rect(34, 64, 13, 13, AMB, `${AMB}66`, 2, 2) + text(54, 76, 'Leo: +$6 a week', { size: 13, fill: AMB, anchor: 'start' });
  for (let w = 1; w <= 4; w++) {
    const x = 40 + (w - 1) * 86;
    b += fades(rect(x, base - 3 * w * k, 32, 3 * w * k, SKY, `${SKY}55`, 2, 2) + rect(x + 36, base - 6 * w * k, 32, 6 * w * k, AMB, `${AMB}55`, 2, 2), 0.1 * w);
    b += text(x + 16, base - 3 * w * k - 6, `$${3 * w}`, { size: 13, fill: SKY }) + text(x + 52, base - 6 * w * k - 6, `$${6 * w}`, { size: 13, fill: AMB });
    b += text(x + 34, base + 20, `week ${w}`, { size: 13 });
  }
  return art('Bars for four weeks: Maya has $3, $6, $9 and $12 while Leo has $6, $12, $18 and $24', b, 'Every week, Leo\'s bar is twice as tall as Maya\'s.');
}

/** Six triangles: three sorted by angle, three sorted by side. */
function triangleKinds(): SlideArt {
  const tick = (a: [number, number], c: [number, number]) => {
    const mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2, L = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const nx = (-(c[1] - a[1]) / L) * 6, ny = ((c[0] - a[0]) / L) * 6;
    return line(mx - nx, my - ny, mx + nx, my + ny, ROSE, 2.6);
  };
  const cell = (cx: number, y: number, pts: [number, number][], col: string, name: string, sub: string, eq: [number, number][] = []) => {
    const wide = Math.max(...pts.map((p) => p[0]));
    const P = pts.map(([px, py]) => [cx - wide / 2 + px, y + py] as [number, number]);
    let o = polygon(P, col, `${col}33`, 2.6);
    for (const [i, j] of eq) o += tick(P[i], P[j]);
    if (name === 'right') o += rightMark(P[0][0], P[0][1], 0, 90, 11);
    return o + text(cx, y + 76, name, { size: 14, fill: col }) + text(cx, y + 92, sub, { size: 12 });
  };
  let b = text(W / 2, 18, 'by angles', { size: 14, fill: SKY }) + text(W / 2, 140, 'by sides (red marks show equal sides)', { size: 14, fill: EMR });
  b += cell(70, 26, [[0, 60], [72, 60], [0, 4]], SKY, 'right', 'one 90° angle');
  b += cell(200, 26, [[0, 60], [80, 60], [36, 0]], SKY, 'acute', 'all under 90°');
  b += cell(330, 26, [[0, 60], [54, 60], [96, 8]], SKY, 'obtuse', 'one over 90°');
  b += cell(70, 150, [[0, 60], [70, 60], [35, 0]], EMR, 'equilateral', '3 equal sides', [[0, 1], [1, 2], [2, 0]]);
  b += cell(200, 150, [[0, 60], [50, 60], [25, 0]], EMR, 'isosceles', '2 equal sides', [[1, 2], [2, 0]]);
  b += cell(330, 150, [[0, 60], [90, 60], [30, 15]], EMR, 'scalene', 'none equal');
  return art('Six triangles: right, acute and obtuse, sorted by angle, then equilateral, isosceles and scalene, sorted by side', b);
}

/** The family tree of four-sided shapes, each beside a small picture. */
function shapeTree(): SlideArt {
  const node = (cx: number, cy: number, name: string, col: string, pts: [number, number][]) =>
    rect(cx - 66, cy - 17, 132, 34, col, `${col}22`, 2.2, 8) +
    polygon(pts.map(([px, py]) => [cx - 60 + px, cy - 9 + py] as [number, number]), INK, `${col}66`, 1.8) +
    text(cx + 14, cy + 5, name, { size: 12.5 });
  let b = text(W / 2, 20, 'follow the lines up: each shape is one of those too', { size: 13, fill: VIO });
  b += line(200, 65, 78, 91, INK, 2) + line(200, 65, 262, 91, INK, 2) + line(262, 125, 186, 151, INK, 2) + line(262, 125, 330, 151, INK, 2);
  b += line(186, 185, 258, 211, INK, 2) + line(330, 185, 258, 211, INK, 2);
  b += node(200, 48, 'quadrilateral', SKY, [[0, 18], [22, 16], [18, 2], [5, 0]]);
  b += node(78, 108, 'trapezoid', VIO, [[0, 18], [24, 18], [18, 2], [6, 2]]);
  b += node(262, 108, 'parallelogram', AMB, [[0, 18], [17, 18], [24, 2], [7, 2]]);
  b += node(186, 168, 'rectangle', EMR, [[0, 17], [24, 17], [24, 3], [0, 3]]);
  b += node(330, 168, 'rhombus', EMR, [[12, 0], [22, 9], [12, 18], [2, 9]]);
  b += node(258, 228, 'square', ROSE, [[3, 18], [21, 18], [21, 0], [3, 0]]);
  return art('A family tree: quadrilateral splits into trapezoid and parallelogram, parallelogram splits into rectangle and rhombus, and square belongs to both of those', b,
    'A square is a rectangle and a rhombus at the same time.');
}

export const F5_SLIDES_U07_16: SlideBank = {
  // ---------------- 5.F-7 — Multiplying & dividing big numbers ----------------
  '5.F-7': [
    {
      kind: 'objective',
      head: 'Big numbers, small pieces',
      body: 'Multiplying 203 × 12 looks scary. But split 203 into 200 and 3, and 12 into 10 and 2. Now it is four easy problems. Today you will multiply and divide big numbers by breaking them up.',
      art: areaModel([{ label: '200', w: 4 }, { label: '3', w: 0.8 }], [{ label: '10', h: 1.7 }, { label: '2', h: 0.7 }], [['2,000', '30'], ['400', '6']], { title: '203 × 12 in four boxes', total: '2,000 + 30 + 400 + 6 = 2,436', caption: 'Each box is an easy multiplication. Add them up at the end.' }),
    },
    {
      kind: 'concept',
      head: 'Break it up',
      body: 'To multiply by 20, multiply by 2 and then by 10. The answer is the same, but each step is easy. Splitting a number by its places is the trick behind all big multiplication.',
      why: 'Twenty copies of 142 is the same as two copies, done ten times over. Think of 20 bags with 5 coins each. Two bags hold 10 coins, and ten times that many bags hold 100 coins. That is 2 × 5 = 10, then 10 × 10 = 100.',
      formula: { tex: '142 \\times 20 = (142 \\times 2) \\times 10', note: 'Multiply by 2, then by 10: 284 becomes 2,840.', parts: [{ sym: '142 \\times 2', means: 'an easy doubling: 284', tone: 'accent' }, { sym: '\\times 10', means: 'shifts every digit one place left', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Dividing means "how many groups?"',
      body: '960 ÷ 40 asks how many 40s fit inside 960. Dividing both numbers by 10 does not change the answer. So it becomes 96 ÷ 4, which is 24. If some are left over, that is the remainder: 50 ÷ 12 is 4 with 2 left over.',
      why: 'Picture 960 pennies in piles of 40 pennies. Trade every 10 pennies for 1 dime. Now you have 96 dimes in piles of 4 dimes. The piles did not change, so the number of piles stays the same: 24.',
      formula: { tex: '960 \\div 40 = 96 \\div 4 = 24', note: 'Divide both numbers by 10 first: take one zero off each.', parts: [{ sym: '960 \\div 40', means: 'how many 40s fit in 960', tone: 'accent' }, { sym: '96 \\div 4', means: 'the same question, smaller numbers', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Estimate before you calculate',
      body: 'Round to friendly numbers to see about how big the answer should be. 5,812 ÷ 29 is close to 6,000 ÷ 30, which is 200. Now you know roughly where the answer lives.',
      why: 'Rounding swaps messy numbers for friendly ones that sit close by. Since 5,812 is near 6,000 and 29 is near 30, the answer must be near 6,000 ÷ 30. A quick guess gives you a target, so if your careful answer lands far away, you know you slipped.',
      art: numberLine(5500, 6500, [{ at: 5812, label: '5,812', color: SKY }, { at: 6000, label: '6,000', color: ROSE }], { step: 250, title: '5,812 rounds to 6,000', caption: 'A friendly number nearby makes the division easy to do in your head.' }),
    },
    {
      kind: 'example',
      head: 'Times 20: 142 × 20',
      body: 'How can you multiply 142 by 20 without a hard long multiplication? Split the 20 into two easy parts.',
      steps: { steps: [
        { tex: '20 = 2 \\times 10', text: 'Split 20 into 2 times 10. Twenty copies of a number is the same as two copies, made ten times bigger, and both of those are easy.' },
        { tex: '142 \\times 2 = 284', text: 'Double 142 first. Double 100 is 200, double 40 is 80, and double 2 is 4, and 200 + 80 + 4 makes 284.' },
        { tex: '284 \\times 10 = 2{,}840', text: 'Now times 10. Each digit is worth ten times more, so every digit slides one place left and a zero fills the empty ones place.' },
        { tex: '140 \\times 20 = 2{,}800', text: 'Check the size. 142 is just a little more than 140, and 140 times 20 is 2,800, so 2,840 is a sensible answer.' },
      ], answer: '2{,}840' },
    },
    {
      kind: 'example',
      head: 'The area model: 203 × 12',
      body: 'Split 12 into 10 and 2, multiply 203 by each part, and add the two answers. Why does adding them work?',
      steps: { steps: [
        { tex: '12 = 10 + 2', text: 'Break 12 into 10 and 2. Multiplying by 10 and by 2 are both easy, and 10 copies plus 2 copies is exactly 12 copies.' },
        { tex: '203 \\times 10 = 2{,}030', text: 'Ten copies of 203. Each digit is worth ten times more, so every digit slides one place left and 203 becomes 2,030.' },
        { tex: '203 \\times 2 = 406', text: 'Two copies of 203. Double 200 to get 400 and double 3 to get 6, then put them together to make 406.' },
        { tex: '2{,}030 + 406 = 2{,}436', text: 'Add the two parts, because 10 copies and 2 copies together are all 12 copies. Line up the places to add and you get 2,436.' },
      ], answer: '2{,}436' },
    },
    {
      kind: 'example',
      head: 'Another way: 203 × 12 with friendly numbers',
      body: 'This time split 203 into 200 and 3 instead of splitting 12. Do you get the same answer?',
      steps: { steps: [
        { tex: '203 = 200 + 3', text: 'Split 203 into 200 and 3. The 200 is a friendly round number, and the 3 is tiny, so both pieces are easy to multiply by 12.' },
        { tex: '200 \\times 12 = 2{,}400', text: 'Do 2 × 12 = 24 first. Since 200 is 2 hundreds, the answer is 24 hundreds, which is 2,400.' },
        { tex: '3 \\times 12 = 36', text: 'Three copies of 12 is 12 + 12 + 12, which makes 36. This is the small leftover piece of 203.' },
        { tex: '2{,}400 + 36 = 2{,}436', text: 'Add the two pieces. We get 2,436, the same as the first way, so splitting either number works and we can trust the answer.' },
      ], answer: '2{,}436' },
      art: flow([{ label: '200 × 12 = 2,400', color: SKY }, { label: '3 × 12 = 36', color: AMB }, { label: '2,400 + 36 = 2,436', color: EMR }], { title: 'Split the other number', horizontal: false, caption: 'You can split whichever number is easier.' }),
    },
    {
      kind: 'example',
      head: 'Divide: 960 ÷ 40',
      body: 'How many 40s fit inside 960? Try making the numbers smaller first.',
      steps: { steps: [
        { tex: '960 \\div 40', text: 'Dividing asks how many groups of 40 fit inside 960. We are looking for the number of groups.' },
        { tex: '96 \\div 4', text: 'Cross one zero off each number. It is like trading 10 pennies for a dime: 960 pennies are 96 dimes, and 40 pennies are 4 dimes, so the groups stay the same.' },
        { tex: '96 \\div 4 = 24', text: 'Four times 20 is 80, and 96 − 80 leaves 16. Four more fours make 16, so 20 + 4 = 24 groups fit in 96.' },
        { tex: '24 \\times 40 = 960', text: 'Check by multiplying back. 24 × 4 is 96, and putting the zero back makes 960, which matches what we started with.' },
      ], answer: '24' },
      table: { head: ['Groups of 40', 'Total'], rows: [['10', '400'], ['20', '800'], ['24', '960']], mark: 2, note: '24 groups of 40 make exactly 960.' },
    },
    {
      kind: 'example',
      head: 'Estimate: 5,812 ÷ 29',
      body: 'You only need a close answer. Which friendly numbers can you use instead?',
      steps: { steps: [
        { tex: '5{,}812 \\approx 6{,}000', text: 'Round 5,812 up to 6,000. It is close, and 6,000 is a friendly number that is easy to divide.' },
        { tex: '29 \\approx 30', text: 'Round 29 up to 30. It is only one away, and 30 is much easier to divide by than 29.' },
        { tex: '6{,}000 \\div 30 = 600 \\div 3 = 200', text: 'Cross a zero off both numbers, like trading tens, so it becomes 600 ÷ 3. Three times 200 is 600, so the answer is about 200.' },
        { tex: '29 \\times 200 = 5{,}800', text: 'Check it. 29 × 200 is 5,800, which is very close to 5,812, so the real answer is just a little more than 200.' },
      ], answer: '\\approx 200' },
      formula: { tex: '5{,}812 \\div 29 \\approx 6{,}000 \\div 30 = 200', note: 'The wavy equals sign means "about".', parts: [{ sym: '\\approx', means: 'about equal, not exactly equal', tone: 'accent' }, { sym: '6{,}000 \\div 30', means: 'friendly numbers you can divide in your head', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: boxes of crayons',
      body: 'A store has 24 boxes with 36 crayons in each. Draw 24 rows of 36 and split the 24 to make it easy.',
      steps: { steps: [
        { tex: '24 \\times 36', text: 'Picture 24 boxes with 36 crayons in each. Putting equal groups together means we multiply 24 times 36.' },
        { tex: '24 = 20 + 4', text: 'Split 24 into 20 and 4. Twenty boxes and four boxes make all 24 boxes, and each part is easy to multiply.' },
        { tex: '20 \\times 36 = 720', text: 'Do 2 × 36 = 72 first. Twenty is two tens, so the answer is ten times bigger, which is 720.' },
        { tex: '4 \\times 36 = 144', text: 'Do 4 × 30 = 120 and 4 × 6 = 24, then add them. The four extra boxes hold 144 crayons.' },
        { tex: '720 + 144 = 864', text: 'Add the two parts. The 20 boxes and the 4 boxes together are all 24 boxes, so the store has 864 crayons.' },
      ], answer: '864' },
      art: areaModel([{ label: '36', w: 2.6 }], [{ label: '20', h: 1.4 }, { label: '4', h: 0.6 }], [['720'], ['144']], { title: '24 boxes of 36 crayons', total: '720 + 144 = 864', caption: 'Split the 24 into 20 and 4, then add the two parts.' }),
    },
    {
      kind: 'protip',
      head: 'Check with the other operation',
      body: 'Division and multiplication undo each other. If 960 ÷ 40 = 24, then 24 × 40 must be 960. A quick multiply catches mistakes before they cost you points. With a remainder, multiply and then add it: 50 ÷ 12 is 4 remainder 2, because 4 × 12 + 2 = 50. In a story, ask what the leftovers mean. 50 kids in vans of 12 need 5 vans, not 4.',
      formula: { tex: '960 \\div 40 = 24 \\iff 24 \\times 40 = 960', note: 'Multiply back to check a division.', parts: [{ sym: '\\div', means: 'splits a total into equal groups', tone: 'accent' }, { sym: '\\times', means: 'puts the groups back together', tone: 'ok' }] },
    },
    {
      kind: 'trap',
      head: 'Do not lose the zero',
      body: 'When you multiply by 20, the answer needs the extra zero from the 10. 142 × 20 is 2,840 — not 284. Ask yourself if the answer is about the right size.',
      compare: { cols: [{ title: 'Lost the zero', tex: '142 \\times 20 = 284', lines: ['Only multiplied by 2'], tone: 'bad' }, { title: 'Kept the zero', tex: '142 \\times 20 = 2{,}840', lines: ['× 2, then × 10'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: 125 × 32',
      body: 'Here is a trick: 125 × 8 = 1,000. Since 32 = 8 × 4, can you use that?',
      steps: { steps: [
        { tex: '32 = 8 \\times 4', text: 'Break 32 into 8 times 4. We pick 8 because 125 times 8 is a famous friendly fact.' },
        { tex: '125 \\times 8 = 1{,}000', text: 'Eight 125s make exactly 1,000. Think of 125 as one eighth of 1,000, so eight of them fill it up.' },
        { tex: '1{,}000 \\times 4 = 4{,}000', text: 'Now multiply by the other 4. We can multiply in either order, because 125 × (8 × 4) equals (125 × 8) × 4.' },
        { tex: '125 \\times 30 + 125 \\times 2 = 3{,}750 + 250 = 4{,}000', text: 'Check with a different split. 125 × 30 is 3,750 and 125 × 2 is 250, and these add to 4,000 too.' },
      ], answer: '4{,}000' },
    },
    {
      kind: 'summary',
      head: 'Big numbers, wrapped up',
      body: 'Break big multiplications into easy pieces with the area model. Divide by asking how many groups fit, and cross off matching zeros. Estimate first and check by multiplying back.',
      table: { head: ['Problem', 'Trick'], rows: [['× 20', '× 2, then × 10'], ['203 × 12', '203 × 10 + 203 × 2'], ['960 ÷ 40', 'cross off zeros: 96 ÷ 4'], ['5,812 ÷ 29', 'estimate: 6,000 ÷ 30']] },
    },
  ],

  // ---------------- 5.F-8 — Powers of ten ----------------
  '5.F-8': [
    {
      kind: 'objective',
      head: 'The zeros tell the story',
      body: '10³ means 10 × 10 × 10, which is 1,000 — three zeros. Multiplying by 10, 100, or 1,000 just slides digits to new places. Today you will use powers of ten like a shortcut.',
      art: doubleLine({ label: 'power', vals: ['10¹', '10²', '10³', '10⁴'] }, { label: 'number', vals: [10, 100, '1,000', '10,000'] }, { title: 'The little number counts the zeros', mark: 2, caption: '10³ has three zeros: 1,000.' }),
    },
    {
      kind: 'concept',
      head: 'What 10 to a power means',
      body: 'The small raised number is the exponent. It tells you how many 10s to multiply together. It also tells you how many zeros the answer has.',
      why: 'Multiplying by 10 puts one new zero on the end, because every digit moves up a place and a zero fills the empty spot. So 10 × 10 = 100, and 100 × 10 = 1,000. Each extra ten adds exactly one zero, which means counting the tens and counting the zeros is the same count.',
      formula: { tex: '10^3 = 10 \\times 10 \\times 10 = 1{,}000', note: 'Three tens multiplied: three zeros.', parts: [{ sym: '10', means: 'the base: the number being multiplied', tone: 'accent' }, { sym: '3', means: 'the exponent: how many tens to multiply', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Times 10 slides digits left',
      body: 'Every place is worth 10 times the place to its right. So multiplying by 10 moves each digit one place left. Multiplying by 100 moves it two places left. Watch the 3 and the 6 move in the chart.',
      why: 'Each place is worth ten times the place to its right, just like 10 pennies make a dime. If a number gets ten times bigger, every digit must move to the place that is worth ten times more. That is one hop left. In 3.6, the 3 ones turn into 3 tens, and 36 is ten times 3.6.',
      art: placeChart(
        ['hundreds', 'tens', 'ones', 'tenths'],
        [{ left: '3.6', cells: ['', '', '3', '6'], color: SKY }, { left: '× 10', cells: ['', '3', '6'], color: AMB }, { left: '× 10', cells: ['3', '6', '0'], color: EMR }],
        { title: '3.6 × 100: two hops left', pointAfter: 2, foot: '3.6 → 36 → 360', caption: 'Each × 10 slides every digit one place to the left.', alt: 'A place-value chart where the digits 3 and 6 of 3.6 slide left to make 36 and then 360' },
      ),
    },
    {
      kind: 'concept',
      head: 'Divide by 10 slides digits right',
      body: 'Dividing by 10 does the opposite: each digit moves one place right. The number gets 10 times smaller. Dividing by 1,000 moves digits three places.',
      why: 'Dividing undoes multiplying. If times 10 hops a digit one place left, then divide by 10 hops it back one place right, to a place worth ten times less. Dividing by 1,000 is three of those hops: 4,500 to 450 to 45 to 4.5. Check by multiplying 4.5 by 1,000 to get 4,500 again.',
      formula: { tex: '4{,}500 \\div 1{,}000 = 4.5', note: 'Three places to the right.', parts: [{ sym: '\\div 1{,}000', means: 'three zeros, so three places right', tone: 'accent' }, { sym: '4.5', means: 'four and a half: much smaller', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Write 10⁵ as a number',
      body: 'What number is 10⁵? Use the little raised 5 to decide how many tens to multiply.',
      steps: { steps: [
        { tex: '10^5 = 10 \\times 10 \\times 10 \\times 10 \\times 10', text: 'The small 5 is the exponent, and it tells you how many tens to multiply together. So write five tens with times signs between them.' },
        { tex: '10 \\times 10 = 100,\\ 100 \\times 10 = 1{,}000', text: 'Multiply one ten at a time. Times 10 puts one new zero on the end, so 10 × 10 is 100 and then 100 × 10 is 1,000.' },
        { tex: '1{,}000 \\times 10 = 10{,}000,\\ 10{,}000 \\times 10 = 100{,}000', text: 'Keep going for the last two tens. Each one adds another zero, so we end with a 1 and five zeros.' },
        { tex: '10^5 = 100{,}000', text: 'Count the zeros to check. We multiplied five tens, and the answer has five zeros after the 1, so the exponent matches the zeros.' },
      ], answer: '100{,}000' },
    },
    {
      kind: 'example',
      head: 'Times 100: 3.6 × 100',
      body: 'Slide the digits of 3.6 to the left. How many places should you slide?',
      steps: { steps: [
        { tex: '100 = 10 \\times 10', text: 'Notice that 100 has two zeros, so it is two tens multiplied. That means we slide the digits left two times, one hop for each ten.' },
        { tex: '3.6 \\times 10 = 36', text: 'First hop left. The 3 ones become 3 tens and the 6 tenths become 6 ones, so every digit is worth ten times more.' },
        { tex: '36 \\times 10 = 360', text: 'Second hop left. The digits 3 and 6 each move up one more place, and a zero fills the empty ones place.' },
        { tex: '4 \\times 100 = 400', text: 'Check the size. 3.6 is close to 4, and 4 times 100 is 400, so 360 is a sensible answer.' },
      ], answer: '360' },
    },
    {
      kind: 'example',
      head: 'Divide by 1,000: 4,500 ÷ 1,000',
      body: 'Dividing by 1,000 makes the number 1,000 times smaller. Which way and how far do the digits slide?',
      steps: { steps: [
        { tex: '1{,}000 = 10 \\times 10 \\times 10', text: 'The number 1,000 has three zeros, so it is three tens. Dividing by it means sliding the digits right three times, one hop for each ten.' },
        { tex: '4{,}500 \\div 10 = 450', text: 'First hop right. Each digit moves to a place worth ten times less, so the number becomes ten times smaller.' },
        { tex: '450 \\div 10 = 45', text: 'Second hop right. Now the 4 sits in the tens place and the 5 sits in the ones place.' },
        { tex: '45 \\div 10 = 4.5', text: 'Third hop right. The 5 ones turn into 5 tenths, so a decimal point appears and we get 4.5.' },
        { tex: '4.5 \\times 1{,}000 = 4{,}500', text: 'Check by multiplying back. Times 1,000 undoes divide by 1,000, and we land on 4,500 again.' },
      ], answer: '4.5' },
      art: placeChart(
        ['thousands', 'hundreds', 'tens', 'ones', 'tenths'],
        [{ left: '4,500', cells: ['4', '5', '0', '0'], color: SKY }, { left: '÷ 10', cells: ['', '4', '5', '0'], color: AMB }, { left: '÷ 10', cells: ['', '', '4', '5'], color: AMB }, { left: '÷ 10', cells: ['', '', '', '4', '5'], color: EMR }],
        { title: 'three hops to the right', pointAfter: 3, foot: '4,500 → 450 → 45 → 4.5', caption: 'The red dot is the decimal point. The 4 lands in the ones place.', alt: 'A place-value chart where the digits of 4,500 slide right three times to make 450, 45 and then 4.5' },
      ),
    },
    {
      kind: 'example',
      head: 'Another way: count the zeros',
      body: 'For 62 × 10⁴, you do not have to slide one hop at a time. What is the shortcut?',
      steps: { steps: [
        { tex: '10^4 = 10{,}000', text: 'The exponent 4 means four tens multiplied, which makes 10,000. That is a 1 with four zeros.' },
        { tex: '62 \\times 10^4 = 62\\,0000', text: 'Write 62 and then put four zeros after it. This is the same as four hops left, but done all at once, with a zero filling each empty place.' },
        { tex: '62 \\times 10{,}000 = 620{,}000', text: 'Read the number as 620,000. Each extra power of ten just adds one more zero, as the table shows.' },
        { tex: '60 \\times 10{,}000 = 600{,}000', text: 'Check the size. 62 is close to 60, and 60 times 10,000 is 600,000, so 620,000 is sensible.' },
      ], answer: '620{,}000' },
      table: { head: ['Problem', 'Zeros to add', 'Answer'], rows: [['62 × 10²', '2', '6,200'], ['62 × 10³', '3', '62,000'], ['62 × 10⁴', '4', '620,000']], mark: 2, note: 'Each extra power adds one more zero.' },
    },
    {
      kind: 'example',
      head: 'Decimals: 0.7 × 100',
      body: 'Is the answer bigger or smaller than 0.7? Slide the digits to find out.',
      steps: { steps: [
        { tex: '100 = 10 \\times 10', text: 'Times 100 is two tens, so the digits slide left two places. Multiplying by a number bigger than 1 makes 0.7 bigger.' },
        { tex: '0.7 \\times 10 = 7', text: 'First hop left. Seven tenths becomes 7 ones, because each digit moves to a place worth ten times more.' },
        { tex: '7 \\times 10 = 70', text: 'Second hop left. The 7 moves from the ones place to the tens place, and a zero fills the ones place.' },
        { tex: '1 \\times 100 = 100', text: 'Check the size. 0.7 is a little less than 1, and 1 times 100 is 100, so an answer a little less than 100, like 70, makes sense.' },
      ], answer: '70' },
      formula: { tex: '0.7 \\times 100 = 70', note: 'Two places left.', parts: [{ sym: '0.7', means: 'seven tenths', tone: 'accent' }, { sym: '70', means: 'seven tens: 100 times bigger', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: pennies to dollars',
      body: 'You have 2,500 pennies and 100 pennies make a dollar. How many dollars is that?',
      steps: { steps: [
        { tex: '2{,}500 \\div 100', text: 'Every 100 pennies make one dollar. Asking how many groups of 100 fit in 2,500 means we divide by 100.' },
        { tex: '2{,}500 \\div 10 = 250', text: 'First hop right. Dividing by 100 is two hops, because 100 is two tens. One hop gives 250.' },
        { tex: '250 \\div 10 = 25', text: 'Second hop right. That is 25, and the number got 100 times smaller, which makes sense as dollars are bigger than pennies.' },
        { tex: '25 \\times 100 = 2{,}500', text: 'Check by multiplying back. 25 dollars is 25 stacks of 100 pennies, and that is 2,500 pennies.' },
      ], answer: '25 \\text{ dollars}' },
      art: bars([{ name: 'value', vals: [2500, 25], color: AMB }], { labels: ['pennies', 'dollars'], title: '2,500 pennies = $25', caption: 'Dividing by 100 turns pennies into dollars.' }),
    },
    {
      kind: 'protip',
      head: 'Bigger or smaller? Ask first',
      body: 'Multiplying by 10, 100, or 1,000 always makes a number bigger. Dividing by 10, 100, or 1,000 always makes it smaller. Decide which way first, then slide.',
      art: flow([{ label: 'Times? It gets bigger', color: EMR }, { label: 'Divide? It gets smaller', color: ROSE }, { label: 'Count the zeros to slide', color: SKY }], { title: 'Before you slide', horizontal: false, caption: 'Knowing the direction stops most mistakes.' }),
    },
    {
      kind: 'trap',
      head: 'Dividing by 10 makes it smaller',
      body: '250 ÷ 10 is 25, not 2,500. If your answer got bigger when you divided by 10, you slid the wrong way.',
      compare: { cols: [{ title: 'Wrong way', tex: '250 \\div 10 = 2{,}500', lines: ['Slid left instead of right'], tone: 'bad' }, { title: 'Right way', tex: '250 \\div 10 = 25', lines: ['Divide: digits slide right'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: 0.045 × 10³',
      body: '10³ is 1,000, so slide three places left. Go one hop at a time so you do not lose track.',
      steps: { steps: [
        { tex: '10^3 = 10 \\times 10 \\times 10 = 1{,}000', text: 'The exponent 3 means three tens, so we slide the digits left three times. Multiplying by 1,000 makes the number bigger.' },
        { tex: '0.045 \\times 10 = 0.45', text: 'First hop left. The 4 hundredths becomes 4 tenths and the 5 thousandths becomes 5 hundredths, so every digit moves up a place.' },
        { tex: '0.45 \\times 10 = 4.5', text: 'Second hop left. The 4 tenths become 4 ones and the 5 hundredths become 5 tenths.' },
        { tex: '4.5 \\times 10 = 45', text: 'Third hop left. The 4 ones become 4 tens and the 5 tenths become 5 ones, so we have 45.' },
        { tex: '0.05 \\times 1{,}000 = 50', text: 'Check the size. 0.045 is close to 0.05, and 0.05 times 1,000 is 50, so 45 is close and sensible.' },
      ], answer: '45' },
    },
    {
      kind: 'summary',
      head: 'Powers of ten, wrapped up',
      body: 'The exponent counts the tens, and the zeros. Times 10 slides digits left and makes a number bigger. Divide by 10 slides digits right and makes it smaller.',
      table: { head: ['Power', 'Number', 'Slide'], rows: [['10¹', '10', '1 place'], ['10²', '100', '2 places'], ['10³', '1,000', '3 places']] },
    },
  ],

  // ---------------- 5.F-9 — Adding & subtracting decimals ----------------
  '5.F-9': [
    {
      kind: 'objective',
      head: 'Line up the points',
      body: 'Adding decimals is just like adding whole numbers — if you line up the decimal points first. 3.4 + 2.7 lands at 6.1. Today you will add and subtract decimals, including money.',
      art: numberLine(0, 8, [{ at: 3.4, label: '3.4', color: SKY }, { at: 6.1, label: '6.1', color: ROSE }], { span: { from: 3.4, to: 6.1, label: '+ 2.7' }, title: 'Start at 3.4, jump 2.7', caption: 'The jump of 2.7 lands at 6.1.' }),
    },
    {
      kind: 'concept',
      head: 'Same places, same column',
      body: 'Tenths must sit over tenths, and hundredths over hundredths. Lining up the decimal points does that for you. Then add each column, right to left.',
      why: 'Tenths and hundredths are different sizes, like dimes and pennies. You can only add things that are the same size: 3 dimes and 2 dimes make 5 dimes, but 3 dimes and 2 pennies do not make 5 of anything. Lining up the decimal points puts same-sized places in the same column.',
      formula: { tex: '\\begin{array}{r} 3.4 \\\\ +\\,2.7 \\\\ \\hline 6.1 \\end{array}', note: 'Decimal points in one straight line.', parts: [{ sym: '4 + 7 = 11', means: '11 tenths: write 1 tenth, carry 1 whole', tone: 'accent' }, { sym: '6.1', means: 'wholes: 3 + 2 + the carried 1 = 6', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Fill empty places with zeros',
      body: 'A whole number has an invisible decimal point at its end. So 7 is the same as 7.0. Writing the zero shows there are no spare tenths yet. For 7 − 0.4, trade one whole for 10 tenths, then take 4 tenths away.',
      why: 'A zero at the end of a decimal only says there is nothing in that place, so it never changes the value. Five dimes and 50 cents are the same money, so 0.5 is the same as 0.50. In the same way, 7 whole dollars is 7.00 dollars. Extra zeros just help the columns line up.',
      art: sevenMinusFourTenths(),
    },
    {
      kind: 'concept',
      head: '10 tenths make 1 whole',
      body: 'When tenths add up to 10 or more, trade 10 tenths for 1 whole and carry it. It is the same carrying you already know, just one place to the right of the point.',
      why: 'Ten dimes are worth exactly one dollar, so when you have 10 or more dimes you trade 10 of them for a dollar bill. In 0.4 + 0.7 you have 11 dimes. Trade 10 dimes for 1 dollar and 1 dime is left, which is 1.1.',
      formula: { tex: '0.4 + 0.7 = 1.1', note: '11 tenths is 1 whole and 1 tenth.', parts: [{ sym: '0.4 + 0.7', means: '4 tenths plus 7 tenths is 11 tenths', tone: 'accent' }, { sym: '1.1', means: 'trade 10 tenths for one whole', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Add: 3.4 + 2.7',
      body: 'Add 3.4 and 2.7. Line up the points, then add the columns from right to left.',
      steps: { steps: [
        { tex: '3.4 + 2.7', text: 'Stack the numbers so the decimal points are in one straight line. Then tenths sit over tenths and wholes sit over wholes.' },
        { tex: '0.4 + 0.7 = 1.1', text: 'Add the tenths first. 4 tenths plus 7 tenths is 11 tenths, and 10 tenths trade for 1 whole, so write 1 tenth and carry 1 whole.' },
        { tex: '3 + 2 + 1 = 6', text: 'Add the wholes and the carried 1. The carried whole came from the 10 tenths we traded, so it belongs in this column.' },
        { tex: '6.1', text: 'Put the point between the wholes and the tenths. Check with an estimate: 3 + 3 is 6, so 6.1 is sensible.' },
      ], answer: '6.1' },
    },
    {
      kind: 'example',
      head: 'Subtract: 8.6 − 3.2',
      body: 'Subtract 8.6 − 3.2. Line up the points and subtract each column.',
      steps: { steps: [
        { tex: '8.6 - 3.2', text: 'Stack the numbers with the decimal points lined up, so we only take tenths from tenths and wholes from wholes.' },
        { tex: '0.6 - 0.2 = 0.4', text: 'Subtract the tenths. 6 tenths take away 2 tenths leaves 4 tenths, and we do not need to trade because 6 is bigger than 2.' },
        { tex: '8 - 3 = 5', text: 'Subtract the wholes. 8 wholes take away 3 wholes leaves 5 wholes.' },
        { tex: '5 + 0.4 = 5.4', text: 'Put the parts together with the point between them. Check by adding back: 5.4 + 3.2 = 8.6, which is where we started.' },
      ], answer: '5.4' },
    },
    {
      kind: 'example',
      head: 'Money: $2.75 + $1.40',
      body: 'Add the pretzel and the juice. Money has dollars, dimes and pennies, so line them up like columns.',
      steps: { steps: [
        { tex: '2.75 + 1.40', text: 'Stack the prices with the decimal points in a line. Pennies sit over pennies, dimes over dimes, and dollars over dollars.' },
        { tex: '5 + 0 = 5', text: 'Add the pennies first. 5 pennies plus 0 pennies is 5 pennies, so nothing needs to be traded.' },
        { tex: '7 + 4 = 11 \\text{ dimes}', text: 'Add the dimes. 11 dimes is too many for one column, so trade 10 dimes for 1 dollar, write 1 dime, and carry the dollar.' },
        { tex: '2 + 1 + 1 = 4', text: 'Add the dollars and the carried dollar. That gives 4 dollars.' },
        { tex: '\\$4.15', text: 'Put the dollar sign and the point in. As a check, $2.75 is about $3 and $1.40 is about $1, and 3 + 1 is close to 4.15.' },
      ], answer: '\\$4.15' },
      table: { head: ['', 'Dollars', 'Dimes', 'Pennies'], rows: [['pretzel', '2', '7', '5'], ['juice', '1', '4', '0'], ['total', '4', '1', '5']], mark: 2, note: 'Total: $4.15.' },
    },
    {
      kind: 'example',
      head: 'Another way: count up for 7 − 0.4',
      body: 'You can subtract by counting up, with no trading. How far is it from 0.4 up to 7?',
      steps: { steps: [
        { tex: '7 - 0.4', text: 'Subtracting asks how far it is from 0.4 up to 7. So we can count up from the small number to the big one instead of taking away.' },
        { tex: '1 - 0.4 = 0.6', text: 'Jump to the next whole number first. 4 tenths plus 6 tenths makes 10 tenths, which is 1 whole, so that jump is 0.6.' },
        { tex: '7 - 1 = 6', text: 'Now jump from 1 up to 7. That is an easy jump of 6 wholes.' },
        { tex: '0.6 + 6 = 6.6', text: 'Add the two jumps together to get the whole distance. 0.6 plus 6 is 6.6.' },
        { tex: '6.6 + 0.4 = 7', text: 'Check by adding back. 6.6 plus 0.4 makes 7, so the answer works.' },
      ], answer: '6.6' },
      art: numberLine(0, 7, [{ at: 0.4, label: '0.4', color: SKY }, { at: 1, label: '1', color: AMB }, { at: 7, label: '7', color: ROSE }], { span: { from: 0.4, to: 7, label: '0.6 + 6 = 6.6' }, title: 'Count up from 0.4 to 7', caption: 'Small jump to a whole number, then a big jump.' }),
    },
    {
      kind: 'example',
      head: 'Different lengths: 1.25 + 0.5',
      body: 'One number has two decimal places and the other has one. How do you line them up?',
      steps: { steps: [
        { tex: '0.5 = 0.50', text: 'Write 0.5 as 0.50. Five dimes and 50 cents are the same money, so the zero does not change the value, and now both have two places.' },
        { tex: '5 + 0 = 5', text: 'Add the hundredths first. 5 hundredths plus 0 hundredths is 5 hundredths.' },
        { tex: '2 + 5 = 7', text: 'Add the tenths. 2 tenths plus 5 tenths is 7 tenths, and no trading is needed.' },
        { tex: '1 + 0 = 1', text: 'Add the wholes. 1 whole plus 0 wholes is 1 whole, and we put the point after it to give 1.75.' },
      ], answer: '1.75' },
      formula: { tex: '1.25 + 0.50 = 1.75', note: 'The extra zero keeps the columns straight.', parts: [{ sym: '0.50', means: 'five tenths, written with two places', tone: 'accent' }, { sym: '1.75', means: 'one and seventy-five hundredths', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: change from $5',
      body: 'You pay $5.00 for a $3.65 snack. Count up from the price to find your change.',
      steps: { steps: [
        { tex: '5.00 - 3.65', text: 'Change is the difference between what you paid and the price. We can find it by counting up from the price to $5.' },
        { tex: '4.00 - 3.65 = 0.35', text: 'Jump to the next dollar first. 65 cents plus 35 cents makes 100 cents, which is a whole dollar.' },
        { tex: '5.00 - 4.00 = 1.00', text: 'Jump from $4 to $5. That is one whole dollar, an easy jump.' },
        { tex: '0.35 + 1.00 = 1.35', text: 'Add the two jumps to find all of the change. Check: 3.65 + 1.35 is 5.00, so it is right.' },
      ], answer: '\\$1.35' },
      art: numberLine(3, 5, [{ at: 3.65, label: '$3.65', color: SKY }, { at: 4, label: '$4', color: AMB }, { at: 5, label: '$5', color: ROSE }], { span: { from: 3.65, to: 5, label: '0.35 + 1.00 = 1.35' }, title: 'Count up from the price', caption: 'Cashiers count up to make change.' }),
    },
    {
      kind: 'protip',
      head: 'Estimate to check',
      body: 'Round to whole numbers to check your answer. 3.4 + 2.7 is about 3 + 3 = 6, so 6.1 makes sense. An answer like 61 or 0.61 would be way off.',
      art: flow([{ label: 'Round each number', color: SKY }, { label: 'Add the rounded numbers', color: AMB }, { label: 'Is your answer close?', color: EMR }], { title: 'The quick check', caption: 'If the estimate and the answer are far apart, look again.' }),
    },
    {
      kind: 'trap',
      head: 'Line up points, not last digits',
      body: 'If you line up the last digits of 1.25 and 0.5, the 5 tenths lands under the 5 hundredths. That gives 1.30, which is wrong. Line up the decimal points.',
      compare: { cols: [{ title: 'Last digits lined up', tex: '1.25 + 0.5 = 1.30', lines: ['Tenths under hundredths'], tone: 'bad' }, { title: 'Points lined up', tex: '1.25 + 0.50 = 1.75', lines: ['Tenths under tenths'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: three items',
      body: 'You buy a book for $5.49, a pen for $1.25 and a snack for $2.30, and pay with $10. How much change do you get?',
      steps: { steps: [
        { tex: '5.49 + 1.25 + 2.30', text: 'First add the three prices, because the total is what you spend. Stack them with the decimal points in a line.' },
        { tex: '9 + 5 + 0 = 14 \\text{ pennies}', text: 'Add the pennies. 14 pennies is 1 dime and 4 pennies, so write 4 and carry 1 dime to the tenths column.' },
        { tex: '4 + 2 + 3 + 1 = 10 \\text{ dimes}', text: 'Add the dimes and the carried dime. 10 dimes make 1 dollar, so write 0 in the dimes column and carry 1 dollar.' },
        { tex: '5 + 1 + 2 + 1 = 9', text: 'Add the dollars and the carried dollar. The total spent is 9.04, and 5.49 + 1.25 = 6.74, then + 2.30 = 9.04 confirms it.' },
        { tex: '10.00 - 9.04 = 0.96', text: 'Change is what you paid minus what you spent. Count up: 9.04 to 9.10 is 0.06, then 9.10 to 10.00 is 0.90, and 0.06 + 0.90 is 0.96.' },
      ], answer: '\\$0.96' },
    },
    {
      kind: 'summary',
      head: 'Decimal adding and subtracting, wrapped up',
      body: 'Line up the decimal points, fill empty places with zeros, and add or subtract each column. Trade 10 tenths for 1 whole when you carry. Estimate with whole numbers to check.',
      table: { head: ['Problem', 'Answer'], rows: [['3.4 + 2.7', '6.1'], ['8.6 − 3.2', '5.4'], ['7 − 0.4', '6.6'], ['1.25 + 0.5', '1.75']] },
    },
  ],

  // ---------------- 5.F-10 — Multiplying & dividing decimals ----------------
  '5.F-10': [
    {
      kind: 'objective',
      head: 'Tenths times tenths',
      body: '0.3 × 0.4 is 0.12 — smaller than either number. A grid of hundredths shows why: you are taking part of a part. Today you will multiply and divide decimals using facts you already know.',
      art: hundredthsGrid(3, 4, '12 squares shaded = 0.12'),
    },
    {
      kind: 'concept',
      head: 'Multiply, then place the point',
      body: 'Ignore the decimal points and multiply the digits. Then count how many decimal places the problem had in all. Put that many places in your answer.',
      why: '0.3 is 3 tenths and 0.4 is 4 tenths. Multiplying 3 × 4 gives 12, and a tenth of a tenth is a hundredth, so you have 12 hundredths, which is 0.12. Every tenth you multiply adds one more decimal place, and that is why we add up the places.',
      formula: { tex: '0.3 \\times 0.4 = 0.12', note: '3 × 4 = 12, with two decimal places.', parts: [{ sym: '3 \\times 4 = 12', means: 'the whole-number fact you already know', tone: 'accent' }, { sym: '0.12', means: 'one place + one place = two places', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'A part of a part is smaller',
      body: 'Multiplying by a decimal less than 1 means taking only part of something. Half of 8 is 4 — smaller than 8. So 0.3 × 0.4 being smaller than both makes sense.',
      why: 'Take a grid of 100 squares. 0.3 of the grid is 30 squares. Taking 0.4 of those 30 squares leaves 12 squares, which is 12 out of 100, or 0.12. You took a part of a part, so you end up with less than either number you started with.',
      compare: { cols: [{ title: 'Times a whole number', tex: '0.6 \\times 7 = 4.2', lines: ['Gets bigger than 0.6'], tone: 'ok' }, { title: 'Times a decimal under 1', tex: '0.3 \\times 0.4 = 0.12', lines: ['Smaller than both'], tone: 'accent' }] },
    },
    {
      kind: 'concept',
      head: 'Dividing a decimal: share it out',
      body: 'To share 4.8 among 6, think of 4.8 as 48 tenths. 48 tenths shared by 6 is 8 tenths each, so 4.8 ÷ 6 = 0.8.',
      why: 'Tenths are things you can count, just like apples. 48 apples shared by 6 children is 8 apples each. So 48 tenths shared by 6 is 8 tenths each, which is 0.8. To divide by a decimal, multiply both numbers by 10 first: 1.5 ÷ 0.3 is the same as 15 ÷ 3 = 5, because 15 tenths hold 5 groups of 3 tenths.',
      art: tape([{ label: '4.8 shared by 6', boxes: 6, each: '0.8', color: EMR }], { title: '6 equal shares of 4.8', total: '6 × 0.8 = 4.8', caption: 'Each share gets 8 tenths.' }),
    },
    {
      kind: 'example',
      head: 'Multiply: 0.6 × 7',
      body: 'Multiply 0.6 by 7. Think of 0.6 as a count of tenths.',
      steps: { steps: [
        { tex: '0.6 = \\tfrac{6}{10}', text: '0.6 is 6 tenths, so 0.6 × 7 means 7 groups of 6 tenths. This lets us multiply plain whole numbers.' },
        { tex: '6 \\times 7 = 42', text: 'Multiply the digits as if the point were not there. 6 sevens make 42, so we have 42 tenths.' },
        { tex: '42 \\text{ tenths} = 4.2', text: 'Turn the tenths back into a decimal. 10 tenths make a whole, so 42 tenths is 4 wholes and 2 tenths. That matches one decimal place in the problem.' },
        { tex: '0.5 \\times 7 = 3.5', text: 'Check the size. 0.6 is a little more than a half, and half of 7 is 3.5, so an answer a bit bigger, like 4.2, makes sense.' },
      ], answer: '4.2' },
    },
    {
      kind: 'example',
      head: 'Multiply: 0.3 × 0.4',
      body: 'Multiply 0.3 by 0.4. Which part is the whole-number fact and where does the point go?',
      steps: { steps: [
        { tex: '3 \\times 4 = 12', text: 'Ignore the points and use the fact you know. Three fours make 12.' },
        { tex: '1 + 1 = 2 \\text{ places}', text: 'Count the decimal places in the problem. 0.3 has one and 0.4 has one, so the answer needs two. A tenth of a tenth is a hundredth.' },
        { tex: '12 \\to 0.12', text: 'Put two decimal places in 12. Count two digits from the right to place the point, and write a zero in front: 0.12.' },
        { tex: '0.12 < 0.3', text: 'Check the size. A part of a part is smaller than what you started with, and 0.12 is smaller than both 0.3 and 0.4. On the grid, 12 squares are shaded.' },
      ], answer: '0.12' },
    },
    {
      kind: 'example',
      head: 'Divide: 4.8 ÷ 6',
      body: 'Share 4.8 equally among 6. Think in tenths.',
      steps: { steps: [
        { tex: '4.8 = 48 \\text{ tenths}', text: 'Write 4.8 as 48 tenths. Tenths are things we can count, so this turns the problem into a whole-number sharing problem.' },
        { tex: '48 \\div 6 = 8', text: 'Share the 48 among 6. Six eights make 48, so each share gets 8 of them.' },
        { tex: '8 \\text{ tenths} = 0.8', text: 'Each share is 8 tenths, because the pieces we counted were tenths. 8 tenths is written 0.8.' },
        { tex: '6 \\times 0.8 = 4.8', text: 'Check by multiplying back. Six shares of 0.8 make 6 × 8 = 48 tenths, which is 4.8.' },
      ], answer: '0.8' },
      formula: { tex: '4.8 \\div 6 = 0.8', note: '48 tenths ÷ 6 = 8 tenths.', parts: [{ sym: '4.8', means: '48 tenths', tone: 'accent' }, { sym: '0.8', means: '8 tenths in each share', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Another way: use a fact you know',
      body: 'You know 23 × 15 = 345. How does it help with 2.3 × 1.5?',
      steps: { steps: [
        { tex: '23 \\times 15 = 345', text: 'Start from the whole-number fact. 23 × 10 is 230 and 23 × 5 is 115, and 230 + 115 makes 345.' },
        { tex: '2.3 = \\tfrac{23}{10},\\ 1.5 = \\tfrac{15}{10}', text: '2.3 is 23 tenths and 1.5 is 15 tenths. They have the same digits as 23 and 15, so we can reuse the same fact.' },
        { tex: '1 + 1 = 2 \\text{ places}', text: 'A tenth of a tenth is a hundredth, so the answer is counted in hundredths. That means two decimal places.' },
        { tex: '345 \\to 3.45', text: '345 hundredths is 3.45. Count two digits from the right and put the point there.' },
      ], answer: '3.45' },
      art: flow([{ label: '23 × 15 = 345', color: SKY }, { label: '2.3 × 1.5: 2 decimal places', color: AMB }, { label: '345 → 3.45', color: EMR }], { title: 'Reuse a whole-number fact', caption: 'Same digits, then place the point.' }),
    },
    {
      kind: 'example',
      head: 'Check with an estimate',
      body: 'Is 3.45 a sensible answer for 2.3 × 1.5? Use friendly numbers.',
      steps: { steps: [
        { tex: '2.3 \\approx 2', text: 'Round 2.3 down to 2. It is close and easy to multiply.' },
        { tex: '2 \\times 1.5 = 3', text: 'Two groups of 1.5 make 3. So the real answer should be close to 3, and a bit more since 2.3 is more than 2.' },
        { tex: '3.45 \\text{ is close to } 3', text: 'Compare the choices. 3.45 is near 3, but 0.345 is far too small and 34.5 is far too big. The estimate picks where the point goes.' },
      ], answer: '3.45' },
      table: { head: ['Choice', 'Close to 3?'], rows: [['0.345', 'no — too small'], ['3.45', 'yes'], ['34.5', 'no — too big']], mark: 1, note: 'The estimate picks the right place for the point.' },
    },
    {
      kind: 'example',
      head: 'Picture it first: ribbon pieces',
      body: 'A ribbon is 3 meters long. You cut it into pieces that are each 0.6 meter long. How many pieces do you get?',
      steps: { steps: [
        { tex: '3 \\div 0.6', text: 'We want to know how many 0.6-meter pieces fit in 3 meters. A "how many fit" question is a division.' },
        { tex: '3 \\times 10 = 30,\\ 0.6 \\times 10 = 6', text: 'Multiply both numbers by 10 so the divisor is a whole number. It is like counting both lengths in tenths of a meter: 30 tenths and 6 tenths.' },
        { tex: '30 \\div 6 = 5', text: 'Now divide the whole numbers. Five sixes make 30, so 5 pieces fit.' },
        { tex: '5 \\times 0.6 = 3.0', text: 'Check by multiplying back. Five pieces of 6 tenths make 30 tenths, which is 3 meters, so nothing is left over.' },
      ], answer: '5 \\text{ pieces}' },
      art: tape([{ label: '3 meters', boxes: 5, each: '0.6 m', color: ROSE }], { title: '3 meters cut into 0.6 m pieces', total: '3 ÷ 0.6 = 5 pieces', caption: 'Count how many pieces of 0.6 m fit along the ribbon.' }),
    },
    {
      kind: 'protip',
      head: 'Count places at the end',
      body: 'Do all the multiplying first, with whole numbers. Only at the very end count the decimal places and put in the point. That keeps the work simple.',
      formula: { tex: '\\begin{gathered} \\text{places in answer} = \\\\ \\text{places in first} + \\text{places in second} \\end{gathered}', note: 'Add up the decimal places.', parts: [{ sym: '\\text{places in first}', means: 'digits after the point in the first number', tone: 'accent' }, { sym: '\\text{places in answer}', means: 'how many digits go after the point', tone: 'ok' }] },
    },
    {
      kind: 'trap',
      head: 'Count both decimal places',
      body: '0.3 × 0.4 has two decimal places in all, so the answer is 0.12. Writing 1.2 counts only one place and makes the answer ten times too big.',
      compare: { cols: [{ title: 'One place counted', tex: '0.3 \\times 0.4 = 1.2', lines: ['Bigger than both — impossible'], tone: 'bad' }, { title: 'Both counted', tex: '0.3 \\times 0.4 = 0.12', lines: ['Two places in all'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: 1.2 × 0.05',
      body: 'Multiply 1.2 by 0.05. Count all the decimal places. 0.05 has two.',
      steps: { steps: [
        { tex: '12 \\times 5 = 60', text: 'Ignore the points. 10 × 5 is 50 and 2 × 5 is 10, so 12 × 5 is 60.' },
        { tex: '1 + 2 = 3 \\text{ places}', text: 'Count the decimal places in the problem. 1.2 has one and 0.05 has two, so the answer needs three.' },
        { tex: '60 \\to 0.060', text: 'Put three decimal places in 60. Count three digits from the right, which gives 0.060.' },
        { tex: '0.060 = 0.06', text: 'Drop the zero on the end. It only says there are no thousandths, so the value stays the same.' },
        { tex: '1 \\times 0.05 = 0.05', text: 'Check the size. 1.2 is close to 1 and 1 times 0.05 is 0.05, so 0.06 is close and sensible.' },
      ], answer: '0.06' },
    },
    {
      kind: 'summary',
      head: 'Decimal multiplying and dividing, wrapped up',
      body: 'Multiply the digits, then put in as many decimal places as the problem had in all. Tenths times tenths make hundredths. Divide by thinking in tenths. To divide by a decimal, multiply both numbers by 10 first. Estimate to check the point.',
      table: { head: ['Problem', 'Answer'], rows: [['0.6 × 7', '4.2'], ['0.3 × 0.4', '0.12'], ['4.8 ÷ 6', '0.8'], ['2.3 × 1.5', '3.45']] },
    },
  ],

  // ---------------- 5.F-11 — Fractions are division ----------------
  '5.F-11': [
    {
      kind: 'objective',
      head: 'The fraction bar means share',
      body: 'Share 2 pizzas among 5 kids. Each kid gets one slice from each pizza, which is 2/5 of a pizza. So a fraction is a division: 2 ÷ 5 = 2/5. Today you will switch between fractions, division, and mixed numbers.',
      art: shareOut(2, 5, 'pizza', 'kid'),
    },
    {
      kind: 'concept',
      head: 'Top divided by bottom',
      body: 'Every fraction is a division problem. The top number is what is being shared. The bottom number is how many shares.',
      why: 'Share 3 sandwiches among 4 friends. Cut each sandwich into 4 pieces. Each friend takes one piece from each sandwich, so each gets 3 pieces. Each piece is a quarter, so each friend gets 3/4, and that is exactly 3 ÷ 4.',
      formula: { tex: '\\frac{a}{b} = a \\div b', note: 'The fraction bar is a division sign.', parts: [{ sym: 'a', means: 'the amount being shared', tone: 'accent' }, { sym: 'b', means: 'how many equal shares', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Improper fractions are 1 or more',
      body: 'When the top is bigger than the bottom, like 17/5, the fraction is more than one whole. Each 5 fifths make a whole, so 17 fifths is more than 3 wholes. A fraction like 5/5, equal to exactly 1, counts as improper too.',
      why: 'Five fifths make one whole, like a pizza cut into 5 slices. With 17 slices, you can group them in fives: 5, 10, 15. That is 3 whole pizzas, and 2 slices are left over. So 17 fifths is more than 3 wholes.',
      art: wholesCut(4, 5, 17, { title: '17 fifths, counted one by one', numbers: true, wholeLabel: (i) => (i < 3 ? '1 whole' : '2 fifths'), foot: '17/5 = 3 wholes and 2/5', caption: 'Five fifths fill one whole. 17 fifths fill 3 wholes, with 2 fifths more.', alt: 'Four bars each cut into fifths, with 17 fifths numbered and filled: three full bars and 2 fifths of the fourth' }),
    },
    {
      kind: 'concept',
      head: 'Mixed numbers come from dividing',
      body: 'To turn 17/5 into a mixed number, divide 17 by 5. The answer, 3, is the wholes. The remainder, 2, stays over the 5. To go back, multiply and add: 3 × 5 + 2 = 17, so 3 2/5 is 17/5.',
      why: 'Dividing 17 by 5 asks how many groups of 5 fifths, which are whole pizzas, fit in 17 fifths. Three groups fit and use 15 fifths. The 2 fifths left are not enough for another whole, so they stay as a fraction.',
      formula: { tex: '\\frac{17}{5} = 3\\tfrac{2}{5}', note: '17 ÷ 5 = 3 remainder 2.', parts: [{ sym: '3', means: 'how many whole 5s fit in 17', tone: 'accent' }, { sym: '\\tfrac{2}{5}', means: 'the remainder, still in fifths', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Write 3 ÷ 4 as a fraction',
      body: 'Write 3 ÷ 4 as a fraction. Which number goes on top?',
      steps: { steps: [
        { tex: '3 \\div 4', text: 'Picture 3 things being shared by 4 people. The amount being shared is 3, and the number of shares is 4.' },
        { tex: '3 \\times \\tfrac14', text: 'Cut each thing into 4 equal pieces. Each person takes one piece from each of the 3 things, so each gets 3 pieces that are quarters.' },
        { tex: '\\frac{3}{4}', text: 'Three quarters is the fraction 3/4. The amount shared goes on top and the number of shares goes on the bottom.' },
        { tex: '3 < 4', text: 'Check the size. The top is smaller than the bottom, so the answer is less than 1, which makes sense because there are more people than things.' },
      ], answer: '\\tfrac{3}{4}' },
    },
    {
      kind: 'example',
      head: 'Sharing: 2 pizzas, 5 kids',
      body: '2 pizzas are shared by 5 kids. How much does each kid get?',
      steps: { steps: [
        { tex: '2 \\div 5', text: 'Sharing means dividing. The 2 pizzas are what we share, and the 5 kids are the number of shares.' },
        { tex: '2 \\times 5 = 10 \\text{ slices}', text: 'Cut each pizza into 5 slices. That makes 10 slices in all, and each slice is one fifth of a pizza.' },
        { tex: '10 \\div 5 = 2 \\text{ slices each}', text: 'Give the 10 slices out to 5 kids. Each kid gets 2 slices, and each slice is a fifth.' },
        { tex: '\\frac{2}{5}', text: 'Two fifths of a pizza each. As a check, 2/5 is less than half a pizza, which is fair with 5 kids sharing 2 pizzas.' },
      ], answer: '\\tfrac{2}{5}' },
      formula: { tex: '2 \\div 5 = \\frac{2}{5}', note: 'Pizzas on top, kids on the bottom.', parts: [{ sym: '2', means: 'the pizzas being shared', tone: 'accent' }, { sym: '5', means: 'the kids sharing them', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Mixed number: 17/5',
      body: 'Turn 17/5 into a mixed number. Which operation helps?',
      steps: { steps: [
        { tex: '17 \\div 5', text: 'A fraction is a division, so 17/5 asks how many 5s fit in 17. Each group of 5 fifths makes one whole.' },
        { tex: '5 \\times 3 = 15', text: 'Three groups fit, because 5 × 3 is 15 and 5 × 4 is 20, which is too big. So we have 3 wholes.' },
        { tex: '17 - 15 = 2', text: 'Find what is left over. Subtract the 15 fifths we used from 17, which leaves 2 fifths, not enough for another whole.' },
        { tex: '3\\tfrac{2}{5}', text: 'Write the wholes, then the leftover fraction with the same bottom number. Check: 3 × 5 + 2 = 17, so the fifths match.' },
      ], answer: '3\\tfrac{2}{5}' },
    },
    {
      kind: 'example',
      head: 'Another way: count by fifths',
      body: 'Count up by fifths until you pass 17. How many wholes do you make?',
      steps: { steps: [
        { tex: '5,\\ 10,\\ 15', text: 'Count by 5s. Every 5 fifths make one whole, so each count of 5 is one more whole: 5, 10, 15.' },
        { tex: '15 \\text{ fifths} = 3 \\text{ wholes}', text: 'We counted three times and stopped at 15. The next count would be 20, which is more than 17, so we have exactly 3 wholes.' },
        { tex: '17 - 15 = 2', text: 'We still have 2 fifths left over. They are not enough for a fourth whole.' },
        { tex: '3\\tfrac{2}{5}', text: 'Put them together: 3 wholes and 2 fifths. The number line shows it sits two fifths past 3.' },
      ], answer: '3\\tfrac{2}{5}' },
      art: numberLine(0, 4, [{ at: 3.4, label: '17/5', color: ROSE }, { at: 3, label: '3', color: SKY }], { title: '17/5 sits between 3 and 4', caption: 'Two fifths past 3.' }),
    },
    {
      kind: 'example',
      head: 'What division is 7/8?',
      body: 'Read 7/8 as a division, then decide if it is more or less than 1.',
      steps: { steps: [
        { tex: '\\tfrac{7}{8} = 7 \\div 8', text: 'The fraction bar means divided by. So the top number, 7, is divided by the bottom number, 8.' },
        { tex: '7 < 8', text: 'Compare the top to the bottom. The top is smaller, so there is not enough to make one whole.' },
        { tex: '\\tfrac{7}{8} < 1', text: 'So the fraction is less than 1. Think of 7 pizzas shared by 8 kids: every kid gets less than a whole pizza.' },
      ], answer: '7 \\div 8 < 1' },
      table: { head: ['Fraction', 'Division', 'More or less than 1?'], rows: [['7/8', '7 ÷ 8', 'less'], ['8/8', '8 ÷ 8', 'exactly 1'], ['9/8', '9 ÷ 8', 'more']], mark: 0, note: 'Compare the top to the bottom.' },
    },
    {
      kind: 'example',
      head: 'Picture it first: sandwiches',
      body: '3 sandwiches are shared by 4 friends. Draw them and cut them up.',
      steps: { steps: [
        { tex: '3 \\div 4', text: 'Sharing 3 sandwiches among 4 friends is a division, with the sandwiches on top.' },
        { tex: '3 \\times 4 = 12 \\text{ pieces}', text: 'Cut each sandwich into 4 parts. That makes 12 pieces, and each piece is one quarter of a sandwich.' },
        { tex: '12 \\div 4 = 3 \\text{ pieces each}', text: 'Share the 12 pieces among 4 friends. Each friend takes 3 pieces, one from each sandwich.' },
        { tex: '\\frac{3}{4}', text: 'Three quarters of a sandwich for each friend. This matches 3 ÷ 4 and is less than 1, as there are more friends than sandwiches.' },
      ], answer: '\\tfrac{3}{4}' },
      art: shareOut(3, 4, 'sandwich', 'friend'),
    },
    {
      kind: 'protip',
      head: 'Less than 1 or more than 1?',
      body: 'Before you answer, compare the top and bottom. Top smaller means less than 1. Top bigger means more than 1, so you can write a mixed number.',
      art: flow([{ label: 'Top < bottom: less than 1', color: SKY }, { label: 'Top = bottom: exactly 1', color: AMB }, { label: 'Top > bottom: more than 1', color: EMR }], { title: 'A quick size check', horizontal: false, caption: 'This catches upside-down answers fast.' }),
    },
    {
      kind: 'trap',
      head: 'The shared amount goes on top',
      body: '2 pizzas for 5 kids is 2/5 each, not 5/2. Writing 5/2 would give each kid two and a half pizzas — more than there are!',
      compare: { cols: [{ title: 'Upside down', tex: '\\frac{5}{2}', lines: ['2.5 pizzas each: impossible'], tone: 'bad' }, { title: 'Right way up', tex: '\\frac{2}{5}', lines: ['Less than half each'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: 23/6',
      body: 'Write 23/6 as a mixed number, then say which two whole numbers it sits between.',
      steps: { steps: [
        { tex: '23 \\div 6', text: 'The fraction bar means divide, so 23/6 asks how many 6s fit in 23. Every 6 sixths make one whole.' },
        { tex: '6 \\times 3 = 18', text: 'Three sixes make 18. Four sixes would make 24, which is more than 23, so there are exactly 3 wholes.' },
        { tex: '23 - 18 = 5', text: 'Subtract to find the leftover. 5 sixths remain, not enough for another whole.' },
        { tex: '3\\tfrac{5}{6}', text: 'Write 3 wholes and 5 sixths. It sits between 3 and 4, close to 4 because 5/6 is nearly a whole. Check: 3 × 6 + 5 = 23.' },
      ], answer: '3\\tfrac{5}{6}' },
    },
    {
      kind: 'summary',
      head: 'Fractions as division, wrapped up',
      body: 'A fraction is a division: top divided by bottom. When sharing, the amount shared goes on top. Divide to turn an improper fraction into a mixed number: the remainder stays as a fraction.',
      table: { head: ['Write', 'Means'], rows: [['3/4', '3 ÷ 4'], ['2 pizzas, 5 kids', '2/5 each'], ['17/5', '3 2/5']] },
    },
  ],

  // ---------------- 5.F-12 — Fraction word problems ----------------
  '5.F-12': [
    {
      kind: 'objective',
      head: '"Of" means multiply',
      body: 'Jordan saves 2/5 of a $15 allowance. Cut $15 into 5 equal parts of $3. Two of those parts make $6. Today you will solve real problems with fractions and check them with estimates.',
      art: takeParts(5, 2, '$3', '$15 in all', '2/5 of $15 = $6', { title: '$15 in 5 equal parts', caption: 'Divide by the bottom: 15 ÷ 5 = 3. Multiply by the top: 3 × 2 = 6.', alt: 'A bar of $15 cut into 5 equal parts of $3, with 2 of the parts filled to show $6' }),
    },
    {
      kind: 'concept',
      head: 'A fraction of a number',
      body: 'To find 2/5 of 15, split 15 into 5 equal parts (3 each). Then take 2 of those parts. Divide by the bottom, multiply by the top.',
      why: 'The bottom number says to cut the amount into that many equal piles, like slicing a pizza. Once you know the size of one pile, you can count as many piles as you want. For 2/5 of 15, five piles of 3 make the whole 15, so taking two piles gives 6.',
      formula: { tex: '\\frac{2}{5} \\text{ of } 15 = 15 \\div 5 \\times 2 = 6', note: 'Bottom splits, top counts.', parts: [{ sym: '\\div 5', means: 'split into 5 equal parts', tone: 'accent' }, { sym: '\\times 2', means: 'take 2 of the parts', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Repeated fractions multiply',
      body: 'Three batches of 2/3 cup is 2/3 + 2/3 + 2/3. That is the same as 3 × 2/3 = 6/3, which is 2 whole cups.',
      why: '2/3 means 2 pieces, and each piece is a third. Three batches give 3 groups of 2 pieces, which is 6 pieces, still thirds. It is like counting apples: 3 groups of 2 apples is 6 apples. Three thirds make a whole, so 6 thirds make 2 wholes. If the amount is a mixed number, make it one fraction first: 1 1/4 is 5/4.',
      art: wholesCut(2, 3, 6, { title: '3 batches of 2/3 cup', group: 2, pieceLabel: (n) => `batch ${Math.floor(n / 2) + 1}`, wholeLabel: (i) => `cup ${i + 1}`, foot: '6 thirds = 2 cups', caption: 'Each box is 1/3 cup. Each batch, in its own color, uses 2 of them.', alt: 'Two cups each cut into thirds. Three batches of 2 thirds, each in its own color, fill both cups' }),
    },
    {
      kind: 'concept',
      head: 'Estimate with benchmarks',
      body: 'Is each fraction close to 0, 1/2, or 1? Those are benchmarks. 5/8 is a bit more than 1/2, and 1/3 is a bit less. Together they are close to 1.',
      why: 'A fraction close to 1/2 acts like a half, and two halves make a whole. 5/8 is 1/8 more than a half, and 1/3 is 1/6 less than a half. One is a bit over and one is a bit under, so the total lands very near 1.',
      art: numberLine(0, 1, [{ at: 0.333, label: '1/3', color: SKY }, { at: 0.5, label: '1/2', color: INK }, { at: 0.625, label: '5/8', color: ROSE }], { title: 'Near 1/2: one a bit under, one a bit over', caption: 'Two fractions near 1/2 add to about 1.' }),
    },
    {
      kind: 'example',
      head: 'Repeated: 3 batches of 2/3 cup',
      body: 'Each batch uses 2/3 cup and you make 3 batches. How many cups is that?',
      steps: { steps: [
        { tex: '3 \\times \\frac{2}{3}', text: 'Equal groups added together mean multiply. Three batches of 2/3 cup is 3 times 2/3.' },
        { tex: '3 \\times 2 = 6 \\text{ thirds}', text: '2/3 is 2 pieces that are thirds. Three batches make 3 × 2 = 6 pieces, and they are still thirds, so the bottom number stays 3.' },
        { tex: '\\frac{6}{3} = 2', text: 'Three thirds make one whole cup. So 6 thirds make 2 whole cups, which is also 6 ÷ 3.' },
        { tex: '\\tfrac{2}{3} < 1', text: 'Check the size. Each batch is less than 1 cup, so 3 batches should be less than 3 cups, and 2 cups fits.' },
      ], answer: '2 \\text{ cups}' },
    },
    {
      kind: 'example',
      head: 'A fraction of money: 2/5 of $15',
      body: 'Jordan saves 2/5 of $15. How much is that?',
      steps: { steps: [
        { tex: '\\text{5 equal parts}', text: 'The bottom number 5 says to split the $15 into 5 equal parts, like sharing it among 5 piles.' },
        { tex: '15 \\div 5 = 3', text: 'Divide to find one part. Each fifth of the $15 is $3, because 5 × 3 is 15.' },
        { tex: '2 \\times 3 = 6', text: 'The top number 2 says to take 2 of the parts. Two parts of $3 each make $6.' },
        { tex: '\\tfrac{2}{5} < \\tfrac{1}{2}', text: 'Check the size. 2/5 is less than half, and half of $15 is $7.50, so $6 is sensible.' },
      ], answer: '\\$6' },
    },
    {
      kind: 'example',
      head: 'Paint: 3/4 of 6 quarts',
      body: 'Rosa paints 3/4 of a wall that needs 6 quarts of paint. How many quarts does she use?',
      steps: { steps: [
        { tex: '\\frac{3}{4} \\text{ of } 6', text: 'Rosa uses only part of the whole 6 quarts, so we find 3/4 of 6.' },
        { tex: '6 \\div 4 = 1.5', text: 'The bottom number 4 says to split 6 into 4 equal parts. Each quarter of the wall takes 1.5 quarts, because 4 × 1.5 is 6.' },
        { tex: '3 \\times 1.5 = 4.5', text: 'The top number 3 says to take 3 of those parts. 1.5 + 1.5 + 1.5 makes 4.5 quarts.' },
        { tex: '3 < 4.5 < 6', text: 'Check the size. She paints more than half of the wall, so more than 3 quarts, but less than all of it, so less than 6. It fits.' },
      ], answer: '4.5 \\text{ quarts}' },
      formula: { tex: '\\frac{3}{4} \\times 6 = 4.5', note: 'Less than 6, because she paints less than the whole wall.', parts: [{ sym: '\\frac{3}{4}', means: 'the part of the wall she paints', tone: 'accent' }, { sym: '4.5', means: 'quarts of paint she needs', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Another way: multiply first, then divide',
      body: 'Find 3/4 of 6 by multiplying first. Does the order change the answer?',
      steps: { steps: [
        { tex: '3 \\times 6 = 18', text: 'Multiply the top number by the amount first. Three groups of 6 make 18.' },
        { tex: '18 \\div 4 = 4.5', text: 'Now split by the bottom number. Four fours make 16, and the 2 left over is half of a 4, so 18 ÷ 4 is 4.5.' },
        { tex: '1.5 \\times 3 = 4.5', text: 'This matches the divide-first way. Multiplying and dividing the same numbers can go in either order, so we get 4.5 both times.' },
      ], answer: '4.5' },
      table: { head: ['Method', 'Steps', 'Answer'], rows: [['divide first', '6 ÷ 4 = 1.5, × 3', '4.5'], ['multiply first', '3 × 6 = 18, ÷ 4', '4.5']], note: 'Pick whichever gives easier numbers.' },
    },
    {
      kind: 'example',
      head: 'Estimate: 5/8 + 1/3',
      body: 'Ella ate 5/8 of one bar and 1/3 of another. About how much did she eat?',
      steps: { steps: [
        { tex: '\\tfrac{4}{8} = \\tfrac{1}{2}', text: 'Compare 5/8 to a half. 4/8 is exactly a half, so 5/8 is a little more than a half.' },
        { tex: '\\tfrac{1}{3} < \\tfrac{1}{2}', text: 'Compare 1/3 to a half. A third is smaller than a half, so it is a little less than a half.' },
        { tex: '\\tfrac{1}{2} + \\tfrac{1}{2} = 1', text: 'Add the benchmarks. One fraction is a bit over a half and one is a bit under, so the total is about 1.' },
        { tex: '\\tfrac{15}{24} + \\tfrac{8}{24} = \\tfrac{23}{24}', text: 'Check with the exact answer. 23/24 is just under 1, so our estimate of about 1 was right.' },
      ], answer: '\\approx 1' },
      table: { head: ['Fraction', 'Benchmark'], rows: [['5/8', 'a bit more than 1/2'], ['1/3', 'a bit less than 1/2'], ['total', 'about 1']], mark: 2, note: 'Benchmarks answer "about how much?" fast.' },
    },
    {
      kind: 'example',
      head: 'Picture it first: laps around a track',
      body: 'Each lap is 1/4 mile and you run 6 laps. How far is that?',
      steps: { steps: [
        { tex: '6 \\times \\tfrac{1}{4}', text: 'Equal laps added together mean multiply. Six laps of 1/4 mile is 6 times 1/4.' },
        { tex: '\\tfrac{6}{4}', text: 'Six pieces that are each a quarter make 6 quarters. We counted pieces, so the bottom number stays 4.' },
        { tex: '\\tfrac{6}{4} = 1 + \\tfrac{2}{4}', text: 'Four quarters make one whole mile, so 6 quarters is one whole mile and 2 quarters more.' },
        { tex: '\\tfrac{2}{4} = \\tfrac{1}{2}', text: 'Two quarters is the same as a half, because 2 of the 4 parts is half. So we ran 1 and a half miles.' },
      ], answer: '1\\tfrac{1}{2} \\text{ miles}' },
      art: wholesCut(2, 4, 6, { title: 'each lap is a quarter of a mile', pieceLabel: (n) => `lap ${n + 1}`, wholeLabel: (i) => `mile ${i + 1}`, foot: '1 mile and 2/4 = 1 1/2 miles', caption: 'Four laps fill the first mile. Two more laps fill half of the next.', alt: 'Two bars for two miles, each cut into quarters. Six laps fill the first mile and half of the second' }),
      formula: { tex: '6 \\times \\tfrac{1}{4} = \\tfrac{6}{4} = 1\\tfrac{1}{2}', note: 'Six quarters is one whole and two more quarters.', parts: [{ sym: '\\tfrac{6}{4}', means: 'six quarter-miles in all', tone: 'accent' }, { sym: '1\\tfrac{1}{2}', means: 'four quarters make 1, two more make a half', tone: 'ok' }] },
    },
    {
      kind: 'protip',
      head: 'Smaller or bigger than you started?',
      body: 'Multiplying by a fraction less than 1 gives a smaller answer. 3/4 of 6 must be less than 6. If your answer is bigger, something went wrong.',
      art: flow([{ label: 'Fraction < 1: answer shrinks', color: ROSE }, { label: 'Fraction = 1: answer stays', color: AMB }, { label: 'Fraction > 1: answer grows', color: EMR }], { title: 'Size check', horizontal: false, caption: 'Know the direction before you calculate.' }),
    },
    {
      kind: 'trap',
      head: 'Do not divide by the top',
      body: 'For 2/5 of 15, divide by the BOTTOM number (5), then multiply by the top (2). Dividing by 2 and multiplying by 5 gives 37.5 — more than you started with!',
      compare: { cols: [{ title: 'Backwards', tex: '15 \\div 2 \\times 5 = 37.5', lines: ['Bigger than 15: impossible'], tone: 'bad' }, { title: 'Right', tex: '15 \\div 5 \\times 2 = 6', lines: ['Bottom splits, top counts'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: 2/3 of 3/4 of 24',
      body: 'Do it in two steps. First find 3/4 of 24, then find 2/3 of that answer.',
      steps: { steps: [
        { tex: '24 \\div 4 = 6', text: 'Start with 3/4 of 24. The bottom 4 says to split 24 into 4 equal parts, so one quarter is 6.' },
        { tex: '3 \\times 6 = 18', text: 'The top 3 says to take 3 parts. Three quarters of 24 is 18, and now we need 2/3 of this 18.' },
        { tex: '18 \\div 3 = 6', text: 'Now find 2/3 of 18. The bottom 3 says to split 18 into 3 equal parts, so one third is 6.' },
        { tex: '2 \\times 6 = 12', text: 'The top 2 says to take 2 parts. Two thirds of 18 is 12.' },
        { tex: '12 < 18 < 24', text: 'Check the size. Each step takes only part of the amount, so the answer should get smaller each time: 24, then 18, then 12.' },
      ], answer: '12' },
    },
    {
      kind: 'summary',
      head: 'Fraction word problems, wrapped up',
      body: '"Of" means multiply. Divide by the bottom, multiply by the top. Repeated amounts multiply too. Estimate with 0, 1/2, and 1 to check whether your answer is the right size.',
      table: { head: ['Problem', 'Answer'], rows: [['3 × 2/3 cup', '2 cups'], ['2/5 of $15', '$6'], ['3/4 of 6 quarts', '4.5 quarts'], ['6 laps of 1/4 mile', '1 1/2 miles']] },
    },
  ],

  // ---------------- 5.F-13 — Writing & evaluating expressions ----------------
  '5.F-13': [
    {
      kind: 'objective',
      head: 'Parentheses go first',
      body: '5 × (7 + 3) is 50, but 5 × 7 + 3 is 38. The parentheses change everything. Today you will evaluate expressions in the right order and turn words into math.',
      art: flow([{ label: 'Parentheses first: 7 + 3 = 10', color: SKY }, { label: 'Then multiply: 5 × 10', color: AMB }, { label: '= 50', color: EMR }], { title: '5 × (7 + 3) step by step', horizontal: false, caption: 'Work inside the parentheses before anything else.' }),
    },
    {
      kind: 'concept',
      head: 'The order of operations',
      body: 'First do what is inside parentheses. Next multiply and divide, left to right. Last, add and subtract, left to right. If you see brackets [ ] around parentheses ( ), do the inside pair first and work outward.',
      why: 'Multiplication is a fast way to add the same number over and over, so 20 − 3 × 4 means 20 take away three fours. Parentheses are like a bag that says finish me first. We all use the same order so that everyone gets the same answer to the same problem.',
      table: { head: ['Order', 'Do this'], rows: [['1st', 'Parentheses ( ), then brackets [ ]'], ['2nd', 'Multiply × and divide ÷, left to right'], ['3rd', 'Add + and subtract −, left to right']] },
    },
    {
      kind: 'concept',
      head: 'Words become expressions',
      body: '"The sum of 8 and 5" is (8 + 5). "Three times the sum" puts a 3 in front: 3 × (8 + 5). Parentheses keep the sum together as one thing.',
      why: 'Parentheses work like a bag. The words the sum of 8 and 5 are one thing, so they go in a bag. Three times the bag means 3 whole bags. Without the bag, 3 × 8 + 5 would be three eights plus 5, which is 29, not 39.',
      formula: { tex: '3 \\times (8 + 5)', note: 'Three times the sum of 8 and 5.', parts: [{ sym: '(8 + 5)', means: '"the sum of 8 and 5" kept together', tone: 'accent' }, { sym: '3 \\times', means: '"three times" the whole sum', tone: 'ok' }] },
      art: areaModel([{ label: '8', w: 1.8 }, { label: '5', w: 1.2 }], [{ label: '3', h: 1 }], [['24', '15']], { title: '3 × (8 + 5) = 24 + 15', total: '39', caption: 'Three rows of 8 + 5 is 39 squares.' }),
    },
    {
      kind: 'concept',
      head: 'Compare without calculating',
      body: '3 × (245 + 17) is three copies of 245 + 17. You do not need the actual number to know it is 3 times as big.',
      why: 'Three copies of the same amount are always 3 times as big as one copy, whatever the amount is. It is like 3 bags that each hold the same number of marbles: you know there are 3 times as many without counting. That is why we can compare without calculating.',
      art: threeCopies(),
    },
    {
      kind: 'example',
      head: 'Evaluate 5 × (7 + 3)',
      body: 'Evaluate 5 × (7 + 3). Which part do you do first?',
      steps: { steps: [
        { tex: '5 \\times (7 + 3)', text: 'Spot the parentheses. They say to finish the 7 + 3 first, like closing a bag before you use it.' },
        { tex: '7 + 3 = 10', text: 'Add inside the parentheses. Seven and three make ten, and now the bag holds one number.' },
        { tex: '5 \\times 10 = 50', text: 'Now multiply. Five groups of 10 make 50, since the bag is closed and holds just one number.' },
        { tex: '5 \\times 7 + 3 = 38', text: 'Check why the parentheses matter. Without them we would multiply first and get 38, which is a different number.' },
      ], answer: '50' },
    },
    {
      kind: 'example',
      head: 'Evaluate (36 − 12) ÷ 4',
      body: 'Evaluate (36 − 12) ÷ 4. Parentheses go first.',
      steps: { steps: [
        { tex: '(36 - 12) \\div 4', text: 'The parentheses come first in the order of operations, so we work out 36 − 12 before we divide.' },
        { tex: '36 - 12 = 24', text: 'Subtract inside the parentheses. Take 10 away from 36 to get 26, then 2 more to get 24.' },
        { tex: '24 \\div 4 = 6', text: 'Now divide the 24 by 4. Four sixes make 24, so the answer is 6.' },
      ], answer: '6' },
    },
    {
      kind: 'example',
      head: 'No parentheses: 20 − 3 × 4',
      body: 'Evaluate 20 − 3 × 4. There are no parentheses. Which comes first, the subtract or the multiply?',
      steps: { steps: [
        { tex: '20 - 3 \\times 4', text: 'There are no parentheses, so look at the next level. Multiplication and division come before addition and subtraction.' },
        { tex: '3 \\times 4 = 12', text: 'Multiply first, because it comes before subtracting. Three groups of 4 make 12.' },
        { tex: '20 - 12 = 8', text: 'Now subtract the 12 from 20. That is the last step, and it leaves 8.' },
        { tex: '20 - 4 - 4 - 4 = 8', text: 'Check by taking away three fours one at a time. 20, 16, 12, 8 lands on 8, so the multiply-first order matches the meaning.' },
      ], answer: '8' },
      formula: { tex: '20 - 3 \\times 4 = 20 - 12 = 8', note: 'Multiply comes before subtract.', parts: [{ sym: '3 \\times 4', means: 'done first: multiplication', tone: 'accent' }, { sym: '20 - 12', means: 'done second: subtraction', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Another way: 3 × (8 + 5) by sharing out',
      body: 'Find 3 × (8 + 5) by multiplying the 3 by each number inside, then adding.',
      steps: { steps: [
        { tex: '3 \\times 8 = 24', text: 'Picture 3 rows, each with 8 squares and 5 squares. First count the 8 side. Three rows of 8 make 24.' },
        { tex: '3 \\times 5 = 15', text: 'Now count the 5 side. Three rows of 5 make 15.' },
        { tex: '24 + 15 = 39', text: 'Add the two parts, since the 8 side and the 5 side together make each whole row. The total is 39.' },
        { tex: '3 \\times 13 = 39', text: 'Check with the add-first way. 8 + 5 is 13, and three 13s make 39, so both ways agree.' },
      ], answer: '39' },
      table: { head: ['Method', 'Work', 'Answer'], rows: [['add first', '3 × 13', '39'], ['share the 3', '24 + 15', '39']], note: 'Both ways give 39.' },
    },
    {
      kind: 'example',
      head: 'Write it: "three times the sum of 8 and 5"',
      body: 'Write the words as an expression. You do not need to work it out.',
      steps: { steps: [
        { tex: '8 + 5', text: 'Find the words the sum of 8 and 5. A sum is an addition, so write 8 + 5.' },
        { tex: '(8 + 5)', text: 'Put parentheses around it. The sum should stay together as one thing, so it gets worked out first.' },
        { tex: '3 \\times (8 + 5)', text: 'Three times goes in front. We multiply the whole sum by 3.' },
        { tex: '3 \\times 8 + 5', text: 'Check why we need the parentheses. Without them, 3 would only multiply the 8, which is not what the words say.' },
      ], answer: '3 \\times (8 + 5)' },
      formula: { tex: '3 \\times (8 + 5)', note: 'Do not work it out — just write it.', parts: [{ sym: '\\text{the sum}', means: 'an addition, kept in parentheses', tone: 'accent' }, { sym: '\\text{three times}', means: 'multiply the whole sum by 3', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: party bags',
      body: 'You make 4 party bags, each with 6 stickers and 2 pencils. How many things is that in all?',
      steps: { steps: [
        { tex: '6 + 2', text: 'Look at one bag. It holds 6 stickers and 2 pencils, so we add them to find what is in one bag.' },
        { tex: '6 + 2 = 8', text: 'One bag holds 8 things. The adding is done first, like closing the bag.' },
        { tex: '4 \\times (6 + 2)', text: 'Four bags with the same things in each means we multiply. The parentheses show what goes in one bag.' },
        { tex: '4 \\times 8 = 32', text: 'Four groups of 8 make 32, because 8 + 8 + 8 + 8 is 32. So there are 32 things in all.' },
      ], answer: '32' },
      art: tape([{ label: '4 bags', boxes: 4, each: '6 + 2', color: VIO }], { title: '4 bags of (6 + 2)', total: '4 × 8 = 32', caption: 'The parentheses are what goes in one bag.' }),
    },
    {
      kind: 'protip',
      head: 'Underline the parentheses first',
      body: 'Before doing anything, find the parentheses and work them out. Write the result above them. Then the rest of the problem is simpler.',
      art: flow([{ label: 'Find the ( )', color: SKY }, { label: 'Work them out', color: AMB }, { label: 'Then × ÷, then + −', color: EMR }], { title: 'Three passes', caption: 'One pass for each level of the order.' }),
    },
    {
      kind: 'trap',
      head: 'Left to right is not always right',
      body: '20 − 3 × 4 is NOT 17 × 4 = 68. Multiplication comes before subtraction, even though the subtraction is written first.',
      compare: { cols: [{ title: 'Left to right', tex: '(20 - 3) \\times 4 = 68', lines: ['Subtracted too early'], tone: 'bad' }, { title: 'Order of operations', tex: '20 - 12 = 8', lines: ['Multiply first'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: [2 × (9 − 4)] + 6 ÷ 3',
      body: 'Start with the innermost pair, the parentheses. Then finish the brackets, and then divide and add.',
      steps: { steps: [
        { tex: '9 - 4 = 5', text: 'The parentheses are the innermost pair, so work out 9 − 4 first. The expression is now [2 × 5] + 6 ÷ 3.' },
        { tex: '2 \\times 5 = 10', text: 'Next, finish what is inside the brackets. Two groups of 5 make 10, and the expression is now 10 + 6 ÷ 3.' },
        { tex: '6 \\div 3 = 2', text: 'Division comes before addition, so do it next. Six split into 3 equal parts is 2.' },
        { tex: '10 + 2 = 12', text: 'Add last. Addition comes after brackets, multiplying and dividing, so 10 plus 2 gives 12.' },
      ], answer: '12' },
    },
    {
      kind: 'summary',
      head: 'Expressions, wrapped up',
      body: 'Parentheses first, then multiply and divide, then add and subtract. "The sum of" goes in parentheses. You can compare expressions like 3 × (245 + 17) without working them out.',
      table: { head: ['Expression', 'Value'], rows: [['5 × (7 + 3)', '50'], ['(36 − 12) ÷ 4', '6'], ['20 − 3 × 4', '8'], ['3 × (8 + 5)', '39']] },
    },
  ],

  // ---------------- 5.F-14 — Number patterns & relationships ----------------
  '5.F-14': [
    {
      kind: 'objective',
      head: 'Two rules, side by side',
      body: 'Pattern A adds 2 and pattern B adds 4, and both start at 0. Line them up and every B number is twice its A partner. Today you will build patterns from rules and compare them.',
      art: doubleLine({ label: 'A (+2)', vals: [0, 2, 4, 6, 8] }, { label: 'B (+4)', vals: [0, 4, 8, 12, 16] }, { title: 'B is always double A', mark: 3, caption: 'Read each column as a pair: 6 and 12.' }),
    },
    {
      kind: 'concept',
      head: 'A rule makes a pattern',
      body: 'A rule like "add 3" tells you how to get the next number. Start at 0 and keep adding 3: 0, 3, 6, 9, 12, and so on.',
      why: 'A rule is an instruction you follow the same way every time. It is like climbing stairs that are all the same height: each step goes up by the same amount. Because the jump never changes, the pattern is steady, and you can always predict the next number.',
      formula: { tex: '0,\\ 3,\\ 6,\\ 9,\\ 12,\\ \\dots', note: 'Add 3 each time.', parts: [{ sym: '0', means: 'the starting number', tone: 'accent' }, { sym: '+3', means: 'the rule for the next number', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Count the jumps',
      body: 'The 1st number is the start. To get the 6th number, you make 5 jumps. With "add 3" from 0, that is 5 × 3 = 15.',
      why: 'When you stand on the first stair you have not climbed anything yet. To stand on the 6th stair you climb 5 stairs. The first number in a pattern is where you start, not a jump, so the number of jumps is always one less than the position.',
      art: jumps(3, 5, { title: 'start at 0, add 3 each time', foot: '6th number: 5 jumps of 3 = 15', caption: 'The 1st number needs no jump, so the 6th needs only 5.', alt: 'A number line with 5 jumps of 3 from 0 to 15, with the numbers marked 1st to 6th' }),
    },
    {
      kind: 'concept',
      head: 'Patterns make ordered pairs',
      body: 'Pair each A number with its B number: (0, 0), (2, 4), (4, 8). Plot them and they make a straight line through the origin.',
      why: 'Each A number and the B number in the same spot belong together, like a person and their team number. Each time A goes up 2, B goes up 4, so the dots go across 2 and up 4 every time. Equal steps like that make the dots fall on a straight line.',
      formula: { tex: '(0, 0),\\ (2, 4),\\ (4, 8),\\ (6, 12)', note: 'A first, B second.', parts: [{ sym: '(2, 4)', means: 'A is 2, its partner in B is 4', tone: 'accent' }, { sym: '(6, 12)', means: 'B is still double A', tone: 'ok' }] },
      art: plotGrid([{ x: 0, y: 0 }, { x: 2, y: 4, label: '(2, 4)', color: SKY }, { x: 4, y: 8, label: '(4, 8)', color: SKY }, { x: 6, y: 12, label: '(6, 12)', color: ROSE }], { join: true, range: { x: [0, 8], y: [0, 14] }, title: 'Pairs from two patterns', caption: 'The pairs line up because B is always double A.' }),
    },
    {
      kind: 'example',
      head: 'The 6th number: add 3 from 0',
      body: 'Start at 0 and add 3 each time. What is the 6th number?',
      steps: { steps: [
        { tex: '\\text{1st} = 0', text: 'The start is the 1st number. It needs no jump, because we are already standing on it.' },
        { tex: '0, 3, 6, 9, 12, 15', text: 'Add 3 to each number to get the next one, and write six numbers. The rule never changes, so each jump is 3.' },
        { tex: '\\text{6th} = 15', text: 'Count to the 6th number in the list. It is 15.' },
        { tex: '5 \\times 3 = 15', text: 'Check with jumps. To reach the 6th number we make 5 jumps of 3, because the first number needs no jump.' },
      ], answer: '15' },
    },
    {
      kind: 'example',
      head: 'Write five numbers: add 5 from 0',
      body: 'Start at 0 and add 5 each time. Write the first five numbers.',
      steps: { steps: [
        { tex: '0', text: 'Start at 0, as the rule says. This is the 1st number.' },
        { tex: '0 + 5 = 5,\\ 5 + 5 = 10', text: 'Add 5 to get each new number. The 2nd number is 5 and the 3rd is 10, because the rule is the same every time.' },
        { tex: '10 + 5 = 15,\\ 15 + 5 = 20', text: 'Keep adding 5. The 4th number is 15 and the 5th is 20.' },
        { tex: '0, 5, 10, 15, 20', text: 'Count the numbers to check there are five. The 5th number is 4 jumps from the start, and 4 × 5 is 20.' },
      ], answer: '0, 5, 10, 15, 20' },
      table: { head: ['Position', '1st', '2nd', '3rd', '4th', '5th'], rows: [['Number', '0', '5', '10', '15', '20'], ['Jumps', '0', '1', '2', '3', '4']], note: 'The 5th number is 4 jumps from the start.' },
    },
    {
      kind: 'example',
      head: 'Compare: A adds 2, B adds 4',
      body: 'Pattern A adds 2 and pattern B adds 4. Both start at 0. How do the numbers compare?',
      steps: { steps: [
        { tex: 'A: 0, 2, 4, 6', text: 'Build pattern A by adding 2 each time, since that is its rule.' },
        { tex: 'B: 0, 4, 8, 12', text: 'Build pattern B by adding 4 each time, since that is its rule.' },
        { tex: '2 \\times 2 = 4,\\ 2 \\times 4 = 8,\\ 2 \\times 6 = 12', text: 'Compare each pair in the same spot. 4 is 2 × 2, 8 is 2 × 4, and 12 is 2 × 6, so each B is twice its A.' },
        { tex: 'B = 2 \\times A', text: 'B jumps twice as far each time and starts at the same place. So after any number of jumps it has gone twice as far as A.' },
      ], answer: 'B = 2 \\times A' },
    },
    {
      kind: 'example',
      head: 'Another way: compare the rules',
      body: 'You do not need to list the numbers. Compare the two rules instead.',
      steps: { steps: [
        { tex: '+2 \\text{ and } +4', text: 'Look at the rules. A adds 2 each time and B adds 4 each time.' },
        { tex: '4 \\div 2 = 2', text: 'Divide the rules to see how they compare. B adds 2 times as much as A on every jump.' },
        { tex: 'B = 2 \\times A', text: 'Both start at 0 and make the same number of jumps. So B has always gone twice as far as A, however long the patterns are.' },
        { tex: 'A: 8,\\ B: 16', text: 'Check with the 5th numbers. A reaches 8 and B reaches 16, and 16 is twice 8.' },
      ], answer: 'B = 2 \\times A' },
      formula: { tex: '4 \\div 2 = 2', note: 'Divide the rules to compare the patterns.', parts: [{ sym: '4', means: 'how much B adds each time', tone: 'accent' }, { sym: '2', means: 'how much A adds each time', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Make pairs: A adds 2, B adds 6',
      body: 'Pattern A adds 2 and pattern B adds 6. Pair them up. What do you notice?',
      steps: { steps: [
        { tex: 'A: 0, 2, 4, 6', text: 'Build A by adding 2 each time, starting at 0.' },
        { tex: 'B: 0, 6, 12, 18', text: 'Build B by adding 6 each time, starting at 0.' },
        { tex: '(0, 0),\\ (2, 6),\\ (4, 12),\\ (6, 18)', text: 'Pair the numbers in the same spot. Write the A number first and the B number second, so each pair is (A, B).' },
        { tex: '6 \\div 2 = 3', text: 'Divide the rules to compare. B adds 3 times as much as A, so each B is 3 times its A.' },
        { tex: '3 \\times 6 = 18', text: 'Check one pair. A is 6 and B is 18, and 3 × 6 is 18, so the rule holds.' },
      ], answer: 'B = 3 \\times A' },
      table: { head: ['A', 'B', 'Pair'], rows: [['0', '0', '(0, 0)'], ['2', '6', '(2, 6)'], ['4', '12', '(4, 12)'], ['6', '18', '(6, 18)']], mark: 2, note: 'Each B is 3 times its A.' },
    },
    {
      kind: 'example',
      head: 'Picture it first: saving money',
      body: 'Maya saves $3 a week and Leo saves $6 a week. How do their savings compare?',
      steps: { steps: [
        { tex: '+3 \\text{ and } +6', text: 'Each week Maya adds $3 and Leo adds $6. These are the two rules.' },
        { tex: '3 \\times 4 = 12', text: 'After 4 weeks Maya has 4 jumps of $3, which is $12.' },
        { tex: '6 \\times 4 = 24', text: 'After 4 weeks Leo has 4 jumps of $6, which is $24.' },
        { tex: '24 = 2 \\times 12', text: 'Compare them. Leo has twice as much as Maya, because his rule is twice as big, and that stays true every week.' },
      ], answer: '\\text{Leo has twice as much}' },
      art: savingsBars(),
    },
    {
      kind: 'protip',
      head: 'Jumps = position − 1',
      body: 'When a pattern starts at 0, the number in position n is the rule times (n − 1). The 10th number of "add 4" is 9 × 4 = 36. If the pattern starts at another number, add that on: for 2, 6, 10, … the 10th number is 2 + 36 = 38.',
      formula: { tex: '\\text{nth number} = \\text{rule} \\times (n - 1)', note: 'For patterns that start at 0.', parts: [{ sym: 'n - 1', means: 'jumps from the start', tone: 'accent' }, { sym: '\\text{rule}', means: 'how much you add each jump', tone: 'ok' }] },
    },
    {
      kind: 'trap',
      head: 'The start is the 1st number',
      body: 'With "add 3" from 0, the 6th number is 15 — five jumps. Doing 6 jumps gives 18, which is the 7th number.',
      compare: { cols: [{ title: 'One jump too many', tex: '6 \\times 3 = 18', lines: ['That is the 7th number'], tone: 'bad' }, { title: 'Right count', tex: '5 \\times 3 = 15', lines: ['Five jumps to the 6th'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: when do they meet 30?',
      body: 'Pattern A adds 3 from 0 and pattern B adds 5 from 0. Which position in each pattern is 30?',
      steps: { steps: [
        { tex: '30 \\div 3 = 10 \\text{ jumps}', text: 'For A, ask how many jumps of 3 it takes to reach 30. Ten threes make 30, so 10 jumps.' },
        { tex: '10 + 1 = 11', text: 'The start is the 1st number and needs no jump. So 10 jumps takes us to the 11th number.' },
        { tex: '30 \\div 5 = 6 \\text{ jumps}', text: 'For B, ask how many jumps of 5 it takes to reach 30. Six fives make 30, so 6 jumps.' },
        { tex: '6 + 1 = 7', text: 'Again add one for the start. Six jumps takes us to the 7th number.' },
      ], answer: 'A: 11\\text{th},\\ B: 7\\text{th}' },
    },
    {
      kind: 'summary',
      head: 'Patterns, wrapped up',
      body: 'A rule builds a pattern one jump at a time. The nth number is n − 1 jumps from the start. Pair two patterns to make ordered pairs, and divide the rules to compare them when both start at 0.',
      table: { head: ['Rule', 'Pattern'], rows: [['add 2', '0, 2, 4, 6, 8'], ['add 4', '0, 4, 8, 12, 16'], ['add 6', '0, 6, 12, 18, 24']] },
    },
  ],

  // ---------------- 5.F-15 — Volume, unit conversions & line plots ----------------
  '5.F-15': [
    {
      kind: 'objective',
      head: 'Count the cubes',
      body: 'A box 6 inches long, 3 wide, and 2 tall holds 36 one-inch cubes. Volume is just counting cubes, layer by layer. Today you will also convert units and read line plots.',
      art: cubeBox(6, 3, 2, 'in', 30, '2 layers: 18 × 2 = 36 cubes'),
    },
    {
      kind: 'concept',
      head: 'Volume = length × width × height',
      body: 'Length times width counts the cubes in one layer. Height tells you how many layers to stack. Volume is measured in cubic units. If you know the volume and two of the sides, divide to find the third.',
      why: 'A layer of cubes that is 6 long and 3 wide is 6 rows of 3, so 18 cubes. Every layer is the same, so two layers hold 18 + 18. Multiplying by the height is just adding the same layer again and again. We say cubic because we count cubes.',
      formula: { tex: 'V = l \\times w \\times h', note: 'Answer in cubic units.', parts: [{ sym: 'l \\times w', means: 'cubes in one layer', tone: 'accent' }, { sym: 'h', means: 'how many layers', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Big unit to small unit: multiply',
      body: 'A foot is bigger than an inch, so it takes more inches than feet to measure the same shelf. Each foot is 12 inches, so 7 feet is 7 × 12 = 84 inches. Going from a small unit to a big one, divide.',
      why: 'A foot is 12 inches long, so every foot needs 12 little inch pieces to fill it. Small pieces mean you need more of them. It is like dollars and quarters: 1 dollar is 4 quarters, so 7 dollars is 28 quarters, a bigger number of smaller coins.',
      art: doubleLine({ label: 'feet', vals: [1, 2, 3, 4, 5, 6, 7] }, { label: 'inches', vals: [12, 24, 36, 48, 60, 72, 84] }, { title: 'each foot adds 12 inches', mark: 6, caption: '7 feet is 7 × 12 = 84 inches.' }),
    },
    {
      kind: 'concept',
      head: 'Line plots: one X per measurement',
      body: 'A line plot shows how many times each measurement happened. Each X is one bottle that was measured. The 3 Xs above 1/4 mean that 3 bottles had 1/4 cup left.',
      why: 'A line plot is a tally laid out on a number line. Each X says that one thing was measured at that spot. So the X marks above a number tell you how many times it happened, and you can add up the Xs to answer questions about the whole group.',
      art: xPlot(['1/4', '1/2', '3/4', '1'], [3, 2, 4, 1], { title: 'Water left in each bottle', unit: 'cups', mark: 0, caption: '3 + 2 + 4 + 1 = 10 bottles were measured in all.' }),
    },
    {
      kind: 'example',
      head: 'Volume: 6 × 3 × 2',
      body: 'Find the volume of a box that is 6 inches long, 3 inches wide and 2 inches tall.',
      steps: { steps: [
        { tex: '6 \\times 3 = 18', text: 'Find one layer first. The bottom layer is 6 rows of 3 cubes, which is 18 cubes.' },
        { tex: '2 \\text{ layers}', text: 'The height is 2 inches, and each layer is 1 inch tall. So the box has 2 layers, and every layer is the same.' },
        { tex: '18 \\times 2 = 36', text: 'Stack the layers. Two layers of 18 cubes make 36 cubes in all.' },
        { tex: '36 \\text{ in}^3', text: 'Write the unit. We counted cubes that are 1 inch on each side, so the volume is 36 cubic inches.' },
      ], answer: '36 \\text{ in}^3' },
    },
    {
      kind: 'example',
      head: 'Liters to milliliters: 2.5 L',
      body: 'Change 2.5 liters into milliliters. A milliliter is a tiny unit.',
      steps: { steps: [
        { tex: '1 \\text{ L} = 1{,}000 \\text{ mL}', text: 'Start with the fact you need to know. One liter holds exactly 1,000 milliliters.' },
        { tex: '\\text{mL are smaller}', text: 'A milliliter is a smaller unit than a liter, so we need more of them. Going to a smaller unit means multiply, and the answer is bigger than 2.5.' },
        { tex: '2.5 \\times 1{,}000 = 2{,}500', text: 'Multiplying by 1,000 slides the digits three places left. 2.5 becomes 25, then 250, then 2,500.' },
        { tex: '2{,}000 + 500 = 2{,}500', text: 'Check it. Two liters are 2,000 mL and half a liter is 500 mL, and they add to 2,500.' },
      ], answer: '2{,}500 \\text{ mL}' },
    },
    {
      kind: 'example',
      head: 'Feet to inches: 7 feet',
      body: 'A shelf is 7 feet tall. How many inches is that?',
      steps: { steps: [
        { tex: '1 \\text{ ft} = 12 \\text{ in}', text: 'Start with the fact you need to know. One foot is exactly 12 inches long.' },
        { tex: '\\text{inches are smaller}', text: 'An inch is smaller than a foot, so we need more of them. Going to a smaller unit means multiply.' },
        { tex: '7 \\times 12 = 70 + 14 = 84', text: 'Seven groups of 12. 7 × 10 is 70 and 7 × 2 is 14, and 70 + 14 is 84.' },
        { tex: '84 \\div 12 = 7', text: 'Check by going back. 84 inches split into feet is 7 feet, so the answer works.' },
      ], answer: '84 \\text{ in}' },
      formula: { tex: '7 \\text{ ft} \\times 12 = 84 \\text{ in}', note: 'More of the smaller unit.', parts: [{ sym: '12', means: 'inches in one foot', tone: 'accent' }, { sym: '84', means: 'inches in seven feet', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Another way: volume by layers',
      body: 'Find the volume of a 5 × 4 × 3 box by counting layer by layer.',
      steps: { steps: [
        { tex: '5 \\times 4 = 20', text: 'Count one layer first. The bottom is 5 rows of 4 cubes, which is 20 cubes.' },
        { tex: '20 + 20 = 40', text: 'Add the second layer on top. After 2 layers we have 40 cubes, because every layer is the same.' },
        { tex: '40 + 20 = 60', text: 'Add the third layer. After all 3 layers we have 60 cubes.' },
        { tex: '5 \\times 4 \\times 3 = 60', text: 'Check with multiplying. Three layers of 20 is 20 × 3, and that is the same as adding three 20s, so the answer is 60 cubic units.' },
      ], answer: '60 \\text{ cubic units}' },
      table: { head: ['Layer', 'Cubes', 'Running total'], rows: [['1', '20', '20'], ['2', '20', '40'], ['3', '20', '60']], mark: 2, note: 'Same as 5 × 4 × 3 = 60.' },
    },
    {
      kind: 'example',
      head: 'Line plot: total water',
      body: 'The line plot has 3 Xs above 1/4 cup. How much water is in those 3 bottles?',
      steps: { steps: [
        { tex: '\\text{3 Xs at } \\tfrac{1}{4}', text: 'Read the plot. Each X is one bottle, and three bottles have 1/4 cup left.' },
        { tex: '3 \\times \\tfrac{1}{4}', text: 'Equal amounts added together mean multiply. Three bottles of 1/4 cup is 3 times 1/4.' },
        { tex: '3 \\times \\tfrac{1}{4} = \\tfrac{3}{4}', text: 'Count the pieces. Three pieces that are each a quarter make 3 quarters, so the bottom number stays 4.' },
        { tex: '\\tfrac{3}{4} < 1', text: 'Check the size. Each bottle holds less than a whole cup, so three of them hold less than 3 cups, and 3/4 is less than a cup.' },
      ], answer: '\\tfrac{3}{4} \\text{ cup}' },
      formula: { tex: '3 \\times \\frac{1}{4} = \\frac{3}{4}', note: 'Three bottles, a quarter cup each.', parts: [{ sym: '3', means: 'Xs above 1/4 on the line plot', tone: 'accent' }, { sym: '\\frac{3}{4}', means: 'cups of water in those bottles', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: a fish tank',
      body: 'A fish tank is 10 cm long, 5 cm wide and 4 cm tall. What is its volume?',
      steps: { steps: [
        { tex: '10 \\times 5 = 50', text: 'Picture the bottom layer first. It is 10 rows of 5 cubes that are 1 cm on each side, which is 50 cubes.' },
        { tex: '4 \\text{ layers}', text: 'The tank is 4 cm tall and each layer is 1 cm tall, so we stack 4 layers that are all the same.' },
        { tex: '50 \\times 4 = 200', text: 'Four layers of 50 cubes make 200 cubes. We can do 5 × 4 = 20 first and then times 10.' },
        { tex: '200 \\text{ cm}^3', text: 'Write the unit. We counted cubes that are 1 cm on every side, so the volume is 200 cubic centimeters.' },
      ], answer: '200 \\text{ cm}^3' },
      art: cubeBox(10, 5, 4, 'cm', 21, '4 layers: 50 × 4 = 200 cubes'),
    },
    {
      kind: 'protip',
      head: 'More or fewer of the new unit?',
      body: 'Small units are like small steps: you need more of them. Going to a smaller unit, the number gets bigger, so multiply. Going to a bigger unit, divide.',
      art: flow([{ label: 'To a smaller unit: multiply', color: EMR }, { label: 'To a bigger unit: divide', color: ROSE }, { label: 'Check: does it make sense?', color: SKY }], { title: 'Which way to convert', horizontal: false, caption: '84 inches sounds right for a tall shelf; 0.6 inches does not.' }),
    },
    {
      kind: 'trap',
      head: 'Do not divide when you should multiply',
      body: '7 feet is 84 inches, not 7 ÷ 12. Inches are smaller than feet, so you need more of them.',
      compare: { cols: [{ title: 'Divided', tex: '7 \\div 12 \\approx 0.6', lines: ['A shelf shorter than an inch?'], tone: 'bad' }, { title: 'Multiplied', tex: '7 \\times 12 = 84', lines: ['Many small inches'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two boxes together',
      body: 'A big box is 4 × 3 × 2 and a small box is 2 × 2 × 2. They are glued together. What is the total volume?',
      steps: { steps: [
        { tex: '4 \\times 3 \\times 2 = 24', text: 'Find the big box. One layer is 4 × 3 = 12 cubes, and 2 layers make 24 cubes.' },
        { tex: '2 \\times 2 \\times 2 = 8', text: 'Find the small box. One layer is 2 × 2 = 4 cubes, and 2 layers make 8 cubes.' },
        { tex: '24 + 8 = 32', text: 'Add the two volumes. The boxes are only glued side by side, so they do not overlap and no cube is counted twice.' },
        { tex: '32 \\text{ cubic units}', text: 'Write the unit. Volume counts cubes, so the total is 32 cubic units.' },
      ], answer: '32 \\text{ cubic units}' },
    },
    {
      kind: 'summary',
      head: 'Measurement, wrapped up',
      body: 'Volume is length × width × height: count a layer, then stack. Converting to a smaller unit means multiply. On a line plot, each X is one measurement.',
      table: { head: ['Fact', 'Use it'], rows: [['V = l × w × h', 'volume of a box'], ['1 ft = 12 in', 'feet to inches'], ['1 L = 1,000 mL', 'liters to milliliters'], ['1 m = 100 cm', 'meters to centimeters']] },
    },
  ],

  // ---------------- 5.F-16 — Coordinate plane & classifying shapes ----------------
  '5.F-16': [
    {
      kind: 'objective',
      head: 'Across, then up',
      body: 'The point (2, 5) is 2 steps across and 5 steps up from the origin. Points tell stories on graphs, and shapes belong to families. Today you will plot points and sort shapes.',
      art: walkTo(2, 5, 8, 7, 'The first number is always across. The second is up.'),
    },
    {
      kind: 'concept',
      head: 'Reading a point',
      body: 'Start at the origin, (0, 0). The first number, x, tells you how far across. The second number, y, tells you how far up. So (2, 5) means 2 across, then 5 up.',
      why: 'It works like a treasure map or a seat in a theater: you need a starting place and a set order. Everyone agrees to start at the origin and to give across first and up second. Then each pair of numbers leads every person to the same single spot.',
      formula: { tex: '(x,\\ y)', note: 'Across first, then up.', parts: [{ sym: 'x', means: 'steps across from the origin', tone: 'accent' }, { sym: 'y', means: 'steps up from the origin', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Naming triangles',
      body: 'A triangle gets one name from its angles and one from its sides. A triangle with angles of 90°, 45° and 45° has one right angle and two equal sides. So it is a right isosceles triangle.',
      why: 'The three angles of any triangle always add up to 180 degrees. If one angle is 90 degrees, the other two share the last 90 degrees, so they must be small. That is why a triangle has at most one right or obtuse angle. Equal angles also sit across from equal sides.',
      art: triangleKinds(),
    },
    {
      kind: 'concept',
      head: 'Shape families',
      body: 'A square has 4 right angles, so it is a rectangle. It has 4 equal sides, so it is a rhombus too. A parallelogram has two pairs of parallel sides. A trapezoid has only one pair, so it sits on its own branch.',
      why: 'Think of shape families as clubs with rules. A shape joins a club if it follows every rule. A square follows the rectangle rule of 4 right angles and the rhombus rule of 4 equal sides, so it is in both clubs. A long, thin rectangle fails the equal-sides rule, so it is not a square.',
      art: shapeTree(),
    },
    {
      kind: 'example',
      head: 'Walk 6 right, 0 up',
      body: 'Walk 6 steps right and 0 steps up from the origin. What are the coordinates?',
      steps: { steps: [
        { tex: '(0,\\ 0)', text: 'Start at the origin. Every point on the grid is described by how far it is from here.' },
        { tex: 'x = 6', text: 'Walk across first, because the first number is always across. Six steps right makes x equal 6.' },
        { tex: 'y = 0', text: 'Now walk up. We go 0 steps up, so the second number is 0 and we stay on the line we walked along.' },
        { tex: '(6,\\ 0)', text: 'Write the pair with across first, then up. The point sits on the x-axis, because it never left the bottom line.' },
      ], answer: '(6,\\ 0)' },
    },
    {
      kind: 'example',
      head: 'A point that tells a story: (3, 12)',
      body: 'On a graph of hours (x) and miles (y), what does the point (3, 12) tell you?',
      steps: { steps: [
        { tex: 'x = 3', text: 'The first number is across, and the across line is labeled hours. So the point is at 3 hours.' },
        { tex: 'y = 12', text: 'The second number is up, and the up line is labeled miles. So the point is at 12 miles.' },
        { tex: '\\text{3 hours, 12 miles}', text: 'Read the two together. After 3 hours, 12 miles have been walked.' },
        { tex: '12 \\div 3 = 4', text: 'Check the pattern. The other points are (1, 4) and (2, 8), which also go 4 miles each hour, so (3, 12) fits.' },
      ], answer: '\\text{after 3 hours, 12 miles}' },
      art: plotGrid([{ x: 1, y: 4 }, { x: 2, y: 8 }, { x: 3, y: 12, label: '(3, 12)', color: ROSE }], { join: true, range: { x: [0, 5], y: [0, 16] }, xLabel: 'hours', yLabel: 'miles', title: '3 hours, 12 miles', caption: 'Each point is one moment of the walk.' }),
    },
    {
      kind: 'example',
      head: 'Name it: 90°, 45°, 45°',
      body: 'A triangle has angles of 90°, 45° and 45°. What kind of triangle is it?',
      steps: { steps: [
        { tex: '90 + 45 + 45 = 180', text: 'First check that it is a real triangle. Its angles must add up to 180 degrees, and they do.' },
        { tex: '90^\\circ', text: 'One angle is exactly 90 degrees, a right angle. That makes it a right triangle.' },
        { tex: '45^\\circ = 45^\\circ', text: 'Two angles are equal. Equal angles sit across from equal sides, so two sides are equal.' },
        { tex: '\\text{right isosceles}', text: 'Two equal sides means isosceles. Put the names together: right isosceles.' },
      ], answer: '\\text{right isosceles}' },
    },
    {
      kind: 'example',
      head: 'Another way: check with a list',
      body: 'Is every square a rectangle? Is every rectangle a square? Check the rules.',
      steps: { steps: [
        { tex: '\\text{rectangle: 4 sides, 4 right angles}', text: 'Write down the rules for a rectangle. It needs 4 sides and 4 right angles.' },
        { tex: '\\text{square passes both rules}', text: 'Check a square against the rules. A square has 4 sides and 4 right angles, so every square is a rectangle.' },
        { tex: '6 \\times 2 \\text{ rectangle}', text: 'Now try the other way with an example. A rectangle that is 6 long and 2 wide has 4 right angles but sides that are not equal.' },
        { tex: '\\text{not a square}', text: 'One example is enough. That rectangle is not a square, so not every rectangle is a square.' },
      ], answer: '\\text{every square is a rectangle, but not every rectangle is a square}' },
      table: { head: ['Rule', 'Square', 'Rectangle'], rows: [['4 right angles', 'yes', 'yes'], ['4 equal sides', 'yes', 'not always']], note: 'Squares pass every rectangle rule.' },
    },
    {
      kind: 'example',
      head: 'Order matters: (3, 12) vs (12, 3)',
      body: 'Are (3, 12) and (12, 3) the same point? Read each one carefully.',
      steps: { steps: [
        { tex: '(3,\\ 12)', text: 'Read the first pair. The first number is across, so go 3 across, then 12 up. It is a little across and far up.' },
        { tex: '(12,\\ 3)', text: 'Read the second pair. Go 12 across, then only 3 up. It is far across and not very high.' },
        { tex: '3 \\neq 12', text: 'Compare them. They end up in different places, because the numbers swapped jobs.' },
        { tex: '(3,\\ 12) \\neq (12,\\ 3)', text: 'So order matters. Everyone agrees that across comes first and up comes second, so swapping moves the point.' },
      ], answer: '\\text{different points}' },
      formula: { tex: '(3,\\ 12) \\neq (12,\\ 3)', note: 'Swapping the numbers moves the point.', parts: [{ sym: '(3,\\ 12)', means: 'a little across, a lot up', tone: 'accent' }, { sym: '(12,\\ 3)', means: 'a lot across, a little up', tone: 'warn' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: a treasure map',
      body: 'The treasure is 4 steps east and 3 steps north of the old tree at the origin. Where is it?',
      steps: { steps: [
        { tex: 'x = 4', text: 'East is across, and across is the first number. So 4 steps east makes x equal 4.' },
        { tex: 'y = 3', text: 'North is up, and up is the second number. So 3 steps north makes y equal 3.' },
        { tex: '(0,\\ 0) \\to (4,\\ 0) \\to (4,\\ 3)', text: 'Start at the tree. Run 4 across first, then jump 3 up, in that order.' },
        { tex: '(4,\\ 3)', text: 'Write the pair with across first, then up. The treasure is at (4, 3).' },
      ], answer: '(4,\\ 3)' },
      art: walkTo(4, 3, 7, 6, 'East is across (x). North is up (y).'),
    },
    {
      kind: 'protip',
      head: 'Run before you jump',
      body: 'Remember: you have to run across before you can jump up. x comes first, y comes second — just like in the alphabet.',
      formula: { tex: '(\\text{run},\\ \\text{jump}) = (x,\\ y)', note: 'Alphabetical order: x before y.', parts: [{ sym: '\\text{run}', means: 'across first: x', tone: 'accent' }, { sym: '\\text{jump}', means: 'then up: y', tone: 'ok' }] },
    },
    {
      kind: 'trap',
      head: 'Do not swap the numbers',
      body: 'Plotting (2, 5) by going up 2 and across 5 lands on (5, 2) instead. Always go across first.',
      compare: { cols: [{ title: 'Up first', lines: ['Lands on (5, 2)'], tone: 'bad' }, { title: 'Across first', lines: ['Lands on (2, 5)'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: the missing corner',
      body: 'A rectangle has corners at (1, 1), (5, 1) and (5, 4). Where is the fourth corner?',
      steps: { steps: [
        { tex: '(1,\\ 1) \\text{ and } (5,\\ 1)', text: 'Look at the first two corners. They have the same y, so they make the flat bottom side of the rectangle.' },
        { tex: '(5,\\ 1) \\text{ and } (5,\\ 4)', text: 'The second and third corners have the same x, so they make the straight up side on the right.' },
        { tex: 'x = 1', text: 'The missing corner is straight above (1, 1), because the left side goes straight up. So it has the same x as (1, 1).' },
        { tex: 'y = 4', text: 'It is also straight across from (5, 4), because the top side is flat. So it has the same y as (5, 4).' },
        { tex: '(1,\\ 4)', text: 'Check the sides. The bottom is 4 long and the top is 4 long, and both sides are 3 tall, so it is a rectangle.' },
      ], answer: '(1,\\ 4)' },
    },
    {
      kind: 'summary',
      head: 'Coordinates and shapes, wrapped up',
      body: 'A point (x, y) is x across, then y up from the origin. Name triangles by angles and sides. Shapes belong to families: every square is also a rectangle and a rhombus.',
      table: { head: ['Name', 'Means'], rows: [['right triangle', 'one 90° angle'], ['isosceles', 'two equal sides'], ['equilateral', 'three equal sides'], ['trapezoid', 'one pair of parallel sides'], ['parallelogram', 'two pairs of parallel sides'], ['rhombus', '4 equal sides'], ['square', '4 equal sides, 4 right angles']] },
    },
  ],
};
