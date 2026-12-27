import type { SlideArt, SlideBank } from './types';
import { chips, signGrid, walk, AMB, EMR, INK, ROSE, SKY, VIO, W, areaModel, art, arrow, balance, circle, dot, fades, flow, line, machine, numberLine, path, plotGrid, polygon, rect, tape, text } from '../slideArt';
import { graph, ladder, ways } from './a1_u05_08';

// ── drawings for equations and inequalities ────────────────────────────────

interface Words { title?: string; caption?: string; alt: string; note?: string }
const words = (o: Words) =>
  (o.title ? text(W / 2, 26, o.title, { size: 14, fill: VIO }) : '') + (o.note ? text(W / 2, 246, o.note, { size: 15, fill: VIO }) : '');

/** A strip of labelled tiles. `off` tiles are crossed out. */
interface Tile { t: string; w?: number; color?: string; off?: boolean }
const strip = (tiles: Tile[], x: number, y: number, unit: number, h = 36) => {
  let b = '', at = x;
  tiles.forEach((q, i) => {
    const w = (q.w ?? 1) * unit, col = q.color ?? SKY;
    b += fades(rect(at + 1.5, y, w - 3, h, q.off ? ROSE : col, q.off ? `${ROSE}14` : `${col}40`, 2.2, 4), 0.05 * i);
    b += text(at + w / 2, y + h / 2 + 6, q.t, { size: Math.min(17, h * 0.5), fill: q.off ? ROSE : col });
    if (q.off) b += line(at + 5, y + h - 5, at + w / 2 - 7, y + h / 2 + 5, ROSE, 2.6) + line(at + w / 2 + 7, y + h / 2 - 5, at + w - 5, y + 5, ROSE, 2.6);
    at += w;
  });
  return b;
};
const wide = (tiles: Tile[]) => tiles.reduce((a, q) => a + (q.w ?? 1), 0);

/** A level scale with the actual blocks on each pan. */
function scale(left: Tile[][], right: Tile[][], o: Words): SlideArt {
  const beamY = 188;
  let b = words(o);
  b += polygon([[W / 2, beamY], [W / 2 - 20, beamY + 34], [W / 2 + 20, beamY + 34]], INK, 'none', 2.4) + line(44, beamY, W - 44, beamY, INK, 3.4);
  b += text(W / 2, 122, '=', { size: 30, fill: VIO });
  for (const [cx, rows] of [[104, left], [296, right]] as [number, Tile[][]][]) {
    b += line(cx - 80, beamY - 8, cx + 80, beamY - 8, INK, 3) + line(cx, beamY - 8, cx, beamY, INK, 3);
    const unit = Math.min(48, 152 / Math.max(...[...left, ...right].map(wide)));
    rows.forEach((r, i) => {
      b += strip(r, cx - (wide(r) * unit) / 2, beamY - 48 - (rows.length - 1 - i) * 40, unit);
    });
  }
  return art(o.alt, b, o.caption);
}

/** Rows of tiles with words on the left and symbols on the right. */
function tileRows(rows: { say: string; tiles: Tile[]; sym: string; color?: string }[], o: Words): SlideArt {
  const gap = Math.min(62, 186 / rows.length);
  let b = words(o);
  rows.forEach((r, i) => {
    const y = 52 + i * gap, col = r.color ?? SKY;
    b += text(16, y + 24, r.say, { size: 14, fill: col, anchor: 'start' });
    b += strip(r.tiles, 150, y, 32) + text(W - 14, y + 25, r.sym, { size: 18, fill: col, anchor: 'end' });
  });
  return art(o.alt, b, o.caption);
}

/** The same bag, three times over, with a different count inside each. */
function bags(counts: number[], o: Words): SlideArt {
  let b = words(o);
  counts.forEach((n, i) => {
    const cx = 72 + i * 128;
    b += fades(path(`M ${cx - 16} 76 C ${cx - 60} 110 ${cx - 56} 180 ${cx} 180 C ${cx + 56} 180 ${cx + 60} 110 ${cx + 16} 76 Z`, AMB, 2.8, `${AMB}26`), 0.12 * i);
    b += line(cx - 20, 76, cx + 20, 76, AMB, 5);
    for (let k = 0; k < n; k++) b += dot(cx - 20 + (k % 3) * 20, 164 - Math.floor(k / 3) * 20, 7.5, SKY);
    b += text(cx, 66, 'b', { size: 18, fill: AMB }) + text(cx, 204, `b = ${n}`, { size: 16, fill: SKY });
  });
  return art(o.alt, b, o.caption);
}

/** A step and the step that undoes it. */
function undoPairs(rows: [string, string][], o: Words): SlideArt {
  let b = words(o) + text(96, 54, 'done to x', { size: 13.5, fill: AMB }) + text(304, 54, 'undo it with', { size: 13.5, fill: EMR });
  rows.forEach(([p, q], i) => {
    const y = 64 + i * 44;
    b += rect(26, y, 140, 34, AMB, `${AMB}2e`, 2.2, 8) + text(96, y + 23, p, { size: 16, fill: AMB }) + arrow(174, y + 17, 226, y + 17, INK, 2.4);
    b += rect(234, y, 140, 34, EMR, `${EMR}2e`, 2.2, 8) + text(304, y + 23, q, { size: 16, fill: EMR });
  });
  return art(o.alt, b, o.caption);
}

/** A number wrapped by two steps, then unwrapped in reverse. */
function thereAndBack(vals: [string, string, string], go: [string, string], back: [string, string], o: Words): SlideArt {
  let b = words(o);
  const xs = [60, 200, 340];
  vals.forEach((v, i) => {
    const col = i === 0 ? EMR : i === 1 ? AMB : SKY;
    b += circle(xs[i], 136, 30, col, `${col}33`, 2.8) + text(xs[i], 143, v, { size: 19, fill: col });
  });
  for (const i of [0, 1]) {
    const [p, q] = [xs[i] + 14, xs[i + 1] - 14], mid = (p + q) / 2;
    b += path(`M ${p} 104 Q ${mid} 66 ${q - 6} 98`, SKY, 2.6) + arrow(q - 7, 97, q, 104, SKY, 2.6) + text(mid, 72, go[i], { size: 16, fill: SKY });
    b += path(`M ${q} 168 Q ${mid} 206 ${p + 6} 174`, ROSE, 2.6) + arrow(p + 7, 175, p, 168, ROSE, 2.6) + text(mid, 212, back[1 - i], { size: 16, fill: ROSE });
  }
  return art(o.alt, b, o.caption);
}

type Pt = [number, number];
const num = (v: number) => `${v}`.replace('-', '−');
interface Ray { lo: number; hi: number; step?: number; at: number; open: boolean; dir: 'left' | 'right' }

/** An inequality on a number line: open or closed dot, and an arrow that keeps going. */
function ray(
  q: Ray & Words & { label: string; tests?: { at: number; ok: boolean; say?: string }[]; stop?: boolean },
): SlideArt {
  const y = 136, X = (v: number) => 36 + ((v - q.lo) / (q.hi - q.lo)) * (W - 72);
  let b = words(q) + arrow(X(q.at) + 9, y, W - 12, y, INK, 2) + arrow(X(q.at) - 9, y, 12, y, INK, 2);
  for (let v = q.lo; v <= q.hi + 1e-9; v += q.step ?? 1) {
    if (v !== q.at) b += line(X(v), y - 5, X(v), y + 5, INK, 1.6, undefined, 0.6);
    b += text(X(v), y + 24, num(v), { size: 13, op: 0.85 });
  }
  const end = q.dir === 'right' ? W - 14 : q.stop ? X(q.lo) : 14;
  // an open dot is left hollow, so both lines stop at its rim
  const from = X(q.at) + (q.dir === 'right' ? 12 : -12);
  b += q.stop ? line(from, y, end, y, EMR, 6) : arrow(from, y, end, y, EMR, 6);
  b += q.open ? circle(X(q.at), y, 9, EMR, 'none', 4) : dot(X(q.at), y, 10, EMR);
  const lx = Math.min(Math.max(X(q.at) + (q.dir === 'right' ? 40 : -40), 70), W - 70);
  b += text(lx, y - 46, q.label, { size: 20, fill: EMR });
  b += text(Math.min(Math.max(X(q.at), 80), W - 80), y - 20, q.open ? `open dot: ${num(q.at)} is out` : `filled dot: ${num(q.at)} is in`, { size: 13, fill: q.open ? AMB : EMR });
  for (const t of q.tests ?? []) {
    const col = t.ok ? EMR : ROSE;
    b += arrow(X(t.at), y + 52, X(t.at), y + 32, col, 2.4) + text(X(t.at), y + 69, t.say ?? (t.ok ? 'works' : 'fails'), { size: 13.5, fill: col });
  }
  return art(q.alt, b, q.caption);
}

/** The four boundary phrases, each with its symbol and its picture. */
function fourPhrases(o: Words): SlideArt {
  let b = words(o);
  ([['at least 13', '≥', false, 1], ['more than 13', '>', true, 1], ['at most 13', '≤', false, -1], ['fewer than 13', '<', true, -1]] as [string, string, boolean, number][]).forEach(([say, sym, open, dir], i) => {
    const y = 66 + i * 46, col = i < 2 ? EMR : SKY;
    b += text(16, y + 5, say, { size: 15, fill: col, anchor: 'start' }) + text(164, y + 8, sym, { size: 24, fill: col });
    b += line(204, y, 285, y, INK, 1.8, undefined, 0.7) + line(303, y, 384, y, INK, 1.8, undefined, 0.7) + arrow(294 + dir * 10, y, dir > 0 ? 386 : 202, y, col, 5);
    b += open ? circle(294, y, 7, col, 'none', 3.4) : dot(294, y, 8.5, col);
    b += text(294, y + 23, '13', { size: 12.5, op: 0.85 });
  });
  return art(o.alt, b, o.caption);
}

/** Two numbers and their mirror images across zero. */
function mirror(p: number, q: number, o: Words): SlideArt {
  const lim = q + 1, y = 160, X = (v: number) => W / 2 + (v / lim) * 172;
  let b = words(o) + arrow(22, y, W - 14, y, INK, 2) + arrow(W - 22, y, 14, y, INK, 2);
  for (let v = -q; v <= q; v++) b += line(X(v), y - 5, X(v), y + 5, INK, 1.6, undefined, 0.6) + text(X(v), y + 24, num(v), { size: 13, op: 0.85 });
  b += line(W / 2, 84, W / 2, y, VIO, 2.4, '6 5');
  for (const [v, h] of [[p, 40], [q, 100]] as Pt[]) b += path(`M ${X(v)} ${y - 9} Q ${W / 2} ${y - 2 * h + 10} ${X(-v)} ${y - 10}`, AMB, 2.2, 'none', '5 4') + arrow(X(-v) + 3, y - 15, X(-v), y - 9, AMB, 2.2);
  for (const v of [p, q]) b += dot(X(v), y, 8, SKY) + dot(X(-v), y, 8, ROSE);
  b += text(X((p + q) / 2), y + 54, `${p} < ${q}`, { size: 18, fill: SKY }) + text(X(-(p + q) / 2), y + 54, `−${p} > −${q}`, { size: 18, fill: ROSE });
  return art(o.alt, b, o.caption);
}

// Algebra 1 slide decks, units 1-4.

