import type { SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, areaModel, arrow, art, balance, flow, line, machine, plotGrid, polygon, rect, text } from '../slideArt';

// ── drawings local to this deck ────────────────────────────────────────────

/** Rows of equal boxes. `hot` tints the first few, `ring` circles equal groups, `ghost` adds dashed boxes that are missing. */
function boxRows(
  rows: { label: string; boxes: number; color?: string; each?: string; hot?: number; hotColor?: string; ring?: number; ghost?: number; end?: string }[],
  o: { title?: string; caption?: string; alt: string; note?: string },
): SlideArt {
  const most = Math.max(...rows.map((r) => r.boxes + (r.ghost ?? 0)));
  const x0 = 20 + Math.max(...rows.map((r) => r.label.length)) * 7.6;
  const room = W - x0 - 14 - Math.max(...rows.map((r) => (r.end ? r.end.length * 7.6 + 6 : 0)));
  const GAP = 9;
  const gaps = Math.max(...rows.map((r) => (r.ring ? Math.ceil((r.boxes + (r.ghost ?? 0)) / r.ring) * GAP : 0)));
  const bw = Math.min(44, (room - gaps) / most);
  const step = rows.length > 2 ? 58 : 72;
  const y0 = 130 - ((rows.length - 1) * step) / 2;
  let b = o.title ? text(W / 2, 30, o.title, { size: 14, fill: VIO }) : '';
  rows.forEach((r, i) => {
    const y = y0 + i * step;
    const col = r.color ?? (i ? SKY : AMB);
    b += text(x0 - 10, y + 5, r.label, { size: 13, fill: col, anchor: 'end' });
    const all = r.boxes + (r.ghost ?? 0);
    const X = (n: number) => x0 + n * bw + (r.ring ? Math.floor(n / r.ring) * GAP : 0);
    for (let n = 0; n < all; n++) {
      const c = r.hot !== undefined && n < r.hot ? (r.hotColor ?? ROSE) : col;
      const x = X(n);
      b += n < r.boxes
        ? rect(x + 2, y - 17, bw - 4, 34, c, `${c}44`, 2, 4)
        : `<g stroke-dasharray="4 4">${rect(x + 2, y - 17, bw - 4, 34, ROSE, 'none', 2, 4)}</g>`;
      if (r.each && n < r.boxes) b += text(x + bw / 2, y + 5, r.each, { size: 13, fill: c });
    }
    if (r.ring) for (let g = 0; g < all / r.ring; g++) b += rect(X(g * r.ring) - 2, y - 23, r.ring * bw + 4, 46, INK, 'none', 1.8, 9);
    if (r.end) b += text(X(all) + 8, y + 5, r.end, { size: 13, fill: col, anchor: 'start' });
  });
  if (o.note) b += text(W / 2, 232, o.note, { size: 13 });
  return art(o.alt, b, o.caption);
}

/** Boxes joined by a sign, so the row reads as the sum or product it is. */
function chain(rows: { label: string; items: string[]; op: string; end: string; color: string }[], o: { title: string; alt: string; caption?: string; note?: string }): SlideArt {
  const x0 = 20 + Math.max(...rows.map((r) => r.label.length)) * 8.4, most = Math.max(...rows.map((r) => r.items.length));
  const room = W - x0 - 16 - Math.max(...rows.map((r) => r.end.length)) * 9.5;
  const step = Math.min(68, room / most), bw = step - 20;
  let b = text(W / 2, 30, o.title, { size: 14, fill: VIO });
  rows.forEach((r, i) => {
    const y = 128 + (i - (rows.length - 1) / 2) * 74;
    b += text(x0 - 10, y + 5, r.label, { size: 15, fill: r.color, anchor: 'end' });
    r.items.forEach((t, n) => {
      b += rect(x0 + n * step, y - 22, bw, 44, r.color, `${r.color}33`, 2.2, 6) + text(x0 + n * step + bw / 2, y + 6, t, { size: 17, fill: r.color });
      if (n < r.items.length - 1) b += text(x0 + n * step + bw + 10, y + 6, r.op, { size: 17 });
    });
    b += text(x0 + r.items.length * step - 10, y + 6, r.end, { size: 16, fill: r.color, anchor: 'start' });
  });
  if (o.note) b += text(W / 2, 236, o.note, { size: 13 });
  return art(o.alt, b, o.caption);
}

/** The base and the exponent of 2³, named. */
function powerParts(): SlideArt {
  let b = text(76, 112, '2', { size: 76, fill: SKY }) + text(110, 68, '3', { size: 40, fill: AMB });
  b += line(76, 124, 76, 146, SKY, 2) + text(76, 164, 'base', { size: 15, fill: SKY });
  b += line(126, 56, 164, 56, AMB, 2) + text(170, 61, 'exponent: 3 copies', { size: 15, fill: AMB, anchor: 'start' });
  [0, 1, 2].forEach((n) => { b += rect(172 + n * 66, 92, 44, 44, SKY, `${SKY}33`, 2.4, 6) + text(194 + n * 66, 122, '2', { size: 24, fill: SKY }) + (n < 2 ? text(227 + n * 66, 121, '×', { size: 20 }) : ''); });
  b += text(260, 176, '2 × 2 × 2 = 8', { size: 20, fill: EMR });
  return art('The power 2 cubed. The big 2 is labeled base and the small raised 3 is labeled exponent. Beside it, three boxes with 2 in each are multiplied to make 8.', b, 'The exponent says how many 2s to multiply.');
}

/** 2 to the n against 2 times n. */
function growth(): SlideArt {
  let b = text(W / 2, 24, 'Multiplying 2s against adding 2s', { size: 14, fill: VIO }) + line(30, 206, 380, 206, INK, 1.8);
  [2, 4, 8, 16, 32].forEach((v, i) => {
    const x = 44 + i * 68, h = v * 4.6, m = 2 * (i + 1);
    b += rect(x, 206 - h, 24, h, AMB, `${AMB}55`, 2, 2) + text(x + 12, 200 - h, String(v), { size: 13, fill: AMB });
    b += rect(x + 28, 206 - m * 4.6, 24, m * 4.6, SKY, `${SKY}55`, 2, 2) + text(x + 40, 200 - m * 4.6, String(m), { size: 13, fill: SKY });
    b += text(x + 26, 224, String(i + 1), { size: 13 });
  });
  b += text(205, 244, 'exponent', { size: 13 });
  b += rect(40, 50, 12, 12, AMB, `${AMB}55`, 2, 2) + text(58, 61, 'power of 2', { size: 13, fill: AMB, anchor: 'start' }) + rect(40, 72, 12, 12, SKY, `${SKY}55`, 2, 2) + text(58, 83, '2 × exponent', { size: 13, fill: SKY, anchor: 'start' });
  return art('Pairs of bars for exponents 1 to 5. The powers of 2 are 2, 4, 8, 16 and 32. Two times the exponent is only 2, 4, 6, 8 and 10.', b, 'At exponent 3 the power is 8, not 6.');
}

/** A 5 by 5 square, and beside it a cube with edge 4. */
function squareAndCube(both: boolean): SlideArt {
  const c = both ? 24 : 32, x0 = both ? 34 : 120, y0 = 48;
  let b = text(both ? 94 : 200, 30, both ? '5 squared' : 'A square with side 5', { size: 14, fill: SKY });
  for (let i = 0; i < 25; i++) b += rect(x0 + (i % 5) * c, y0 + Math.floor(i / 5) * c, c, c, SKY, `${SKY}33`, 1.8, 0);
  b += text(x0 + 2.5 * c, y0 + 5 * c + 24, '5 × 5 = 25 squares', { size: 14, fill: SKY });
  if (both) {
    const u = 27, fx = 226, fy = 92, d = 11;
    b += text(296, 30, '4 cubed', { size: 14, fill: AMB });
    b += polygon([[fx, fy], [fx + 4 * d, fy - 4 * d], [fx + 4 * d + 4 * u, fy - 4 * d], [fx + 4 * u, fy]], AMB, `${AMB}22`, 2) + polygon([[fx + 4 * u, fy], [fx + 4 * u + 4 * d, fy - 4 * d], [fx + 4 * u + 4 * d, fy - 4 * d + 4 * u], [fx + 4 * u, fy + 4 * u]], AMB, `${AMB}44`, 2);
    b += rect(fx, fy, 4 * u, 4 * u, AMB, `${AMB}33`, 2, 0);
    for (let k = 1; k < 4; k++) b += line(fx + k * u, fy, fx + k * u, fy + 4 * u, AMB, 1.4) + line(fx, fy + k * u, fx + 4 * u, fy + k * u, AMB, 1.4) + line(fx + k * u, fy, fx + k * u + 4 * d, fy - 4 * d, AMB, 1.4) + line(fx + k * d, fy - k * d, fx + k * d + 4 * u, fy - k * d, AMB, 1.4) + line(fx + 4 * u + k * d, fy - k * d, fx + 4 * u + k * d, fy - k * d + 4 * u, AMB, 1.4) + line(fx + 4 * u, fy + k * u, fx + 4 * u + 4 * d, fy + k * u - 4 * d, AMB, 1.4);
    b += text(300, fy + 4 * u + 24, '4 × 4 × 4 = 64 cubes', { size: 14, fill: AMB });
  }
  return art(both ? 'A 5 by 5 square made of 25 small squares, and a cube with edge 4 made of 64 small cubes' : 'A 5 by 5 square made of 25 small squares', b, both ? 'That is why power 2 is "squared" and power 3 is "cubed".' : undefined);
}

/** The same kind of machine run several times: input, rule, output on each row. */
function runs(rows: { inp: string; rule: string; out: string }[], o: { title: string; heads?: [string, string, string]; alt: string; caption?: string }): SlideArt {
  let b = text(W / 2, 26, o.title, { size: 14, fill: VIO });
  (o.heads ?? []).forEach((h, i) => { b += text([64, 200, 336][i], 54, h, { size: 13, fill: [SKY, AMB, EMR][i] }); });
  const step = rows.length > 2 ? 58 : 76, y0 = 150 - ((rows.length - 1) * step) / 2;
  rows.forEach((r, i) => {
    const y = y0 + i * step;
    b += rect(18, y - 21, 92, 42, SKY, `${SKY}22`, 2.2, 10) + text(64, y + 6, r.inp, { size: 17, fill: SKY });
    b += arrow(114, y, 134, y, INK, 2.2) + rect(138, y - 21, 124, 42, AMB, `${AMB}22`, 2.2, 10) + text(200, y + 6, r.rule, { size: 17, fill: AMB });
    b += arrow(266, y, 286, y, INK, 2.2) + rect(290, y - 21, 92, 42, EMR, `${EMR}22`, 2.2, 10) + text(336, y + 6, r.out, { size: 17, fill: EMR });
  });
  return art(o.alt, b, o.caption);
}

/** A bar with a piece taken off the end: "part less than whole". */
function takeAway(whole: string, off: string, left: string, title: string, alt: string, caption: string): SlideArt {
  let b = text(W / 2, 28, title, { size: 14, fill: VIO });
  b += rect(40, 60, 320, 46, SKY, `${SKY}33`, 2.4, 5) + text(200, 90, `start with ${whole}`, { size: 16, fill: SKY });
  b += rect(40, 138, 220, 46, EMR, `${EMR}44`, 2.4, 5) + text(150, 168, left, { size: 20, fill: EMR });
  b += `<g stroke-dasharray="6 5">${rect(264, 138, 96, 46, ROSE, 'none', 2.4, 5)}</g>` + text(312, 168, `take ${off}`, { size: 15, fill: ROSE });
  b += text(150, 208, 'what is left', { size: 13, fill: EMR });
  return art(alt, b, caption);
}

/** Doing something to x and undoing it again. */
function undoPairs(): SlideArt {
  let b = text(W / 2, 24, 'There and back again', { size: 14, fill: VIO });
  [['x + 7', '+ 7', '− 7'], ['3x', '× 3', '÷ 3']].forEach(([to, go, back], i) => {
    const y = 90 + i * 102;
    b += rect(40, y - 24, 76, 48, SKY, `${SKY}22`, 2.4, 10) + text(78, y + 7, 'x', { size: 20, fill: SKY });
    b += rect(284, y - 24, 86, 48, AMB, `${AMB}22`, 2.4, 10) + text(327, y + 7, to, { size: 20, fill: AMB });
    b += arrow(124, y - 11, 276, y - 11, AMB, 2.6) + text(200, y - 19, go, { size: 17, fill: AMB });
    b += arrow(276, y + 13, 124, y + 13, EMR, 2.6) + text(200, y + 33, `undo: ${back}`, { size: 16, fill: EMR });
  });
  return art('Adding 7 takes x to x plus 7, and subtracting 7 brings it back. Multiplying by 3 takes x to 3x, and dividing by 3 brings it back.', b, 'The opposite move always brings you back to x.');
}

/** A scale that has tipped: the right side is heavier. */
function tipped(left: string, right: string, o: { title: string; note: string; alt: string; caption?: string }): SlideArt {
  let b = text(W / 2, 28, o.title, { size: 14, fill: VIO });
  b += line(90, 82, 310, 126, INK, 3) + polygon([[200, 104], [176, 186], [224, 186]], INK, 'none', 2.4) + line(158, 186, 242, 186, INK, 2.6);
  b += line(90, 82, 90, 104, INK, 1.8) + rect(30, 104, 120, 44, SKY, `${SKY}22`, 2.6, 10) + text(90, 132, left, { size: 18, fill: SKY });
  b += line(310, 126, 310, 148, INK, 1.8) + rect(250, 148, 120, 44, ROSE, `${ROSE}22`, 2.6, 10) + text(310, 176, right, { size: 18, fill: ROSE });
  b += text(200, 84, '≠', { size: 26, fill: ROSE }) + text(W / 2, 232, o.note, { size: 13 });
  return art(o.alt, b, o.caption);
}

/** Inequalities as rays: hollow or filled circle, and an arrow that keeps going. */
function rays(rows: { rule: string; at: number; right: boolean; closed: boolean; say?: string }[], lo: number, hi: number, o: { title: string; alt: string; caption?: string }): SlideArt {
  const x0 = 96, x1 = 372, X = (v: number) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0 - 16) + 8;
  const step = rows.length > 2 ? 50 : 84, y0 = (rows.length > 2 ? 142 : 138) - ((rows.length - 1) * step) / 2;
  let b = text(W / 2, 26, o.title, { size: 14, fill: VIO });
  rows.forEach((r, i) => {
    const y = y0 + i * step, c = r.closed ? EMR : AMB;
    b += text(20, y + 5, r.rule, { size: 17, fill: c, anchor: 'start' }) + line(x0, y, X(r.at) - 8, y, INK, 1.6, undefined, 0.7) + line(X(r.at) + 8, y, x1, y, INK, 1.6, undefined, 0.7);
    for (let v = lo; v <= hi; v++) b += (v === r.at ? '' : line(X(v), y - 5, X(v), y + 5, INK, 1.4, undefined, 0.6)) + (rows.length < 3 || v === r.at ? text(X(v), y + 22, String(v), { size: v === r.at ? 14 : 12, fill: v === r.at ? c : INK }) : '');
    b += arrow(X(r.at) + (r.right ? 8 : -8), y, r.right ? x1 + 8 : x0 - 8, y, c, 5);
    b += `<circle cx="${X(r.at).toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${r.closed ? c : 'none'}" stroke="${c}" stroke-width="3"/>`;
    if (r.say) b += text((X(r.at) + (r.right ? x1 : x0)) / 2, y - 16, r.say, { size: 13, fill: c });
  });
  return art(o.alt, b, o.caption);
}

/** An expression in big pieces, with the name of each piece under it. */
function chunks(parts: { t: string; name?: string; color?: string }[], o: { title: string; alt: string; caption?: string }): SlideArt {
  const w = (p: { t: string; name?: string }) => (p.name ? Math.max(76, p.name.length * 8 + 8) : 34);
  let x = (W - parts.reduce((a, p) => a + w(p), 0)) / 2, b = text(W / 2, 34, o.title, { size: 14, fill: VIO });
  for (const p of parts) {
    const c = x + w(p) / 2;
    if (p.name) b += rect(c - 36, 92, 72, 64, p.color, `${p.color}2a`, 2.4, 8) + line(c, 160, c, 178, p.color, 2) + text(c, 198, p.name, { size: 14, fill: p.color });
    b += text(c, 134, p.t, { size: 30, fill: p.color ?? INK });
    x += w(p);
  }
  return art(o.alt, b, o.caption);
}

