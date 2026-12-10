import type { LessonSlide, SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, art, axes, bars, brace, dot, draws, fades, flow, fractionBar, line, pie, rect, tape, text } from '../slideArt';

// Sports Odds slide decks, units 03 and 04: the three odds formats, and the
// margin that makes a market's implied probabilities add to more than 100%.
// Every listing here is invented. Stakes are counted in points, never money.

const R = String.raw;
const title = (s: string) => text(W / 2, 26, s, { size: 13, fill: VIO });

/** A scoreboard: one framed row per team, one column per way of writing it. */
function board(o: { title: string; head: string[]; rows: { cells: string[]; color: string }[]; alt: string; caption?: string }): SlideArt {
  const m = o.head.length - 1;
  const cx = (k: number) => 130 + (246 / m) * (k + 0.5);
  let b = title(o.title);
  o.head.slice(1).forEach((h, k) => { b += text(cx(k), 58, h, { size: 11, op: 0.7 }); });
  o.rows.forEach((r, i) => {
    const y = 70 + i * 48;
    b += fades(rect(24, y, 352, 38, r.color, `${r.color}22`, 2.4, 8), 0.15 * i);
    b += text(40, y + 25, r.cells[0], { size: 14, fill: r.color, anchor: 'start' });
    r.cells.slice(1).forEach((c, k) => { b += text(cx(k), y + 25, c, { size: 14 }); });
  });
  return art(o.alt, b, o.caption);
}

/** Horizontal bars cut into labelled pieces: stake and profit, or the shares of a market. */
function stack(o: {
  title: string;
  rows: { label?: string; segs: { v: number; label: string; color: string }[]; brace?: string }[];
  max: number;
  mark?: { at: number; label: string };
  alt: string;
  caption?: string;
}): SlideArt {
  const x0 = 40, wTot = 320;
  const X = (v: number) => x0 + (v / o.max) * wTot;
  let b = title(o.title);
  o.rows.forEach((r, i) => {
    const y = o.rows.length === 1 ? 96 : 64 + i * 96;
    if (r.label) b += text(x0, y - 10, r.label, { size: 12, anchor: 'start' });
    let acc = 0;
    r.segs.forEach((s, k) => {
      b += fades(rect(X(acc), y, X(acc + s.v) - X(acc), 40, s.color, `${s.color}33`, 2.2, 4), 0.15 * k);
      if (s.label) b += text((X(acc) + X(acc + s.v)) / 2, y + 25, s.label, { size: 12, fill: s.color });
      acc += s.v;
    });
    if (r.brace) b += brace(x0, X(acc), y + 52, r.brace, INK, 12);
  });
  if (o.mark) {
    b += line(X(o.mark.at), 44, X(o.mark.at), 232, ROSE, 2, '5 4');
    b += text(X(o.mark.at), 250, o.mark.label, { size: 12, fill: ROSE });
  }
  return art(o.alt, b, o.caption);
}

/** The probability line from 0% to 100%, with listings pinned where they belong. */
function probLine(o: { title: string; marks: { at: number; label: string; color: string; level?: number }[]; alt: string; caption?: string }): SlideArt {
  const y = 170, x0 = 40, x1 = 360;
  const X = (v: number) => x0 + v * (x1 - x0);
  let b = title(o.title);
  b += line(x0, y, x1, y, INK, 2.4);
  for (const v of [0, 0.25, 0.5, 0.75, 1]) {
    b += line(X(v), y - 6, X(v), y + 6, INK, 1.6, undefined, 0.6);
    b += text(X(v), y + 24, `${v * 100}%`, { size: 11, op: 0.7 });
  }
  b += text(x0, y + 48, 'never', { size: 11, op: 0.6, anchor: 'start' });
  b += text(x1, y + 48, 'certain', { size: 11, op: 0.6, anchor: 'end' });
  o.marks.forEach((m, i) => {
    const top = y - 26 - (m.level ?? 0) * 30;
    b += line(X(m.at), y, X(m.at), top + 6, m.color, 1.8, '3 3');
    b += fades(dot(X(m.at), y, 6, m.color), 0.2 * i);
    b += text(X(m.at), top, m.label, { size: 12, fill: m.color });
  });
  return art(o.alt, b, o.caption);
}

/** Upright bars with the value written on top of each one. */
function vbars(o: {
  title: string;
  items: { label: string; sub?: string; v: number; top: string; color: string }[];
  max: number;
  mark?: { at: number; label: string };
  alt: string;
  caption?: string;
}): SlideArt {
  const base = 196, topY = 62;
  const slot = 320 / o.items.length;
  const bw = Math.min(46, slot - 16);
  const Y = (v: number) => base - ((base - topY) * v) / o.max;
  let b = title(o.title);
  b += line(36, base, 364, base, INK, 1.8, undefined, 0.6);
  o.items.forEach((it, i) => {
    const cx = 40 + slot * (i + 0.5);
    b += fades(rect(cx - bw / 2, Y(it.v), bw, base - Y(it.v), it.color, `${it.color}44`, 2.2, 3), 0.12 * i);
    b += text(cx, Y(it.v) - 8, it.top, { size: 12, fill: it.color });
    b += text(cx, base + 18, it.label, { size: 11 });
    if (it.sub) b += text(cx, base + 34, it.sub, { size: 11, op: 0.7 });
  });
  if (o.mark) {
    b += line(36, Y(o.mark.at), 364, Y(o.mark.at), ROSE, 1.8, '5 4');
    b += text(398, Y(o.mark.at) + 4, o.mark.label, { size: 10, fill: ROSE, anchor: 'end' });
  }
  return art(o.alt, b, o.caption);
}

// ── Unit 3 figures ─────────────────────────────────────────────────────────

const threeFormatsFig = board({
  title: 'Comets v Falcons: one game, three boards',
  head: ['', 'Decimal', 'Fraction', 'Moneyline'],
  rows: [
    { cells: ['Comets', '1.50', '1/2', '−200'], color: SKY },
    { cells: ['Falcons', '2.60', '8/5', '+160'], color: AMB },
  ],
  alt: 'A scoreboard listing the Comets at 1.50, 1/2 and minus 200, and the Falcons at 2.60, 8/5 and plus 160',
  caption: 'Read across a row: the three numbers are the same odds written three ways.',
});

const decimalReturnFig = stack({
  title: 'Decimal odds 2.50, 1-point stake',
  rows: [{ segs: [{ v: 1, label: 'stake 1', color: SKY }, { v: 1.5, label: 'profit 1.50', color: EMR }], brace: 'return 2.50 points' }],
  max: 2.5,
  alt: 'A bar 2.5 units long cut into a stake of 1 point and a profit of 1.5 points, with a brace labelled return 2.50 points',
  caption: 'The decimal number is the whole bar: the stake and the profit together.',
});

const fractionTapeFig = tape(
  [{ label: 'profit 5', boxes: 5, color: EMR }, { label: 'stake 2', boxes: 2, color: SKY }],
  { title: 'Fractional odds 5/2', total: '7 boxes in all: 2 of 7 are stake', alt: 'A tape diagram with five profit boxes above two stake boxes for fractional odds of 5/2', caption: 'Implied probability = stake boxes ÷ all boxes = 2 ÷ 7.' },
);

