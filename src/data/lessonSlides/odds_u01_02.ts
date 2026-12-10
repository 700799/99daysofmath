import type { SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, brace, circle, dot, line, rect, text } from '../slideArt';

// Sports Odds slide decks, units 01 and 02: probability from a record, and
// odds against probability. Every figure draws the numbers its slide works.

const R = String.raw;

// ── local figure helpers ───────────────────────────────────────────────────

const ttl = (s: string) => text(W / 2, 24, s, { size: 13, fill: VIO });

/** A row of n filled unit cells, each optionally carrying a letter. */
function cells(x: number, y: number, n: number, u: number, h: number, color: string, label?: string, size = 13): string {
  let b = '';
  for (let i = 0; i < n; i++) {
    b += rect(x + i * u, y, u - 3, h, color, color, 1.5, 4);
    if (label) b += text(x + i * u + (u - 3) / 2, y + h / 2 + size * 0.35, label, { size, fill: '#fff' });
  }
  return b;
}

/** Result tiles from a string of W and L, wrapped into rows. */
function tiles(seq: string, x0: number, y0: number, u: number, perRow: number, h = u - 3): string {
  let b = '';
  [...seq].forEach((c, i) => {
    const x = x0 + (i % perRow) * u;
    const y = y0 + Math.floor(i / perRow) * (h + 5);
    b += cells(x, y, 1, u, h, c === 'W' ? EMR : ROSE, c);
  });
  return b;
}

/** A horizontal bar cut into labelled shares. */
function splitBar(x: number, y: number, w: number, h: number, parts: { frac: number; color: string; label: string }[]): string {
  let b = '';
  let at = x;
  for (const p of parts) {
    const pw = w * p.frac;
    b += rect(at, y, pw - 2, h, p.color, p.color, 1.5, 4);
    b += text(at + (pw - 2) / 2, y + h / 2 + 5, p.label, { size: 13, fill: '#fff' });
    at += pw;
  }
  return b;
}

/** The probability line from 0 to 1 with marked points. */
function pline(o: {
  y?: number;
  marks: { p: number; label: string; color?: string; up?: number }[];
  subs?: boolean;
}): string {
  const y = o.y ?? 130;
  const X = (p: number) => 50 + p * 300;
  let b = line(50, y, 350, y, INK, 2.4);
  const ticks: [number, string, string][] = [[0, '0', 'never'], [0.5, '0.5', 'half the time'], [1, '1', 'always']];
  for (const [p, lab, sub] of ticks) {
    b += line(X(p), y - 7, X(p), y + 7, INK, 2);
    b += text(X(p), y + 26, lab, { size: 13 });
    if (o.subs) b += text(X(p), y + 46, sub, { size: 11, op: 0.75 });
  }
  for (const m of o.marks) {
    const c = m.color ?? AMB;
    const up = m.up ?? 20;
    if (up > 24) b += line(X(m.p), y - up + 6, X(m.p), y - 8, c, 1.5, '3 3');
    b += dot(X(m.p), y, 6.5, c);
    b += text(X(m.p), y - up, m.label, { size: 13, fill: c });
  }
  return b;
}

/** Vertical bars on a 0 to max scale, value on top and name underneath. */
function vbars(
  items: { label: string; v: number; color: string; top: string; sub?: string }[],
  max: number,
  o: { dash?: { v: number; label: string } } = {},
): string {
  const base = 196;
  const hmax = 130;
  const slot = 300 / items.length;
  let b = line(40, base, 360, base, INK, 2);
  items.forEach((it, i) => {
    const xc = 50 + slot * (i + 0.5);
    const bw = Math.min(64, slot * 0.55);
    const h = (it.v / max) * hmax;
    b += rect(xc - bw / 2, base - h, bw, h, it.color, it.color, 1.5, 4);
    b += text(xc, base - h - 8, it.top, { size: 14, fill: it.color });
    b += text(xc, base + 20, it.label, { size: 12 });
    if (it.sub) b += text(xc, base + 40, it.sub, { size: 12, fill: it.color });
  });
  if (o.dash) {
    const y = base - (o.dash.v / max) * hmax;
    b += line(40, y, 352, y, INK, 1.6, '5 5', 0.7);
    b += text(378, y + 4, o.dash.label, { size: 11 });
  }
  return b;
}

/** An outlined box with one or two centred lines of text. */
function box(x: number, y: number, w: number, h: number, color: string, l1: string, l2?: string, size = 14): string {
  let b = rect(x, y, w, h, color, 'none', 2.2, 8);
  if (l2) {
    b += text(x + w / 2, y + h / 2 - 4, l1, { size: 12 });
    b += text(x + w / 2, y + h / 2 + 15, l2, { size, fill: color });
  } else b += text(x + w / 2, y + h / 2 + size * 0.35, l1, { size, fill: color });
  return b;
}

// ── unit 1 figures ─────────────────────────────────────────────────────────

const SEASON = 'WWLWW' + 'LWWLWLW'.repeat(5); // 4 wins after 5 games, 24 after 40

const u1Scoreboard: SlideArt = art(
  'A scoreboard of the Comets last 20 games as tiles: 12 green W tiles and 8 red L tiles. Underneath: 12 out of 20 equals 0.6.',
  ttl('Comets: last 20 games') +
    tiles('WWLWWLWLWW' + 'LWWLWLWWLL', 40, 44, 32, 10) +
    text(130, 148, '12 wins', { size: 15, fill: EMR }) +
    text(270, 148, '8 losses', { size: 15, fill: ROSE }) +
    line(80, 168, 320, 168, INK, 1.4, undefined, 0.4) +
    text(200, 205, '12 out of 20 = 0.6', { size: 18 }),
  'Each tile is one game. The green share of the board is the estimated chance of a win.',
);

const u1ShareBar: SlideArt = art(
  'A bar of 20 cells, one per game: 12 green cells for wins, then 8 red cells for losses. A brace under all 20 cells. Twelve divided by twenty is 0.6.',
  ttl('Successes over all the tries') +
    text(134, 76, '12 wins', { size: 14, fill: EMR }) +
    text(294, 76, '8 losses', { size: 14, fill: ROSE }) +
    cells(40, 88, 12, 16, 40, EMR) +
    cells(232, 88, 8, 16, 40, ROSE) +
    brace(40, 357, 148, '20 games in all') +
    text(200, 215, 'p = 12 ÷ 20 = 0.6', { size: 18, fill: SKY }),
  'The top of the fraction is the green part. The bottom is the whole bar.',
);

const u1ThreeForms: SlideArt = art(
  'Three boxes in a row joined by arrows: the fraction 3/5, the decimal 0.6 and the percent 60%. Below, a number line from 0 to 1 with one point marked for all three.',
  ttl('One chance, three ways to write it') +
    box(30, 62, 90, 54, AMB, '3/5', undefined, 22) +
    box(155, 62, 90, 54, SKY, '0.6', undefined, 22) +
    box(280, 62, 90, 54, EMR, '60%', undefined, 22) +
    arrow(124, 89, 150, 89, INK, 2) +
    arrow(249, 89, 275, 89, INK, 2) +
    text(137, 52, '3 ÷ 5', { size: 11 }) +
    text(262, 52, '× 100', { size: 11 }) +
    text(75, 136, 'fraction', { size: 12 }) +
    text(200, 136, 'decimal', { size: 12 }) +
    text(325, 136, 'percent', { size: 12 }) +
    line(50, 205, 350, 205, INK, 2.4) +
    line(50, 198, 50, 212, INK, 2) +
    line(350, 198, 350, 212, INK, 2) +
    text(50, 232, '0', { size: 13 }) +
    text(350, 232, '1', { size: 13 }) +
    dot(230, 205, 6.5, VIO) +
    text(230, 186, 'the same point', { size: 12, fill: VIO }),
  'All three forms name one point on the line from 0 to 1.',
);