// 6.EE — Expressions & Equations. 12–14 slides per lesson, ~3 short sentences
// each, written for a 10–12-year-old: objective → concepts → simplest-to-fuller
// examples → pro tip → trap(s) → summary. Every example and challenge shows its
// worked steps with the reason for each move; every key idea carries a "why".
export const EE_SLIDES: SlideBank = {
  '6.EE-1': [
    {
      kind: 'objective',
      head: 'Powers: multiplication on repeat',
      body: 'Today you will read and evaluate exponents like 2³ and 5². An exponent is just a shortcut for multiplying the same number over and over. Once you crack the code, powers are quick and fun.',
      art: flow([{ label: 'The exponent counts copies', color: SKY }, { label: 'Unroll the copies', color: AMB }, { label: 'Multiply step by step', color: EMR }], { title: 'What an exponent really means' }),
    },
    {
      kind: 'concept',
      head: 'The exponent counts the copies',
      body: 'In 2³, the little 3 tells you how many copies of 2 to multiply. So 2³ = 2 × 2 × 2 = 8. The big number is called the base, and the little raised one is the exponent.',
      art: powerParts(),
      formula: {
        tex: '2^{3} = 2 \\times 2 \\times 2 = 8',
        note: 'The little number says HOW MANY copies, not what to multiply by.',
        parts: [
          { sym: '2', means: 'the base — the number being copied', tone: 'accent' },
          { sym: '3', means: 'the exponent — how many copies to multiply', tone: 'ok' },
        ],
      },
      why: 'Mathematicians invented the small raised number because writing 2 × 2 × 2 × 2 × 2 × 2 gets long and easy to miscount. The exponent is simply a tally of the copies, the same way 6 × 5 is a short way to write 5 + 5 + 5 + 5 + 5 + 5.',
    },
    {
      kind: 'concept',
      head: 'Copies of the base, not base × exponent',
      body: 'The base gets multiplied by ITSELF, not by the exponent. 2³ means 2 × 2 × 2 = 8, not 2 × 3 = 6. Write out the copies if you\'re ever unsure.',
      formula: { tex: 'b^n = \\underbrace{b \\times b \\times \\cdots \\times b}_{n \\text{ copies}}', note: 'The little number counts copies. It is never a factor itself.', parts: [{ sym: 'b', means: 'the base: the number being multiplied', tone: 'accent' }, { sym: 'n', means: 'the exponent: how many copies to use', tone: 'ok' }] },
      art: growth(),
      compare: {
        cols: [
          { title: 'Wrong', tex: '2^{3} = 2 \\times 3 = 6', lines: ['Multiplied the exponent', 'Not what it means'], tone: 'bad' },
          { title: 'Right', tex: '2^{3} = 2 \\times 2 \\times 2 = 8', lines: ['Three copies of 2'], tone: 'ok' },
        ],
      },
      why: 'Look at the powers of 2: 2, 4, 8, 16, 32. Every extra copy of 2 DOUBLES the total, because each new copy multiplies everything again. Multiplying 2 by the exponent only adds 2 each time: 2, 4, 6, 8, 10. So the two are not the same thing.',
    },
    {
      kind: 'concept',
      head: 'Special powers to know',
      body: 'The power 2 is called "squared": 5² = 5 × 5. The power 3 is called "cubed": 4³ = 4 × 4 × 4. Any number to the power 1 is just itself, so 7¹ = 7.',
      formula: { tex: '10^n = 1 \\text{ followed by } n \\text{ zeros}', note: 'With base 10, the exponent counts the zeros.', parts: [{ sym: '10^3', means: 'a one with three zeros, so 1000', tone: 'accent' }, { sym: 'n', means: 'exactly how many zeros to write down', tone: 'ok' }] },
      art: squareAndCube(true),
      table: {
        head: ['power', 'means', 'value'],
        rows: [['5²', '5 × 5', '25'], ['5³', '5 × 5 × 5', '125'], ['10³', '10 × 10 × 10', '1000'], ['n¹', 'just n', 'n']],
        mark: 2,
        note: 'Powers of ten are the friendliest — the exponent counts the zeros.',
      },
      why: 'Squared and cubed come from geometry: a square with side 5 has area 5 × 5, and a cube with edge 4 has volume 4 × 4 × 4. Powers of ten work because multiplying by 10 just slides every digit one place left, which adds exactly one zero per copy.',
    },
    {
      kind: 'example',
      head: 'Start simple: 5²',
      body: 'What is 5 squared? Unroll the power into a multiplication, then multiply.',
      art: squareAndCube(false),
      steps: { steps: [
        { tex: '5^2', text: 'Read the exponent first. The little 2 says to use two copies of the base 5, so this is not 5 times 2.' },
        { tex: '5^2 = 5 \\times 5', text: 'Unroll the power by writing the base twice with a times sign between. Now it is plain multiplication that you already know how to do.' },
        { tex: '5 \\times 5 = 25', text: 'Multiply the two fives. Five groups of five make 25, which is also the area of a square with side 5, so we say "5 squared".' },
      ], answer: '25' },
    },
    {
      kind: 'example',
      head: 'Three copies: 3³',
      body: 'What is 3 cubed? Count the copies, unroll, and multiply two numbers at a time.',
      art: chain([{ label: '3³', items: ['3', '3', '3'], op: '×', end: '= 27', color: SKY }], { title: 'Three copies of 3', note: '3 × 3 = 9, then 9 × 3 = 27', alt: 'Three boxes with 3 in each, joined by times signs, equal 27' }),
      steps: { steps: [
        { tex: '3^3', text: 'The exponent is 3, so we need three copies of the base 3 multiplied together. The base is the number being copied, not the number of copies.' },
        { tex: '3^3 = 3 \\times 3 \\times 3', text: 'Write the base three times. Unrolling turns an unfamiliar power into multiplication, and now nothing is hidden.' },
        { tex: '3 \\times 3 = 9', text: 'Multiply the first two threes. We only ever multiply two numbers at a time, so this pair gives a single 9 to carry forward.' },
        { tex: '9 \\times 3 = 27', text: 'Bring in the third copy by multiplying the 9 by 3. Nine threes make 27, and no copies are left over.' },
      ], answer: '27' },
    },
    {
      kind: 'example',
      head: 'Four copies: 2⁴',
      body: 'What is 2⁴? There are four copies of 2, so go slowly, one multiplication at a time.',
      steps: { steps: [
        { tex: '2^4 = 2 \\times 2 \\times 2 \\times 2', text: 'The exponent 4 means four copies of the base 2, so write four twos with times signs between them.' },
        { tex: '2 \\times 2 = 4', text: 'Multiply the first two copies. Working left to right with only two numbers at a time keeps the arithmetic small and easy to check.' },
        { tex: '4 \\times 2 = 8', text: 'Now multiply that 4 by the third copy of 2. This is the same as doubling 4, which gives 8.' },
        { tex: '8 \\times 2 = 16', text: 'Finally multiply by the fourth copy of 2. Doubling 8 gives 16, and all four copies have now been used.' },
      ], answer: '16' },
    },
    {
      kind: 'example',
      head: 'Tens are the friendliest: 10³',
      body: 'What is 10³? Powers of ten have a shortcut, but first see why it works.',
      steps: { steps: [
        { tex: '10^3 = 10 \\times 10 \\times 10', text: 'The exponent 3 means three copies of the base 10, so write ten three times and multiply them.' },
        { tex: '10 \\times 10 = 100', text: 'Multiply the first two tens. Ten tens make one hundred, which is a 1 followed by two zeros, one zero for each copy of 10.' },
        { tex: '100 \\times 10 = 1{,}000', text: 'Multiply by the last ten. Times ten adds one more zero to the end, so 100 becomes 1,000.' },
        { tex: '10^3 \\to 1\\,000', text: 'Notice the pattern: three copies of ten gave three zeros. With base 10 the exponent just counts the zeros, so you can write the answer instantly.' },
      ], answer: '1{,}000' },
    },
    {
      kind: 'example',
      head: 'A bigger one: 4³',
      body: 'What is 4³? The numbers get bigger, so split the multiplication into two small pieces.',
      steps: { steps: [
        { tex: '4^3 = 4 \\times 4 \\times 4', text: 'The exponent 3 asks for three copies of the base 4, so unroll the power into three fours multiplied together.' },
        { tex: '4 \\times 4 = 16', text: 'Multiply the first two fours. Four groups of four is 16, and from here we carry that single number forward.' },
        { tex: '16 \\times 4 = 10 \\times 4 + 6 \\times 4', text: 'Now multiply 16 by the last 4. Splitting 16 into 10 and 6 makes the mental math easier because each piece is a simple fact.' },
        { tex: '40 + 24 = 64', text: 'Add the two partial products. Forty plus twenty-four is 64, so three copies of 4 multiply to 64.' },
      ], answer: '64' },
    },
    {
      kind: 'example',
      head: 'Another way: pair the copies',
      body: 'Find 2⁴ by grouping the four copies into two pairs instead of going left to right.',
      steps: { steps: [
        { tex: '2^4 = 2 \\times 2 \\times 2 \\times 2', text: 'Start the same way by unrolling the power into four copies of 2. Only the order we multiply in is going to change.' },
        { tex: '(2 \\times 2) \\times (2 \\times 2)', text: 'Put the copies into two pairs with parentheses. Multiplication can be grouped any way we like without changing the answer, which is called the associative property.' },
        { tex: '4 \\times 4', text: 'Each pair of twos makes 4, so the problem shrinks to two fours. Two small multiplications replaced one long chain.' },
        { tex: '4 \\times 4 = 16', text: 'Multiply the fours to finish. We get 16 again, matching the left-to-right method, which shows both routes are valid.' },
      ], answer: '16' },
    },
    { kind: 'protip', head: 'Unroll it, then multiply in steps', body: 'When a power looks scary, unroll it into a multiplication chain first: 2⁴ → 2 × 2 × 2 × 2. Then multiply two numbers at a time, left to right. If a power sits inside a longer problem, work it out before you multiply, divide, add or subtract: 5 + 2³ = 5 + 8 = 13.' },
    {
      kind: 'trap',
      head: 'Trap: 2³ is NOT 6',
      body: 'The #1 exponent mistake is multiplying the base by the exponent: 2 × 3 = 6. But 2³ means 2 × 2 × 2 = 8. The exponent counts the copies. It never joins the multiplication itself.',
      art: chain([{ label: '2 × 3', items: ['3', '3'], op: '+', end: '= 6', color: ROSE }, { label: '2³', items: ['2', '2', '2'], op: '×', end: '= 8', color: EMR }], { title: 'Two different questions', alt: '2 times 3 is 3 plus 3, which is 6. 2 cubed is 2 times 2 times 2, which is 8.', caption: 'The exponent counts the copies. It is not one of them.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: mixing up 2³ and 3²',
      body: 'Swapping the base and exponent changes the answer. 2³ = 2 × 2 × 2 = 8, but 3² = 3 × 3 = 9. The BIG number is what you multiply; the little number just counts.',
      compare: {
        cols: [
          { title: '2³ = eight', tex: '2 \\times 2 \\times 2 = 8', lines: ['Three 2s multiplied'], tone: 'accent' },
          { title: '3² = nine', tex: '3 \\times 3 = 9', lines: ['Two 3s multiplied'], tone: 'ok' },
        ],
        note: 'Same digits, different answers. The one ON TOP counts the copies.',
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: which is bigger',
      body: 'Which is larger, 3³ or 5²? Work out each power on its own, then compare the two values.',
      steps: { steps: [
        { tex: '3^3 = 3 \\times 3 \\times 3 = 9 \\times 3 = 27', text: 'Evaluate the first power. Three copies of 3 multiply to 27, found by 3 × 3 = 9 and then 9 × 3.' },
        { tex: '5^2 = 5 \\times 5 = 25', text: 'Evaluate the second power separately. It has only two copies of 5, and the base is bigger, so it is worth checking and not guessing.' },
        { tex: '27 > 25', text: 'Compare the two values only after both are plain numbers. Twenty-seven is greater than twenty-five, so 3³ wins even though its base is smaller.' },
        { tex: '27 - 25 = 2', text: 'Subtract to see how much bigger it is. The gap is only 2, so the extra copy of the smaller base just barely wins.' },
      ], answer: '3^3 \\text{ is bigger, by } 2' },
    },
    {
      kind: 'summary',
      head: 'You speak exponent now',
      body: 'An exponent counts how many copies of the base to multiply: 2³ = 2 × 2 × 2 = 8. Unroll the power, then multiply step by step. Never multiply the base by the exponent — that\'s the classic trap!',
      table: { head: ['power', 'unrolled', 'value'], rows: [['2³', '2 × 2 × 2', '8'], ['3²', '3 × 3', '9'], ['10³', '10 × 10 × 10', '1000']], mark: 1, note: 'Unroll the copies and every exponent question becomes plain multiplication.' },
    },
  ],
  '6.EE-2': [
    {
      kind: 'objective',
      head: 'Turn words into math',
      body: 'Today you will write expressions from words and evaluate them. A letter like x is a variable — a mystery box holding a number. You\'ll learn to translate words into symbols and then plug in values.',
      art: flow([{ label: 'Name the unknown', color: SKY }, { label: 'Translate phrase by phrase', color: AMB }, { label: 'Substitute and compute', color: EMR }], { title: 'Words to symbols to answer' }),
    },
    {
      kind: 'concept',
      head: 'A variable is a mystery box',
      body: 'A variable is a letter that stands for a number we don\'t know yet, or one that can change. In n + 6, the n could be 1, 10, or 100. The expression works for ALL of them.',
      formula: { tex: 'n + 6', note: 'The letter holds a place. Drop any number in and the rule still works.', parts: [{ sym: 'n', means: 'a placeholder for a number not yet chosen', tone: 'accent' }, { sym: '+ 6', means: 'what happens to that number, whatever it is', tone: 'ok' }] },
      art: runs([{ inp: 'n = 1', rule: 'n + 6', out: '7' }, { inp: 'n = 10', rule: 'n + 6', out: '16' }, { inp: 'n = 100', rule: 'n + 6', out: '106' }], { title: 'One expression, many numbers', alt: 'Three rows. When n is 1, n plus 6 is 7. When n is 10 it is 16. When n is 100 it is 106.' }),
      why: 'Using a letter lets us describe a pattern once instead of a thousand times. Saying "n + 6" covers 1 + 6, 10 + 6 and 100 + 6 together, because the letter is only a placeholder that waits for whatever number you decide to put in.',
    },
    {
      kind: 'concept',
      head: 'Learn the translation dictionary',
      body: '"More than" and "sum" mean +. "Product" and "times" mean ×. "Less than" means subtract, but it flips the order! "6 less than n" starts at n and takes 6 away, so it is n − 6.',
      art: takeAway('n', '6', 'n − 6', '"6 less than n"', 'A bar for n, with a dashed piece of 6 taken off the end. What is left is n minus 6.', 'You start with n, so n is written first.'),
      table: {
        head: ['words', 'symbol', 'example'],
        rows: [['more than, sum', '+', 'n + 4'], ['less than, minus', '−', 'n − 4'], ['of, product, times', '×', '3n'], ['per, quotient', '÷', 'n ÷ 4']],
        note: '"Less than" is the sneaky one: "4 less than n" is n − 4, not 4 − n.',
      },
      why: 'Each phrase is just everyday language for an action. "More than" means adding to what you have, "product" means groups of, and "per" means sharing equally. Subtraction is the odd one out: "6 less than n" means start at n and take 6 away, so the n is written first even though 6 is spoken first.',
    },
    {
      kind: 'concept',
      head: '2x means 2 times x',
      body: 'When a number sits right next to a variable, it means multiply. So 2x is 2 × x, and 5y is 5 × y. No sign is needed.',
      art: chain([{ label: '2x', items: ['x', 'x'], op: '+', end: '= 2x', color: SKY }], { title: '2x is two copies of x', alt: 'Two boxes with x in each, added together, equal 2x', caption: 'A number written next to a letter means multiply.' }),
      formula: {
        tex: '2x = 2 \\times x',
        note: 'A number written against a letter always means multiply — the sign is invisible.',
      },
      why: 'The times sign × looks too much like the letter x, so algebra drops it to avoid confusion. Two copies of x is x + x, and that is the same as 2 times x, so pushing the 2 against the letter is a clean shorthand. If x = 4, then 2x is 8, not 24.',
    },
    {
      kind: 'concept',
      head: 'Evaluate = substitute, then compute',
      body: 'To evaluate an expression, swap the variable for its value. Then follow the order of operations: parentheses first, then exponents, then multiply and divide, then add and subtract.',
      formula: { tex: '2x + 3 \\ \\text{at } x = 5 \\ \\to\\ 2(5) + 3', note: 'Wrap the value in parentheses so the operations stay in order.', parts: [{ sym: '2(5)', means: 'the parentheses show that 2 multiplies 5', tone: 'accent' }, { sym: '\\times \\text{ before } +', means: 'multiply first, then add', tone: 'ok' }] },
      steps: {
        steps: [
          { tex: '2x + 3,\\ x = 5', text: 'Start by reading the expression and the value you are told the letter holds. Here the box x holds 5.' },
          { tex: '2(5) + 3', text: 'Swap the letter for the number, using parentheses so the 2 still multiplies it. Nothing else in the expression changes.' },
          { tex: '10 + 3', text: 'Do the multiplication before the addition, because the order of operations says times comes first. Two fives make 10.' },
        ],
        answer: '13',
      },
      why: 'The order of operations is an agreement so everyone gets the same answer from the same expression. Multiplication bundles things into groups first. In 2x + 3 the term 2x is one chunk, and the 3 is a separate chunk added on afterward.',
    },
    {
      kind: 'example',
      head: 'Write it: six more than n',
      body: 'How do you write "six more than a number n" using symbols?',
      steps: { steps: [
        { tex: '\\text{“more than”} \\to +', text: 'Find the key phrase. "More than" means the amount is being increased, and increasing is done by adding.' },
        { tex: 'n \\text{ and } 6', text: 'Identify the two pieces being combined: the unknown number n, and the amount 6 that is more than it.' },
        { tex: 'n + 6', text: 'Join them with a plus sign. Addition can be written in either order, so 6 + n means the same thing, and n + 6 is simply the tidier form.' },
      ], answer: 'n + 6' },
    },
    {
      kind: 'example',
      head: 'Write it: the product of 4 and x',
      body: 'How do you write "the product of 4 and x"? Think about which operation the word product names.',
      steps: { steps: [
        { tex: '\\text{“product”} \\to \\times', text: 'The word product always means multiplication, so we are going to multiply 4 and x together.' },
        { tex: '4 \\times x', text: 'Write it out in full first. This shows exactly what is being done, and it keeps the times sign visible until we shorten it.' },
        { tex: '4x', text: 'Shorten it by putting the number right beside the letter. A number written next to a variable means multiply, so no sign is needed.' },
      ], answer: '4x' },
    },
    {
      kind: 'example',
      head: 'Evaluate: x + 9 when x = 6',
      body: 'Find the value of x + 9 when x is 6. Substitute first, then do the arithmetic.',
      steps: { steps: [
        { tex: 'x + 9,\\ x = 6', text: 'Read what you are given: the expression is x + 9, and the mystery box x holds the number 6.' },
        { tex: '(6) + 9', text: 'Substitute 6 wherever the letter x stood. We use parentheses as a habit, even though they are not strictly needed here.' },
        { tex: '6 + 9 = 15', text: 'Now only numbers remain, so finish the arithmetic. Six plus nine is fifteen, and that is the value of the expression.' },
      ], answer: '15' },
    },
    {
      kind: 'example',
      head: 'Evaluate: 2x + 5 when x = 4',
      body: 'Find the value of 2x + 5 when x = 4. Multiplication comes before addition.',
      art: machine('x = 4', '2x + 5', '13', { title: 'Substitute, then compute', caption: 'Put 4 in place of x: 2 × 4 = 8, then 8 + 5 = 13.' }),
      steps: { steps: [
        { tex: '2(4) + 5', text: 'Substitute 4 for x. Because 2x means 2 times x, the parentheses show the multiplication that was hiding next to the letter.' },
        { tex: '2 \\times 4 = 8', text: 'Multiply first. The order of operations puts multiplication ahead of addition, because 2x is a single chunk of the expression.' },
        { tex: '8 + 5', text: 'Replace the product with its value. What is left is a simple addition, with the 5 as the separate term.' },
        { tex: '8 + 5 = 13', text: 'Add to finish. Eight plus five is thirteen, which is what comes out of the machine when 4 goes in.' },
      ], answer: '13' },
    },
    {
      kind: 'example',
      head: 'Evaluate: 3(a − 2) when a = 5',
      body: 'Find 3(a − 2) when a = 5. Parentheses are the first thing to resolve.',
      steps: { steps: [
        { tex: '3((5) - 2)', text: 'Substitute 5 for a inside the brackets. The 3 outside stays where it is and still multiplies the whole bracket.' },
        { tex: '5 - 2 = 3', text: 'Work out the parentheses first, as the order of operations demands. Five minus two leaves a single number, 3.' },
        { tex: '3(3)', text: 'Now the bracket is just a 3, so the expression becomes 3 times 3. The number next to a bracket means multiply.' },
        { tex: '3 \\times 3 = 9', text: 'Multiply to finish. Three groups of three make nine, which is the value when a is 5.' },
      ], answer: '9' },
    },
    {
      kind: 'example',
      head: 'Evaluate: 5y − 3 when y = 2',
      body: 'Find 5y − 3 when y = 2. Decide which operation to do first before touching a calculator.',
      steps: { steps: [
        { tex: '5(2) - 3', text: 'Substitute 2 for y. The 5 sits next to the letter, so it multiplies the value, and the parentheses make that visible.' },
        { tex: '5 \\times 2 = 10', text: 'Multiply before you subtract. The order of operations does multiplication first, because 5y is one chunk and the 3 is a separate piece.' },
        { tex: '10 - 3', text: 'Write the expression again with the product in place. Now it is just a subtraction of two numbers.' },
        { tex: '10 - 3 = 7', text: 'Subtract to finish. Ten take away three leaves seven, which is the value of the expression when y is 2.' },
      ], answer: '7' },
    },
    {
      kind: 'example',
      head: 'Another way: distribute first',
      body: 'Evaluate 3(a − 2) when a = 5 without working the bracket first. Rewrite the expression, then plug in.',
      steps: { steps: [
        { tex: '3(a - 2) = 3a - 6', text: 'Distribute the 3 to both terms inside the bracket: 3 times a is 3a, and 3 times 2 is 6. The sign in front of the 2 stays minus.' },
        { tex: '3(5) - 6', text: 'Now substitute 5 for a in the new expression. The value is the same either way because both forms are equivalent.' },
        { tex: '15 - 6', text: 'Multiply before you subtract. Three fives are fifteen, so the problem becomes fifteen minus six.' },
        { tex: '15 - 6 = 9', text: 'Subtract to finish. The answer is 9, the same as the first method gave, which is a nice double-check.' },
      ], answer: '9' },
    },
    { kind: 'protip', head: 'Wrap the value in parentheses', body: 'When you substitute, write the value inside parentheses: 2x becomes 2(4). It reminds you that the number and variable are MULTIPLIED, and it keeps your work tidy. This tiny habit prevents tons of mistakes.' },
    {
      kind: 'trap',
      head: 'Trap: adding before multiplying',
      body: 'In 2x + 5 with x = 4, some students add 4 + 5 first. But 2x means 2 times x, so multiply first: 2 × 4 = 8. Then add 5 to get 13.',
      art: chain([{ label: 'right', items: ['4', '4', '5'], op: '+', end: '= 13', color: EMR }, { label: 'wrong', items: ['4', '5', '4', '5'], op: '+', end: '= 18', color: ROSE }], { title: '2x + 5 when x = 4', alt: 'Right: 4 plus 4 plus 5 is 13. Wrong: 4 plus 5 plus 4 plus 5 is 18.', caption: 'Only the 4 is doubled. The 5 is added once.' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '2(4+5) = 18', lines: ['Added first', 'Ignored the order'], tone: 'bad' },
          { title: 'Right', tex: '2(4)+5 = 13', lines: ['Multiply, then add'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two variables',
      body: 'Evaluate 2x + 3y when x = 4 and y = 2. There are two letters, so substitute carefully for each.',
      steps: { steps: [
        { tex: '2(4) + 3(2)', text: 'Substitute 4 for x and 2 for y. Each number goes in only where its own letter stood, so do not mix them up.' },
        { tex: '2 \\times 4 = 8', text: 'Do the first multiplication. Order of operations says to finish both products before adding, and two fours make 8.' },
        { tex: '3 \\times 2 = 6', text: 'Do the second multiplication. Three twos make 6, and now every term is a plain number.' },
        { tex: '8 + 6 = 14', text: 'Add the two results to finish. Eight plus six is fourteen, so the expression is worth 14 at these values.' },
      ], answer: '14' },
    },
    { kind: 'summary', head: 'Translate, substitute, compute', body: 'Variables are letters standing for numbers, and 2x means 2 times x. Translate words with the dictionary: "more than" = +, "product" = ×, "less than" flips the order. To evaluate, substitute the value and multiply before you add.' },
  ],
  '6.EE-3': [
    {
      kind: 'objective',
      head: 'Same value, new outfit',
      body: 'Today you will rewrite expressions into equivalent ones — different looks, same value. Your two power tools: the distributive property and combining like terms. These moves make messy expressions clean.',
      art: flow([{ label: 'Distribute across the bracket', color: SKY }, { label: 'Combine the like terms', color: AMB }, { label: 'Check it still matches', color: EMR }], { title: 'Rewriting without changing value' }),
    },
    {
      kind: 'concept',
      head: 'Distribute: share with EVERY term',
      body: 'The distributive property says a(b + c) = ab + ac. The outside number multiplies EVERY term inside the parentheses. Think of it as handing out snacks — everyone inside gets one.',
      art: areaModel(
        [{ label: 'x', w: 2 }, { label: '4', w: 1 }],
        [{ label: '3', h: 1 }],
        [['3x', '12']],
        { title: '3(x + 4) drawn as a rectangle', total: '3x + 12', caption: 'The 3 multiplies the whole width, so it reaches both pieces.' },
      ),
      formula: { tex: 'a(b + c) = ab + ac', note: 'The number outside touches every term inside — no exceptions.' },
      why: 'Picture a rectangle that is 3 tall and (x + 4) wide. Its total area is height times full width. You can also cut it into two pieces, one 3 by x and one 3 by 4, and add them. Both ways measure the same rectangle, so the answers must match. Run it backward and you are factoring: 4x + 10 = 2(2x + 5), because 2 is the GCF of 4 and 10.',
    },
    {
      kind: 'concept',
      head: 'Like terms stick together',
      body: 'Like terms have the exact same variable part, like 3x and 2x. To combine them, add the numbers in front, called coefficients: 3x + 2x = 5x. A plain number is a different kind of thing, so it stays separate.',
      formula: { tex: 'ax + bx = (a + b)x', note: 'Same letter, same power, so the counts add and the block stays.', parts: [{ sym: 'a, b', means: 'how many of that block you have', tone: 'accent' }, { sym: 'x', means: 'the block itself, which never changes', tone: 'ok' }] },
      art: boxRows([{ label: 'x-blocks', boxes: 5, each: 'x', hot: 3, hotColor: AMB, color: SKY, end: '= 5x' }, { label: 'ones', boxes: 3, each: '1', color: EMR, end: '= 3' }], { title: '3x + 2x + 3', note: 'Simplified: 5x + 3', alt: '3 x-blocks and 2 more x-blocks make 5x. Three ones sit in their own row and make 3.', caption: 'x-blocks join x-blocks. Ones join ones.' }),
      compare: {
        cols: [
          { title: 'Like terms', tex: '3x + 2x = 5x', lines: ['Same letter', 'Add the fronts'], tone: 'ok' },
          { title: 'Unlike terms', tex: '5x + 3', lines: ['One has x, one does not', 'Cannot combine'], tone: 'warn' },
        ],
        note: '3 apples plus 2 apples is 5 apples. But 5 apples plus 3 oranges is still two kinds of fruit.',
      },
      why: 'Combining like terms is the distributive property run backward: 3x + 2x = (3 + 2)x. Because x is the same thing in both pieces, you are just counting how many x-blocks you have. An x-block and a plain 1 are different sizes, so they cannot be counted together.',
    },
    {
      kind: 'concept',
      head: 'Equivalent = equal for EVERY x',
      body: 'Two expressions are equivalent when they give the same answer no matter what x is. 3(x + 2) and 3x + 6 match at 1, at 5, at 100, at every value. Rewriting changes the look, never the value.',
      formula: { tex: '3(x + 2) = 3x + 6 \\ \\text{for all } x', note: 'Two spellings of the same rule. Any input gives matching outputs.', parts: [{ sym: '\\text{for all } x', means: 'it must hold for every value, not just one', tone: 'accent' }, { sym: '\\text{one match}', means: 'proves nothing — try a second value', tone: 'warn' }] },
      art: runs([{ inp: 'x = 5', rule: '3(x + 2)', out: '21' }, { inp: 'x = 5', rule: '3x + 6', out: '21' }], { title: 'Two forms, same answer', alt: 'When x is 5, 3 times the sum x plus 2 gives 21, and 3x plus 6 also gives 21', caption: 'Try any other number. The two outputs will still match.' }),
      table: {
        head: ['x', '3(x + 2)', '3x + 6'],
        rows: [['0', '6', '6'], ['1', '9', '9'], ['5', '21', '21'], ['10', '36', '36']],
        note: 'Matching on one value could be luck. Matching on every value is equivalence.',
      },
      why: 'Every legal rewriting move, like distributing or combining like terms, only reshapes an expression and never adds or removes any amount. Since the amount is untouched, any number you test must give the same result in both forms. That is why the table columns agree row after row.',
    },
    {
      kind: 'example',
      head: 'Combine: 4x + 5x',
      body: 'Can 4x + 5x be written as a single term? Check that the terms are alike, then add the counts.',
      art: boxRows([{ label: 'x-blocks', boxes: 9, each: 'x', hot: 4, hotColor: AMB, color: SKY, end: '= 9x' }], { title: '4x and 5x together', alt: 'A row of 9 x-blocks: 4 of one color and 5 of another', caption: '4 blocks and 5 blocks make 9 blocks.' }),
      steps: { steps: [
        { tex: '4x + 5x', text: 'Look at both terms. Each one is a count of the same block, the letter x, so they are like terms and can be merged.' },
        { tex: '(4 + 5)x', text: 'Factor out the shared x by the distributive property. This shows we are just adding up how many x-blocks there are in total.' },
        { tex: '4 + 5 = 9', text: 'Add the coefficients, the numbers in front. Four x-blocks and five x-blocks make nine x-blocks, and the block itself does not change.' },
        { tex: '9x', text: 'Write the new count in front of the same letter. Keep the x as it is, because adding the counts never changes what is being counted.' },
      ], answer: '9x' },
    },
    {
      kind: 'example',
      head: 'Combine: 7a − 2a',
      body: 'Simplify 7a − 2a. The terms are alike again, but this time you are taking some away.',
      steps: { steps: [
        { tex: '7a - 2a', text: 'Check the variable parts. Both terms have the letter a to the same power, so they are like terms and can be combined into one.' },
        { tex: '(7 - 2)a', text: 'Pull out the shared a with the distributive property. Subtracting two a-blocks from seven a-blocks only changes the count in front.' },
        { tex: '7 - 2 = 5', text: 'Subtract the coefficients. Seven blocks take away two blocks leaves five blocks, and the minus sign belongs to the 2a that is removed.' },
        { tex: '5a', text: 'Attach the answer to the same letter. The block a stays exactly the same, and only how many you have has changed.' },
      ], answer: '5a' },
    },
    {
      kind: 'example',
      head: 'Expand: 3(x + 2)',
      body: 'Rewrite 3(x + 2) without brackets. The 3 outside must reach every term inside.',
      art: areaModel([{ label: 'x', w: 3 }, { label: '2', w: 1 }], [{ label: '3', h: 1 }], [['3x', '6']], { title: '3(x + 2) drawn as a rectangle', total: '3x + 6', alt: 'A rectangle 3 tall, cut into a part x wide with area 3x and a part 2 wide with area 6' }),
      steps: { steps: [
        { tex: '3(x + 2) = 3 \\cdot x + 3 \\cdot 2', text: 'Apply the distributive property by giving the 3 one multiplication for each term inside the brackets. Two terms mean two products.' },
        { tex: '3 \\cdot x = 3x', text: 'Multiply the first term. A number times a letter is written side by side, so 3 times x is simply 3x.' },
        { tex: '3 \\cdot 2 = 6', text: 'Multiply the second term. This one is just two plain numbers, and it is the product people most often forget.' },
        { tex: '3x + 6', text: 'Join the two products with the plus sign that was between the original terms. The brackets are gone but the value has not changed.' },
      ], answer: '3x + 6' },
    },
    {
      kind: 'example',
      head: 'Expand: 5(y + 3)',
      body: 'Expand 5(y + 3). Count the terms inside the brackets, because each one needs its own multiplication.',
      steps: { steps: [
        { tex: '5(y + 3)', text: 'There are two terms inside the brackets, y and 3. That tells us the 5 needs to be multiplied two separate times.' },
        { tex: '5 \\cdot y = 5y', text: 'Multiply the 5 by the first term. A number written against a letter means multiply, so this product is written 5y.' },
        { tex: '5 \\cdot 3 = 15', text: 'Multiply the 5 by the second term. Five groups of three make fifteen, and this number has no letter attached.' },
        { tex: '5y + 15', text: 'Put the two products together with the original plus sign. Both terms inside got a visit from the 5, so the expansion is complete.' },
      ], answer: '5y + 15' },
    },
    {
      kind: 'example',
      head: 'Simplify: 2x + 3 + x',
      body: 'Simplify 2x + 3 + x. Decide which terms are alike and which one has no partner.',
      steps: { steps: [
        { tex: '2x + 3 + x', text: 'Sort the terms by their variable part. The 2x and the x both have the letter x, and the 3 is a plain number.' },
        { tex: 'x = 1x', text: 'Remember that a lone x has a hidden coefficient of 1. Writing 1x makes it clear that we are adding 2 blocks and 1 block.' },
        { tex: '2x + 1x = 3x', text: 'Combine the x-terms by adding their coefficients, 2 + 1 = 3. The letter stays the same, because we are only counting blocks.' },
        { tex: '3x + 3', text: 'Bring down the 3 unchanged. It has no x, so it is not a like term with anything and cannot be merged into the 3x.' },
      ], answer: '3x + 3' },
    },
    {
      kind: 'example',
      head: 'Both moves: 2(x + 4) + 3x',
      body: 'Simplify 2(x + 4) + 3x. Remove the brackets first, then gather the like terms.',
      steps: { steps: [
        { tex: '2(x + 4) = 2x + 8', text: 'Distribute the 2 across the brackets: 2 times x is 2x and 2 times 4 is 8. Do this first so that no brackets are left to block you.' },
        { tex: '2x + 8 + 3x', text: 'Rewrite the whole expression with the expanded part in place, keeping the + 3x on the end exactly as it was.' },
        { tex: '2x + 3x = 5x', text: 'Combine the like terms. Both are x-blocks, so we add the counts 2 and 3 to get five x-blocks.' },
        { tex: '5x + 8', text: 'Write the combined term and keep the 8, which has no x and cannot join the others. This is the simplest form.' },
      ], answer: '5x + 8' },
    },
    {
      kind: 'example',
      head: 'Another way: repeated addition',
      body: 'Show that 3(x + 2) equals 3x + 6 by thinking of multiplication as repeated addition instead of using the rule.',
      steps: { steps: [
        { tex: '3(x + 2) = (x + 2) + (x + 2) + (x + 2)', text: 'Multiplying by 3 means adding three copies of the bracket. This is what multiplication really is, so no new rule is needed.' },
        { tex: 'x + x + x + 2 + 2 + 2', text: 'Remove the brackets and regroup. Addition can be done in any order, so we can collect the x terms together and the 2 terms together.' },
        { tex: 'x + x + x = 3x', text: 'Three separate x-blocks are three x, which is the same as 3 times x. That matches the 3 times x from the distributive rule.' },
        { tex: '2 + 2 + 2 = 6', text: 'Three twos added make six, which matches 3 times 2. So the 3 really did reach both terms, and the answer is 3x + 6.' },
      ], answer: '3x + 6' },
    },
    { kind: 'protip', head: 'Draw arrows when you distribute', body: 'Draw an arrow from the outside number to EACH term inside the parentheses. Two terms inside means two arrows and two little multiplications. The arrows make it impossible to forget anyone.' },
    {
      kind: 'trap',
      head: 'Trap: distributing to only one term',
      body: 'Some students write 3(x + 2) = 3x + 2, multiplying only the x. The 3 must multiply EVERY term inside, so it is 3x + 6. Check yourself: did the outside number reach both terms?',
      art: areaModel([{ label: 'x', w: 3 }, { label: '2', w: 1 }], [{ label: '3', h: 1 }], [['3x', '6, not 2']], { title: 'Both pieces are 3 tall', total: '3x + 6', alt: 'A rectangle 3 tall, cut into a part x wide with area 3x and a part 2 wide with area 6, not 2', caption: 'The second piece is 3 tall and 2 wide, so its area is 6.' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '3(x + 2) = 3x + 2', lines: ['The 2 was missed', 'Only half shared'], tone: 'bad' },
          { title: 'Right', tex: '3(x + 2) = 3x + 6', lines: ['Both terms got the 3'], tone: 'ok' },
        ],
      },
      why: 'Test it with x = 1: 3(1 + 2) is 3 times 3, which is 9, but the wrong answer 3x + 2 gives 3 + 2 = 5. The values disagree, so they are not equivalent. The 3 multiplies the entire bracket, so it has to multiply the 2 as well.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: combine two groups',
      body: 'Simplify 4(x + 2) + 2(x + 1). There are two brackets, so distribute twice before combining.',
      steps: { steps: [
        { tex: '4(x + 2) = 4x + 8', text: 'Distribute the 4 over the first bracket: 4 times x is 4x and 4 times 2 is 8. Each term inside gets multiplied.' },
        { tex: '2(x + 1) = 2x + 2', text: 'Distribute the 2 over the second bracket the same way. Two times x is 2x, and 2 times 1 is 2.' },
        { tex: '4x + 8 + 2x + 2', text: 'Write both expanded pieces side by side, joined by the plus sign that was between the original groups.' },
        { tex: '4x + 2x = 6x,\\ \\ 8 + 2 = 10', text: 'Gather like terms. The two x-terms combine to 6x, and the two plain numbers combine to 10, because each kind is only added with its own kind.' },
        { tex: '6x + 10', text: 'Write the two results together. No more terms can combine, so this is the simplest form.' },
      ], answer: '6x + 10' },
    },
    {
      kind: 'summary',
      head: 'Two moves, endless rewrites',
      body: 'Distribute: the outside number multiplies every term inside. Combine like terms: add the numbers in front. Equivalent expressions look different but give the same value for every x.',
      compare: { cols: [{ title: 'Distribute', tex: '3(x+2)', lines: ['becomes 3x + 6', 'Every term gets the 3'], tone: 'accent' }, { title: 'Combine', tex: '3x + 2x', lines: ['becomes 5x', 'Matching blocks add'], tone: 'ok' }], note: 'Two moves are all you ever need to rewrite an expression.' },
    },
  ],
  '6.EE-4': [
    {
      kind: 'objective',
      head: 'Solve it in one move',
      body: 'Today you will solve one-step equations like x + 7 = 12 and 3x = 15. The trick is to UNDO whatever is being done to x. One smart move and the mystery number is revealed.',
      art: flow([{ label: 'Spot the operation', color: SKY }, { label: 'Undo it on BOTH sides', color: AMB }, { label: 'Check by plugging back', color: EMR }], { title: 'One-step equations' }),
    },
    {
      kind: 'concept',
      head: 'An equation is a balanced scale',
      body: 'The = sign says both sides weigh exactly the same. If you take 3 off one side, you MUST take 3 off the other, or the scale tips. Every solving move happens to both sides.',
      formula: { tex: '\\text{left} = \\text{right}', note: 'The equals sign promises both sides weigh the same.', parts: [{ sym: '=', means: 'a promise of equal weight, not an instruction', tone: 'accent' }, { sym: '\\text{both sides}', means: 'whatever you do to one, do to the other', tone: 'ok' }] },
      art: balance('x + 3', '8', { title: 'both sides weigh the same', note: 'take 3 off BOTH sides', caption: 'Whatever you do to one pan you must do to the other, or it tips.' }),
      why: 'Imagine a scale holding x and 3 on one pan and 8 on the other, perfectly level. If you lift 3 off only one pan, it tips and the equality is gone. Lifting 3 off each pan keeps it level, so the new, simpler equation is still true.',
    },
    {
      kind: 'concept',
      head: 'Undo with the opposite',
      body: 'Ask: what is being done to x? Then do the opposite. Was 7 added? Subtract 7. Was x multiplied by 3? Divide by 3. Opposites cancel out and leave x standing alone.',
      formula: { tex: 'x + a = b \\implies x = b - a', note: 'Every operation has an undo. Apply it to both sides.', parts: [{ sym: '+ a', means: 'was done to x, so subtract a to undo it', tone: 'accent' }, { sym: '\\text{both sides}', means: 'keeps the scale level as you undo', tone: 'ok' }] },
      art: undoPairs(),
      table: {
        head: ['the equation does', 'you undo with'],
        rows: [['+ 3', '− 3'], ['− 5', '+ 5'], ['× 4', '÷ 4'], ['÷ 2', '× 2'], ['× 2/3', '× 3/2 (the flip)']],
        note: 'Every operation has a partner that cancels it. Pick the partner, apply to both sides.',
      },
      why: 'Think of putting on a sock and then taking it off: the second action cancels the first. Adding 7 and then subtracting 7 returns you to where you began, because +7 − 7 is 0. Doing this undo to x strips away what was attached to it.',
    },
    {
      kind: 'concept',
      head: 'The goal: x alone on one side',
      body: 'You win when the equation reads x = some number. Every move is aimed at getting x by itself. Once x is alone, the other side is your answer.',
      formula: { tex: 'x = \\text{a number}', note: 'You are finished the moment x stands alone.', parts: [{ sym: 'x', means: 'by itself, with nothing attached', tone: 'accent' }, { sym: '\\text{a number}', means: 'staring back at it from the other side', tone: 'ok' }] },
      art: balance('x', '5', { title: 'This is what winning looks like', caption: 'x is alone, so you can read its value: 5.' }),
      steps: {
        steps: [
          { tex: 'x + 3 = 8', text: 'Look at the equation and notice that a 3 is stuck to the x. That 3 is what is keeping x from standing alone.' },
          { tex: 'x + 3 - 3 = 8 - 3', text: 'Subtract 3 from BOTH sides. This cancels the plus 3 on the left, and doing it to both sides keeps the equation balanced.' },
          { tex: 'x = 5', text: 'Now x stands alone on the left, and the right side has simplified to 5. The right side is the answer.' },
        ],
        answer: 'x = 5',
      },
      why: 'An equation that reads x = 5 is the only form that tells you the value straight out, with nothing left to work out. Every earlier step is just a trade of one true equation for a simpler true one, until x is the only thing on its side.',
    },
    {
      kind: 'example',
      head: 'Undo adding: x + 7 = 12',
      body: 'Solve x + 7 = 12. First decide what is being done to x, then do the opposite to both sides.',
      steps: { steps: [
        { tex: 'x + 7 = 12', text: 'Look at what is attached to x. The number 7 is being added to it, so we need the opposite operation to remove it.' },
        { tex: 'x + 7 - 7 = 12 - 7', text: 'Subtract 7 from BOTH sides. The opposite of adding is subtracting, and doing it to both sides keeps the scale level.' },
        { tex: 'x = 5', text: 'On the left, plus 7 and minus 7 cancel to zero, leaving x alone. On the right, 12 minus 7 is 5.' },
        { tex: '5 + 7 = 12', text: 'Check by putting 5 back into the original equation. Five plus seven really is twelve, so the solution is correct.' },
      ], answer: 'x = 5' },
    },
    {
      kind: 'example',
      head: 'Undo subtracting: x − 4 = 10',
      body: 'Solve x − 4 = 10. Subtraction is attached to x this time, so the undo move is different.',
      steps: { steps: [
        { tex: 'x - 4 = 10', text: 'Look at what is attached to x. The number 4 is being taken away from it, so we need to give it back.' },
        { tex: 'x - 4 + 4 = 10 + 4', text: 'Add 4 to BOTH sides. Adding is the opposite of subtracting, and doing it on both sides keeps the equation balanced.' },
        { tex: 'x = 14', text: 'On the left, minus 4 and plus 4 cancel to leave x alone. On the right, 10 plus 4 is 14.' },
        { tex: '14 - 4 = 10', text: 'Check by substituting 14 into the original equation. Fourteen take away four is ten, which matches the right side.' },
      ], answer: 'x = 14' },
    },
    {
      kind: 'example',
      head: 'Undo multiplying: 3x = 15',
      body: 'Solve 3x = 15. Remember that 3x means 3 times x, so think about which operation undoes multiplying.',
      steps: { steps: [
        { tex: '3x = 15', text: 'A number written next to a letter means multiply, so x is being multiplied by 3. We need the opposite operation.' },
        { tex: '\\tfrac{3x}{3} = \\tfrac{15}{3}', text: 'Divide BOTH sides by 3. Division is the opposite of multiplication, and doing it to both sides keeps the equation true.' },
        { tex: 'x = 5', text: 'On the left, the 3s cancel and leave x alone. On the right, fifteen divided by three is five.' },
        { tex: '3 \\times 5 = 15', text: 'Check by putting 5 into the original equation. Three times five is fifteen, so x = 5 works.' },
      ], answer: 'x = 5' },
    },
    {
      kind: 'example',
      head: 'Undo dividing: x ÷ 2 = 8',
      body: 'Solve x ÷ 2 = 8. Here x is being split into two equal parts, so use the opposite of dividing.',
      art: balance('x ÷ 2', '8', { title: 'Multiply both sides by 2', note: 'x = 16' }),
      steps: { steps: [
        { tex: '\\tfrac{x}{2} = 8', text: 'Here x is being divided by 2. Spot that operation first, because it tells us which opposite operation to use.' },
        { tex: '\\tfrac{x}{2} \\times 2 = 8 \\times 2', text: 'Multiply BOTH sides by 2. Multiplying is the opposite of dividing, and the same move on each side keeps the scale level.' },
        { tex: 'x = 16', text: 'On the left, dividing by 2 and multiplying by 2 cancel, leaving x. On the right, 8 times 2 is 16.' },
        { tex: '16 \\div 2 = 8', text: 'Check by substituting 16 into the original equation. Sixteen divided by two is eight, which matches.' },
      ], answer: 'x = 16' },
    },
    {
      kind: 'example',
      head: 'Bigger numbers: x + 9 = 20',
      body: 'Solve x + 9 = 20. The numbers are bigger, but the method is exactly the same as before.',
      steps: { steps: [
        { tex: 'x + 9 = 20', text: 'Spot the operation on x. The number 9 is being added, so the opposite move is to subtract 9.' },
        { tex: 'x + 9 - 9 = 20 - 9', text: 'Subtract 9 from BOTH sides. The opposite of adding is subtracting, and both sides must change together to stay equal.' },
        { tex: 'x = 11', text: 'On the left, plus 9 and minus 9 cancel to leave x. On the right, twenty minus nine is eleven.' },
        { tex: '11 + 9 = 20', text: 'Check by putting 11 back in the original equation. Eleven plus nine is twenty, so the answer is right.' },
      ], answer: 'x = 11' },
    },
    {
      kind: 'example',
      head: 'One more: 4x = 28',
      body: 'Solve 4x = 28. Find the operation attached to x, then undo it on both sides.',
      steps: { steps: [
        { tex: '4x = 28', text: 'The 4 sits right next to x, so x is multiplied by 4. The undo move for multiplication is division.' },
        { tex: '\\tfrac{4x}{4} = \\tfrac{28}{4}', text: 'Divide BOTH sides by 4. Doing the same thing to each side is what keeps the equation balanced.' },
        { tex: 'x = 7', text: 'The 4s cancel on the left, leaving x. On the right, 28 divided by 4 is 7, since 4 times 7 is 28.' },
        { tex: '4 \\times 7 = 28', text: 'Check by substituting 7 into the original equation. Four times seven is twenty-eight, so it works.' },
      ], answer: 'x = 7' },
    },
    {
      kind: 'example',
      head: 'Another way: ask the question',
      body: 'Solve x + 7 = 12 by thinking aloud instead of writing the undo step. Turn the equation into a question.',
      steps: { steps: [
        { tex: 'x + 7 = 12', text: 'Read the equation as a sentence: some number, plus 7, makes 12. The unknown is the number we start with.' },
        { tex: '\\text{what} + 7 = 12 \\ ?', text: 'Turn it into a question in your head: what number plus 7 equals 12? You can count up from 7 to 12 to find out.' },
        { tex: '5 + 7 = 12', text: 'Five works, because counting up from 7 takes 5 steps to reach 12. We test it by adding to make sure.' },
        { tex: '12 - 7 = 5', text: 'This is exactly the same as subtracting 7 from both sides. Asking the question and undoing the operation are two names for one idea.' },
      ], answer: 'x = 5' },
    },
    { kind: 'protip', head: 'Always check by plugging back in', body: 'After solving, put your answer back into the ORIGINAL equation. Solved x + 7 = 12 and got x = 5? Check: 5 + 7 = 12. ✓ Ten seconds of checking catches almost every mistake.' },
    {
      kind: 'trap',
      head: 'Trap: changing only one side',
      body: 'In x + 3 = 8, take 3 off the left but not the right, and the scale tips. Whatever you do to one side, do to the other, every single time. That is the golden rule of equations.',
      art: tipped('x', '8', { title: '3 was taken off the left only', note: 'x is really 5, and 5 is not 8', alt: 'A tipped scale. The left pan holds x and is high. The right pan still holds 8 and is low.' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: 'x + 3 = 8 \\to x = 8', lines: ['Dropped the 3', 'Scale tips over'], tone: 'bad' },
          { title: 'Right', tex: 'x + 3 - 3 = 8 - 3', lines: ['Both pans change', 'Still balanced'], tone: 'ok' },
        ],
      },
      why: 'Test the wrong move: if x = 8, then x + 3 is 11, not 8, so the "solution" fails. Only the true answer x = 5 makes both sides agree. Changing one side alone creates a new equation that has a different answer from the one you started with.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two steps',
      body: 'Solve 2x + 3 = 11. Two things are attached to x, so undo them one at a time.',
      steps: { steps: [
        { tex: '2x + 3 = 11', text: 'Notice that x has been multiplied by 2 and then had 3 added. To undo, we reverse the order, so the addition goes first.' },
        { tex: '2x + 3 - 3 = 11 - 3', text: 'Subtract 3 from BOTH sides to remove the added number. This leaves the term 2x alone on the left.' },
        { tex: '2x = 8', text: 'Simplify both sides: plus 3 and minus 3 cancel on the left, and eleven minus three is eight on the right.' },
        { tex: '\\tfrac{2x}{2} = \\tfrac{8}{2}', text: 'Divide BOTH sides by 2 to undo the multiplication. Division is the opposite of multiplying, and both sides must be divided.' },
        { tex: 'x = 4', text: 'Check: 2 times 4 is 8, and 8 plus 3 is 11, which matches the original right side, so x = 4 is correct.' },
      ], answer: 'x = 4' },
    },
    {
      kind: 'summary',
      head: 'Balance, undo, check',
      body: 'An equation is a balanced scale — treat both sides the same. Undo what\'s done to x with the opposite operation until x stands alone. Then plug your answer back in to check it works.',
      art: flow([
          { label: 'what is stuck to x?' },
          { label: 'do the opposite to BOTH sides' },
          { label: 'put your answer back in to check' },
        ], { title: 'the one-step routine', caption: 'The check takes five seconds and catches almost everything.' }),
    },
  ],
  '6.EE-5': [
    {
      kind: 'objective',
      head: 'Math with wiggle room',
      body: 'Today you will write and graph inequalities — statements like x > 3 that describe a whole range of numbers. You\'ll learn the four symbols and how to draw them on a number line.',
      art: flow([{ label: 'Pick the right symbol', color: SKY }, { label: 'Open or closed circle?', color: AMB }, { label: 'Shade the whole range', color: EMR }], { title: 'Inequalities, drawn' }),
    },
    {
      kind: 'concept',
      head: 'Four symbols to know',
      body: '< means less than, and > means greater than. The line under ≤ and ≥ adds "or equal to". So ≤ means "at most", ≥ means "at least", and the number itself is included.',
      formula: { tex: '>\\ \\ <\\ \\ \\ge\\ \\ \\le', note: 'Two are strict; two include the boundary number itself.', parts: [{ sym: '>,\\ <', means: 'strict: the boundary is NOT a solution', tone: 'warn' }, { sym: '\\ge,\\ \\le', means: 'inclusive: the boundary counts as a solution', tone: 'ok' }] },
      art: rays([{ rule: 'x > 3', at: 3, right: true, closed: false }, { rule: 'x < 3', at: 3, right: false, closed: false }, { rule: 'x ≥ 3', at: 3, right: true, closed: true }, { rule: 'x ≤ 3', at: 3, right: false, closed: true }], 0, 6, { title: 'Same number, four symbols', alt: 'Four number lines. x greater than 3 and x less than 3 have hollow circles at 3. x at least 3 and x at most 3 have filled circles at 3. Arrows show the numbers that work.', caption: 'Hollow: 3 is not included. Filled: 3 is included.' }),
      table: {
        head: ['symbol', 'means', 'circle'],
        rows: [['<', 'less than', 'open'], ['>', 'greater than', 'open'], ['≤', 'at most', 'closed'], ['≥', 'at least', 'closed']],
        mark: 2,
        note: 'The line underneath means "or equal to" — and that is what fills the circle in.',
      },
      why: 'The symbols are a quick way to compare two amounts. "At most 10" means 10 is the top limit, so you may reach 10 but not go past it, and "at least" is the matching bottom limit. The line under the symbol is the same line as in the equals sign, hinting "or equal".',
    },
    {
      kind: 'concept',
      head: 'One inequality, infinitely many answers',
      body: 'x > 3 doesn\'t have just one answer. It means EVERY number bigger than 3. So 4, 5, 3.1, and 100 all work. But 3 itself does not, because 3 is not bigger than 3.',
      formula: { tex: 'x > 3 \\implies 3.1,\\ 4,\\ 5,\\ 100,\\ \\ldots', note: 'An equation like x = 3 has one answer. An inequality has a whole stretch.', parts: [{ sym: 'x > 3', means: 'everything to the right of three', tone: 'accent' }, { sym: '\\ldots', means: 'the list never ends, so you shade instead', tone: 'ok' }] },
      art: rays([{ rule: 'x > 3', at: 3, right: true, closed: false, say: 'every number here works' }], 0, 8, { title: 'Everything to the right of 3', alt: 'A number line with a hollow circle at 3 and an arrow going right forever', caption: 'The arrow means it never stops. The circle is hollow, so 3 is out.' }),
      why: 'Between any two numbers there are even more numbers, like 3.1, 3.01 and 3.001, all bigger than 3. Since you could never finish a list, we describe the whole set with the inequality and draw it as a shaded ray that includes every point.',
    },
    {
      kind: 'concept',
      head: 'Open circle or closed circle?',
      body: 'On a number line, use an open (hollow) circle for < or >, because the number is not included. Use a closed (filled) circle for ≤ or ≥, because the number counts too. Then shade toward the solutions.',
      formula: { tex: '\\circ\\ \\text{ for } {>} \\text{ or } {<} \\qquad \\bullet\\ \\text{ for } {\\ge} \\text{ or } {\\le}', note: 'A filled circle means the boundary itself is a solution.', parts: [{ sym: '\\circ', means: 'hollow: the boundary is excluded', tone: 'warn' }, { sym: '\\bullet', means: 'filled: the boundary is included', tone: 'ok' }] },
      art: rays([{ rule: 'x > 3', at: 3, right: true, closed: false, say: '3 is not included' }, { rule: 'x ≥ 3', at: 3, right: true, closed: true, say: '3 is included' }], 0, 7, { title: 'One little line changes the circle', alt: 'Two number lines. x greater than 3 has a hollow circle at 3. x at least 3 has a filled circle at 3. Both arrows go right.' }),
      compare: {
        cols: [
          { title: 'x > 3', tex: '\\circ', lines: ['Open circle', '3 itself is OUT'], tone: 'accent' },
          { title: 'x ≥ 3', tex: '\\bullet', lines: ['Closed circle', '3 itself is IN'], tone: 'ok' },
        ],
      },
      why: 'A filled dot is a picture of "this exact point is covered", and a hollow dot is a picture of "stop right before this point". The graph has to show whether the boundary number passes the test, so it matches the symbol: strict means hollow, "or equal" means filled.',
    },
    {
      kind: 'concept',
      head: 'Hungry mouth, pointy tail',
      body: 'The symbol opens like a mouth toward the BIGGER side and points at the smaller one. In x > 3, the mouth faces x, so x is bigger. Read it left to right: "x is greater than 3."',
      formula: {
        tex: '5 > 2',
        note: 'The wide mouth always opens toward the bigger number; the point aims at the smaller one.',
      },
      why: 'The symbol is drawn wide at one end and narrow at the other, like an arrowhead lying on its side. The wide end faces the larger amount and the narrow end points at the smaller one. Try 5 > 2: the open side faces 5, which really is bigger.',
    },
    {
      kind: 'example',
      head: 'Write it: n is greater than 7',
      body: 'How do you write "n is greater than 7" as an inequality? Pick the symbol, then check which side is bigger.',
      steps: { steps: [
        { tex: '\\text{“greater than”} \\to\\ {>}', text: 'Translate the key phrase into a symbol. "Greater than" means strictly bigger, with no "or equal" in it, so we use plain >.' },
        { tex: 'n \\ \\square \\ 7', text: 'The sentence starts with n, so n goes on the left and 7 on the right. The mouth of the symbol must open toward the bigger side.' },
        { tex: 'n > 7', text: 'Place the symbol with its wide mouth facing n, since n is the bigger side. The sentence now reads "n is greater than 7".' },
        { tex: 'n = 7 \\ \\text{fails}', text: 'Check the boundary. Seven is not greater than seven, so 7 is not a solution, but 8, 9 and 7.5 all are.' },
      ], answer: 'n > 7' },
    },
    {
      kind: 'example',
      head: 'Write it: at most 10',
      body: 'How do you write "n is at most 10" as an inequality? Think about whether 10 itself is allowed.',
      art: rays([{ rule: 'n ≤ 10', at: 10, right: false, closed: true, say: '10 and everything below' }], 4, 13, { title: '"At most" includes the number', alt: 'A number line with a filled circle at 10 and an arrow going left' }),
      steps: { steps: [
        { tex: '\\text{“at most 10”}', text: 'Picture 10 as a ceiling. "At most" means you may hit the ceiling but never go above it, so 10 is allowed.' },
        { tex: '\\text{less than } \\textbf{or equal to}', text: 'Allowing 10 itself means the symbol needs the "or equal to" part. A plain less-than would wrongly leave 10 out.' },
        { tex: 'n \\le 10', text: 'Write the variable on the left with the symbol ≤ pointing toward the smaller side. The line under it is the "or equal" part.' },
        { tex: '10 \\le 10 \\ \\text{true}', text: 'Check the boundary. Ten is at most ten, so it passes, and on the graph this is a closed circle at 10.' },
      ], answer: 'n \\le 10' },
    },
    {
      kind: 'example',
      head: 'Graph x ≥ 2: which circle?',
      body: 'How do you graph x ≥ 2? Decide whether the circle at 2 is open or closed, then choose which way to shade.',
      art: rays([{ rule: 'x ≥ 2', at: 2, right: true, closed: true }], -1, 7, { title: 'Closed circle, shade right', alt: 'A number line with a filled circle at 2 and an arrow going right' }),
      steps: { steps: [
        { tex: 'x \\ge 2', text: 'Read the symbol. "Greater than or equal to" means 2 itself counts as a solution, because 2 is "at least 2".' },
        { tex: '2 \\ge 2 \\ \\text{true}', text: 'Test the boundary number in the inequality. It passes, so the point at 2 must be covered on the graph.' },
        { tex: '\\bullet \\text{ at } 2', text: 'Draw a closed, filled circle at 2, because a filled dot means the boundary is included in the solutions.' },
        { tex: '3 \\ge 2 \\ \\text{true}', text: 'Pick a test number on the right, like 3. It works, so shade the arrow to the right, toward the bigger numbers.' },
      ], answer: '\\text{closed circle at 2, shade right}' },
    },
    {
      kind: 'example',
      head: 'Is x = 5 a solution to x < 5?',
      body: 'Is 5 one of the solutions of x < 5? Substitute the number and see whether the statement is true.',
      steps: { steps: [
        { tex: 'x < 5', text: 'Read the inequality aloud: x is less than 5. A solution is any number that makes this statement true when put in for x.' },
        { tex: '5 < 5 \\ ?', text: 'Substitute 5 for x. The question becomes whether 5 is less than 5, so we are comparing a number with itself.' },
        { tex: '5 < 5 \\ \\text{is false}', text: 'A number is never strictly less than itself, because the symbol < has no "or equal" part. The statement is false.' },
        { tex: '4 < 5 \\ \\text{is true}', text: 'For contrast, 4 does pass. So 5 is the boundary, and the solutions stop just short of it, with an open circle on the graph.' },
      ], answer: '\\text{no}' },
    },
    {
      kind: 'example',
      head: 'Is x = 4 included in x ≤ 4?',
      body: 'Is 4 one of the solutions of x ≤ 4? Substitute and decide whether the statement is true.',
      steps: { steps: [
        { tex: 'x \\le 4', text: 'Read it as "x is at most 4". The line under the symbol means that being equal to 4 is allowed as well as being less.' },
        { tex: '4 \\le 4 \\ ?', text: 'Substitute 4 for x. The question is whether 4 is less than or equal to 4.' },
        { tex: '4 = 4 \\ \\text{so true}', text: 'The statement is true, because "or equal" lets a number match the boundary. Being equal to 4 is enough to qualify.' },
        { tex: '\\bullet \\text{ at } 4', text: 'On the graph, this means a closed circle at 4, since the boundary number is itself one of the solutions.' },
      ], answer: '\\text{yes}' },
    },
    {
      kind: 'example',
      head: 'Another way: test the boundary',
      body: 'For x ≥ 2, is the circle open or closed? Instead of remembering the rule, test the boundary number itself.',
      steps: { steps: [
        { tex: 'x \\ge 2', text: 'Start with the inequality and note that the boundary number is 2, which is where the graph changes from yes to no.' },
        { tex: '2 \\ge 2 \\ ?', text: 'Substitute the boundary number for x and ask whether the statement holds. This is the whole test, with no memorizing.' },
        { tex: '2 \\ge 2 \\ \\text{true}', text: 'The statement is true, because 2 is equal to 2 and the symbol allows equal. So 2 is one of the solutions.' },
        { tex: '\\bullet \\text{ closed circle}', text: 'A boundary that passes the test gets a filled circle. If it had failed, as with 2 > 2, the circle would be open.' },
      ], answer: '\\text{closed circle}' },
    },
    { kind: 'protip', head: 'Test a number to check your graph', body: 'After graphing, pick an easy number from your shaded side and test it. Graphed x > 3 and shaded right? Test 5: is 5 > 3? Yes — shading is correct. If the test fails, you shaded the wrong way.' },
    {
      kind: 'trap',
      head: 'Trap: forgetting who\'s included',
      body: '< and > do NOT include the boundary number, but ≤ and ≥ do. So 4 fails x < 4 but passes x ≤ 4. Look for the little line under the symbol. It means "or equal to".',
      art: rays([{ rule: 'x < 4', at: 4, right: false, closed: false, say: '4 fails' }, { rule: 'x ≤ 4', at: 4, right: false, closed: true, say: '4 passes' }], 0, 7, { title: 'Is 4 a solution?', alt: 'Two number lines. x less than 4 has a hollow circle at 4. x at most 4 has a filled circle at 4. Both arrows go left.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: between two bounds',
      body: 'List the whole numbers where x > 1 and x ≤ 4. Both rules must be true at the same time.',
      steps: { steps: [
        { tex: 'x > 1', text: 'Handle the first rule alone. Whole numbers greater than 1 start at 2, because 1 itself is not strictly bigger than 1.' },
        { tex: 'x \\le 4', text: 'Handle the second rule alone. Whole numbers at most 4 stop at 4, since the "or equal" part lets 4 itself in.' },
        { tex: '2,\\ 3,\\ 4', text: 'Keep only the numbers that pass both rules. Two, three and four are above 1 and no more than 4, so each one qualifies.' },
        { tex: '1 \\ \\text{and}\\ 5 \\ \\text{fail}', text: 'Check both edges. One fails the first rule and 5 fails the second, so the list is complete with no extras.' },
      ], answer: '2, 3, 4' },
    },
    { kind: 'summary', head: 'Symbols, circles, shading', body: 'Four symbols: < less than, > greater than, ≤ at most, ≥ at least. An inequality describes a whole range of numbers, not just one. Graph with an open circle for < or >, a closed circle for ≤ or ≥, then shade toward the solutions.' },
  ],
  '6.EE-6': [
    {
      kind: 'objective',
      head: 'When one number drives another',
      body: 'Today you will connect variables that change together, like time and distance. One variable is the driver, the other responds. An equation like d = 60t is the rule connecting them.',
      art: flow([{ label: 'Independent: you choose it', color: SKY }, { label: 'Dependent: it responds', color: AMB }, { label: 'The equation is the rule', color: EMR }], { title: 'Driver and responder' }),
    },
    {
      kind: 'concept',
      head: 'The independent variable drives',
      body: 'The INDEPENDENT variable is the one you choose or control, like how many hours you drive. It does not wait for anything else. In d = 60t, you choose the time t, and that settles the distance d.',
      formula: { tex: 'd = 60t', note: 'You choose t. The rule hands back d. That is what makes t independent.', parts: [{ sym: 't', means: 'the input you get to choose', tone: 'accent' }, { sym: 'd', means: 'the output, decided by the rule', tone: 'ok' }] },
      art: runs([{ inp: '1', rule: '× 60', out: '60' }, { inp: '2', rule: '× 60', out: '120' }, { inp: '3', rule: '× 60', out: '180' }], { title: 'You choose the hours', heads: ['hours', 'rule', 'miles'], alt: 'Three rows. 1 hour times 60 is 60 miles, 2 hours is 120 miles, and 3 hours is 180 miles.', caption: 'Pick any time you like. The distance follows.' }),
      why: 'Think about which quantity you can change freely. You can decide to drive for 1 hour, 2 hours or 5 hours, and nothing forces your choice. Once you pick the time, the distance is settled by the speed, so time is the one that stands on its own.',
    },
    {
      kind: 'concept',
      head: 'The dependent variable responds',
      body: 'The DEPENDENT variable is the result. It depends on the other one. Drive longer and you travel farther, so distance depends on time. In an equation it usually sits alone on one side, like d in d = 60t.',
      formula: { tex: '\\text{dependent sits alone on one side}', note: 'The letter standing by itself is the one being worked out.', parts: [{ sym: 'd =', means: 'alone on the left, so it is dependent', tone: 'accent' }, { sym: '60t', means: 'on the right, built from the input you chose', tone: 'ok' }] },
      art: plotGrid([{ x: 1, y: 60, label: '60' }, { x: 2, y: 120, label: '120' }, { x: 3, y: 180, label: '180' }], { join: true, range: { x: [0, 4], y: [0, 240] }, xLabel: 'hours', yLabel: 'miles', title: 'Distance follows time', alt: 'A graph of miles against hours with points at 1 hour and 60 miles, 2 hours and 120 miles, 3 hours and 180 miles', caption: 'Each time you choose gives exactly one distance.' }),
      why: 'On the graph, each hour you pick lands on exactly one distance, and the points climb as time grows. If you changed the time, the distance would change with it. That one-way dependence, where the output is decided by the input, is what makes it the dependent variable.',
    },
    {
      kind: 'concept',
      head: 'The equation is the rule',
      body: 'A job pays $12 an hour. The rule y = 12x says: whatever the hours x are, multiply by 12 to get the pay y. Put in 1, 2, 3 and you get 12, 24, 36. One short equation holds the whole table.',
      formula: {
        tex: 'y = 12x',
        parts: [
          { sym: 'x', means: 'independent — the one you choose', tone: 'accent' },
          { sym: 'y', means: 'dependent — the one that responds', tone: 'ok' },
          { sym: '12', means: 'the rate — what one unit of x is worth', tone: 'warn' },
        ],
      },
      table: {
        head: ['hours x', 'pay y'],
        rows: [['1', '$12'], ['2', '$24'], ['3', '$36'], ['5', '$60']],
        note: 'Read across: pick an x, the rule hands you the y.',
      },
      why: 'The 12 is the rate: the pay for one hour. Two hours earn two lots of 12, three hours earn three lots of 12, and so on, which is just multiplying. Writing y = 12x packs every row of the table into one short sentence that works for any number of hours. If there were also a one-time bonus of $4, you would add it once: y = 12x + 4.',
    },
    {
      kind: 'example',
      head: 'Plug in: y = 3x when x = 5',
      body: 'Use the rule y = 3x to find y when x is 5. The rule tells you what to do to any x you choose.',
      steps: { steps: [
        { tex: 'y = 3x,\\ x = 5', text: 'Read the rule and the input. We chose x = 5, and the rule says y is found by multiplying x by 3.' },
        { tex: 'y = 3(5)', text: 'Substitute 5 for x. The 3 next to the letter means multiply, so the parentheses show 3 times 5.' },
        { tex: '3 \\times 5 = 15', text: 'Do the multiplication. Three groups of five make fifteen, which is the one output this rule gives for the input 5.' },
        { tex: '(x, y) = (5, 15)', text: 'Write the matching pair. Every input has exactly one output, so this pair is one row of the rule\'s table.' },
      ], answer: 'y = 15' },
    },
    {
      kind: 'example',
      head: 'Adding rule: y = x + 4 when x = 10',
      body: 'Use the rule y = x + 4 to find y when x is 10. This rule adds instead of multiplying.',
      steps: { steps: [
        { tex: 'y = x + 4,\\ x = 10', text: 'Read the rule and the input. This rule says to add 4 to whatever x is, and we have chosen x = 10.' },
        { tex: 'y = (10) + 4', text: 'Substitute 10 for x. Every x in the rule gets replaced by the same number, and nothing else changes.' },
        { tex: '10 + 4 = 14', text: 'Add to finish. Ten plus four is fourteen, so the rule hands back 14 for the input 10.' },
        { tex: '(x, y) = (10, 14)', text: 'The matching pair is (10, 14). The output is always 4 more than the input with this rule, and 14 is 4 more than 10.' },
      ], answer: 'y = 14' },
    },
    {
      kind: 'example',
      head: 'Road trip: d = 60t for 2 hours',
      body: 'A car travels 60 miles each hour, so d = 60t. How far does it go in 2 hours?',
      steps: { steps: [
        { tex: 'd = 60t', text: 'Read the rule. The 60 is the rate, the miles covered in one hour, and t is the hours we get to choose.' },
        { tex: 'd = 60(2)', text: 'Substitute 2 for t, since the trip lasts 2 hours. The number next to the letter means multiply.' },
        { tex: '60 \\times 2 = 120', text: 'Multiply the rate by the time. Sixty miles in the first hour and sixty more in the second make 120.' },
        { tex: '120 \\text{ miles}', text: 'Attach the unit. Distance is measured in miles, so the answer is 120 miles, and it depends on the time we chose.' },
      ], answer: '120 \\text{ miles}' },
    },
    {
      kind: 'example',
      head: 'Ticket cost: c = 5n for 4 tickets',
      body: 'Each ticket costs $5, so c = 5n. What is the cost of 4 tickets?',
      steps: { steps: [
        { tex: 'c = 5n', text: 'Read the rule. The 5 is the price of one ticket, and n is the number of tickets, which is the input we choose.' },
        { tex: 'c = 5(4)', text: 'Substitute 4 for n, because we are buying four tickets. The 5 next to the letter means multiply.' },
        { tex: '5 \\times 4 = 20', text: 'Multiply the price by the number of tickets. Four tickets at five dollars each is 20 dollars in total.' },
        { tex: '\\$20', text: 'Attach the dollar sign. The cost c depends on the number of tickets n, so c is the dependent variable here.' },
      ], answer: '\\$20' },
    },
    {
      kind: 'example',
      head: 'Build a table: y = 2x',
      body: 'Plug in x = 1, 2, 3 and 4 one at a time to build a table for y = 2x. What pattern shows up?',
      art: plotGrid([{ x: 1, y: 2, label: '(1, 2)' }, { x: 2, y: 4, label: '(2, 4)' }, { x: 3, y: 6, label: '(3, 6)' }, { x: 4, y: 8, label: '(4, 8)' }], { join: true, range: { x: [0, 6], y: [0, 10] }, title: 'Every row is a point', alt: 'A graph with the points (1, 2), (2, 4), (3, 6) and (4, 8) in a straight line', caption: 'The table and the graph show the same pairs.' }),
      steps: { steps: [
        { tex: 'x = 1 \\to y = 2(1) = 2', text: 'Start with the first input. Substitute 1 into the rule, and two times one is two, which is the first row of the table.' },
        { tex: 'x = 2 \\to y = 4,\\quad x = 3 \\to y = 6', text: 'Repeat the same substitution for 2 and then 3. Each time, the rule doubles the input, giving 4 and 6.' },
        { tex: 'x = 4 \\to y = 8', text: 'One more row for x = 4 gives 8. A graph would plot each row as a point, and these four points line up.' },
        { tex: '2,\\ 4,\\ 6,\\ 8', text: 'Look down the y column. Every time x grows by 1, y grows by 2, and that steady jump is the rule showing itself.' },
      ], answer: 'y = 2, 4, 6, 8' },
    },
    {
      kind: 'example',
      head: 'Another way: add per hour',
      body: 'Distance is d = 60t. How far after 2 hours if you count up hour by hour instead of multiplying?',
      steps: { steps: [
        { tex: 'd = 60t', text: 'The 60 in the rule means the car covers 60 miles during each hour, so we can build the distance one hour at a time.' },
        { tex: 't = 1:\\ d = 60', text: 'After the first hour, the car has gone 60 miles. This is the same as multiplying 60 by 1.' },
        { tex: 't = 2:\\ d = 60 + 60', text: 'The second hour adds another 60 miles on top. Counting up this way is repeated addition, which is what multiplication really is.' },
        { tex: '60 + 60 = 120', text: 'Add to finish. We reach 120 miles, the same as 60 times 2, so repeated addition and multiplying agree.' },
      ], answer: '120 \\text{ miles}' },
    },
    { kind: 'protip', head: 'Ask: which one would I choose?', body: 'To spot the independent variable, ask: "Which one do I pick or control?" You choose how many hours to drive — you don\'t choose the distance, it just happens. The chosen one is independent; the result is dependent.' },
    {
      kind: 'trap',
      head: 'Trap: mixing up the two variables',
      body: 'Some students call distance independent because it feels important. But distance RESPONDS to time, so it is dependent. Hint: the dependent variable usually sits alone on one side, like the d in d = 60t.',
      compare: {
        cols: [
          { title: 'Ask', tex: '\\text{which do I choose?}', lines: ['That one is independent'], tone: 'accent' },
          { title: 'Ask', tex: '\\text{which is decided?}', lines: ['That one is dependent'], tone: 'ok' },
        ],
        note: 'When time is one of the two, it is usually the driver. You choose the hours, and the pay follows.',
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: solve for the input',
      body: 'Tickets cost c = 5n. If the cost c is 35 dollars, how many tickets n were bought? Work backward from the output.',
      steps: { steps: [
        { tex: 'c = 5n', text: 'Start with the rule. This time we are given the output c and must find the input n, so we work backward.' },
        { tex: '35 = 5n', text: 'Substitute 35 for c. Now the unknown n is the only letter left, and it is multiplied by 5.' },
        { tex: '\\tfrac{35}{5} = \\tfrac{5n}{5}', text: 'Divide BOTH sides by 5. Division undoes multiplication, and doing it to both sides keeps the equation true.' },
        { tex: 'n = 7', text: 'Thirty-five divided by five is seven. Check: 7 tickets at 5 dollars each cost 35 dollars, which matches the cost we were given.' },
      ], answer: 'n = 7 \\text{ tickets}' },
    },
    { kind: 'summary', head: 'Driver, responder, rule', body: 'The independent variable is the one you choose (like time); the dependent variable responds (like distance). The equation is the rule: plug in the independent value to get the dependent one. The lonely variable on one side is the dependent one.' },
  ],
  '6.EE-7': [
    {
      kind: 'objective',
      head: 'Name the parts of an expression',
      body: 'Today you will learn expression anatomy: terms, coefficients, and constants. Knowing the parts by name makes every algebra move easier. It\'s like learning the positions on a soccer team.',
      art: flow([{ label: 'Terms: the chunks split by + or −', color: SKY }, { label: 'Coefficient: the number in front', color: AMB }, { label: 'Constant: the number alone', color: EMR }], { title: 'Three names, one expression' }),
    },
    {
      kind: 'concept',
      head: 'Terms are the chunks',
      body: 'A term is one piece of an expression. The + and − signs separate the pieces. In 5x + 8, the terms are 5x and 8. Count the chunks between the signs and you have counted the terms.',
      art: chunks([{ t: '5x', name: 'term 1', color: SKY }, { t: '+' }, { t: '8', name: 'term 2', color: EMR }], { title: '5x + 8 has two terms', alt: 'The expression 5x plus 8 with a box around 5x labeled term 1 and a box around 8 labeled term 2', caption: 'Cut at the plus sign. Each piece is one term.' }),
      formula: {
        tex: '3x + 7y - 5',
        note: 'Plus and minus signs are the fences. Three fenced-off chunks means three terms.',
        parts: [
          { sym: '3x', means: 'a term — a coefficient with a variable', tone: 'accent' },
          { sym: '7y', means: 'another term, a different letter', tone: 'ok' },
          { sym: '-5', means: 'a constant term — no letter at all', tone: 'warn' },
        ],
      },
      why: 'Addition and subtraction are the weakest operations, so they split an expression into separate pieces, while multiplication holds a piece together. That is why 3x is one term and not two: nothing splits the 3 from the x, but a plus or minus sign does split terms apart.',
    },
    {
      kind: 'concept',
      head: 'The coefficient rides in front',
      body: 'A COEFFICIENT is the number multiplied by a variable. In 4y it is 4. A letter alone, like y, has a hidden 1 in front. Things that are multiplied are called factors, so 4 and y are the factors of 4y.',
      formula: { tex: '4y \\implies \\text{coefficient } 4', note: 'A coefficient is a count: 4y means four copies of y.', parts: [{ sym: '4', means: 'how many copies of the letter you have', tone: 'accent' }, { sym: 'y', means: 'the letter being counted', tone: 'ok' }] },
      art: chain([{ label: '4y', items: ['y', 'y', 'y', 'y'], op: '+', end: '= 4y', color: AMB }], { title: 'The coefficient counts the copies', alt: 'Four boxes with y in each, added together, equal 4y', caption: 'Four copies of y, so the coefficient is 4.' }),
      table: {
        head: ['term', 'coefficient', 'variable'],
        rows: [['3x', '3', 'x'], ['7y', '7', 'y'], ['x', '1 (hidden)', 'x'], ['−5y', '−5', 'y']],
        mark: 2,
        note: 'A lone x has an invisible 1 in front of it. Remembering that saves a lot of mistakes.',
      },
      why: 'The coefficient answers the question "how many of this letter?". One x is the same as 1 times x, because multiplying anything by 1 changes nothing, so we normally leave the 1 unwritten. A negative term takes its sign with it, which is why the coefficient of −5y is −5.',
    },
    {
      kind: 'concept',
      head: 'The constant stands alone',
      body: 'A CONSTANT is a term with no variable attached — just a plain number. In 7 + 3x, the constant is 7. It never changes, no matter what x is — that\'s why it\'s called constant.',
      formula: { tex: '7 + 3x \\implies \\text{constant } 7', note: 'The number with no letter attached never changes.', parts: [{ sym: '7', means: 'no letter, so its value is fixed', tone: 'accent' }, { sym: '3x', means: 'has a letter, so it varies with x', tone: 'ok' }] },
      why: 'Try x = 1, then x = 10, then x = 100 in 7 + 3x. The 3x piece changes to 3, 30 and 300, but the 7 stays exactly 7 every time. A constant has no letter that could change its value, which is where its name comes from.',
    },
    {
      kind: 'concept',
      head: 'Told to simplify? Combine first',
      body: 'As it is written, 3x + 2x + 4 has three terms. But 3x and 2x are like terms, so they combine into 5x. The simplified form, 5x + 4, has two terms. When a question says to simplify, merge like terms first, then count.',
      steps: {
        steps: [
          { tex: '3x + 2x + 4', text: 'As written, the expression has three chunks separated by plus signs, so right now it has three terms.' },
          { tex: '3x + 2x = 5x', text: 'But 3x and 2x are like terms, since both count the same letter x. Adding their coefficients, 3 + 2, gives 5x.' },
          { tex: '5x + 4', text: 'After combining, only two chunks remain, 5x and the constant 4. So the simplified form has exactly two terms.' },
        ],
        answer: '2 \\text{ terms}',
      },
      why: 'You count the terms of the expression in front of you, so the count can change when you rewrite it. Terms that are alike are the same kind of thing counted twice, so they fuse into one. After merging, each leftover chunk is a different kind of thing, and that is what "fully simplified" means.',
    },
    {
      kind: 'example',
      head: 'Coefficient of y in 4y',
      body: 'What is the coefficient of y in the term 4y? Identify what the number in front is doing.',
      steps: { steps: [
        { tex: '4y', text: 'Look at the term as a whole. It is made of a number and a letter written side by side, which means they are multiplied.' },
        { tex: '4 \\times y', text: 'Rewrite the invisible times sign. This shows that 4 is multiplying the variable y, which is exactly what a coefficient does.' },
        { tex: 'y + y + y + y', text: 'Four times y is four copies of y added together. So the 4 is counting how many y-blocks there are.' },
        { tex: '\\text{coefficient} = 4', text: 'The coefficient is the number that multiplies the variable, so it is 4. It tells us the count, not the letter itself.' },
      ], answer: '4' },
    },
    {
      kind: 'example',
      head: 'Constant in 7 + 3x',
      body: 'Which part of 7 + 3x is the constant? Look for the term with no variable in it.',
      steps: { steps: [
        { tex: '7 + 3x', text: 'First find the terms. The plus sign splits the expression into two chunks, 7 and 3x, so there are two terms.' },
        { tex: '3x \\ \\text{has the letter } x', text: 'Test the second term. It has the letter x attached, so its value changes when x changes, which means it is not a constant.' },
        { tex: '7 \\ \\text{has no letter}', text: 'Test the first term. It is just a plain number with no variable, so its value stays the same whatever x is.' },
        { tex: '\\text{constant} = 7', text: 'A constant is a term with no variable, so the constant is 7. Its sign comes with it, since it is added here.' },
      ], answer: '7' },
    },
    {
      kind: 'example',
      head: 'Name every part of 5x + 8',
      body: 'Name the terms, the coefficient and the constant of 5x + 8. Take the three jobs one at a time.',
      steps: { steps: [
        { tex: '5x \\ |\\ + \\ |\\ 8', text: 'Find the terms by cutting at the plus sign. That leaves two chunks, 5x and 8, so the expression has two terms.' },
        { tex: '5x = 5 \\times x', text: 'Look at the first term. The number 5 is multiplied by the letter x, so it counts how many x-blocks we have.' },
        { tex: '\\text{coefficient} = 5', text: 'The coefficient is the number multiplying the variable. So it is 5, and it tells us there are five x\'s.' },
        { tex: '\\text{constant} = 8', text: 'The second term is a plain number with no letter attached, which makes it the constant. It stays 8 for every value of x.' },
      ], answer: '2 \\text{ terms; coefficient } 5;\\ \\text{constant } 8' },
    },
    {
      kind: 'example',
      head: 'Hidden coefficient: x + 9',
      body: 'What are the coefficient and the constant of x + 9? The x looks like it has no number in front of it.',
      steps: { steps: [
        { tex: 'x + 9', text: 'Split into terms at the plus sign. The two terms are x and 9, and only the first one has a letter in it.' },
        { tex: 'x = 1x', text: 'A lone x means one x-block, because multiplying anything by 1 changes nothing. So the x secretly has a 1 in front.' },
        { tex: '\\text{coefficient} = 1', text: 'The coefficient is the number multiplying the variable, which is the hidden 1. It is not written, but it is still there.' },
        { tex: '\\text{constant} = 9', text: 'The term 9 has no variable attached, so it is the constant. It does not change whatever x turns out to be.' },
      ], answer: '\\text{coefficient } 1, \\text{ constant } 9' },
      art: chunks([{ t: '1x', name: 'coefficient 1', color: SKY }, { t: '+' }, { t: '9', name: 'constant 9', color: EMR }], { title: 'x + 9 with the hidden 1 showing', alt: 'The expression x plus 9 written as 1x plus 9, with 1x labeled coefficient 1 and 9 labeled constant 9' }),
    },
    {
      kind: 'example',
      head: 'Simplify, then count: 5x − 2 + 3',
      body: 'Simplify 5x − 2 + 3. How many terms are left? Look for like terms hiding among the chunks.',
      steps: { steps: [
        { tex: '5x,\\ -2,\\ +3', text: 'Cut at each sign. As written there are three terms. The question asks about the simplified form, so check whether any of them are alike.' },
        { tex: '-2 \\ \\text{and} \\ +3', text: 'Find the like terms. Both are plain numbers with no variable, so they are the same kind of term and can be merged.' },
        { tex: '-2 + 3 = 1', text: 'Add them, keeping each sign. Owing 2 and then gaining 3 leaves 1 more than before, so the two constants fuse into +1.' },
        { tex: '5x + 1', text: 'Write the simplified expression. Now there are only two chunks left, 5x and the constant 1.' },
      ], answer: '2 \\text{ terms}' },
    },
    {
      kind: 'example',
      head: 'Another way: show the hidden 1',
      body: 'What is the coefficient of x in x + 9? Instead of remembering a rule, rewrite the expression so the number is visible.',
      steps: { steps: [
        { tex: 'x + 9', text: 'Start with the expression as written. The x has no number in front of it, which is why people sometimes say it has none.' },
        { tex: 'x = 1 \\times x', text: 'Rewrite x as one times x. This is allowed because multiplying by 1 never changes a number, so nothing is lost.' },
        { tex: '1x + 9', text: 'Substitute this back into the expression. Now every term has its number showing, so nothing is hidden any more.' },
        { tex: '\\text{coefficient of } x = 1', text: 'Read off the number in front of x. It is 1, the same answer as the earlier method, just made visible.' },
      ], answer: '1' },
    },
    { kind: 'protip', head: 'Underline each term first', body: 'Before answering any "parts" question, underline each chunk between the + and − signs. Then label each one: coefficient, variable, or constant. Labeling first makes every question about parts a quick read-off.' },
    {
      kind: 'trap',
      head: 'Trap: counting before simplifying',
      body: 'A question says: simplify 5x − 2 + 3 and count the terms. Some students count three and move on. But −2 + 3 is 1, so it simplifies to 5x + 1, which has two terms. If it says simplify, combine first.',
      compare: {
        cols: [
          { title: 'As written', tex: '5x - 2 + 3', lines: ['3 terms', 'Not simplified yet'], tone: 'warn' },
          { title: 'Simplified', tex: '5x + 1', lines: ['2 terms', 'Combined, then counted'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: combine like terms',
      body: 'Simplify 3x + 2 + 5x − 1. Sort the terms into x-terms and plain numbers before adding anything.',
      steps: { steps: [
        { tex: '3x + 2 + 5x - 1', text: 'Sort the terms into two kinds. The x-terms are 3x and 5x, and the constants are 2 and −1, with the sign staying with each.' },
        { tex: '3x + 5x = 8x', text: 'Combine the x-terms by adding the coefficients. Three x-blocks and five x-blocks make eight x-blocks.' },
        { tex: '2 - 1 = 1', text: 'Combine the constants, keeping their signs. Two minus one leaves one, because the minus sign belongs to the 1.' },
        { tex: '8x + 1', text: 'Put the two results together. The x-terms and constants are different kinds, so they stay as separate terms.' },
      ], answer: '8x + 1' },
    },
    {
      kind: 'summary',
      head: 'Terms, coefficients, constants',
      body: 'Terms are the chunks split by + and −. The coefficient is the number in front of a variable (a lone x means 1x). The constant is the plain number with no variable. If the question says to simplify, do that before you count!',
      table: { head: ['expression', 'terms', 'coefficient', 'constant'], rows: [['5x + 8', '2', '5', '8'], ['x + 9', '2', '1', '9'], ['3x', '1', '3', 'none']], mark: 1, note: 'Every expression can be read the same three ways.' },
    },
  ],
  '6.EE-8': [
    {
      kind: 'objective',
      head: 'Test it like a detective',
      body: 'Today you will check whether two expressions are equivalent, and whether a value truly solves an equation. Your tool is substitution — plug in a number and see if the math agrees. No guessing, just evidence.',
      art: flow([{ label: 'Substitute the value', color: SKY }, { label: 'Compute both sides', color: AMB }, { label: 'Equal means it works', color: EMR }], { title: 'Checking a solution' }),
    },
    {
      kind: 'concept',
      head: 'Equivalent means ALWAYS equal',
      body: 'Two expressions are equivalent if they give the same value for EVERY choice of the variable, not just one lucky match. 2(x + 3) and 2x + 6 agree at 1, at 5, at 100, at every value.',
      formula: { tex: '2(x + 3) = 2x + 6 \\ \\text{for all } x', note: 'One matching value proves nothing. It must hold for every input.', parts: [{ sym: '\\text{for all}', means: 'every value of x, without exception', tone: 'accent' }, { sym: '\\text{one match}', means: 'can happen by luck, so test a second', tone: 'warn' }] },
      table: {
        head: ['x', '2(x + 3)', '2x + 6', 'match?'],
        rows: [['0', '6', '6', 'yes'], ['1', '8', '8', 'yes'], ['4', '14', '14', 'yes'], ['10', '26', '26', 'yes']],
        note: 'Every x gives the same pair of answers — that is what equivalent means.',
      },
      why: 'Testing is only evidence, but distributing is a proof. Since 2(x + 3) unpacks into 2x + 6 by a legal rule, they are the same amount written two ways, and no value of x can separate them. The table is that fact showing up one number at a time.',
    },
    {
      kind: 'concept',
      head: 'The quick substitution test',
      body: 'Pick an easy value like x = 2 and work out both expressions. Different answers? They are NOT equivalent. Same answers? That is a good sign, but use algebra (like distributing) to be sure.',
      formula: { tex: '\\text{pick } x,\\ \\text{compute both},\\ \\text{compare}', note: 'Substitute the same value into both and see whether they agree.', parts: [{ sym: '\\text{same } x', means: 'both expressions must get the same input', tone: 'accent' }, { sym: '\\text{mismatch}', means: 'a single mismatch settles it forever', tone: 'bad' }] },
      art: runs([{ inp: 'x = 2', rule: '2(x + 3)', out: '10' }, { inp: 'x = 2', rule: '2x + 6', out: '10' }], { title: 'Same input, compare the outputs', alt: 'When x is 2, 2 times the sum x plus 3 gives 10, and 2x plus 6 also gives 10', caption: 'Both give 10, so they may be equivalent.' }),
      steps: {
        steps: [
          { tex: '\\text{pick } x = 2', text: 'Choose an easy number to test with. Small whole numbers keep the arithmetic short, and the same number goes into both expressions.' },
          { tex: '2(2+3) = 2(5) = 10', text: 'Work out the first expression. The bracket gives 5 first, and then 2 times 5 is 10.' },
          { tex: '2(2)+6 = 4 + 6 = 10', text: 'Work out the second expression with the same x. Multiply first to get 4, then add 6, which gives 10 again.' },
        ],
        answer: '\\text{same, so probably equivalent}',
      },
      why: 'If two expressions are really the same rule, then every input must give the same output, so a single different output proves they are not the same. But two different rules can happen to cross at one input, so a match is only a clue that calls for algebra.',
    },
    {
      kind: 'concept',
      head: 'A solution makes both sides equal',
      body: 'A value is a solution of an equation if putting it in makes both sides match. For x + 5 = 9, try x = 4. Does 4 + 5 equal 9? Yes, so 4 is a solution.',
      formula: { tex: 'x = 4 \\ \\text{solves} \\ x + 5 = 9', note: 'Substitute the candidate and check the two sides match.', parts: [{ sym: '\\text{substitute}', means: 'put the candidate in place of x', tone: 'accent' }, { sym: '9 = 9', means: 'both sides agree, so it is a solution', tone: 'ok' }] },
      art: balance('4 + 5', '9', { title: 'Put 4 in place of x', note: '9 = 9, so x = 4 works', alt: 'A level scale with 4 plus 5 on the left and 9 on the right', caption: 'A solution makes the scale sit level.' }),
      why: 'An equation is a claim that two sides are equal, and the letter is waiting for a number that makes the claim true. Substituting is simply testing the claim. If the two sides come out as the same number the claim holds, and if not, that number is not a solution.',
    },
    {
      kind: 'example',
      head: 'Check a solution: x + 5 = 9, x = 4',
      body: 'Is x = 4 a solution of x + 5 = 9? Substitute the value and compare both sides.',
      steps: { steps: [
        { tex: 'x + 5 = 9,\\ x = 4', text: 'Read the equation and the value we want to test. A solution is a number that makes both sides equal.' },
        { tex: '(4) + 5 = 9 \\ ?', text: 'Substitute 4 for x on the left side only, and leave the right side alone. We are testing whether the two sides agree.' },
        { tex: '4 + 5 = 9', text: 'Evaluate the left side. Four plus five is nine, and that is the number we compare with the right side.' },
        { tex: '9 = 9 \\ \\text{true}', text: 'The left side is 9 and the right side is 9, so both sides match. The statement is true, so 4 is a solution.' },
      ], answer: '\\text{yes}' },
    },
    {
      kind: 'example',
      head: 'Catch a fake: 2x = 8, x = 3',
      body: 'Is x = 3 a solution of 2x = 8? Substitute and compare the two sides carefully.',
      art: tipped('2 × 3 = 6', '8', { title: 'Try x = 3 in 2x = 8', note: '6 is not 8, so x = 3 fails', alt: 'A tipped scale. The left pan holds 2 times 3, which is 6, and is high. The right pan holds 8 and is low.' }),
      steps: { steps: [
        { tex: '2x = 8,\\ x = 3', text: 'Read the equation and the value to test. If 3 is a solution, both sides will come out as the same number.' },
        { tex: '2(3) = 8 \\ ?', text: 'Substitute 3 for x on the left. The 2 next to the letter means multiply, so the left side is 2 times 3.' },
        { tex: '2 \\times 3 = 6', text: 'Evaluate the left side. Two times three is six, and we leave the right side as it was, which is 8.' },
        { tex: '6 \\ne 8', text: 'The sides disagree, since 6 is not 8. One mismatch is enough to reject the value, so x = 3 is not a solution.' },
      ], answer: '\\text{no}' },
    },
    {
      kind: 'example',
      head: 'Check: x − 3 = 2, x = 5',
      body: 'Is x = 5 a solution of x − 3 = 2? Substitute the value and compare both sides.',
      steps: { steps: [
        { tex: 'x - 3 = 2,\\ x = 5', text: 'Read the equation and the value to test. A solution has to make the left side and the right side the same number.' },
        { tex: '(5) - 3 = 2 \\ ?', text: 'Substitute 5 for x on the left side and leave the right side alone, since we want to see whether they match.' },
        { tex: '5 - 3 = 2', text: 'Evaluate the left side. Five take away three leaves two, so the left side is 2.' },
        { tex: '2 = 2 \\ \\text{true}', text: 'The left side is 2 and the right side is 2, so both sides match. That makes x = 5 a solution.' },
      ], answer: '\\text{yes}' },
    },
    {
      kind: 'example',
      head: 'Equivalent? 2x + 6 vs 2(x + 3)',
      body: 'Are 2x + 6 and 2(x + 3) equivalent? Use the distributive property on one of them and compare.',
      art: areaModel([{ label: 'x', w: 2 }, { label: '3', w: 1 }], [{ label: '2', h: 1 }], [['2x', '6']], { title: '2(x + 3) unpacks to 2x + 6', total: 'Same pieces, so equivalent' }),
      steps: { steps: [
        { tex: '2(x + 3)', text: 'Pick the expression that has a bracket, because the distributive property gives a way to remove it and compare.' },
        { tex: '2 \\cdot x = 2x', text: 'Multiply the 2 by the first term inside the brackets. A number times a letter is written side by side.' },
        { tex: '2 \\cdot 3 = 6', text: 'Multiply the 2 by the second term inside as well. The outside number must reach every term in the bracket.' },
        { tex: '2(x+3) = 2x + 6', text: 'The expanded form matches the other expression exactly. They are the same amount written two ways, so they are equivalent for every x.' },
      ], answer: '\\text{yes, equivalent}' },
    },
    {
      kind: 'example',
      head: 'Equivalent? 3(x + 2) vs 3x + 6',
      body: 'Are 3(x + 2) and 3x + 6 equivalent? Distribute to prove it, then test one value as a quick check.',
      steps: { steps: [
        { tex: '3(x + 2) = 3 \\cdot x + 3 \\cdot 2', text: 'Distribute the 3 across the bracket, which gives it one multiplication for each term inside.' },
        { tex: '3x + 6', text: 'Do the two products. Three times x is 3x and three times 2 is 6, which matches the other expression exactly.' },
        { tex: 'x = 2:\\ 3(4) = 12', text: 'As a quick check, test x = 2 in the first expression. The bracket becomes 4, and three times four is twelve.' },
        { tex: 'x = 2:\\ 3(2) + 6 = 12', text: 'Test the same x in the second expression. Six plus six is twelve, which matches, so the algebra and the test agree.' },
      ], answer: '\\text{yes, equivalent}' },
    },
    {
      kind: 'example',
      head: 'NOT equivalent: 2x vs x + 2',
      body: 'Are 2x and x + 2 equivalent? Test more than one value, because a single match can be a coincidence.',
      steps: { steps: [
        { tex: 'x = 2:\\ 2(2) = 4,\\ 2 + 2 = 4', text: 'Try x = 2 first. Both expressions give 4, so they match here, but one match proves nothing.' },
        { tex: 'x = 5:\\ 2(5) = 10', text: 'Test a second value in the first expression. Two times five is ten, so 2x gives 10 when x is 5.' },
        { tex: 'x = 5:\\ 5 + 2 = 7', text: 'Test the same value in the second expression. Five plus two is seven, so x + 2 gives 7.' },
        { tex: '10 \\ne 7', text: 'The two expressions disagree at x = 5, and one disagreement is enough to prove they are not equivalent.' },
      ], answer: '\\text{no}' },
    },
    {
      kind: 'example',
      head: 'Another way: test a second value',
      body: 'Confirm that 3(x + 2) = 3x + 6 is always true. Test a second value instead of relying on a single one.',
      steps: { steps: [
        { tex: '3(x + 2) \\ \\text{vs} \\ 3x + 6', text: 'We believe these are equivalent, so the test must pass for any value we pick. A second value gives extra evidence.' },
        { tex: 'x = 5:\\ 3(5 + 2) = 3(7) = 21', text: 'Substitute 5 into the left expression. The bracket gives 7 first, and then three times seven is twenty-one.' },
        { tex: 'x = 5:\\ 3(5) + 6 = 15 + 6 = 21', text: 'Substitute 5 into the right expression. Multiply first to get 15, then add 6 to reach 21.' },
        { tex: '21 = 21', text: 'Both expressions give the same value again, so the evidence now covers two different values. Together with the distributive rule, this confirms equivalence.' },
      ], answer: '\\text{equivalent}' },
    },
    { kind: 'protip', head: 'One mismatch settles it forever', body: 'To PROVE two expressions are not equivalent, you only need ONE value where they differ. But matching once proves nothing — 2x and x + 2 agree at x = 2 and nowhere else. Match once, then confirm with algebra.' },
    {
      kind: 'trap',
      head: 'Trap: one lucky match',
      body: 'Test x = 2 in 2x and in x + 2. Both give 4, so it is tempting to say "equivalent!" But at any other number they split apart. One match is not proof, so test again and use algebra.',
      compare: {
        cols: [
          { title: 'At x = 2', tex: '4 = 4', lines: ['2x is 4', 'x + 2 is 4', 'A lucky match'], tone: 'warn' },
          { title: 'At x = 5', tex: '10 \\ne 7', lines: ['2x is 10', 'x + 2 is 7', 'Not equivalent'], tone: 'bad' },
        ],
        note: 'One mismatch settles it.',
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: check the solution',
      body: 'Is x = 6 the solution of 2x − 4 = 8? Substitute it into the left side and see if the sides match.',
      steps: { steps: [
        { tex: '2x - 4 = 8,\\ x = 6', text: 'Read the equation and the value to test. If 6 is a solution, the left side will come out equal to 8.' },
        { tex: '2(6) - 4', text: 'Substitute 6 for x on the left side. The 2 next to the letter means multiply, so write it as 2 times 6.' },
        { tex: '12 - 4', text: 'Multiply before you subtract, following the order of operations. Two times six is twelve, and the 4 is still waiting to be subtracted.' },
        { tex: '12 - 4 = 8', text: 'Subtract to finish. The left side is 8, which matches the right side, so the equation is true.' },
      ], answer: '\\text{yes, } x = 6 \\text{ works}' },
    },
    { kind: 'summary', head: 'Substitute and verify', body: 'Equivalent expressions match for EVERY value, not just one — distribute or combine terms to prove it. A solution makes both sides of an equation equal when you plug it in. One mismatch proves "not equivalent"; one match proves nothing.' },
  ],
  '6.EE-9': [
    {
      kind: 'objective',
      head: 'From story to equation to answer',
      body: 'Today you will turn word problems into equations and solve them. Three steps: name the unknown, translate the words, solve with opposites. Stories become math you already know how to crush.',
      art: flow([{ label: 'Let x be the mystery', color: SKY }, { label: 'Translate the sentence', color: AMB }, { label: 'Solve, then reread', color: EMR }], { title: 'Word problems, disarmed' }),
    },
    {
      kind: 'concept',
      head: 'Step 1: name the mystery',
      body: 'Find what the problem is asking for and give it a letter. Write it down with the word "let", like "let p = cards in one pack". Then you never lose track of what the letter means.',
      formula: { tex: '\\text{let } x = \\text{the unknown thing}', note: 'Name it before you translate anything. It anchors the whole problem.', parts: [{ sym: '\\text{let}', means: 'the word that declares what x stands for', tone: 'accent' }, { sym: 'x', means: 'the one quantity the story is asking about', tone: 'ok' }] },
      art: flow([{ label: '3 packs hold 21 cards', color: SKY }, { label: 'How many cards in one pack?', color: AMB }, { label: 'let p = cards in one pack', color: EMR }], { title: 'From the question to the letter', alt: 'The story says 3 packs hold 21 cards. The question asks how many cards are in one pack. So let p be the cards in one pack.' }),
      why: 'A letter alone means nothing until you say what it stands for. A story can have weeks, dollars and cards all in it, and an answer of "6" is useless if you cannot tell which one it counts. Naming x first also tells you what your final answer must be a number of.',
    },
    {
      kind: 'concept',
      head: 'Step 2: translate phrase by phrase',
      body: 'Words turn into symbols. "Plus" or "sum" is +, "times" or "product" is ×, and "is" or "equals" is the = sign. Go one phrase at a time: "a number plus 6 equals 14" becomes x + 6 = 14.',
      art: flow([{ label: '"a number plus 6" → x + 6', color: SKY }, { label: '"equals 14" → = 14', color: AMB }, { label: 'so x + 6 = 14', color: EMR }], { title: 'Take the sentence in bites' }),
      table: {
        head: ['phrase', 'becomes'],
        rows: [['a number plus 6', 'n + 6'], ['3 packs of n cards', '3n'], ['n less than 12', '12 − n'], ['equals 14', '= 14']],
        mark: 2,
        note: 'Chop the sentence at each comma or "and", translate the pieces, then join them up.',
      },
      why: 'A sentence in English is just an equation with a different alphabet. The word "is" plays the role of the equals sign, and the phrases on each side of it are the two expressions. Taking one small phrase at a time means you never have to translate the whole story at once.',
    },
    {
      kind: 'concept',
      head: 'Watch out for "less than"',
      body: '"Less than" flips the order of what you hear. "n less than 12" means start with 12 and take n away: 12 − n. The amount you take away is said first but written second.',
      formula: { tex: '\\text{“} n \\text{ less than } 12 \\text{”} = 12 - n', note: 'The amount removed is named first but written second.', parts: [{ sym: '12', means: 'the amount being taken from', tone: 'accent' }, { sym: 'n', means: 'the amount removed, which lands second', tone: 'warn' }] },
      art: takeAway('12', 'n', '12 − n', '"n less than 12"', 'A bar for 12, with a dashed piece n taken off the end. What is left is 12 minus n.', 'You start with 12, so 12 is written first.'),
      compare: {
        cols: [
          { title: 'Wrong', tex: 'n \\text{ less than } 12 \\to n - 12', lines: ['Wrote it left to right'], tone: 'bad' },
          { title: 'Right', tex: 'n \\text{ less than } 12 \\to 12 - n', lines: ['"less than" flips the order'], tone: 'ok' },
        ],
        note: 'Read it as "take n away FROM 12". That wording gets the order right every time.',
      },
      why: 'Check with real numbers: 3 less than 10 is 7, because 10 − 3 = 7. If you wrote 3 − 10 you would get −7, which is a different number. Subtraction cares about order, and "less than" names the small amount first even though it must be written last.',
    },
    {
      kind: 'concept',
      head: 'Step 3: solve with opposites',
      body: 'Once you have the equation, solve it like any one-step equation. Undo adding with subtracting, undo multiplying with dividing — always to BOTH sides. Then reread the story to make sure your answer makes sense.',
      formula: { tex: 'x + a = b \\implies x = b - a', note: 'The same undoing as always, once the equation is written.', parts: [{ sym: '\\text{opposite}', means: 'undo whatever was done to x', tone: 'accent' }, { sym: '\\text{both sides}', means: 'keeps the equation true', tone: 'ok' }] },
      steps: {
        steps: [
          { tex: 'x + 6 = 14', text: 'Start with the equation from the story. The number 6 is stuck to x by addition, so it is what we must remove.' },
          { tex: 'x + 6 - 6 = 14 - 6', text: 'Subtract six from BOTH sides. Subtraction is the opposite of addition, and both sides must change to stay equal.' },
          { tex: 'x = 8', text: 'Plus six and minus six cancel on the left, leaving x alone, and fourteen minus six is eight on the right.' },
        ],
        answer: 'x = 8',
      },
      why: 'Once the story is an equation, the story no longer matters to the algebra, which only cares about balance. Undoing operations on both sides is a safe move whatever the letter stands for. The reread at the end then puts the story back, to confirm the number makes sense in the real situation.',
    },
    {
      kind: 'example',
      head: 'Write it: saving $25 a week',
      body: 'Marcos saves $25 per week for w weeks. Write an expression for the total he has saved.',
      steps: { steps: [
        { tex: '\\text{let } w = \\text{the number of weeks}', text: 'Name the unknown first. The number of weeks is the quantity that can change, so it gets the letter w.' },
        { tex: '25 \\text{ dollars each week}', text: 'Identify the rate. Every week adds the same 25 dollars, so the same amount is being added again and again.' },
        { tex: '25 \\times w', text: 'Equal amounts added repeatedly means multiplication, so the total is the amount per week times the number of weeks.' },
        { tex: '25w', text: 'Write the number beside the letter to show multiplication. After w = 4 weeks, for example, this gives 25 times 4, which is 100 dollars.' },
      ], answer: '25w \\text{ dollars}' },
    },
    {
      kind: 'example',
      head: 'Write it: n less than 12',
      body: 'How do you write "n less than 12" as an expression? Be careful, because the words are in a different order from the math.',
      steps: { steps: [
        { tex: '\\text{“less than”} \\to -', text: 'Recognize the key phrase. "Less than" means subtraction, so the expression will use a minus sign.' },
        { tex: '12 \\ \\text{is the starting amount}', text: 'Ask what we start with. In "n less than 12" the 12 is the amount we take from, so it is the number written first.' },
        { tex: '12 - n', text: 'Take n away from it. The amount removed, n, is spoken first but is written second, which is why "less than" flips the order.' },
        { tex: '\\text{if } n = 3:\\ 12 - 3 = 9', text: 'Check with a real number. Three less than twelve is nine, and 12 − 3 gives 9, while n − 12 would give −9.' },
      ], answer: '12 - n' },
    },
    {
      kind: 'example',
      head: 'Translate: a number plus 6 equals 14',
      body: 'Translate "a number plus 6 equals 14" into an equation. Name the unknown, then go one phrase at a time.',
      steps: { steps: [
        { tex: '\\text{let } x = \\text{the number}', text: 'Name the mystery number with a letter first. This tells us what x stands for before any symbols are written.' },
        { tex: '\\text{“a number plus 6”} \\to x + 6', text: 'Translate the first phrase. "Plus" means add, so a number plus 6 becomes x + 6.' },
        { tex: '\\text{“equals 14”} \\to = 14', text: 'Translate the second phrase. The word "equals" is the equals sign, and what comes after it is the number 14.' },
        { tex: 'x + 6 = 14', text: 'Join the two parts into one sentence of math. It says that the number with 6 added to it gives 14.' },
      ], answer: 'x + 6 = 14' },
    },
    {
      kind: 'example',
      head: 'Now solve it: x + 6 = 14',
      body: '"A number plus 6 equals 14" gives the equation x + 6 = 14. Solve it by undoing the addition on both sides.',
      art: balance('x + 6', '14', { title: 'Take 6 off both sides', note: 'x = 8' }),
      steps: { steps: [
        { tex: 'x + 6 = 14', text: 'Look at what is attached to x. The number 6 is being added, so the opposite move is to subtract 6.' },
        { tex: 'x + 6 - 6 = 14 - 6', text: 'Subtract 6 from BOTH sides. Doing the same thing to each side keeps the scale balanced.' },
        { tex: 'x = 8', text: 'On the left, plus 6 and minus 6 cancel, leaving x alone. On the right, fourteen minus six is eight.' },
        { tex: '8 + 6 = 14', text: 'Check by putting 8 back into the original equation. Eight plus six is fourteen, so the answer is right.' },
      ], answer: 'x = 8' },
    },
    {
      kind: 'example',
      head: 'Full story: 3 packs, 21 cards',
      body: 'Three equal packs hold 21 cards in total. How many cards are in each pack? Name it, translate it, then solve.',
      steps: { steps: [
        { tex: '\\text{let } p = \\text{cards per pack}', text: 'Name the unknown first. The question asks for the cards in one pack, so p stands for that number.' },
        { tex: '3 \\times p = 21', text: 'Translate the story. Three equal packs of p cards each is 3 times p, and the total holds 21 cards.' },
        { tex: '3p = 21', text: 'Write the equation without the times sign. The 3 sits beside the letter, so p is multiplied by 3.' },
        { tex: '\\tfrac{3p}{3} = \\tfrac{21}{3}', text: 'Divide BOTH sides by 3. Division undoes multiplication, and doing it on both sides keeps the equation true.' },
        { tex: 'p = 7', text: 'The threes cancel on the left and twenty-one divided by three is seven. Check: 3 packs of 7 is 21 cards.' },
      ], answer: 'p = 7 \\text{ cards per pack}' },
      art: balance('3p', '21', { title: 'Three packs hold 21 cards', note: 'Divide both sides by 3 → p = 7' }),
    },
    {
      kind: 'example',
      head: 'Another way: ask the question',
      body: 'Solve 3x = 21 in your head by asking a question instead of writing the divide-by-3 step.',
      steps: { steps: [
        { tex: '3x = 21', text: 'Read the equation in words. Three times some number is 21, and the unknown number is x.' },
        { tex: '3 \\times \\text{what} = 21 \\ ?', text: 'Turn it into a question: three times what number gives twenty-one? Think of your multiplication facts for 3.' },
        { tex: '3 \\times 7 = 21', text: 'Seven works, because three sevens are twenty-one. Testing it by multiplying confirms the guess.' },
        { tex: '21 \\div 3 = 7', text: 'This is exactly the same as dividing both sides by 3. Asking the question is a mental shortcut for the undo step.' },
      ], answer: 'x = 7' },
    },
    { kind: 'protip', head: 'Reread with your answer inside', body: 'After solving, read the story again with your number plugged in: "Marcos saves $25 a week for 4 weeks — that\'s $100." If the sentence sounds right, your equation was right. If it sounds silly, recheck your translation.' },
    {
      kind: 'trap',
      head: 'Trap: "less than" in the wrong order',
      body: '"n less than 12" is 12 − n, NOT n − 12. Many students write the numbers in the order they hear them, but "less than" reverses that order. Test it with real numbers: 3 less than 10 is 7.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '3 - 10 = -7', lines: ['Written in the order you hear', 'Not 7'], tone: 'bad' },
          { title: 'Right', tex: '10 - 3 = 7', lines: ['Start with 10', 'Take 3 away'], tone: 'ok' },
        ],
        note: 'Both cards try to write "3 less than 10".',
      },
    },
    { kind: 'trap', head: 'Trap: solving without a "let" statement', body: 'Skipping "let x = …" is how answers get lost. You might solve perfectly and forget whether x was weeks, dollars, or cards. Write what x stands for FIRST, so your final answer means something.' },
    {
      kind: 'challenge',
      head: 'Extra credit: save up',
      body: 'You have $8 and save $5 a week. After how many weeks w do you have $38? Build the equation, then solve.',
      steps: { steps: [
        { tex: '\\text{let } w = \\text{weeks}', text: 'Name the unknown first. The question asks for a number of weeks, so w stands for that.' },
        { tex: '8 + 5w = 38', text: 'Translate the story. You start with 8 dollars and add 5 dollars for each of the w weeks, and the total is 38.' },
        { tex: '8 + 5w - 8 = 38 - 8', text: 'Subtract 8 from BOTH sides to remove the starting amount. This leaves the savings part, 5w, alone on the left.' },
        { tex: '5w = 30', text: 'Simplify both sides. Thirty is the amount that was saved weekly, since 38 minus the 8 you already had is 30.' },
        { tex: '\\tfrac{5w}{5} = \\tfrac{30}{5}', text: 'Divide BOTH sides by 5 to undo the multiplication. Five dollars a week takes some number of weeks to reach 30.' },
        { tex: 'w = 6', text: 'Thirty divided by five is six. Check: 8 + 5 times 6 is 8 + 30, which is 38, so it takes 6 weeks.' },
      ], answer: 'w = 6 \\text{ weeks}' },
    },
    {
      kind: 'summary',
      head: 'Name it, translate it, solve it',
      body: 'Name the unknown with a "let" statement. Turn the words into symbols one phrase at a time, and remember that "less than" flips the order. Solve with opposites, then reread the story to check that your answer fits.',
      art: flow([
          { label: 'let x = the thing you want' },
          { label: 'turn each phrase into symbols' },
          { label: 'solve with opposites' },
          { label: 'reread the story with your answer' },
        ], { title: 'the word-problem routine', caption: 'The "let" line is what stops you solving for the wrong thing.' }),
    },
  ],
  '6.EE-10': [
    {
      kind: 'objective',
      head: 'Tables that tell a story',
      body: 'Today you will use equations to fill in tables and spot the rule hiding in the numbers. Equations make tables, and tables reveal equations. It works in both directions!',
      art: flow([{ label: 'One x in, one y out', color: SKY }, { label: 'Look at the step size', color: AMB }, { label: 'Name the rule', color: EMR }], { title: 'Reading a table for its rule' }),
    },
    {
      kind: 'concept',
      head: 'One x in, one y out',
      body: 'An equation like y = 4x is a machine: put in an x and exactly one y comes out. Put in 1, 2, and 3, and each one makes a row of the table.',
      formula: { tex: 'y = 4x', note: 'Each row of a table is one run of the rule: an input and its output.', parts: [{ sym: 'x', means: 'the input, chosen for that row', tone: 'accent' }, { sym: 'y', means: 'the one output the rule produces', tone: 'ok' }] },
      art: runs([{ inp: '1', rule: '× 4', out: '4' }, { inp: '2', rule: '× 4', out: '8' }, { inp: '3', rule: '× 4', out: '12' }], { title: 'The rule y = 4x', heads: ['x', 'rule', 'y'], alt: 'Three rows. 1 times 4 is 4, 2 times 4 is 8, and 3 times 4 is 12.', caption: 'Each row is one trip through the machine.' }),
      why: 'A rule like y = 4x is a set of fixed instructions, so the same input always gives the same output. Putting in x = 3 can only ever give y = 12. That reliability is why each row of a table is guaranteed to have just one partner.',
    },
    {
      kind: 'concept',
      head: 'The rule shows in the steps',
      body: 'Read down a table and watch how y changes when x grows by 1. In y = 3x, every step adds 3 to y: 3, 6, 9, 12. That steady jump is the multiplier in the rule.',
      formula: { tex: '3 \\xrightarrow{+3} 6 \\xrightarrow{+3} 9 \\xrightarrow{+3} 12', note: 'Even steps in the table mean an even climb on the graph.', parts: [{ sym: '+3', means: 'the jump in y each time x grows by 1', tone: 'accent' }, { sym: 'y = 3x', means: 'the same 3 is the multiplier', tone: 'ok' }] },
      art: plotGrid([{ x: 1, y: 3, label: '(1, 3)' }, { x: 2, y: 6, label: '(2, 6)' }, { x: 3, y: 9, label: '(3, 9)' }, { x: 4, y: 12, label: '(4, 12)' }], { join: true, range: { x: [0, 6], y: [0, 15] }, title: 'Up 3 every time: y = 3x', alt: 'A graph with the points (1, 3), (2, 6), (3, 9) and (4, 12) in a straight line', caption: 'Even steps in the table become an even climb on the graph.' }),
      table: {
        head: ['x', 'y', 'y ÷ x'],
        rows: [['1', '3', '3'], ['2', '6', '3'], ['3', '9', '3'], ['4', '12', '3']],
        mark: 1,
        note: 'The last column is the same every row, so the rule is "times 3".',
      },
      why: 'In y = 3x, going from x to x + 1 means one more copy of 3 is added to the total, so y always jumps by exactly 3. The size of that jump tells you the multiplier. That is why a steady step in the table points straight at the rule.',
    },
    {
      kind: 'concept',
      head: 'Finding the rule from pairs',
      body: 'Given (1, 5), (2, 10), (3, 15), ask: "What do I do to x to get y?" Here each y is 5 times its x, so the rule is y = 5x. Test your guess on EVERY pair before you trust it.',
      formula: { tex: '5 \\div 1 = 5 \\quad 10 \\div 2 = 5 \\quad 15 \\div 3 = 5', note: 'y ÷ x is 5 on every row, so the rule is y = 5x.' },
      art: runs([{ inp: '1', rule: '× 5', out: '5' }, { inp: '2', rule: '× 5', out: '10' }, { inp: '3', rule: '× 5', out: '15' }], { title: 'The same rule fits every row', heads: ['x', 'rule', 'y'], alt: 'Three rows. 1 times 5 is 5, 2 times 5 is 10, and 3 times 5 is 15.' }),
      compare: {
        cols: [
          { title: 'Try × first', tex: 'y \\div x', lines: ['Same every row?', 'Then multiply x by it'], tone: 'accent' },
          { title: 'Then try +', tex: 'y - x', lines: ['Same every row?', 'Then add it to x'], tone: 'ok' },
        ],
        note: 'If neither one is the same on every row, the rule has two steps, like y = 2x + 1.',
      },
      why: 'If y is always the same multiple of x, then y divided by x gives that same number on every row, which is an easy check. If the multiple differs from row to row, something has been added or taken away as well. A guess is only trusted after it passes all the pairs.',
    },
    {
      kind: 'example',
      head: 'Plug in: y = 4x when x = 6',
      body: 'Use the rule y = 4x to find y when x is 6. Feed the input into the machine.',
      steps: { steps: [
        { tex: 'y = 4x,\\ x = 6', text: 'Read the rule and the input. We are given x = 6, and the rule says to multiply the input by 4.' },
        { tex: 'y = 4(6)', text: 'Substitute 6 for x. The 4 sits next to the letter, which means multiply, so the parentheses show 4 times 6.' },
        { tex: '4 \\times 6 = 24', text: 'Do the multiplication. Four groups of six make twenty-four, which is the one output this rule gives for 6.' },
        { tex: '(x, y) = (6, 24)', text: 'Write the matching pair. One input and one output together make one row of the table for this rule.' },
      ], answer: 'y = 24' },
    },
    {
      kind: 'example',
      head: 'Fill a table: y = x + 3',
      body: 'Fill in the table for y = x + 3 using x = 1, 2 and 3. Use the same rule for each row.',
      steps: { steps: [
        { tex: 'y = x + 3', text: 'Read the rule first. It says that to get any output y, you add 3 to the input x, and the same rule is used in every row.' },
        { tex: 'x = 1 \\to y = 1 + 3 = 4', text: 'Substitute the first input, 1, and add 3. One plus three is four, so the first row is (1, 4).' },
        { tex: 'x = 2 \\to y = 2 + 3 = 5', text: 'Substitute the second input, 2, in the same way. Two plus three is five, so the second row is (2, 5).' },
        { tex: 'x = 3 \\to y = 3 + 3 = 6', text: 'Substitute the third input, 3. Three plus three is six, so the third row is (3, 6), and each y is 3 more than its x.' },
      ], answer: 'y = 4, 5, 6' },
    },
    {
      kind: 'example',
      head: 'Find the rule: (1, 3), (2, 6), (3, 9)',
      body: 'Find the rule for the pairs (1, 3), (2, 6) and (3, 9). Test the idea of multiplying first.',
      steps: { steps: [
        { tex: '3 \\div 1 = 3', text: 'Try multiplying first by dividing y by x on the first row. Three divided by one is 3, so our guess is a multiplier of 3.' },
        { tex: '6 \\div 2 = 3', text: 'Check the guess on the second row. Six divided by two is also 3, which supports the idea.' },
        { tex: '9 \\div 3 = 3', text: 'Check it on the third row too. A guess has to work on every pair, and nine divided by three is 3 again.' },
        { tex: 'y = 3x', text: 'Every y is 3 times its x, so the rule is y = 3x. The steady jump of 3 in the table agrees with this.' },
      ], answer: 'y = 3x' },
    },
    {
      kind: 'example',
      head: 'Find the rule: (1, 5), (2, 10), (3, 15)',
      body: 'Find the rule for the pairs (1, 5), (2, 10) and (3, 15). Guess a multiplier, then test it on every pair.',
      steps: { steps: [
        { tex: '5 \\div 1 = 5', text: 'Look at the first pair. Dividing y by x gives 5, so we guess that the rule multiplies x by 5.' },
        { tex: '5 \\times 1 = 5 \\ \\checkmark', text: 'Test the guess on the first pair by multiplying. Five times one is five, which matches y.' },
        { tex: '5 \\times 2 = 10 \\ \\checkmark,\\quad 5 \\times 3 = 15 \\ \\checkmark', text: 'Test the second and third pairs. Both match, and we only trust a guess once it has passed every row.' },
        { tex: 'y = 5x', text: 'The guess works on every pair, so the rule is y = 5x. The table climbs by 5 each row, which fits the multiplier.' },
      ], answer: 'y = 5x' },
    },
    {
      kind: 'example',
      head: 'Two-step rule: y = 2x + 1 at x = 4',
      body: 'Use the rule y = 2x + 1 to find y when x is 4. The rule has two operations, so the order matters.',
      art: plotGrid([{ x: 1, y: 3, label: '(1, 3)' }, { x: 2, y: 5, label: '(2, 5)' }, { x: 3, y: 7, label: '(3, 7)' }, { x: 4, y: 9, label: '(4, 9)', color: ROSE }], { join: true, range: { x: [0, 6], y: [0, 12] }, title: 'y = 2x + 1', alt: 'A graph with the points (1, 3), (2, 5), (3, 7) and (4, 9) in a straight line, with (4, 9) highlighted', caption: 'Find x = 4 along the bottom, then go up to 9.' }),
      steps: {
        steps: [
          { tex: 'y = 2(4) + 1', text: 'Substitute 4 for x. The 2 is beside the letter, so it multiplies x, and the 1 is added separately afterward.' },
          { tex: '2 \\times 4 = 8', text: 'Multiply first, because the order of operations does multiplication before addition. Two times four is eight.' },
          { tex: '8 + 1', text: 'Replace the product with 8, which leaves a single addition. The 1 is added once, at the end.' },
          { tex: '8 + 1 = 9', text: 'Add to finish. The output is 9, which matches the point (4, 9) on the graph.' },
        ],
        answer: 'y = 9',
      },
    },
    {
      kind: 'example',
      head: 'Read a table: what is y when x = 3?',
      body: 'A table shows x = 1, 2, 3 with y = 6, 12, 18. What is y when x is 3, and what is the rule?',
      steps: { steps: [
        { tex: 'x: 1, 2, 3 \\qquad y: 6, 12, 18', text: 'Start by reading the table. Each x belongs to the y in its own row, so we pair them by position.' },
        { tex: 'x = 3 \\to y = 18', text: 'Find 3 in the x column and slide straight across to its row. The y in that same row is 18, so we do not use a neighbor\'s value.' },
        { tex: '6 \\div 1 = 6,\\quad 12 \\div 2 = 6', text: 'Now look for the rule. Dividing y by x gives 6 on the first two rows, so we guess that y is x times 6.' },
        { tex: '18 \\div 3 = 6', text: 'Test the guess on the last row. It gives 6 again, and the rule y = 6x gives 18 for x = 3, matching the table.' },
      ], answer: 'y = 18,\\ \\text{rule } y = 6x' },
    },
    {
      kind: 'example',
      head: 'Another way: read the step size',
      body: 'A table climbs by 3 each step and has y = 3 when x = 1. Find the rule by reading the step size.',
      steps: { steps: [
        { tex: '\\Delta y = 3', text: 'Read the step size first. When x goes up by 1, y goes up by 3 every time, which suggests a multiplier of 3.' },
        { tex: 'x = 1 \\to y = 3 \\times 1 = 3', text: 'Test the multiplier on the starting row. Three times one is three, which matches the table with no adjustment needed.' },
        { tex: '3 \\times 2 = 6,\\quad 3 \\times 3 = 9', text: 'Extend the pattern to the next rows. Each step adds another 3, so the table reads 3, 6, 9.' },
        { tex: 'y = 3x', text: 'The step size gave the multiplier and the first row showed there is nothing extra to add. So the rule is y = 3x.' },
      ], answer: 'y = 3x' },
    },
    { kind: 'protip', head: 'Try "multiply" first, then "add"', body: 'Hunting for a rule? First test whether y is x times some number — check if y ÷ x is the same for every pair. If not, test whether y is x plus some number. Those two checks crack most sixth-grade tables.' },
    {
      kind: 'trap',
      head: 'Trap: reading the wrong row',
      body: 'Each x belongs to the y in its own row. Do not grab a neighbor\'s y or swap the columns. To find y when x is 2, put your finger on 2 and slide straight across to 12.',
      table: { head: ['x', 'y'], rows: [['1', '6'], ['2', '12'], ['3', '18']], mark: 1, note: 'The 2 and the 12 are partners because they share a row.' },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: rule with a shift',
      body: 'A table shows (1, 3), (2, 5), (3, 7). Find the rule, using the step size and then checking for a shift.',
      steps: { steps: [
        { tex: '3 \\to 5 \\to 7', text: 'Read the step size. The y values climb by 2 each row, so the multiplier on x should be 2.' },
        { tex: '2 \\times 1 = 2', text: 'Test multiplying alone on the first row. Two times one is 2, but the table says y = 3, so the guess is one short.' },
        { tex: '3 - 2 = 1', text: 'Find the gap between what the table shows and what multiplying gave. It is 1, so a shift of +1 is needed.' },
        { tex: '2(2) + 1 = 5,\\quad 2(3) + 1 = 7', text: 'Check y = 2x + 1 on the other rows. Both match the table, so the rule works on every pair, not just the first.' },
      ], answer: 'y = 2x + 1' },
    },
    {
      kind: 'summary',
      head: 'Machines, tables, rules',
      body: 'An equation is a machine: plug in each x to fill the table with matching y values. Spot the rule by checking how y changes as x grows by 1, and test your rule on EVERY pair. Read straight across each row — x and y are partners.',
      table: { head: ['x', 'y = 3x', 'y = 3x + 1'], rows: [['1', '3', '4'], ['2', '6', '7'], ['3', '9', '10']], mark: 2, note: 'The jump is the multiplier; the shift is the number added on.' },
      compare: {
        cols: [
          { title: 'Machine', tex: 'x \\to y', lines: ['The picture'], tone: 'accent' },
          { title: 'Table', tex: '\\text{rows}', lines: ['The evidence'], tone: 'ok' },
          { title: 'Rule', tex: 'y = 3x', lines: ['The shortcut'], tone: 'warn' },
        ],
      },
    },
  ],
};