const moneylineFig = stack({
  title: 'Minus line and plus line',
  rows: [
    { label: '−150: stake 150 to win 100', segs: [{ v: 150, label: 'stake 150', color: SKY }, { v: 100, label: 'profit 100', color: EMR }] },
    { label: '+200: stake 100 to win 200', segs: [{ v: 100, label: 'stake 100', color: SKY }, { v: 200, label: 'profit 200', color: EMR }] },
  ],
  max: 300,
  alt: 'Two bars. The first, for minus 150, is a stake of 150 and a profit of 100. The second, for plus 200, is a stake of 100 and a profit of 200',
  caption: 'One number is always 100. The sign tells you whether 100 is the profit or the stake.',
});

const favouriteFig = probLine({
  title: 'Implied probability of each team',
  marks: [
    { at: 0.385, label: 'Falcons 2.60: 38.5%', color: AMB, level: 1 },
    { at: 0.667, label: 'Comets 1.50: 66.7%', color: SKY },
  ],
  alt: 'A probability line from 0 to 100 percent with the Falcons at 38.5 percent and the Comets at 66.7 percent',
  caption: 'The favourite sits further right. The two add to more than 100%, which unit 4 explains.',
});

const decimalLineFig = probLine({
  title: 'Bigger decimal odds, smaller chance',
  marks: [
    { at: 0.2, label: '5.00', color: AMB },
    { at: 0.4, label: '2.50 gives 40%', color: ROSE, level: 1 },
    { at: 0.8, label: '1.25', color: SKY },
  ],
  alt: 'A probability line with decimal odds 5.00 at 20 percent, 2.50 at 40 percent and 1.25 at 80 percent',
  caption: '1 ÷ 5.00 = 20%, 1 ÷ 2.50 = 40%, 1 ÷ 1.25 = 80%.',
});

const threeToOneFig = tape(
  [{ label: 'profit 3', boxes: 3, color: EMR }, { label: 'stake 1', boxes: 1, color: SKY }],
  { title: 'Fractional odds 3/1', total: '4 boxes: 1 of 4 is stake', alt: 'A tape diagram with three profit boxes above one stake box for fractional odds of 3/1', caption: 'One box in four is stake, so the implied probability is 25%.' },
);

const minus150Fig = stack({
  title: 'Moneyline −150',
  rows: [{ segs: [{ v: 150, label: 'stake 150', color: SKY }, { v: 100, label: 'profit 100', color: EMR }], brace: 'return 250: the stake is 150 of it' }],
  max: 250,
  alt: 'A bar of length 250 cut into a stake of 150 and a profit of 100',
  caption: '150 ÷ 250 = 0.60. The stake fills 60% of the bar.',
});

const plus200Fig = fractionBar(3, 1, {
  title: 'Moneyline +200: return 300 in three 100s',
  label: 'stake 100 of 300',
  alt: 'A bar cut into three equal parts with one part shaded, showing a stake of 100 out of a return of 300',
  caption: 'One part in three is stake, so the implied probability is about 33.3%.',
});

const convertFlowFig = flow(
  [{ label: 'fraction 5/2' }, { label: 'decimal 3.50' }, { label: 'line +250' }],
  { horizontal: true, title: 'One listing, three formats', alt: 'A flow from the fraction 5/2 to the decimal 3.50 to the moneyline plus 250', caption: 'Add 1 to reach the decimal. Multiply the fraction by 100 to reach the plus line.' },
);

const viaDecimalFlowFig = flow(
  [{ label: 'line −150', color: VIO }, { label: 'decimal 5/3', color: SKY }, { label: 'flip: 3/5', color: AMB }, { label: '60%', color: EMR }],
  { horizontal: true, title: 'Through decimal odds', alt: 'A flow from the moneyline minus 150 to the decimal odds five thirds, flipped to three fifths, which is 60 percent', caption: 'Any format can be sent to decimal first, then flipped.' },
);

const stakeFourFig = stack({
  title: '4 points staked at decimal odds 2.75',
  rows: [{ segs: [{ v: 4, label: 'stake 4', color: SKY }, { v: 7, label: 'profit 7', color: EMR }], brace: 'return 4 × 2.75 = 11 points' }],
  max: 11,
  alt: 'A bar of length 11 cut into a stake of 4 points and a profit of 7 points',
  caption: 'Return is the whole bar. Profit is the bar with the stake taken off.',
});

const threeBoardsFig = vbars({
  title: 'Three listings as implied probabilities',
  items: [
    { label: 'Comets', sub: '1.80', v: 55.6, top: '55.6%', color: SKY },
    { label: 'Falcons', sub: '5/4', v: 44.4, top: '44.4%', color: AMB },
    { label: 'Rockets', sub: '−130', v: 56.5, top: '56.5%', color: EMR },
  ],
  max: 70,
  alt: 'Three bars: the Comets at 55.6 percent, the Falcons at 44.4 percent and the Rockets at 56.5 percent',
  caption: 'Once every listing is a percent, the tallest bar is the strongest favourite.',
});