const u1Line: SlideArt = art(
  'A number line from 0 to 1. Zero is labelled never, 0.5 half the time, and 1 always. Three points are marked: a long shot at 0.1, the Comets at 0.6, and a very likely result at 0.9.',
  ttl('Every probability sits on this line') +
    pline({
      subs: true,
      marks: [
        { p: 0.1, label: 'long shot', color: ROSE },
        { p: 0.6, label: 'Comets 0.6', color: EMR },
        { p: 0.9, label: 'very likely', color: SKY },
      ],
    }),
  'Further right means more likely. Nothing sits left of 0 or right of 1.',
);

const u1Complement: SlideArt = art(
  'One bar split into two parts: a green part labelled win 0.6 and a red part labelled lose 0.4. A brace shows the whole bar is 1. One minus 0.6 equals 0.4.',
  ttl('The two chances fill the whole bar') +
    splitBar(50, 78, 300, 50, [
      { frac: 0.6, color: EMR, label: 'win 0.6' },
      { frac: 0.4, color: ROSE, label: 'not win 0.4' },
    ]) +
    brace(50, 348, 146, 'the whole bar = 1') +
    text(200, 215, '1 − 0.6 = 0.4', { size: 18, fill: ROSE }),
  'Take the win part away from the whole and the rest is the opposite result.',
);

const u1Maya: SlideArt = (() => {
  let b = ttl('Maya: 24 free throws');
  for (let i = 0; i < 24; i++) {
    const x = 74 + (i % 8) * 36;
    const y = 62 + Math.floor(i / 8) * 36;
    b += i < 18 ? dot(x, y, 13, EMR) : circle(x, y, 12, ROSE, 'none', 2.4);
  }
  b += text(130, 182, '18 made', { size: 14, fill: EMR });
  b += text(270, 182, '6 missed', { size: 14, fill: ROSE });
  b += text(200, 224, '18 ÷ 24 = 0.75 = 75%', { size: 17 });
  return art(
    'Twenty-four circles in three rows of eight, one per free throw. Eighteen are filled green for makes and six are empty red rings for misses. 18 divided by 24 is 0.75, or 75%.',
    b,
    'Three of every four circles are filled.',
  );
})();

const u1NotWin: SlideArt = art(
  'A number line from 0 to 1 cut at 0.65. The left piece, from 0 to 0.65, is green and labelled win. The right piece, from 0.65 to 1, is red and labelled not win 0.35.',
  ttl('What is left after the wins') +
    line(50, 112, 245, 112, EMR, 8) +
    line(245, 112, 350, 112, ROSE, 8) +
    dot(245, 112, 7, INK) +
    text(50, 90, '0', { size: 13 }) +
    text(245, 90, '0.65', { size: 13 }) +
    text(350, 90, '1', { size: 13 }) +
    brace(50, 241, 138, 'win 0.65', EMR) +
    brace(249, 350, 138, 'not win 0.35', ROSE) +
    text(200, 215, '1 − 0.65 = 0.35', { size: 18, fill: ROSE }),
  'The red piece is the distance from 0.65 up to 1.',
);

const u1Compare: SlideArt = art(
  'Two bars on a percent scale. Maya, 18 of 24, reaches 75%. Leo, 21 of 30, reaches 70%. Maya has the taller bar even though Leo made more shots.',
  ttl('Compare the rate, not the raw makes') +
    vbars(
      [
        { label: 'Maya: 18 of 24', v: 75, color: EMR, top: '75%' },
        { label: 'Leo: 21 of 30', v: 70, color: SKY, top: '70%' },
      ],
      100,
    ),
  'Bar height is makes divided by shots.',
);

const u1Expected: SlideArt = (() => {
  let b = ttl('20 shots at a rate of 0.75');
  for (let i = 0; i < 20; i++) {
    const x = 65 + (i % 10) * 30;
    const y = 70 + Math.floor(i / 10) * 34;
    b += i < 15 ? dot(x, y, 12, SKY) : circle(x, y, 11, INK, 'none', 2, '3 3');
  }
  b += brace(53, 347, 136, '20 shots');
  b += text(200, 196, '0.75 × 20 = 15', { size: 18, fill: SKY });
  b += text(200, 226, 'expected makes', { size: 13 });
  return art(
    'Twenty circles in two rows of ten, one per shot. Fifteen are filled blue for expected makes and five are dashed outlines. 0.75 times 20 is 15.',
    b,
    'Three quarters of the 20 circles are filled.',
  );
})();

const u1NextKick: SlideArt = art(
  'A number line from 0 to 1 with two points: save at 0.4 and goal at 0.6. The two values add to 1.',
  ttl('Ines: 10 saves in 25 kicks') +
    pline({
      y: 140,
      marks: [
        { p: 0.4, label: 'save 0.4', color: SKY, up: 22 },
        { p: 0.6, label: 'goal 0.6', color: AMB, up: 50 },
      ],
    }) +
    text(200, 225, '0.4 + 0.6 = 1', { size: 16 }),
  'The two results sit the same distance from one half, on opposite sides.',
);

const u1Running: SlideArt = (() => {
  const X = (g: number) => 62 + ((g - 1) / 39) * 290;
  const Y = (r: number) => 200 - r * 150;
  let b = ttl('Comets: win rate so far, game by game');
  b += line(62, 50, 62, 200, INK, 1.8) + line(62, 200, 358, 200, INK, 1.8);
  for (const [v, lab] of [[0, '0'], [0.5, '0.5'], [1, '1']] as [number, string][]) {
    b += line(57, Y(v), 62, Y(v), INK, 1.8);
    b += text(50, Y(v) + 4, lab, { size: 11, anchor: 'end' });
  }
  b += line(62, Y(0.6), 358, Y(0.6), AMB, 1.8, '5 5');
  b += text(378, Y(0.6) + 4, '0.6', { size: 12, fill: AMB });
  let wins = 0;
  let px = 0;
  let py = 0;
  [...SEASON].forEach((c, i) => {
    if (c === 'W') wins++;
    const x = X(i + 1);
    const y = Y(wins / (i + 1));
    if (i > 0) b += line(px, py, x, y, SKY, 2.4);
    px = x;
    py = y;
  });
  b += dot(X(5), Y(0.8), 5, ROSE) + dot(X(40), Y(0.6), 5, EMR);
  b += text(X(5) + 12, Y(0.8) - 10, '0.8 after 5', { size: 11, fill: ROSE, anchor: 'start' });
  b += text(62, 220, 'game 1', { size: 11 });
  b += text(352, 220, 'game 40', { size: 11 });
  b += text(125, 246, 'short record: jumpy', { size: 11, fill: ROSE });
  b += text(292, 246, 'long record: steady', { size: 11, fill: EMR });
  return art(
    'A line graph of the Comets running win rate over 40 games. It swings between 1 and 0.67 in the first few games, reads 0.8 after 5 games, then settles close to the dashed line at 0.6.',
    b,
    'Each new game moves the line less than the one before.',
  );
})();