export const A1_SLIDES_U01_04: SlideBank = {
  // ---------------- A1-1 — The language of algebra ----------------
  'A1-1': [
    {
      kind: 'objective',
      head: 'Algebra: math with mystery boxes',
      body: 'Today you learn to read and write algebra. A letter like n is a MYSTERY BOX holding a number you do not know yet. You will translate everyday words into expressions and open the box to find their value.',
      art: machine('n', '× 3, then + 2', '3n + 2', { title: 'A letter is a number you have not met yet', caption: 'Feed any number in and the rule hands one back. Algebra is just writing the rule down.' }),
    },
    {
      kind: 'concept',
      head: 'A variable is a mystery box',
      body: 'When you write b, you are saying "some number lives here, and I do not know which one yet." Think of a bag holding b marbles. The bag is real, but the count is hidden. Algebra lets you work with the bag before you peek inside.',
      formula: { tex: 'b = \\text{the number in the bag}', note: 'You can use the letter before you know the number.', parts: [{ sym: 'b', means: 'a placeholder you can drop any number into', tone: 'accent' }, { sym: 'b + 3', means: 'three more marbles, whatever b turns out to be', tone: 'ok' }] },
      art: bags([2, 5, 8], { title: 'The same letter, different numbers inside', note: 'with 3 more marbles: b + 3', caption: 'b can stand for 2, or 5, or 8. The rule b + 3 works for all of them.', alt: 'Three bags of marbles, each labeled b, holding 2, 5 and 8 marbles' }),
      why: 'Try the rule b + 3, which means drop in 3 more marbles. If the bag holds 2, you get 5. If it holds 8, you get 11. The rule is the same every time, so writing it once with a letter covers every possible bag.',
    },
    {
      kind: 'concept',
      head: 'Words become symbols',
      body: 'Every math phrase has a symbol twin. "3 more than n" is n + 3. "Twice n" is 2n — a number glued to a letter means multiply. Once you know the twins, any sentence can turn into an expression.',
      formula: { tex: '\\text{``three more than } n \\text{\'\'} = n + 3', note: 'Every phrase has one symbol. Learn the phrases and it becomes mechanical.', parts: [{ sym: '\\text{more than}', means: 'means add, and the order does not matter', tone: 'accent' }, { sym: '\\text{twice}', means: 'means multiply by two, written 2n', tone: 'ok' }] },
      art: tileRows([{ say: '3 more than n', tiles: [{ t: 'n', w: 2.6 }, { t: '1', color: AMB }, { t: '1', color: AMB }, { t: '1', color: AMB }], sym: 'n + 3' }, { say: 'twice n', tiles: [{ t: 'n', w: 2.6 }, { t: 'n', w: 2.6 }], sym: '2n', color: EMR }, { say: 'half of n', tiles: [{ t: 'n÷2', w: 1.3, color: VIO }], sym: 'n ÷ 2', color: VIO }], { title: 'Say it, see it, write it', caption: 'More than adds pieces on. Twice means two equal pieces. Half keeps one of two equal pieces.', alt: 'Three phrases drawn as tiles: 3 more than n is an n tile and three ones, twice n is two n tiles, half of n is half an n tile' }),
      why: 'Each phrase is a story about one operation. More than means putting amounts together, which is adding, and twice means two equal groups, which is multiplying. Adding can swap order, since 3 + n = n + 3, so three more than n can be written either way round.',
    },
    {
      kind: 'concept',
      head: 'Careful with "less than"',
      body: 'The phrase "5 less than twice n" builds 2n first, THEN takes 5 away: 2n − 5. The words say the 5 first, but the math puts it last. "Less than" always flips the order.',
      art: tileRows([{ say: 'twice n', tiles: [{ t: 'n', w: 2.4 }, { t: 'n', w: 2.4 }], sym: '2n' }, { say: 'take 5 off', tiles: [{ t: '2n−5', w: 3.2, color: EMR }, { t: '5', w: 1.6, off: true }], sym: '2n − 5', color: EMR }], { title: '5 less than twice n', note: 'start with 2n, then remove 5', caption: 'The words say 5 first, but you start from 2n, so 5 is written last.', alt: 'A bar for twice n, and the same bar with a piece of 5 crossed off the end, leaving 2n minus 5' }),
      why: 'Check it with numbers. 5 less than 12 is 7, which is 12 − 5. The other order, 5 − 12, gives −7. The phrase says the amount removed first, but you start from the other quantity, so it is written second. Unlike adding, subtraction cannot swap order.',
    },
    {
      kind: 'concept',
      head: 'Negative numbers are values too',
      body: 'A variable can hold a negative just as easily as a positive. Owing $5 is −5, four degrees below freezing is −4, and a submarine 30 feet down is at −30. When you substitute, the sign comes along with the number.',
      art: chips(5, 3, { pairs: 3, result: '5 + (−3) = 2', title: 'A positive and a negative make zero', caption: 'Pair each positive with a negative and both vanish. Whatever is left over is the answer.' }),
      formula: { tex: 'a + (-b) = a - b', note: 'Adding a negative and subtracting are the same move.', parts: [{ sym: '+(-b)', means: 'add a negative: step to the left', tone: 'accent' }, { sym: '-b', means: 'subtract: the very same step', tone: 'ok' }] },
      why: 'A negative number is just a spot to the left of zero on the number line, so a letter can stand for it like any other number. The sign is part of the number, not an extra symbol. That is why we wrap it in brackets: 3(−4) keeps the minus attached to the 4.',
    },
    {
      kind: 'example',
      head: 'Substitute a negative: 3n + 2 at n = −4',
      body: 'Evaluate 3n + 2 when n = −4. How do you swap a negative number in without losing its sign, and what do you do first?',
      art: walk(-14, 4, -12, [{ by: 2 }], { title: 'From −12, step 2 to the right', caption: 'Adding a positive always walks right, even when you start below zero.' }),
      steps: { steps: [{ tex: '3(-4) + 2', text: 'Replace n with −4 and wrap it in parentheses. The brackets keep the minus sign glued to the 4, so it cannot be mistaken for a subtraction.' }, { tex: '3(-4) = -12', text: 'Multiply before you add, because the order of operations does multiplication first. A positive times a negative is negative: three groups of −4 make −12.' }, { tex: '-12 + 2 = -10', text: 'Now add. Start at −12 on the number line and take 2 steps right, because adding a positive moves you right. You land on −10, which is closer to zero.' }], answer: '-10' },
    },
    {
      kind: 'example',
      head: 'A negative coefficient: −5x + 8x',
      body: 'Both terms are x-blocks, one negative and one positive. Can they be combined into a single term, and what is it?',
      art: chips(8, 5, { pairs: 5, result: '8x − 5x = 3x', title: 'Count the blocks, cancel the pairs', caption: 'Negative blocks cancel positive ones one for one. Three positives survive.' }),
      steps: { steps: [{ tex: '-5x + 8x', text: 'Check that both terms have the same letter part, x. Like terms are the same kind of block, and only like terms can be merged into one term.' }, { tex: '(-5 + 8)x', text: 'Pull the shared x out with the distributive property, used backwards: −5x + 8x = (−5 + 8)x. It is like counting 8 apples and then taking away 5 apples.' }, { tex: '-5 + 8 = 3 \\;\\Rightarrow\\; 3x', text: 'Add the coefficients. Eight positives and five negatives cancel in five pairs and leave three positives, so the answer is 3 blocks of x.' }], answer: '3x' },
    },
    {
      kind: 'example',
      head: 'Two negatives: −2x when x = −6',
      body: 'Evaluate −2x when x = −6. Both numbers are negative, so what sign will the answer have?',
      art: signGrid({ mark: '−−', title: 'Two negatives make a positive', caption: 'Same signs give a positive answer. That is the only rule you need here.' }),
      steps: { steps: [{ tex: '-2x \\to -2(-6)', text: 'Replace x with −6 in parentheses. The coefficient −2 means −2 times x, so there is a hidden multiplication between the number and the letter.' }, { tex: '(-)(-) = (+)', text: 'Decide the sign first. A negative times a negative is positive, because multiplying by −2 flips a number across zero, and flipping −6 puts it on the positive side.' }, { tex: '2 \\times 6 = 12', text: 'Multiply the sizes, ignoring signs for a moment: 2 times 6 is 12. Then attach the positive sign from the last step.' }], answer: '12' },
    },
    {
      kind: 'concept',
      head: 'Evaluate = open the box',
      body: 'To EVALUATE an expression, replace the letter with its number and compute. If n = 7, then n + 5 becomes 7 + 5 = 12. Substitute first, then follow order of operations like always.',
      formula: { tex: 'n = 4 : \\quad 3n + 2 \\to 3(4) + 2 = 14', note: 'Substitute the value, then do the arithmetic in the usual order.', parts: [{ sym: '\\text{substitute}', means: 'put the number wherever the letter stood', tone: 'accent' }, { sym: '\\text{then compute}', means: 'multiply before you add, as always', tone: 'ok' }] },
      art: machine('n = 4', '3n + 2', '14', { title: 'Evaluating is just substituting', caption: 'Put 4 where n stands, then do the arithmetic: 3 × 4 + 2 = 14.' }),
      why: 'An expression is a recipe with a blank in it, and the letter marks the blank. Fill it with 4 and you have 3(4) + 2. The order of operations then gives everyone the same result: multiply first to get 12, then add 2 to get 14.',
    },
    {
      kind: 'example',
      head: 'The marble bag',
      body: 'A bag holds b marbles and you drop in 3 more. How do you write the total as an expression that works for any b?',
      art: tape([{ label: 'bag', boxes: 1, each: 'b', color: SKY }, { label: 'dropped in', boxes: 3, each: '1', color: AMB }], { total: 'total = b + 3', title: 'One mystery bag and three loose marbles', caption: 'The bag stays as the letter b. The three extra marbles are plain ones, so they are added on.' }),
      steps: { steps: [{ tex: 'b', text: 'Name the unknown. We do not know how many marbles are in the bag, so one letter, b, stands for the count and the expression will work for every possible b.' }, { tex: 'b + 3', text: 'Dropping in 3 more is adding, so write plus 3. The word more always signals addition, and adding 3 to an unknown count is written b + 3.' }, { tex: 'b = 10 \\Rightarrow 10 + 3 = 13', text: 'Test the expression with a friendly number. If the bag held 10 marbles, the story gives 13 in all, and b + 3 gives 13 too, so the expression matches the story.' }], answer: 'b + 3' },
    },
    {
      kind: 'example',
      head: 'Game coins: 50 per level',
      body: 'A video game pays 50 coins per level plus a one-time 20-coin bonus. Write the total for L levels, then find it for 6 levels.',
      steps: { steps: [{ tex: 'c = 50L', text: 'The repeating part is 50 coins for every level. L levels means L equal groups of 50, and equal groups are multiplication, so this part is 50L.' }, { tex: 'c = 50L + 20', text: 'The bonus is paid only once, however many levels you beat, so it is added a single time. It is not multiplied by L.' }, { tex: 'c = 50(6) + 20', text: 'To find the coins for 6 levels, replace L with 6 in parentheses. Substituting turns the rule into plain arithmetic.' }, { tex: '300 + 20 = 320', text: 'Multiply first, because multiplication comes before addition: 50 times 6 is 300. Then add the bonus: 300 + 20 = 320 coins.' }], answer: '320' },
    },
    {
      kind: 'example',
      head: 'Cash in the coins',
      body: 'You beat 4 levels. How many coins does 50L + 20 give?',
      steps: { steps: [{ tex: '50L + 20 \\to 50(4) + 20', text: 'Substitute L = 4. Keep the 4 in parentheses so it clearly multiplies the 50, and leave the +20 bonus untouched.' }, { tex: '50(4) = 200', text: 'Do the multiplication first, since the order of operations puts multiplying before adding. Four levels at 50 coins each is 200 coins.' }, { tex: '200 + 20 = 220', text: 'Now add the one-time bonus. It belongs to the whole game, not to each level, so it goes on after the multiplying.' }], answer: '220' },
    },
    {
      kind: 'example',
      head: 'Another way: build a table',
      body: 'Not sure 50L + 20 is right? Test it by building a table straight from the story and comparing the numbers.',
      art: plotGrid([{ x: 1, y: 70 }, { x: 2, y: 120 }, { x: 3, y: 170 }], { join: true, range: { x: [0, 4], y: [0, 200] }, xLabel: 'level', yLabel: 'coins', title: 'Each level adds 50 coins', caption: 'The table of levels and coins lines up on a straight path because every level adds the same 50.' }),
      steps: { steps: [{ tex: '\\text{Level } 1: 50 + 20 = 70', text: 'Work out level 1 from the story alone: 50 coins for the level plus the 20-coin bonus is 70. A table checks the expression against the real situation.' }, { tex: '50(2) + 20 = 120, \\quad 50(3) + 20 = 170', text: 'Put L = 2 and L = 3 into the expression and get 120 and 170. These match what the story gives: 100 + 20 and 150 + 20.' }, { tex: '70 \\to 120 \\to 170 \\;(+50 \\text{ each})', text: 'Every row jumps by exactly 50, which is the 50 in 50L, and the table starts 20 above the first multiple of 50, which is the bonus. Both parts agree, so the rule checks out.' }], answer: '50L + 20' },
    },
    {
      kind: 'example',
      head: 'Your allowance, as algebra',
      body: 'You have $15 and get $10 allowance each week. Write the total after w weeks, then find it after 6 weeks.',
      art: machine('w = 6', '× 10, then + 15', '$75', { title: 'The rule behind the savings', caption: 'Ten dollars each week plus a fifteen-dollar head start: 10 × 6 + 15 = 75.' }),
      steps: { steps: [{ tex: '10w', text: 'Each week adds 10 dollars, so w weeks add 10 times w. Repeating the same amount again and again is multiplication.' }, { tex: '10w + 15', text: 'The 15 dollars you already had does not repeat each week, so it is added just once, on the end of the expression.' }, { tex: '10(6) + 15', text: 'To find the total after 6 weeks, replace w with 6 in parentheses. Substituting turns the rule into ordinary arithmetic.' }, { tex: '60 + 15 = 75', text: 'Multiply first, because the order of operations does that before adding: 10 times 6 is 60. Then add the starting 15 to get 75 dollars.' }], answer: '75' },
    },
    {
      kind: 'example',
      head: 'Combine like terms',
      body: 'Simplify 4x + 3 + 2x. Which terms are teammates, and which one has to stand alone?',
      art: tape([{ label: 'x', boxes: 4, color: SKY }, { label: 'x', boxes: 2, color: SKY }], { total: '6 x-blocks, and the lone 3 stays apart', title: 'Same block, so they add', caption: 'Four x-blocks and two x-blocks make six x-blocks. The plain 3 is a different kind of thing.' }),
      steps: { steps: [{ tex: '4x + 3 + 2x = 4x + 2x + 3', text: 'Spot the like terms. 4x and 2x both carry the letter x, but 3 is a plain number. Addition can be done in any order (the commutative property), so slide 2x next to 4x.' }, { tex: '4x + 2x = (4 + 2)x = 6x', text: 'Add the coefficients. By the distributive property, 4 blocks of x plus 2 blocks of x make 6 blocks of x, and you never need to know what x is worth.' }, { tex: '6x + 3', text: 'The 3 has no x, so it is a different kind of term. It stays as it is, because you cannot merge it with 6x unless you know what x is.' }], answer: '6x + 3' },
    },
    {
      kind: 'example',
      head: 'Another way: sort the fruit',
      body: 'Think of 4x + 3 + 2x as a pile of fruit instead. What do you get when you sort it into baskets?',
      art: tape([{ label: 'apples', boxes: 6, each: 'x', color: EMR }, { label: 'oranges', boxes: 3, each: '1', color: AMB }], { total: '6x + 3, and no further', title: 'Sort before you count', caption: 'Six apples and three oranges. You can count each basket, but you cannot add them into one number.' }),
      steps: { steps: [{ tex: '4x + 3 + 2x', text: 'Read x as apples and the plain number as oranges: 4 apples, 3 oranges, and 2 more apples. Apples and oranges are different kinds of terms.' }, { tex: '4x + 2x = 6x', text: 'Count each basket on its own. 4 apples and 2 apples make 6 apples. You may add only things of the same kind, which is the rule for combining like terms.' }, { tex: '6x + 3', text: 'The 3 oranges stay in their own basket. The total is 6 apples and 3 oranges, written 6x + 3, and the plus sign just keeps the two baskets apart.' }], answer: '6x + 3' },
    },
    {
      kind: 'protip',
      head: 'Test expressions with easy numbers',
      body: 'Unsure between 2n − 5 and 5 − 2n? Plug in a friendly number like n = 10 and act out the words. "5 less than twice 10" is 15, and only 2n − 5 gives 15. A ten-second test beats a guess every time.',
      table: { head: ['n', '2n + 1', '2(n + 1)'], rows: [['1', '3', '4'], ['2', '5', '6'], ['3', '7', '8']], mark: 1, note: 'One small table settles whether two expressions really are the same.' },
    },
    {
      kind: 'trap',
      head: 'Trap: 2n − 5 is not 5 − 2n',
      body: 'Subtraction order matters — the two expressions give different answers for almost every n. "5 less than twice n" means twice n comes FIRST, then 5 comes off: 2n − 5. Read "less than" as a flip signal.',
      compare: { cols: [{ title: '2n − 5', tex: '\\text{at } n = 4 : 3', lines: ['Take 5 off double n', 'What the words mean'], tone: 'ok' }, { title: '5 − 2n', tex: '\\text{at } n = 4 : -3', lines: ['Take double n off 5', 'A different rule'], tone: 'bad' }], note: 'Subtraction is not reversible. Test with a number and the two split apart.' },
      art: numberLine(-6, 10, [{ at: 3, label: '2n − 5 at n = 4', color: EMR }, { at: -3, label: '5 − 2n at n = 4', color: ROSE }], { title: 'Test it with n = 4', caption: 'One gives 3, the other gives −3. Order of subtraction changes everything.' }),
      why: 'Subtraction cannot swap order: 7 − 3 is 4 but 3 − 7 is −4. Swapping the order gives the opposite of the answer. So 5 − 2n is always exactly the negative of 2n − 5, and they only agree when both are zero.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two mystery boxes',
      body: 'If x = 3 and y = 4, evaluate x² + 2y. Which part do you compute first, and why?',
      art: machine('x = 3, y = 4', 'x² + 2y', '17', { title: 'Two letters, one rule', caption: 'Substitute both values and the expression collapses to a single number: 9 + 8 = 17.' }),
      steps: { steps: [{ tex: 'x^2 + 2y \\to 3^2 + 2(4)', text: 'Replace both letters at once: x with 3 and y with 4. The exponent stays on the 3 only, and 2y becomes 2 times 4, so write it with parentheses.' }, { tex: '3^2 = 9', text: 'Exponents come first in the order of operations. 3 squared means 3 times 3, which is 9. It does not mean 3 times 2.' }, { tex: '2(4) = 8', text: 'Next do the multiplication, 2 times 4, which is 8. Multiplication is done before any adding.' }, { tex: '9 + 8 = 17', text: 'Last, add the two results. Addition is done last because it is the lowest-priority step in the order of operations.' }], answer: '17' },
    },
    {
      kind: 'summary',
      head: 'You speak algebra now',
      body: 'A variable is a mystery box for an unknown number. Words translate to symbols — and "less than" flips the order. To evaluate, substitute the number and compute; to simplify, combine only matching terms.',
      art: flow([{ label: 'Translate the words' }, { label: 'Substitute the value' }, { label: 'Compute in order' }], { title: 'Three moves, every expression' }),
    },
  ],

  // ---------------- A1-2 — Solving equations I: one- & two-step ----------------
  'A1-2': [
    {
      kind: 'objective',
      head: 'Crack equations by undoing them',
      body: 'Today you solve equations like x + 9 = 15 and 8w + 20 = 68. The big idea is a balance scale: both sides weigh the same. You will undo operations, in reverse, until the mystery number stands alone.',
      art: scale([[{ t: 'x', w: 2 }, { t: '9', w: 3, off: true }]], [[{ t: '6', w: 2 }, { t: '9', w: 3, off: true }]], { title: 'x + 9 = 15', note: 'take 9 off both sides: x = 6', caption: 'The 15 is a 6 and a 9. Remove a 9 from each side and it still balances.', alt: 'A level scale with x and 9 on the left and 6 and 9 on the right, with the 9 crossed off both sides' }),
    },
    {
      kind: 'concept',
      head: 'An equation is a balance scale',
      body: 'The equals sign says both sides weigh exactly the same. Whatever you do to one side, you MUST do to the other, or the scale tips and the equation breaks. That one rule powers everything in this unit.',
      formula: { tex: '\\text{left} = \\text{right}', note: 'The equals sign is a promise that both sides weigh the same.', parts: [{ sym: '=', means: 'a promise of equal weight, not an instruction', tone: 'accent' }, { sym: '\\text{both sides}', means: 'whatever you do to one, do to the other', tone: 'ok' }] },
      art: scale([[{ t: 'x' }, { t: 'x' }, { t: 'x' }, { t: 'x' }]], [[{ t: '7', color: EMR }, { t: '7', color: EMR }, { t: '7', color: EMR }, { t: '7', color: EMR }]], { title: '4x = 28', note: 'split both sides into 4: x = 7', caption: 'Four x blocks weigh the same as four 7s, so each x weighs 7.', alt: 'A level scale with four x blocks on the left and four 7 blocks on the right' }),
      why: 'Picture two pans holding equal weight. Put a 2 kg block on one pan only and it drops. Put a 2 kg block on both pans and they still match. That is why every move on an equation has to be done to both sides, and it is what makes each solving step safe.',
    },
    {
      kind: 'concept',
      head: 'Undo with opposites',
      body: 'Every operation has an undo button. Addition undoes subtraction, and division undoes multiplication. If x + 9 = 15, subtract 9 from both sides and x stands alone.',
      formula: { tex: 'x + a = b \\implies x = b - a', note: 'Every operation has an undo, and you apply it to both sides.', parts: [{ sym: '+ a', means: 'was done to x, so subtract a to undo it', tone: 'accent' }, { sym: '\\text{both sides}', means: 'keeps the scale level while you undo', tone: 'ok' }] },
      art: undoPairs([['+ 9', '− 9'], ['− 4', '+ 4'], ['× 8', '÷ 8'], ['÷ 3', '× 3']], { title: 'Every move has an undo', caption: 'Solving runs the arithmetic backwards, one opposite at a time.', alt: 'Four moves with their undo moves: plus 9 and minus 9, minus 4 and plus 4, times 8 and divide by 8, divide by 3 and times 3' }),
      why: 'An operation and its opposite cancel back to the start: adding 9 then subtracting 9 is adding 0, and multiplying by 4 then dividing by 4 is multiplying by 1. Applying the opposite to the side holding x strips off the wrapper. Doing it to both sides keeps the equation true.',
    },
    {
      kind: 'concept',
      head: 'Two steps? Unwrap backwards',
      body: 'In 8w + 20 = 68, the w got wrapped twice: first times 8, then plus 20. Unwrap like a present, backwards: peel off the +20 first, then the ×8. Last operation on gets undone first.',
      formula: { tex: '\\begin{gathered} 8w + 20 = 68 \\\\ \\implies 8w = 48 \\implies w = 6 \\end{gathered}', note: 'Last wrapped, first unwrapped — like shoes before socks.', parts: [{ sym: '-20 \\text{ first}', means: 'the addition was done last, so undo it first', tone: 'accent' }, { sym: '\\div 8 \\text{ second}', means: 'then undo the multiplication', tone: 'ok' }] },
      art: thereAndBack(['w', '8w', '68'], ['× 8', '+ 20'], ['− 20', '÷ 8'], { title: 'Wrap going right, unwrap going left', note: '68 − 20 = 48, then 48 ÷ 8 = 6', caption: 'Like taking off shoes before socks: the last thing on comes off first.', alt: 'w is multiplied by 8 and then 20 is added to reach 68. Going back, subtract 20 first and then divide by 8 to get w = 6' }),
      why: 'What was done to w is a recipe, so you reverse it from the end. Subtracting 20 gives 48, and dividing by 8 gives 6. If you divided by 8 first, the 20 would be divided too, giving w + 2.5 = 8.5. That still works, but it is messier.',
    },
    {
      kind: 'concept',
      head: 'Always check your answer',
      body: 'Plug your answer back into the ORIGINAL equation. If both sides come out equal, you are right — guaranteed. Checking takes ten seconds and catches almost every slip.',
      steps: { steps: [{ tex: 'x = 4', text: 'Say you solved 3x + 2 = 14 and got x = 4. Treat that as a claim that still needs testing.' }, { tex: '3(4) + 2 = 14', text: 'Put it back into the original equation, not a later line, so that an early slip cannot hide.' }, { tex: '14 = 14 \\checkmark', text: 'Both sides come out equal, so 4 really does make the equation true and the answer is right.' }] },
      why: 'An answer is only a claim that one number makes both sides equal, so the way to test the claim is to try it. Putting 4 into 3x + 2 gives 14, which matches. Use the original equation, not a later line, because a slip in an early line would be copied into every line after it.',
    },
    {
      kind: 'example',
      head: 'One step: x + 9 = 15',
      body: 'x has 9 added to it, and the whole thing equals 15. What single move frees x, and why is it allowed?',
      art: scale([[{ t: 'x', w: 2 }, { t: '9', w: 3, off: true }]], [[{ t: '6', w: 2 }, { t: '9', w: 3, off: true }]], { title: 'Subtract 9 from both sides', note: 'x = 6', alt: 'A level scale: x and 9 on the left, 6 and 9 on the right, with both 9s crossed off' }),
      steps: { steps: [{ tex: 'x + 9 = 15', text: 'Spot what was done to x: 9 was added. The opposite of adding 9 is subtracting 9, because +9 and −9 cancel to zero.' }, { tex: 'x + 9 - 9 = 15 - 9', text: 'Subtract 9 from BOTH sides. This is the subtraction property of equality: doing the same thing to both sides keeps the scale level.' }, { tex: 'x = 6', text: 'Simplify each side. On the left 9 − 9 is 0, so only x remains. On the right 15 − 9 is 6.' }, { tex: '6 + 9 = 15 \\checkmark', text: 'Check in the original equation. 6 plus 9 is 15, which matches the right side, so x = 6 is correct.' }], answer: 'x = 6' },
    },
    {
      kind: 'example',
      head: 'One step: 4x = 28',
      body: '4x means 4 times x, and it equals 28. What is the undo move for multiplying, and why does it keep the equation true?',
      art: scale([[{ t: 'x', color: AMB }, { t: 'x' }, { t: 'x' }, { t: 'x' }]], [[{ t: '7', color: AMB }, { t: '7', color: EMR }, { t: '7', color: EMR }, { t: '7', color: EMR }]], { title: 'Divide both sides by 4', note: 'one share of each side: x = 7', alt: 'A level scale with four x blocks and four 7 blocks. One x and one 7 are highlighted as equal shares' }),
      steps: { steps: [{ tex: '4x = 28', text: 'The operation done to x is multiplication by 4, so the undo move is division. Dividing by 4 cancels multiplying by 4.' }, { tex: '\\tfrac{4x}{4} = \\tfrac{28}{4}', text: 'Divide BOTH sides by 4. By the division property of equality, equal amounts stay equal when you divide them by the same nonzero number.' }, { tex: 'x = 7', text: 'On the left 4 over 4 is 1, leaving 1x, which is just x. On the right 28 divided by 4 is 7.' }, { tex: '4(7) = 28 \\checkmark', text: 'Check in the original: 4 times 7 is 28, the same as the right side. So x = 7 works.' }], answer: 'x = 7' },
    },
    {
      kind: 'example',
      head: 'A negative answer: x + 9 = 4',
      body: 'Solve x + 9 = 4. The right side is smaller than 9, so what should you expect about the answer?',
      art: walk(-8, 6, 4, [{ by: -9 }], { title: '4 − 9 walks past zero', caption: 'Taking away more than you started with lands you on the left of zero.' }),
      steps: { steps: [{ tex: 'x + 9 = 4', text: 'Nine is added to x, so subtract 9 to undo it. Since 4 is smaller than 9, expect the answer to land below zero.' }, { tex: 'x + 9 - 9 = 4 - 9', text: 'Subtract 9 from both sides. Doing it to only one side would make the two sides unequal and break the equation.' }, { tex: 'x = 4 - 9 = -5', text: 'Compute 4 − 9 by starting at 4 and walking 9 steps left. Four steps reach zero and five more pass it, landing on −5.' }, { tex: '-5 + 9 = 4 \\checkmark', text: 'Check in the original equation. −5 plus 9 is 4, which matches, so the negative answer is right.' }], answer: 'x = -5' },
    },
    {
      kind: 'example',
      head: 'A negative coefficient: −4x = 20',
      body: 'The x is multiplied by −4. Which number do you divide by, and what sign does the answer get?',
      art: signGrid({ op: '÷', mark: '+−', title: 'Positive ÷ negative = negative', caption: 'The signs differ, so the answer comes out below zero.' }),
      steps: { steps: [{ tex: '-4x = 20', text: 'The x is multiplied by −4, so divide to undo it. The minus sign belongs to the 4, so you divide by −4, not by 4.' }, { tex: '\\tfrac{-4x}{-4} = \\tfrac{20}{-4}', text: 'Divide BOTH sides by −4, which keeps the balance. On the left −4 over −4 is 1, so only x is left.' }, { tex: 'x = 20 \\div (-4) = -5', text: 'Different signs divide to a negative. You can see why: −5 times −4 is positive 20, so 20 divided by −4 has to be −5.' }, { tex: '-4(-5) = 20 \\checkmark', text: 'Check in the original equation. Negative times negative is positive, so −4 times −5 is 20, matching the right side.' }], answer: 'x = -5' },
    },
    {
      kind: 'example',
      head: 'Subtracting a negative: x − (−3) = 10',
      body: 'There are two minus signs in a row. How do you simplify them, and why, before you solve?',
      art: walk(-2, 12, 7, [{ by: 3, label: '−(−3) means +3' }], { title: 'Two minuses turn into a plus', caption: 'Take away a debt and you are better off. Subtracting a negative walks right.' }),
      steps: { steps: [{ tex: 'x - (-3) = x + 3', text: 'Rewrite the double sign. Subtracting a negative is the same as adding the positive: taking away a debt of 3 leaves you 3 better off.' }, { tex: 'x + 3 = 10', text: 'Now it is an ordinary one-step equation with 3 added to x, and we know how to undo adding.' }, { tex: 'x + 3 - 3 = 10 - 3', text: 'Subtract 3 from both sides. Subtracting is the inverse of adding, and doing it to both sides keeps the scale balanced.' }, { tex: 'x = 7', text: 'Simplify: 10 − 3 is 7. Check in the original: 7 − (−3) = 7 + 3 = 10, which is correct.' }], answer: 'x = 7' },
    },
    {
      kind: 'example',
      head: 'The sneaker fund',
      body: 'You have $20 saved and earn $8 a week, and the sneakers cost $68. How many weeks until you can buy them?',
      steps: { steps: [{ tex: '8w + 20 = 68', text: 'Let w be the number of weeks. Each week adds 8 dollars, so that is 8w, plus the 20 you already have, and the total must equal the 68 price.' }, { tex: '8w + 20 - 20 = 68 - 20 \\;\\Rightarrow\\; 8w = 48', text: 'The last thing done to w was adding 20, so undo it first. Subtract 20 from both sides to keep the balance. 68 − 20 is 48.' }, { tex: '\\tfrac{8w}{8} = \\tfrac{48}{8} \\;\\Rightarrow\\; w = 6', text: 'Now w is multiplied by 8, so divide both sides by 8 (the inverse of multiplying). 48 divided by 8 is 6.' }, { tex: '8(6) + 20 = 48 + 20 = 68 \\checkmark', text: 'Check in the original equation: 8 times 6 is 48, and 48 plus 20 is 68, the price. So 6 weeks is right.' }], answer: 'w = 6 \\text{ weeks}' },
    },
    {
      kind: 'example',
      head: 'Another way: picture the scale',
      body: 'Solve 8w + 20 = 68 by loading a scale instead of pushing symbols. What comes off each pan first, and how do you finish?',
      art: scale([[{ t: '20', w: 3, off: true }], [{ t: 'w' }, { t: 'w' }, { t: 'w' }, { t: 'w' }], [{ t: 'w' }, { t: 'w' }, { t: 'w' }, { t: 'w' }]], [[{ t: '20', w: 3, off: true }], [{ t: '6', color: EMR }, { t: '6', color: EMR }, { t: '6', color: EMR }, { t: '6', color: EMR }], [{ t: '6', color: EMR }, { t: '6', color: EMR }, { t: '6', color: EMR }, { t: '6', color: EMR }]], { title: 'Take 20 off each pan', note: '8w = 48, so each w is 6', caption: 'With the 20s gone, eight boxes balance eight 6s.', alt: 'A level scale with eight w boxes and a 20 on the left, eight 6s and a 20 on the right, both 20s crossed off' }),
      steps: { steps: [{ tex: '8w + 20 = 68', text: 'Picture 8 identical boxes and a 20-gram weight on one pan, balancing 68 grams on the other. The equals sign says the two pans weigh the same.' }, { tex: '8w = 48', text: 'Lift 20 grams off EACH pan. Removing the same weight from both sides keeps the scale level, and now 8 boxes alone balance 48 grams.' }, { tex: 'w = 6', text: 'Split each pan into 8 equal shares. One box balances one share, and 48 grams cut into 8 equal shares is 6 grams each, so each box weighs 6.' }], answer: 'w = 6' },
    },
    {
      kind: 'example',
      head: 'Splitting the pizza bill',
      body: 'Four friends split a pizza bill equally and each pays $7. What was the whole bill?',
      steps: { steps: [{ tex: '\\tfrac{b}{4} = 7', text: 'Let b be the whole bill. Splitting it among 4 friends is dividing by 4, and each share is 7 dollars.' }, { tex: '4 \\cdot \\tfrac{b}{4} = 4 \\cdot 7', text: 'Multiplication undoes division, so multiply BOTH sides by 4. Doing the same to both sides keeps the equation balanced.' }, { tex: 'b = 28', text: 'On the left, 4 times b over 4 cancels to b. On the right, 4 times 7 is 28.' }, { tex: '28 \\div 4 = 7 \\checkmark', text: 'Check against the story: splitting 28 dollars four ways gives 7 dollars each, which is what each friend paid.' }], answer: 'b = 28' },
    },
    {
      kind: 'example',
      head: 'Concert tickets plus fees',
      body: 'Two tickets plus a $6 fee cost $96 in all. What does one ticket cost?',
      steps: { steps: [{ tex: '2t + 6 = 96', text: 'Let t be the price of one ticket. Two tickets cost 2t, and the one-time fee of 6 is added on, so the total equation is 2t + 6 = 96.' }, { tex: '2t + 6 - 6 = 96 - 6 \\;\\Rightarrow\\; 2t = 90', text: 'The fee was added last, so it is undone first. Subtract 6 from both sides to keep the balance. 96 − 6 is 90.' }, { tex: '\\tfrac{2t}{2} = \\tfrac{90}{2} \\;\\Rightarrow\\; t = 45', text: 'Now t is multiplied by 2, so divide both sides by 2, the inverse operation. 90 divided by 2 is 45.' }, { tex: '2(45) + 6 = 96 \\checkmark', text: 'Check in the original equation: 2 times 45 is 90, plus 6 is 96. So each ticket costs 45 dollars.' }], answer: 't = 45' },
    },
    {
      kind: 'example',
      head: 'Another way: rewind the story',
      body: 'Solve 2t + 6 = 96 by playing the story backwards. What happened to t, and in what order?',
      art: thereAndBack(['t', '2t', '96'], ['× 2', '+ 6'], ['− 6', '÷ 2'], { title: 'Play the story backwards', note: '96 − 6 = 90, then 90 ÷ 2 = 45', caption: 'Undo the last move first.', alt: 't is doubled and then 6 is added to reach 96. Going back, subtract 6 and then divide by 2 to get 45' }),
      steps: { steps: [{ tex: 't \\to 2t \\to 2t + 6 = 96', text: 'List what was done to t, in order: double it, then add 6, and the result is 96. Writing the order down tells you which moves to reverse.' }, { tex: '96 - 6 = 90', text: 'Rewind the LAST move first. It added 6, so take 6 away. Last done, first undone, just like taking off shoes before socks.' }, { tex: '90 \\div 2 = 45', text: 'Now rewind the doubling by halving. 90 divided by 2 is 45. These are the very same moves as subtracting 6 and dividing by 2 on both sides of the equation.' }], answer: 't = 45' },
    },
    {
      kind: 'protip',
      head: 'Write both sides every line',
      body: 'Do one move per line and write BOTH sides each time: 8w + 20 = 68, then 8w = 48, then w = 6. Neat lines make mistakes easy to spot — and easy to fix before they snowball.',
      art: ladder([{ eq: '8w + 20 = 68', say: 'the equation' }, { eq: '8w = 48', say: '− 20 on both sides' }, { eq: 'w = 6', say: '÷ 8 on both sides' }], { title: 'One move per line', caption: 'Writing only one side is how a step goes missing.', alt: 'Three lines of work: 8w + 20 = 68, then 8w = 48, then w = 6' }),
    },
    {
      kind: 'trap',
      head: 'Trap: undoing in the wrong order',
      body: 'In 3x + 2 = 14, dividing by 3 first means you must divide the 2 as well, and that makes messy fractions. Undo the + 2 first: 3x = 12, then x = 4. Peel off the OUTSIDE wrapper first.',
      compare: { cols: [{ title: 'Subtract first', tex: '3x + 2 = 14', lines: ['3x = 12, then x = 4', 'Correct'], tone: 'ok' }, { title: 'Divide only the 3x', tex: 'x + 2 = \\tfrac{14}{3}', lines: ['The 2 was not divided', 'Breaks the equation'], tone: 'bad' }], note: 'Undo the outermost operation first, working inwards.' },
      art: ways([{ name: 'Subtract 2 first', rows: ['3x + 2 = 14', '3x = 12', 'x = 4'], end: 'clean' }, { name: 'Divide by 3 first', rows: ['3x + 2 = 14', 'x + 2/3 = 14/3', 'x = 12/3 = 4'], end: 'right, but messy' }], { title: 'Two orders, one is easier', alt: 'Two solutions of 3x + 2 = 14. Subtracting 2 first gives 3x = 12 and x = 4. Dividing by 3 first gives x + 2/3 = 14/3, which is messier' }),
      why: 'Dividing the whole left side by 3 means dividing every term, so 3x + 2 becomes x + 2/3, not x + 2. Subtracting first removes the loose 2, so the division only has to touch the 3x. Both roads reach the same answer, but only one stays clean.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: a backwards two-step',
      body: 'Solve x ÷ 3 − 2 = 4. Which operation was done last, and so gets undone first?',
      art: thereAndBack(['x', 'x÷3', '4'], ['÷ 3', '− 2'], ['+ 2', '× 3'], { title: 'Unwrap in reverse order', note: '4 + 2 = 6, then 6 × 3 = 18', alt: 'x is divided by 3 and then 2 is subtracted to reach 4. Going back, add 2 and then multiply by 3 to get 18' }),
      steps: { steps: [{ tex: '\\tfrac{x}{3} - 2 = 4', text: 'First x was divided by 3, then 2 was subtracted. The subtraction was done last, so it is the outer wrapper and comes off first.' }, { tex: '\\tfrac{x}{3} - 2 + 2 = 4 + 2 \\;\\Rightarrow\\; \\tfrac{x}{3} = 6', text: 'Add 2 to both sides, the inverse of subtracting 2. Adding the same amount to both sides keeps the equation balanced.' }, { tex: '3 \\cdot \\tfrac{x}{3} = 3 \\cdot 6 \\;\\Rightarrow\\; x = 18', text: 'Now x is divided by 3, so multiply both sides by 3. The 3s cancel on the left, and 3 times 6 is 18.' }, { tex: '\\tfrac{18}{3} - 2 = 6 - 2 = 4 \\checkmark', text: 'Check in the original equation: 18 divided by 3 is 6, and 6 minus 2 is 4, which matches the right side.' }], answer: 'x = 18' },
    },
    {
      kind: 'summary',
      head: 'Balance, undo, check',
      body: 'An equation is a balance scale, so every move hits both sides. Undo operations in reverse order: plus and minus first, then times and divide. Finish by checking your answer in the original equation.',
      art: balance('x', '5', { title: 'What winning looks like', note: 'x alone, its value opposite' }),
    },
  ],

  // ---------------- A1-3 — Solving equations II: multi-step & both sides ----------------
  'A1-3': [
    {
      kind: 'objective',
      head: 'Bigger equations, same balance',
      body: 'Today you tackle equations with parentheses, extra terms, and x on BOTH sides. Nothing new is scary here: you tidy each side first, then use the same balance-scale moves you already know.',
      art: balance('5(x − 1) − 2x', '2x + 7', { title: 'Messy, but still just a scale', note: 'Tidy each side, then move the x terms together', caption: 'Nothing new is happening. There is simply more to tidy before the undoing starts.' }),
    },
    {
      kind: 'concept',
      head: 'Distribute: snacks for everyone',
      body: 'In 3(x + 2), the 3 is handing out snacks: EVERYONE inside the parentheses gets one. So 3(x + 2) = 3x + 6. Skip someone inside and the whole equation goes wrong.',
      formula: { tex: 'a(b + c) = ab + ac', note: 'The number outside visits every term inside. Miss one and it breaks.', parts: [{ sym: 'a', means: 'the number outside that gets shared around', tone: 'accent' }, { sym: 'b + c', means: 'each term inside gets its own copy of a', tone: 'ok' }] },
      art: areaModel([{ label: 'x', w: 2 }, { label: '2', w: 1 }], [{ label: '3', h: 1 }], [['3x', '6']], { title: '3(x + 2) = 3x + 6', total: 'Everyone inside gets a 3', caption: 'The 3 outside visits both terms inside. Miss one and the whole equation breaks.' }),
      why: 'Picture a rectangle 3 tall and (x + 2) wide. Its area is 3 times the whole width. You can also cut it into an x-piece and a 2-piece and add their areas: 3x + 6. It is the same rectangle, so the areas agree. Try x = 1: 3(3) = 9 and 3 + 6 = 9.',
    },
    {
      kind: 'concept',
      head: 'Tidy each side first',
      body: 'Before solving, combine like terms on each side. 5x − 5 − 2x is really 3x − 5. A tidy equation is a short equation — clean up first and the solving part gets easy.',
      formula: { tex: '\\text{distribute} \\to \\text{combine} \\to \\text{solve}', note: 'Clean up each side before you start moving things across.', parts: [{ sym: '\\text{distribute}', means: 'clear any parentheses first', tone: 'accent' }, { sym: '\\text{combine}', means: 'gather like terms on each side separately', tone: 'ok' }] },
      art: tileRows([{ say: 'before', tiles: [{ t: 'x' }, { t: 'x' }, { t: 'x' }, { t: 'x', off: true }, { t: 'x', off: true }, { t: '−5', w: 1.4, color: AMB }], sym: '' }, { say: 'after', tiles: [{ t: 'x', color: EMR }, { t: 'x', color: EMR }, { t: 'x', color: EMR }, { t: '−5', w: 1.4, color: AMB }], sym: '', color: EMR }], { title: '5x − 5 − 2x', note: '= 3x − 5', caption: 'Taking away 2x crosses out two of the five x blocks. The −5 has no x, so it stays.', alt: 'Five x tiles and a minus 5 tile. Two x tiles are crossed out, leaving three x tiles and the minus 5' }),
      why: 'Like terms are the same kind of block, so 5x and −2x merge into 3x without changing the value, just as 5 apples minus 2 apples leaves 3 apples. Fewer terms means fewer places to slip. Test it with x = 1. The long version gives 5 − 5 − 2 = −2, and the short one gives 3 − 5 = −2.',
    },
    {
      kind: 'concept',
      head: 'Get the x terms on one team',
      body: 'When x appears on both sides, like 5x = 2x + 12, move all the x-terms to one side. Subtract 2x from both sides: 3x = 12. One team of x on the left, plain numbers on the right.',
      formula: { tex: '\\begin{gathered} 5x = 2x + 12 \\\\ \\implies 3x = 12 \\implies x = 4 \\end{gathered}', note: 'Subtract the smaller x-term from both sides to gather them.', parts: [{ sym: '2x', means: 'the smaller x-term, easiest to move across', tone: 'accent' }, { sym: '\\text{both sides}', means: 'keeps the equation true while you gather', tone: 'ok' }] },
      art: scale([[{ t: 'x', off: true }, { t: 'x', off: true }, { t: 'x' }, { t: 'x' }, { t: 'x' }]], [[{ t: 'x', off: true }, { t: 'x', off: true }, { t: '12', w: 2.4, color: EMR }]], { title: '5x = 2x + 12', note: 'take 2x off both sides: 3x = 12', caption: 'Now x is on one pan only, and three x blocks balance 12.', alt: 'A level scale with five x blocks on the left and two x blocks and a 12 on the right, with two x blocks crossed off each side' }),
      why: 'Subtracting 2x from both sides is allowed because it is the same move on both pans of the scale. It is needed because you cannot count the x\'s while they sit in two places. Check with x = 4: 5x is 20, and 2x + 12 is also 20.',
    },
    {
      kind: 'concept',
      head: 'Then finish like before',
      body: 'After distributing, tidying, and teaming up the x-terms, you are left with a plain two-step equation. Undo the plus or minus, then the times or divide. Same balance scale, same moves.',
      art: ladder([{ eq: '5(x − 1) − 2x = 2x + 7', say: 'start here' }, { eq: '5x − 5 − 2x = 2x + 7', say: 'distribute the 5' }, { eq: '3x − 5 = 2x + 7', say: 'combine 5x and −2x' }, { eq: 'x − 5 = 7', say: '− 2x on both sides' }, { eq: 'x = 12', say: '+ 5 on both sides' }], { alt: 'A full solution, line by line, from 5(x − 1) − 2x = 2x + 7 down to x = 12' }),
      why: 'Each tidying step gives a simpler equation with the same solution, so the last line answers the first. Sometimes every x cancels. 2x + 1 = 2x + 5 leaves 1 = 5, which is false, so there is no solution. 2x + 6 = 2(x + 3) leaves 6 = 6, which is always true, so every number works.',
    },
    {
      kind: 'concept',
      head: 'A minus out front flips EVERY sign',
      body: 'When the number outside the bracket is negative, it visits every term inside and flips each one. −2(x − 5) becomes −2x + 10. The second sign flips too, which is the piece people drop.',
      art: areaModel([{ label: 'x', w: 2 }, { label: '−5', w: 1 }], [{ label: '−2', h: 1 }], [['−2x', '+10']], { title: '−2(x − 5) = −2x + 10', total: 'Both pieces change sign', caption: 'Negative times negative gives the +10. Every piece inside gets visited.' }),
      formula: { tex: '-a(b - c) = -ab + ac', note: 'The minus reaches both terms, and the second one flips to a plus.', parts: [{ sym: '-ab', means: 'negative times positive stays negative', tone: 'accent' }, { sym: '+ac', means: 'negative times negative turns positive', tone: 'ok' }] },
      why: 'A negative outside the bracket means the opposite of each piece inside. Test x = 6: −2(6 − 5) = −2, and −2x + 10 = −12 + 10 = −2, so they agree. The +10 appears because −2 times −5 is positive: a negative times a negative turns positive.',
    },
    {
      kind: 'example',
      head: 'Distribute the minus: −2(x − 5) = 4',
      body: 'The −2 sits outside a bracket. How do you clear the bracket, and what happens to each sign inside it?',
      art: ladder([{ eq: '−2(x − 5) = 4', say: 'start here' }, { eq: '−2x + 10 = 4', say: '−2 times each term' }, { eq: '−2x = −6', say: '− 10 on both sides' }, { eq: 'x = 3', say: '÷ (−2) on both sides' }], { title: 'Both signs change in the bracket', caption: 'The −5 becomes + 10, because negative times negative is positive.', alt: 'The solution of −2(x − 5) = 4, line by line, down to x = 3' }),
      steps: { steps: [{ tex: '-2(x - 5) = -2x + 10', text: 'Use the distributive property: the −2 multiplies EACH term in the bracket. −2 times x is −2x, and −2 times −5 is +10, because two negatives multiply to a positive.' }, { tex: '-2x + 10 - 10 = 4 - 10 \\;\\Rightarrow\\; -2x = -6', text: 'Subtract 10 from both sides to undo the +10 and keep the balance. On the right, 4 − 10 is −6.' }, { tex: '\\tfrac{-2x}{-2} = \\tfrac{-6}{-2} \\;\\Rightarrow\\; x = 3', text: 'x is multiplied by −2, so divide both sides by −2. The signs are the same, so the answer is positive: −6 divided by −2 is 3.' }, { tex: '-2(3 - 5) = -2(-2) = 4 \\checkmark', text: 'Check in the original equation: 3 − 5 is −2, and −2 times −2 is 4, which matches the right side.' }], answer: 'x = 3' },
    },
    {
      kind: 'example',
      head: 'A negative solution: 3x + 14 = 2',
      body: 'The right side is smaller than the 14 that was added. What do you expect the answer to look like, and how do you find it?',
      art: walk(-16, 4, 2, [{ by: -14 }], { title: '2 − 14 lands well below zero', caption: 'The right side goes negative first, and the answer follows it down.' }),
      steps: { steps: [{ tex: '3x + 14 - 14 = 2 - 14', text: 'The last operation on x was adding 14, so undo it first by subtracting 14 from both sides. The same amount comes off both sides, so the balance holds.' }, { tex: '3x = -12', text: 'Work out 2 − 14 by walking 14 steps left from 2. Two steps reach zero and twelve more reach −12.' }, { tex: '\\tfrac{3x}{3} = \\tfrac{-12}{3} \\;\\Rightarrow\\; x = -4', text: 'Divide both sides by 3, the inverse of multiplying by 3. Different signs divide to a negative, so the answer is −4.' }, { tex: '3(-4) + 14 = -12 + 14 = 2 \\checkmark', text: 'Check in the original equation: 3 times −4 is −12, and −12 plus 14 is 2, which matches.' }], answer: 'x = -4' },
    },
    {
      kind: 'example',
      head: 'Distribute first: 3(x + 2) = 21',
      body: 'The 3 multiplies a whole bracket. Which move clears the bracket, and what is left to solve afterwards?',
      art: areaModel([{ label: 'x', w: 2 }, { label: '2', w: 1 }], [{ label: '3', h: 1 }], [['3x', '6']], { title: '3x + 6 = 21', total: 'so 3x = 15 and x = 5' }),
      steps: { steps: [{ tex: '3(x + 2) = 3x + 6', text: 'Clear the bracket with the distributive property. The 3 multiplies both terms inside: 3 times x is 3x, and 3 times 2 is 6.' }, { tex: '3x + 6 - 6 = 21 - 6 \\;\\Rightarrow\\; 3x = 15', text: 'Now it is a two-step equation. Undo the +6 first by subtracting 6 from both sides, which keeps the scale balanced.' }, { tex: '\\tfrac{3x}{3} = \\tfrac{15}{3} \\;\\Rightarrow\\; x = 5', text: 'Then x is multiplied by 3, so divide both sides by 3. Fifteen divided by 3 is 5.' }, { tex: '3(5 + 2) = 3(7) = 21 \\checkmark', text: 'Check in the original equation: 5 plus 2 is 7, and 3 times 7 is 21. It matches, so x = 5.' }], answer: 'x = 5' },
    },
    {
      kind: 'example',
      head: 'Another way: divide first',
      body: 'You do not have to distribute in 3(x + 2) = 21. What can you do to the whole bracket instead, and when does it work well?',
      steps: { steps: [{ tex: '3(x + 2) = 21', text: 'Notice the bracket is one chunk multiplied by 3. The last thing done to the chunk x + 2 was multiplying, so division is the first undo move.' }, { tex: '\\tfrac{3(x + 2)}{3} = \\tfrac{21}{3} \\;\\Rightarrow\\; x + 2 = 7', text: 'Divide BOTH sides by 3. On the left the 3s cancel and leave the bracket, and on the right 21 divided by 3 is 7. This is neat here because 3 goes into 21 evenly.' }, { tex: 'x + 2 - 2 = 7 - 2 \\;\\Rightarrow\\; x = 5', text: 'Subtract 2 from both sides to undo the added 2. You get the same answer as distributing, which shows both roads are legal.' }], answer: 'x = 5' },
    },
    {
      kind: 'example',
      head: 'Both sides: 7x − 4 = 3x + 16',
      body: 'There is an x on each side. How do you gather the x-terms on one side, and which one should you move?',
      steps: { steps: [{ tex: '7x - 3x - 4 = 3x - 3x + 16 \\;\\Rightarrow\\; 4x - 4 = 16', text: 'Subtract 3x from BOTH sides. Choosing the smaller x-term keeps the leftover x positive. 7x − 3x is 4x, and 3x − 3x is 0.' }, { tex: '4x - 4 + 4 = 16 + 4 \\;\\Rightarrow\\; 4x = 20', text: 'Now it is an ordinary two-step equation. Add 4 to both sides to undo the −4. 16 plus 4 is 20.' }, { tex: '\\tfrac{4x}{4} = \\tfrac{20}{4} \\;\\Rightarrow\\; x = 5', text: 'x is multiplied by 4, so divide both sides by 4, the inverse operation. Twenty divided by 4 is 5.' }, { tex: '7(5) - 4 = 31 \\;\\text{and}\\; 3(5) + 16 = 31 \\checkmark', text: 'Check in the original equation, working out both sides. The left gives 35 − 4 = 31 and the right gives 15 + 16 = 31, so they match.' }], answer: 'x = 5' },
    },
    {
      kind: 'example',
      head: 'The phone plan showdown',
      body: 'Plan A is $12 plus $0.10 a minute. Plan B is $0.30 a minute with no fee. After how many minutes do the two plans cost the same?',
      steps: { steps: [{ tex: '12 + 0.10m = 0.30m', text: 'Write each plan as an expression in m, the minutes: plan A is 12 + 0.10m and plan B is 0.30m. They cost the same when the expressions are equal.' }, { tex: '12 + 0.10m - 0.10m = 0.30m - 0.10m \\;\\Rightarrow\\; 12 = 0.20m', text: 'm is on both sides, so subtract 0.10m from both sides to gather it. We take the smaller m-term so the leftover stays positive. 0.30 − 0.10 is 0.20.' }, { tex: '\\tfrac{12}{0.20} = \\tfrac{0.20m}{0.20} \\;\\Rightarrow\\; m = 60', text: 'Divide both sides by 0.20 to undo the multiplying. Dividing by 0.20 is the same as multiplying by 5, and 12 times 5 is 60.' }, { tex: '12 + 0.10(60) = 18 \\;\\text{and}\\; 0.30(60) = 18 \\checkmark', text: 'Check both plans at 60 minutes. Plan A costs 12 + 6 = 18 dollars and plan B costs 18 dollars, so they tie.' }], answer: 'm = 60 \\text{ minutes}' },
    },
    {
      kind: 'example',
      head: 'Another way: race with a head start',
      body: 'See the same phone plans as a race. Plan A starts with a $12 head start, so how quickly does plan B catch up?',
      art: graph({ x: [0, 90], y: [0, 30], xStep: 15, yStep: 5, xLabel: 'minutes', yLabel: '$', lines: [{ m: 0.1, b: 12, label: 'plan A', color: SKY, tag: [66, 15.6] }, { m: 0.3, b: 0, label: 'plan B', color: ROSE, tag: [71, 26.5], end: true }], points: [{ p: [60, 18], label: 'tie at 60 minutes', on: 'nw' }], title: 'A head start against a faster rate', caption: 'Plan A starts $12 ahead, but plan B climbs faster and catches up at 60 minutes.', alt: 'Two cost lines. Plan A starts at 12 dollars and climbs slowly, plan B starts at 0 and climbs faster, and they meet at 60 minutes and 18 dollars' }),
      steps: { steps: [{ tex: '\\text{gap at } 0 \\text{ min} = 12 - 0 = 12', text: 'At 0 minutes plan A already costs 12 and plan B costs 0, so A is 12 dollars higher. That gap is what plan B has to close.' }, { tex: '0.30 - 0.10 = 0.20 \\text{ per minute}', text: 'Each minute plan B adds 30 cents and plan A adds 10 cents, so the gap shrinks by 20 cents a minute. This is the same subtraction as taking 0.10m from both sides.' }, { tex: '\\tfrac{12}{0.20} = 60', text: 'The number of minutes is the gap divided by how fast it shrinks. 12 divided by 0.20 is 60, the same answer as the equation gave, because it is the same calculation.' }], answer: '60 \\text{ minutes}' },
    },
    {
      kind: 'example',
      head: 'Party planning on a budget',
      body: 'A party room costs $40 plus $6 per guest, and your budget is $100. How many guests can you invite?',
      art: balance('6g + 40', '100', { title: 'Guests at $6, plus a $40 room', note: '6g = 60, so g = 10', caption: 'Take the 40 room fee off both pans, then split what is left into 6 equal shares.' }),
      steps: { steps: [{ tex: '40 + 6g = 100', text: 'Let g be the number of guests. Each guest costs 6 dollars, so 6g, plus the 40 room fee, must equal the 100 budget.' }, { tex: '40 + 6g - 40 = 100 - 40 \\;\\Rightarrow\\; 6g = 60', text: 'Undo the added room fee first by subtracting 40 from both sides, keeping the equation balanced. 100 − 40 is 60.' }, { tex: '\\tfrac{6g}{6} = \\tfrac{60}{6} \\;\\Rightarrow\\; g = 10', text: 'g is multiplied by 6, so divide both sides by 6, the inverse operation. Sixty divided by 6 is 10.' }, { tex: '40 + 6(10) = 40 + 60 = 100 \\checkmark', text: 'Check in the original equation: 6 times 10 is 60, plus 40 is 100, exactly the budget. So 10 guests fit.' }], answer: 'g = 10 \\text{ guests}' },
    },
    {
      kind: 'example',
      head: 'The full cleanup: 5(x − 1) − 2x = 2x + 7',
      body: 'This one has a bracket, like terms, and x on both sides. In what order do you tidy it up before solving?',
      steps: { steps: [{ tex: '5(x - 1) = 5x - 5', text: 'Start with the bracket. By the distributive property, 5 multiplies both x and −1, giving 5x − 5.' }, { tex: '5x - 5 - 2x = 3x - 5', text: 'Combine like terms on the left: 5x − 2x is 3x. The −5 has no x, so it stays. The equation is now 3x − 5 = 2x + 7.' }, { tex: '3x - 2x - 5 = 2x - 2x + 7 \\;\\Rightarrow\\; x - 5 = 7', text: 'Gather the x-terms by subtracting 2x from both sides, which keeps the equation true. The x-terms leave one x on the left.' }, { tex: 'x - 5 + 5 = 7 + 5 \\;\\Rightarrow\\; x = 12', text: 'Add 5 to both sides to undo the −5. Seven plus 5 is 12.' }, { tex: '5(11) - 24 = 31 \\;\\text{and}\\; 24 + 7 = 31 \\checkmark', text: 'Check in the original. The left is 5 times 11 minus 24, which is 55 − 24 = 31. The right is 24 + 7 = 31, so they match.' }], answer: 'x = 12' },
    },
    {
      kind: 'protip',
      head: 'Move the smaller x-term',
      body: 'With x on both sides, subtract the SMALLER x-term — in 7x − 4 = 3x + 16, subtract 3x, not 7x. Your x-team stays positive, and positive coefficients mean fewer sign slips.',
      art: ways([{ name: 'Move the 3x', rows: ['7x − 4 = 3x + 16', '4x − 4 = 16', 'x = 5'], end: 'x stays positive' }, { name: 'Move the 7x', rows: ['7x − 4 = 3x + 16', '−4 = −4x + 16', 'x = 5'], end: 'right, more signs' }], { title: 'Both work, one is easier', caption: 'Moving the smaller x-term leaves a positive number of x blocks.', alt: 'Two solutions of 7x − 4 = 3x + 16. Moving 3x leaves 4x, moving 7x leaves −4x' }),
    },
    {
      kind: 'trap',
      head: 'Trap: the forgotten snack',
      body: 'The #1 distributing mistake is turning 2(x + 4) into 2x + 4. The 2 must multiply BOTH terms inside, the x and the 4. That gives 2x + 8. Nobody in the parentheses goes hungry.',
      compare: { cols: [{ title: '2(x + 4)', tex: '= 2x + 8', lines: ['Both terms get a 2', 'Correct'], tone: 'ok' }, { title: '2(x + 4)', tex: '= 2x + 4', lines: ['The 4 was skipped', 'Wrong'], tone: 'bad' }], note: 'If your answer has only one term carrying the 2, you missed a piece.' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '4', w: 1 }], [{ label: '2', h: 1 }], [['2x', '8']], { title: '2(x + 4) is 2x + 8, never 2x + 4', total: 'The 8 is the piece people drop', caption: 'The box has two pieces, so the answer has two terms. A missing piece is a missing term.' }),
      why: 'The 2 outside means two whole copies of the bracket: (x + 4) + (x + 4). That gives two x\'s and two 4s, so 2x + 8. The 4 cannot stay as 4, because there are two of it. Check with x = 1: 2(5) = 10, and 2 + 8 = 10.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: parentheses on both sides',
      body: 'Solve 4(x − 2) = 2(x + 3). There is a bracket on each side, so what do you do first?',
      art: areaModel([{ label: 'x', w: 2 }, { label: '−2', w: 1 }], [{ label: '4', h: 1 }], [['4x', '−8']], { title: 'Distribute each side separately', total: '4(x − 2) = 4x − 8, then gather the x terms', caption: 'The 4 visits both pieces inside, and the second one keeps its minus sign.' }),
      steps: { steps: [{ tex: '4(x - 2) = 4x - 8 \\quad\\text{and}\\quad 2(x + 3) = 2x + 6', text: 'Distribute each side on its own, using the distributive property. The 4 multiplies x and −2, and the 2 multiplies x and 3.' }, { tex: '4x - 2x - 8 = 2x - 2x + 6 \\;\\Rightarrow\\; 2x - 8 = 6', text: 'Subtract 2x from both sides to gather the x-terms. This is the smaller x-term, so the x stays positive.' }, { tex: '2x - 8 + 8 = 6 + 8 \\;\\Rightarrow\\; 2x = 14', text: 'Add 8 to both sides to undo the −8 and keep the scale balanced. Six plus 8 is 14.' }, { tex: '\\tfrac{2x}{2} = \\tfrac{14}{2} \\;\\Rightarrow\\; x = 7', text: 'Divide both sides by 2, because x is multiplied by 2. Fourteen divided by 2 is 7.' }, { tex: '4(5) = 20 \\;\\text{and}\\; 2(10) = 20 \\checkmark', text: 'Check in the original. The left is 4 times (7 − 2), which is 20. The right is 2 times (7 + 3), which is also 20.' }], answer: 'x = 7' },
    },
    {
      kind: 'summary',
      head: 'Tidy, team up, solve',
      body: 'Distribute so everyone inside the parentheses gets their share, and combine like terms on each side. Move all the x-terms to one team. What remains is a two-step equation you already know how to crack.',
      art: flow([{ label: 'Tidy each side' }, { label: 'Team the x terms up' }, { label: 'Solve as a two-step' }], { title: 'Three moves, every time' }),
    },
  ],

  // ---------------- A1-4 — Inequalities ----------------
  'A1-4': [
    {
      kind: 'objective',
      head: 'Inequalities: a range of answers',
      body: 'Today you solve inequalities — math sentences like x > 4 with a whole RANGE of answers. You will translate "at least" and "at most", solve with balance moves, learn the one flip rule, and graph on a number line.',
      art: ray({ lo: 0, hi: 10, at: 4, open: true, dir: 'right', label: 'x > 4', tests: [{ at: 2, ok: false }, { at: 5, ok: true }, { at: 9, ok: true }], title: 'A whole stretch of answers', caption: 'Every number past 4 works, and the arrow says it never stops.', alt: 'A number line with an open dot at 4 and an arrow to the right. 5 and 9 work, 2 fails' }),
    },
    {
      kind: 'concept',
      head: 'Not one answer — a whole crowd',
      body: 'An equation like x + 5 = 9 has one answer. An inequality has a crowd. "You must be at least 13 to sign up" is an inequality, a ≥ 13, and every age from 13 up gets in.',
      art: ray({ lo: 8, hi: 20, step: 2, at: 13, open: false, dir: 'right', label: 'a ≥ 13', tests: [{ at: 11, ok: false, say: '11: no' }, { at: 14, ok: true, say: '14: yes' }, { at: 18, ok: true, say: '18: yes' }], title: 'At least 13 years old', caption: 'A 13-year-old gets in, so 13 itself counts.', alt: 'A number line of ages with a filled dot at 13 and an arrow to the right. 14 and 18 get in, 11 does not' }),
      why: 'An equation pins down a number, but an inequality only gives a boundary and a direction. Everything on that side of the boundary passes the test. For x + 5 > 9, x = 5 gives 10 and x = 100 gives 105, but x = 4 gives exactly 9, which fails. So the answer is a region of the number line.',
    },
    {
      kind: 'concept',
      head: 'Translate the boundary words',
      body: '"At least 13" means 13 or more: a ≥ 13. "At most 40" means 40 or fewer: s ≤ 40. "More than" is >, and "fewer than" is <. They have no equals bar, so the boundary itself is out.',
      formula: { tex: '\\text{at most: } \\le \\qquad \\text{at least: } \\ge', note: 'Four phrases, four symbols, and two of them include the boundary.', parts: [{ sym: '\\le', means: 'at most: the boundary number still counts', tone: 'accent' }, { sym: '<', means: 'fewer than: the boundary itself does not count', tone: 'warn' }] },
      art: fourPhrases({ title: 'Is the 13 itself allowed?', caption: 'Filled dot: 13 counts. Open dot: 13 does not count.', alt: 'Four phrases with symbols and number lines: at least 13, more than 13, at most 13 and fewer than 13' }),
      why: 'The symbol records whether the boundary number itself is allowed. At least 13 lets a 13-year-old in, so the equals bar is needed. More than 13 does not let in a 13-year-old, so the bar is dropped. Ask whether the exact number passes. If yes use ≤ or ≥, and if no use < or >.',
    },
    {
      kind: 'concept',
      head: 'Solve like an equation… almost',
      body: 'Add, subtract, multiply, or divide both sides, exactly like the balance scale. One exception, ever: multiply or divide by a NEGATIVE and the inequality sign flips. Everything else works just like equations.',
      formula: { tex: '\\text{same moves, one extra rule}', note: 'Undo with opposites as usual — but watch for a negative multiplier.', parts: [{ sym: '\\text{opposites}', means: 'add, subtract, multiply, divide as normal', tone: 'accent' }, { sym: '\\text{negative}', means: 'multiplying or dividing by one flips the sign', tone: 'bad' }] },
      art: ladder([{ eq: '2 < 6', say: 'a true fact' }, { eq: '5 < 9', say: '+ 3: still true' }, { eq: '4 < 12', say: '× 2: still true' }, { eq: '−2 > −6', say: '× (−1): it flips', color: ROSE }], { title: 'Do each move to both sides of 2 < 6', caption: 'Only the negative multiplier changed which side is bigger.', alt: 'Starting from 2 < 6, adding 3 gives 5 < 9, multiplying by 2 gives 4 < 12, and multiplying by −1 gives −2 > −6' }),
      why: 'Adding or subtracting the same number slides both sides along the number line together, so their order cannot change. Multiplying by a positive stretches the line without turning it, so the order stays too. Only a negative factor turns the line around, which is why it is the one special case.',
    },
    {
      kind: 'concept',
      head: 'Why negatives flip the sign',
      body: 'Start with a true fact: 2 < 6. Multiply both sides by −1 and you get −2 and −6. Now −2 is the BIGGER one, so −2 > −6. A negative mirrors the number line, so the order turns around.',
      formula: { tex: '2 < 6 \\implies -2 > -6', note: 'Multiplying by a negative mirrors the line, so the order reverses.', parts: [{ sym: '2 < 6', means: 'two sits to the left of six', tone: 'accent' }, { sym: '-2 > -6', means: 'after mirroring, −2 sits to the right of −6', tone: 'bad' }] },
      art: mirror(2, 6, { title: 'Multiplying by −1 mirrors the line', caption: '6 was farthest right. Its mirror image, −6, is farthest left.', alt: 'A number line with 2 and 6 on the right and their mirror images −2 and −6 on the left. 2 < 6 becomes −2 > −6' }),
      why: 'Bigger numbers sit farther right. Multiplying by a negative swaps left and right, so the number that was farther right ends up farther left. Try 1 < 4 with −2: you get −2 and −8, and −2 is farther right, so −2 > −8.',
    },
    {
      kind: 'example',
      head: 'No flip needed: x + 5 > 9',
      body: 'x plus 5 is bigger than 9. How do you free x, and does the inequality sign change?',
      steps: { steps: [{ tex: 'x + 5 > 9', text: 'This works like the equation x + 5 = 9. Five is added to x, so subtract 5 to undo it.' }, { tex: 'x + 5 - 5 > 9 - 5 \\;\\Rightarrow\\; x > 4', text: 'Subtract 5 from both sides. Subtracting the same number from both sides slides them equally along the number line, so their order does not change and the sign stays >.' }, { tex: '5 \\text{ works},\\ \\ 4 \\text{ does not}', text: 'Test numbers. 5 is in the range and gives 10 > 9, which is true. The boundary 4 gives 9 > 9, which is false, so 4 is left out and the dot is open.' }], answer: 'x > 4' },
      art: ray({ lo: 0, hi: 10, at: 4, open: true, dir: 'right', label: 'x > 4', tests: [{ at: 3, ok: false }, { at: 5, ok: true }], alt: 'A number line with an open dot at 4 and an arrow to the right. 5 works and 3 fails' }),
    },
    {
      kind: 'example',
      head: 'The bus rule: at most 40',
      body: 'A school bus holds at most 40 students. How do you write that as an inequality, and does 40 itself count?',
      art: ray({ lo: 0, hi: 50, step: 10, at: 40, open: false, dir: 'left', stop: true, label: 'n ≤ 40', tests: [{ at: 25, ok: true, say: '25 is fine' }, { at: 47, ok: false, say: '47: too many' }], title: '"At most 40" includes 40', caption: 'A full bus is allowed. The 41st rider breaks the rule.', alt: 'A number line from 0 to 50 with a filled dot at 40 and a thick line back to 0' }),
      steps: { steps: [{ tex: 'n = \\text{students on the bus}', text: 'Let n stand for the number of students on the bus. One letter lets a single sentence cover every possible head count.' }, { tex: 'n \\le 40', text: 'At most 40 means 40 is the biggest allowed. The count can be smaller or exactly 40, so use the symbol with the equals bar, which means less than or equal to.' }, { tex: '40 \\le 40 \\;\\text{true} \\quad 41 \\le 40 \\;\\text{false}', text: 'Test the boundary. A full bus of 40 is allowed, so the equals bar is needed. A forty-first student breaks the rule, so 41 is outside the solution.' }], answer: 'n \\le 40' },
    },
    {
      kind: 'example',
      head: 'The flip in action: −3x > 12',
      body: 'The x is multiplied by −3. What do you divide by, and what happens to the inequality sign when you do?',
      art: ray({ lo: -10, hi: 2, step: 2, at: -4, open: true, dir: 'left', label: 'x < −4', tests: [{ at: -6, ok: true }, { at: 0, ok: false }], title: 'Divide by −3 and flip', alt: 'A number line with an open dot at −4 and an arrow to the left. −6 works and 0 fails' }),
      steps: { steps: [{ tex: '-3x > 12', text: 'The x is multiplied by −3, so the undo move is to divide both sides by −3. Dividing by a negative mirrors the number line, which reverses the order of the two sides.' }, { tex: 'x < -4', text: 'So the sign flips from > to <. On the left −3x divided by −3 is x. On the right 12 divided by −3 is −4, because different signs give a negative.' }, { tex: '-3(-5) = 15 > 12 \\checkmark', text: 'Test a number from the answer. −5 is below −4, and −3 times −5 is 15, which is bigger than 12. A number outside, like 0, gives 0 > 12, which is false, so the flip was right.' }], answer: 'x < -4' },
    },
    {
      kind: 'example',
      head: 'Another way: dodge the flip',
      body: 'Solve 5 − 2x ≤ 11 without dividing by a negative. Where can you move the x so that it ends up positive?',
      art: ladder([{ eq: '5 − 2x ≤ 11', say: 'start here' }, { eq: '5 ≤ 11 + 2x', say: '+ 2x on both sides' }, { eq: '−6 ≤ 2x', say: '− 11 on both sides' }, { eq: '−3 ≤ x', say: '÷ 2: no flip' }], { title: 'Make the x term positive first', caption: 'Dividing by positive 2 never flips the sign.', alt: 'The solution of 5 − 2x ≤ 11 by adding 2x first, ending at −3 ≤ x' }),
      steps: { steps: [{ tex: '5 - 2x + 2x \\le 11 + 2x \\;\\Rightarrow\\; 5 \\le 11 + 2x', text: 'Add 2x to both sides. Adding the same amount to both sides never changes the order, so the sign stays. Now the x-term is positive and sits on the right.' }, { tex: '5 - 11 \\le 11 - 11 + 2x \\;\\Rightarrow\\; -6 \\le 2x', text: 'Subtract 11 from both sides to leave the x-term alone. 5 − 11 is −6, and again subtracting does not flip the sign.' }, { tex: '\\tfrac{-6}{2} \\le \\tfrac{2x}{2} \\;\\Rightarrow\\; -3 \\le x', text: 'Divide both sides by positive 2. Dividing by a positive does not flip anything. −6 divided by 2 is −3.' }, { tex: '-3 \\le x \\;\\text{means}\\; x \\ge -3', text: 'Read it from the x side: x is at least −3. Test x = 0: 5 − 0 = 5, which is at most 11, so it works. Test x = −4: 5 + 8 = 13, which is not at most 11, so it fails.' }], answer: 'x \\ge -3' },
    },
    {
      kind: 'example',
      head: 'Two moves, one flip: −2x + 3 ≥ 11',
      body: 'Solve −2x + 3 ≥ 11. There are two moves to make, so which one flips the sign and which does not?',
      art: ray({ lo: -10, hi: 2, step: 2, at: -4, open: false, dir: 'left', label: 'x ≤ −4', tests: [{ at: -6, ok: true }, { at: 0, ok: false }], title: 'Subtract 3, then divide by −2 and flip', caption: 'Only the division by a negative flipped the sign.', alt: 'A number line with a filled dot at −4 and an arrow to the left. −6 works and 0 fails' }),
      steps: { steps: [{ tex: '-2x + 3 - 3 \\ge 11 - 3 \\;\\Rightarrow\\; -2x \\ge 8', text: 'Subtract 3 from both sides to undo the +3. Subtracting only slides both sides along the number line, so the sign stays ≥.' }, { tex: '\\tfrac{-2x}{-2} \\le \\tfrac{8}{-2} \\;\\Rightarrow\\; x \\le -4', text: 'Divide both sides by −2 and FLIP ≥ to ≤. Dividing by a negative mirrors the number line, so the order reverses. 8 divided by −2 is −4.' }, { tex: '-2(-5) + 3 = 13 \\ge 11 \\checkmark', text: 'Test −5, which is in the answer: −2 times −5 is 10, plus 3 is 13, and 13 is at least 11. Test 0, outside the answer: 3 ≥ 11 is false.' }], answer: 'x \\le -4' },
    },
    {
      kind: 'example',
      head: 'The hidden negative: 5 − x < 9',
      body: 'Solve 5 − x < 9. The x has no number in front of it, so is its coefficient really positive?',
      art: ray({ lo: -8, hi: 4, step: 2, at: -4, open: true, dir: 'right', label: 'x > −4', tests: [{ at: -6, ok: false }, { at: 0, ok: true }], title: '−x means −1 times x', caption: 'A lone minus in front of x is a negative number of x, so the sign flips.', alt: 'A number line with an open dot at −4 and an arrow to the right. 0 works and −6 fails' }),
      steps: { steps: [{ tex: '5 - x - 5 < 9 - 5 \\;\\Rightarrow\\; -x < 4', text: 'Subtract 5 from both sides. This only slides both sides along the number line, so there is no flip yet.' }, { tex: '-x = -1 \\cdot x', text: 'A lone minus in front of x means −1 times x, so the coefficient is −1. To free x you have to divide by −1, and dividing by a negative flips the sign.' }, { tex: '\\tfrac{-x}{-1} > \\tfrac{4}{-1} \\;\\Rightarrow\\; x > -4', text: 'Divide both sides by −1 and flip < to >. On the left −x divided by −1 is x. On the right 4 divided by −1 is −4.' }, { tex: '5 - 0 = 5 < 9 \\checkmark', text: 'Test 0, which is above −4: 5 − 0 is 5, which is less than 9, so it works. Test −5, outside the answer: 5 − (−5) is 10, which is not less than 9, so it fails.' }], answer: 'x > -4' },
    },
    {
      kind: 'example',
      head: 'Game credits on a budget',
      body: 'You have $25 and game credits cost $4 each. How many credits can you afford?',
      steps: { steps: [{ tex: '4c \\le 25', text: 'Let c be the number of credits. They cost 4c dollars, and that must be at most the 25 you have, so use ≤.' }, { tex: '\\tfrac{4c}{4} \\le \\tfrac{25}{4} \\;\\Rightarrow\\; c \\le 6.25', text: 'Divide both sides by 4. It is a positive number, so the sign does not flip. 25 divided by 4 is 6.25.' }, { tex: 'c \\le 6', text: 'Credits come in whole numbers, so round DOWN. Seven credits would cost 28 dollars, which is over budget, but 6 cost 24 dollars, which fits.' }], answer: 'c \\le 6' },
    },
    {
      kind: 'example',
      head: 'Saving for the class trip',
      body: 'You need at least $50, have $18, and save $8 a week. What is the fewest whole number of weeks until you have enough?',
      art: ray({ lo: 0, hi: 10, at: 4, open: false, dir: 'right', label: 'w ≥ 4', tests: [{ at: 3, ok: false, say: '$42' }, { at: 5, ok: true, say: '$58' }], title: 'Weeks of saving until you have $50', caption: 'At 4 weeks you have exactly $50, and at least 50 allows that.', alt: 'A number line of weeks with a filled dot at 4 and an arrow to the right' }),
      steps: { steps: [{ tex: '8w + 18 \\ge 50', text: 'Let w be the number of weeks. After w weeks you have 18 + 8w dollars, and that must be at least 50, so use ≥.' }, { tex: '8w + 18 - 18 \\ge 50 - 18 \\;\\Rightarrow\\; 8w \\ge 32', text: 'Subtract 18 from both sides to undo the starting amount. Subtracting does not flip the sign. 50 − 18 is 32.' }, { tex: '\\tfrac{8w}{8} \\ge \\tfrac{32}{8} \\;\\Rightarrow\\; w \\ge 4', text: 'Divide both sides by 8, a positive number, so the sign stays. Thirty-two divided by 8 is 4.' }, { tex: '8(4) + 18 = 50 \\ge 50 \\checkmark', text: 'Test the boundary. At 4 weeks you have exactly 50, and at least allows equal. At 3 weeks you have only 42, so 4 is the first week that works.' }], answer: 'w \\ge 4' },
    },
    {
      kind: 'example',
      head: 'Another way: check the boundary number',
      body: 'To graph x > 2 versus x ≥ 2, how do you decide between an open dot and a closed dot?',
      steps: { steps: [{ tex: 'x > 2: \\quad 2 > 2 \\;\\text{is false}', text: 'Put the boundary number itself into x > 2. The statement 2 > 2 is false, because 2 is not bigger than itself.' }, { tex: '\\text{open dot at } 2', text: 'Since the boundary fails, 2 is not a solution, so draw an open dot. An open dot says that the shading runs up to 2 but does not include it.' }, { tex: 'x \\ge 2: \\quad 2 \\ge 2 \\;\\text{is true}', text: 'For x ≥ 2 the same test gives 2 ≥ 2, which is true. So 2 belongs to the solution, and it gets a closed, filled dot.' }, { tex: '3 > 2 \\;\\text{true} \\Rightarrow \\text{shade right}', text: 'Then test one number on each side. 3 works, so shade to the right, toward the numbers that make the statement true.' }], answer: '\\text{open dot for } > \\text{, closed dot for } \\ge' },
      art: ray({ lo: -2, hi: 6, at: 2, open: true, dir: 'right', label: 'x > 2', tests: [{ at: 1, ok: false }, { at: 3, ok: true }], note: 'for x ≥ 2, fill the dot in', alt: 'A number line with an open dot at 2 and an arrow to the right for x > 2' }),
    },
    {
      kind: 'protip',
      head: 'Test one number at the end',
      body: 'After solving, pick an easy number from your shaded side and try it in the ORIGINAL inequality. If it works, your answer and your flip decision are both confirmed. One test, total confidence.',
      art: flow([{ label: 'Pick a number inside your range' }, { label: 'Put it in the original' }, { label: 'True? Your range is right' }], { title: 'One test catches a wrong flip' }),
    },
    {
      kind: 'trap',
      head: 'Trap: flipping at the wrong time',
      body: 'The sign flips ONLY when you multiply or divide by a negative number. Subtracting 5, or even subtracting 5x, never flips it. Solving x − 7 < 2 needs no flip at all: x < 9.',
      compare: { cols: [{ title: 'Flip', tex: '\\times \\text{ or } \\div \\text{ by negative}', lines: ['−3x > 12 becomes x < −4', 'Sign reverses'], tone: 'bad' }, { title: 'No flip', tex: '+ \\text{ or } - \\text{ any number}', lines: ['x − 3 > 5 becomes x > 8', 'Sign stays'], tone: 'ok' }], note: 'Only multiplying or dividing by a negative ever flips it.' },
      art: ladder([{ eq: '5 > 2', say: 'a true fact' }, { eq: '1 > −2', say: '− 4: no flip' }, { eq: '10 > 4', say: '× 2: no flip' }, { eq: '−5 < −2', say: '× (−1): FLIP', color: ROSE }], { title: 'Test it on 5 > 2', caption: 'A negative answer is not a reason to flip. A negative multiplier is.', alt: 'From 5 > 2, subtracting 4 gives 1 > −2, multiplying by 2 gives 10 > 4, and multiplying by −1 gives −5 < −2' }),
      why: 'Flipping is needed only when the number line is mirrored, and adding or subtracting never mirrors it, it only slides. Check: 5 > 2 stays true after subtracting 4 from both sides (1 > −2), but needs a flip after multiplying by −1 (−5 < −2).',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two-step with a flip',
      body: 'Solve −4x + 3 < 23. There are two moves, so which one flips the sign?',
      art: ray({ lo: -9, hi: 3, step: 2, at: -5, open: true, dir: 'right', label: 'x > −5', tests: [{ at: -7, ok: false }, { at: -1, ok: true }], title: 'Subtract 3, then divide by −4 and flip', caption: 'Dividing by −4 turned < into >, so the arrow points right.', alt: 'A number line with an open dot at −5 and an arrow to the right. −1 works and −7 fails' }),
      steps: { steps: [{ tex: '-4x + 3 - 3 < 23 - 3 \\;\\Rightarrow\\; -4x < 20', text: 'Subtract 3 from both sides to undo the +3. Subtracting only slides both sides, so the sign stays <. 23 − 3 is 20.' }, { tex: '\\tfrac{-4x}{-4} > \\tfrac{20}{-4} \\;\\Rightarrow\\; x > -5', text: 'Divide both sides by −4 and FLIP < to >. Dividing by a negative mirrors the number line. 20 divided by −4 is −5.' }, { tex: 'x = 0: \\; 3 < 23 \\checkmark \\quad x = -5: \\; 23 < 23 \\;\\text{false}', text: 'Check numbers. 0 is in the answer and gives 3 < 23, true. The boundary −5 gives exactly 23, and 23 < 23 is false, so it needs an open dot at −5.' }], answer: 'x > -5' },
    },
    {
      kind: 'summary',
      head: 'You rule the number line',
      body: 'Inequalities keep a whole range of answers: "at least" is ≥ and "at most" is ≤. Solve with the same balance moves, flipping the sign only when you multiply or divide by a negative. Closed dot when the boundary counts, open when it does not.',
      art: flow([{ label: 'Translate the words' }, { label: 'Solve with opposites' }, { label: 'Flip only for a negative' }, { label: 'Shade the range' }], { title: 'Inequalities, start to finish' }),
    },
  ],
};