const ODDS_3: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'One game, three ways to write the odds',
    body: 'The Comets play the Falcons. One board lists the Comets at 1.50, another at 1/2, a third at −200. All three say the same thing. In this unit you will read each format, turn it into an implied probability, and work out the return and the profit of a stake counted in points.',
    art: threeFormatsFig,
  },
  {
    kind: 'concept',
    head: 'Decimal odds: the total returned per point',
    body: 'Decimal odds give the total returned for each point staked, with the stake included. At 2.50, a winning 1-point stake returns 2.50 points: the 1 point back plus 1.50 profit. The implied probability is 1 divided by the decimal odds, so 2.50 implies 1 ÷ 2.50 = 0.40, or 40%.',
    why: 'Suppose the listing were exactly fair, so staking 1 point again and again breaks even. With probability p you get d points back, so on average you get p × d back. Breaking even means p × d equals the 1 point staked, which forces p = 1 ÷ d.',
    formula: {
      tex: R`p = \frac{1}{d}`,
      note: 'Implied probability is one divided by the decimal odds.',
      parts: [
        { sym: 'd', means: 'the decimal odds: points returned per point staked', tone: 'accent' },
        { sym: 'p', means: 'the implied probability, a number from 0 to 1', tone: 'ok' },
      ],
    },
    art: decimalReturnFig,
    alt: { title: 'Think in 100 games', text: 'Imagine staking 1 point on each of 100 games at decimal odds 2.50. You stake 100 points in total. Each win returns 2.50 points, so you need 40 wins to get exactly 100 points back. Breaking even takes 40 wins out of 100, which is the implied probability of 40 percent.' },
  },
  {
    kind: 'concept',
    head: 'Fractional odds: profit over stake',
    body: 'Fractional odds a/b give the profit a on a stake of b. At 5/2, a winning 2-point stake makes 5 points of profit and returns 7 points in total. The implied probability is the stake over the total return: b ÷ (a + b) = 2 ÷ 7, about 28.6%.',
    why: 'Fair odds balance the two sides of the exchange. You gain a with probability p and lose b with probability 1 − p. Setting p × a equal to (1 − p) × b and solving gives p = b ÷ (a + b), which is the stake part of the whole return.',
    formula: {
      tex: R`p = \frac{b}{a + b}`,
      note: 'Stake part over the whole return.',
      parts: [
        { sym: 'a', means: 'the profit, the top number of the fraction', tone: 'ok' },
        { sym: 'b', means: 'the stake, the bottom number of the fraction', tone: 'accent' },
        { sym: 'a + b', means: 'the total return when the stake wins', tone: 'warn' },
      ],
    },
    art: fractionTapeFig,
    alt: { title: 'Count the boxes', text: 'Picture 5/2 as seven equal boxes in a row: five profit boxes and two stake boxes. The whole row is the return. The implied probability is the share of the row taken by the stake boxes, 2 out of 7. Odds of 1/1 give two boxes, one of each kind, so the share is one half.' },
  },
  {
    kind: 'concept',
    head: 'Moneyline odds: built around 100',
    body: 'A minus line −n means stake n to win 100. At −150 you stake 150 to make 100 profit. A plus line +n means stake 100 to win n. At +200 you stake 100 to make 200 profit. Either way, implied probability = stake ÷ (stake + profit).',
    why: 'Both lines are the fractional idea with one number fixed at 100. A minus line fixes the profit at 100 and tells you the stake. A plus line fixes the stake at 100 and tells you the profit. In both, the probability is the stake as a share of the total return.',
    formula: {
      tex: R`p_{-n} = \frac{n}{n + 100} \qquad p_{+n} = \frac{100}{n + 100}`,
      note: 'Minus line on the left, plus line on the right.',
      parts: [
        { sym: 'n', means: 'the number after the sign, such as 150 or 200', tone: 'accent' },
        { sym: 'p_{-n}', means: 'implied probability of a minus line: the stake is n', tone: 'ok' },
        { sym: 'p_{+n}', means: 'implied probability of a plus line: the stake is 100', tone: 'warn' },
      ],
    },
    art: moneylineFig,
    alt: { title: 'Turn it into a fraction', text: 'Rewrite the moneyline as fractional odds, profit over stake. The line minus 150 is 100/150, which simplifies to 2/3. The line plus 200 is 200/100, which is 2/1. Then use the fraction rule: stake divided by stake plus profit. That gives 3 out of 5 for the first and 1 out of 3 for the second.' },
  },
  {
    kind: 'concept',
    head: 'Which team is the favourite?',
    body: 'The favourite is the team with the highest implied probability. In decimal odds it has the smallest number. In fractional odds it has the smallest fraction. On a moneyline it has the minus sign. The Comets at 1.50 imply 66.7%, and the Falcons at 2.60 imply 38.5%, so the Comets are the favourite.',
    why: 'Odds are a price for a result. A likely result pays little because it happens often, and an unlikely result has to pay more to balance how rarely it happens. So a small payout and a high implied probability always go together, whichever format the board uses.',
    table: {
      head: ['Format', 'Favourite looks like', 'Comets', 'Falcons'],
      rows: [
        ['Decimal', 'smaller number', '1.50', '2.60'],
        ['Fractional', 'smaller fraction', '1/2', '8/5'],
        ['Moneyline', 'minus sign', '−200', '+160'],
      ],
      note: 'All three rows agree: the Comets are the favourite.',
    },
    art: favouriteFig,
    alt: { title: 'Compare the profit on 1 point', text: 'Ask what a 1-point stake would earn on each team. On the Comets at 1.50 it earns half a point. On the Falcons at 2.60 it earns 1.6 points. The team that earns less for the same stake is the one the listing expects to win more often, so the Comets are the favourite.' },
  },
  {
    kind: 'example',
    head: 'Example 1: decimal odds to a percent',
    body: 'The Rockets are listed at decimal odds 2.50 to win. What probability does that listing imply? Divide 1 by the decimal odds, then write the result as a percent.',
    steps: {
      steps: [
        { tex: R`p = \frac{1}{2.50}`, text: 'The implied probability is 1 divided by the decimal odds, because a fair listing returns the stake on average.' },
        { tex: R`\frac{1}{2.50} = \frac{2}{5} = 0.40`, text: 'Multiply top and bottom by 2 so the division is 2 ÷ 5, which is 0.40.' },
        { tex: R`0.40 = 40\%`, text: 'Multiply by 100 to change the decimal into a percent, which is easier to compare between teams.' },
      ],
      answer: R`40\%`,
    },
    art: decimalLineFig,
    alt: { title: 'Flip the fraction', text: 'Write 2.50 as the fraction five halves. Dividing 1 by five halves means flipping it, which gives two fifths. Two fifths is 4 tenths, or 40 hundredths, so the implied probability is 40 percent. Flipping a fraction avoids long division with decimals.' },
  },
  {
    kind: 'example',
    head: 'Example 2: fractional odds to a percent',
    body: 'The Owls are listed at fractional odds 3/1. That means 3 points of profit for each 1 point staked. What is the implied probability that the Owls win?',
    steps: {
      steps: [
        { tex: R`a = 3,\quad b = 1`, text: 'Read the fraction: the top number is the profit and the bottom number is the stake.' },
        { tex: R`a + b = 3 + 1 = 4`, text: 'Add them to get the total return, because a win gives the stake back plus the profit.' },
        { tex: R`p = \frac{b}{a+b} = \frac{1}{4} = 25\%`, text: 'Divide the stake by the total return to find the share of the return that was risked.' },
      ],
      answer: R`25\%`,
    },
    art: threeToOneFig,
    alt: { title: 'Go through decimal odds', text: 'Add 1 to the fraction to get decimal odds: 3 plus 1 is 4.00. Then divide 1 by 4.00 to get 0.25. Both routes agree on 25 percent, because the decimal odds are the whole row of boxes and the stake is one box of that row.' },
  },
  {
    kind: 'example',
    head: 'Example 3: a minus line',
    body: 'The Comets are listed at −150 on the moneyline. The minus sign says the stake is the bigger number: stake 150 to win 100. What probability does −150 imply?',
    steps: {
      steps: [
        { tex: R`\text{stake} = 150,\quad \text{profit} = 100`, text: 'A minus line gives the stake needed to make exactly 100 points of profit.' },
        { tex: R`150 + 100 = 250`, text: 'Add stake and profit to get the total return when the Comets win the game.' },
        { tex: R`p = \frac{150}{250} = 0.60 = 60\%`, text: 'Divide the stake by the total return, the same rule used for fractional odds.' },
      ],
      answer: R`60\%`,
    },
    art: minus150Fig,
    alt: { title: 'Scale down to small numbers', text: 'Staking 150 to win 100 is the same ratio as staking 3 to win 2. Out of a return of 5 parts, 3 parts are the stake. Three fifths is 60 percent. Dividing both numbers by 50 first makes the arithmetic something you can do in your head.' },
  },
  {
    kind: 'example',
    head: 'Example 4: a plus line',
    body: 'The Falcons are listed at +200 on the moneyline. The plus sign says the profit is the bigger number: stake 100 to win 200. What probability does +200 imply?',
    steps: {
      steps: [
        { tex: R`\text{stake} = 100,\quad \text{profit} = 200`, text: 'A plus line gives the profit made on a stake of exactly 100 points.' },
        { tex: R`100 + 200 = 300`, text: 'Add stake and profit to get the total return when the Falcons win the game.' },
        { tex: R`p = \frac{100}{300} = \frac{1}{3} \approx 33.3\%`, text: 'Divide the stake by the total return and round the repeating decimal to one place.' },
      ],
      answer: R`\approx 33.3\%`,
    },
    art: plus200Fig,
    alt: { title: 'Think of break-even games', text: 'At plus 200, one win makes 200 points of profit and each loss costs 100 points. One win pays for exactly two losses. So breaking even means winning 1 game out of every 3, and 1 out of 3 is about 33.3 percent.' },
  },
  {
    kind: 'example',
    head: 'Example 5: converting between formats',
    body: 'The Storm are listed at fractional odds 5/2. Write the same listing as decimal odds and as a moneyline. Decimal odds add the stake back in. A plus line is the profit on a stake of 100.',
    steps: {
      steps: [
        { tex: R`\frac{5}{2} = 2.5`, text: 'Divide the fraction to find the profit made on each single point that is staked.' },
        { tex: R`d = 2.5 + 1 = 3.50`, text: 'Add 1 for the returned stake, since decimal odds count the stake as well as the profit.' },
        { tex: R`2.5 \times 100 = 250 \;\Rightarrow\; +250`, text: 'Multiply the profit per point by 100, because a plus line shows the profit on 100 points.' },
        { tex: R`\frac{2}{7} = \frac{1}{3.50} = \frac{100}{350}`, text: 'Check that all three formats give the same implied probability, about 28.6 percent each time.' },
      ],
      answer: R`3.50 \text{ and } +250`,
    },
    art: convertFlowFig,
    alt: { title: 'Use a 100-point stake', text: 'Scale the fraction so the stake is 100. Odds of 5/2 mean profit 5 on stake 2, which is profit 250 on stake 100. That is exactly what a plus line says, so the moneyline is plus 250. The return on 100 is 350, and 350 divided by 100 gives decimal odds 3.50.' },
  },
  {
    kind: 'example',
    head: 'Another way: the minus line through decimal odds',
    body: 'Example 3 found that −150 implies 60% by using stake over return. Here is a second route. Change −150 to decimal odds first, then use the decimal rule p = 1 ÷ d.',
    steps: {
      steps: [
        { tex: R`\frac{100}{150} = \frac{2}{3}`, text: 'Find the profit per point staked by dividing the profit of 100 by the stake of 150.' },
        { tex: R`d = \frac{2}{3} + 1 = \frac{5}{3} \approx 1.667`, text: 'Add 1 for the returned stake to turn profit per point into decimal odds.' },
        { tex: R`p = 1 \div \frac{5}{3} = \frac{3}{5} = 60\%`, text: 'Divide 1 by the decimal odds, which flips the fraction, and the same 60 percent appears.' },
      ],
      answer: R`60\%`,
    },
    art: viaDecimalFlowFig,
    alt: { title: 'Check with a real stake', text: 'Stake 150 points at minus 150. A win returns 250 points. For the listing to be fair over many games, the share of games won must match the share of the return that was staked. The stake of 150 is 60 percent of 250, matching both methods.' },
  },
  {
    kind: 'example',
    head: 'Example 6: return and profit of a stake',
    body: 'A scorekeeper works out a 4-point stake on the Comets at decimal odds 2.75. If the Comets win, what is the return, and what is the profit? Return is everything that comes back. Profit is the return minus the stake.',
    steps: {
      steps: [
        { tex: R`\text{return} = 4 \times 2.75 = 11`, text: 'Multiply the stake by the decimal odds, because the odds are the return per point.' },
        { tex: R`\text{profit} = 11 - 4 = 7`, text: 'Subtract the stake from the return, since the 4 points staked were already yours.' },
        { tex: R`4 \times (2.75 - 1) = 4 \times 1.75 = 7`, text: 'Check the profit directly by multiplying the stake by the decimal odds minus 1.' },
      ],
      answer: R`\text{return } 11 \text{ points, profit } 7 \text{ points}`,
    },
    art: stakeFourFig,
    alt: { title: 'Use fractional odds', text: 'Decimal odds 2.75 are fractional odds 7/4, since 2.75 minus 1 is 1.75, or seven quarters. Odds of 7/4 say that a 4-point stake makes 7 points of profit. Add the stake back and the return is 11 points. Here the stake happens to match the bottom of the fraction.' },
  },
  {
    kind: 'protip',
    head: 'Decimal is the fraction plus one',
    body: 'To move between formats, remember what each one counts. Fractional odds count only the profit per point. Decimal odds count the profit and the stake. So the decimal is the fraction plus 1, and a plus line +n is the fraction n/100.',
    formula: {
      tex: R`d = \frac{a}{b} + 1`,
      note: 'For example, 7/4 becomes 1.75 + 1 = 2.75.',
      parts: [
        { sym: R`\frac{a}{b}`, means: 'fractional odds: the profit per point staked', tone: 'ok' },
        { sym: '1', means: 'the stake itself, returned with the profit', tone: 'accent' },
        { sym: 'd', means: 'decimal odds: the total return per point', tone: 'warn' },
      ],
    },
  },
  {
    kind: 'trap',
    head: 'Return is not profit, and big is not best',
    body: 'At decimal odds 1.50, a winning 10-point stake returns 15 points, but the profit is only 5. Mixing up the two is the most common mistake. Also, a bigger number on the board does not mean a stronger team. Bigger odds mean a smaller implied probability.',
    compare: {
      cols: [
        { title: 'Return', tex: R`10 \times 1.50 = 15`, lines: ['Everything that comes back', 'Includes the stake'], tone: 'accent' },
        { title: 'Profit', tex: R`15 - 10 = 5`, lines: ['Only the gain', 'Return minus stake'], tone: 'ok' },
      ],
      note: 'Decimal odds give the return. Fractional and moneyline odds give the profit.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: three boards, one strongest favourite',
    body: 'Three teams play in three different games this weekend. The Comets are listed at 1.80, the Falcons at 5/4, and the Rockets at −130. Which team is the strongest favourite? The formats differ, so change all three to implied probabilities first.',
    steps: {
      steps: [
        { tex: R`\text{Comets: } \frac{1}{1.80} \approx 0.556`, text: 'Use the decimal rule, 1 divided by the odds, for the team listed in decimal form.' },
        { tex: R`\text{Falcons: } \frac{4}{5 + 4} = \frac{4}{9} \approx 0.444`, text: 'Use the fraction rule, stake over stake plus profit, for the team listed at 5/4.' },
        { tex: R`\text{Rockets: } \frac{130}{130 + 100} = \frac{130}{230} \approx 0.565`, text: 'Use the minus line rule, where the stake of 130 is divided by the return of 230.' },
        { tex: R`0.565 > 0.556 > 0.444`, text: 'Compare the three probabilities now that they are in the same form, and pick the largest.' },
      ],
      answer: R`\text{Rockets, about } 56.5\%`,
    },
    art: threeBoardsFig,
  },
  {
    kind: 'summary',
    head: 'Three formats, one idea',
    body: 'Every format describes the same exchange: a stake, a profit, and the return that is their sum. Implied probability is always the stake as a share of the return. Return includes the stake, and profit does not.',
    table: {
      head: ['Format', 'Example', 'It means', 'Implied probability'],
      rows: [
        ['Decimal', '2.50', '1 point returns 2.50', '1 ÷ 2.50 = 40%'],
        ['Fractional', '3/2', 'stake 2, profit 3', '2 ÷ 5 = 40%'],
        ['Minus line', '−150', 'stake 150, profit 100', '150 ÷ 250 = 60%'],
        ['Plus line', '+150', 'stake 100, profit 150', '100 ÷ 250 = 40%'],
      ],
      note: 'The decimal 2.50, the fraction 3/2 and the line +150 are the same listing.',
    },
  },
];