const u1Trap: SlideArt = art(
  'Two rows of cells: 12 green cells for wins and 8 red cells for losses. Below, 12 divided by 8 equals 1.5 is marked as not a probability, and 12 divided by 20 equals 0.6 is the correct one.',
  ttl('Divide by all 20 games') +
    text(78, 76, 'wins', { size: 13, anchor: 'end' }) +
    cells(88, 58, 12, 16, 28, EMR) +
    text(296, 76, '12', { size: 14, fill: EMR }) +
    text(78, 116, 'losses', { size: 13, anchor: 'end' }) +
    cells(88, 98, 8, 16, 28, ROSE) +
    text(232, 116, '8', { size: 14, fill: ROSE }) +
    text(200, 172, '12 ÷ 8 = 1.5 is above 1', { size: 14, fill: ROSE }) +
    line(96, 167, 304, 167, ROSE, 1.6) +
    text(200, 215, '12 ÷ 20 = 0.6', { size: 18, fill: EMR }),
  'The bottom of the fraction counts both rows together.',
);

const u1Challenge: SlideArt = art(
  'A bar of 15 cells for the next 15 games: 9 green cells for expected wins and 6 red cells for expected losses. 0.6 times 15 equals 9.',
  ttl('Falcons: the next 15 games') +
    text(138, 80, '9 wins expected', { size: 13, fill: EMR }) +
    text(288, 80, '6 losses', { size: 13, fill: ROSE }) +
    cells(50, 92, 9, 20, 40, EMR) +
    cells(230, 92, 6, 20, 40, ROSE) +
    brace(50, 347, 152, '15 games') +
    text(200, 218, '0.6 × 15 = 9', { size: 18, fill: EMR }),
  'Six tenths of the bar is green.',
);

const u1Summary: SlideArt = art(
  'A flow chart. A box reading 12 wins in 20 leads to a box reading p = 0.6. That box leads to two more: one minus p equals 0.4 for the opposite result, and p times n for the expected count.',
  box(120, 22, 160, 40, INK, '12 wins in 20') +
    arrow(200, 64, 200, 88, INK, 2) +
    box(140, 92, 120, 42, SKY, 'p = 0.6', undefined, 17) +
    arrow(170, 136, 112, 168, INK, 2) +
    arrow(230, 136, 288, 168, INK, 2) +
    box(22, 172, 160, 44, ROSE, '1 − p = 0.4', undefined, 15) +
    box(218, 172, 160, 44, EMR, 'p × n', undefined, 15) +
    text(102, 240, 'opposite result', { size: 12 }) +
    text(298, 240, 'expected count', { size: 12 }),
  'Record first, probability second, then everything else follows.',
);

// ── unit 2 figures ─────────────────────────────────────────────────────────

const u2Open: SlideArt = art(
  'Four tiles in a row: three green W tiles and one red L tile. Braces mark 3 wins and 1 loss. Below: odds 3 to 1, and probability 3 out of 4.',
  ttl('One team, two ways to state its chance') +
    tiles('WWWL', 100, 44, 50, 4, 44) +
    brace(100, 247, 100, '3 wins', EMR) +
    brace(250, 297, 100, '1 loss', ROSE) +
    text(200, 170, 'odds: 3 to 1', { size: 18, fill: VIO }) +
    text(200, 212, 'probability: 3 out of 4', { size: 18, fill: SKY }),
  'Odds set the green tiles beside the red one. Probability sets them beside all four.',
);

const u2PartWhole: SlideArt = art(
  'Five tiles: three green W and two red L. Small braces under each colour give the parts 3 and 2, for odds of 3 to 2. A long brace under all five gives the whole, for a probability of 3/5.',
  tiles('WWWLL', 75, 14, 50, 5, 38) +
    brace(75, 222, 64, '3', EMR) +
    brace(225, 322, 64, '2', ROSE) +
    text(200, 118, 'odds 3 to 2: part to part', { size: 15, fill: VIO }) +
    brace(75, 322, 150, '5 in all') +
    text(200, 204, 'probability 3/5: part to whole', { size: 15, fill: SKY }),
  'Same five games. Only the thing you compare the wins with changes.',
);

const u2ForAgainst: SlideArt = art(
  'Two rows for the Rockets. Odds for: one green W tile then three red L tiles, read as 1 to 3. Odds against: three red L tiles then one green W tile, read as 3 to 1.',
  ttl('Rockets: same parts, two orders') +
    text(18, 78, 'odds for', { size: 13, anchor: 'start' }) +
    tiles('WLLL', 126, 54, 40, 4, 36) +
    text(340, 79, '1 to 3', { size: 16, fill: EMR }) +
    text(18, 148, 'odds against', { size: 13, anchor: 'start' }) +
    tiles('LLLW', 126, 124, 40, 4, 36) +
    text(340, 149, '3 to 1', { size: 16, fill: ROSE }) +
    text(200, 212, 'against = losses named first', { size: 14 }),
  'The first number names whichever part the odds are about.',
);

const u2ToProb: SlideArt = art(
  'A tape of five cells: three green cells labelled a = 3 and two red cells labelled b = 2. A brace under all five reads a + b = 5. So p = 3/5 = 0.6.',
  ttl('Add the parts to rebuild the whole') +
    text(142, 58, 'a = 3', { size: 14, fill: EMR }) +
    text(282, 58, 'b = 2', { size: 14, fill: ROSE }) +
    cells(60, 68, 3, 56, 44, EMR) +
    cells(228, 68, 2, 56, 44, ROSE) +
    brace(60, 337, 130, 'a + b = 5') +
    text(200, 208, 'p = 3/5 = 0.6', { size: 18, fill: SKY }),
  'Odds of 3 to 2 leave the whole unstated. The brace supplies it.',
);

const u2ToOdds: SlideArt = art(
  'A number line from 0 to 1 cut at 0.75. The green piece is p = 0.75 and the red piece is 1 minus p = 0.25. The green piece is three times as long, so the odds are 3 to 1.',
  ttl('Two pieces of the line make the odds') +
    line(50, 104, 275, 104, EMR, 8) +
    line(275, 104, 350, 104, ROSE, 8) +
    dot(275, 104, 7, INK) +
    text(50, 82, '0', { size: 13 }) +
    text(275, 82, '0.75', { size: 13 }) +
    text(350, 82, '1', { size: 13 }) +
    brace(50, 271, 130, 'p = 0.75', EMR) +
    brace(279, 350, 130, '1 − p = 0.25', ROSE) +
    text(200, 212, '0.75 to 0.25 = 3 to 1', { size: 18, fill: VIO }),
  'Three red pieces would fit along the green piece.',
);

const u2Comets: SlideArt = (() => {
  let b = ttl('Odds of 3 to 2 for the Comets');
  'WWWLL'.split('').forEach((c, i) => {
    const x = 80 + i * 60;
    b += dot(x, 84, 23, c === 'W' ? EMR : ROSE);
    b += text(x, 89, c, { size: 15, fill: '#fff' });
  });
  b += text(200, 150, '3 + 2 = 5 games', { size: 15 });
  b += text(200, 204, 'p = 3/5 = 0.6', { size: 18, fill: EMR });
  return art(
    'Five round counters in a row: three green W counters and two red L counters. 3 plus 2 is 5 games, so the probability of a win is 3/5, or 0.6.',
    b,
    'Three of the five counters are wins.',
  );
})();

