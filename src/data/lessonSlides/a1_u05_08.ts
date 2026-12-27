import type { SlideArt, SlideBank } from './types';
import { signGrid, AMB, EMR, INK, ROSE, SKY, VIO, W, art, arrow, axes, circle, dot, fades, flow, line, machine, path, plotGrid, rect, text } from '../slideArt';

// ── drawings for lines and functions ───────────────────────────────────────

type Pt = [number, number];
type On = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
const OFF: Record<On, [number, number, 'start' | 'middle' | 'end']> = {
  n: [0, -12, 'middle'], s: [0, 23, 'middle'], e: [12, 5, 'start'], w: [-12, 5, 'end'],
  ne: [9, -8, 'start'], nw: [-9, -8, 'end'], se: [9, 19, 'start'], sw: [-9, 19, 'end'],
};
interface Words { title?: string; caption?: string; alt: string; note?: string }

/**
 * Straight lines on a grid. Every label is placed by hand, in graph units, on
 * the side that is clear of the line, and an axis number is left off where a
 * line or a point would run through it.
 */
export function graph(
  o: Words & {
    x: Pt; y: Pt; xStep?: number; yStep?: number; xLabel?: string; yLabel?: string;
    lines: { m: number; b: number; color?: string; dash?: string; label?: string; tag?: Pt; end?: boolean }[];
    points?: { p: Pt; label?: string; on?: On; color?: string }[];
    /** Staircases: across from `from`, then up or down to the line. */
    stairs?: { from: Pt; run: number; rise: number; runLabel?: string; riseLabel?: string; color?: string; runAt?: number }[];
  },
): SlideArt {
  const seq = ([lo, hi]: Pt, st: number) => {
    const out: number[] = [];
    for (let v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) out.push(v);
    return out;
  };
  const ticks = { x: seq(o.x, o.xStep ?? 1), y: seq(o.y, o.yStep ?? 1) };
  const range = { x: o.x, y: o.y };
  const say = (v: number) => `${v}`.replace('-', '−');
  const plain = axes(range, { ticks, pad: 46, tickText: say });
  const zero = [Math.min(Math.max(0, o.x[0]), o.x[1]), Math.min(Math.max(0, o.y[0]), o.y[1])];
  const slope = (m: number) => (m * (plain.Y(1) - plain.Y(0))) / (plain.X(1) - plain.X(0));
  // where every hand-placed label sits, so an axis number can step aside for it
  const boxes: [number, number, number, number][] = [];
  const note = (x: number, y: number, s: string, anchor: 'start' | 'middle' | 'end') => {
    const w = s.length * 8.2, l = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    boxes.push([l - 3, y - 14, l + w + 3, y + 5]);
  };
  for (const L of o.lines) if (L.label && L.tag) note(plain.X(L.tag[0]), plain.Y(L.tag[1]), L.label, L.end ? 'end' : 'start');
  for (const q of o.points ?? []) {
    const [dx, dy, anchor] = OFF[q.on ?? 'nw'];
    if (q.label) note(plain.X(q.p[0]) + dx, plain.Y(q.p[1]) + dy, q.label, anchor);
  }
  for (const s of o.stairs ?? []) {
    const [xa, xb, ya, yb] = [plain.X(s.from[0]), plain.X(s.from[0] + s.run), plain.Y(s.from[1]), plain.Y(s.from[1] + s.rise)];
    boxes.push([Math.min(xa, xb), ya - 3, Math.max(xa, xb), ya + 3], [xb - 3, Math.min(ya, yb), xb + 3, Math.max(ya, yb)]);
    if (s.runLabel) note(xa + (xb - xa) * (s.runAt ?? 0.5), ya + (s.rise > 0 ? 18 : -9), s.runLabel, 'middle');
    if (s.riseLabel) note(xb + (s.run > 0 ? 9 : -9), (ya + yb) / 2 + 5, s.riseLabel, s.run > 0 ? 'start' : 'end');
  }
  const hit = (px: number, py: number, half: number) =>
    boxes.some(([l, tp, rt, bt]) => px + 9 > l && px - 9 < rt && py + 5 > tp && py - 5 < bt) ||
    o.lines.some((L) => {
      const s = slope(L.m), c = plain.Y(L.m * o.x[0] + L.b) + s * (px - plain.X(o.x[0]));
      const at = (px - plain.X(0)) / (plain.X(1) - plain.X(0));
      return at > o.x[0] - 0.2 && at < o.x[1] + 0.2 && Math.abs(py - c) / Math.hypot(1, s) < half;
    }) || (o.points ?? []).some((q) => Math.abs(plain.X(q.p[0]) - px) < 15 && Math.abs(plain.Y(q.p[1]) - py) < 12);
  const ax = axes(range, {
    ticks, grid: true, pad: 46, xLabel: o.xLabel ?? 'x', yLabel: o.yLabel ?? 'y',
    tickText: (v, a) => {
      const [px, py] = a === 'x' ? [plain.X(v), plain.Y(zero[1]) + 14] : [plain.X(zero[0]) - 14, plain.Y(v)];
      return hit(px, py, 9) ? '\u00a0'.repeat(say(v).length) : say(v);
    },
  });
  let b = (o.title ? text(W / 2, 18, o.title, { size: 14, fill: VIO }) : '') + ax.body;
  o.lines.forEach((L, i) => {
    const col = L.color ?? [AMB, SKY, EMR][i % 3];
    b += ax.curve((x) => L.m * x + L.b, col, 3, L.dash);
    if (L.label && L.tag) b += text(ax.X(L.tag[0]), ax.Y(L.tag[1]), L.label, { size: 14, fill: col, anchor: L.end ? 'end' : 'start' });
  });
  for (const s of o.stairs ?? []) {
    const col = s.color ?? ROSE, [x, y] = s.from;
    b += arrow(ax.X(x), ax.Y(y), ax.X(x + s.run), ax.Y(y), col, 2.6) + arrow(ax.X(x + s.run), ax.Y(y), ax.X(x + s.run), ax.Y(y + s.rise), col, 2.6);
    if (s.runLabel) b += text(ax.X(x) + (ax.X(x + s.run) - ax.X(x)) * (s.runAt ?? 0.5), ax.Y(y) + (s.rise > 0 ? 18 : -9), s.runLabel, { size: 13.5, fill: col });
    if (s.riseLabel) b += text(ax.X(x + s.run) + (s.run > 0 ? 9 : -9), (ax.Y(y) + ax.Y(y + s.rise)) / 2 + 5, s.riseLabel, { size: 13.5, fill: col, anchor: s.run > 0 ? 'start' : 'end' });
  }
  (o.points ?? []).forEach((q, i) => {
    const col = q.color ?? EMR, px = ax.X(q.p[0]), py = ax.Y(q.p[1]);
    b += fades(dot(px, py, 6, col), 0.1 * i);
    if (q.label) {
      const [dx, dy, anchor] = OFF[q.on ?? 'nw'];
      b += text(px + dx, py + dy, q.label, { size: 13.5, fill: col, anchor });
    }
  });
  if (o.note) b += text(W / 2, 254, o.note, { size: 14, fill: VIO });
  return art(o.alt, b, o.caption);
}

/** Worked lines, one under the other, each with the move that produced it. */
export function ladder(rows: { eq: string; say: string; color?: string }[], o: Words): SlideArt {
  const h = Math.min(44, (212 - (rows.length - 1) * 10) / rows.length), y0 = o.title ? 42 : 24;
  let b = o.title ? text(W / 2, 26, o.title, { size: 14, fill: VIO }) : '';
  rows.forEach((r, i) => {
    const y = y0 + i * (h + 10), col = r.color ?? (i === rows.length - 1 ? EMR : SKY);
    b += fades(rect(14, y, 206, h, col, `${col}2e`, 2.2, 8), 0.12 * i);
    b += text(117, y + h / 2 + 6, r.eq, { size: Math.min(17, 192 / (r.eq.length * 0.58)), fill: col });
    b += text(232, y + h / 2 + 5, r.say, { size: Math.min(14, 158 / (r.say.length * 0.58)), fill: col, anchor: 'start' });
  });
  return art(o.alt, b, o.caption);
}

/** Two ways of doing one thing, worked side by side. */
export function ways(cols: [{ name: string; rows: string[]; end: string }, { name: string; rows: string[]; end: string }], o: Words): SlideArt {
  let b = o.title ? text(W / 2, 26, o.title, { size: 15, fill: VIO }) : '';
  cols.forEach((c, i) => {
    const x = 10 + i * 196, col = i ? ROSE : EMR;
    b += fades(rect(x, 44, 184, 176, col, `${col}1f`, 2.4, 10), 0.15 * i) + text(x + 92, 70, c.name, { size: 14, fill: col });
    c.rows.forEach((r, k) => {
      b += text(x + 92, 104 + k * 30, r, { size: Math.min(16, 168 / (r.length * 0.58)) });
    });
    b += text(x + 92, 206, c.end, { size: 14, fill: col });
  });
  return art(o.alt, b, o.caption);
}

/** Inputs on the left, outputs on the right, one arrow for each input. */
function mapping(pairs: [string, string][], o: Words & { left: string; right: string; rule: string }): SlideArt {
  let b = o.title ? text(W / 2, 24, o.title, { size: 14, fill: VIO }) : '';
  b += rect(34, 62, 96, 178, SKY, `${SKY}1f`, 2.4, 40) + rect(270, 62, 96, 178, EMR, `${EMR}1f`, 2.4, 40);
  b += text(82, 52, o.left, { size: 14, fill: SKY }) + text(318, 52, o.right, { size: 14, fill: EMR }) + text(200, 76, o.rule, { size: 14, fill: AMB });
  pairs.forEach(([p, q], i) => {
    const y = 96 + i * (118 / Math.max(1, pairs.length - 1));
    b += text(82, y + 6, p, { size: 18, fill: SKY }) + text(318, y + 6, q, { size: 18, fill: EMR }) + fades(arrow(104, y, 292, y, AMB, 2.4), 0.12 * i);
  });
  return art(o.alt, b, o.caption);
}

/** The vertical line test: one graph met once, one met twice. */
function verticalTest(o: Words): SlideArt {
  let b = o.title ? text(W / 2, 24, o.title, { size: 14, fill: VIO }) : '';
  for (const [x, name, sub, col] of [[14, 'a function', '1 output', EMR], [210, 'not a function', '2 outputs', ROSE]] as [number, string, string, string][]) {
    b += rect(x, 62, 176, 150, col, `${col}14`, 2, 8) + text(x + 88, 52, name, { size: 14, fill: col }) + text(x + 88, 234, `one input, ${sub}`, { size: 13.5, fill: col });
    b += line(x + 14, 137, x + 162, 137, INK, 1.8, undefined, 0.7) + line(x + 36, 74, x + 36, 200, INK, 1.8, undefined, 0.7);
  }
  b += path('M 26 186 C 80 176 110 100 176 84', AMB, 3) + line(124, 72, 124, 202, SKY, 2.4, '6 5') + dot(124, 111.7, 6, EMR);
  b += path('M 374 82 C 220 96 220 178 374 192', AMB, 3) + line(330, 72, 330, 202, SKY, 2.4, '6 5') + dot(330, 89, 6, ROSE) + dot(330, 185, 6, ROSE);
  return art(o.alt, b, o.caption);
}

/** An equation set large, with its two numbers named underneath. */
function namedEquation(o: Words & { m: string; b: string; mSays: string; bSays: string }): SlideArt {
  let b = o.title ? text(W / 2, 30, o.title, { size: 14, fill: VIO }) : '';
  b += text(96, 122, 'y =', { size: 38 }) + text(172, 122, o.m, { size: 38, fill: AMB }) + text(210, 122, 'x', { size: 38 }) + text(278, 122, o.b, { size: 38, fill: SKY });
  b += circle(172, 109, 22, AMB, 'none', 2.4) + arrow(166, 136, 118, 176, AMB, 2.4) + arrow(282, 136, 300, 176, SKY, 2.4);
  b += text(104, 196, o.mSays, { size: 15, fill: AMB }) + text(300, 196, o.bSays, { size: 15, fill: SKY });
  return art(o.alt, b, o.caption);
}