// ── Unit 4 figures ─────────────────────────────────────────────────────────

const evenGameFig = stack({
  title: 'An even game, both teams listed at 1.90',
  rows: [{ segs: [{ v: 52.6, label: 'Comets 52.6%', color: SKY }, { v: 52.6, label: 'Falcons 52.6%', color: AMB }] }],
  max: 112,
  mark: { at: 100, label: '100%' },
  alt: 'A bar made of two pieces of 52.6 percent each, running past a dashed line at 100 percent',
  caption: 'Two chances that can only total 100% are listed as 105.3%. The extra is the margin.',
});

const marketBoardFig = board({
  title: 'A two-outcome market',
  head: ['', 'Decimal odds', 'Implied'],
  rows: [
    { cells: ['Comets win', '1.60', '62.5%'], color: SKY },
    { cells: ['Falcons win', '2.50', '40%'], color: AMB },
    { cells: ['Sum', '', '102.5%'], color: ROSE },
  ],
  alt: 'A board with the Comets at 1.60 implying 62.5 percent, the Falcons at 2.50 implying 40 percent, and a sum of 102.5 percent',
  caption: 'Find the implied probability of every outcome, then add them all.',
});

const marginSliverFig = (() => {
  const x0 = 40, max = 112, wTot = 320, y = 96;
  const X = (v: number) => x0 + (v / max) * wTot;
  let b = title('Sum 102.5%: the part past 100% is the margin');
  b += fades(rect(X(0), y, X(62.5) - X(0), 40, SKY, `${SKY}33`, 2.2, 4), 0.1);
  b += text(X(31.25), y + 25, 'Comets 62.5%', { size: 12, fill: SKY });
  b += fades(rect(X(62.5), y, X(100) - X(62.5), 40, AMB, `${AMB}33`, 2.2, 4), 0.25);
  b += text(X(81.25), y + 25, 'Falcons 40%', { size: 12, fill: AMB });
  b += fades(rect(X(100), y, X(102.5) - X(100), 40, ROSE, ROSE, 2.2, 2), 0.5);
  b += line(X(100), 56, X(100), 176, ROSE, 2, '5 4');
  b += text(X(100), 50, '100%', { size: 12, fill: ROSE });
  b += brace(X(0), X(102.5), 190, 'the two implied probabilities, end to end', INK, 12);
  b += text(X(101.3), 236, 'margin 2.5%', { size: 12, fill: ROSE, anchor: 'end' });
  b += line(X(101.3), 140, X(101.3), 222, ROSE, 1.6, '2 3');
  return art('A bar of 62.5 percent for the Comets and 40 percent for the Falcons. It ends a little past a dashed line at 100 percent, and the extra sliver is labelled margin 2.5 percent', b, 'Margin = sum of implied probabilities − 100%.');
})();