const u2Against: SlideArt = art(
  'Four tiles: three red L tiles, then one green W tile. Braces mark 3 losses and 1 win. The win is 1 out of 4, or 0.25.',
  ttl('3 to 1 against the Rockets') +
    tiles('LLLW', 88, 50, 56, 4, 46) +
    brace(88, 253, 112, '3 losses', ROSE) +
    brace(256, 309, 112, '1 win', EMR) +
    text(200, 196, 'win: 1 out of 4 = 0.25', { size: 18, fill: EMR }),
  'Only one tile in four is a win.',
);

const u2Even: SlideArt = art(
  'Two bars of equal height. The Owls have 1 part, 50%. The Bears have 1 part, 50%. A dashed line at one half runs across the tops.',
  ttl('Even odds: 1 to 1') +
    vbars(
      [
        { label: 'Owls win', v: 50, color: SKY, top: '1 part', sub: '50%' },
        { label: 'Bears win', v: 50, color: AMB, top: '1 part', sub: '50%' },
      ],
      100,
    ),
  'Equal parts mean equal bars, each one half of the whole.',
);

const u2Simplify: SlideArt = (() => {
  let b = ttl('12 to 8, bundled in fours');
  b += text(92, 76, 'wins 12', { size: 13, anchor: 'end' });
  b += text(92, 126, 'losses 8', { size: 13, anchor: 'end' });
  for (let g = 0; g < 3; g++) {
    b += cells(104 + g * 82, 58, 4, 18, 28, EMR);
    b += rect(101 + g * 82, 53, 75, 38, INK, 'none', 1.4, 6);
  }
  for (let g = 0; g < 2; g++) {
    b += cells(104 + g * 82, 108, 4, 18, 28, ROSE);
    b += rect(101 + g * 82, 103, 75, 38, INK, 'none', 1.4, 6);
  }
  b += text(200, 178, '3 bundles to 2 bundles', { size: 14 });
  b += text(200, 220, '12 to 8 = 3 to 2', { size: 18, fill: VIO });
  return art(
    'Twelve green cells for wins grouped into three bundles of four, above eight red cells for losses grouped into two bundles of four. Three bundles to two bundles: 12 to 8 equals 3 to 2.',
    b,
    'Dividing both parts by 4 counts bundles in place of games.',
  );
})();

const u2Point8: SlideArt = art(
  'A bar cut into five equal parts. Four parts are green, labelled win 0.8, and one part is red, labelled 0.2. Braces mark 4 parts and 1 part. The odds for are 4 to 1.',
  ttl('0.8 and 0.2 as parts of one bar') +
    splitBar(50, 66, 300, 50, [
      { frac: 0.8, color: EMR, label: 'win 0.8' },
      { frac: 0.2, color: ROSE, label: '0.2' },
    ]) +
    [110, 170, 230].map((x) => line(x, 68, x, 114, '#fff', 2, '4 4')).join('') +
    brace(50, 287, 134, '4 parts', EMR) +
    brace(291, 348, 134, '1 part', ROSE) +
    text(200, 212, 'odds for: 4 to 1', { size: 18, fill: VIO }),
  'Each part is 0.2 wide. Four of them are wins.',
);

const u2TenGames: SlideArt = art(
  'Ten tiles in a row: eight green W tiles and two red L tiles. 8 wins to 2 losses simplifies to 4 to 1.',
  ttl('Ten games at a win chance of 0.8') +
    tiles('WWWWWWWWLL', 40, 60, 32, 10, 34) +
    text(200, 136, '8 wins to 2 losses', { size: 15 }) +
    text(200, 194, '8 to 2 = 4 to 1', { size: 18, fill: VIO }),
  'Counting tiles turns the decimal into whole-number parts.',
);

const u2Favourite: SlideArt = art(
  'Two bars on a percent scale with a dashed line at 50% marked even. The Comets, 5 parts of 8, reach 62.5% and are the favourite. The Falcons, 3 parts of 8, reach 37.5% and are the underdog.',
  ttl('Above one half: favourite') +
    vbars(
      [
        { label: 'Comets: 5 of 8', v: 62.5, color: EMR, top: '62.5%', sub: 'favourite' },
        { label: 'Falcons: 3 of 8', v: 37.5, color: ROSE, top: '37.5%', sub: 'underdog' },
      ],
      100,
      { dash: { v: 50, label: 'even' } },
    ),
  'The dashed line is even odds. One bar is above it and the other is below.',
);

const u2Trap: SlideArt = art(
  'Four tiles: three red L tiles and one green W tile, with a brace under all four reading whole = 3 + 1 = 4. The chance of a win is 1/4. A crossed-out note says 1/3 leaves out the win tile.',
  ttl('Count every tile for the whole') +
    tiles('LLLW', 112, 44, 44, 4, 38) +
    brace(112, 285, 96, 'whole = 3 + 1 = 4') +
    text(200, 160, 'win = 1/4', { size: 18, fill: EMR }) +
    text(200, 210, '1/3 leaves out the win tile', { size: 14, fill: ROSE }) +
    line(88, 205, 312, 205, ROSE, 1.6),
  'The 3 counts only the losses. The whole needs the win as well.',
);

const u2Challenge: SlideArt = art(
  'A tape of ten cells: seven red cells for losses, then three green cells for wins. Wins are 3 of the 10 parts, so p = 0.3, and 0.3 times 40 games is 12 wins.',
  ttl('7 to 3 against the Rockets') +
    text(153, 56, '7 losses', { size: 13, fill: ROSE }) +
    text(303, 56, '3 wins', { size: 13, fill: EMR }) +
    cells(50, 66, 7, 30, 36, ROSE) +
    cells(260, 66, 3, 30, 36, EMR) +
    brace(50, 347, 120, '10 parts in all') +
    text(200, 176, 'win chance: 3/10 = 0.3', { size: 15 }) +
    text(200, 222, '0.3 × 40 = 12 wins', { size: 18, fill: EMR }),
  'Three tenths of the tape is green, so three tenths of the games are wins.',
);

const u2Summary: SlideArt = art(
  'Two boxes, odds a to b on the left and probability p on the right, joined by two arrows. The arrow to the right reads a divided by a plus b. The arrow to the left reads p to 1 minus p. Below: even odds 1 to 1 equals probability 1/2.',
  ttl('Convert both ways') +
    box(20, 80, 130, 64, VIO, 'odds', 'a to b', 16) +
    box(250, 80, 130, 64, SKY, 'probability', 'p', 16) +
    arrow(156, 98, 244, 98, INK, 2) +
    arrow(244, 128, 156, 128, INK, 2) +
    text(200, 84, 'a ÷ (a + b)', { size: 12 }) +
    text(200, 150, 'p to 1 − p', { size: 12 }) +
    text(200, 212, 'even odds 1 to 1 = probability 1/2', { size: 14, fill: AMB }),
  'Add the parts to go right. Split the whole to go left.',
);

// ── the decks ──────────────────────────────────────────────────────────────