// A1 Units 5-8 — Functions, Slope, Graphing y = mx + b, Writing equations.
// 16 slides per deck, ~3 short sentences each, written for an 11–14-year-old:
// objective → concepts → simplest-to-fuller examples (two "Another way"
// alternates) → pro tip → trap → challenge → summary.
export const A1_SLIDES_U05_08: SlideBank = {
  'A1-5': [
    {
      kind: 'objective',
      head: 'Meet the function machine',
      body: 'Today you will run function machines: one input goes in, exactly one output comes out. You will read f(x) notation like a pro and evaluate things like f(3) in seconds. By the end, "function" will just mean "machine with a rule".',
      art: machine('x', 'f(x) = 3x + 2', 'f(x)', { title: 'One input in, one output out', caption: 'A function is a machine with a rule. Feed it a number and it hands exactly one back.' }),
    },
    {
      kind: 'concept',
      head: 'A function is a machine',
      body: 'A function takes an input, follows ONE rule, and hands back exactly ONE output. Think of a vending machine: press button 4, get one bag of pretzels — never two snacks, never a surprise. Same input in, same output out, every single time.',
      why: 'A rule that gave two outputs for one input would be unpredictable, so you could never rely on it to predict anything. Insisting on one output is what lets us write f(5) = 10 and trust it every time. A calculator works this way: press the same keys twice and you always see the same number.',
      formula: { tex: 'f : x \\longmapsto f(x)', note: 'One input goes in, exactly one output comes back. Every time.', parts: [{ sym: 'x', means: 'the input you choose to feed the machine', tone: 'accent' }, { sym: 'f(x)', means: 'the one output the rule hands back', tone: 'ok' }] },
      art: machine('5', '× 2', '10', { title: 'The doubling machine', caption: 'Feed in 5, get 10. Feed in 5 again, get 10 again — every time.' }),
    },
    {
      kind: 'concept',
      head: 'f(x) is just the machine\'s name',
      body: 'f(x) looks scary but it is only a name tag. The letter f names the machine, and the x in parentheses is the input slot. So f(3) simply means "feed the machine a 3" — it is NOT f times 3.',
      why: 'Mathematicians needed a short way to talk about many different machines at once, such as f, g and h. Writing f(3) says "machine f, input 3" in one breath. Multiplication is written by putting a number next to a letter, like 2x, and f is a name rather than a number, so there is nothing to multiply.',
      art: machine('3', 'f', 'f(3)', { title: 'f is the name on the machine', caption: 'f(3) means: whatever comes out when you feed machine f a 3.', alt: 'A machine named f. The input 3 goes in and f(3) comes out' }),
    },
    {
      kind: 'concept',
      head: 'Domain and range: in and out',
      body: 'The DOMAIN is the set of inputs the machine accepts, like the buttons a vending machine has. The RANGE is the set of outputs it can give, like the snacks inside. Here the domain is 1, 2, 3 and the range is 5, 10, 15.',
      why: 'Some machines refuse certain inputs, just as a vending machine has no button 99. The rule 1 divided by x cannot take x = 0, because nothing can be divided by zero, so 0 is outside its domain. The range is whatever outputs actually appear after you feed in every legal input.',
      formula: { tex: '\\text{domain} \\to f \\to \\text{range}', note: 'Domain is the menu of legal inputs; range is everything that can come out.', parts: [{ sym: '\\text{domain}', means: 'every input the machine will accept', tone: 'accent' }, { sym: '\\text{range}', means: 'every output the machine can produce', tone: 'ok' }] },
      art: mapping([['1', '5'], ['2', '10'], ['3', '15']], { left: 'domain', right: 'range', rule: '× 5', title: 'Everything in, everything out', caption: 'The left set is what goes in. The right set is what comes out.', alt: 'The inputs 1, 2, 3 in the domain, each with an arrow to its output 5, 10, 15 in the range' }),
    },
    {
      kind: 'concept',
      head: 'One input, ONE output — always',
      body: 'No input is allowed to give two different outputs. On a graph, that means any vertical line you draw crosses the picture at most once. If one button could drop two different snacks, the machine is broken, and it is not a function.',
      why: 'Picture the graph. If one x had two different y-values, those two points would sit straight above each other on the same vertical line, and that line would hit the graph twice. A function gives one y for each x, so a vertical line can only meet the graph once. That is exactly why the vertical line test works.',
      formula: { tex: 'x_1 = x_2 \\implies f(x_1) = f(x_2)', note: 'The same input can never give two different answers.', parts: [{ sym: '\\text{one output}', means: 'is what makes a rule a function at all', tone: 'accent' }, { sym: '\\text{two outputs}', means: 'for one input means it is not a function', tone: 'bad' }] },
      art: verticalTest({ title: 'Slide a vertical line across', caption: 'On the right, one input gives two outputs, so it is not a function.', alt: 'Two graphs with a dashed vertical line. The left curve is crossed once and is a function. The right curve is crossed twice and is not' }),
    },
    {
      kind: 'concept',
      head: 'Negative inputs are perfectly legal',
      body: 'The domain of most rules includes the negatives. Feeding −4 into a machine is no different from feeding 4 — you substitute, then follow the sign rules. The output may land below zero, and that is a real answer.',
      why: 'Substituting means replacing the letter x with the actual number, parentheses included, and then following the sign rules. Check with f(x) = 3x + 2: f(−4) = 3(−4) + 2 = −10, but −f(4) = −14 because f(4) = 14. The answers differ, so negating the input and negating the output are different moves.',
      art: machine('x = −4', 'f(x) = 3x + 2', 'f(−4) = −10', { title: 'A negative goes in, a negative comes out', caption: 'The machine does not care about the sign. It just applies its rule.' }),
      formula: { tex: 'f(-a) \\ne -f(a) \\ \\text{in general}', note: 'Feeding in a negative is not the same as negating the answer.', parts: [{ sym: 'f(-a)', means: 'substitute the negative, then compute', tone: 'accent' }, { sym: '-f(a)', means: 'compute first, then flip — a different thing', tone: 'bad' }] },
    },
    {
      kind: 'example',
      head: 'Negative input: f(x) = 3x + 2 at x = −4',
      body: 'The machine is f(x) = 3x + 2, and you feed it −4. What comes out? Watch the signs, because the input is negative.',
      art: graph({ x: [-6, 3], y: [-14, 8], yStep: 2, lines: [{ m: 3, b: 2, label: 'f(x) = 3x + 2', tag: [-1.3, 5.2], end: true }], points: [{ p: [-4, -10], label: 'f(−4) = −10', on: 'se' }], title: 'Input −4 gives output −10', caption: 'Negative inputs are on the left, and the line is well below zero there.', alt: 'The line f(x) = 3x + 2 with the point (−4, −10) marked' }),
      steps: { steps: [{ tex: 'f(-4) = 3(-4) + 2', text: 'Replace x with −4 and keep it inside parentheses. The parentheses protect the negative sign, so it cannot get lost or be mistaken for a subtraction.' }, { tex: '3(-4) = -12', text: 'Multiply first, because multiplication comes before addition in the order of operations. A positive times a negative is negative, so three groups of −4 make −12.' }, { tex: '-12 + 2 = -10', text: 'Now add. Start at −12 on the number line and move 2 steps to the right, which lands on −10. A small positive added to a large negative leaves a negative.' }], answer: 'f(-4) = -10' },
    },
    {
      kind: 'example',
      head: 'Negative rule: f(x) = −2x + 1 at x = 4',
      body: 'This time the machine itself carries a negative: f(x) = −2x + 1. Find f(4).',
      art: signGrid({ mark: '−+', title: '−2 × 4 = −8', caption: 'One negative and one positive. Different signs, so the product is negative.' }),
      steps: { steps: [{ tex: 'f(4) = -2(4) + 1', text: 'Replace x with 4. The −2 stays glued to its x as a multiplier, so we compute −2 times 4 and not 2 minus 4.' }, { tex: '-2(4) = -8', text: 'Multiply before adding. Different signs multiply to a negative, so a negative two taken four times is −8.' }, { tex: '-8 + 1 = -7', text: 'Add 1. Starting at −8 and moving one step to the right gives −7, which is still below zero.' }], answer: 'f(4) = -7' },
    },
    {
      kind: 'example',
      head: 'Start simple: the doubling machine',
      body: 'A machine doubles every input. What comes out when you feed it a 7?',
      art: machine('7', '× 2', '14', { title: 'Feed it 7, get 14' }),
      steps: { steps: [{ tex: 'f(x) = 2x', text: 'Turn the words into a rule. Doubling means multiplying by 2, so the machine is f(x) = 2x, where x stands for whatever you feed in.' }, { tex: 'f(7) = 2(7)', text: 'Feeding in a 7 means replacing x with 7 everywhere x appears. That is all that f(7) asks you to do.' }, { tex: '2(7) = 14', text: 'Multiply. Two groups of seven make fourteen. The machine gives only this one output for an input of 7, which is what makes it a function.' }], answer: '14' },
    },
    {
      kind: 'example',
      head: 'Read the notation: f(x) = 5x',
      body: 'Find f(6) for the machine f(x) = 5x. What does f(6) actually ask you to do?',
      steps: { steps: [{ tex: 'f(x) = 5x', text: 'Read the rule first. The right side tells you what the machine does to its input: here it multiplies the input by 5.' }, { tex: 'f(6) = 5(6)', text: 'The 6 inside the parentheses is the input, so replace x with 6 in the rule. We do not multiply f by 6, because f is a name and not a number.' }, { tex: '5(6) = 30', text: 'Multiply five by six to finish. The machine outputs 30, so f(6) = 30.' }], answer: 'f(6) = 30' },
    },
    {
      kind: 'example',
      head: 'A bigger one: f(x) = 3x + 2',
      body: 'Find f(4) for f(x) = 3x + 2. This machine does two things to the input, so the order of the steps matters.',
      art: graph({ x: [-1, 5], y: [-1, 16], yStep: 2, lines: [{ m: 3, b: 2, label: 'f(x) = 3x + 2', tag: [1.9, 11], end: true }], points: [{ p: [4, 14], label: 'f(4) = 14', on: 'w' }], title: 'The machine, drawn as a line', caption: 'Every point is one run of the machine: input across, output up.', alt: 'The line f(x) = 3x + 2 with the point (4, 14) marked' }),
      steps: { steps: [{ tex: 'f(4) = 3(4) + 2', text: 'Replace x with 4. Every x in the rule gets the 4, and this rule has only one x.' }, { tex: '3(4) = 12', text: 'Do the multiplication first. The order of operations says multiply before you add, because 3x means 3 times x as one chunk.' }, { tex: '12 + 2 = 14', text: 'Then add the 2. If you added 4 + 2 first you would get 18, which is wrong, because the 2 is not part of the multiplication.' }], answer: 'f(4) = 14' },
    },
    {
      kind: 'example',
      head: 'Quiz points: f(q) = 4q',
      body: 'Each correct quiz answer is worth 4 points, so the machine is f(q) = 4q. How many points do you earn for 8 correct questions?',
      steps: { steps: [{ tex: 'f(q) = 4q', text: 'Write the rule. Each correct answer is worth 4 points, so points equal 4 times the number of correct answers, and the letter q stands for that number.' }, { tex: 'f(8) = 4(8)', text: 'Eight correct questions means the input is q = 8. The letter can be anything, because it is only a placeholder for the number you feed in.' }, { tex: '4(8) = 32', text: 'Multiply. Eight questions at four points each is 32 points, the one output the machine gives for this input.' }], answer: '32\\text{ points}' },
    },
    {
      kind: 'example',
      head: 'Your phone\'s photo filter',
      body: 'A filter adds 15 brightness to any photo: f(p) = p + 15. A photo has brightness 40. What comes out?',
      art: machine('40', 'p + 15', '55', { title: 'A filter is a function', caption: 'Same photo in, same result out, every single time. That is what makes it a function.' }),
      steps: { steps: [{ tex: 'f(p) = p + 15', text: 'Read the rule. The filter adds 15 to whatever brightness goes in, so addition rather than multiplication is the move here.' }, { tex: 'f(40) = 40 + 15', text: 'Put the brightness 40 in place of p. The letter p appears once in the rule, so we replace it once.' }, { tex: '40 + 15 = 55', text: 'Add. Brightness 40 plus 15 is 55. The same photo always comes out with the same result, which is why a filter counts as a function.' }], answer: '55' },
    },
    {
      kind: 'example',
      head: 'Another way: read it from a table',
      body: 'A table shows 1 → 5, 2 → 10, 3 → 15. What is the output for 4? You do not need a formula; look for the pattern.',
      art: plotGrid([{ x: 1, y: 5 }, { x: 2, y: 10 }, { x: 3, y: 15 }, { x: 4, y: 20 }], { join: true, range: { x: [0, 5], y: [0, 22] }, title: 'A table is a list of runs', caption: 'Each row of the table is one point. Plot them all and the rule becomes visible.' }),
      steps: { steps: [{ tex: '5 = 5\\cdot 1,\\ 10 = 5\\cdot 2,\\ 15 = 5\\cdot 3', text: 'Compare each output with its input. Every output is exactly 5 times its input, and checking all three rows makes sure it is not a coincidence.' }, { tex: 'f(x) = 5x', text: 'Because the same rule works on every row, we trust it is the machine inside the table. A function is only a rule, so one pattern fits every row.' }, { tex: 'f(4) = 5(4) = 20', text: 'Feed in the new input 4 and apply the rule: five times four is 20. The table never listed 4, but the rule still gives the answer.' }], answer: '20' },
    },
    {
      kind: 'example',
      head: 'Another way: run the machine backward',
      body: 'The machine f(x) = 2x + 3 spits out 19. What input went in? Undo the machine instead of running it forward.',
      steps: { steps: [{ tex: '2x + 3 = 19', text: 'Set the output equal to 19. Now x is the unknown, and we want to unwrap it from the machine one layer at a time.' }, { tex: '2x = 16', text: 'Undo the +3 first by subtracting 3 from both sides: 19 − 3 = 16. The machine added last, so we undo it first, like taking off shoes before socks. Doing the same thing to both sides keeps the equation balanced.' }, { tex: 'x = 8', text: 'Undo the ×2 by dividing both sides by 2: 16 ÷ 2 = 8. Division is the opposite of multiplication, so it removes the 2 from x.' }, { tex: '2(8) + 3 = 19', text: 'Check by running the machine forward. Double 8 to get 16, then add 3 to get 19, which matches the output we were given.' }], answer: 'x = 8' },
    },
    {
      kind: 'protip',
      head: 'Say it out loud: "feed the machine"',
      body: 'Whenever you see f(3), whisper "feed the machine a 3". That one habit stops the classic mix-up of multiplying f by 3. Then replace EVERY x in the rule with the input before doing any arithmetic.',
      art: flow([{ label: 'Say: feed x into f' }, { label: 'Not: f times x' }, { label: 'The words fix the mistake' }], { title: 'Read the notation aloud' }),
    },
    {
      kind: 'trap',
      head: 'Trap: f(3) is not f × 3',
      body: 'The parentheses in f(3) do NOT mean multiplication. f is a machine\'s name, not a number, so there is nothing to multiply. f(3) asks one question only: what does machine f output when 3 goes in?',
      compare: { cols: [{ title: 'f(3)', tex: '\\text{run } 3 \\text{ through } f', lines: ['A substitution', 'Correct'], tone: 'ok' }, { title: 'f × 3', tex: '\\text{triple the machine}', lines: ['Not what it means', 'Wrong'], tone: 'bad' }], note: 'The parentheses are a slot to drop the input into, not multiplication.' },
      art: machine('3', 'f(x) = 5x', '15', { title: 'f(3) means "run 3 through f"', caption: 'The parentheses are not multiplication. They are the slot you drop the input into.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: biggest output',
      body: 'Your score machine is f(q) = 4q for q correct answers. A quiz has 10 questions, so the domain is the whole numbers 0 to 10. What is the biggest output in the range?',
      art: graph({ x: [0, 11], y: [0, 44], yStep: 8, xLabel: 'q', yLabel: 'points', lines: [{ m: 4, b: 0, label: 'f(q) = 4q', tag: [4.6, 24], end: true }], points: [{ p: [10, 40], label: 'f(10) = 40', on: 'w' }], title: 'The biggest input gives the biggest output', caption: 'The line climbs, so the last allowed input wins.', alt: 'The line f(q) = 4q with the point (10, 40) marked' }),
      steps: { steps: [{ tex: 'f(q) = 4q,\\ 0 \\le q \\le 10', text: 'The domain is the set of allowed inputs, here 0 through 10 correct answers. The biggest output must come from one of those inputs.' }, { tex: '\\text{bigger } q \\Rightarrow \\text{bigger } 4q', text: 'Check how the rule behaves. Multiplying by the positive number 4 keeps the order, so a larger input always gives a larger output. That means the biggest input wins.' }, { tex: 'f(10) = 4(10)', text: 'Use the largest allowed input, 10, and substitute it for q. No other input in the domain can beat it.' }, { tex: '4(10) = 40', text: 'Multiply to get 40. The smallest input gives f(0) = 0, so the range goes 0, 4, 8 and so on up to 40 points.' }], answer: '40\\text{ points}' },
    },
    {
      kind: 'summary',
      head: 'Machines in three moves',
      body: 'A function is a machine: one input, one rule, exactly ONE output. f(3) means "feed machine f a 3" — replace every x with 3 and compute. Domain is the allowed inputs; range is the possible outputs.',
      table: { head: ['notation', 'says', 'answer at x = 2'], rows: [['f(x) = 5x', 'multiply by 5', '10'], ['f(x) = x + 5', 'add 5', '7'], ['f(x) = 5x + 1', 'times 5, then add 1', '11']], mark: 2, note: 'Read the rule left to right and the substitution writes itself.' },
    },
  ],

  'A1-6': [
    {
      kind: 'objective',
      head: 'Slope: the steepness number',
      body: 'Today you will measure how steep a line is with one number: the slope. You will read it off staircases, compute it from two points, and spot it hiding in real rates like percent per hour. Steepness becomes something you can calculate.',
      art: graph({ x: [-1, 6], y: [-1, 12], yStep: 2, lines: [{ m: 2, b: 1 }], stairs: [{ from: [1, 3], run: 2, rise: 4, runLabel: 'run 2', riseLabel: 'rise 4' }], points: [{ p: [1, 3] }, { p: [3, 7] }], title: 'slope = rise ÷ run = 4 ÷ 2 = 2', caption: 'Go across 2 and climb 4. That is a climb of 2 for each step across.', alt: 'A line with a staircase going across 2 and up 4, slope 2' }),
    },
    {
      kind: 'concept',
      head: 'Slope is a staircase',
      body: 'Picture every line as a staircase. The RISE is how far you go up; the RUN is how far you go across. Slope = rise over run — how much UP you get for each step ACROSS.',
      why: 'A line climbs at the same steady rate everywhere, so every stair on it has the same tilt. A rise of 6 over a run of 2 is the same steepness as 3 over 1, because dividing both by 2 shrinks the stair without changing its tilt. Dividing rise by run gives the climb for one step across, so one number describes the whole line.',
      formula: { tex: 'm = \\dfrac{\\text{rise}}{\\text{run}}', note: 'How much it climbs for every one step across.', parts: [{ sym: '\\text{rise}', means: 'how far up the line goes, vertically', tone: 'accent' }, { sym: '\\text{run}', means: 'how far across you traveled to get it', tone: 'ok' }] },
      art: graph({ x: [-1, 5], y: [-1, 12], yStep: 2, lines: [{ m: 3, b: 0 }], stairs: [{ from: [0, 0], run: 1, rise: 3, color: VIO }, { from: [1, 3], run: 2, rise: 6, runLabel: 'run 2', riseLabel: 'rise 6' }], title: '6 ÷ 2 = 3', caption: 'The small purple stair is 3 up for 1 across. The big stair has the same tilt.', alt: 'A line with a small staircase across 1 and up 3 and a bigger one across 2 and up 6' }),
    },
    {
      kind: 'concept',
      head: 'Uphill, downhill, or flat',
      body: 'Read a line left to right, like a sentence. Climbing? The slope is POSITIVE. Falling? NEGATIVE. Perfectly flat, like a hallway floor? The slope is exactly 0 — zero steepness, not "no slope".',
      why: 'Reading left to right, you always move to the right, so the run is positive. That leaves the rise to decide the sign: climbing gives a positive rise and falling gives a negative rise. A flat line has a rise of 0, and 0 divided by any run is 0, which is why flat means slope zero. A vertical line is the odd one out: its run is 0, and nothing can be divided by 0, so its slope is undefined.',
      formula: { tex: '\\begin{gathered} m > 0 \\ \\text{up} \\\\ m < 0 \\ \\text{down} \\\\ m = 0 \\ \\text{flat} \\end{gathered}', note: 'The sign of m alone tells you which way the line leans.', parts: [{ sym: 'm > 0', means: 'climbs as you read left to right', tone: 'ok' }, { sym: 'm < 0', means: 'falls as you read left to right', tone: 'bad' }, { sym: 'm = 0', means: 'no climb at all, so the line runs level', tone: 'accent' }] },
      art: graph({ x: [0, 8], y: [0, 12], yStep: 2, lines: [{ m: 1.5, b: 0.5, label: 'uphill: m > 0', tag: [6.1, 11], end: true }, { m: -1, b: 9, label: 'downhill: m < 0', tag: [5.7, 1.9], end: true }, { m: 0, b: 4.5, label: 'flat: m = 0', tag: [6.1, 5.1] }], title: 'Read each line from left to right', caption: 'Climbing is positive, falling is negative, and level is zero.', alt: 'Three lines: one climbing, one falling and one flat' }),
    },
    {
      kind: 'concept',
      head: 'Two points give you the slope',
      body: 'From points (x₁, y₁) and (x₂, y₂), slope = (y₂ − y₁) ÷ (x₂ − x₁). The top is the change in height. The bottom is the change across. Subtract in the SAME order on top and bottom.',
      why: 'Moving from one point to the other, the vertical change is y₂ − y₁ and the horizontal change is x₂ − x₁. Those are exactly the rise and run of the staircase between the points. Check with (1, 2) and (3, 8): up 6, across 2, slope 3. Swapping the two points flips both signs, so the fraction stays the same.',
      formula: { tex: 'm = \\dfrac{y_2 - y_1}{x_2 - x_1}', note: 'Keep the same point first in both rows, or the sign comes out wrong.', parts: [{ sym: 'y_2 - y_1', means: 'the change in height between the two points', tone: 'accent' }, { sym: 'x_2 - x_1', means: 'the change across, in the same order', tone: 'ok' }] },
      art: graph({ x: [-1, 5], y: [-2, 11], yStep: 2, lines: [{ m: 3, b: -1 }], stairs: [{ from: [1, 2], run: 2, rise: 6, runLabel: '3 − 1 = 2', riseLabel: '8 − 2 = 6' }], points: [{ p: [1, 2], label: '(1, 2)' }, { p: [3, 8], label: '(3, 8)' }], title: 'slope = 6 ÷ 2 = 3', caption: 'Subtract the heights, subtract the across values, then divide.', alt: 'A line through (1, 2) and (3, 8) with a staircase across 2 and up 6' }),
    },
    {
      kind: 'concept',
      head: 'Slope is a real-world rate',
      body: 'Every "per" you meet is a slope in disguise: dollars per walk, percent per hour, centimeters per week. The graph climbs (or falls) by the rate for every one step of time. Rates and slopes are the same idea wearing different clothes.',
      why: 'A rate says how much one quantity changes for each one unit of another, and a slope says how much y changes for each one unit of x. They are the same sentence. So losing 12 percent per hour is a rise of −12 for a run of 1 hour, and the units of the answer tell you what the slope means.',
      formula: { tex: 'm = \\dfrac{\\text{change in output}}{\\text{change in input}}', note: 'Miles per hour, dollars per month, percent per hour — all slopes.', parts: [{ sym: '\\text{change}', means: 'subtract the old value from the new one', tone: 'accent' }, { sym: '\\text{per}', means: 'the word that always signals a slope', tone: 'ok' }] },
      art: graph({ x: [0, 5], y: [0, 30], yStep: 6, xLabel: 'walks', yLabel: '$', lines: [{ m: 6, b: 0 }], stairs: [{ from: [2, 12], run: 1, rise: 6, runLabel: '1 walk', riseLabel: '$6' }], points: [{ p: [2, 12] }, { p: [3, 18], label: '3 walks, $18' }], title: '$6 per walk is a slope of 6', caption: 'Each step across is one more walk, and the line climbs $6.', alt: 'A line of dollars against walks. One more walk across is 6 dollars up' }),
    },
    {
      kind: 'concept',
      head: 'A negative over a negative climbs',
      body: 'Slope is a fraction, so the sign rules apply. If both the rise and the run come out negative, the slope is POSITIVE — the line still climbs. Only one negative among the two makes it fall.',
      why: 'A negative divided by a negative is positive. Walk along the line from right to left: the run is negative, because you go left, and the rise is negative, because you go down. The line has not changed, so its slope is still positive. For example, −6 divided by −2 is 3.',
      art: graph({ x: [-1, 5], y: [-2, 11], yStep: 2, lines: [{ m: 3, b: -1 }], stairs: [{ from: [3, 8], run: -2, rise: -6, runLabel: 'run −2', riseLabel: 'rise −6' }], points: [{ p: [3, 8], label: 'start', on: 'se' }, { p: [1, 2], label: 'end', on: 'se' }], title: '−6 ÷ −2 = 3', caption: 'Walking backwards, you go left and down. The line itself still climbs.', alt: 'A line with a staircase starting at (3, 8), going left 2 and down 6 to (1, 2)' }),
      formula: { tex: 'm = \\dfrac{y_2 - y_1}{x_2 - x_1}', note: 'Subtracting in the other order flips both signs, so m is unchanged.', parts: [{ sym: '\\text{both negative}', means: 'the two minuses cancel: m is positive', tone: 'ok' }, { sym: '\\text{one negative}', means: 'only then does the line actually fall', tone: 'bad' }] },
    },
    {
      kind: 'example',
      head: 'Both points negative: (−4, −1) and (−1, 5)',
      body: 'Find the slope of the line through (−4, −1) and (−1, 5). Both points carry negative numbers, so the subtraction needs care.',
      art: graph({ x: [-5, 1], y: [-4, 9], yStep: 2, lines: [{ m: 2, b: 7 }], stairs: [{ from: [-4, -1], run: 3, rise: 6, runLabel: 'run 3', riseLabel: 'rise 6' }], points: [{ p: [-4, -1], label: '(−4, −1)', on: 'w' }, { p: [-1, 5], label: '(−1, 5)' }], title: '6 ÷ 3 = 2', caption: 'Both points sit left of zero, and the line still climbs.', alt: 'A line through (−4, −1) and (−1, 5) with a staircase across 3 and up 6' }),
      steps: { steps: [{ tex: 'm = \\tfrac{y_2 - y_1}{x_2 - x_1}', text: 'Use the slope formula: slope is rise over run, where the rise is the change in y and the run is the change in x. Take (−1, 5) as point 2 and (−4, −1) as point 1.' }, { tex: '5 - (-1) = 5 + 1 = 6', text: 'Find the rise. Subtracting a negative number is the same as adding its positive, so 5 − (−1) becomes 5 + 1, and the line climbs 6.' }, { tex: '-1 - (-4) = -1 + 4 = 3', text: 'Find the run in the same order, with the x of point 2 first. Again subtracting a negative adds, and −1 + 4 is 3, so we move 3 to the right.' }, { tex: 'm = \\tfrac{6}{3} = 2', text: 'Divide rise by run. Both are positive here, so the slope is positive 2, matching a line that climbs as you read left to right.' }], answer: 'm = 2' },
    },
    {
      kind: 'example',
      head: 'A falling line: (−2, 6) and (2, −2)',
      body: 'Find the slope through (−2, 6) and (2, −2). Predict first: y goes from 6 down to −2, so expect a negative slope.',
      art: graph({ x: [-4, 4], y: [-4, 8], yStep: 2, lines: [{ m: -2, b: 2 }], stairs: [{ from: [-2, 6], run: 4, rise: -8, runAt: 0.75, runLabel: 'run 4', riseLabel: 'rise −8' }], points: [{ p: [-2, 6], label: '(−2, 6)', on: 'sw' }, { p: [2, -2], label: '(2, −2)', on: 'sw' }], title: '−8 ÷ 4 = −2', alt: 'A falling line through (−2, 6) and (2, −2) with a staircase across 4 and down 8' }),
      steps: { steps: [{ tex: 'm = \\tfrac{-2 - 6}{2 - (-2)}', text: 'Put point 2, (2, −2), first in both rows and point 1, (−2, 6), second. Using the same order on top and bottom is what keeps the sign right.' }, { tex: '-2 - 6 = -8', text: 'Compute the rise. Starting at −2 and taking away 6 more goes down to −8, so the height drops by eight.' }, { tex: '2 - (-2) = 2 + 2 = 4', text: 'Compute the run. Subtracting −2 is the same as adding 2, which gives a run of 4 to the right.' }, { tex: 'm = \\tfrac{-8}{4} = -2', text: 'Divide. A negative over a positive is negative, so m = −2: the line goes down 2 for every 1 across, as we predicted.' }], answer: 'm = -2' },
    },
    {
      kind: 'example',
      head: 'Start simple: rise 6, run 2',
      body: 'A staircase rises 6 while running 2 across. What is its slope?',
      steps: { steps: [{ tex: 'm = \\tfrac{\\text{rise}}{\\text{run}}', text: 'Slope is defined as rise over run: how far up you go compared with how far across. That is the whole definition, so we start there.' }, { tex: 'm = \\tfrac{6}{2}', text: 'Write the rise 6 on top and the run 2 on the bottom. Turning it upside down would measure across per up, which is not slope.' }, { tex: 'm = 3', text: 'Divide 6 by 2 to get 3. A fraction bar means divide, so this says the stairs climb 3 for every 1 step across.' }], answer: 'm = 3' },
    },
    {
      kind: 'example',
      head: 'A ramp you have seen',
      body: 'A skateboard ramp rises 2 ft over a run of 8 ft. What is its slope?',
      art: graph({ x: [0, 8], y: [0, 4], xLabel: 'run', yLabel: 'rise', lines: [{ m: 0.25, b: 0 }], stairs: [{ from: [0, 0], run: 8, rise: 2 }], points: [{ p: [8, 2], label: '2 up after 8 across', on: 'nw' }], title: '2 ÷ 8 = one fourth', caption: 'A gentle ramp: 1 foot up for every 4 feet across.', alt: 'A gentle ramp rising 2 over a run of 8' }),
      steps: { steps: [{ tex: 'm = \\tfrac{2}{8}', text: 'Put the rise 2 ft over the run 8 ft. Both are measured in feet, so the units cancel and the slope is a plain number.' }, { tex: '\\tfrac{2}{8} = \\tfrac{2 \\div 2}{8 \\div 2}', text: 'Simplify by dividing top and bottom by their common factor 2. Dividing both by the same number does not change the value of a fraction.' }, { tex: 'm = \\tfrac14', text: 'The result is one fourth: one foot up for every four feet across. A slope below 1 means the ramp rises less than it runs.' }], answer: 'm = \\tfrac14' },
    },
    {
      kind: 'example',
      head: 'Two points: (1, 2) and (3, 8)',
      body: 'Find the slope through (1, 2) and (3, 8) using the slope formula.',
      steps: { steps: [{ tex: 'm = \\tfrac{8 - 2}{3 - 1}', text: 'Use slope = change in y over change in x. We take (3, 8) first in both the top and the bottom, so the order matches.' }, { tex: '8 - 2 = 6,\\ \\ 3 - 1 = 2', text: 'Subtract to get the rise 6 and the run 2. Both are positive because both coordinates grow, so the line climbs.' }, { tex: 'm = \\tfrac{6}{2} = 3', text: 'Divide 6 by 2. The slope is 3, meaning up 3 for each single step across.' }], answer: 'm = 3' },
      art: graph({ x: [0, 5], y: [0, 12], yStep: 2, lines: [{ m: 3, b: -1 }], stairs: [{ from: [1, 2], run: 2, rise: 6, runLabel: 'run 2', riseLabel: 'rise 6' }], points: [{ p: [1, 2], label: '(1, 2)' }, { p: [3, 8], label: '(3, 8)' }], alt: 'A line through (1, 2) and (3, 8) with a staircase across 2 and up 6' }),
    },
    {
      kind: 'example',
      head: 'Downhill: (0, 10) and (5, 0)',
      body: 'Find the slope through (0, 10) and (5, 0). The height falls from 10 to 0, so predict a negative answer.',
      art: graph({ x: [-1, 7], y: [-1, 12], yStep: 2, lines: [{ m: -2, b: 10 }], points: [{ p: [0, 10], label: '(0, 10)', on: 'ne' }, { p: [5, 0], label: '(5, 0)', on: 'ne' }], title: 'Falling 2 for every 1 across', caption: 'From 10 down to 0 in five steps: −10 ÷ 5 = −2.', alt: 'A falling line from (0, 10) to (5, 0)' }),
      steps: { steps: [{ tex: 'm = \\tfrac{0 - 10}{5 - 0}', text: 'Put the point (5, 0) first in both rows. The same order on top and bottom is the rule that stops sign mistakes.' }, { tex: '0 - 10 = -10,\\ \\ 5 - 0 = 5', text: 'The rise is −10 because the height drops by 10. The run is 5, since we move five steps to the right.' }, { tex: 'm = \\tfrac{-10}{5} = -2', text: 'Divide a negative by a positive and the answer is negative. So m = −2, which agrees with the downhill prediction: down 2 for every step across.' }], answer: 'm = -2' },
    },
    {
      kind: 'example',
      head: 'Your battery is a slope',
      body: 'A phone battery falls from 80% to 56% in 2 hours. What is the rate, written as a slope?',
      art: graph({ x: [0, 5], y: [0, 90], yStep: 20, xLabel: 'hours', yLabel: '%', lines: [{ m: -12, b: 80 }], points: [{ p: [0, 80], label: '80% at the start', on: 'ne' }, { p: [2, 56], label: '56% at 2 hours', on: 'ne' }], title: 'Losing 12% an hour', caption: 'The line falls because the battery is losing charge.', alt: 'Battery percent falling from 80 at hour 0 to 56 at hour 2' }),
      steps: { steps: [{ tex: '56 - 80 = -24', text: 'Find the change in battery, which is the rise. It went from 80 down to 56, so the change is negative: the battery lost 24 percentage points.' }, { tex: '\\text{run} = 2\\text{ hours}', text: 'The run is the time that passed, 2 hours. A rate always compares a change in the output with the change in the input, and here the input is time.' }, { tex: 'm = \\tfrac{-24}{2} = -12', text: 'Divide the change by the time. The slope is −12 percent per hour, and the minus sign is there because the battery is losing charge.' }], answer: '-12\\%\\ \\text{per hour}' },
    },
    {
      kind: 'example',
      head: 'Another way: shrink to one step',
      body: 'Dog walking pays $18 for 3 walks. Find the dollars per walk without a formula, by shrinking down to one walk.',
      steps: { steps: [{ tex: '\\text{rise } 18,\\ \\text{run } 3', text: 'Treat dollars as the rise and walks as the run. Slope is the rise divided by the run, which is exactly a rate per walk.' }, { tex: '\\tfrac{18 \\div 3}{3 \\div 3} = \\tfrac{6}{1}', text: 'Shrink the run to a single step by dividing top and bottom by 3. Dividing both by the same number keeps the fraction equal, so the steepness is unchanged.' }, { tex: 'm = 6', text: 'Now the run is 1, so the rise is the slope: $6 for every walk. Check: three walks at $6 each is $18, matching the story.' }], answer: '\\$6\\text{ per walk}' },
    },
    {
      kind: 'example',
      head: 'Another way: count squares on the grid',
      body: 'Find the slope through (2, 1) and (6, 4) by counting squares on the grid instead of subtracting.',
      art: graph({ x: [-1, 8], y: [-2, 6], lines: [{ m: 0.75, b: -0.5 }], stairs: [{ from: [2, 1], run: 4, rise: 3, runLabel: '4 squares', riseLabel: '3 squares' }], points: [{ p: [2, 1], label: '(2, 1)' }, { p: [6, 4], label: '(6, 4)' }], title: 'Count across, then count up', caption: 'The grid does the subtraction for you.', alt: 'A line through (2, 1) and (6, 4) with a staircase of 4 squares across and 3 squares up' }),
      steps: { steps: [{ tex: '\\text{run} = 4', text: 'Start at (2, 1) and count squares to the right until you are above (6, 4). That is 4 squares, because 6 − 2 = 4. Counting is just subtraction made visible.' }, { tex: '\\text{rise} = 3', text: 'Count the squares up from y = 1 to y = 4, which is 3 squares. Going up counts as positive, so the rise is +3.' }, { tex: 'm = \\tfrac{3}{4}', text: 'Put rise over run. The slope is three fourths: the line climbs 3 for every 4 squares across. A slope does not have to be whole, because a fraction is a perfectly good steepness.' }], answer: 'm = \\tfrac34' },
    },
    {
      kind: 'protip',
      head: 'Predict the sign before you compute',
      body: 'Glance at the two points first: if y goes UP as x goes right, the slope must be positive; if y falls, negative. Then compute rise over run. If your sign disagrees with your glance, hunt down the subtraction error.',
      art: flow([{ label: 'Climbing left to right?', color: SKY }, { label: 'Then m is positive', color: EMR }, { label: 'Falling? Then m is negative', color: ROSE }], { title: 'Guess the sign, then check it', caption: 'Predicting the sign first catches a subtraction done in the wrong order.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: mixing the subtraction order',
      body: 'The #1 slope mistake is subtracting one way on top and the other way on the bottom. That flips the sign and turns uphill into downhill. Pick an order, second point minus first, and use it on BOTH rows.',
      compare: { cols: [{ title: 'Consistent', tex: '\\tfrac{y_2 - y_1}{x_2 - x_1}', lines: ['Same point first', 'Correct sign'], tone: 'ok' }, { title: 'Mixed up', tex: '\\tfrac{y_2 - y_1}{x_1 - x_2}', lines: ['Order flipped below', 'Sign reversed'], tone: 'bad' }], note: 'Flip one row and not the other and the slope comes out backwards.' },
      art: ways([{ name: 'Same order', rows: ['8 − 2 = 6', '3 − 1 = 2', '6 ÷ 2 = 3'], end: 'uphill: right' }, { name: 'Mixed order', rows: ['8 − 2 = 6', '1 − 3 = −2', '6 ÷ −2 = −3'], end: 'downhill: wrong' }], { title: 'The points (1, 2) and (3, 8)', caption: 'The line climbs, so a negative slope has to be a mistake.', alt: 'The slope through (1, 2) and (3, 8) worked in the same order, giving 3, and in a mixed order, giving −3' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: the missing hour',
      body: 'A battery log reads 88% at hour 1 and 64% at hour 3. What did hour 2 read? First find the rate of change.',
      art: graph({ x: [0, 5], y: [16, 100], yStep: 12, xLabel: 'hours', yLabel: '%', lines: [{ m: -12, b: 100 }], points: [{ p: [1, 88], label: '88%', on: 'ne' }, { p: [2, 76], label: '76%: the missing hour', on: 'ne', color: ROSE }, { p: [3, 64], label: '64%', on: 'ne' }], title: 'Down 12 every hour', alt: 'Battery percent of 88, 76 and 64 at hours 1, 2 and 3 on a falling line' }),
      steps: { steps: [{ tex: 'm = \\tfrac{64 - 88}{3 - 1}', text: 'Use slope = change in y over change in x, with hour 3 first in both rows. Here the slope is the battery rate in percent per hour.' }, { tex: '\\tfrac{-24}{2} = -12', text: 'The battery lost 24 points over 2 hours, and −24 divided by 2 is −12. A straight line means the rate is the same every hour.' }, { tex: '88 + (-12) = 76', text: 'Hour 2 is one hour after hour 1. Because the rate is steady, add one hour of change to 88: 88 minus 12 is 76.' }, { tex: '76 - 12 = 64', text: 'Check that the next hour also lands right. 76 − 12 is 64, which matches the log at hour 3.' }], answer: '76\\%' },
    },
    {
      kind: 'summary',
      head: 'One number says it all',
      body: 'Slope = rise over run: how far up you go for each step across. From two points, subtract in the same order: (y₂ − y₁) ÷ (x₂ − x₁). Positive climbs, negative falls, and zero is flat. Every real-world rate is a slope.',
      art: graph({ x: [0, 8], y: [0, 12], yStep: 2, lines: [{ m: 3, b: 1, label: 'steep: 3', tag: [2.1, 10.6], end: true }, { m: 0.5, b: 1, label: 'gentle: one half', tag: [4.4, 2.1] }, { m: -1, b: 10, label: 'falling: −1', tag: [4.8, 6.4] }], title: 'Three lines, three slopes', caption: 'One number tells you how steep a line is and which way it leans.', alt: 'A steep line with slope 3, a gentle line with slope one half and a falling line with slope −1' }),
    },
  ],

  'A1-7': [
    {
      kind: 'objective',
      head: 'Graph lines: start, then move',
      body: 'Today you will graph any line from its equation y = mx + b. The secret is two moves: b tells you where to START, and m tells you how to MOVE. Two numbers, one perfect line.',
      art: graph({ x: [-1, 5], y: [-1, 14], yStep: 2, lines: [{ m: 3, b: 2, label: 'y = 3x + 2', tag: [3, 13], end: true }], stairs: [{ from: [0, 2], run: 1, rise: 3 }, { from: [1, 5], run: 1, rise: 3, runLabel: '+1', riseLabel: '+3' }], points: [{ p: [0, 2], label: 'start at 2', on: 'se', color: VIO }, { p: [1, 5] }, { p: [2, 8] }], title: 'Dot the start, then step', caption: 'Start at (0, 2). Go 1 across and 3 up, again and again.', alt: 'The line y = 3x + 2 starting at (0, 2) with stairs of 1 across and 3 up' }),
    },
    {
      kind: 'concept',
      head: 'b is where you START',
      body: 'The number b is the y-intercept: the height where the line crosses the y-axis. It is the value of y when x = 0 — the starting amount before anything happens. On the graph, your first dot is always (0, b).',
      why: 'At x = 0 the term mx becomes m times 0, which is 0, so y = b. Every other x adds the mx piece, but at the y-axis nothing has been added yet. That is why b is the height where the line crosses the y-axis. For y = 3x + 2, putting in x = 0 gives y = 2.',
      formula: { tex: 'y = mx + b', note: 'Set x to zero and only b survives — that is where the line crosses.', parts: [{ sym: 'b', means: 'the y-value when x is zero: the starting dot', tone: 'accent' }, { sym: 'mx', means: 'vanishes at x = 0, which is why b is the start', tone: 'ok' }] },
      art: graph({ x: [-1, 6], y: [-1, 11], yStep: 2, lines: [{ m: 1, b: 4, label: 'y = x + 4', tag: [3.4, 9], end: true }, { m: 1, b: 0, label: 'y = x', tag: [4.2, 3] }], points: [{ p: [0, 4], label: 'b = 4', on: 'se', color: VIO }, { p: [0, 0], label: 'b = 0', on: 'se', color: VIO }], title: 'b sets where the line starts', caption: 'Same slope, different b. Changing b slides the line up or down.', alt: 'Two parallel lines, y = x + 4 starting at 4 and y = x starting at 0' }),
    },
    {
      kind: 'concept',
      head: 'm is how you MOVE',
      body: 'The slope m is glued to the x, and it is your marching order: rise over run. A slope of 3 means "right 1, up 3" from wherever you stand. A slope of −2 means "right 1, DOWN 2".',
      why: 'Moving one step right changes x by 1, so the term mx changes by m. Check with y = 3x + 2: x = 1 gives 5 and x = 2 gives 8, and each step adds 3. Because every step adds the same amount, the points line up straight, and rise over run is m.',
      formula: { tex: 'm = \\dfrac{\\text{rise}}{\\text{run}}', note: 'From the starting dot, step across one and up m.', parts: [{ sym: 'm', means: 'how far up for each single step across', tone: 'accent' }, { sym: '\\text{repeat}', means: 'step again and again to draw the whole line', tone: 'ok' }] },
      art: graph({ x: [-1, 5], y: [-1, 14], yStep: 2, lines: [{ m: 1, b: 2, label: 'm = 1', tag: [4, 4.6] }, { m: 3, b: 2, label: 'm = 3', tag: [2.7, 11.6], end: true }], points: [{ p: [0, 2], label: 'same start', on: 'se', color: VIO }], title: 'Same start, different steepness', caption: 'The line with the bigger m climbs faster.', alt: 'Two lines from (0, 2). The one with slope 3 climbs faster than the one with slope 1' }),
    },
    {
      kind: 'concept',
      head: 'Read m and b straight off the equation',
      body: 'In y = 3x − 4, the slope is the number stuck to x: m = 3. The y-intercept is the lonely number: b = −4, and the minus sign belongs to it. No graphing needed to read a line\'s personality.',
      why: 'The equation y = mx + b is a pattern with two blanks. In y = 3x − 4, matching it piece by piece shows the number multiplying x is 3 and the leftover term is −4, which is the same as + (−4). A sign belongs to the number right after it, so b is −4 and not 4.',
      formula: { tex: 'y = 3x - 4 \\implies m = 3,\\ b = -4', note: 'The form does the work: m sits beside the x, b stands alone.', parts: [{ sym: '3', means: 'beside the x, so it is the slope', tone: 'accent' }, { sym: '-4', means: 'alone at the end, so it is the y-intercept', tone: 'ok' }] },
      art: namedEquation({ m: '3', b: '− 4', mSays: 'slope m = 3', bSays: 'start b = −4', title: 'Which number touches the x?', caption: 'The minus sign belongs to the 4, so the line starts at −4.', alt: 'The equation y = 3x − 4 with the 3 labeled slope and the −4 labeled start' }),
    },
    {
      kind: 'concept',
      head: 'No x? The line is flat',
      body: 'An equation like y = 3 has no x, which means slope 0. The line starts at height 3 and never climbs or falls — a horizontal line, flat as a tabletop. Whatever x you pick, even 100, y is still 3.',
      why: 'In y = 3 there is no x for the input to change, so every input gives the same output. The points (0, 3), (1, 3) and (100, 3) all have height 3. The rise is always 0, so the slope is 0, and writing y = 0x + 3 shows it fits the form y = mx + b.',
      formula: { tex: 'y = 3 \\implies m = 0', note: 'No x term means nothing to climb, so y never changes.', parts: [{ sym: 'm = 0', means: 'zero rise, so the line runs perfectly level', tone: 'accent' }, { sym: 'y = 3', means: 'every point on it has a height of 3', tone: 'ok' }] },
      art: graph({ x: [-1, 6], y: [-1, 7], lines: [{ m: 0, b: 3, label: 'y = 3', tag: [5, 4] }], points: [{ p: [0, 3], label: '(0, 3)', on: 'ne' }, { p: [2, 3], label: '(2, 3)', on: 's' }, { p: [4, 3], label: '(4, 3)', on: 's' }], title: 'Every point has height 3', caption: 'Move across as far as you like. The height never changes.', alt: 'A flat line at height 3 through (0, 3), (2, 3) and (4, 3)' }),
    },
    {
      kind: 'concept',
      head: 'A negative m tips the line downhill',
      body: 'Every step across still moves you m up — but when m is negative, "up" means down. From the starting dot, go across 1 and DOWN 2 for a slope of −2. The line falls as you read left to right.',
      why: 'The formula says each step right adds m to y. If m is −2, adding −2 is the same as subtracting 2, so y drops by 2 per step. Starting at b = 6, the heights go 6, 4, 2, 0, which is a line falling as you read left to right.',
      art: graph({ x: [-1, 5], y: [-4, 8], yStep: 2, lines: [{ m: -2, b: 6, label: 'y = −2x + 6', tag: [2.2, 4.4] }], stairs: [{ from: [0, 6], run: 1, rise: -2, runLabel: '+1', riseLabel: '−2' }], points: [{ p: [0, 6], label: 'start', on: 'w', color: VIO }, { p: [1, 4] }], title: 'Across 1, down 2', caption: 'The heights go 6, 4, 2, 0. The line falls.', alt: 'The line y = −2x + 6 starting at (0, 6) with a stair 1 across and 2 down' }),
      formula: { tex: 'y = mx + b,\\quad m < 0', note: 'A negative slope is a staircase you walk down.', parts: [{ sym: 'm < 0', means: 'each step across takes you down', tone: 'bad' }, { sym: 'b', means: 'still just the starting dot on the y-axis', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Negative slope: y = −2x + 3',
      body: 'Graph y = −2x + 3. Where is the starting dot, and how do you move from it?',
      art: graph({ x: [-2, 5], y: [-5, 7], yStep: 2, lines: [{ m: -2, b: 3 }], stairs: [{ from: [0, 3], run: 1, rise: -2 }, { from: [1, 1], run: 1, rise: -2 }], points: [{ p: [0, 3], label: '(0, 3)', on: 'ne', color: VIO }, { p: [1, 1], label: '(1, 1)', on: 'ne' }, { p: [2, -1], label: '(2, −1)', on: 'sw' }], title: 'Start at 3, step 1 across and 2 down', alt: 'The line y = −2x + 3 through (0, 3), (1, 1) and (2, −1)' }),
      steps: { steps: [{ tex: 'b = 3 \\to (0,\\ 3)', text: 'Read b, the number standing alone. At x = 0 the line has height 3, so the first dot goes on the y-axis at (0, 3).' }, { tex: 'm = -2 = \\tfrac{-2}{1}', text: 'Read the slope, the number multiplying x. Write it as −2 over 1: the rise is −2 and the run is 1, so we go across 1 and down 2.' }, { tex: '(0,\\ 3) \\to (1,\\ 1)', text: 'Step from the first dot: x goes from 0 to 1, and y goes down 2 from 3 to 1. Check in the equation: −2(1) + 3 = 1, so (1, 1) is on the line.' }, { tex: '(1,\\ 1) \\to (2,\\ -1)', text: 'Repeat the same step from the new dot to reach (2, −1). Then draw a straight line through the dots and extend it both ways; it falls as you read left to right.' }], answer: 'm = -2,\\ b = 3' },
    },
    {
      kind: 'example',
      head: 'Both negative: y = −x − 4',
      body: 'Graph y = −x − 4. There is no number written in front of x, so what is the slope?',
      art: graph({ x: [-6, 3], y: [-8, 3], lines: [{ m: -1, b: -4 }], stairs: [{ from: [0, -4], run: 1, rise: -1 }], points: [{ p: [0, -4], label: 'start (0, −4)', on: 'ne', color: VIO }, { p: [1, -5], label: '(1, −5)', on: 'ne' }], yStep: 2, title: 'Start at −4, step 1 across and 1 down', caption: 'A negative b puts the starting dot below zero.', alt: 'The line y = −x − 4 starting at (0, −4) and stepping down to (1, −5)' }),
      steps: { steps: [{ tex: '-x = -1 \\cdot x', text: 'A lone minus in front of x means x is multiplied by −1, just as a plain x means 1 times x. So the slope is m = −1.' }, { tex: 'y = -1x + (-4)', text: 'Rewrite the subtraction as adding a negative, so the form y = mx + b is clear. That shows b = −4, and the minus sign belongs to the 4.' }, { tex: '(0,\\ -4)', text: 'Plot the start on the y-axis. A negative b means the dot is below the x-axis, 4 units down from the origin.' }, { tex: '(0,\\ -4) \\to (1,\\ -5)', text: 'Step the slope −1 over 1: across 1 and down 1. From (0, −4) that lands on (1, −5), and −1 − 4 = −5 checks in the equation. Join the dots; the line keeps falling.' }], answer: 'm = -1,\\ b = -4' },
    },
    {
      kind: 'example',
      head: 'Start simple: read y = 5x + 2',
      body: 'Name the slope and the y-intercept of y = 5x + 2.',
      steps: { steps: [{ tex: 'y = mx + b', text: 'Line the equation up with the slope-intercept form y = mx + b. The form is a template, and your equation is one filled-in copy of it.' }, { tex: 'm = 5', text: 'The number multiplying x sits in the m spot, so the slope is 5. It says the line rises 5 for every 1 step across.' }, { tex: 'b = 2', text: 'The number standing alone sits in the b spot, so the y-intercept is 2. Putting in x = 0 gives y = 5(0) + 2 = 2, so the line crosses the y-axis at (0, 2).' }], answer: 'm = 5,\\ b = 2' },
    },
    {
      kind: 'example',
      head: 'Plot it: y = 3x + 2',
      body: 'Graph y = 3x + 2 by dotting the start and then stepping with the slope.',
      art: graph({ x: [-1, 4], y: [-1, 14], yStep: 2, lines: [{ m: 3, b: 2 }], stairs: [{ from: [0, 2], run: 1, rise: 3 }, { from: [1, 5], run: 1, rise: 3 }], points: [{ p: [0, 2], label: '(0, 2)', on: 'se', color: VIO }, { p: [1, 5], label: '(1, 5)' }, { p: [2, 8], label: '(2, 8)' }], title: 'Start at 2, step up 3', alt: 'The line y = 3x + 2 through (0, 2), (1, 5) and (2, 8) with stairs' }),
      steps: { steps: [{ tex: '(0,\\ 2)', text: 'The y-intercept is b = 2, so put the first dot on the y-axis at height 2. Every other point of the line is measured from this anchor.' }, { tex: '(0,\\ 2) \\to (1,\\ 5)', text: 'The slope 3 means rise 3 over run 1. Go right 1 and up 3 from the first dot to reach (1, 5). Check: 3(1) + 2 = 5.' }, { tex: '(1,\\ 5) \\to (2,\\ 8)', text: 'Repeat the same step from the new dot. A line has the same slope everywhere, so each step looks identical: right 1, up 3 gives (2, 8).' }, { tex: '\\text{ruler through } (0,2),\\ (1,5),\\ (2,8)', text: 'Connect the dots with a ruler and extend the line. Two points are enough to fix a line, and the third is a check that you did not slip.' }], answer: 'y = 3x + 2' },
    },
    {
      kind: 'example',
      head: 'Watch the minus: y = 3x − 4',
      body: 'Where does y = 3x − 4 start, and what is its slope?',
      art: graph({ x: [-1, 5], y: [-6, 11], yStep: 2, lines: [{ m: 3, b: -4 }], stairs: [{ from: [0, -4], run: 1, rise: 3, runLabel: '+1', riseLabel: '+3' }], points: [{ p: [0, -4], label: '(0, −4)', on: 'w', color: VIO }, { p: [1, -1] }], title: 'A negative b starts below zero', caption: 'The minus belongs to the 4, so the start is (0, −4).', alt: 'The line y = 3x − 4 starting at (0, −4) with a stair 1 across and 3 up' }),
      steps: { steps: [{ tex: 'y = 3x + (-4)', text: 'Rewrite subtracting 4 as adding −4. This is allowed because subtraction means adding the opposite, and it shows the lone number is −4 with its sign.' }, { tex: 'm = 3,\\ b = -4', text: 'Compare with y = mx + b. The number beside x is m = 3, and the standalone number is b = −4, so the sign stays with the 4.' }, { tex: '(0,\\ -4)', text: 'The start is on the y-axis, 4 units below the x-axis. Check: putting x = 0 into the equation gives y = 3(0) − 4 = −4.' }, { tex: '(0,\\ -4) \\to (1,\\ -1)', text: 'The slope is a cheerful positive 3, so from the start go right 1 and up 3 to reach (1, −1). The line climbs even though it starts below zero.' }], answer: '(0,\\ -4),\\ m = 3' },
    },
    {
      kind: 'example',
      head: 'The scooter ride: y = 2 + 0.15m',
      body: 'A scooter app charges $2 to unlock plus $0.15 per minute, so the cost is y = 2 + 0.15m. What does a 20-minute ride cost?',
      steps: { steps: [{ tex: '\\text{start} = 2', text: 'The unlock fee is charged once, before you move, so it is the starting value b. It does not grow with the minutes.' }, { tex: '\\text{slope} = 0.15', text: 'The per-minute price repeats for every minute, so it multiplies the input. That makes it the slope: 15 cents added per minute. (In this rule the letter m stands for minutes, not for the slope.)' }, { tex: 'y = 2 + 0.15(20)', text: 'Substitute 20 minutes for m in the rule. The 20 is multiplied by the rate only, not by the unlock fee.' }, { tex: '0.15(20) = 3,\\ \\ 2 + 3 = 5', text: 'Multiply first: 0.15 times 20 is 3.00, which is $3 of riding. Then add the $2 unlock fee to get a total of $5.' }], answer: '\\$5' },
    },
    {
      kind: 'example',
      head: 'A plant on the graph: h = 4 + 3w',
      body: 'A plant starts 4 cm tall and grows 3 cm each week, so h = 4 + 3w. How tall is it at week 5?',
      steps: { steps: [{ tex: 'b = 4', text: 'The plant had height 4 before any weeks passed, so 4 is the starting value b, where the line crosses the height axis.' }, { tex: 'm = 3', text: 'It gains 3 cm every week, the same amount each time, so 3 is the slope: a rise of 3 for a run of 1 week.' }, { tex: 'h = 4 + 3(5)', text: 'Substitute w = 5. The 5 goes only where w is, so only the growth is multiplied by 5, not the starting height.' }, { tex: '3(5) = 15,\\ \\ 4 + 15 = 19', text: 'Five weeks of growth is 15 cm. Add that to the starting 4 cm to get a height of 19 cm.' }], answer: '19\\text{ cm}' },
    },
    {
      kind: 'example',
      head: 'Another way: make a quick table',
      body: 'Not sure of your graph of y = 2x + 1? Build a quick table with easy inputs and plot the results.',
      art: plotGrid([{ x: 0, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 5 }], { join: true, range: { x: [0, 4], y: [0, 8] }, title: 'Three rows and the line appears', caption: 'You never need more than two points, but a third confirms you did it right.' }),
      steps: { steps: [{ tex: 'x = 0:\\ y = 2(0) + 1 = 1', text: 'Start with x = 0 because it wipes out the 2x term. The output is just b, which gives the point (0, 1) on the y-axis.' }, { tex: 'x = 1:\\ y = 2(1) + 1 = 3', text: 'Try x = 1. Multiply 2 by 1 to get 2, then add 1 to get 3. The point is (1, 3).' }, { tex: 'x = 2:\\ y = 2(2) + 1 = 5', text: 'Try x = 2. Two times two is 4, plus 1 is 5, giving (2, 5). Each step in x added 2 to y, which is the slope.' }, { tex: '(0,1),\\ (1,3),\\ (2,5)', text: 'Plot all three. If they sit on one straight line, the equation and graph agree, because a linear equation always makes a straight line.' }], answer: '(0,1),\\ (1,3),\\ (2,5)' },
    },
    {
      kind: 'example',
      head: 'Another way: walk the savings line',
      body: 'Savings follow s = 15 + 5w. Find the savings at week 6 by walking along the line instead of plugging in.',
      art: graph({ x: [0, 8], y: [0, 60], yStep: 10, xLabel: 'weeks', yLabel: '$', lines: [{ m: 5, b: 15 }], points: [{ p: [0, 15], label: 'start: $15', on: 'se', color: VIO }, { p: [6, 45], label: '$45 at week 6', on: 'nw' }], title: 'Start at 15, add 5 a week', alt: 'A savings line starting at 15 dollars and reaching 45 dollars at week 6' }),
      steps: { steps: [{ tex: 's = 15', text: 'Stand at the start. At week 0 you have $15, which is b, the value before any step across.' }, { tex: '+5 \\text{ per week}', text: 'The slope is 5, so every week is one step across and $5 up. Each stair is the same size on a straight line.' }, { tex: '20,\\ 25,\\ 30,\\ 35,\\ 40,\\ 45', text: 'Walk six steps, adding 5 each time, and count them: weeks 1 through 6 give 20, 25, 30, 35, 40 and 45.' }, { tex: '15 + 5(6) = 45', text: 'Check against the formula. Six steps of 5 is 30, and adding the starting 15 gives 45, the same answer the walk gave.' }], answer: '\\$45' },
    },
    {
      kind: 'protip',
      head: 'Dot the start BEFORE you think about slope',
      body: 'Always plot (0, b) first — it anchors the whole line. Then apply rise over run from that dot, and again from the new dot. Start, move, move: three dots make a line you can trust.',
      art: flow([{ label: 'Find b and dot it', color: SKY }, { label: 'Only then read m', color: AMB }, { label: 'Step the slope from that dot', color: EMR }], { title: 'Start first, slope second' }),
    },
    {
      kind: 'trap',
      head: 'Trap: swapping m and b',
      body: 'In y = 2x + 5, kids often start at 2 and climb 5. That is backwards! The slope is the number STUCK TO x (m = 2). The number standing alone is the start (b = 5). Read it as "start at 5, climb 2 each step."',
      compare: { cols: [{ title: 'y = 2x + 5', tex: 'm = 2,\\ b = 5', lines: ['Starts at 5', 'Climbs by 2'], tone: 'ok' }, { title: 'y = 5x + 2', tex: 'm = 5,\\ b = 2', lines: ['Starts at 2', 'Climbs by 5'], tone: 'bad' }], note: 'Swap them and you change both where it starts and how fast it climbs.' },
      art: graph({ x: [-1, 5], y: [-1, 18], yStep: 3, lines: [{ m: 2, b: 5, label: 'y = 2x + 5', tag: [3.2, 9.2] }, { m: 5, b: 2, label: 'y = 5x + 2', tag: [2.2, 15.4], end: true }], points: [{ p: [0, 5], color: AMB }, { p: [0, 2], color: SKY }], title: 'These are two different lines', caption: 'Swapping m and b changes where the line starts and how fast it climbs.', alt: 'The lines y = 2x + 5 and y = 5x + 2, with different starts and different steepness' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: where it crosses the floor',
      body: 'The line y = 4x − 8 starts below zero. Where does it cross the x-axis?',
      art: graph({ x: [-1, 5], y: [-10, 10], yStep: 2, lines: [{ m: 4, b: -8, label: 'y = 4x − 8', tag: [3.2, 7.5], end: true }], points: [{ p: [2, 0], label: 'crosses at (2, 0)', on: 'se', color: ROSE }], title: 'The height is zero here', caption: 'Set y to 0 and solve for x.', alt: 'The line y = 4x − 8 crossing the x-axis at (2, 0)' }),
      steps: { steps: [{ tex: 'y = 0', text: 'Every point on the x-axis has height 0. So the crossing is the point where y equals 0, and we only need to find x.' }, { tex: '0 = 4x - 8', text: 'Put 0 in place of y in the equation. Now there is only one unknown, x, so we can solve for it.' }, { tex: '8 = 4x', text: 'Add 8 to both sides. Adding the same number to both sides keeps the equation balanced and moves the −8 away from the x term.' }, { tex: 'x = 8 \\div 4 = 2', text: 'Divide both sides by 4, the number multiplying x. This undoes the multiplication and leaves x alone, so x = 2.' }, { tex: '4(2) - 8 = 0', text: 'Check by substituting x = 2 into the original equation. 8 − 8 gives 0, so the point (2, 0) is on the line.' }], answer: '(2,\\ 0)' },
    },
    {
      kind: 'summary',
      head: 'Two numbers, one line',
      body: 'y = mx + b is a recipe. START at (0, b), then MOVE right 1 and up m, or down if m is negative. m is the number attached to x, and b is the number alone. Flat lines like y = 3 have m = 0.',
      art: graph({ x: [-2, 5], y: [-2, 13], yStep: 2, lines: [{ m: 2, b: 3, label: 'y = 2x + 3', tag: [3.2, 11.5], end: true }], stairs: [{ from: [0, 3], run: 1, rise: 2, runLabel: '1', riseLabel: 'm = 2' }], points: [{ p: [0, 3], label: 'b = 3', on: 'nw', color: VIO }, { p: [1, 5] }], title: 'b starts it, m moves it', alt: 'The line y = 2x + 3 with b = 3 marked on the y-axis and a stair of 1 across and 2 up' }),
    },
  ],

  'A1-8': [
    {
      kind: 'objective',
      head: 'Write the line\'s equation yourself',
      body: 'Today you flip the game: instead of reading equations, you WRITE them. From a slope and a start, a table, two points, or a story, you will build y = mx + b yourself. Find the start, find the move — done.',
      art: graph({ x: [-1, 5], y: [-1, 16], yStep: 3, lines: [{ m: 3, b: 3 }], stairs: [{ from: [0, 3], run: 1, rise: 3, runLabel: '1', riseLabel: 'm = 3' }], points: [{ p: [0, 3], label: 'b = 3', on: 'nw', color: VIO }, { p: [1, 6] }], title: 'Start 3, move 3: y = 3x + 3', caption: 'Read b where the line crosses the y-axis. Read m from the stair.', alt: 'A line crossing the y-axis at 3 with a stair of 1 across and 3 up' }),
    },
    {
      kind: 'concept',
      head: 'Every line is start + move',
      body: 'To write a line\'s equation you need two facts: the START b (the value at x = 0) and the MOVE m (the change per step). Put them into y = mx + b. The template never changes. Only the two numbers do.',
      why: 'A line is a start plus a repeated move. After x steps of size m you have added m times x to the start, so y = b + mx, which is the same as y = mx + b. A start of 3 and a move of 2 gives 3, 5, 7, 9, which are the values of y = 2x + 3. Knowing the two numbers rebuilds the whole line.',
      formula: { tex: 'y = mx + b', note: 'Find where it starts, find how it moves, and the equation is written.', parts: [{ sym: 'b', means: 'the starting value, where x is zero', tone: 'accent' }, { sym: 'm', means: 'the repeating change, per single step', tone: 'ok' }] },
      art: graph({ x: [-1, 5], y: [-1, 12], yStep: 2, lines: [{ m: 2, b: 3 }], stairs: [{ from: [0, 3], run: 1, rise: 2, riseLabel: '+2' }, { from: [1, 5], run: 1, rise: 2, riseLabel: '+2' }, { from: [2, 7], run: 1, rise: 2, riseLabel: '+2' }], points: [{ p: [0, 3], label: 'start 3', on: 'nw', color: VIO }, { p: [1, 5] }, { p: [2, 7] }, { p: [3, 9] }], title: 'Start 3, move 2: y = 2x + 3', caption: 'The heights go 3, 5, 7, 9.', alt: 'A line starting at 3 and climbing 2 for each step across' }),
    },
    {
      kind: 'concept',
      head: 'From a table: jump, then start',
      body: 'In a table where x goes up by 1, look at how much y JUMPS each step. That jump is m. The y-value at x = 0 is b. If the table skips x = 0, step the pattern backward until you reach it.',
      why: 'At x = 0 the mx part is zero, so the y-value in that row is b with nothing added. Each time x rises by 1, y changes by m, so the gap between neighboring rows is m. If the table skips x = 0, undo one step by subtracting the jump: a row of 8 at x = 1 and a jump of 5 means 3 at x = 0.',
      formula: { tex: 'm = \\dfrac{\\text{jump in y}}{\\text{step in x}} \\qquad b = y \\text{ at } x = 0', note: 'The jump between rows is m; the row at x = 0 is b.', parts: [{ sym: '\\text{jump in y}', means: 'the jump in y from one row to the next', tone: 'accent' }, { sym: 'y \\text{ at } 0', means: 'the row where x is zero gives b directly', tone: 'ok' }] },
      art: mapping([['0', '3'], ['1', '8'], ['2', '13']], { left: 'x', right: 'y', rule: 'y = 5x + 3', title: '3, 8, 13: jumps of 5', caption: 'At x = 0, y is 3, so b = 3. Each row adds 5, so m = 5.', alt: 'A table of values: 0 goes to 3, 1 goes to 8 and 2 goes to 13' }),
    },
    {
      kind: 'concept',
      head: 'From two points: slope first, then b',
      body: 'Two points pin down one line. First find the slope m = (y₂ − y₁) ÷ (x₂ − x₁). Then put either point into y = mx + b and solve for the only unknown left, b.',
      why: 'A line has one steepness, so the slope worked out from any two of its points is the same. Once m is known, the equation y = mx + b has only b left unknown. Putting a real point in, like (1, 5) with m = 3, gives 5 = 3 + b, which is one simple equation that pins b to 2.',
      formula: { tex: 'm = \\dfrac{y_2 - y_1}{x_2 - x_1},\\ \\text{then } b = y - mx', note: 'Slope from the pair, then rearrange to recover b.', parts: [{ sym: 'm', means: 'comes from the two points alone', tone: 'accent' }, { sym: 'b = y - mx', means: 'put either point back in to free b', tone: 'ok' }] },
      art: graph({ x: [-1, 5], y: [-2, 14], yStep: 2, lines: [{ m: 3, b: 2 }], stairs: [{ from: [1, 5], run: 2, rise: 6, runLabel: 'run 2', riseLabel: 'rise 6' }], points: [{ p: [1, 5], label: '(1, 5)' }, { p: [3, 11], label: '(3, 11)' }, { p: [0, 2], label: 'b = 2', on: 'se', color: VIO }], title: 'm = 6 ÷ 2 = 3, then 5 = 3(1) + b', caption: 'So b = 2, and the line is y = 3x + 2.', alt: 'A line through (1, 5) and (3, 11) that crosses the y-axis at 2' }),
    },
    {
      kind: 'concept',
      head: 'From a story: fee vs. per',
      body: 'Stories hand you m and b in costume. A one-time amount — a sign-up fee, a starting height, a candle\'s full length — is b. A "per hour" or "per month" amount is m, and it is NEGATIVE when things shrink.',
      why: 'A fee paid once adds the same amount to the total no matter how many times you use the service, so it is a constant, which is b. A charge that repeats grows with x, so it multiplies x, which is m. When something shrinks, each step adds a negative amount, so m is negative.',
      formula: { tex: '\\text{cost} = (\\text{rate})x + \\text{fee}', note: 'A one-off fee is b. A repeating charge is m.', parts: [{ sym: '\\text{fee}', means: 'paid once, so it belongs with b', tone: 'accent' }, { sym: '\\text{rate}', means: 'paid every time, so it multiplies x', tone: 'ok' }] },
      art: graph({ x: [0, 6], y: [0, 90], yStep: 15, xLabel: 'months', yLabel: '$', lines: [{ m: 10, b: 25 }], stairs: [{ from: [2, 45], run: 1, rise: 10, runLabel: '1 month', riseLabel: '$10: the rate' }], points: [{ p: [0, 25], label: '$25: the fee', on: 'se', color: VIO }, { p: [2, 45] }, { p: [3, 55] }], title: '$25 to join, then $10 a month', caption: 'The fee is where the line starts. The rate is how it climbs.', alt: 'A cost line starting at 25 dollars and climbing 10 dollars each month' }),
    },
    {
      kind: 'example',
      head: 'A falling line: (0, 5) and (4, −3)',
      body: 'Write the equation of the line through (0, 5) and (4, −3). Find the slope first, then the y-intercept.',
      art: graph({ x: [-1, 6], y: [-5, 7], yStep: 2, lines: [{ m: -2, b: 5 }], stairs: [{ from: [0, 5], run: 4, rise: -8, runLabel: 'run 4', riseLabel: 'rise −8' }], points: [{ p: [0, 5], label: '(0, 5)', on: 'w', color: VIO }, { p: [4, -3], label: '(4, −3)', on: 'sw' }], title: '−8 ÷ 4 = −2, and b = 5', alt: 'A falling line from (0, 5) to (4, −3) with a staircase across 4 and down 8' }),
      steps: { steps: [{ tex: 'm = \\tfrac{-3 - 5}{4 - 0}', text: 'Use slope = change in y over change in x, with (4, −3) first in both rows. The same order on top and bottom keeps the sign correct.' }, { tex: 'm = \\tfrac{-8}{4} = -2', text: 'Subtract: −3 − 5 is −8, and 4 − 0 is 4. A negative divided by a positive is negative, so the line falls 2 per step, as the points go downhill.' }, { tex: 'b = 5', text: 'The point (0, 5) has x = 0, so it sits on the y-axis, and its y-value is the y-intercept. No algebra is needed for b.' }, { tex: 'y = -2x + 5', text: 'Put m = −2 and b = 5 into y = mx + b. Check with the other point: −2(4) + 5 = −3, which matches (4, −3).' }], answer: 'y = -2x + 5' },
    },
    {
      kind: 'example',
      head: 'A negative start: (0, −2) and (3, 7)',
      body: 'Write the equation of the line through (0, −2) and (3, 7).',
      art: graph({ x: [-2, 5], y: [-6, 10], yStep: 2, lines: [{ m: 3, b: -2 }], stairs: [{ from: [0, -2], run: 3, rise: 9, runLabel: 'run 3', riseLabel: 'rise 9' }], points: [{ p: [0, -2], label: '(0, −2)', on: 'w', color: VIO }, { p: [3, 7], label: '(3, 7)' }], title: '9 ÷ 3 = 3, and b = −2', caption: 'The line starts below zero and climbs 3 for each step across.', alt: 'A line from (0, −2) to (3, 7) with a staircase across 3 and up 9' }),
      steps: { steps: [{ tex: 'm = \\tfrac{7 - (-2)}{3 - 0}', text: 'Slope is change in y over change in x. Use (3, 7) first in both rows, and keep the parentheses around −2 so the minus sign does not get lost.' }, { tex: '7 - (-2) = 9,\\ \\ 3 - 0 = 3', text: 'Subtracting a negative is the same as adding the positive, so 7 + 2 = 9. The run is 3 across.' }, { tex: 'm = \\tfrac{9}{3} = 3', text: 'Divide 9 by 3. The positive slope 3 matches the points, since y rises from −2 to 7 as x moves right.' }, { tex: 'b = -2', text: 'The point (0, −2) is on the y-axis, so b = −2 directly, and the negative sign belongs to it.' }, { tex: 'y = 3x - 2', text: 'Put m = 3 and b = −2 into y = mx + b, and write + (−2) as a minus. Check (3, 7): 3(3) − 2 = 7.' }], answer: 'y = 3x - 2' },
    },
    {
      kind: 'example',
      head: 'The draining tank: 40 liters, −6 an hour',
      body: 'A tank starts with 40 liters and drains 6 liters every hour. Write the equation, then say when it is empty.',
      art: graph({ x: [0, 9], y: [0, 50], yStep: 10, xLabel: 'hours', yLabel: 'liters', lines: [{ m: -6, b: 40 }], points: [{ p: [0, 40], label: 'starts at 40', on: 'ne', color: VIO }, { p: [5, 10], label: '10 left at 5 hours', on: 'ne' }], title: 'Draining means a negative slope', caption: 'The line falls 6 liters every hour.', alt: 'Liters falling from 40 at hour 0 to 10 at hour 5' }),
      steps: { steps: [{ tex: 'b = 40', text: 'The amount at hour 0 is the starting value, so b = 40. It is a one-time amount, there before any hours pass.' }, { tex: 'm = -6', text: 'The tank loses 6 liters each hour, so each step across adds −6 to the amount. Losing means the rate is negative.' }, { tex: 'y = -6x + 40', text: 'Put m and b into y = mx + b. Check at x = 5: −30 + 40 = 10 liters, which matches 40 − 5 × 6.' }, { tex: '0 = -6x + 40 \\implies x = \\tfrac{40}{6} \\approx 6.7', text: 'To find when it is empty, set y = 0. Add 6x to both sides to get 6x = 40, then divide by 6. That gives about 6.7 hours, which is not a whole hour, and that is fine.' }], answer: 'y = -6x + 40' },
    },
    {
      kind: 'example',
      head: 'Start simple: m = 5, b = 1',
      body: 'A line has slope 5 and y-intercept 1. Write its equation.',
      art: graph({ x: [-1, 4], y: [-3, 18], yStep: 3, lines: [{ m: 5, b: 1, label: 'y = 5x + 1', tag: [2.6, 15.6], end: true }], stairs: [{ from: [0, 1], run: 1, rise: 5, riseLabel: 'm = 5' }], points: [{ p: [0, 1], label: 'b = 1', on: 'nw', color: VIO }, { p: [1, 6] }], title: 'Start at 1, climb 5', alt: 'The line y = 5x + 1 starting at 1 with a stair of 1 across and 5 up' }),
      steps: { steps: [{ tex: 'y = mx + b', text: 'Begin with the slope-intercept template. It describes every non-vertical line, and only the two numbers m and b change from line to line.' }, { tex: 'm = 5,\\ b = 1', text: 'List what you were given. The slope is the move and the y-intercept is the start, so sort them into the right blanks before you write.' }, { tex: 'y = 5x + 1', text: 'Replace m with 5 and b with 1. The 5 goes next to x because it multiplies x, and the 1 stands alone. Check: at x = 0, y = 1, as it should.' }], answer: 'y = 5x + 1' },
    },
    {
      kind: 'example',
      head: 'From a table: 0 → 3, 1 → 8, 2 → 13',
      body: 'A table shows 0 → 3, 1 → 8, 2 → 13. Write the equation of the line.',
      steps: { steps: [{ tex: '8 - 3 = 5,\\ \\ 13 - 8 = 5', text: 'Find how much y changes between rows. Both jumps are 5, and a constant jump is what tells you the table is linear.' }, { tex: 'm = \\tfrac{5}{1} = 5', text: 'Since x rises by 1 each row, the jump in y is the change in y per single step across, which is the slope, 5.' }, { tex: 'b = 3', text: 'The row where x = 0 has y = 3. At x = 0 the mx term is zero, so that y-value is the y-intercept b.' }, { tex: 'y = 5x + 3', text: 'Put m = 5 and b = 3 into y = mx + b. Check the last row: 5(2) + 3 = 13, which matches the table.' }], answer: 'y = 5x + 3' },
    },
    {
      kind: 'example',
      head: 'The gym story: $25 plus $10 a month',
      body: 'A gym charges a $25 sign-up fee plus $10 per month. Write the equation for the total cost y after x months.',
      steps: { steps: [{ tex: 'b = 25', text: 'The sign-up fee is paid once, at the start, whatever x is. A one-time amount does not multiply x, so it is the y-intercept b.' }, { tex: 'm = 10', text: 'The $10 is charged again every month, so each step across adds 10 to the cost. A repeating amount is the slope.' }, { tex: 'y = 10x + 25', text: 'Put the rate beside x and the fee alone. Check x = 3 months: 10(3) + 25 = 55, which is $25 plus three $10 payments.' }], answer: 'y = 10x + 25' },
    },
    {
      kind: 'example',
      head: 'The burning candle: 20 cm, −2 per hour',
      body: 'A candle starts 20 cm tall and burns 2 cm every hour. Write an equation for its height h after t hours.',
      art: graph({ x: [0, 11], y: [0, 24], yStep: 4, xLabel: 'hours', yLabel: 'cm', lines: [{ m: -2, b: 20 }], points: [{ p: [0, 20], label: '20 cm at the start', on: 'ne', color: VIO }, { p: [3, 14], label: '14 cm at 3 hours', on: 'ne' }], title: 'h = 20 − 2t', caption: 'The candle shrinks, so the slope is negative.', alt: 'Candle height falling from 20 cm to 14 cm at 3 hours' }),
      steps: { steps: [{ tex: 'b = 20', text: 'At hour 0 the candle is at full height, 20 cm. That starting value, before any time passes, is b.' }, { tex: 'm = -2', text: 'The height goes down 2 cm each hour, and going down means adding a negative. So the slope is −2, not 2.' }, { tex: 'h = 20 - 2t', text: 'Put m and b into the form, and write + (−2t) as − 2t. The variable is t instead of x, which changes nothing about how the rule works.' }, { tex: 'h(3) = 20 - 2(3) = 14', text: 'Test with 3 hours: 2 times 3 is 6, and 20 − 6 is 14 cm. That is believable, since 3 hours burned 6 cm off a 20 cm candle.' }], answer: 'h = 20 - 2t' },
    },
    {
      kind: 'example',
      head: 'Two points: (0, 6) and (2, 12)',
      body: 'Write the equation of the line through (0, 6) and (2, 12).',
      steps: { steps: [{ tex: 'm = \\tfrac{12 - 6}{2 - 0}', text: 'Use slope = change in y over change in x, taking (2, 12) first in both rows so the order matches.' }, { tex: 'm = \\tfrac{6}{2} = 3', text: 'Subtract on top (12 − 6 = 6) and on the bottom (2 − 0 = 2), then divide. The slope is 3.' }, { tex: 'b = 6', text: 'The point (0, 6) has x = 0, so it is the y-intercept itself. A point on the y-axis hands you b for free.' }, { tex: 'y = 3x + 6', text: 'Put m = 3 and b = 6 into y = mx + b. Check the other point: 3(2) + 6 = 12, which matches (2, 12).' }], answer: 'y = 3x + 6' },
    },
    {
      kind: 'example',
      head: 'Another way: walk back to x = 0',
      body: 'A line passes through (1, 5) with slope 3. Find b by walking back to x = 0 instead of using algebra.',
      art: graph({ x: [-1, 4], y: [-2, 12], yStep: 2, lines: [{ m: 3, b: 2 }], stairs: [{ from: [1, 5], run: -1, rise: -3, runLabel: '1 back', riseLabel: '3 down' }], points: [{ p: [1, 5], label: '(1, 5)', on: 'se' }, { p: [0, 2], label: 'b = 2', on: 'se', color: VIO }], title: 'Step backwards to the y-axis', caption: 'One step left goes down 3, from 5 to 2.', alt: 'From the point (1, 5) a stair goes 1 back and 3 down to (0, 2)' }),
      steps: { steps: [{ tex: 'm = 3 = \\tfrac{3}{1}', text: 'A slope of 3 means each step right goes up 3, so each step LEFT must go down 3. Going back is just the reverse of the move.' }, { tex: 'x:\\ 1 \\to 0', text: 'We want the y-intercept, which lives at x = 0. From x = 1 that is exactly one step left, so we need only one reverse move.' }, { tex: 'y = 5 - 3 = 2', text: 'Move down 3 from height 5 to get 2. So the point (0, 2) is on the line, and its height is the y-intercept, b = 2.' }, { tex: 'y = 3x + 2', text: 'Put m = 3 and b = 2 into y = mx + b. Check the given point: 3(1) + 2 = 5, which matches (1, 5).' }], answer: 'y = 3x + 2' },
    },
    {
      kind: 'example',
      head: 'Another way: turn the story into a table',
      body: 'The temperature starts at 55° and rises 3° each hour. Write the equation by making a table first.',
      art: plotGrid([{ x: 0, y: 55 }, { x: 1, y: 58 }, { x: 2, y: 61 }], { join: true, range: { x: [0, 4], y: [50, 64] }, xLabel: 'hours', yLabel: 'deg', title: 'A story becomes rows, then a line' }),
      steps: { steps: [{ tex: '0 \\to 55,\\ 1 \\to 58,\\ 2 \\to 61', text: 'Build the rows from the story. Hour 0 is 55, and each hour adds 3, giving 58 and then 61. A table makes the pattern visible.' }, { tex: 'm = 3', text: 'The jump between rows is +3, and the rows are one hour apart, so the change in temperature per hour is 3. That is the slope.' }, { tex: 'b = 55', text: 'The hour 0 row is 55. At x = 0 only b is left, so b = 55 is the starting temperature.' }, { tex: 'y = 3x + 55', text: 'Put m and b into y = mx + b. Check hour 2: 3(2) + 55 = 61, which matches the table.' }], answer: 'y = 3x + 55' },
    },
    {
      kind: 'protip',
      head: 'Always test-drive your equation',
      body: 'Before you circle an answer, plug a known point into your equation. Wrote y = 3x + 2 from (1, 5) and (3, 11)? Check: 3 × 3 + 2 = 11. Ten seconds of checking catches almost every slip.',
      art: flow([{ label: 'Pick a row you already know' }, { label: 'Put its x into your equation' }, { label: 'Does the y match?' }], { title: 'Test-drive before you trust it' }),
    },
    {
      kind: 'trap',
      head: 'Trap: swapping the fee and the rate',
      body: 'A gym charges $25 to join and $10 a month. Writing y = 25x + 10 charges you $25 EVERY month. Ask which number happens again and again. That one goes with x. The one-time amount is b.',
      compare: { cols: [{ title: 'Fee once', tex: 'y = 10x + 25', lines: ['$25 joining', '$10 a month'], tone: 'ok' }, { title: 'Fee per month', tex: 'y = 25x + 10', lines: ['A different deal', 'Costs far more'], tone: 'bad' }], note: 'Ask whether you pay it once or every time. That decides where it goes.' },
      art: graph({ x: [0, 6], y: [0, 160], yStep: 20, xLabel: 'months', yLabel: '$', lines: [{ m: 10, b: 25, label: 'right: 10x + 25', tag: [3.6, 46] }, { m: 25, b: 10, label: 'wrong: 25x + 10', tag: [4.4, 132], end: true, color: ROSE }], title: 'Same numbers, very different bills', caption: 'Put the $25 fee on the x and you pay it every month.', alt: 'Two cost lines. 10x + 25 climbs slowly and 25x + 10 climbs much faster' }),
    },
    {
      kind: 'trap',
      head: 'Trap: forgetting the minus on shrinking things',
      body: 'A candle burning 2 cm per hour has slope −2, not 2. If your equation is h = 20 + 2t, the candle GROWS — clearly wrong. When a story shrinks, drains, or drops, the move is negative.',
      art: graph({ x: [0, 8], y: [0, 40], yStep: 5, xLabel: 'hours', yLabel: 'cm', lines: [{ m: -2, b: 20, label: 'right: 20 − 2t', tag: [3.2, 9], end: true }, { m: 2, b: 20, label: 'wrong: 20 + 2t', tag: [4.6, 34], end: true, color: ROSE }], title: 'A missing minus makes the candle grow', caption: 'Shrinking, draining and dropping all need a negative slope.', alt: 'Two lines from 20 cm. 20 − 2t falls and 20 + 2t climbs' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: no freebie point',
      body: 'Write the equation of the line through (1, 5) and (3, 11). Neither point is on the y-axis, so b needs a little algebra.',
      art: graph({ x: [-1, 5], y: [-2, 14], yStep: 2, lines: [{ m: 3, b: 2, label: 'y = 3x + 2', tag: [2.6, 12.6], end: true }], points: [{ p: [1, 5], label: '(1, 5)', on: 'se' }, { p: [3, 11], label: '(3, 11)', on: 'se' }], title: 'Neither point sits on the y-axis', caption: 'Find m from the pair, then solve for b.', alt: 'The line y = 3x + 2 through (1, 5) and (3, 11)' }),
      steps: { steps: [{ tex: 'm = \\tfrac{11 - 5}{3 - 1}', text: 'Find the slope first: change in y over change in x, with (3, 11) first in both rows so the order matches.' }, { tex: 'm = \\tfrac{6}{2} = 3', text: 'Subtract to get 6 and 2, then divide. The slope is 3, so the only unknown left in y = mx + b is b.' }, { tex: '5 = 3(1) + b', text: 'Substitute the point (1, 5) and m = 3 into y = mx + b. Any point on the line must make the equation true, so this is a real equation in b.' }, { tex: 'b = 5 - 3 = 2', text: 'Subtract 3 from both sides to get b alone. The y-intercept is 2.' }, { tex: 'y = 3x + 2', text: 'Write the equation and check with the other point: 3(3) + 2 = 11, which matches (3, 11).' }], answer: 'y = 3x + 2' },
    },
    {
      kind: 'summary',
      head: 'Find the start, find the move',
      body: 'Every line\'s equation comes from two hunts: b, the value at x = 0, and m, the change per step. A table shows m as the jump. Two points give m by dividing. A story gives b as the one-time amount. Then check with a point you know.',
      art: flow([{ label: 'Find b: the value at x = 0' }, { label: 'Find m: the jump per step' }, { label: 'Write y = mx + b' }], { title: 'Three moves, any line' }),
    },
  ],
};