const removeMarginFig = vbars({
  title: 'Listed shares shrink to fair shares',
  items: [
    { label: 'Comets', sub: 'listed', v: 80, top: '80%', color: SKY },
    { label: 'Comets', sub: 'fair', v: 66.7, top: '66.7%', color: EMR },
    { label: 'Falcons', sub: 'listed', v: 40, top: '40%', color: AMB },
    { label: 'Falcons', sub: 'fair', v: 33.3, top: '33.3%', color: EMR },
  ],
  max: 95,
  alt: 'Four bars: the Comets listed at 80 percent and fair at 66.7 percent, the Falcons listed at 40 percent and fair at 33.3 percent',
  caption: 'Each bar is divided by the same number, the sum 1.20, so the fair pair totals 100%.',
});

const fairVsListedFig = stack({
  title: 'What 1 point returns in an even game',
  rows: [
    { label: 'Fair odds 2.00', segs: [{ v: 2, label: 'return 2.00', color: EMR }] },
    { label: 'Listed odds 1.90', segs: [{ v: 1.9, label: 'return 1.90', color: SKY }, { v: 0.1, label: '', color: ROSE }] },
  ],
  max: 2.2,
  alt: 'Two bars. Fair odds of 2.00 return 2.00 points. Listed odds of 1.90 return 1.90 points, with a small gap of 0.10 marked beside it',
  caption: 'The red gap, 0.10 points per win, is where the margin comes from.',
});

const marginEightyFig = stack({
  title: 'Rockets 1.25, Owls 4.00',
  rows: [{ segs: [{ v: 80, label: 'Rockets 80%', color: SKY }, { v: 25, label: 'Owls 25%', color: AMB }], brace: 'sum 105%' }],
  max: 112,
  mark: { at: 100, label: '100% line' },
  alt: 'A bar of 80 percent for the Rockets and 25 percent for the Owls, ending past a dashed line at 100 percent',
  caption: '80% + 25% = 105%, so the bar runs 5% past the line.',
});

const threeWayFig = stack({
  title: 'A three-outcome market: win, draw, lose',
  rows: [{ segs: [{ v: 50, label: 'win 50%', color: SKY }, { v: 25, label: 'draw 25%', color: VIO }, { v: 31.25, label: 'lose 31.25%', color: AMB }], brace: 'sum 106.25%' }],
  max: 112,
  mark: { at: 100, label: '100% line' },
  alt: 'A bar in three pieces, 50 percent for a win, 25 percent for a draw and 31.25 percent for a loss, ending past a dashed line at 100 percent',
  caption: 'Three outcomes, three implied probabilities, one sum.',
});

const minus110Fig = stack({
  title: 'Each side listed at −110',
  rows: [{ segs: [{ v: 110, label: 'stake 110', color: SKY }, { v: 100, label: 'profit 100', color: EMR }], brace: 'return 210: stake share 110 ÷ 210 = 52.4%' }],
  max: 210,
  alt: 'A bar of length 210 cut into a stake of 110 and a profit of 100',
  caption: 'Both teams have this same bar, so the two shares total 104.8%.',
});

const fairPieFig = pie(
  [{ label: 'Comets', part: 80, color: SKY }, { label: 'Falcons', part: 40, color: AMB }],
  { title: 'Fair shares of 80 parts and 40 parts', alt: 'A pie chart split into two thirds for the Comets and one third for the Falcons', caption: '80 of 120 parts and 40 of 120 parts. A pie always totals 100%.' },
);

const fairOddsFlowFig = flow(
  [{ label: 'listed 1.25' }, { label: '× sum 1.20' }, { label: 'fair 1.50' }],
  { horizontal: true, title: 'Listed odds to fair odds in one step', alt: 'A flow from listed odds 1.25, multiplied by the sum 1.20, to fair odds 1.50', caption: 'Multiply the listed decimal odds by the sum of implied probabilities.' },
);