export const ODDS_SLIDES_U01_02: SlideBank = {
  // ════════════════ ODDS Unit 1: Probability from a record ════════════════
  'ODDS-1': [
    {
      kind: 'objective',
      head: 'A record is a chance in disguise',
      body: 'The Comets have won 12 of their last 20 games. That record is also a number: the estimated chance that they win. In this unit you turn records into probabilities and use them to say what to expect next.',
      art: u1Scoreboard,
    },
    {
      kind: 'concept',
      head: 'Probability from a record',
      body: 'Count the successes and divide by all the tries. The Comets won 12 of 20 games, so p = 12 ÷ 20 = 0.6. This is an estimate, built from what has happened so far.',
      formula: {
        tex: R`p = \frac{\text{successes}}{\text{total tries}}`,
        note: 'The estimated probability is the share of the tries that were successes.',
        parts: [
          { sym: 'p', means: 'the estimated probability of a success', tone: 'accent' },
          { sym: R`\text{successes}`, means: 'how many times the result happened (wins, makes, saves)', tone: 'ok' },
          { sym: R`\text{total tries}`, means: 'every game or shot in the record, successes and failures together', tone: 'plain' },
        ],
      },
      art: u1ShareBar,
      why: 'A probability says how often something happens in the long run. A record is a sample of that long run, so the share of successes in the record is the natural estimate of the share of successes still to come.',
      alt: {
        title: 'Think of it as a share',
        text: 'Imagine each game as one tile on a board. Twelve of the twenty tiles are green for wins. If you point at a tile without looking, you land on green 12 times in 20. The probability is simply the green share of the board.',
      },
    },
    {
      kind: 'concept',
      head: 'One chance, three forms',
      body: 'A probability can be written as a fraction, a decimal or a percent. The record 12/20 simplifies to 3/5. Then 3 ÷ 5 = 0.6, and 0.6 is 60%.',
      compare: {
        cols: [
          { title: 'Fraction', tex: R`\frac{3}{5}`, lines: ['3 wins in every 5 games'], tone: 'warn' },
          { title: 'Decimal', tex: '0.6', lines: ['Top ÷ bottom'], tone: 'accent' },
          { title: 'Percent', tex: R`60\%`, lines: ['Decimal × 100'], tone: 'ok' },
        ],
        note: 'Three names for the same amount.',
      },
      art: u1ThreeForms,
      why: 'A fraction, a decimal and a percent are three names for the same point on the number line. Dividing the top by the bottom does not change the amount, and percent only means out of one hundred, so 0.6 and 60 out of 100 are equal.',
      alt: {
        title: 'Scale to 100 games',
        text: 'Scale the record up until the total is 100. Twenty games times 5 is 100 games, so 12 wins times 5 is 60 wins. Sixty wins out of 100 is 60 percent straight away, and 60 hundredths is the decimal 0.6.',
      },
    },
    {
      kind: 'concept',
      head: 'Probability lives between 0 and 1',
      body: 'A probability of 0 means the result never happens. A probability of 1 means it always happens. Every probability sits somewhere between, and 0.5 means it happens half the time.',
      art: u1Line,
      why: 'The successes are part of the tries, so the top of the fraction can never be bigger than the bottom and can never be negative. The smallest possible share is none of the tries, which is 0, and the largest is all of them, which is 1.',
      alt: {
        title: 'Use percent benchmarks',
        text: 'Think in percents. Zero percent means never and 100 percent means every time. Fifty percent is a coin flip. A team at 60 percent is a bit better than a coin flip, and a team at 90 percent wins nearly every game.',
      },
    },
    {
      kind: 'concept',
      head: 'The opposite result: 1 − p',
      body: 'A game is either won or not won. So the two chances add to 1. If the chance of a win is 0.6, the chance of not winning is 1 − 0.6 = 0.4. This is called the complement.',
      formula: {
        tex: R`P(\text{not } A) = 1 - p`,
        note: 'The chance that a result does not happen is 1 minus the chance that it does.',
        parts: [
          { sym: 'p', means: 'the probability that result A happens', tone: 'ok' },
          { sym: '1', means: 'the whole: every try, counted once', tone: 'plain' },
          { sym: R`P(\text{not } A)`, means: 'the probability of the opposite result, the complement', tone: 'bad' },
        ],
      },
      art: u1Complement,
      why: 'Every try ends in exactly one of the two results, success or not. Counting the successes and the failures together gives all the tries, so the two shares together make the whole, which is 1.',
      alt: {
        title: 'Count the other results',
        text: 'Go back to the record. Twelve wins in 20 games leaves 8 games that were not wins. Eight divided by 20 is 0.4. That matches 1 minus 0.6, so you can subtract from 1 or count the other results, whichever is quicker.',
      },
    },
    {
      kind: 'example',
      head: 'Maya at the free-throw line',
      body: 'Maya has made 18 of her 24 free throws. Find the probability that she makes a free throw. Give it as a fraction, a decimal and a percent.',
      steps: {
        steps: [
          { tex: R`\frac{18}{24}`, text: 'Write makes over total shots, because probability is successes divided by all the tries.' },
          { tex: R`\frac{18 \div 6}{24 \div 6} = \frac{3}{4}`, text: 'Divide the top and the bottom by 6 so the fraction is in simplest form.' },
          { tex: R`3 \div 4 = 0.75 = 75\%`, text: 'Divide 3 by 4 for the decimal, then multiply by 100 to get the percent.' },
        ],
        answer: R`\frac{3}{4} = 0.75 = 75\%`,
      },
      art: u1Maya,
      alt: {
        title: 'Scale to 100 shots',
        text: 'Twenty-four shots do not scale neatly to 100, so simplify first. Eighteen of 24 is the same as 3 of every 4. Multiply both by 25 to get 75 of every 100. That is 75 percent, or 0.75 as a decimal.',
      },
    },
    {
      kind: 'example',
      head: 'The chance of not winning',
      body: 'The Falcons win a game with probability 0.65. What is the probability that they do not win their next game? The two results together cover every game.',
      steps: {
        steps: [
          { tex: R`P(\text{win}) = 0.65`, text: 'Start from the chance of a win, which the question gives as 0.65.' },
          { tex: R`1 - 0.65`, text: 'Subtract from 1, because a win and a non-win together make up every possible game.' },
          { tex: R`1 - 0.65 = 0.35`, text: 'Carry out the subtraction to get 0.35, which is the same as 35 percent.' },
        ],
        answer: R`0.35`,
      },
      art: u1NotWin,
      alt: {
        title: 'Think in 100 games',
        text: 'Picture 100 games. A probability of 0.65 means about 65 wins. That leaves 100 minus 65, which is 35 games that are not wins. Thirty-five out of 100 is 0.35, the same answer as subtracting from 1.',
      },
    },
    {
      kind: 'example',
      head: 'Who shoots better?',
      body: 'Maya has made 18 of 24 free throws. Leo has made 21 of 30. Leo has more makes, but who has the better rate?',
      table: {
        head: ['Player', 'Made', 'Shots', 'Rate'],
        rows: [
          ['Maya', '18', '24', '75%'],
          ['Leo', '21', '30', '70%'],
        ],
        mark: 0,
        note: 'More makes does not always mean a better rate.',
      },
      steps: {
        steps: [
          { tex: R`\frac{18}{24} = 0.75`, text: 'Divide the makes by the shots for Maya to get her rate as a decimal.' },
          { tex: R`\frac{21}{30} = 0.70`, text: 'Divide the makes by the shots for Leo in exactly the same way.' },
          { tex: R`0.75 > 0.70`, text: 'Compare the two rates, not the raw makes, because the players took different numbers of shots.' },
        ],
        answer: R`\text{Maya: } 75\% > 70\%`,
      },
      art: u1Compare,
      alt: {
        title: 'Count the misses instead',
        text: 'Look at the misses. Maya missed 6 of 24, which is one miss in every 4 shots. Leo missed 9 of 30, which is one miss in about every 3.3 shots. Maya goes longer between misses, so she has the better rate.',
      },
    },
    {
      kind: 'example',
      head: 'Another way: one common denominator',
      body: 'Compare 18 of 24 for Maya with 21 of 30 for Leo, this time without decimals. Rewrite both records as fractions with the same bottom number. Then the bigger top is the better rate.',
      steps: {
        steps: [
          { tex: R`\frac{18}{24} = \frac{3}{4}, \quad \frac{21}{30} = \frac{7}{10}`, text: 'Simplify each fraction first so the numbers are smaller and easier to work with.' },
          { tex: R`\frac{3}{4} = \frac{15}{20}, \quad \frac{7}{10} = \frac{14}{20}`, text: 'Rewrite both over 20, the smallest number that 4 and 10 both divide into.' },
          { tex: R`\frac{15}{20} > \frac{14}{20}`, text: 'With equal bottoms, the fraction with the bigger top is the bigger share.' },
        ],
        answer: R`\frac{3}{4} > \frac{7}{10} \text{, so Maya}`,
      },
      alt: {
        title: 'Give both the same shots',
        text: 'Imagine both players take 120 shots at their own rate. Maya makes 18 of every 24, and 120 is five lots of 24, so she makes 90. Leo makes 21 of every 30, and 120 is four lots of 30, so he makes 84. Ninety beats 84.',
      },
    },
    {
      kind: 'example',
      head: 'How many makes to expect',
      body: 'Maya makes a free throw with probability 0.75. She will take 20 free throws this week. How many should she expect to make?',
      formula: {
        tex: R`E = p \times n`,
        note: 'Expected number of successes = probability of one success × number of tries.',
        parts: [
          { sym: 'E', means: 'the expected number of successes, an average and not a promise', tone: 'accent' },
          { sym: 'p', means: 'the probability of a success on one try', tone: 'ok' },
          { sym: 'n', means: 'the number of tries still to come', tone: 'plain' },
        ],
      },
      steps: {
        steps: [
          { tex: R`p = 0.75, \quad n = 20`, text: 'Pick out the probability of one make and the number of shots she takes.' },
          { tex: R`0.75 \times 20`, text: 'Multiply them, because each shot adds 0.75 of a make on average.' },
          { tex: R`0.75 \times 20 = 15`, text: 'Three quarters of 20 is 15, so about 15 makes is the expected number.' },
        ],
        answer: R`15 \text{ makes}`,
      },
      art: u1Expected,
      alt: {
        title: 'Use groups of four',
        text: 'A rate of 0.75 is 3 makes in every 4 shots. Twenty shots are 5 groups of 4. Each group gives 3 makes on average, and 5 groups of 3 is 15 makes. No decimals are needed this way.',
      },
    },
    {
      kind: 'example',
      head: 'Estimating the next result',
      body: 'A goalkeeper named Ines has faced 25 penalty kicks on target and saved 10. Estimate the chance that she saves the next one. Then estimate the chance that the next one is a goal.',
      steps: {
        steps: [
          { tex: R`\frac{10}{25}`, text: 'Use the record as the estimate: saves divided by all the kicks she faced.' },
          { tex: R`\frac{10}{25} = \frac{2}{5} = 0.4`, text: 'Simplify by dividing by 5, then divide 2 by 5 to get a decimal.' },
          { tex: R`1 - 0.4 = 0.6`, text: 'A kick on target that is not saved is a goal, so take the complement.' },
        ],
        answer: R`\text{save } 0.4, \quad \text{goal } 0.6`,
      },
      art: u1NextKick,
      alt: {
        title: 'Count the goals directly',
        text: 'Ten saves in 25 kicks means 15 kicks went in. Fifteen out of 25 is 3 out of 5, which is 0.6 for a goal. Then the save chance is what is left of the whole, 1 minus 0.6, which is 0.4.',
      },
    },
    {
      kind: 'example',
      head: 'A bigger sample is steadier',
      body: 'After 5 games the Comets had 4 wins, a rate of 0.8. After 40 games they had 24 wins, a rate of 0.6. Which number is the better estimate of their chance to win?',
      steps: {
        steps: [
          { tex: R`\frac{4}{5} = 0.8`, text: 'Work out the early rate from the first 5 games of the season.' },
          { tex: R`\frac{24}{40} = 0.6`, text: 'Work out the rate from all 40 games in exactly the same way.' },
          { tex: R`\frac{1}{5} = 0.2, \quad \frac{1}{40} = 0.025`, text: 'One game is a fifth of the short record but only a fortieth of the long one.' },
          { text: 'The longer record moves less with each new result, so it is the steadier estimate.' },
        ],
        answer: R`0.6 \text{ (from 40 games)}`,
      },
      art: u1Running,
      alt: {
        title: 'Imagine one more loss',
        text: 'Add one loss to each record. Four wins in 6 games is about 0.67, a big drop from 0.8. Twenty-four wins in 41 games is about 0.59, almost no change from 0.6. An estimate that barely moves is one you can trust more.',
      },
    },
    {
      kind: 'protip',
      head: 'Check against a benchmark',
      body: 'Before you trust an answer, compare it with 0, one half and 1. A team that wins more often than it loses must have a probability above 0.5. An answer below 0 or above 1 means there is a slip somewhere.',
      table: {
        head: ['Record', 'Half the tries', 'Probability'],
        rows: [
          ['12 of 20', '10, so above half', '0.6'],
          ['9 of 30', '15, so below half', '0.3'],
          ['25 of 50', '25, so exactly half', '0.5'],
        ],
        note: 'Halve the total first. It tells you which side of 0.5 the answer must be on.',
      },
    },
    {
      kind: 'trap',
      head: 'Wins ÷ losses is not a probability',
      body: 'The Comets have 12 wins and 8 losses. Dividing 12 by 8 gives 1.5, which cannot be a probability. Divide by all 20 games: 12 ÷ 20 = 0.6.',
      compare: {
        cols: [
          { title: 'The slip', tex: R`\frac{12}{8} = 1.5`, lines: ['Wins over losses', 'Greater than 1'], tone: 'bad' },
          { title: 'Correct', tex: R`\frac{12}{20} = 0.6`, lines: ['Wins over all games', 'Between 0 and 1'], tone: 'ok' },
        ],
        note: 'The bottom number is every try: 12 + 8 = 20.',
      },
      art: u1Trap,
    },
    {
      kind: 'challenge',
      head: 'Extra credit: the next 15 games',
      body: 'The Falcons have 27 wins and 18 losses. Estimate the chance that they lose a game, as a percent. Then find how many wins to expect in their next 15 games.',
      steps: {
        steps: [
          { tex: R`27 + 18 = 45`, text: 'Add wins and losses to find the total number of games played so far.' },
          { tex: R`p = \frac{27}{45} = \frac{3}{5} = 0.6`, text: 'Divide wins by all games, simplifying by 9, to estimate the chance of a win.' },
          { tex: R`1 - 0.6 = 0.4 = 40\%`, text: 'Take the complement to get the chance of a loss, then write it as a percent.' },
          { tex: R`0.6 \times 15 = 9`, text: 'Multiply the win probability by 15 games to get the expected number of wins.' },
        ],
        answer: R`\text{loss } 40\%, \quad \text{about 9 wins}`,
      },
      art: u1Challenge,
    },
    {
      kind: 'summary',
      head: 'Probability from a record: the short version',
      body: 'Probability = successes ÷ total tries, a number from 0 to 1. The opposite result has probability 1 − p. Expect p × n successes in n tries, and trust a long record more than a short one.',
      art: u1Summary,
    },
  ],

  // ════════════════ ODDS Unit 2: Odds and probability ════════════════
  'ODDS-2': [
    {
      kind: 'objective',
      head: 'Odds: another way to state a chance',
      body: 'The Comets win 3 games for every 1 they lose. Said as odds, that is 3 to 1. Said as a probability, it is 3 out of 4. In this unit you move between the two.',
      art: u2Open,
    },
    {
      kind: 'concept',
      head: 'Part to part, or part to whole',
      body: 'Probability compares a part with the whole: wins out of all games. Odds compare a part with the other part: wins to losses. A team with 3 wins and 2 losses has probability 3/5 and odds of 3 to 2.',
      compare: {
        cols: [
          { title: 'Probability', tex: R`\frac{3}{5}`, lines: ['wins out of all games', 'part to whole'], tone: 'accent' },
          { title: 'Odds', tex: R`3 \text{ to } 2`, lines: ['wins to losses', 'part to part'], tone: 'warn' },
        ],
        note: 'Both describe the same 3 wins and 2 losses.',
      },
      art: u2PartWhole,
      why: 'Both numbers describe the same five games, split the same way. Probability asks how big the winning part is next to everything, while odds ask how big it is next to the losing part, so they must agree with each other once the whole is known.',
      alt: {
        title: 'A bag of counters',
        text: 'Put 3 green counters and 2 red counters in a bag. The odds of green are 3 to 2, because you compare green with red. The probability of green is 3 out of 5, because you compare green with every counter in the bag.',
      },
    },
    {
      kind: 'concept',
      head: 'Odds for and odds against',
      body: 'Odds for a result put the successes first. Odds against put the failures first. The Rockets win 1 game for every 3 they lose: the odds for are 1 to 3, and the odds against are 3 to 1.',
      art: u2ForAgainst,
      why: 'The two parts stay the same whichever way you read them. Swapping the order only changes which part is named first, in the same way that the ratio of boys to girls and the ratio of girls to boys describe one class.',
      alt: {
        title: 'Listen for the first number',
        text: 'Ask what the first number counts. With odds for, the first number counts the good results. With odds against, it counts the bad ones. So 3 to 1 against means three bad results for each good one, which describes a team that mostly loses.',
      },
    },
    {
      kind: 'concept',
      head: 'From odds to probability',
      body: 'Odds of a to b for a result mean a successes for every b failures. Add the parts to get the whole. Odds of 3 to 2 give p = 3/(3 + 2) = 3/5 = 0.6.',
      formula: {
        tex: R`p = \frac{a}{a + b}`,
        note: 'Odds for of a to b: the success part over both parts together.',
        parts: [
          { sym: 'a', means: 'the first part: the number of successes', tone: 'ok' },
          { sym: 'b', means: 'the second part: the number of failures', tone: 'bad' },
          { sym: 'a + b', means: 'the whole: every try counted once', tone: 'plain' },
        ],
      },
      art: u2ToProb,
      why: 'Probability needs the whole on the bottom, and odds do not state the whole directly. The successes and the failures together are every try, so adding the two parts rebuilds the missing whole.',
      alt: {
        title: 'Lay out the games',
        text: 'Write the results in a row: win, win, win, loss, loss. That is what 3 to 2 looks like. Now count. There are 5 results in the row and 3 are wins, so the probability of a win is 3 out of 5.',
      },
    },
    {
      kind: 'concept',
      head: 'From probability to odds',
      body: 'Odds for a result compare p with 1 − p. If p = 0.75, the other part is 0.25. The odds are 0.75 to 0.25, which simplifies to 3 to 1.',
      formula: {
        tex: R`\text{odds for} = p : (1 - p)`,
        note: 'Set the chance that it happens beside the chance that it does not, then simplify.',
        parts: [
          { sym: 'p', means: 'the probability that the result happens', tone: 'ok' },
          { sym: '1 - p', means: 'the probability of the opposite result', tone: 'bad' },
        ],
      },
      art: u2ToOdds,
      why: 'The probability p is the success part of a whole of size 1, so the failure part must be 1 minus p. Odds only need the two parts side by side, and multiplying both by the same number keeps the comparison unchanged.',
      alt: {
        title: 'Use a hundred games',
        text: 'Turn the probability into 100 imagined games. A probability of 0.75 gives 75 wins and 25 losses. The odds are 75 to 25. Divide both by 25 and you get 3 to 1, with no decimals to handle.',
      },
    },
    {
      kind: 'example',
      head: 'Odds of 3 to 2 for the Comets',
      body: 'The odds for the Comets winning are 3 to 2. What is the probability that they win? Give a fraction and a decimal.',
      steps: {
        steps: [
          { tex: R`3 + 2 = 5`, text: 'Add the two parts of the odds to find the whole number of games.' },
          { tex: R`\frac{3}{5}`, text: 'Put the winning part over the whole, because probability is part out of whole.' },
          { tex: R`3 \div 5 = 0.6`, text: 'Divide the top by the bottom to write the same probability as a decimal.' },
        ],
        answer: R`\frac{3}{5} = 0.6`,
      },
      art: u2Comets,
      alt: {
        title: 'Scale to ten games',
        text: 'Double both parts of the odds. Three to 2 becomes 6 wins to 4 losses, which is 10 games. Six wins in 10 games is 0.6 at a glance. Scaling the odds to a round total often makes the decimal easy.',
      },
    },
    {
      kind: 'example',
      head: '3 to 1 against',
      body: 'The odds are 3 to 1 against the Rockets. That means 3 losses for each win. What is the probability that the Rockets win?',
      formula: {
        tex: R`p = \frac{b}{a + b}`,
        note: 'Odds against of a to b: the success part is now the second number.',
        parts: [
          { sym: 'a', means: 'the first part: failures, because the odds are against', tone: 'bad' },
          { sym: 'b', means: 'the second part: the number of successes', tone: 'ok' },
          { sym: 'a + b', means: 'the whole: every try counted once', tone: 'plain' },
        ],
      },
      steps: {
        steps: [
          { tex: R`3 \text{ losses} : 1 \text{ win}`, text: 'Read against odds with the losses first, so the 3 counts losses and the 1 counts wins.' },
          { tex: R`3 + 1 = 4`, text: 'Add the parts to get the whole, which is 4 games in all.' },
          { tex: R`\frac{1}{4} = 0.25`, text: 'Put the single win over the 4 games and write it as a decimal too.' },
        ],
        answer: R`\frac{1}{4} = 0.25`,
      },
      art: u2Against,
      alt: {
        title: 'Find the loss chance first',
        text: 'Work out the chance of a loss first. Three losses in 4 games is 0.75. A game is either a win or a loss here, so the chance of a win is 1 minus 0.75, which is 0.25.',
      },
    },
    {
      kind: 'example',
      head: 'Even odds',
      body: 'A match between the Owls and the Bears must have a winner, and it is at even odds: 1 to 1. What is the probability that the Owls win, as a percent?',
      steps: {
        steps: [
          { tex: R`1 + 1 = 2`, text: 'Add the two parts of the odds to get a whole of 2.' },
          { tex: R`\frac{1}{2}`, text: 'Put the one part that belongs to the Owls over the whole of two parts.' },
          { tex: R`\frac{1}{2} = 0.5 = 50\%`, text: 'Change the fraction to a decimal and then write it as a percent.' },
        ],
        answer: R`50\%`,
      },
      art: u2Even,
      alt: {
        title: 'Share the whole equally',
        text: 'Even means neither side has a bigger part. The two chances are equal and must add to 1, so each is one half. One half is 50 percent. This is the same chance as a fair coin landing heads.',
      },
    },
    {
      kind: 'example',
      head: 'Simplifying odds',
      body: 'The Comets have 12 wins and 8 losses. Write the odds for a win in simplest form. Odds simplify exactly like ratios.',
      steps: {
        steps: [
          { tex: R`12 \text{ to } 8`, text: 'Write the odds for a win as wins to losses, straight from the record.' },
          { tex: R`12 = 4 \times 3, \quad 8 = 4 \times 2`, text: 'Find the largest number that divides both parts, which here is 4.' },
          { tex: R`\frac{12}{4} \text{ to } \frac{8}{4} = 3 \text{ to } 2`, text: 'Divide both parts by 4 so the comparison stays the same with smaller numbers.' },
        ],
        answer: R`3 \text{ to } 2`,
      },
      art: u2Simplify,
      alt: {
        title: 'Halve it twice',
        text: 'If you do not spot the 4, halve both parts. Twelve to 8 becomes 6 to 4. Halve again to get 3 to 2. Three and 2 share no factor bigger than 1, so the odds are now in simplest form.',
      },
    },
    {
      kind: 'example',
      head: 'A probability of 0.8 as odds',
      body: 'The Falcons have a 0.8 probability of winning. Write the odds for a Falcons win in simplest form. Start by finding the other part.',
      steps: {
        steps: [
          { tex: R`1 - 0.8 = 0.2`, text: 'Subtract from 1 to find the losing part, since the two parts make the whole.' },
          { tex: R`0.8 \text{ to } 0.2`, text: 'Set the winning part beside the losing part to form odds for a win.' },
          { tex: R`8 \text{ to } 2 = 4 \text{ to } 1`, text: 'Multiply both parts by 10 to clear the decimals, then divide both by 2.' },
        ],
        answer: R`4 \text{ to } 1`,
      },
      art: u2Point8,
      alt: {
        title: 'Write it as a fraction',
        text: 'Write 0.8 as the fraction 4 over 5. The top says 4 wins and the bottom says 5 games. Five games minus 4 wins leaves 1 loss. Wins to losses is 4 to 1, so the odds for a win are 4 to 1.',
      },
    },
    {
      kind: 'example',
      head: 'Another way: picture ten games',
      body: 'Take the Falcons and their win probability of 0.8 again. Imagine 10 games played at that rate. Count the wins and the losses, then compare them.',
      steps: {
        steps: [
          { tex: R`0.8 \times 10 = 8`, text: 'Multiply the probability by 10 games to get the expected number of wins.' },
          { tex: R`10 - 8 = 2`, text: 'Subtract the wins from the 10 games to get the number of losses.' },
          { tex: R`8 \text{ to } 2 = 4 \text{ to } 1`, text: 'Compare wins with losses and divide both parts by 2 to simplify.' },
        ],
        answer: R`4 \text{ to } 1`,
      },
      art: u2TenGames,
      alt: {
        title: 'Use five games',
        text: 'Ten is not the only handy total. With 5 games, a probability of 0.8 gives 4 wins and 1 loss. That is 4 to 1 with nothing to simplify. Pick any total that turns the probability into whole numbers.',
      },
    },
    {
      kind: 'example',
      head: 'Favourite and underdog',
      body: 'The Comets play the Falcons, and one of them must win. The odds for the Comets are 5 to 3. Find the probability for each team and name the favourite.',
      steps: {
        steps: [
          { tex: R`5 + 3 = 8`, text: 'Add the two parts of the odds to get the whole of 8.' },
          { tex: R`\frac{5}{8} = 0.625`, text: 'The Comets hold 5 of the 8 parts, so divide 5 by 8.' },
          { tex: R`\frac{3}{8} = 0.375`, text: 'The Falcons hold the other 3 parts, which is also 1 minus 0.625.' },
          { tex: R`0.625 > 0.5`, text: 'The Comets are above one half, so they are the favourite and the Falcons are the underdog.' },
        ],
        answer: R`\text{Comets } 0.625 \text{ (favourite)}, \quad \text{Falcons } 0.375`,
      },
      art: u2Favourite,
      alt: {
        title: 'Compare the parts only',
        text: 'You can name the favourite without any division. In odds of 5 to 3 the Comets have 5 parts and the Falcons have 3. The side with more parts wins more often, so the Comets are the favourite. Division is only needed for the exact probabilities.',
      },
    },
    {
      kind: 'protip',
      head: 'Keep a small table in your head',
      body: 'A few odds come up again and again. Learn their probabilities and you can check other answers against them. Notice that bigger odds for a result mean a probability closer to 1.',
      table: {
        head: ['Odds for', 'Whole', 'Probability'],
        rows: [
          ['1 to 3', '4', '0.25'],
          ['1 to 1', '2', '0.5'],
          ['2 to 1', '3', 'about 0.67'],
          ['3 to 1', '4', '0.75'],
          ['4 to 1', '5', '0.8'],
        ],
        mark: 1,
        note: 'Even odds sit in the middle. Rows below it are favourites, the row above it is an underdog.',
      },
    },
    {
      kind: 'trap',
      head: '3 to 1 is not one third',
      body: 'Odds of 3 to 1 against do not mean a probability of 1/3. The 3 and the 1 are two separate parts. Add them first: the whole is 4, so the chance of a win is 1/4.',
      compare: {
        cols: [
          { title: 'The slip', tex: R`\frac{1}{3}`, lines: ['Uses 3 as the whole', 'Leaves out the win'], tone: 'bad' },
          { title: 'Correct', tex: R`\frac{1}{3 + 1} = \frac{1}{4}`, lines: ['Whole = both parts', '3 losses + 1 win'], tone: 'ok' },
        ],
        note: 'In odds, neither number is the whole.',
      },
      art: u2Trap,
    },
    {
      kind: 'challenge',
      head: 'Extra credit: a 40-game season',
      body: 'The odds against the Rockets winning a game are 7 to 3. They will play 40 games. How many wins should they expect?',
      steps: {
        steps: [
          { tex: R`7 \text{ losses} : 3 \text{ wins}`, text: 'Against odds name the losses first, so 7 counts losses and 3 counts wins.' },
          { tex: R`\frac{3}{7 + 3} = \frac{3}{10} = 0.3`, text: 'Put the wins over the whole of 10 parts to get the probability of a win.' },
          { tex: R`0.3 \times 40 = 12`, text: 'Multiply the probability by the 40 games to find the expected number of wins.' },
        ],
        answer: R`12 \text{ wins}`,
      },
      art: u2Challenge,
    },
    {
      kind: 'summary',
      head: 'Odds and probability: the short version',
      body: 'Odds compare part to part. Probability compares part to whole. Odds of a to b for a result give p = a/(a + b), and a probability p gives odds of p to 1 − p. Even odds are 1 to 1, and the favourite is the side above one half.',
      art: u2Summary,
    },
  ],
};