const fractionMarketFig = vbars({
  title: 'Win 1/1, draw 4/1, lose 3/2',
  items: [
    { label: 'win', sub: '1/1', v: 50, top: '50%', color: SKY },
    { label: 'draw', sub: '4/1', v: 20, top: '20%', color: VIO },
    { label: 'lose', sub: '3/2', v: 40, top: '40%', color: AMB },
  ],
  max: 60,
  alt: 'Three bars: a win at 50 percent, a draw at 20 percent and a loss at 40 percent',
  caption: 'The bars total 110%, so this market has a 10% margin.',
});

const runningTotalFig = (() => {
  const ax = axes({ x: [0, 100], y: [-6, 2] }, { ticks: { x: [20, 40, 60, 80, 100], y: [-6, -4, -2, 2] }, grid: true, pad: 40, xLabel: 'games', yLabel: 'points' });
  let b = text(W / 2, 18, 'Average running total, 1 point per game', { size: 12, fill: VIO });
  b += ax.body;
  b += line(ax.X(0), ax.Y(0), ax.X(100), ax.Y(0), EMR, 3, '6 5');
  b += draws(line(ax.X(0), ax.Y(0), ax.X(100), ax.Y(-5), ROSE, 3), 400, 0.3);
  b += fades(dot(ax.X(100), ax.Y(-5), 5.5, ROSE), 0.9);
  b += text(ax.X(50), ax.Y(0) - 12, 'fair odds 2.00: stays at 0', { size: 12, fill: EMR });
  b += text(ax.X(45), ax.Y(-5) + 4, 'listed 1.90: −5 after 100 games', { size: 12, fill: ROSE });
  return art('A line graph of the average running total. At fair odds of 2.00 the line stays at zero. At listed odds of 1.90 it falls steadily to minus 5 points after 100 games', b, 'Each game loses 0.05 points on average, so the line slopes steadily down.');
})();

const listedVsFairFig = bars(
  [{ name: 'listed', vals: [50, 25, 31.25], color: SKY }, { name: 'fair', vals: [47.1, 23.5, 29.4], color: EMR }],
  { labels: ['win', 'draw', 'lose'], title: 'Listed and fair probabilities', alt: 'Paired bars for win, draw and lose. Listed values are 50, 25 and 31.25 percent. Fair values are slightly lower at 47.1, 23.5 and 29.4 percent', caption: 'Listed: 50%, 25%, 31.25%. Fair: 47.1%, 23.5%, 29.4%.' },
);

const ODDS_4: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Why the chances add to more than 100%',
    body: 'The Comets and the Falcons are evenly matched, yet both are listed at 1.90. Each listing implies 52.6%, and together they make 105.3%. In this unit you will find that extra, called the margin, remove it to get fair probabilities, and see what it does to the average result of staking.',
    art: evenGameFig,
  },
  {
    kind: 'concept',
    head: 'A market lists every outcome',
    body: 'A market is the full list of outcomes for one event, each with its own odds. A game with no draws has two outcomes. A game that can be drawn has three: win, draw, lose. Change every listing to an implied probability, then add them.',
    why: 'Exactly one outcome on the list must happen, so the true probabilities of the outcomes total 100 percent, no more and no less. Adding the implied probabilities and comparing the sum with 100 percent shows how far the listed odds are from fair ones.',
    art: marketBoardFig,
    alt: { title: 'Cover every outcome', text: 'Imagine staking on every outcome at once so that the return is 1 point whichever team wins. At 1.60 that takes 0.625 points on the Comets. At 2.50 it takes 0.40 points on the Falcons. You stake 1.025 points to get back exactly 1 point. The sum of the implied probabilities is the cost of a certain point.' },
  },
  {
    kind: 'concept',
    head: 'The margin, also called the overround',
    body: 'The sum of the implied probabilities minus 100% is the margin, also called the overround. For the Comets at 1.60 and the Falcons at 2.50 the sum is 62.5% + 40% = 102.5%, so the margin is 2.5%. A fair market would have a margin of 0%.',
    why: 'The side that sets the odds lists each one a little shorter than fair, so each pays a little less than its chance deserves. Shorter odds mean a higher implied probability, and those small increases pile up into a total above 100 percent.',
    formula: {
      tex: R`m = (p_1 + p_2 + \dots + p_k) - 100\%`,
      note: 'Add the implied probability of every outcome, then subtract 100%.',
      parts: [
        { sym: 'p_1, p_2, \\dots', means: 'the implied probability of each outcome in the market', tone: 'accent' },
        { sym: 'k', means: 'the number of outcomes: 2, or 3 when a draw is possible', tone: 'ok' },
        { sym: 'm', means: 'the margin, also called the overround', tone: 'bad' },
      ],
    },
    art: marginSliverFig,
    alt: { title: 'The cost of a sure point', text: 'To get back exactly 1 point whoever wins, you would stake 0.625 points on the Comets and 0.40 points on the Falcons. That costs 1.025 points in total. You pay 0.025 points more than you receive every single time. That fixed extra cost, 2.5 percent of a point, is the margin.' },
  },
  {
    kind: 'concept',
    head: 'Removing the margin',
    body: 'To estimate fair probabilities, divide each implied probability by the sum. With the Comets at 1.25 and the Falcons at 2.50, the implied probabilities are 80% and 40%, and the sum is 120%. The fair probabilities are 80 ÷ 120 = 66.7% and 40 ÷ 120 = 33.3%.',
    why: 'Dividing every share by the same total keeps the shares in the same ratio to each other, here 2 to 1, while shrinking the total back to exactly 100 percent. It is the same move as turning any set of parts into percents of the whole.',
    formula: {
      tex: R`\text{fair } p_i = \frac{p_i}{S}`,
      note: 'Each implied probability divided by the sum of all of them.',
      parts: [
        { sym: 'p_i', means: 'the implied probability of one outcome', tone: 'accent' },
        { sym: 'S', means: 'the sum of the implied probabilities of every outcome', tone: 'warn' },
        { sym: R`\text{fair } p_i`, means: 'the fair probability, with the margin removed', tone: 'ok' },
      ],
    },
    art: removeMarginFig,
    alt: { title: 'Think in parts', text: 'Treat the implied probabilities as parts instead of percents: 80 parts for the Comets and 40 parts for the Falcons, 120 parts in all. The Comets hold 80 of the 120 parts, which is two thirds. The Falcons hold 40 of the 120, which is one third. Parts of a whole always total 100 percent.' },
  },
  {
    kind: 'concept',
    head: 'Fair odds, listed odds, and the average result',
    body: 'Fair decimal odds are 1 ÷ fair probability. In an even game the fair probability is 0.5, so fair odds are 2.00, but the board lists 1.90. Listed odds are always shorter than fair odds. A 1-point stake then returns 0.5 × 1.90 = 0.95 points on average, a loss of 0.05 points.',
    why: 'At fair odds the wins exactly pay for the losses over many games. Listed odds pay less than that on every win, while the losses cost just as much as before. Wins no longer cover losses, so the average result of staking is a loss.',
    formula: {
      tex: R`\text{average return per point} = p \times d`,
      note: 'Even game at 1.90: 0.5 × 1.90 = 0.95, which is less than the 1 point staked.',
      parts: [
        { sym: 'p', means: 'the fair probability that the outcome happens', tone: 'ok' },
        { sym: 'd', means: 'the listed decimal odds, shorter than fair odds', tone: 'accent' },
        { sym: 'p \\times d', means: 'points returned on average for each point staked', tone: 'bad' },
      ],
    },
    art: fairVsListedFig,
    alt: { title: 'Count 100 games', text: 'Stake 1 point on the Comets in each of 100 even games. About 50 are won. At fair odds of 2.00 those wins return 100 points, exactly what was staked. At listed odds of 1.90 they return only 95 points. The same 100 points were staked, so the average result is a loss of 5 points.' },
  },
  {
    kind: 'example',
    head: 'Example 1: the margin of a two-outcome market',
    body: 'The Rockets are listed at 1.25 and the Owls at 4.00 in a game that cannot be drawn. What is the margin of this market? Find both implied probabilities, add them, and subtract 100%.',
    steps: {
      steps: [
        { tex: R`\frac{1}{1.25} = 0.80 = 80\%`, text: 'Divide 1 by the decimal odds of the Rockets to get their implied probability.' },
        { tex: R`\frac{1}{4.00} = 0.25 = 25\%`, text: 'Do the same for the Owls, because the margin needs every outcome in the market.' },
        { tex: R`80\% + 25\% = 105\%`, text: 'Add the implied probabilities of both outcomes to see how far the total passes 100 percent.' },
        { tex: R`105\% - 100\% = 5\%`, text: 'Subtract 100 percent, the total that fair probabilities would have, to leave the margin.' },
      ],
      answer: R`5\%`,
    },
    art: marginEightyFig,
    alt: { title: 'Cost of a sure 100 points', text: 'Stake 80 points on the Rockets and 25 points on the Owls. If the Rockets win, 80 times 1.25 returns 100 points. If the Owls win, 25 times 4.00 returns 100 points. Either way 105 points went in and 100 came back. The extra 5 points per 100 returned is the 5 percent margin.' },
  },
  {
    kind: 'example',
    head: 'Example 2: a three-outcome market',
    body: 'A football match between the Comets and the Storm can end three ways. The listings are Comets win 2.00, draw 4.00, Comets lose 3.20. What is the margin? There are three outcomes now, so there are three implied probabilities to add.',
    steps: {
      steps: [
        { tex: R`\frac{1}{2.00} = 50\%,\quad \frac{1}{4.00} = 25\%`, text: 'Change the win and the draw to implied probabilities by dividing 1 by each decimal.' },
        { tex: R`\frac{1}{3.20} = 0.3125 = 31.25\%`, text: 'Change the third outcome too, since leaving one out would make the sum far too small.' },
        { tex: R`50\% + 25\% + 31.25\% = 106.25\%`, text: 'Add all three implied probabilities, because exactly one of the three outcomes must happen.' },
        { tex: R`106.25\% - 100\% = 6.25\%`, text: 'Subtract 100 percent to find how much the listed market exceeds a fair one.' },
      ],
      answer: R`6.25\%`,
    },
    art: threeWayFig,
    alt: { title: 'Use fractions of 32', text: 'Write each implied probability with the same bottom number. One half is 16 over 32, one quarter is 8 over 32, and 1 divided by 3.2 is 10 over 32. Together they make 34 over 32. That is 2 over 32 more than a whole, and 2 over 32 is one sixteenth, or 6.25 percent.' },
  },
  {
    kind: 'example',
    head: 'Example 3: a moneyline market',
    body: 'In an even basketball game both the Falcons and the Owls are listed at −110. What is the margin, to one decimal place? Use the minus line rule from unit 3 for each side.',
    steps: {
      steps: [
        { tex: R`p = \frac{110}{110 + 100} = \frac{110}{210}`, text: 'A minus line means stake 110 to win 100, so divide the stake by the return.' },
        { tex: R`\frac{110}{210} \approx 0.5238 = 52.38\%`, text: 'Carry out the division, keeping two decimal places of the percent until the end.' },
        { tex: R`52.38\% + 52.38\% = 104.76\%`, text: 'Add the implied probability of both sides, which are equal because the lines are equal.' },
        { tex: R`104.76\% - 100\% = 4.76\% \approx 4.8\%`, text: 'Subtract 100 percent and round to one decimal place to state the margin.' },
      ],
      answer: R`\approx 4.8\%`,
    },
    art: minus110Fig,
    alt: { title: 'Stake on both sides', text: 'Stake 110 points on each team, 220 points in all. Exactly one team wins, and that stake returns 210 points. You are 10 points short every time. Ten points short on a return of 210 is 10 divided by 210, about 4.8 percent, which matches the margin.' },
  },
  {
    kind: 'example',
    head: 'Example 4: fair probabilities',
    body: 'The Comets are listed at 1.25 and the Falcons at 2.50. Remove the margin to find the fair probability of each team winning. Divide each implied probability by the sum of both.',
    steps: {
      steps: [
        { tex: R`\frac{1}{1.25} = 80\%,\quad \frac{1}{2.50} = 40\%`, text: 'Find the implied probability of each outcome by dividing 1 by its decimal odds.' },
        { tex: R`S = 80\% + 40\% = 120\%`, text: 'Add them to get the sum, which holds the true 100 percent plus the margin.' },
        { tex: R`\frac{80}{120} = \frac{2}{3} \approx 66.7\%`, text: 'Divide the implied probability of the Comets by the sum to scale it down fairly.' },
        { tex: R`\frac{40}{120} = \frac{1}{3} \approx 33.3\%`, text: 'Divide the implied probability of the Falcons by the same sum, then check the pair totals 100 percent.' },
      ],
      answer: R`\text{Comets } 66.7\%,\ \text{Falcons } 33.3\%`,
    },
    art: fairPieFig,
    alt: { title: 'Use the ratio', text: 'The implied probabilities 80 and 40 are in the ratio 2 to 1. Fair probabilities must keep that ratio and total 100 percent. Split 100 percent into 3 equal parts of 33.3 percent each. The Comets get two parts, 66.7 percent, and the Falcons get one part, 33.3 percent.' },
  },
  {
    kind: 'example',
    head: 'Another way: fair odds in one step',
    body: 'Example 4 found fair probabilities of 2/3 and 1/3, which give fair odds of 1.50 and 3.00. There is a shortcut that skips the probabilities. Multiply each listed decimal by the sum of the implied probabilities, written as a decimal.',
    steps: {
      steps: [
        { tex: R`S = 0.80 + 0.40 = 1.20`, text: 'Write the sum of the implied probabilities as a decimal number instead of a percent.' },
        { tex: R`1.25 \times 1.20 = 1.50`, text: 'Multiply the listed odds of the Comets by the sum to stretch them to fair odds.' },
        { tex: R`2.50 \times 1.20 = 3.00`, text: 'Multiply the listed odds of the Falcons by the same sum to get their fair odds.' },
        { tex: R`\frac{1}{1.50} + \frac{1}{3.00} = \frac{2}{3} + \frac{1}{3} = 1`, text: 'Check that the fair odds imply probabilities that total exactly 100 percent, with no margin.' },
      ],
      answer: R`\text{fair odds } 1.50 \text{ and } 3.00`,
    },
    art: fairOddsFlowFig,
    alt: { title: 'Flip the fair probabilities', text: 'Start from the fair probabilities found before, two thirds and one third. Fair decimal odds are 1 divided by the fair probability. Flipping two thirds gives three halves, which is 1.50. Flipping one third gives 3.00. The shortcut and the long route land on the same fair odds.' },
  },
  {
    kind: 'example',
    head: 'Example 5: a market in fractional odds',
    body: 'A hockey game is listed in fractional odds: Rockets win 1/1, draw 4/1, Rockets lose 3/2. What is the margin? Use the fraction rule b ÷ (a + b) for each of the three outcomes.',
    steps: {
      steps: [
        { tex: R`\frac{1}{1+1} = \frac{1}{2} = 50\%`, text: 'For odds of 1/1 the stake is 1 of a return of 2, so the share is one half.' },
        { tex: R`\frac{1}{4+1} = \frac{1}{5} = 20\%`, text: 'For odds of 4/1 the stake is 1 of a return of 5, which is one fifth.' },
        { tex: R`\frac{2}{3+2} = \frac{2}{5} = 40\%`, text: 'For odds of 3/2 the stake is 2 of a return of 5, which is two fifths.' },
        { tex: R`50\% + 20\% + 40\% - 100\% = 10\%`, text: 'Add the three implied probabilities and subtract 100 percent to leave the margin.' },
      ],
      answer: R`10\%`,
    },
    art: fractionMarketFig,
    alt: { title: 'Change to decimal first', text: 'Add 1 to each fraction to get decimal odds: 2.00, 5.00 and 2.50. Then divide 1 by each. That gives 0.50, 0.20 and 0.40, which total 1.10. The sum is 110 percent whichever format you start from, so the margin is 10 percent.' },
  },
  {
    kind: 'example',
    head: 'Example 6: the average result of staking',
    body: 'Maya studies 100 even games. In each one the Comets have a fair probability of 0.5 but are listed at 1.90. Suppose 1 point is staked on the Comets in every game. What is the average total result?',
    steps: {
      steps: [
        { tex: R`100 \times 1 = 100 \text{ points staked}`, text: 'Count the total staked first, because the result is the return minus this amount.' },
        { tex: R`100 \times 0.5 = 50 \text{ wins}`, text: 'Multiply the number of games by the fair probability to get the average number of wins.' },
        { tex: R`50 \times 1.90 = 95 \text{ points returned}`, text: 'Each win returns 1.90 points at the listed odds, and each loss returns nothing at all.' },
        { tex: R`95 - 100 = -5`, text: 'Subtract the total staked from the total returned to find the average result of all 100 games.' },
      ],
      answer: R`-5 \text{ points (a loss of 5)}`,
    },
    art: runningTotalFig,
    alt: { title: 'One game at a time', text: 'Look at a single game. Half the time the stake wins and gains 0.90 points. Half the time it loses 1 point. The average of plus 0.90 and minus 1 is minus 0.05 points per game. Over 100 games that average adds up to a loss of 5 points.' },
  },
  {
    kind: 'protip',
    head: 'Two quick checks',
    body: 'Fair probabilities must add to exactly 100%. If yours do not, you divided by the wrong number. Fair odds must be longer than the listed odds for every outcome. The shortcut gives them directly: multiply the listed decimal by the sum.',
    formula: {
      tex: R`d_{\text{fair}} = d \times S`,
      note: 'Even game at 1.90: S = 1.0526, and 1.90 × 1.0526 = 2.00.',
      parts: [
        { sym: 'd', means: 'the listed decimal odds of one outcome', tone: 'accent' },
        { sym: 'S', means: 'the sum of all implied probabilities, as a decimal', tone: 'warn' },
        { sym: R`d_{\text{fair}}`, means: 'the fair decimal odds, with the margin removed', tone: 'ok' },
      ],
    },
  },
  {
    kind: 'trap',
    head: 'Do not subtract the margin in equal pieces',
    body: 'With implied probabilities of 80% and 40% the margin is 20%. It is tempting to take 10% off each and get 70% and 30%. That is wrong. The margin is removed by dividing each one by the sum, which gives 66.7% and 33.3% and keeps the 2 to 1 ratio.',
    compare: {
      cols: [
        { title: 'Wrong: subtract', tex: R`80 - 10 = 70,\ \ 40 - 10 = 30`, lines: ['Ratio becomes 7 to 3', 'A long shot could even go below 0%'], tone: 'bad' },
        { title: 'Right: divide', tex: R`\frac{80}{120} \approx 66.7,\ \ \frac{40}{120} \approx 33.3`, lines: ['Ratio stays 2 to 1', 'Always totals 100%'], tone: 'ok' },
      ],
      note: 'Dividing by the sum is called normalising.',
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: fair odds for the draw',
    body: 'Go back to the football match: Comets win 2.00, draw 4.00, Comets lose 3.20. Remove the margin and find the fair probability of a draw and the fair decimal odds for a draw. Then compare the fair odds with the listed 4.00.',
    steps: {
      steps: [
        { tex: R`S = 0.50 + 0.25 + 0.3125 = 1.0625`, text: 'Add the three implied probabilities as decimals to get the sum for the whole market.' },
        { tex: R`\frac{0.25}{1.0625} = \frac{4}{17} \approx 0.235`, text: 'Divide the implied probability of the draw by the sum to remove the margin from it.' },
        { tex: R`d_{\text{fair}} = \frac{1}{4/17} = \frac{17}{4} = 4.25`, text: 'Divide 1 by the fair probability, which flips the fraction, to get the fair decimal odds.' },
        { tex: R`4.00 \times 1.0625 = 4.25`, text: 'Check with the shortcut by multiplying the listed odds by the sum, which gives the same value.' },
        { tex: R`4.00 < 4.25`, text: 'Compare the two: the listed odds are shorter than the fair odds, as the margin always makes them.' },
      ],
      answer: R`\text{fair probability} \approx 23.5\%,\ \text{fair odds } 4.25`,
    },
    art: listedVsFairFig,
  },
  {
    kind: 'summary',
    head: 'The margin in four lines',
    body: 'Change every outcome to an implied probability and add them. The sum minus 100% is the margin, or overround. Dividing each by the sum gives fair probabilities. Because listed odds are shorter than fair odds, the average result of staking is a loss.',
    table: {
      head: ['Step', 'Comets 1.25', 'Falcons 2.50', 'Total'],
      rows: [
        ['Implied probability', '80%', '40%', '120%'],
        ['Margin', '', '', '20%'],
        ['Fair probability', '66.7%', '33.3%', '100%'],
        ['Fair decimal odds', '1.50', '3.00', ''],
      ],
      note: 'Listed 1.25 and 2.50 are both shorter than fair 1.50 and 3.00.',
    },
  },
];

export const ODDS_SLIDES_U03_04: SlideBank = {
  'ODDS-3': ODDS_3,
  'ODDS-4': ODDS_4,
};
