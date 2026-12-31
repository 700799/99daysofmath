import type { SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, art, boxLabel, doubleLine, flow, line, polygon, rect, text } from '../slideArt';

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

/** Bars of one length, each cut into equal parts: the same amount seen in different pieces. */
function strips(
  rows: { label: string; parts: number; each?: string; hot?: number; color?: string; hotColor?: string }[],
  o: { title?: string; caption?: string; alt: string; note?: string },
): SlideArt {
  const x0 = 20 + Math.max(...rows.map((r) => r.label.length)) * 7.6;
  const wide = W - x0 - 14;
  const step = rows.length > 2 ? 56 : 68;
  const y0 = 128 - ((rows.length - 1) * step) / 2;
  let b = o.title ? text(W / 2, 30, o.title, { size: 14, fill: VIO }) : '';
  rows.forEach((r, i) => {
    const y = y0 + i * step;
    const col = r.color ?? [SKY, AMB, EMR][i % 3];
    const bw = wide / r.parts;
    b += text(x0 - 10, y + 5, r.label, { size: 13, fill: col, anchor: 'end' });
    for (let n = 0; n < r.parts; n++) {
      const c = r.hot !== undefined && n < r.hot ? (r.hotColor ?? ROSE) : col;
      b += rect(x0 + n * bw, y - 19, bw, 38, c, `${c}${r.hot !== undefined && n < r.hot ? '66' : '2e'}`, 2, bw < 14 ? 1 : 4);
      if (r.each) b += boxLabel(x0 + (n + 0.5) * bw, y, r.each, bw + 4, { size: 13, fill: r.hot !== undefined && n < r.hot ? INK : c });
    }
  });
  if (o.note) b += text(W / 2, 232, o.note, { size: 13 });
  return art(o.alt, b, o.caption);
}

/** Two prices as bars that start at zero, so the shorter bar is the better deal. */
function priceBars(rows: { deal: string; cents: number; about?: boolean; color: string }[], o: { title: string; caption?: string; alt: string }): SlideArt {
  const most = Math.max(...rows.map((r) => r.cents));
  let b = text(W / 2, 30, o.title, { size: 14, fill: VIO });
  rows.forEach((r, i) => {
    const y = 68 + i * 82;
    b += text(24, y, r.deal, { size: 14, fill: r.color, anchor: 'start' });
    b += rect(24, y + 10, (r.cents / most) * 230, 36, r.color, `${r.color}44`, 2, 4);
    b += text(24 + (r.cents / most) * 230 + 10, y + 33, `${r.about ? 'about ' : ''}${r.cents}¢ each`, { size: 14, fill: r.color, anchor: 'start' });
  });
  return art(o.alt, b, o.caption);
}

/** A 10 by 10 square with the first `n` cells filled, column by column. */
function hundred(n: number, o: { title: string; caption?: string; alt: string; inLabel: string; outLabel: string }): SlideArt {
  const c = 19, x0 = 40, y0 = 50;
  let b = text(W / 2, 30, o.title, { size: 14, fill: VIO });
  for (let i = 0; i < 100; i++) {
    const on = i < n;
    b += rect(x0 + Math.floor(i / 10) * c, y0 + (i % 10) * c, c - 2, c - 2, on ? AMB : SKY, on ? `${AMB}99` : `${SKY}22`, 1.4, 2);
  }
  b += rect(252, 106, 14, 14, AMB, `${AMB}99`, 2, 3) + text(274, 118, o.inLabel, { size: 14, fill: AMB, anchor: 'start' });
  b += rect(252, 138, 14, 14, SKY, `${SKY}22`, 2, 3) + text(274, 150, o.outLabel, { size: 14, fill: SKY, anchor: 'start' });
  return art(o.alt, b, o.caption);
}

/** The d over r, t triangle. */
function drtTriangle(): SlideArt {
  let b = text(W / 2, 28, 'Cover the letter you want', { size: 14, fill: VIO });
  b += polygon([[110, 48], [20, 214], [200, 214]], INK, 'none', 2.6);
  b += line(63, 134, 157, 134, INK, 2.2) + line(110, 134, 110, 214, INK, 2.2);
  b += text(110, 116, 'd', { size: 28, fill: SKY }) + text(76, 186, 'r', { size: 28, fill: AMB }) + text(142, 186, 't', { size: 28, fill: EMR });
  const row = (y: number, a: string, z: string, c: string) => text(222, y, a, { size: 13, fill: c, anchor: 'start' }) + text(222, y + 21, z, { size: 17, fill: c, anchor: 'start' });
  b += row(74, 'cover d: r beside t', 'd = r × t', SKY) + row(134, 'cover r: d over t', 'r = d ÷ t', AMB) + row(194, 'cover t: d over r', 't = d ÷ r', EMR);
  return art('A triangle with d in the top part and r and t side by side in the bottom part. Covering d leaves r times t, covering r leaves d over t, and covering t leaves d over r.', b, 'Side by side means multiply. One above the other means divide.');
}

/** Half an hour is half of the 60 miles. */
const HALF_HOUR = strips([{ label: 'time', parts: 2, each: '30 min', hot: 1 }, { label: 'distance', parts: 2, each: '30 miles', hot: 1 }], { title: 'One whole hour at 60 mph', note: '30 minutes is half of the hour', alt: 'Two equal bars. The first is one hour cut into two halves of 30 minutes. The second is 60 miles cut into two halves of 30 miles. The first half of each is highlighted.', caption: 'Half of the hour covers half of the 60 miles.' });

const COOKIES = doubleLine({ label: 'cookies', vals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }, { label: 'dollars', vals: ['0', '0.50', '', '', '2', '', '', '', '4', '', '', '', '6'] }, { title: '12 cookies for $6', mark: 1, alt: 'A double number line from 0 to 12 cookies and 0 to 6 dollars. One cookie lines up with 50 cents.', caption: 'One cookie lines up with $0.50. That is the unit price.' });

// 6.RP — Ratios & Proportions. 12–14 slides per lesson, ~3 short sentences
// each, written for a 10–12-year-old: objective → concepts → simplest-to-fuller
// examples → pro tip → trap(s) → summary.
export const RP_SLIDES: SlideBank = {
  '6.RP-1': [
    {
      kind: 'objective',
      head: 'Meet the ratio',
      body: 'Today you will compare two amounts using a ratio — a super-useful math tool. You will write ratios, put them in the right order, and shrink them to their simplest form. By the end, ratios will feel like a secret code you can read.',
      art: flow([{ label: 'A ratio compares two amounts', color: SKY }, { label: 'Write it as a : b', color: AMB }, { label: 'Scale both sides together', color: EMR }], { title: 'What a ratio is, in three lines', caption: 'A ratio is a comparison you can grow or shrink without changing what it says.' }),
    },
    {
      kind: 'concept',
      head: 'A ratio compares two amounts',
      body: 'A ratio says how two amounts compare, like 3 cats to 4 dogs. You can write it three ways: 3:4, "3 to 4", or as the fraction 3/4. All three mean the exact same comparison.',
      art: boxRows([{ label: 'cats', boxes: 3, color: AMB }, { label: 'dogs', boxes: 4, color: SKY }], { title: '3 cats to 4 dogs', alt: 'A row of 3 boxes for cats above a row of 4 boxes for dogs', caption: 'One box for each animal: 3 cats, 4 dogs.' }),
      formula: { tex: '3 : 4 \\quad\\text{or}\\quad \\tfrac{3}{4} \\quad\\text{or}\\quad 3 \\text{ to } 4', note: 'Three ways to write the same comparison. The colon is the quickest.' },
      why: 'Think of lining up your cats and dogs in two rows and matching them one by one. A ratio is just a short way to say how the two rows compare. The colon, the word "to" and the fraction bar are only three different ways to write down that one comparison.',
    },
    {
      kind: 'concept',
      head: 'Order matters — a lot',
      body: '3:4 and 4:3 are NOT the same ratio. The first number always matches the first thing named. If a question asks for "cats to dogs", the cat count goes first, no matter which number is bigger.',
      formula: { tex: 'a : b \\ne b : a', note: 'Swap two different numbers and you say something different.', parts: [{ sym: 'a', means: 'whatever the sentence mentions first', tone: 'accent' }, { sym: 'b', means: 'whatever it mentions second', tone: 'ok' }] },
      compare: {
        cols: [
          { title: '3 : 4 cats to dogs', tex: '3 : 4', lines: ['Cats named first', 'Fewer cats'], tone: 'accent' },
          { title: '4 : 3 dogs to cats', tex: '4 : 3', lines: ['Dogs named first', 'A different claim'], tone: 'bad' },
        ],
        note: 'Whatever is said FIRST in the sentence is written first in the ratio.',
      },
      why: 'A ratio is a sentence written in numbers, so the numbers have to sit in the same order as the words. Say "3 cats to 4 dogs" and then "4 dogs to 3 cats". Those sentences are not the same, because one starts with cats and the other starts with dogs. The numbers must be swapped to match.',
    },
    {
      kind: 'concept',
      head: 'Scale it up or down together',
      body: 'Multiply or divide BOTH parts of a ratio by the same number and the comparison stays the same. 3:4 becomes 6:8 (both × 2) or 9:12 (both × 3). Going back down by dividing is called simplifying.',
      table: {
        head: ['cats', 'dogs', 'same ratio?'],
        rows: [['3', '4', 'yes — the original'], ['6', '8', 'yes — both doubled'], ['9', '12', 'yes — both tripled'], ['6', '4', 'no — only one doubled']],
        mark: 3,
        note: 'Whatever you do to one side you must do to the other, or it is a different comparison.',
      },
      why: 'Picture 3 cats and 4 dogs. Now imagine one more family just like it, so you have 6 cats and 8 dogs. Every group still has 3 cats for 4 dogs, so the comparison did not change. Doubling both sides is just adding more copies of the same group.',
    },
    {
      kind: 'concept',
      head: 'Simplest form = smallest whole numbers',
      body: 'A ratio is in simplest form when no number divides evenly into both parts anymore. 4:6 simplifies to 2:3 because both divide by 2. 2:3 is done — nothing bigger than 1 goes into both 2 and 3.',
      formula: { tex: '\\dfrac{a}{\\gcd} : \\dfrac{b}{\\gcd}', note: 'Divide both sides by the largest factor they share.', parts: [{ sym: '\\gcd', means: 'the biggest number dividing both amounts', tone: 'accent' }, { sym: '\\text{both sides}', means: 'must be divided, or the ratio changes', tone: 'bad' }] },
      steps: {
        steps: [
          { tex: '4 : 6', text: 'Look for a number that divides evenly into both parts. Both 4 and 6 are even, so 2 will work.' },
          { tex: '4 \\div 2 = 2,\\ 6 \\div 2 = 3', text: 'Divide both parts by 2. Using the same number on both sides keeps the comparison the same, only smaller.' },
        ],
        answer: '2 : 3',
      },
      why: 'Think of 4 cats and 6 dogs as two equal teams of 2 cats and 3 dogs. The simplest form tells you what ONE team looks like. Once you cannot make the teams any smaller and still have whole animals, you have reached the simplest form.',
    },
    {
      kind: 'example',
      head: 'Write a ratio: 3 cats, 4 dogs',
      body: 'A pet shop has 3 cats and 4 dogs. What is the ratio of cats to dogs?',
      steps: { steps: [
        { tex: '\\text{cats}\\ :\\ \\text{dogs}', text: 'Read the question. It says "cats to dogs", so cats are named first. The first thing named always goes first in the ratio.' },
        { tex: '3 : 4', text: 'Put in the counts in that same order. There are 3 cats and 4 dogs, so write 3 first and 4 second.' },
        { tex: '\\gcd(3, 4) = 1', text: 'Check if it can shrink. The only number that divides both 3 and 4 is 1, so the ratio is already in simplest form.' },
      ], answer: '3 : 4' },
    },
    {
      kind: 'example',
      head: 'Simplify: 4 apples to 6 oranges',
      body: 'A bowl has 4 apples and 6 oranges. Write the ratio of apples to oranges in simplest form.',
      art: boxRows([{ label: 'apples', boxes: 4, color: AMB, ring: 2 }, { label: 'oranges', boxes: 6, color: EMR, ring: 2 }], { title: 'Put them in groups of 2', note: '2 groups to 3 groups', alt: '4 apple boxes outlined in 2 groups of two, above 6 orange boxes outlined in 3 groups of two', caption: '4 : 6 is the same comparison as 2 : 3.' }),
      steps: { steps: [
        { tex: '4 : 6', text: 'Write the ratio in the order the question names things. Apples come first, so 4 goes first and 6 goes second.' },
        { tex: '\\gcd(4, 6) = 2', text: 'Find a number that fits evenly into both parts. Both 4 and 6 can be split into groups of 2, so 2 is the biggest shared factor.' },
        { tex: '4 \\div 2 = 2,\\ \\ 6 \\div 2 = 3', text: 'Divide both parts by 2. Doing the same thing to both sides keeps the comparison the same, like making groups of 2.' },
        { tex: '2 : 3', text: 'Now check. Nothing bigger than 1 goes into both 2 and 3, so we are done. For every 2 apples there are 3 oranges.' },
      ], answer: '2 : 3' },
    },
    {
      kind: 'example',
      head: 'Simplify: 5 cats to 10 dogs',
      body: 'There are 5 cats and 10 dogs at a shelter. What is the ratio of cats to dogs in simplest form?',
      steps: { steps: [
        { tex: '5 : 10', text: 'Write the counts in the order asked: cats first, then dogs. That gives 5 : 10.' },
        { tex: '\\gcd(5, 10) = 5', text: 'Look for the biggest number that divides both. 5 goes into 5 once and into 10 twice, so 5 is the one to use.' },
        { tex: '\\tfrac{5}{5} : \\tfrac{10}{5} = 1 : 2', text: 'Divide both parts by 5. The same divider on both sides keeps the comparison true, so 5 : 10 becomes 1 : 2.' },
      ], answer: '1 : 2' },
    },
    {
      kind: 'example',
      head: 'Watch the order: milk to flour',
      body: 'A recipe uses 2 cups of flour and 3 cups of milk. What is the ratio of MILK to flour?',
      steps: { steps: [
        { tex: '\\text{milk}\\ :\\ \\text{flour}', text: 'Read which word the question names first. It says "milk to flour", so milk goes first, even though the recipe lists flour first.' },
        { tex: '\\text{milk} = 3,\\ \\text{flour} = 2', text: 'Pick out the right number for each. The recipe has 3 cups of milk and 2 cups of flour.' },
        { tex: '3 : 2', text: 'Write them in the order the question asked: milk, then flour. The question sets the order, not the story.' },
      ], answer: '3 : 2' },
    },
    {
      kind: 'example',
      head: 'Simplify: 6 blue to 9 red',
      body: 'A bag has 6 blue marbles and 9 red marbles. Write blue to red in simplest form.',
      steps: { steps: [
        { tex: '6 : 9', text: 'Write the ratio in the order asked. Blue is named first, so 6 goes first and 9 goes second.' },
        { tex: '\\gcd(6, 9) = 3', text: 'Find the biggest number that divides both. Count by 3s: 3, 6, 9. Both numbers are on that list, so 3 fits.' },
        { tex: '6 \\div 3 = 2,\\ \\ 9 \\div 3 = 3', text: 'Divide both parts by 3. Splitting both sides the same way keeps the comparison the same.' },
        { tex: '2 : 3', text: 'Nothing bigger than 1 divides both 2 and 3, so this is the simplest form. Every 2 blue go with 3 red.' },
      ], answer: '2 : 3' },
    },
    {
      kind: 'example',
      head: 'Bigger numbers: 8 boys to 12 girls',
      body: 'A club has 8 boys and 12 girls. What is the ratio of boys to girls in simplest form?',
      steps: { steps: [
        { tex: '8 : 12', text: 'Write the counts in the order asked: boys first, then girls. That gives 8 : 12.' },
        { tex: '\\gcd(8, 12) = 4', text: 'List the factors. 8 has 1, 2, 4, 8 and 12 has 1, 2, 3, 4, 6, 12. The biggest one they share is 4.' },
        { tex: '\\tfrac{8}{4} : \\tfrac{12}{4} = 2 : 3', text: 'Divide both parts by 4. Dividing both sides by the same number never changes what the ratio says.' },
        { tex: '2 : 3', text: 'This means for every 2 boys there are 3 girls. Nothing else divides 2 and 3, so it cannot shrink more.' },
      ], answer: '2 : 3' },
    },
    {
      kind: 'example',
      head: 'Another way: divide by the biggest factor',
      body: 'Simplify 12:18. You can halve and then divide again, or you can find the biggest shared factor and finish in one step. Try both.',
      steps: { steps: [
        { tex: '12 : 18 \\to 6 : 9', text: 'Small-steps way: both numbers are even, so divide both by 2. That leaves 6 : 9, which can still shrink.' },
        { tex: '6 : 9 \\to 2 : 3', text: 'Both 6 and 9 divide by 3, so divide again. Now 2 : 3 cannot shrink any more.' },
        { tex: '\\gcd(12, 18) = 6', text: 'One-step way: the biggest number that goes into both 12 and 18 is 6, because 6 × 2 = 12 and 6 × 3 = 18.' },
        { tex: '\\tfrac{12}{6} : \\tfrac{18}{6} = 2 : 3', text: 'Divide both parts by 6 and you land on 2 : 3 straight away. Both ways agree, so the shortcut is safe.' },
      ], answer: '2 : 3' },
    },
    {
      kind: 'protip',
      head: 'Hunt for the BIGGEST common factor',
      body: 'You can simplify in small steps, but hunting the biggest common factor is faster. For 8:12, dividing by 4 finishes in one move; dividing by 2 twice also works. Either way, keep dividing until nothing fits both numbers.',
      compare: {
        cols: [
          { title: 'Divide by 2', tex: '8 : 12 \\to 4 : 6', lines: ['Still shrinkable', 'Not done yet'], tone: 'warn' },
          { title: 'Divide by 4', tex: '8 : 12 \\to 2 : 3', lines: ['Nothing left to divide', 'Simplest form'], tone: 'ok' },
        ],
      },
      why: 'Every time you divide you take out one shared factor. The biggest shared factor takes them all out at once. Smaller factors take out only some, so you have to keep going until nothing else fits.',
    },
    {
      kind: 'trap',
      head: 'Trap: flipping the order',
      body: 'The #1 ratio mistake: copying the order of the story instead of the order of the question. A recipe has 2 cups of flour and 3 cups of milk. "Milk to flour" puts milk first, so it is 3:2.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\text{“milk to flour”} \\to 2 : 3', lines: ['Wrote flour first', 'Recipe ruined'], tone: 'bad' },
          { title: 'Right', tex: '\\text{“milk to flour”} \\to 3 : 2', lines: ['Milk is named first', 'So milk goes first'], tone: 'ok' },
        ],
      },
      why: 'The ratio 2 : 3 says the first thing is the smaller amount. If milk is first and you write 2, you are saying there is less milk than flour, and that is false. The order of the numbers has to match the order of the words.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: mystery total',
      body: 'A shelf has red and blue books in the ratio 3:5, and 24 books in all. How many are red?',
      steps: { steps: [
        { tex: '3 + 5 = 8 \\text{ parts}', text: 'Add the ratio numbers to count the equal parts in the whole shelf. 3 red parts plus 5 blue parts make 8 parts.' },
        { tex: '24 \\div 8 = 3', text: 'The 8 parts share 24 books equally, so divide. One part is worth 3 books.' },
        { tex: '3 \\times 3 = 9', text: 'Red gets 3 parts and each part is 3 books, so multiply to get the red books.' },
        { tex: '9 + 15 = 24', text: 'Check it. Blue is 5 parts, which is 5 × 3 = 15 books. 9 red plus 15 blue is 24, the full shelf.' },
      ], answer: '9 \\text{ red books}' },
    },
    {
      kind: 'summary',
      head: 'Ratios in three moves',
      body: 'A ratio compares two amounts: write it 3:2 or "3 to 2". Match the order to the words in the question — first named, first written. Simplify by dividing both parts by the same number until you can\'t anymore.',
      art: flow([
          { label: 'read the order from the words' },
          { label: 'write it as a : b' },
          { label: 'divide both by the biggest factor' },
        ], { title: 'the ratio routine', caption: 'Three moves and any ratio question is set up correctly.' }),
    },
  ],
  '6.RP-2': [
    {
      kind: 'objective',
      head: 'How much for just ONE?',
      body: 'Today you will find unit rates — the amount for exactly one item, one hour, or one pound. It is the trick behind price tags, speed limits, and batting averages. One division unlocks it all.',
      art: flow([{ label: 'Take the total', color: SKY }, { label: 'Divide by how many', color: AMB }, { label: 'Read the "per one" answer', color: EMR }], { title: 'Finding a unit rate' }),
    },
    {
      kind: 'concept',
      head: 'A rate compares different units',
      body: 'A rate is a ratio between two DIFFERENT kinds of things, like stickers and packs, or miles and hours. "10 stickers in 5 packs" is a rate. It tells you how one thing grows as the other grows.',
      formula: { tex: '\\text{rate} = \\dfrac{\\text{amount}}{\\text{other amount}}', note: 'A rate joins two different kinds of thing — miles and hours, dollars and muffins.', parts: [{ sym: '\\text{amount}', means: 'the quantity you are measuring', tone: 'accent' }, { sym: '\\text{other}', means: 'the quantity you are measuring it against', tone: 'ok' }] },
      art: doubleLine(
        { label: 'stickers', vals: [0, 2, 4, 6, 8, 10] },
        { label: 'packs', vals: [0, 1, 2, 3, 4, 5] },
        { title: '10 stickers in 5 packs', mark: 1, caption: 'Look at the highlighted pair: 1 pack goes with 2 stickers.' },
      ),
      why: 'Some things come in pairs that go together, like stickers and packs or miles and hours. When one goes up, the other goes up too. A rate is the tool that tells you how fast one grows compared with the other, even though they are counted in different units.',
    },
    {
      kind: 'concept',
      head: 'A unit rate is the amount for 1',
      body: 'A unit rate is the amount for exactly ONE unit: miles for 1 hour, dollars for 1 muffin. The little word "per" means "for each one", so 50 miles for 1 hour is 50 miles per hour.',
      art: doubleLine({ label: 'hours', vals: [0, 1, 2, 3] }, { label: 'miles', vals: [0, 50, 100, 150] }, { title: '150 miles in 3 hours', mark: 1, caption: 'Find 1 hour on the top line, then read straight down: 50 miles.' }),
      formula: {
        tex: '\\text{unit rate} = \\frac{\\text{total}}{\\text{number of units}}',
        note: 'One division, and the answer always ends "per one".',
        parts: [
          { sym: '\\text{total}', means: 'the whole amount you were given', tone: 'accent' },
          { sym: '\\text{units}', means: 'how many things that amount was shared over', tone: 'ok' },
        ],
      },
      why: 'Two deals are hard to compare when they are different sizes, like 6 muffins for $9 and 4 muffins for $7. If you shrink both to "for ONE muffin", they are the same size, so you can see which is cheaper right away. That is why we always go down to one.',
    },
    {
      kind: 'concept',
      head: 'Divide to find it',
      body: 'To get a unit rate, divide the total by the number of units. Miles per hour = miles ÷ hours. The thing after "per" is what you divide by.',
      art: strips([{ label: 'trip', parts: 1, each: '150 miles' }, { label: 'hours', parts: 3, each: '50 miles', color: AMB, hot: 1 }], { title: '150 miles shared over 3 hours', note: '1 hour is 50 miles', alt: 'A bar of 150 miles above an equal bar cut into 3 hours of 50 miles each, with one hour highlighted', caption: 'Dividing by 3 cuts the trip into 3 equal hours.' }),
      steps: {
        steps: [
          { tex: '150 \\text{ miles in } 3 \\text{ hours}', text: 'Write down what you are given. The total is 150 miles, and it took 3 hours.' },
          { tex: '150 \\div 3', text: 'Divide by the number you want ONE of. Splitting 150 miles into 3 equal hours shows how far one hour is.' },
        ],
        answer: '50 \\text{ miles per hour}',
      },
      why: 'Dividing means sharing something into equal groups. If you share 150 miles equally among 3 hours, each hour gets the same share. That share is the amount for ONE hour, which is exactly what "per hour" asks for.',
    },
    {
      kind: 'example',
      head: 'Warm-up: 10 stickers, 5 packs',
      body: 'There are 10 stickers spread evenly across 5 packs. How many stickers are in each pack?',
      steps: { steps: [
        { tex: '\\text{stickers per pack}', text: 'The question says "per pack", so we want the number of stickers for ONE pack. That means packs is what we divide by.' },
        { tex: '10 \\div 5', text: 'Divide the total stickers by the number of packs. This shares the 10 stickers equally among the 5 packs.' },
        { tex: '10 \\div 5 = 2', text: 'Each pack gets 2 stickers. Check it by going backwards: 5 packs times 2 stickers is 10 stickers.' },
      ], answer: '2 \\text{ stickers per pack}' },
    },
    {
      kind: 'example',
      head: 'Speed: 150 miles in 3 hours',
      body: 'A car drives 150 miles in 3 hours. How many miles does it go in ONE hour?',
      steps: { steps: [
        { tex: '\\text{miles per hour}', text: 'Speed is miles "per" hour. The word after "per" is hours, so hours is what we divide by.' },
        { tex: '150 \\div 3', text: 'Divide the total distance by the time. This splits the trip into 3 equal hours.' },
        { tex: '150 \\div 3 = 50', text: 'Each hour covers 50 miles. Check: 3 hours times 50 miles is 150 miles, the whole trip.' },
      ], answer: '50 \\text{ mph}' },
    },
    {
      kind: 'example',
      head: 'Price: 6 muffins cost $9',
      body: 'Six muffins cost $9 altogether. What does ONE muffin cost?',
      steps: { steps: [
        { tex: '\\$9 \\div 6', text: 'You want the price for ONE muffin, so divide the money by the number of muffins. That shares the $9 over 6 muffins.' },
        { tex: '6 \\times 1 = 6,\\ \\ 9 - 6 = 3', text: 'Think it through. Each muffin gets $1 first, which uses $6. There is $3 left to share.' },
        { tex: '3 \\div 6 = 0.50', text: 'Share the $3 left over among the 6 muffins. Three dollars split six ways is half a dollar each.' },
        { tex: '1 + 0.50 = 1.50', text: 'Add the dollar and the half dollar together. Check: 6 muffins times $1.50 is $9.00.' },
      ], answer: '\\$1.50 \\text{ per muffin}' },
    },
    {
      kind: 'example',
      head: 'Price: 4 notebooks cost $10',
      body: 'Four notebooks cost $10. What does ONE notebook cost?',
      steps: { steps: [
        { tex: '\\$10 \\div 4', text: 'We want the cost for ONE notebook, so divide the total money by the number of notebooks.' },
        { tex: '4 \\times 2 = 8,\\ \\ 10 - 8 = 2', text: 'Give each notebook $2 first, which uses $8. That leaves $2 still to share.' },
        { tex: '2 \\div 4 = 0.50', text: 'Two dollars shared among four notebooks is half a dollar each, because 4 halves make 2 whole dollars.' },
        { tex: '2 + 0.50 = 2.50', text: 'Add the $2 and the 50 cents together. Check: 4 notebooks times $2.50 is $10.' },
      ], answer: '\\$2.50 \\text{ per notebook}' },
    },
    {
      kind: 'example',
      head: 'Small answer: 8 apples cost $4',
      body: 'Eight apples cost $4. What does ONE apple cost? Expect a small number.',
      steps: { steps: [
        { tex: '\\$4 \\div 8', text: 'We want the price for ONE apple, so divide the money by the number of apples, even though the first number is smaller.' },
        { tex: '4 < 8', text: 'Think first. There is less than a dollar for each apple, so the answer must be smaller than 1.' },
        { tex: '4 \\div 8 = \\tfrac{4}{8} = \\tfrac12 = 0.50', text: 'Four eighths is the same as one half, and half a dollar is $0.50, which is less than 1 as predicted.' },
      ], answer: '\\$0.50 \\text{ per apple}' },
    },
    {
      kind: 'example',
      head: 'Running rate: 100 m in 20 s',
      body: 'A runner covers 100 meters in 20 seconds. How many meters is that in ONE second?',
      steps: { steps: [
        { tex: '\\text{meters per second}', text: 'The word after "per" is seconds, so seconds is the number we divide by.' },
        { tex: '100 \\div 20', text: 'Divide the distance by the time. This splits the 100 meters into 20 equal seconds.' },
        { tex: '100 \\div 20 = 5', text: 'Ten twenties make 200, so 5 twenties make 100. The runner goes 5 meters each second.' },
      ], answer: '5 \\text{ m/s}' },
    },
    {
      kind: 'example',
      head: 'Another way: scale the table down to 1',
      body: 'Find the cost of one muffin when 6 muffins cost $9, but this time use a table and shrink it, instead of dividing right away.',
      table: {
        head: ['muffins', 'cost'],
        rows: [['6', '$9'], ['3', '$4.50'], ['1', '$1.50']],
        mark: 2,
        note: 'Halve, then divide by 3 — you arrive at the same per-one price by smaller steps.',
      },
      steps: { steps: [
        { tex: '6 \\to 3,\\ \\ \\$9 \\to \\$4.50', text: 'Cut the muffins in half to get 3. A ratio table works if both columns change the same way, so halve the cost too.' },
        { tex: '3 \\to 1,\\ \\ \\$4.50 \\to \\$1.50', text: 'To go from 3 muffins to 1, divide by 3. Divide the cost by 3 as well, so $4.50 shared three ways is $1.50.' },
        { tex: '9 \\div 6 = 1.50', text: 'Check with plain division. Halving and then dividing by 3 is the same as dividing by 6, so we get the same answer.' },
      ], answer: '\\$1.50 \\text{ per muffin}' },
    },
    {
      kind: 'protip',
      head: '"Per" points at the divider',
      body: 'Whatever comes right after "per" is the number you divide BY. Dollars per POUND? Divide by pounds. Miles per HOUR? Divide by hours. Spot the "per" word and the setup writes itself.',
      compare: {
        cols: [
          { title: 'miles PER hour', tex: '\\text{miles} \\div \\text{hours}', lines: ['Hours is the divider'], tone: 'accent' },
          { title: 'cost PER muffin', tex: '\\text{cost} \\div \\text{muffins}', lines: ['Muffins is the divider'], tone: 'ok' },
        ],
        note: 'Whatever word comes AFTER "per" is the number you divide by.',
      },
      why: 'The word "per" means "for each one". To find what ONE muffin gets, you share the total among the muffins, so the muffins are the number you divide by.',
    },
    {
      kind: 'trap',
      head: 'Trap: dividing the wrong way',
      body: 'For "cost per muffin", many students do muffins ÷ money. But the money is what gets shared, so divide it by the muffins. Six muffins for $9 should cost between $1 and $2 each, not 0.67.',
      art: strips([{ label: 'money', parts: 1, each: '$9' }, { label: 'muffins', parts: 6, each: '$1.50', color: AMB, hot: 1 }], { title: 'Share $9 over 6 muffins', note: '$9 ÷ 6 = $1.50 for one muffin', alt: 'A bar of 9 dollars above an equal bar cut into 6 muffins of 1 dollar 50 each, with one muffin highlighted' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '6 \\div 9 = 0.67', lines: ['Muffins per dollar', 'Not what was asked'], tone: 'bad' },
          { title: 'Right', tex: '9 \\div 6 = 1.50', lines: ['Dollars per muffin', 'Matches the question'], tone: 'ok' },
        ],
        note: 'Both divisions are "correct" arithmetic — only one answers the question.',
      },
      why: 'Flipping the division gives you a real answer, but to a different question. 6 ÷ 9 says about two thirds of a muffin for each dollar. Always check if your answer is the right size for what you asked.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: how far in 5 hours',
      body: 'A car goes 150 miles in 3 hours. How far will it go in 5 hours at the same speed?',
      steps: { steps: [
        { tex: '150 \\div 3 = 50', text: 'First find the unit rate. Dividing the distance by the hours tells us the car goes 50 miles in ONE hour.' },
        { tex: '\\text{same speed every hour}', text: 'The problem says the speed stays the same, so every hour covers the same 50 miles. That lets us multiply.' },
        { tex: '50 \\times 5 = 250', text: 'Five hours means five equal chunks of 50 miles, so multiply 50 by 5 to get the distance.' },
        { tex: '250 > 150', text: 'Sense-check. Five hours is longer than 3 hours, so the car must go farther than 150 miles. 250 is bigger, so it fits.' },
      ], answer: '250 \\text{ miles}' },
    },
    {
      kind: 'summary',
      head: 'One division does it',
      body: 'A rate compares two different units; a unit rate is the amount for exactly 1. Divide the total by the number of units — "per" tells you what to divide by. Then sanity-check that the size of your answer makes sense.',
      formula: { tex: '\\text{unit rate} = \\dfrac{\\text{total}}{\\text{how many}}', note: 'The word "per" points straight at the divider.', parts: [{ sym: '\\text{total}', means: 'the whole amount before splitting', tone: 'accent' }, { sym: '\\text{how many}', means: 'the count you divide by, named after "per"', tone: 'ok' }] },
    },
  ],
  '6.RP-3': [
    {
      kind: 'objective',
      head: 'Ratio tables: pattern machines',
      body: 'Today you will use ratio tables to find equivalent ratios fast. Spot the pattern in a table, and you can predict any missing value. It is like having a machine that scales recipes, prices, and more.',
      art: flow([{ label: 'Write the pair in a table', color: SKY }, { label: 'Multiply both numbers alike', color: AMB }, { label: 'Read off any row you need', color: EMR }], { title: 'How a ratio table works' }),
    },
    {
      kind: 'concept',
      head: 'Equivalent ratios, same comparison',
      body: 'Equivalent ratios make the exact same comparison with different numbers: 1:3, 2:6, and 3:9 all say "three times as much". You build them by multiplying or dividing both parts by the same number.',
      formula: { tex: 'a : b = ka : kb', note: 'Scale both sides by the same k and the comparison is unchanged.', parts: [{ sym: 'k', means: 'the multiplier applied to BOTH sides', tone: 'accent' }, { sym: '\\text{both}', means: 'scale one side only and the ratio breaks', tone: 'bad' }] },
      why: 'Think of a recipe: 1 cup of flour goes with 3 cups of milk. Make 2 batches and you use 2 cups of flour and 6 cups of milk. The mix tastes exactly the same, just bigger. Each new ratio is the same recipe made more times.',
    },
    {
      kind: 'concept',
      head: 'A table keeps the pairs organized',
      body: 'A ratio table lines up matching pairs: 4 pens cost $3, 8 pens cost $6. Every pair is an equivalent ratio. Each time you add 4 more pens, you add $3 more.',
      art: doubleLine({ label: 'pens', vals: [0, 4, 8, 12] }, { label: 'dollars', vals: [0, 3, 6, 9] }, { title: '4 pens for $3, again and again', caption: 'Read straight down to see each pair: 4 and 3, 8 and 6, 12 and 9.' }),
      table: {
        head: ['pens', 'cost'],
        rows: [['4', '$3'], ['8', '$6'], ['12', '$9'], ['16', '$12']],
        note: 'Each row is the same deal, just a bigger order. Read down a column to spot the pattern.',
      },
      why: 'A table is like a shopping list that shows several orders at once. Buying 4 pens costs $3, so buying 4 more costs $3 more. Each new row just adds another copy of the same deal, which is why every row is an equal ratio.',
    },
    {
      kind: 'concept',
      head: 'Move with the same multiplier',
      body: 'To go from one row to another, multiply BOTH numbers by the same amount. If 2 cups of rice need 6 cups of water, then twice the rice needs twice the water. That is the golden rule of ratio tables.',
      art: boxRows([{ label: 'rice', boxes: 4, ring: 2, color: AMB, end: '4 cups' }, { label: 'water', boxes: 12, ring: 6, color: SKY, end: '12 cups' }], { title: 'Two batches of 2 : 6 make 4 : 12', alt: 'A row of 4 rice boxes outlined in 2 groups of 2, above a row of 12 water boxes outlined in 2 groups of 6', caption: 'Each outline is one batch. Two batches double both rows.' }),
      compare: {
        cols: [
          { title: 'Both × 2', tex: '2 : 6 \\to 4 : 12', lines: ['Same comparison', 'Bigger numbers'], tone: 'ok' },
          { title: 'Only one × 2', tex: '2 : 6 \\to 4 : 6', lines: ['Different comparison', 'Broken'], tone: 'bad' },
        ],
      },
      why: 'If 1 cup of rice always comes with 3 cups of water, then 2 cups of rice need 6 cups of water. If you add more rice and forget to add more water, the mix is different. A fair table keeps every pair in step.',
    },
    {
      kind: 'concept',
      head: 'Or find the "times what?" rule',
      body: 'Many tables hide a rule, like "output = input × 3". Test it on a row you know: for 2 → 6, 2 × 3 = 6. Once it works, use it on any input. Plot the rows as points and they make a straight line through (0, 0).',
      formula: {
        tex: '\\text{second} = \\text{first} \\times k',
        note: 'One multiplier turns any left-hand number into its partner on the right.',
        parts: [{ sym: 'k', means: 'divide any pair to find it — it is the same for every row', tone: 'accent' }],
      },
      why: 'In a ratio table, every row is the same deal repeated. So you always multiply the first number by the same amount to get the second. Dividing second by first in any row finds that "times what" number, and it works for every row.',
    },
    {
      kind: 'example',
      head: 'Find the rule: 2 → 6, 3 → 9',
      body: 'A table has the rows 2 → 6 and 3 → 9. What does 5 turn into?',
      steps: { steps: [
        { tex: '6 \\div 2 = 3', text: 'Find the "times what" on the first row by dividing the output by the input. 6 divided by 2 is 3, so the rule might be times 3.' },
        { tex: '9 \\div 3 = 3', text: 'Check the rule on the second row. 9 divided by 3 is also 3, so the same multiplier works for both rows. It is safe.' },
        { tex: '\\text{output} = \\text{input} \\times 3', text: 'Write the rule in words. Every output is its input times 3, because every row in a ratio table uses the same multiplier.' },
        { tex: '5 \\times 3 = 15', text: 'Use the rule on the new input. Five times 3 is 15.' },
      ], answer: '15' },
    },
    {
      kind: 'example',
      head: 'Another rule: 1 → 4, 2 → 8',
      body: 'A table has the rows 1 → 4 and 2 → 8. What is the output for 6?',
      steps: { steps: [
        { tex: '4 \\div 1 = 4', text: 'Divide the output by the input on the first row. 4 divided by 1 is 4, so the multiplier might be 4.' },
        { tex: '8 \\div 2 = 4', text: 'Test the rule on the second row. 8 divided by 2 is also 4, so the rule holds for both rows.' },
        { tex: '\\text{output} = \\text{input} \\times 4', text: 'Because both rows agree, we can trust the rule: multiply any input by 4.' },
        { tex: '6 \\times 4 = 24', text: 'Apply the rule to 6. Six times 4 is 24.' },
      ], answer: '24' },
    },
    {
      kind: 'example',
      head: 'Doubling: 4 pens cost $3',
      body: 'Four pens cost $3. What do 8 pens cost at the same price per pen?',
      steps: { steps: [
        { tex: '4 \\times 2 = 8', text: 'Find how the pens changed. 8 is 4 times 2, so we have two copies of the original order.' },
        { tex: '3 \\times 2', text: 'Two copies of the order cost two times as much. Whatever we do to the pens, we do to the price too.' },
        { tex: '3 \\times 2 = 6', text: 'Multiply 3 by 2. Two orders of $3 add up to $6.' },
      ], answer: '\\$6' },
    },
    {
      kind: 'example',
      head: 'Tripling: 2 cups make 10 cookies',
      body: 'Two cups of flour make 10 cookies. How many cookies can you make from 6 cups?',
      art: doubleLine({ label: 'cups', vals: [0, 2, 4, 6] }, { label: 'cookies', vals: [0, 10, 20, 30] }, { title: 'Three batches of 2 cups', mark: 3, alt: 'A double number line. 2 cups line up with 10 cookies, 4 cups with 20, and 6 cups with 30.', caption: 'Each batch adds 2 cups and 10 cookies.' }),
      steps: { steps: [
        { tex: '2 \\times 3 = 6', text: 'Find the multiplier on the cups row. To get from 2 cups to 6 cups you multiply by 3.' },
        { tex: '10 \\times 3', text: 'Use the same multiplier on the cookies row. Three times the flour makes three times the cookies.' },
        { tex: '10 \\times 3 = 30', text: 'Three batches of 10 cookies is 30 cookies. We can check this by adding 10 + 10 + 10.' },
      ], answer: '30 \\text{ cookies}' },
    },
    {
      kind: 'example',
      head: 'Rule first: 3 → 12, 5 → 20, 7 → ?',
      body: 'A table has the rows 3 → 12 and 5 → 20. What belongs in the blank next to 7?',
      steps: { steps: [
        { tex: '12 \\div 3 = 4', text: 'Find the rule from a row you already have. 12 divided by 3 is 4, so the output may be input times 4.' },
        { tex: '20 \\div 5 = 4', text: 'Test the rule on a second row. 20 divided by 5 is 4 as well, so we can trust it.' },
        { tex: '\\text{output} = \\text{input} \\times 4', text: 'A rule that fits two rows is almost certainly right, so write it down: the output is the input times 4.' },
        { tex: '7 \\times 4 = 28', text: 'Now use the rule on the row you want. Seven times 4 is 28.' },
      ], answer: '28' },
    },
    {
      kind: 'example',
      head: 'Scaling down: 10 → 40, so 5 → ?',
      body: 'A table says 10 → 40. What does 5 turn into? You can divide as well as multiply in a ratio table.',
      steps: { steps: [
        { tex: '10 \\div 2 = 5', text: 'See how the input changed. 5 is half of 10, so we divided by 2 to go from 10 to 5.' },
        { tex: '40 \\div 2 = 20', text: 'Do the same to the output. Both sides must change by the same amount, so halve 40 as well.' },
        { tex: '40 \\div 10 = 4', text: 'Check with the rule. 40 divided by 10 gives times 4, and 5 times 4 is 20, so both ways agree.' },
      ], answer: '5 \\to 20' },
    },
    {
      kind: 'example',
      head: 'Another way: find the per-one amount',
      body: 'Two cups make 10 cookies. How many cookies can 6 cups make, if you go through the amount for ONE cup?',
      steps: { steps: [
        { tex: '10 \\div 2 = 5', text: 'Find the amount for one cup by dividing the cookies by the cups. One cup makes 5 cookies.' },
        { tex: '\\text{6 cups} = 6 \\times \\text{1 cup}', text: 'Every cup makes the same number of cookies, so 6 cups is just six copies of the one-cup amount.' },
        { tex: '5 \\times 6 = 30', text: 'Multiply 5 cookies by 6 cups to get 30 cookies.' },
        { tex: '2 \\times 3 = 6,\\ \\ 10 \\times 3 = 30', text: 'Check it against the tripling way. Triple the cups and triple the cookies and you get the same 30.' },
      ], answer: '30 \\text{ cookies}' },
    },
    {
      kind: 'protip',
      head: 'Check the rule on TWO rows',
      body: 'Before trusting a pattern, test it on two different rows. If 2 → 6 and 3 → 9 both fit "× 3", the rule is solid. One row can fool you; two rows almost never lie.',
      table: {
        head: ['in', 'out', 'out ÷ in'],
        rows: [['3', '12', '4'], ['5', '20', '4'], ['7', '28', '4']],
        mark: 2,
        note: 'If the last column is not the same every time, it is not a ratio table.',
      },
      why: 'Any single row can be explained by many rules. For example, 2 → 6 fits "times 3" and also "add 4". A second row tells those rules apart, since only a true ratio rule keeps giving the same multiplier.',
    },
    {
      kind: 'trap',
      head: 'Trap: scaling only one column',
      body: 'The classic table mistake: doubling the pens but forgetting to double the price. Eight pens is two orders of 4 pens, so you pay $3 twice. Both columns must move together.',
      art: boxRows([{ label: 'pens', boxes: 8, ring: 4, color: SKY }, { label: 'dollars', boxes: 3, ghost: 3, ring: 3, color: EMR }], { title: '8 pens is two orders of 4', note: 'The dashed $3 was forgotten', alt: 'A row of 8 pens outlined in 2 groups of 4, above 3 solid dollar boxes and 3 dashed ones for the forgotten second payment', caption: 'Each order of 4 pens needs its own $3.' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '4 \\text{ pens } \\$3 \\to 8 \\text{ pens } \\$3', lines: ['Doubled the pens only', 'Free pens!'], tone: 'bad' },
          { title: 'Right', tex: '4 \\to 8 \\text{ and } \\$3 \\to \\$6', lines: ['Both doubled', 'Same deal'], tone: 'ok' },
        ],
      },
      why: 'If 8 pens cost the same $3 as 4 pens, then the store is giving away 4 pens for free. That cannot be the same deal. When the pens double, the cost has to double as well to keep the price per pen steady.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: work backward',
      body: 'Four cups make 20 cookies. How many cups do you need to make 50 cookies? This time you know the output and need the input.',
      steps: { steps: [
        { tex: '20 \\div 4 = 5', text: 'First find the cookies for ONE cup by dividing the cookies by the cups. One cup makes 5 cookies.' },
        { tex: '\\text{cookies} = 5 \\times \\text{cups}', text: 'Write the rule in a table. Every cup adds the same 5 cookies, so cookies equal 5 times the number of cups.' },
        { tex: '50 \\div 5 = 10', text: 'To go backward, undo the multiplication by dividing. 50 cookies split into groups of 5 gives 10 cups.' },
        { tex: '10 \\times 5 = 50', text: 'Check by running the rule forward. 10 cups times 5 cookies each is 50 cookies, which matches the question.' },
      ], answer: '10 \\text{ cups}' },
    },
    {
      kind: 'summary',
      head: 'Tables tame ratios',
      body: 'Equivalent ratios multiply BOTH parts by the same number. In a table, move between rows with one multiplier, or find the input → output rule and test it twice. Both columns always move together!',
      formula: { tex: '\\text{output} = k \\times \\text{input}', note: 'One multiplier runs the whole table, row after row.', parts: [{ sym: 'k', means: 'the rule, found by dividing one full row', tone: 'accent' }, { sym: '\\text{check twice}', means: 'test k on a second row before trusting it', tone: 'ok' }] },
      art: flow([
          { label: 'write the pairs in two columns' },
          { label: 'find out ÷ in on one row' },
          { label: 'check it on a second row' },
          { label: 'use it on the row you want' },
        ], { title: 'the ratio-table routine', caption: 'The check on row two is what stops a wrong rule spreading.' }),
    },
  ],
  '6.RP-4': [
    {
      kind: 'objective',
      head: 'Two flavors of ratio',
      body: 'Today you will learn to tell apart part-to-part ratios (boys to girls) and part-to-whole ratios (boys to the whole class). One tiny word — "whole" or "all" — changes the entire answer. You will spot it every time.',
      art: flow([{ label: 'Part to part: reds vs blues', color: SKY }, { label: 'Part to whole: reds vs all', color: AMB }, { label: 'Read the question carefully', color: EMR }], { title: 'Two ratios, one bag of marbles' }),
    },
    {
      kind: 'concept',
      head: 'Part-to-part: group vs group',
      body: 'A part-to-part ratio compares two groups directly, like boys to girls or red paint to blue paint. Neither number is the total. "3 boys to 2 girls" is part-to-part: 3:2.',
      formula: { tex: '\\text{part} : \\text{part}', note: 'One group compared with another, never with the total.', parts: [{ sym: '\\text{first part}', means: 'one of the groups in the story', tone: 'accent' }, { sym: '\\text{second part}', means: 'the other group, not the whole', tone: 'ok' }] },
      art: boxRows([{ label: 'boys', boxes: 3, color: SKY }, { label: 'girls', boxes: 2, color: AMB }], { title: 'Boys to girls is 3 : 2', alt: 'A row of 3 boxes for boys above a row of 2 boxes for girls', caption: 'One group is compared with the other group.' }),
      why: 'Picture two lines of kids standing side by side, boys in one line and girls in the other. A part-to-part ratio just compares how long the two lines are. You never need to count the whole crowd to say it.',
    },
    {
      kind: 'concept',
      head: 'Part-to-whole: group vs everything',
      body: 'A part-to-whole ratio compares one group to the TOTAL, like boys to all students. Words like "whole", "all", "total", or "out of" are your signal. This kind can also be written as a fraction of the whole.',
      formula: { tex: '\\text{part} : (\\text{part} + \\text{part})', note: 'Add every part first — the whole is often not given in the story.', parts: [{ sym: '\\text{part}', means: 'the group you are asking about', tone: 'accent' }, { sym: '\\text{sum}', means: 'every part added, which makes the whole', tone: 'ok' }] },
      art: boxRows([{ label: 'boys', boxes: 3, color: SKY }, { label: 'everyone', boxes: 5, hot: 3, hotColor: SKY, color: AMB, end: '= 5' }], { title: 'Boys to everyone is 3 : 5', note: '3 boys + 2 girls = 5 children', alt: 'A row of 3 boys above a row of 5 children made of the same 3 boys and 2 girls', caption: 'The second number counts the boys and the girls.' }),
      why: 'Now put all the kids into one big line. The boys are part of that line, so they are always included in the total. That is why the second number has to count everybody, boys and girls together.',
    },
    {
      kind: 'concept',
      head: 'Add the parts to build the whole',
      body: 'The whole usually is not given — you build it by ADDING the parts. If a class has 3 boys to 2 girls, the whole is 3 + 2 = 5 parts. Then boys to the whole class is 3:5, and boys are 3/5 of the class.',
      formula: {
        tex: '\\text{whole} = \\text{part} + \\text{part}',
        note: '3 boys and 2 girls means 5 children — you must add before you can compare to the whole.',
      },
      why: 'The whole is everything put together, and putting things together means adding. 3 boys and 2 girls make 5 children. A fraction like 3/5 says "3 of the 5 equal parts", so the 5 on the bottom has to be the sum.',
    },
    {
      kind: 'example',
      head: 'Warm-up: 3 boys, 2 girls',
      body: 'A group has 3 boys and 2 girls. What is the ratio of boys to the whole group?',
      steps: { steps: [
        { tex: '3 : 2', text: 'Boys compared with girls is a part-to-part ratio. It is not what the question asks, but it gives us the two parts.' },
        { tex: '3 + 2 = 5', text: 'The question asks about the whole group, so add the parts. Boys and girls together make 5 children.' },
        { tex: '3 : 5', text: 'Put the boys first, because the question names them first, and the whole second. Boys are 3 out of 5 children.' },
      ], answer: '3 : 5' },
    },
    {
      kind: 'example',
      head: 'Fruit bowl: 4 apples, 6 pears',
      body: 'A fruit bowl has 4 apples and 6 pears. What is the ratio of apples to ALL the fruit?',
      art: boxRows([{ label: 'all fruit', boxes: 10, hot: 4, hotColor: AMB, color: EMR, ring: 2 }], { title: '4 apples and 6 pears', note: '2 of the 5 groups are apples', alt: 'A row of 10 pieces of fruit, 4 apples then 6 pears, outlined in twos. 2 of the 5 groups are apples.', caption: '4 : 10 is the same comparison as 2 : 5.' }),
      steps: { steps: [
        { tex: '4 + 6 = 10', text: 'The question asks about all the fruit, so we need the whole. Add the apples and pears to get 10 pieces of fruit.' },
        { tex: '4 : 10', text: 'Apples are named first, so write 4 first. The whole goes second, since the question says "to all the fruit".' },
        { tex: '\\gcd(4, 10) = 2', text: 'Look for a shared factor so we can simplify. Both 4 and 10 are even, so the biggest number that divides both is 2.' },
        { tex: '4 : 10 \\to 2 : 5', text: 'Divide both sides by 2. The same divider on both sides keeps the comparison true, so 2 of every 5 pieces are apples.' },
      ], answer: '2 : 5' },
    },
    {
      kind: 'example',
      head: 'Paint mix: 2 red to 3 blue',
      body: 'A paint mix uses 2 parts red to 3 parts blue. What FRACTION of the mix is red?',
      steps: { steps: [
        { tex: '2 : 3', text: 'Red compared with blue is part to part. It tells us the two groups but not the total.' },
        { tex: '2 + 3 = 5', text: 'A fraction of the mix needs the whole mix at the bottom. Add the parts: red and blue together make 5 parts of paint.' },
        { tex: '\\tfrac{2}{5}', text: 'Red is 2 of those 5 equal parts, so red is the top number and the whole is the bottom number of the fraction.' },
      ], answer: '\\tfrac{2}{5} \\text{ of the paint is red}' },
    },
    {
      kind: 'example',
      head: 'Team: 7 forwards, 3 defenders',
      body: 'A team has 7 forwards and 3 defenders. What is the ratio of defenders to the whole team?',
      steps: { steps: [
        { tex: '7 + 3 = 10', text: 'The question is about the whole team, so add the parts first. Forwards and defenders together make 10 players.' },
        { tex: '\\text{defenders} : \\text{team}', text: 'Read the order. Defenders are named first and the whole team is second, so the defenders\' number goes first.' },
        { tex: '3 : 10', text: 'Put in the numbers: 3 defenders and 10 players in the whole team. Do not use 7 here, because 7 is the other group.' },
        { tex: '\\gcd(3, 10) = 1', text: 'Check if it can shrink. Only 1 divides both 3 and 10, so it is already in simplest form.' },
      ], answer: '3 : 10' },
    },
    {
      kind: 'example',
      head: 'Chips: 5 red, 5 blue',
      body: 'A bag has 5 red chips and 5 blue chips. What fraction of the chips are red?',
      steps: { steps: [
        { tex: '5 + 5 = 10', text: 'A fraction of the chips needs the whole count on the bottom. Add the red and blue chips to get 10 in all.' },
        { tex: '\\tfrac{5}{10}', text: 'Red is 5 of the 10 chips, so write 5 on top and the whole, 10, on the bottom.' },
        { tex: '\\tfrac{5}{10} = \\tfrac{1}{2}', text: 'Divide the top and bottom by 5 to simplify. Half of the chips are red, which makes sense because there are equal numbers of each color.' },
      ], answer: '\\tfrac{1}{2}' },
    },
    {
      kind: 'example',
      head: 'Both flavors, same story',
      body: 'A garden has 6 roses and 9 tulips. Find both the part-to-part ratio (roses to tulips) and the part-to-whole ratio (roses to all flowers).',
      steps: { steps: [
        { tex: '6 : 9 \\to 2 : 3', text: 'For roses to tulips, compare the two groups directly. Divide both by 3 to simplify, giving 2 : 3.' },
        { tex: '6 + 9 = 15', text: 'For roses to all flowers, we need the whole. Add the roses and tulips to get 15 flowers.' },
        { tex: '6 : 15', text: 'Roses are named first, so 6 goes first and the whole, 15, goes second.' },
        { tex: '6 : 15 \\to 2 : 5', text: 'Divide both sides by 3 to simplify. Same garden, but the two ratios are different because the second number is different.' },
      ], answer: '2 : 3 \\text{ and } 2 : 5' },
    },
    {
      kind: 'example',
      head: 'Another way: simplify the parts first',
      body: 'A bowl has 4 apples and 6 pears. Find apples to all fruit, but shrink the parts BEFORE adding them.',
      steps: { steps: [
        { tex: '4 : 6 \\to 2 : 3', text: 'Simplify the groups first by dividing both by 2. The ratio 2 : 3 is the same comparison with smaller numbers.' },
        { tex: '2 + 3 = 5', text: 'Add the small parts to get the whole in small parts. Together they make 5 parts.' },
        { tex: '2 : 5', text: 'Apples are 2 of the 5 small parts, so the apples-to-whole ratio is 2 : 5.' },
        { tex: '4 : 10 \\to 2 : 5', text: 'Check against the long way. 4 apples out of 10 pieces simplifies to 2 : 5 as well, so both ways agree.' },
      ], answer: '2 : 5' },
    },
    {
      kind: 'protip',
      head: 'Underline the second word',
      body: 'Read the question and underline what comes after "to": is it another GROUP or the WHOLE? "Boys to girls" = part-to-part. "Boys to students" or "boys to the class" = part-to-whole — add first! That one underline prevents most mistakes.',
      compare: {
        cols: [
          { title: '"red to blue"', tex: '\\text{part} : \\text{part}', lines: ['Two groups', 'Do not add'], tone: 'accent' },
          { title: '"red to all"', tex: '\\text{part} : \\text{whole}', lines: ['Group vs total', 'Add first'], tone: 'ok' },
        ],
        note: 'The word after "to" tells you whether you need to add the parts up.',
      },
      why: 'The first word in the ratio is the group you care about. The second word tells you what you compare it with. If that is another group, use its number. If it is everyone, you have to add up all the groups.',
    },
    {
      kind: 'trap',
      head: 'Trap: skipping the addition',
      body: 'For "3 boys to 2 girls, what fraction are boys?", the answer is NOT 3/2. Add the parts first: 3 + 2 = 5, so boys are 3/5. If the question asks about the whole, the total, or a fraction, add before you answer.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '3 \\text{ boys} : 2 \\text{ total}', lines: ['Used the other group', 'More boys than people'], tone: 'bad' },
          { title: 'Right', tex: '3 \\text{ boys} : 5 \\text{ total}', lines: ['Added 3 + 2 first'], tone: 'ok' },
        ],
      },
      why: 'The boys are part of the whole group, so a fraction of boys can never be more than 1. The fraction 3/2 is bigger than 1, which would mean more boys than children. That is a quick clue that something went wrong.',
    },
    {
      kind: 'trap',
      head: 'Trap: treating a ratio number as a count',
      body: 'A 2:3 ratio does not mean there are exactly 2 and 3 things — there might be 20 and 30! Ratio numbers show the pattern, not the real counts. Only add ratio parts to find the whole IN PARTS: 2 + 3 = 5 parts.',
      why: 'A ratio is the shape of a comparison, like a recipe with no batch size. A class of 20 boys and 30 girls has the same 2 : 3 ratio as a class of 2 boys and 3 girls. Only the real total tells you how big each part is.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: find the girls',
      body: 'A class has boys to girls in the ratio 3:2, and 30 students in all. How many are girls?',
      steps: { steps: [
        { tex: '3 + 2 = 5 \\text{ parts}', text: 'The whole class is boys and girls together, so add the ratio numbers. That makes 5 equal parts.' },
        { tex: '30 \\div 5 = 6', text: 'The 5 parts share the 30 students equally, so divide. Each part is 6 students.' },
        { tex: '2 \\times 6 = 12', text: 'Girls are 2 of the parts and each part is 6 students, so multiply to get 12 girls.' },
        { tex: '3 \\times 6 = 18,\\ \\ 18 + 12 = 30', text: 'Check it. Boys are 3 × 6 = 18, and 18 boys plus 12 girls is 30 students, which matches.' },
      ], answer: '12 \\text{ girls}' },
    },
    {
      kind: 'summary',
      head: 'Part or whole? Check, then add',
      body: 'Part-to-part compares two groups; part-to-whole compares one group to the total. Build the whole by adding the parts first. Signal words like "all", "total", and "fraction" mean the whole is involved!',
      art: flow([
          { label: 'read what the second word names' },
          { label: 'another group? part to part' },
          { label: 'the total? add the parts first' },
          { label: 'then simplify' },
        ], { title: 'which kind of ratio is it?', caption: 'One question decides everything that follows.' }),
    },
  ],
  '6.RP-5': [
    {
      kind: 'objective',
      head: 'Percent: out of 100',
      body: 'Today you will crack percents — they are just "out of 100" in disguise. You will turn percents into decimals, find a percent OF a number, and use shortcuts like "50% means half". Discounts and game stats, here you come.',
      art: flow([{ label: 'Percent means per hundred', color: SKY }, { label: 'Turn it into a decimal', color: AMB }, { label: '"Of" means multiply', color: EMR }], { title: 'Percent, from words to numbers' }),
    },
    {
      kind: 'concept',
      head: 'Percent means per hundred',
      body: 'The word percent literally means "per hundred". 25% is 25 out of every 100 — the same as 25/100 or the decimal 0.25. If 25% of students walk to school, that\'s 25 out of every 100 students.',
      art: hundred(25, { title: '25% is 25 out of every 100', inLabel: '25 walk', outLabel: '75 do not', alt: 'A square of 100 small boxes with 25 of them filled in', caption: '100 students, one box each. 25 of them walk to school.' }),
      formula: { tex: '25\\% = \\frac{25}{100} = 0.25', note: 'Three ways to write the same amount. Use whichever is easiest to compute with.' },
      why: 'The "cent" in percent is the same as in "century", which is 100 years, and "cent" money, where 100 cents make a dollar. So 25 percent is 25 out of 100, just like 25 cents is 25 out of 100 cents in a dollar.',
    },
    {
      kind: 'concept',
      head: '"Of" means multiply',
      body: 'To find a percent OF a number, turn the percent into a decimal and multiply. Move the decimal point two places LEFT: 20% becomes 0.20. Then 20% of 45 is just 0.20 × 45.',
      formula: { tex: 'p\\% \\text{ of } n = \\dfrac{p}{100} \\times n', note: 'Turn the percent into a decimal first, then multiply.', parts: [{ sym: '\\tfrac{p}{100}', means: 'the percent written as a decimal', tone: 'accent' }, { sym: '\\text{of}', means: 'in a percent question always means multiply', tone: 'ok' }] },
      why: 'Take "half of 10". You get it by multiplying one half times 10, which is 5. A percent works the same way, because it is a fraction out of 100. So "20% of 45" means 20/100 times 45. Dividing by 100 is the same as moving the point two places left.',
    },
    {
      kind: 'concept',
      head: 'Know the friendly benchmarks',
      body: 'Some percents are instant: 100% is the whole thing, 50% is half, 25% is a quarter, and 10% moves the decimal one place left. Memorize these four and tons of problems become mental math.',
      formula: { tex: '50\\% = \\tfrac{1}{2} \\quad 25\\% = \\tfrac{1}{4} \\quad 10\\% = \\tfrac{1}{10}', note: 'A few benchmarks let you estimate almost anything in your head.', parts: [{ sym: '\\tfrac{1}{2}', means: 'half, so just halve the number', tone: 'accent' }, { sym: '\\tfrac{1}{10}', means: 'slide the decimal point one place left', tone: 'ok' }] },
      art: art('Four equal bars: 100 percent fully shaded, 50 percent half shaded, 25 percent a quarter shaded, and 10 percent one tenth shaded', text(W / 2, 30, 'How much of the bar is that?', { size: 14, fill: VIO }) + ([[100, 'the whole'], [50, 'half'], [25, 'a quarter'], [10, 'one tenth']] as [number, string][]).map(([p, name], i) => text(58, 71 + i * 48, `${p}%`, { size: 14, fill: AMB, anchor: 'end' }) + rect(70, 50 + i * 48, 220, 32, INK, 'none', 1.8, 4) + rect(70, 50 + i * 48, 2.2 * p, 32, AMB, `${AMB}77`, 2, 4) + text(302, 71 + i * 48, name, { size: 14, anchor: 'start' })).join(''), 'Every bar is the same size. Only the shaded part changes.'),
      table: {
        head: ['percent', 'fraction', 'shortcut'],
        rows: [['50%', '½', 'halve it'], ['25%', '¼', 'halve, halve again'], ['10%', '1/10', 'move the point one'], ['1%', '1/100', 'move the point two']],
        note: 'Almost every percent question can be built out of these four.',
      },
      why: 'Each benchmark is a fraction in disguise. 50 out of 100 is half, since 50 is half of 100. 25 out of 100 is a quarter, because four 25s make 100. And 10 out of 100 is one tenth, because ten 10s make 100.',
    },
    {
      kind: 'example',
      head: 'Easiest: 50% of 80',
      body: 'What is 50% of 80? Turn the percent into a fraction first.',
      steps: { steps: [
        { tex: '50\\% = \\tfrac{50}{100} = \\tfrac{1}{2}', text: 'Turn the percent into a fraction. 50 out of 100 is the same as one half, which is the friendliest benchmark.' },
        { tex: '\\tfrac{1}{2} \\text{ of } 80', text: 'The word "of" means multiply, so we need half of 80. Taking half of a number is easy.' },
        { tex: '80 \\div 2 = 40', text: 'Halving means dividing by 2. Half of 80 is 40, and 40 + 40 gives 80 back.' },
      ], answer: '40' },
    },
    {
      kind: 'example',
      head: 'Quick trick: 10% of 250',
      body: 'What is 10% of 250? Turn the percent into a fraction first.',
      art: strips([{ label: '100%', parts: 1, each: '250' }, { label: '10% each', parts: 10, each: '25', color: AMB, hot: 1 }], { title: 'Cut 250 into 10 equal parts', note: 'One part is 10%, and it is 25', alt: 'A bar of 250 above an equal bar cut into 10 parts of 25, with one part highlighted' }),
      steps: { steps: [
        { tex: '10\\% = \\tfrac{10}{100} = \\tfrac{1}{10}', text: 'Turn the percent into a fraction. 10 out of 100 simplifies to one tenth.' },
        { tex: '250 \\div 10', text: 'One tenth of a number means dividing it by 10. Dividing by 10 moves every digit one place to the right.' },
        { tex: '250 \\to 25.0', text: 'So the decimal point moves one place left, from 250 to 25.0. Check: ten groups of 25 make 250.' },
      ], answer: '25' },
    },
    {
      kind: 'example',
      head: 'Quarter power: 25% of 40',
      body: 'What is 25% of 40? Turn the percent into a fraction first.',
      steps: { steps: [
        { tex: '25\\% = \\tfrac{25}{100} = \\tfrac{1}{4}', text: 'Turn the percent into a fraction. Both 25 and 100 divide by 25, so 25 out of 100 is one quarter.' },
        { tex: '40 \\div 4', text: 'A quarter of a number means splitting it into 4 equal groups, so divide 40 by 4.' },
        { tex: '40 \\div 4 = 10', text: 'Each group is 10. Check: four groups of 10 make 40, so 25% of 40 is 10.' },
      ], answer: '10' },
    },
    {
      kind: 'example',
      head: 'Decimal method: 20% of 45',
      body: 'What is 20% of 45? Use the decimal method.',
      steps: { steps: [
        { tex: '20\\% = \\tfrac{20}{100} = 0.20', text: 'Turn the percent into a decimal by dividing by 100, which moves the point two places left. 20% becomes 0.20.' },
        { tex: '0.20 \\times 45', text: 'The word "of" means multiply, so multiply the decimal by 45.' },
        { tex: '0.2 \\times 45 = 45 \\div 5 = 9', text: 'To multiply by 0.2, remember 0.2 is one fifth, so divide 45 by 5. That equals 9.' },
        { tex: '9 < 45', text: 'Sense-check. 20% is a small slice of the whole, so the answer should be smaller than 45. Nine is, so it makes sense.' },
      ], answer: '9' },
    },
    {
      kind: 'example',
      head: 'Fraction to percent: 3/4',
      body: 'Write the fraction 3/4 as a percent. A percent is a number out of 100.',
      steps: { steps: [
        { tex: '\\tfrac{3}{4} = 3 \\div 4 = 0.75', text: 'A fraction bar means division. Dividing 3 by 4 turns the fraction into the decimal 0.75.' },
        { tex: '0.75 = \\tfrac{75}{100}', text: 'The decimal 0.75 means 75 hundredths. That is 75 out of every 100, which is exactly what a percent counts.' },
        { tex: '0.75 \\times 100 = 75', text: 'Multiply by 100 to read it as a percent. This moves the decimal point two places right.' },
      ], answer: '75\\%' },
    },
    {
      kind: 'example',
      head: 'Build from 10%: 30% of 60',
      body: 'What is 30% of 60? Start with the easy 10% and build up.',
      steps: { steps: [
        { tex: '10\\% \\text{ of } 60 = 6', text: 'Find the easy one first. 10% is one tenth, so move the point one place left, and 60 becomes 6.' },
        { tex: '30\\% = 3 \\times 10\\%', text: 'Thirty percent is three lots of 10 percent. So 30% of 60 is three groups of what we just found.' },
        { tex: '3 \\times 6 = 18', text: 'Multiply 6 by 3 to add up the three chunks, and you get 18.' },
        { tex: '0.30 \\times 60 = 18', text: 'Check with the decimal method. 0.30 times 60 is 18 as well, so both methods agree.' },
      ], answer: '18' },
    },
    {
      kind: 'example',
      head: 'Another way: use the fraction',
      body: 'Find 20% of 45 again, but this time skip the decimals and use a fraction.',
      steps: { steps: [
        { tex: '20\\% = \\tfrac{20}{100}', text: 'Write the percent as a fraction over 100, because "percent" means "out of 100".' },
        { tex: '\\tfrac{20}{100} = \\tfrac{1}{5}', text: 'Divide the top and bottom by 20 to simplify. 20 out of 100 is the same as one fifth.' },
        { tex: '45 \\div 5 = 9', text: 'One fifth of 45 means dividing 45 by 5, which gives 9.' },
        { tex: '0.20 \\times 45 = 9', text: 'Check with the decimal method. 0.20 times 45 is 9 as well, so both roads lead to the same place.' },
      ], answer: '9' },
    },
    {
      kind: 'protip',
      head: '10% is your master key',
      body: 'Almost any percent can be built from 10% chunks. 10% of 60 is 6, so 20% is 12, 30% is 18, and 5% is half a chunk — 3. Find 10% first, then stack the chunks you need.',
      table: {
        head: ['want', 'from 10%', 'of 60'],
        rows: [['5%', 'half of 10%', '3'], ['20%', 'double 10%', '12'], ['30%', 'triple 10%', '18'], ['15%', '10% + 5%', '9']],
        note: 'Find 10% once, then add and halve your way to anything else.',
      },
      why: 'Percents add up just like amounts do. 30 out of 100 is three groups of 10 out of 100, so 30% of anything is three groups of its 10%. In the same way, 5 is half of 10, so 5% is half of 10%.',
    },
    {
      kind: 'trap',
      head: 'Trap: multiplying by the raw percent',
      body: '20% of 45 is NOT 20 × 45 = 900. That is way too big! Turn the percent into a decimal first: 20% is 0.20. Since 20% is a small slice, the answer must be smaller than 45.',
      art: strips([{ label: '100%', parts: 1, each: '45' }, { label: '20% each', parts: 5, each: '9', color: AMB, hot: 1 }], { title: '20% of 45 is a small slice', note: '0.20 × 45 = 9', alt: 'A bar of 45 above an equal bar cut into 5 parts of 9, each part 20 percent, with one part highlighted' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '20 \\times 45 = 900', lines: ['Used 20, not 0.20', 'Absurdly big'], tone: 'bad' },
          { title: 'Right', tex: '0.20 \\times 45 = 9', lines: ['Percent to decimal first', 'Smaller than 45'], tone: 'ok' },
        ],
        note: 'A percent under 100 must make the number SMALLER. If it grew, you forgot to convert.',
      },
      why: 'The 20 in "20%" really means 20 out of 100, so it is a small piece of 1 whole. Using plain 20 means taking 20 whole copies of 45. A percent below 100 is less than the whole, so the answer must shrink.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: bigger percent',
      body: 'What is 45% of 80? Break 45% into friendly pieces.',
      steps: { steps: [
        { tex: '10\\% \\text{ of } 80 = 8', text: 'Start with the easy one. Move the decimal point one place left to find a tenth of 80.' },
        { tex: '40\\% = 4 \\times 8 = 32', text: 'Forty percent is four lots of 10%. Multiply 8 by 4 to get 32.' },
        { tex: '5\\% = 8 \\div 2 = 4', text: 'Five percent is half of 10%, because 5 is half of 10. Half of 8 is 4.' },
        { tex: '45\\% = 40\\% + 5\\%', text: 'Since 45 is 40 plus 5, the answer is the two pieces added together.' },
        { tex: '32 + 4 = 36', text: 'Add 32 and 4 to get 36. Check: 45% is a bit less than half, and half of 80 is 40, so 36 fits.' },
      ], answer: '36' },
    },
    { kind: 'summary', head: 'Percents, decoded', body: 'Percent means per hundred: 25% = 25/100 = 0.25. To find a percent OF a number, convert to a decimal and multiply. Use benchmarks — 50% is half, 25% is a quarter, 10% shifts the point — to make it mental math.' },
  ],
  '6.RP-6': [
    {
      kind: 'objective',
      head: 'Switch units with a rate',
      body: 'Today you will convert units — feet to inches, meters to centimeters, quarts to cups — using rates. Every conversion is just a ratio like "12 inches per 1 foot". Pick multiply or divide, and the units fall into place.',
      art: flow([{ label: 'Name the conversion rate', color: SKY }, { label: 'Decide multiply or divide', color: AMB }, { label: 'Sense-check the size', color: EMR }], { title: 'Converting units, every time' }),
    },
    {
      kind: 'concept',
      head: 'A conversion is a rate',
      body: 'Conversion facts are rates in disguise: 12 inches per 1 foot, 100 cm per 1 meter, 4 cups per 1 quart. Each one says how many small units fit inside one big unit.',
      formula: { tex: '1 \\text{ ft} = 12 \\text{ in}', note: 'Every conversion is a unit rate you happen to have memorized.', parts: [{ sym: '12', means: 'the number of inches in a single foot', tone: 'accent' }, { sym: '1 \\text{ ft}', means: 'one big unit, the very same length', tone: 'ok' }] },
      art: doubleLine(
        { label: 'feet', vals: [0, 1, 2, 3] },
        { label: 'inches', vals: [0, 12, 24, 36] },
        { title: '12 inches per foot', mark: 1, caption: 'Every 1 foot on top goes with 12 more inches below.' },
      ),
      why: 'A foot and 12 inches are the same length measured two ways, like one dollar and 100 pennies. Two feet is two copies of 12 inches, three feet is three copies, and so on. That steady "12 for every 1" is a unit rate.',
    },
    {
      kind: 'concept',
      head: 'Big unit → small unit: multiply',
      body: 'Going from a bigger unit to a smaller one means you\'ll have MORE of them, so multiply. One foot is 12 inches, so 3 feet is 3 × 12 = 36 inches. The length is the same, but it is cut into more pieces.',
      art: strips([{ label: '1 foot', parts: 1, each: '1 ft', color: EMR }, { label: '12 inches', parts: 12, each: '1', color: SKY }], { title: 'Same length, smaller pieces', alt: 'A bar for 1 foot above a bar of the same length cut into 12 inches', caption: 'The pieces are smaller, so it takes more of them.' }),
      compare: {
        cols: [
          { title: 'feet → inches', tex: '\\times 12', lines: ['Inches are smaller', 'So you need more'], tone: 'ok' },
          { title: 'inches → feet', tex: '\\div 12', lines: ['Feet are bigger', 'So you need fewer'], tone: 'accent' },
        ],
        note: 'Smaller unit means a BIGGER number. Picture the answer before you compute it.',
      },
      why: 'Imagine a ribbon 3 feet long. Cut it into inch pieces and you get lots of tiny pieces. Each foot gives 12 of them, so 3 feet gives 12 + 12 + 12 = 36 pieces. Repeating the same amount 3 times is multiplication.',
    },
    {
      kind: 'concept',
      head: 'Small unit → big unit: divide',
      body: 'Going from a smaller unit to a bigger one means FEWER of them, so divide. 48 inches becomes 48 ÷ 12 = 4 feet. Many small pieces bundle up into a few big ones.',
      art: strips([{ label: 'inches', parts: 4, each: '12 in', color: SKY }, { label: 'feet', parts: 4, each: '1 ft', color: EMR }], { title: '48 inches in bundles of 12', note: '48 ÷ 12 = 4 bundles, so 4 feet', alt: 'A 48 inch bar cut into 4 bundles of 12 inches, above an equal bar of 4 feet' }),
      formula: { tex: '\\text{big} = \\dfrac{\\text{small}}{\\text{rate}}', note: 'Bigger units need fewer of them, so the number must shrink.', parts: [{ sym: '\\text{rate}', means: 'how many small units make one big one', tone: 'accent' }, { sym: '\\div', means: 'because the answer should come out smaller', tone: 'ok' }] },
      why: 'Now go the other way. Take 48 inch pieces and bundle them into groups of 12, since 12 inches make a foot. The number of full bundles tells you how many feet you have. Counting how many groups of 12 fit into 48 is division.',
    },
    {
      kind: 'concept',
      head: 'Always sense-check the size',
      body: 'After converting, ask: should my number be bigger or smaller than what I started with? Inches are tiny, so 3 feet should give a BIGGER number of inches. If your number went the wrong way, switch the operation.',
      formula: { tex: '\\text{smaller units} \\implies \\text{bigger number}', note: 'Check the direction before you trust the arithmetic.', parts: [{ sym: '\\text{smaller unit}', means: 'takes more of them, so the count grows', tone: 'accent' }, { sym: '\\text{bigger unit}', means: 'takes fewer, so the count shrinks', tone: 'ok' }] },
      art: strips([{ label: '3 feet', parts: 3, each: '1 ft', color: EMR }, { label: '36 inches', parts: 36, color: SKY }], { title: 'One table, two rulers', alt: 'A bar cut into 3 feet above a bar of the same length cut into 36 inches', caption: 'Same length. The smaller unit gives the bigger number.' }),
      why: 'The length does not change, only the ruler does. If you measure with a shorter ruler, you need more of them to cover the same length. So a smaller unit always gives a bigger count, and a bigger unit gives a smaller count.',
    },
    {
      kind: 'example',
      head: 'Feet to inches: 3 feet',
      body: 'A table is 3 feet long. How many inches is that?',
      steps: { steps: [
        { tex: '1 \\text{ ft} = 12 \\text{ in}', text: 'Start with the conversion rate. There are 12 inches in every foot, and this is the fact we need.' },
        { tex: '\\text{inches are smaller}', text: 'Decide the direction. An inch is smaller than a foot, so we will count more inches than feet. That tells us to multiply.' },
        { tex: '3 \\times 12 = 36', text: 'Each of the 3 feet holds 12 inches, so 3 groups of 12 make 36.' },
        { tex: '36 > 3', text: 'Sense-check. We expected a bigger number because inches are smaller. 36 is bigger than 3, so the direction is right.' },
      ], answer: '36 \\text{ inches}' },
    },
    {
      kind: 'example',
      head: 'Inches to feet: 48 inches',
      body: 'A shelf is 48 inches long. How many feet is that?',
      steps: { steps: [
        { tex: '1 \\text{ ft} = 12 \\text{ in}', text: 'Start with the conversion rate. Every foot holds 12 inches, so 12 inches make one foot.' },
        { tex: '\\text{feet are bigger}', text: 'Decide the direction. A foot is a bigger unit than an inch, so we will have fewer feet than inches. That means divide.' },
        { tex: '48 \\div 12 = 4', text: 'Count how many groups of 12 inches fit in 48 inches. Since 12 × 4 = 48, the answer is 4.' },
        { tex: '4 < 48', text: 'Sense-check. Moving to a bigger unit should shrink the number. 4 is smaller than 48, so we divided correctly.' },
      ], answer: '4 \\text{ feet}' },
    },
    {
      kind: 'example',
      head: 'Quarts to cups: 2 quarts',
      body: 'A recipe needs 2 quarts of milk. How many cups is that?',
      steps: { steps: [
        { tex: '1 \\text{ qt} = 4 \\text{ cups}', text: 'Start with the conversion rate. One quart holds 4 cups.' },
        { tex: '\\text{cups are smaller}', text: 'A cup is smaller than a quart, so there will be more cups than quarts. Going to a smaller unit means multiply.' },
        { tex: '2 \\times 4 = 8', text: 'Each quart is 4 cups, and we have 2 quarts. Two groups of 4 make 8.' },
      ], answer: '8 \\text{ cups}' },
    },
    {
      kind: 'example',
      head: 'Feet to inches: 5 feet',
      body: 'A fence post is 5 feet tall. How many inches is that?',
      steps: { steps: [
        { tex: '1 \\text{ ft} = 12 \\text{ in}', text: 'Start with the rate. There are 12 inches in 1 foot.' },
        { tex: '\\text{to a smaller unit: } \\times', text: 'Inches are smaller than feet, so we expect a bigger number. That tells us to multiply by 12.' },
        { tex: '5 \\times 12 = 5 \\times 10 + 5 \\times 2', text: 'Split the 12 into 10 and 2 to make it easier. Multiply 5 by each part, then add them.' },
        { tex: '50 + 10 = 60', text: 'Five times 10 is 50, and 5 times 2 is 10. Add them to get 60.' },
      ], answer: '60 \\text{ inches}' },
    },
    {
      kind: 'example',
      head: 'Meters to cm: 3.5 meters',
      body: 'A rope is 3.5 meters long. How many centimeters is that?',
      steps: { steps: [
        { tex: '1 \\text{ m} = 100 \\text{ cm}', text: 'Start with the rate. Metric units use powers of ten, and a meter holds 100 centimeters.' },
        { tex: '\\text{cm are smaller}', text: 'A centimeter is smaller than a meter, so we expect a bigger number. Multiply by 100.' },
        { tex: '3.5 \\times 100 = 350', text: 'Multiplying by 100 slides the decimal point two places right, so 3.5 becomes 350.' },
      ], answer: '350 \\text{ cm}' },
    },
    {
      kind: 'example',
      head: 'Cups to quarts: 12 cups',
      body: 'A pot holds 12 cups of soup. How many quarts is that?',
      steps: { steps: [
        { tex: '4 \\text{ cups} = 1 \\text{ qt}', text: 'Start with the rate. Every 4 cups make up one quart.' },
        { tex: '\\text{quarts are bigger}', text: 'A quart is bigger than a cup, so we will end up with fewer quarts than cups. Going to a bigger unit means divide.' },
        { tex: '12 \\div 4 = 3', text: 'Count how many groups of 4 cups fit into 12 cups. Because 4 × 3 = 12, the answer is 3.' },
      ], answer: '3 \\text{ quarts}' },
    },
    {
      kind: 'example',
      head: 'Another way: split the number',
      body: 'Change 3.5 meters to centimeters (1 m = 100 cm). Instead of multiplying the decimal, split it into easy pieces.',
      steps: { steps: [
        { tex: '3.5 = 3 + 0.5', text: 'Split the length into a whole part and a half. Each piece is easy to convert on its own.' },
        { tex: '3 \\text{ m} = 300 \\text{ cm}', text: 'Three meters is 3 groups of 100 centimeters, which is 300.' },
        { tex: '0.5 \\text{ m} = 50 \\text{ cm}', text: 'Half a meter is half of 100 centimeters, which is 50. A half takes half of the rate.' },
        { tex: '300 + 50 = 350', text: 'Add the two pieces back together. This matches 3.5 × 100 = 350, so both ways agree.' },
      ], answer: '350 \\text{ cm}' },
    },
    {
      kind: 'protip',
      head: 'Say the rate out loud first',
      body: 'Before touching numbers, say the conversion as a sentence: "12 inches PER foot." Then ask which unit you are heading toward — smaller means multiply, bigger means divide. Two seconds of talking saves the whole problem.',
      why: 'Saying the sentence makes you name both units and how they connect. Then you can tell which one is the small piece and which one is the big piece. That tells you at once whether the count should grow or shrink.',
    },
    {
      kind: 'trap',
      head: 'Trap: multiplying both directions',
      body: 'Some students multiply no matter what. But 48 × 12 = 576, and a 48-inch shelf is not 576 feet long! Going to a BIGGER unit needs division: 48 ÷ 12 = 4 feet. Always ask whether the number should grow or shrink.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '48 \\text{ in} \\times 12', lines: ['576 feet', 'Longer than a football field'], tone: 'bad' },
          { title: 'Right', tex: '48 \\text{ in} \\div 12', lines: ['4 feet', 'A normal shelf'], tone: 'ok' },
        ],
        note: 'Sense-check the size. If the answer is silly, you went the wrong way.',
      },
      why: 'A foot is longer than an inch, so you cannot have more feet than inches for the same length. If your answer has more feet than you started with inches, the number went the wrong way and you should divide instead.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: yards to inches',
      body: 'How many inches are in 2 yards? You are told that 1 yard = 36 inches.',
      steps: { steps: [
        { tex: '1 \\text{ yd} = 36 \\text{ in}', text: 'Write down the conversion rate from the problem. One yard is the same length as 36 inches.' },
        { tex: '\\text{inches are smaller}', text: 'An inch is much smaller than a yard, so the answer should be a bigger number. That means we multiply.' },
        { tex: '2 \\times 36 = 72', text: 'Each of the 2 yards is 36 inches, so add 36 + 36, or multiply 2 by 36. Both give 72.' },
        { tex: '36 \\div 12 = 3 \\text{ ft}', text: 'Check with feet. One yard is 3 feet, which is 36 inches, so 2 yards is 6 feet, and 6 × 12 is 72 inches too.' },
      ], answer: '72 \\text{ inches}' },
    },
    {
      kind: 'summary',
      head: 'Rates run the conversion',
      body: 'Every conversion is a rate like 12 inches per 1 foot. Heading to a smaller unit? Multiply. Heading to a bigger unit? Divide. Finish with a sense-check: did the number move in the direction it should?',
      art: flow([
          { label: 'write the rate you know' },
          { label: 'to a smaller unit? multiply' },
          { label: 'to a bigger unit? divide' },
          { label: 'sense-check the size' },
        ], { title: 'the conversion routine', caption: 'The last step catches almost every mistake.' }),
    },
  ],
  '6.RP-7': [
    {
      kind: 'objective',
      head: 'Percents in the real world',
      body: 'Today you will use percents where they actually live: tips at restaurants, tax at the store, and discounts on sale tags. You will find a percent of a number fast, then decide — add it on, or take it off?',
      art: flow([{ label: 'Find the percent amount', color: SKY }, { label: 'Discount subtracts, tax adds', color: AMB }, { label: 'Answer what was asked', color: EMR }], { title: 'Sale prices, tips and tax' }),
    },
    {
      kind: 'concept',
      head: 'Percent of a number, refreshed',
      body: 'A percent is a fraction out of 100, so 25% is 25/100, or one quarter. To find a percent of a number, slide the decimal point two places left, then multiply: 0.25 × 80 = 20.',
      formula: { tex: 'p\\% \\text{ of } n = \\dfrac{p}{100} \\times n', note: 'The same rule as always: decimal first, then multiply.', parts: [{ sym: '\\tfrac{p}{100}', means: 'the percent written as a decimal', tone: 'accent' }, { sym: 'n', means: 'the amount you are taking a share of', tone: 'ok' }] },
      art: strips([{ label: '100%', parts: 1, each: '80' }, { label: '25% each', parts: 4, each: '20', color: AMB, hot: 1 }], { title: '25% of 80 is 20', alt: 'A bar of 80 above an equal bar cut into 4 parts of 20, each part 25 percent, with one part highlighted', caption: '25% is one quarter, and a quarter of 80 is 20.' }),
      why: 'Cut something into 100 equal slices. A percent counts how many slices you take, so 25% takes 25 slices out of 100. If the whole thing is 80, each slice is 80 ÷ 100, and 25 slices make 25/100 of 80, which is 20.',
    },
    {
      kind: 'concept',
      head: 'Build percents from 10% and 5%',
      body: 'For percents like 15%, use chunks. 10% of 60 is 6. Then 5% is half of that, which is 3. Add them: 15% of 60 is 6 + 3 = 9.',
      formula: { tex: '15\\% = 10\\% + 5\\%', note: 'Ten percent is free; five percent is half of it; everything else is addition.', parts: [{ sym: '10\\%', means: 'slide the decimal point one place left', tone: 'accent' }, { sym: '5\\%', means: 'half of the ten percent you just found', tone: 'ok' }] },
      art: strips([{ label: '10% each', parts: 10, each: '6', color: SKY, hot: 1, hotColor: AMB }, { label: '5% each', parts: 20, each: '3', color: SKY, hot: 1, hotColor: ROSE }], { title: 'The whole bar is 60', note: '10% + 5% = 15%, so 6 + 3 = 9', alt: 'A bar of 60 cut into 10 parts of 6 with one highlighted, above an equal bar cut into 20 parts of 3 with one highlighted', caption: 'A 5% chunk is half as wide as a 10% chunk.' }),
      table: {
        head: ['want', 'built from', 'of 60'],
        rows: [['10%', 'slide the point', '6'], ['5%', 'half of 10%', '3'], ['15%', '10% + 5%', '9'], ['20%', '10% doubled', '12']],
        mark: 2,
        note: 'Two building blocks — 10% and 5% — cover almost every tip and discount you will meet.',
      },
      why: 'Percents add the same way slices of a pizza add. If you take 10 slices out of 100 and then 5 more slices, you have taken 15 slices altogether. So the amount for 15% is just the amount for 10% plus the amount for 5%.',
    },
    {
      kind: 'concept',
      head: 'Discount subtracts, tax and tip add',
      body: 'A discount like "30% off" comes OFF the price, so subtract it. Tax and tips go on top, so add them. The percent math is the same. The story tells you whether the price goes down or up.',
      formula: { tex: '\\text{final} = n \\pm (\\text{percent of } n)', note: 'Find the percent amount, then decide which way it goes.', parts: [{ sym: '-', means: 'a discount comes off the original price', tone: 'accent' }, { sym: '+', means: 'tax and tips go on top of it', tone: 'ok' }] },
      art: doubleLine({ label: 'price', vals: [0, 10, 20, 30, 40] }, { label: 'you pay', vals: [0, 7, 14, 21, 28] }, { title: '30% off means you pay 70%', mark: 1, caption: 'For every $10 on the tag, you pay $7.' }),
      compare: {
        cols: [
          { title: 'Discount', tex: '100\\% - 30\\% = 70\\%', lines: ['You pay LESS', 'Multiply by 0.70'], tone: 'accent' },
          { title: 'Tax or tip', tex: '100\\% + 8\\% = 108\\%', lines: ['You pay MORE', 'Multiply by 1.08'], tone: 'warn' },
        ],
        note: 'Both start from the 100% you already have — one takes away, one adds on.',
      },
      why: 'The original price is your 100%. A discount takes some of that money away, so you pay 100% minus the discount, which is less. Tax and tips are extra money on top of the price, so you pay 100% plus the extra, which is more.',
    },
    {
      kind: 'example',
      head: 'Straight percent: 25% of 80',
      body: 'What is 25% of 80? Turn the percent into a fraction first.',
      steps: { steps: [
        { tex: '25\\% = \\tfrac{25}{100} = \\tfrac{1}{4}', text: 'Write the percent as a fraction. 25 out of 100 simplifies to one quarter, which is a friendly benchmark.' },
        { tex: '\\tfrac{1}{4} \\text{ of } 80', text: 'The word "of" means multiply, so we need a quarter of 80. A quarter means splitting into 4 equal groups.' },
        { tex: '80 \\div 4 = 20', text: 'Divide 80 by 4 to get one group, which is 20.' },
        { tex: '0.25 \\times 80 = 20', text: 'Check with the decimal way. 0.25 times 80 is 20 too, so both methods agree.' },
      ], answer: '20' },
    },
    {
      kind: 'example',
      head: 'Find the percent: $60 down to $48',
      body: 'A game drops from $60 to $48. What percent is taken off? This time the percent is the missing number.',
      steps: { steps: [
        { tex: '60 - 48 = 12', text: 'Find the change first. The price fell by $12, and that is the part we want to describe as a percent.' },
        { tex: '\\tfrac{12}{60} = \\tfrac{1}{5}', text: 'Write the part over the whole. A percent change is always measured from the ORIGINAL price, so 60 goes on the bottom.' },
        { tex: '\\tfrac{1}{5} = \\tfrac{20}{100} = 20\\%', text: 'Percent means out of 100, so multiply the top and bottom by 20 to get 100 on the bottom.' },
        { tex: '0.20 \\times 60 = 12', text: 'Check by going forward. Twenty percent of $60 is $12, which is exactly how much the price dropped.' },
      ], answer: '20\\% \\text{ off}' },
    },
    {
      kind: 'example',
      head: 'Chunks: 15% of 60',
      body: 'What is 15% of 60? Split 15% into 10% and 5%.',
      steps: { steps: [
        { tex: '10\\% \\text{ of } 60 = 6', text: 'Find 10% first by sliding the decimal point one place left. One tenth of 60 is 6.' },
        { tex: '5\\% = \\tfrac{1}{2} \\times 10\\%', text: 'Five percent is half of ten percent, because 5 is half of 10. So we only need half of the chunk we just found.' },
        { tex: '6 \\div 2 = 3', text: 'Half of 6 is 3, so 5% of 60 is 3.' },
        { tex: '15\\% = 10\\% + 5\\%', text: 'Since 15 is 10 plus 5, the amounts add up too. Put the two chunks together.' },
        { tex: '6 + 3 = 9', text: 'Add 6 and 3 to get 9. Check: 15% is a bit more than 10%, and 9 is a bit more than 6.' },
      ], answer: '9' },
    },
    {
      kind: 'example',
      head: 'Find the whole: 30% of it is 12',
      body: '12 is 30% of what number? Now the part and the percent are known, and the whole is the missing number.',
      steps: { steps: [
        { tex: '30\\% \\to 12', text: 'Write down what you know. The 12 is only a part, so the whole number must be bigger than 12.' },
        { tex: '10\\% \\to 12 \\div 3 = 4', text: 'Thirty percent is three blocks of 10%, so divide 12 by 3 to find what one block is worth.' },
        { tex: '100\\% \\to 4 \\times 10 = 40', text: 'The whole is 100%, which is ten blocks of 10%. Ten blocks of 4 make 40.' },
        { tex: '0.30 \\times 40 = 12', text: 'Check by going forward. Thirty percent of 40 is 12, which matches the number in the question.' },
      ], answer: '40' },
    },
    {
      kind: 'example',
      head: 'Discount: $40 shirt, 30% off',
      body: 'A $40 shirt is on sale for 30% off. What is the sale price?',
      art: strips([{ label: 'price', parts: 1, each: '$40' }, { label: '10% each', parts: 10, each: '$4', color: EMR, hot: 3 }], { title: 'Ten blocks of $4', note: '3 blocks off, 7 blocks to pay', alt: 'A bar of 40 dollars above an equal bar cut into 10 blocks of 4 dollars. 3 blocks are highlighted as the discount and 7 are left to pay.', caption: 'The 3 highlighted blocks are the $12 you save. The green blocks are the $28 you pay.' }),
      steps: { steps: [
        { tex: '10\\% \\text{ of } 40 = 4', text: 'Find the easy block first. Ten percent is one tenth, and one tenth of $40 is $4.' },
        { tex: '30\\% = 3 \\times 4 = 12', text: 'Thirty percent is three blocks of 10%, so multiply 4 by 3. That is the money taken OFF the price.' },
        { tex: '40 - 12', text: 'A discount means you pay less, so subtract the discount from the original price. The question asks for the sale price, not the savings.' },
        { tex: '40 - 12 = 28', text: 'Forty minus 12 is 28. Check: you pay 70% of $40, and 0.70 × 40 = 28, so it matches.' },
      ], answer: '\\$28' },
    },
    {
      kind: 'example',
      head: 'Tip: 20% on a $35 meal',
      body: 'A meal costs $35 and you want to leave a 20% tip. How much do you pay in total?',
      art: boxRows([{ label: 'meal', boxes: 5, each: '$7', color: SKY, end: '= $35' }, { label: 'tip', boxes: 1, each: '$7', color: EMR, end: '= $7' }], { title: '20% is one fifth', note: '$35 + $7 = $42 in total', alt: 'A meal bar of 5 boxes of 7 dollars, which is 35 dollars, above a tip bar of 1 box of 7 dollars', caption: 'Cut the bill into five equal parts. The tip is the size of one part.' }),
      steps: { steps: [
        { tex: '10\\% \\text{ of } 35 = 3.50', text: 'Find 10% by sliding the decimal point one place left. One tenth of $35 is $3.50.' },
        { tex: '20\\% = 2 \\times 3.50 = 7', text: 'Twenty percent is two blocks of 10%, so double $3.50. The tip is $7.' },
        { tex: '35 + 7', text: 'A tip is extra money on top of the bill, so we add it to the meal price instead of taking it away.' },
        { tex: '35 + 7 = 42', text: 'Thirty-five plus 7 is 42. Check: 20% is one fifth, and 35 ÷ 5 = 7, so the tip is right.' },
      ], answer: '\\$42' },
    },
    {
      kind: 'example',
      head: 'Another way: pay the leftover percent',
      body: 'A $40 shirt is 30% off. Find the price in ONE step by working out what percent you still pay.',
      steps: { steps: [
        { tex: '100\\% - 30\\% = 70\\%', text: 'The full price is 100%. The discount takes off 30%, so you still pay the leftover 70%.' },
        { tex: '70\\% = 0.70', text: 'Turn 70% into a decimal by moving the point two places left, so it can be multiplied.' },
        { tex: '0.70 \\times 40 = 28', text: 'The word "of" means multiply, so you pay 70% of 40. That is 7 tenths of 40, or 7 × 4 = 28.' },
        { tex: '40 - 12 = 28', text: 'Check against the other way: 30% of 40 is 12, and 40 − 12 is 28. Both ways agree.' },
      ], answer: '\\$28' },
    },
    {
      kind: 'protip',
      head: 'Ask: up or down?',
      body: 'Before computing, decide which way the price moves. "Off", "discount", "sale" → price goes DOWN. "Tax", "tip", "increase" → price goes UP. Write a little arrow next to the problem so you don\'t forget at the end.',
      why: 'Finding the percent amount is the same job each time, so the only thing that changes the answer is the direction. Deciding on an arrow before you start also gives you a way to check at the end whether your answer is bigger or smaller than the price.',
    },
    {
      kind: 'trap',
      head: 'Trap: stopping at the percent amount',
      body: 'For the $40 shirt at 30% off, $12 is NOT the answer. That is only the discount! The question asks for the sale price: $40 − $12 = $28. Always re-read the question before you stop.',
      art: art('A 40 dollar bar split into 28 dollars you pay and 12 dollars off', text(W / 2, 30, 'The $40 price tag', { size: 14, fill: VIO }) + rect(30, 92, 238, 60, EMR, `${EMR}44`, 2.4, 4) + rect(268, 92, 102, 60, ROSE, `${ROSE}44`, 2.4, 4) + text(149, 128, '$28', { size: 22, fill: EMR }) + text(319, 128, '$12', { size: 22, fill: ROSE }) + text(149, 178, 'what you pay', { size: 14, fill: EMR }) + text(319, 178, 'the discount', { size: 14, fill: ROSE }), 'The sale price is the part that is left.'),
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\$12', lines: ['That is the discount', 'Not the price'], tone: 'bad' },
          { title: 'Right', tex: '\\$40 - \\$12 = \\$28', lines: ['Finish the sentence', 'That is what you pay'], tone: 'ok' },
        ],
      },
      why: 'The $12 is only the middle of the problem. It tells you how much you save, not how much you pay. If the shirt cost $40 and you walked to the cashier with $12, you would not have enough money to buy it.',
    },
    {
      kind: 'trap',
      head: 'Trap: subtracting when you should add',
      body: '"% off" means subtract, but "% tax" and "% tip" mean ADD. Kids who subtract tax get a store that pays THEM — nice try! Match the operation to the story before you finish.',
      why: 'Tax and tips are extra money that you give to somebody on top of the price. Extra money makes the total go up. If your final answer is smaller than the price, you took money away when you should have added it.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: sale then tax',
      body: 'A $50 game is 20% off, and then 10% tax is added to the sale price. What is the final price?',
      steps: { steps: [
        { tex: '100\\% - 20\\% = 80\\%', text: 'Do the discount first. A 20% discount means you still pay 80% of the price.' },
        { tex: '0.80 \\times 50 = 40', text: 'Turn 80% into 0.80 and multiply by 50. This gives the sale price of $40.' },
        { tex: '10\\% \\text{ of } 40 = 4', text: 'Tax is figured on the sale price, not the old one. Ten percent is one tenth, and one tenth of $40 is $4.' },
        { tex: '40 + 4', text: 'Tax goes on top of the price, so add the $4 instead of taking it away.' },
        { tex: '40 + 4 = 44', text: 'Forty plus 4 is 44. Check: paying 110% of $40 is 1.10 × 40 = $44, so it matches.' },
      ], answer: '\\$44' },
    },
    { kind: 'summary', head: 'Percent power, applied', body: 'Convert the percent to a decimal (point two places left) and multiply — or build it from 10% chunks. Discounts subtract from the price; tax and tips add on. And always finish the problem: give the final price, not just the percent amount.' },
  ],
  '6.RP-8': [
    {
      kind: 'objective',
      head: 'Speed, prices & the better deal',
      body: 'Today you will compute speeds, unit prices, and — the superpower — which deal is actually cheaper. Stores count on people not checking the price per pound. After today, they can\'t fool you.',
      art: flow([{ label: 'Divide to get "per one"', color: SKY }, { label: 'Label the unit', color: AMB }, { label: 'Compare like with like', color: EMR }], { title: 'Which deal actually wins' }),
    },
    {
      kind: 'concept',
      head: 'Unit rate = amount per 1',
      body: 'A unit rate is the amount for one: miles per 1 hour, dollars per 1 pound, cost per 1 cookie. If 12 cookies cost $6, the unit price is what a single cookie costs.',
      formula: { tex: '\\text{unit rate} = \\dfrac{\\text{total}}{\\text{how many units}}', note: 'Divide, then label — an unlabeled rate answers nothing.', parts: [{ sym: '\\text{total}', means: 'the whole amount before splitting', tone: 'accent' }, { sym: '\\text{units}', means: 'the count named after the word "per"', tone: 'ok' }] },
      art: strips([{ label: 'price', parts: 1, each: '$6' }, { label: 'cookies', parts: 12, each: '1', color: AMB, hot: 1 }], { title: '$6 shared by 12 cookies', note: '1 cookie costs 50¢', alt: 'A bar for 6 dollars above an equal bar cut into 12 boxes, one for each cookie. One box is highlighted, and it costs 50 cents.', caption: 'Split $6 into 12 equal parts. One part is 50¢.' }),
      why: 'A big pack and a small pack are hard to compare, like comparing a tall glass of juice with a short one. When you go down to "for one", every deal is measured with the same ruler. Then the smaller or bigger number tells you at once which is better.',
    },
    {
      kind: 'concept',
      head: 'Divide total by units',
      body: 'To find a unit rate, divide the total by the number of units. For 180 miles in 3 hours, 180 ÷ 3 = 60 miles per hour. The unit after "per" (hours) is the one you divide by.',
      formula: { tex: '\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}', note: 'Speed is the most familiar unit rate there is.', parts: [{ sym: '\\text{distance}', means: 'how far you traveled altogether', tone: 'accent' }, { sym: '\\text{time}', means: 'how long it took, giving distance per hour', tone: 'ok' }] },
      art: strips([{ label: 'trip', parts: 1, each: '180 miles' }, { label: 'hours', parts: 3, each: '60 miles', color: AMB, hot: 1 }], { title: '180 miles shared over 3 hours', note: '1 hour is 60 miles', alt: 'A bar of 180 miles above an equal bar cut into 3 hours of 60 miles each, with one hour highlighted' }),
      why: 'If you drive at the same speed, every hour covers the same distance. So the trip is made of equal hour-sized pieces of road. Splitting the total distance into that many equal pieces shows how long one piece is, and that is the speed.',
    },
    {
      kind: 'concept',
      head: 'Compare deals with unit prices',
      body: 'To pick the better deal, find the unit price of EACH one, then choose the smaller. You cannot compare "12 for $6" and "8 for $4.80" directly. But 50¢ each against 60¢ each is easy.',
      formula: { tex: '\\text{price per one} = \\dfrac{\\text{cost}}{\\text{count}}', note: 'Totals cannot be compared when the sizes differ. Price per one always can.', parts: [{ sym: '\\text{cost}', means: 'what you pay for the whole pack', tone: 'accent' }, { sym: '\\text{count}', means: 'how many items are in it', tone: 'ok' }] },
      art: priceBars([{ deal: '12 cookies for $6', cents: 50, color: EMR }, { deal: '8 cookies for $4.80', cents: 60, color: ROSE }], { title: 'Price for one cookie', alt: 'Two bars. 12 cookies for 6 dollars is 50 cents each. 8 cookies for 4 dollars 80 is 60 cents each, a longer bar.', caption: 'The shorter bar is the better deal.' }),
      table: {
        head: ['deal', 'math', 'per item'],
        rows: [['12 for $6', '6 ÷ 12', '$0.50'], ['8 for $4.80', '4.80 ÷ 8', '$0.60']],
        mark: 0,
        note: 'The 12-pack costs more in total but less per cookie, so it is the better deal.',
      },
      why: 'A smaller total does not mean cheaper, because you might be getting far less. A fair test is how much you pay for the SAME amount, one pound or one cookie. The deal with the lower price for one is cheaper no matter how big the pack is.',
    },
    {
      kind: 'example',
      head: 'Speed: 180 miles in 3 hours',
      body: 'A bus drives 180 miles in 3 hours. What is its speed in miles per hour?',
      steps: { steps: [
        { tex: '\\text{miles per hour}', text: 'Speed is "miles per hour". The word after "per" is hours, so the miles are on top and the hours go underneath.' },
        { tex: '180 \\div 3', text: 'Divide the total distance by the hours. This splits the trip into 3 equal one-hour pieces.' },
        { tex: '18 \\div 3 = 6,\\ \\ 180 \\div 3 = 60', text: 'Use a basic fact: 18 divided by 3 is 6, so 180 divided by 3 is 60. One hour covers 60 miles.' },
        { tex: '60 \\times 3 = 180', text: 'Check by multiplying back. Three hours at 60 miles an hour is 180 miles, the whole trip.' },
      ], answer: '60 \\text{ mph}' },
    },
    {
      kind: 'example',
      head: 'Speed: 240 miles in 4 hours',
      body: 'A train goes 240 miles in 4 hours. What is its speed?',
      steps: { steps: [
        { tex: '\\text{miles} \\div \\text{hours}', text: 'Speed is miles per hour, so divide the distance by the time. The miles go on top.' },
        { tex: '240 \\div 4', text: 'Put in the numbers. This splits the 240 miles into 4 equal hours.' },
        { tex: '24 \\div 4 = 6,\\ \\ 240 \\div 4 = 60', text: 'Use the basic fact 24 ÷ 4 = 6, and a zero on the end gives 60. So each hour covers 60 miles.' },
      ], answer: '60 \\text{ mph}' },
    },
    {
      kind: 'example',
      head: 'Unit price: 12 cookies for $6',
      body: 'A bakery sells 12 cookies for $6. How much does ONE cookie cost?',
      art: COOKIES,
      steps: { steps: [
        { tex: '\\$6 \\div 12', text: 'We want the cost for ONE cookie, so divide the money by the number of cookies.' },
        { tex: '6 < 12', text: 'Think before you divide. There is less than a dollar for each cookie, so the answer must be less than 1.' },
        { tex: '6 \\div 12 = \\tfrac{6}{12} = \\tfrac12 = 0.50', text: 'Six twelfths simplifies to one half, and half a dollar is $0.50. Check: 12 × $0.50 = $6.' },
      ], answer: '\\$0.50 \\text{ per cookie}' },
    },
    {
      kind: 'example',
      head: 'Unit price: 8 oranges for $4',
      body: 'A bag of 8 oranges costs $4. What does ONE orange cost?',
      steps: { steps: [
        { tex: '\\$4 \\div 8', text: 'We want the price of ONE orange, so divide the total cost by the number of oranges.' },
        { tex: '\\tfrac{4}{8} = \\tfrac{1}{2}', text: 'Four eighths is the same as one half, since 4 goes into both numbers twice.' },
        { tex: '\\tfrac12 \\text{ dollar} = 0.50', text: 'Half a dollar is fifty cents. Check: 8 oranges at $0.50 each is $4.' },
      ], answer: '\\$0.50 \\text{ per orange}' },
    },
    {
      kind: 'example',
      head: 'Better deal: apples by the pound',
      body: 'Deal A: 4 lbs of apples for $10. Deal B: 6 lbs for $12. Which is cheaper per pound?',
      steps: { steps: [
        { tex: '\\$10 \\div 4 = \\$2.50', text: 'Find Deal A\'s price for ONE pound by dividing the cost by the pounds. Ten dollars shared over 4 pounds is $2.50 a pound.' },
        { tex: '\\$12 \\div 6 = \\$2.00', text: 'Do the same for Deal B. Twelve dollars shared over 6 pounds is $2.00 a pound.' },
        { tex: '2.00 < 2.50', text: 'Now both are priced per pound, so we can compare them fairly. The smaller price per pound is the cheaper deal.' },
        { tex: '\\text{Deal B}', text: 'Deal B costs less for each pound. It also gives you more apples, so it is the better buy.' },
      ], answer: '\\text{Deal B: \\$2.00 per lb}' },
    },
    {
      kind: 'example',
      head: 'Better deal: juice boxes',
      body: 'Deal A: 5 boxes for $5. Deal B: 8 boxes for $6. Which one is the better buy?',
      steps: { steps: [
        { tex: '\\$5 \\div 5 = \\$1.00', text: 'Find the price per box for Deal A by dividing the cost by the number of boxes. That is $1.00 a box.' },
        { tex: '\\$6 \\div 8 = \\$0.75', text: 'Do the same for Deal B. Six dollars over 8 boxes is three quarters of a dollar, so $0.75 a box.' },
        { tex: '0.75 < 1.00', text: 'Compare the prices for ONE box. Lower is better, because you pay less money for the same box of juice.' },
        { tex: '8 \\times 0.75 = 6', text: 'Check Deal B. Eight boxes at $0.75 each is $6, which matches the price on the sign.' },
      ], answer: '\\text{Deal B: \\$0.75 per box}' },
    },
    {
      kind: 'example',
      head: 'Another way: compare per dollar',
      body: 'Which is the better buy: 6 pens for $3 or 8 pens for $5? Instead of price per pen, find pens per dollar.',
      steps: { steps: [
        { tex: '6 \\div 3 = 2', text: 'For the first deal, divide the pens by the dollars. You get 2 pens for each dollar spent.' },
        { tex: '8 \\div 5 = 1.6', text: 'For the second deal, divide the pens by the dollars. You get 1.6 pens for each dollar spent.' },
        { tex: '2 > 1.6', text: 'This time MORE is better, because we want the most pens for each dollar. Two beats 1.6.' },
        { tex: '3 \\div 6 = 0.50,\\ \\ 5 \\div 8 = 0.625', text: 'Check with price per pen. 50 cents is less than about 63 cents, so the first deal is better that way too.' },
      ], answer: '\\text{6 pens for \\$3}' },
    },
    {
      kind: 'protip',
      head: 'Label every unit rate',
      body: 'Always write the unit next to your answer: $2.50/lb, 60 mph, $0.75 per box. Labels stop you from comparing dollars-per-pound to pounds-per-dollar by accident. A number without a label is a guess; a number with a label is an answer.',
      why: 'A number like 2 can mean 2 dollars for each pound or 2 pounds for each dollar, and those are opposite deals. The label tells you which one it is and whether a bigger number is good or bad.',
    },
    {
      kind: 'trap',
      head: 'Trap: judging deals by the total',
      body: '"$4 is less than $6, so the $4 deal is better." Not so fast! The $6 deal gives you more cookies. Per cookie, 12 for $6 is $0.50 each, but 7 for $4 is about $0.57 each. Compare unit prices, not totals.',
      art: priceBars([{ deal: '12 cookies for $6', cents: 50, color: EMR }, { deal: '7 cookies for $4', cents: 57, about: true, color: ROSE }], { title: 'Price for one cookie', alt: 'Two bars. 12 cookies for 6 dollars is 50 cents each. 7 cookies for 4 dollars is about 57 cents each, a longer bar.', caption: 'Four dollars looks cheaper than six, but each cookie costs more.' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\$4 < \\$6', lines: ['Cheaper to buy', 'But fewer cookies'], tone: 'bad' },
          { title: 'Right', tex: '\\$0.50 < \\$0.57', lines: ['Compare per cookie', 'Bigger pack is better value'], tone: 'ok' },
        ],
      },
      why: 'The total price depends on how much you take home, not on how good the deal is. If you buy twice as many cookies, you pay about twice as much, and that does not make the deal worse. Per cookie is the only fair way to compare.',
    },
    {
      kind: 'trap',
      head: 'Trap: flipping the division',
      body: 'A "mph" answer means miles go ON TOP: miles ÷ hours. Computing 3 ÷ 180 gives a tiny nonsense speed. Match the order of the units in the answer — the first-named unit is the one you divide.',
      why: 'The word "per" splits a rate into a top part and a bottom part. In miles per hour, miles is on top and hours is on the bottom. Switching them gives hours per mile, which is a real rate but one that answers a different question.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: how much cheaper',
      body: 'Store A sells 4 bars for $6. Store B sells 6 bars for $6. How much cheaper per bar is Store B?',
      steps: { steps: [
        { tex: '\\$6 \\div 4 = \\$1.50', text: 'Find Store A\'s price for ONE bar by dividing the cost by the bars. $6 shared over 4 bars is $1.50 a bar.' },
        { tex: '\\$6 \\div 6 = \\$1.00', text: 'Do the same for Store B. $6 shared over 6 bars is $1.00 a bar.' },
        { tex: '1.50 - 1.00', text: 'The question asks how much cheaper, which means how far apart the prices are. To find a gap, subtract the smaller from the bigger.' },
        { tex: '1.50 - 1.00 = 0.50', text: 'The gap is $0.50. Check: 6 bars at the Store A price would cost $9, which is $3 more, and $3 ÷ 6 = $0.50 a bar.' },
      ], answer: '\\$0.50 \\text{ cheaper per bar}' },
    },
    {
      kind: 'summary',
      head: 'Divide, label, compare',
      body: 'Unit rate = total ÷ number of units, with the "per" unit on the bottom. Label every answer (mph, $/lb) so units never flip. For deals, find each unit price and pick the smaller — totals lie, unit prices don\'t.',
      art: flow([
          { label: 'divide total by the count' },
          { label: 'write the label: per what?' },
          { label: 'compare the per-one prices' },
        ], { title: 'the better-deal routine', caption: 'The label is what stops you comparing dollars-per-box with boxes-per-dollar.' }),
    },
  ],
  '6.RP-9': [
    {
      kind: 'objective',
      head: 'Convert like a pro',
      body: 'Today you will convert measurements — inches to feet, centimeters to meters, kilometers to meters — using ratio thinking. Learn five anchor facts and one direction rule, and every conversion becomes two steps.',
      art: flow([{ label: 'Recall the anchor', color: SKY }, { label: 'Bigger unit? Divide', color: AMB }, { label: 'Smaller unit? Multiply', color: EMR }], { title: 'Unit conversion in three moves' }),
    },
    {
      kind: 'concept',
      head: 'Memorize the anchors',
      body: 'An anchor is a fact that joins two units. Five of them unlock everything: 1 foot is 12 inches, 1 yard is 3 feet, 1 meter is 100 cm, 1 kilometer is 1000 m, and 1 pound is 16 ounces.',
      art: strips([{ label: '1 yard', parts: 1, each: '1 yd', color: EMR }, { label: '3 feet', parts: 3, each: '1 ft', color: AMB }, { label: '36 inches', parts: 36, color: SKY }], { title: 'One length, three units', alt: 'Three bars of equal length: 1 yard, the same yard cut into 3 feet, and the same yard cut into 36 inches', caption: 'Each foot holds 12 inches, and 3 feet fill the yard.' }),
      table: {
        head: ['1 of these', 'is', 'big to small'],
        rows: [['1 foot', '12 inches', '× 12'], ['1 yard', '3 feet', '× 3'], ['1 pound', '16 ounces', '× 16'], ['1 meter', '100 cm', '× 100'], ['1 kilometer', '1000 m', '× 1000']],
        note: 'Going from small to big? Divide by the same number instead.',
      },
      why: 'People agreed on these facts long ago, so they are not something you can work out. That is why you memorize them. Once you know one anchor, you know a rate, and a rate lets you scale up or down to any amount, like 4 yards or 90 inches.',
    },
    {
      kind: 'concept',
      head: 'To a smaller unit: multiply',
      body: 'Converting to a SMALLER unit means you\'ll count MORE of them, so multiply by the anchor. 2 feet becomes 2 × 12 = 24 inches. Small pieces are plentiful.',
      formula: { tex: '\\text{small} = \\text{big} \\times \\text{rate}', note: 'Smaller units take more of them, so the number grows.', parts: [{ sym: '\\text{rate}', means: 'how many small units fit in one big one', tone: 'accent' }, { sym: '\\times', means: 'because the count has to get bigger', tone: 'ok' }] },
      art: doubleLine({ label: 'feet', vals: [0, 1, 2, 3] }, { label: 'inches', vals: [0, 12, 24, 36] }, { title: 'Smaller units, bigger count', mark: 2, caption: 'Inches are smaller than feet, so it takes more of them — multiply.' }),
      why: 'Each big unit is cut into the same number of small pieces. If you have 2 big units, you have 2 sets of those pieces. Counting 2 equal sets of 12 is repeated adding, which is exactly what multiplying does.',
    },
    {
      kind: 'concept',
      head: 'To a bigger unit: divide',
      body: 'Converting to a BIGGER unit means FEWER of them, so divide by the anchor. 36 inches becomes 36 ÷ 12 = 3 feet. Big units gobble up many small ones.',
      formula: { tex: '\\text{big} = \\dfrac{\\text{small}}{\\text{rate}}', note: 'Bigger units take fewer of them, so the number shrinks.', parts: [{ sym: '\\text{rate}', means: 'the same anchor, used the other way round', tone: 'accent' }, { sym: '\\div', means: 'because the count has to get smaller', tone: 'ok' }] },
      art: doubleLine({ label: 'inches', vals: [0, 12, 24, 36] }, { label: 'feet', vals: [0, 1, 2, 3] }, { title: 'Bigger units, smaller count', mark: 3, caption: 'Feet are bigger than inches, so you need fewer of them — divide.' }),
      why: 'Dividing undoes multiplying. Multiplying feet by 12 gives inches, so dividing inches by 12 brings you back to feet. Another way to see it: you are asking how many bundles of 12 inches fit into the length.',
    },
    {
      kind: 'concept',
      head: 'Metric moves the decimal point',
      body: 'Metric anchors are 10, 100, or 1000, so converting just slides the decimal point. Meters to centimeters: 2 places right (× 100). Meters to kilometers: 3 places left (÷ 1000).',
      formula: { tex: '1 \\text{ m} = 100 \\text{ cm} = 1000 \\text{ mm}', note: 'No awkward twelves or sixteens — metric is all powers of ten.', parts: [{ sym: '100', means: 'two decimal places between meters and centimeters', tone: 'accent' }, { sym: '1000', means: 'three places between meters and millimeters', tone: 'ok' }] },
      art: doubleLine({ label: 'meters', vals: [0, 1, 2, 3, 4, 5] }, { label: 'cm', vals: [0, 100, 200, 300, 400, 500] }, { title: '100 centimeters in every meter', mark: 2, alt: 'A double number line. Each meter lines up with 100 more centimeters, so 2 meters lines up with 200 centimeters.', caption: '2 meters is 200 cm: same digit, moved two places.' }),
      why: 'Our number system is built on tens, so multiplying by 10 shifts every digit one place left, and multiplying by 100 shifts it two places. Since metric units are 10, 100, or 1000 apart, changing units only shifts the digits and the numbers stay the same.',
    },
    {
      kind: 'example',
      head: 'Feet to inches: 2 feet',
      body: 'A jump rope is 2 feet long. How many inches is that?',
      steps: { steps: [
        { tex: '1 \\text{ ft} = 12 \\text{ in}', text: 'Recall the anchor. One foot is the same length as 12 inches, and this is the rate we will use.' },
        { tex: '\\text{inches are smaller}', text: 'An inch is smaller than a foot, so we will count more inches than feet. Going to a smaller unit means multiply.' },
        { tex: '2 \\times 12 = 24', text: 'Two feet is two groups of 12 inches, so multiply 2 by 12 to get 24.' },
      ], answer: '24 \\text{ in}' },
    },
    {
      kind: 'example',
      head: 'Yards to feet: 4 yards',
      body: 'A football pass travels 4 yards. How many feet is that?',
      steps: { steps: [
        { tex: '1 \\text{ yd} = 3 \\text{ ft}', text: 'Recall the anchor. One yard is the same length as 3 feet.' },
        { tex: '\\text{feet are smaller}', text: 'A foot is shorter than a yard, so we will count more feet than yards. That means multiply.' },
        { tex: '4 \\times 3 = 12', text: 'Four yards is four groups of 3 feet. Three plus 3 plus 3 plus 3 is 12.' },
        { tex: '12 > 4', text: 'Sense-check. We moved to a smaller unit, so the number should grow. 12 is bigger than 4, so the direction is right.' },
      ], answer: '12 \\text{ feet}' },
    },
    {
      kind: 'example',
      head: 'Inches to feet: 36 inches',
      body: 'A desk is 36 inches wide. How many feet is that?',
      steps: { steps: [
        { tex: '1 \\text{ ft} = 12 \\text{ in}', text: 'Recall the anchor. Every 12 inches make one foot, and this is the rate we use.' },
        { tex: '\\text{feet are bigger}', text: 'A foot is a bigger unit than an inch, so we will have fewer feet than inches. Going to a bigger unit means divide.' },
        { tex: '36 \\div 12 = 3', text: 'Count how many groups of 12 inches fit into 36. Since 12 × 3 = 36, the answer is 3.' },
        { tex: '3 < 36', text: 'Sense-check. We moved to a bigger unit, so the number should shrink. 3 is smaller than 36, so it fits.' },
      ], answer: '3 \\text{ feet}' },
    },
    {
      kind: 'example',
      head: 'Cm to meters: 250 cm',
      body: 'A door is 250 centimeters tall. How many meters is that?',
      steps: { steps: [
        { tex: '100 \\text{ cm} = 1 \\text{ m}', text: 'Recall the metric anchor. A meter is 100 centimeters, so each group of 100 cm makes one meter.' },
        { tex: '\\text{meters are bigger}', text: 'A meter is bigger than a centimeter, so we expect a smaller number. Going to a bigger unit means divide.' },
        { tex: '250 \\div 100', text: 'Divide by the anchor. Dividing by 100 asks how many groups of 100 fit into 250.' },
        { tex: '250 \\to 2.50', text: 'Dividing by 100 slides the decimal point two places left, so 250 becomes 2.50, which is 2.5 meters.' },
      ], answer: '2.5 \\text{ m}' },
    },
    {
      kind: 'example',
      head: 'Km to meters: 5 km',
      body: 'A hiking trail is 5 kilometers long. How many meters is that?',
      steps: { steps: [
        { tex: '1 \\text{ km} = 1000 \\text{ m}', text: 'Recall the metric anchor. The prefix "kilo" means 1000, so a kilometer is 1000 meters.' },
        { tex: '\\text{meters are smaller}', text: 'A meter is much shorter than a kilometer, so we expect a bigger number. Going to a smaller unit means multiply.' },
        { tex: '5 \\times 1000 = 5000', text: 'Five kilometers is five groups of 1000 meters. Multiplying by 1000 puts three zeros on the end.' },
      ], answer: '5000 \\text{ m}' },
    },
    {
      kind: 'example',
      head: 'Ounces to pounds: 48 oz',
      body: 'A bag of flour weighs 48 ounces. How many pounds is that?',
      steps: { steps: [
        { tex: '16 \\text{ oz} = 1 \\text{ lb}', text: 'Recall the anchor. Every 16 ounces make one pound, and this is the rate we use.' },
        { tex: '\\text{pounds are bigger}', text: 'A pound is heavier than an ounce, so we will have fewer pounds than ounces. Going to a bigger unit means divide.' },
        { tex: '48 \\div 16 = 3', text: 'Count how many groups of 16 ounces fit into 48 ounces. Since 16 × 3 = 48, the answer is 3.' },
      ], answer: '3 \\text{ lb}' },
    },
    {
      kind: 'example',
      head: 'Another way: count up in 16s',
      body: 'Change 48 ounces to pounds (1 lb = 16 oz). Instead of dividing, count up in groups of 16.',
      steps: { steps: [
        { tex: '16 \\text{ oz} = 1 \\text{ lb}', text: 'Every group of 16 ounces is one pound, so we can count pounds by counting groups of 16.' },
        { tex: '16,\\ 32,\\ 48', text: 'Skip count by 16 until you reach 48. That takes three jumps: 16, then 32, then 48.' },
        { tex: '3 \\text{ jumps} = 3 \\text{ lb}', text: 'Each jump of 16 ounces is one pound, and we made three jumps, so that is 3 pounds.' },
        { tex: '48 \\div 16 = 3', text: 'Check with division. Division counts the same jumps, so the answer 3 agrees.' },
      ], answer: '3 \\text{ lb}' },
    },
    {
      kind: 'protip',
      head: 'Guess the size before you compute',
      body: 'Before converting, estimate: 250 cm is a little taller than a normal door, so it should be "2-and-a-bit" meters — and 2.5 fits! If your computed answer is 25,000 meters, the estimate catches it instantly. Estimate first, compute second.',
      why: 'A quick guess uses what you already know about real things, like a door being about 2 meters tall. When the exact answer lands far from your guess, you know right away that you multiplied or divided the wrong way or lost a zero.',
    },
    {
      kind: 'trap',
      head: 'Trap: multiplying inches into feet',
      body: 'Some students turn 36 inches into feet by multiplying, and get 432 feet! But a foot is BIGGER than an inch, so fewer of them fit: 36 ÷ 12 = 3 feet. Small unit to big unit always means divide.',
      art: strips([{ label: '36 inches', parts: 36, color: SKY }, { label: '3 feet', parts: 3, each: '1 ft', color: EMR }], { title: 'One desk, two rulers', alt: 'A bar cut into 36 inches above a bar of the same length cut into 3 feet', caption: 'Bigger pieces, so the number must get smaller.' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '36 \\times 12 = 432', lines: ['432 feet of desk', 'Nonsense'], tone: 'bad' },
          { title: 'Right', tex: '36 \\div 12 = 3', lines: ['3 feet', 'Believable'], tone: 'ok' },
        ],
      },
      why: 'A foot is made of 12 inches, so the same length in feet must be a number 12 times smaller. Multiplying makes the number 12 times bigger instead, which is the opposite of what is needed.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: kilometers to centimeters',
      body: 'How many centimeters are in 2 km? You are given 1 km = 1000 m and 1 m = 100 cm.',
      steps: { steps: [
        { tex: '2 \\times 1000 = 2000 \\text{ m}', text: 'We cannot go straight to centimeters with one fact, so convert to meters first. Kilometers are bigger, so multiply by 1000.' },
        { tex: '1 \\text{ m} = 100 \\text{ cm}', text: 'Now use the second anchor. A meter is 100 centimeters, and a centimeter is a smaller unit than a meter.' },
        { tex: '2000 \\times 100', text: 'Going to a smaller unit means the number grows, so multiply the meters by 100.' },
        { tex: '2000 \\times 100 = 200{,}000', text: 'Multiplying by 100 puts two zeros on the end of 2000. Check: 2 km is 2 × 100,000 cm, which is the same.' },
      ], answer: '200{,}000 \\text{ cm}' },
    },
    {
      kind: 'summary',
      head: 'Anchors + direction = done',
      body: 'Remember the anchor, like 12 inches in 1 foot. To a smaller unit, multiply. To a bigger unit, divide. Then check: smaller units should give a bigger number, and bigger units a smaller one.',
      art: flow([
          { label: 'recall the anchor' },
          { label: 'smaller unit? multiply' },
          { label: 'bigger unit? divide' },
        ], { horizontal: true, title: 'two things to remember', caption: 'The anchor and the direction — nothing else.' }),
    },
  ],
  '6.RP-10': [
    {
      kind: 'objective',
      head: 'Scale anything with ratios',
      body: 'Today you put ratios to work: scaling recipes up, figuring out real counts from a ratio, and checking whether two ratios match. One idea — the scale factor — solves them all.',
      art: flow([{ label: 'Find the scale factor', color: SKY }, { label: 'Apply it to BOTH sides', color: AMB }, { label: 'Check one pair', color: EMR }], { title: 'Scaling a ratio safely' }),
    },
    {
      kind: 'concept',
      head: 'Equivalent ratios share a multiplier',
      body: 'Two ratios are equivalent when BOTH parts of one are multiplied by the same number to get the other. Multiply both parts of 2:3 by 4 and you get 8:12. That shared multiplier, 4, is called the scale factor.',
      formula: { tex: 'a : b = ka : kb', note: 'The same k on both sides leaves the comparison untouched.', parts: [{ sym: 'k', means: 'the scale factor, applied to both sides', tone: 'accent' }, { sym: '\\text{one side only}', means: 'changes the ratio into a different one', tone: 'bad' }] },
      art: doubleLine({ label: 'juice', vals: [2, 4, 6, 8] }, { label: 'water', vals: [3, 6, 9, 12] }, { title: 'Juice to water, always 2 : 3', mark: 3, alt: 'A double number line pairing juice with water: 2 with 3, 4 with 6, 6 with 9, and 8 with 12', caption: '8 : 12 is four copies of 2 : 3.' }),
      table: {
        head: ['ratio', '× what', 'equivalent?'],
        rows: [['2 : 3', '× 4', '8 : 12 ✓'], ['2 : 3', '× 5', '10 : 15 ✓'], ['2 : 3', '?', '8 : 15 ✗']],
        mark: 2,
        note: 'Both numbers must be multiplied by the SAME thing, or the comparison changes.',
      },
      why: 'Imagine a mix with 2 scoops of juice for every 3 scoops of water. Make it 4 times as big and you use 8 scoops of juice and 12 scoops of water. It tastes just the same. If you only made the juice 4 times bigger, you would get 8 and 3, which is a much stronger drink.',
    },
    {
      kind: 'concept',
      head: 'Find the scale factor by dividing',
      body: 'To scale from 4 servings to 6 servings, divide: 6 ÷ 4 = 1.5. That 1.5 is your scale factor — multiply EVERY ingredient by it. Recipes, teams, paint mixes: same move every time.',
      art: boxRows([{ label: 'old', boxes: 4, color: AMB, end: '4 servings' }, { label: 'new', boxes: 6, hot: 4, hotColor: AMB, color: EMR, end: '6 servings' }], { title: '6 is one and a half times 4', note: '6 ÷ 4 = 1.5', alt: 'A row of 4 servings above a row of 6 servings. The new row is the old 4 plus 2 more, which is half as many again.', caption: 'All of the old amount, plus half of it again.' }),
      formula: {
        tex: 'k = \\frac{\\text{new}}{\\text{old}}',
        note: 'Divide a new number by its old partner and you have the factor for everything else.',
      },
      why: 'The scale factor answers the question "how many times bigger is the new amount than the old one?" That is what division tells you. Asking how many 4s fit into 6 gives 1.5, which says 6 servings is one and a half times the original recipe.',
    },
    {
      kind: 'concept',
      head: 'From ratio to real counts',
      body: 'Dogs to cats is 3:5, and there are really 20 cats. The cats make 5 equal parts, so each part is 20 ÷ 5 = 4 animals. Dogs have 3 parts, so there are 3 × 4 = 12 dogs.',
      art: boxRows([{ label: 'dogs', boxes: 3, each: '4', color: AMB, end: '= 12' }, { label: 'cats', boxes: 5, each: '4', color: SKY, end: '= 20' }], { title: 'Every part is 4 animals', alt: '3 boxes of 4 for dogs, which is 12, above 5 boxes of 4 for cats, which is 20', caption: '20 cats fill 5 boxes, so each box holds 4.' }),
      formula: { tex: '\\text{one part} = \\dfrac{\\text{real count}}{\\text{its ratio number}}', note: 'Told the total of everything instead? Divide it by all the parts added together.', parts: [{ sym: '\\text{real count}', means: 'the number you were told, like 20 cats', tone: 'accent' }, { sym: '\\text{its ratio number}', means: 'the parts that group has, like 5', tone: 'ok' }] },
      why: 'A ratio of 3:5 is like a plan that says "3 shares of dogs and 5 shares of cats". Each share is the same size. When you know the real number for one side, dividing by its ratio number tells you how big one share is, and then every other side is that share repeated.',
    },
    {
      kind: 'concept',
      head: 'Ratio tables organize the scaling',
      body: 'Write the pair you know, like 4 servings with 6 cups. Then multiply both numbers by the same factor to get a new pair. Double it and you have 8 servings with 12 cups.',
      art: doubleLine({ label: 'servings', vals: [2, 4, 6, 8] }, { label: 'cups', vals: [3, 6, 9, 12] }, { title: 'A ratio table, drawn out', mark: 1, alt: 'A double number line pairing servings with cups: 2 with 3, 4 with 6, 6 with 9, and 8 with 12', caption: 'Each step right adds 2 servings and 3 cups.' }),
      why: 'A ratio table is a list of equal recipes. Every pair is the same recipe made once, twice, or three times. Since each pair is the same recipe scaled up, any full pair can be used to find a missing number in another pair.',
    },
    {
      kind: 'example',
      head: 'Check equivalence: 2:3 and 8:12',
      body: 'Is 2:3 equivalent to 8:12? Check that both parts use the same multiplier.',
      steps: { steps: [
        { tex: '8 \\div 2 = 4', text: 'Find the multiplier on the first parts. To get from 2 to 8 you multiply by 4, so the scale factor might be 4.' },
        { tex: '12 \\div 3 = 4', text: 'Check the second parts too. To get from 3 to 12 you also multiply by 4. Both sides use the same number.' },
        { tex: '2 \\times 4 = 8,\\ \\ 3 \\times 4 = 12', text: 'Multiply both parts of 2:3 by 4 to double-check. We get exactly 8:12, so the ratio was scaled correctly.' },
      ], answer: '\\text{Yes, equivalent}' },
    },
    {
      kind: 'example',
      head: 'Scale a recipe: 4 servings → 6',
      body: '4 servings need 6 cups of flour. How much flour is needed for 6 servings?',
      steps: { steps: [
        { tex: '6 \\div 4 = 1.5', text: 'Find the scale factor by dividing the new servings by the old servings. 6 servings is one and a half times 4 servings.' },
        { tex: '\\text{flour} \\times 1.5', text: 'Apply the same factor to the flour. The recipe must stay in the same ratio, so flour grows by the same factor as servings.' },
        { tex: '6 \\times 1.5 = 6 + 3 = 9', text: 'One and a half times 6 is 6 plus half of 6, which is 6 + 3 = 9.' },
        { tex: '9 > 6', text: 'Sense-check. We are making more servings, so we need more flour. 9 cups is more than 6, so it makes sense.' },
      ], answer: '9 \\text{ cups}' },
    },
    {
      kind: 'example',
      head: 'Triple batch: 3 eggs per 12 cookies',
      body: 'A recipe uses 3 eggs for every 12 cookies. How many eggs are needed for 36 cookies?',
      steps: { steps: [
        { tex: '36 \\div 12 = 3', text: 'Find the scale factor by dividing the new cookies by the old cookies. We are making 3 times as many.' },
        { tex: '3 \\times 3', text: 'Use the same factor on the eggs. To keep the recipe tasting the same, both the cookies and the eggs must be tripled.' },
        { tex: '3 \\times 3 = 9', text: 'Three batches of 3 eggs each is 9 eggs, which is the answer.' },
      ], answer: '9 \\text{ eggs}' },
    },
    {
      kind: 'example',
      head: 'Real counts: dogs to cats 3:5',
      body: 'A shelter\'s dogs to cats ratio is 3:5, and there are 20 cats. How many dogs are there?',
      steps: { steps: [
        { tex: '20 \\div 5 = 4', text: 'We know the real number of cats and the cats\' part of the ratio, 5. Divide to find what one part is worth, which is 4 animals.' },
        { tex: '\\text{scale factor} = 4', text: 'That 4 is the scale factor. Every part of the ratio gets multiplied by the same number to give the real count.' },
        { tex: '3 \\times 4 = 12', text: 'Dogs have 3 parts in the ratio, so multiply 3 by 4. That makes 12 dogs.' },
        { tex: '12 : 20 \\to 3 : 5', text: 'Check by simplifying. Divide both 12 and 20 by 4 and we get 3 : 5, the ratio we started with.' },
      ], answer: '12 \\text{ dogs}' },
    },
    {
      kind: 'example',
      head: 'Unit-rate route: 5 packs cost $20',
      body: 'Five packs cost $20. What do 8 packs cost? Go through the price of ONE pack.',
      steps: { steps: [
        { tex: '20 \\div 5 = 4', text: 'Find the cost of one pack by dividing the total cost by the number of packs. Each pack costs $4.' },
        { tex: '\\text{8 packs} = 8 \\times \\text{1 pack}', text: 'Every pack costs the same, so 8 packs is just 8 copies of the one-pack price.' },
        { tex: '4 \\times 8 = 32', text: 'Multiply the price of one pack by 8 to get $32.' },
        { tex: '32 > 20', text: 'Sense-check. We are buying more packs than before, so the cost should be higher. $32 is more than $20.' },
      ], answer: '\\$32' },
    },
    {
      kind: 'example',
      head: 'Mix it: juice 2:5 with 10 cups juice',
      body: 'A punch uses juice to soda in the ratio 2:5. With 10 cups of juice, how much soda is needed?',
      art: boxRows([{ label: 'juice', boxes: 2, each: '5', color: AMB, end: '= 10 cups' }, { label: 'soda', boxes: 5, each: '5', color: SKY, end: '= 25 cups' }], { title: 'Each box is 5 cups', alt: '2 boxes of 5 cups for juice, which is 10 cups, above 5 boxes of 5 cups for soda, which is 25 cups', caption: '10 cups fill the 2 juice boxes, so every box holds 5.' }),
      steps: { steps: [
        { tex: '10 \\div 2 = 5', text: 'Find the scale factor from the juice side, since we know the real juice amount. Ten cups over 2 parts makes each part 5 cups.' },
        { tex: '\\text{scale factor} = 5', text: 'Every part of the ratio is multiplied by 5. Both sides must use the same factor, or the punch will taste different.' },
        { tex: '5 \\times 5 = 25', text: 'Soda has 5 parts in the ratio, so multiply 5 by 5. The punch needs 25 cups of soda.' },
        { tex: '10 : 25 \\to 2 : 5', text: 'Check it. Divide both 10 and 25 by 5 and you get 2 : 5, the ratio from the recipe.' },
      ], answer: '25 \\text{ cups of soda}' },
    },
    {
      kind: 'example',
      head: 'Another way: go through one pack',
      body: '3 packs cost $6. Find the cost of 8 packs. Use the unit rate this time, instead of a single scale factor.',
      steps: { steps: [
        { tex: '6 \\div 3 = 2', text: 'Find the price of one pack by dividing the cost by the packs. Each pack costs $2.' },
        { tex: '8 \\times 2', text: 'Every pack costs the same $2, so 8 packs cost 8 times that price.' },
        { tex: '8 \\times 2 = 16', text: 'Eight lots of $2 add up to $16, which is the cost of 8 packs.' },
        { tex: '8 \\div 3 \\times 6 = 16', text: 'Check with a scale factor. 8 is 8/3 times 3, and 8/3 times 6 is 16, the same answer by a different road.' },
      ], answer: '\\$16' },
    },
    {
      kind: 'protip',
      head: 'Two roads: scale factor or unit rate',
      body: 'Stuck on a scaling problem? You have two roads. Road 1: find the scale factor (new ÷ old) and multiply everything. Road 2: drop to the unit rate (per 1) and build back up. If one road looks muddy, take the other!',
      compare: {
        cols: [
          { title: 'Scale factor', tex: '\\times k', lines: ['Jump straight across', 'Fast when k is neat'], tone: 'accent' },
          { title: 'Unit rate', tex: '\\div \\text{then} \\times', lines: ['Go via one', 'Always works'], tone: 'ok' },
        ],
        note: 'Same answer either way. Pick whichever gives you whole numbers.',
      },
      why: 'Both roads use the same fact: every pair in the table is the same recipe made more or fewer times. The scale factor jumps from one pair to another in a single step, and the unit rate goes down to one first and then back up. Both end at the same place.',
    },
    {
      kind: 'trap',
      head: 'Trap: scaling only one side',
      body: 'The classic mistake: making 4 times the juice but leaving the water alone. BOTH parts of a ratio, and every ingredient in a recipe, need the same scale factor. Scale one side only and the ratio breaks.',
      art: boxRows([{ label: 'juice', boxes: 8, ring: 2, color: AMB }, { label: 'water', boxes: 3, ghost: 9, ring: 3, color: SKY }], { title: 'Juice × 4, but water × 1', note: 'The dashed water was forgotten', alt: '8 juice boxes outlined in 4 groups of 2, above 3 solid water boxes and 9 dashed ones that were forgotten', caption: 'Four batches of 2 : 3 need 8 juice and 12 water.' }),
      compare: {
        cols: [
          { title: 'Wrong', tex: '2 : 3 \\to 8 : 3', lines: ['Only the left grew', 'Different ratio'], tone: 'bad' },
          { title: 'Right', tex: '2 : 3 \\to 8 : 12', lines: ['Both × 4'], tone: 'ok' },
        ],
      },
      why: 'Scaling is just making more copies of the whole recipe. If you make 4 copies of the juice but only one copy of the water, the two ingredients no longer match up. Every part has to be copied the same number of times.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: scale the recipe',
      body: 'A recipe for 4 people uses 6 eggs. How many eggs are needed for 10 people?',
      steps: { steps: [
        { tex: '6 \\div 4 = 1.5', text: 'Find the eggs for ONE person by dividing the eggs by the people. Each person needs 1.5 eggs.' },
        { tex: '\\text{10 people} = 10 \\times \\text{1 person}', text: 'Every person needs the same amount, so 10 people need 10 copies of the one-person amount.' },
        { tex: '10 \\times 1.5 = 10 + 5', text: 'One and a half times 10 is 10 plus half of 10. Ten times 1 is 10 and 10 times 0.5 is 5.' },
        { tex: '10 + 5 = 15', text: 'Add them to get 15 eggs. Check: 10 people is 2.5 times 4 people, and 2.5 × 6 is 15 too.' },
      ], answer: '15 \\text{ eggs}' },
    },
    { kind: 'summary', head: 'One factor rules them all', body: 'Equivalent ratios multiply both parts by one scale factor. Find that factor by dividing new by old, then multiply everything by it. When you have a real count, divide it by its ratio number to get the multiplier — then scale the rest.' },
  ],
  '6.RP-11': [
    {
      kind: 'objective',
      head: 'Distance = rate × time',
      body: 'Today you will master the speed formula d = r × t, the equation behind every road trip. You will find distance, speed, or time (whichever is missing) and learn why the units must match before you touch the numbers.',
      art: flow([{ label: 'Match the units first', color: SKY }, { label: 'Cover the missing one', color: AMB }, { label: 'Multiply or divide', color: EMR }], { title: 'Three moves for any trip' }),
    },
    {
      kind: 'concept',
      head: 'Speed is a rate',
      body: 'Speed tells you the distance for each unit of time: miles per hour, kilometers per hour, meters per second. A bike at 12 mph (miles per hour) covers 12 miles each hour, so 24 miles in 2 hours.',
      formula: { tex: 'r = \\dfrac{d}{t}', note: 'How much distance one unit of time buys you.', parts: [{ sym: 'd', means: 'the distance traveled altogether', tone: 'accent' }, { sym: 't', means: 'the time it took to travel it', tone: 'ok' }] },
      art: doubleLine(
        { label: 'hours', vals: [0, 1, 2, 3] },
        { label: 'miles', vals: [0, 12, 24, 36] },
        { title: '12 miles every hour', mark: 1, caption: '1 hour lines up with 12 miles. That is the speed.' },
      ),
      why: 'If you keep the same speed, each hour of travel adds the same number of miles. So the whole trip is made of equal one-hour pieces. Splitting the distance into the hours gives the size of one piece, and that size is the speed.',
    },
    {
      kind: 'concept',
      head: 'The triangle: d over r · t',
      body: 'Distance (d), rate (r), and time (t) are tied together by d = r × t. The triangle helps you remember all three formulas. Cover the letter you want, and look at how the other two sit.',
      art: drtTriangle(),
      formula: {
        tex: 'd = r \\times t \\qquad r = \\frac{d}{t} \\qquad t = \\frac{d}{r}',
        note: 'Cover the letter you want and the triangle shows you what to do with the other two.',
        parts: [
          { sym: 'd', means: 'distance — how far you went', tone: 'accent' },
          { sym: 'r', means: 'rate — how fast, per one unit of time', tone: 'ok' },
          { sym: 't', means: 'time — how long it took', tone: 'warn' },
        ],
      },
      why: 'Start from d = r × t. At 20 mph for 3 hours you go 20 × 3 = 60 miles. Now undo the multiplication: 60 miles split over 3 hours gives back the speed 20, and 60 miles at 20 mph gives back the 3 hours. Undoing a multiplication is division, so one fact gives all three formulas.',
    },
    {
      kind: 'concept',
      head: 'Units must match first',
      body: 'A speed in miles per hour only works with time in hours. If the time is in minutes, divide by 60 to turn it into hours: 30 minutes is 0.5 hour. Then multiply: 60 × 0.5 = 30 miles.',
      formula: { tex: '30 \\text{ min} \\div 60 = 0.5 \\text{ h}', note: 'Minutes to hours: divide by 60. Hours to minutes: multiply by 60, so 0.25 hour is 15 minutes.', parts: [{ sym: '30 \\text{ min}', means: 'cannot be used with a speed per hour', tone: 'bad' }, { sym: '0.5 \\text{ h}', means: 'the same time, in the unit the speed uses', tone: 'ok' }] },
      art: HALF_HOUR,
      compare: {
        cols: [
          { title: 'Wrong', tex: '60 \\text{ mph} \\times 30', lines: ['30 is minutes', '1800 miles!'], tone: 'bad' },
          { title: 'Right', tex: '60 \\times 0.5', lines: ['30 min = 0.5 hours', '30 miles'], tone: 'ok' },
        ],
        note: 'If the rate says "per hour", the time must be in hours before you multiply.',
      },
      why: 'A speed of 60 mph says 60 miles for each ONE hour. So when you multiply by time, you are counting how many hours there are. If you put in 30 minutes as "30", you would be counting 30 whole hours, which is far too long.',
    },
    {
      kind: 'example',
      head: 'Find distance: 12 mph for 3 hours',
      body: 'A cyclist rides at 12 mph for 3 hours. How far does she go?',
      art: doubleLine({ label: 'hours', vals: [0, 1, 2, 3] }, { label: 'miles', vals: [0, 12, 24, 36] }, { title: 'Three hours reaches 36 miles', mark: 3, alt: 'A double number line. 1 hour lines up with 12 miles, 2 hours with 24, and 3 hours with 36.' }),
      steps: { steps: [
        { tex: 'd = r \\times t', text: 'We want the distance, so cover d in the triangle. Distance equals rate times time.' },
        { tex: 'd = 12 \\times 3', text: 'Put in the rate and the time. The units match already, since the speed is per hour and the time is in hours.' },
        { tex: '12 + 12 + 12 = 36', text: 'Multiplying by 3 means adding 12 three times, because each hour adds another 12 miles.' },
        { tex: '12 \\times 3 = 36', text: 'So the distance is 36 miles. Check: 36 ÷ 3 = 12 miles an hour, which is the speed we started with.' },
      ], answer: '36 \\text{ miles}' },
    },
    {
      kind: 'example',
      head: 'Find speed: 240 km in 4 hours',
      body: 'A train covers 240 km in 4 hours. What is its speed?',
      steps: { steps: [
        { tex: 'r = \\dfrac{d}{t}', text: 'We want the rate, so cover r in the triangle. Speed is the distance divided by the time.' },
        { tex: 'r = 240 \\div 4', text: 'Put in the distance and the time. This splits the trip into 4 equal hours.' },
        { tex: '24 \\div 4 = 6,\\ \\ 240 \\div 4 = 60', text: 'Use the fact 24 ÷ 4 = 6 and put a zero on the end. The train goes 60 km each hour.' },
        { tex: '60 \\times 4 = 240', text: 'Check with d = r × t. Four hours at 60 km an hour is 240 km, which matches the trip.' },
      ], answer: '60 \\text{ km/h}' },
    },
    {
      kind: 'example',
      head: 'Find time: 150 miles at 50 mph',
      body: 'How long does a 150-mile trip take at 50 mph? This time the missing number is the time.',
      steps: { steps: [
        { tex: 't = \\dfrac{d}{r}', text: 'We want the time, so cover t in the triangle. Time is the distance divided by the rate.' },
        { tex: 't = 150 \\div 50', text: 'Put in the numbers. This asks how many 50-mile hours fit into the 150-mile trip.' },
        { tex: '50 \\times 3 = 150', text: 'Three groups of 50 make 150, so 150 ÷ 50 is 3. That means 3 hours.' },
        { tex: '50 \\times 3 = 150 \\text{ miles}', text: 'Check with d = r × t. Going 50 mph for 3 hours covers 150 miles, so the time is right.' },
      ], answer: '3 \\text{ hours}' },
    },
    {
      kind: 'example',
      head: 'Convert first: 60 mph for 30 min',
      body: 'A car drives at 60 mph. How far does it go in 30 minutes?',
      steps: { steps: [
        { tex: '\\text{mph needs hours}', text: 'The speed is miles per HOUR but the time is in minutes. The units clash, so we must fix the time first.' },
        { tex: '30 \\div 60 = 0.5 \\text{ h}', text: 'There are 60 minutes in an hour, so divide minutes by 60. Thirty minutes is half an hour, 0.5.' },
        { tex: 'd = 60 \\times 0.5', text: 'Now the units match, so use d = r × t with the time in hours.' },
        { tex: '60 \\times 0.5 = 30', text: 'Half of 60 is 30. Check: in half an hour you travel half of the 60 miles you would go in a full hour.' },
      ], answer: '30 \\text{ miles}' },
    },
    {
      kind: 'example',
      head: 'Sailing: 20 km/h for 2 hours',
      body: 'A boat sails at 20 km/h for 2 hours. How far does it go?',
      steps: { steps: [
        { tex: 'd = r \\times t', text: 'We want the distance, so cover d in the triangle. Distance equals rate times time.' },
        { tex: '\\text{km/h and hours match}', text: 'The speed is per hour and the time is in hours, so the units match and we can multiply right away.' },
        { tex: 'd = 20 \\times 2 = 40', text: 'Two hours at 20 km each hour is 20 + 20, which is 40.' },
      ], answer: '40 \\text{ km}' },
    },
    {
      kind: 'example',
      head: 'Sprinting: 5 m/s for 1 minute',
      body: 'A runner moves 5 meters per second. How far does she run in 1 minute?',
      steps: { steps: [
        { tex: '\\text{rate is per second}', text: 'The speed is meters per SECOND, but the time is given in minutes. The units clash, so convert before multiplying.' },
        { tex: '1 \\text{ min} = 60 \\text{ s}', text: 'There are 60 seconds in one minute. Now the time is in the same unit as the rate.' },
        { tex: 'd = 5 \\times 60', text: 'Use d = r × t with the time in seconds. Each of the 60 seconds adds 5 meters.' },
        { tex: '5 \\times 60 = 300', text: 'Five times 6 is 30, and a zero on the end gives 300. The runner covers 300 meters.' },
      ], answer: '300 \\text{ m}' },
    },
    {
      kind: 'example',
      head: 'Another way: miles per minute',
      body: 'A car goes 60 mph. How far does it go in 30 minutes? Change the speed to miles per MINUTE instead of changing the time.',
      steps: { steps: [
        { tex: '60 \\text{ miles in } 60 \\text{ minutes}', text: 'An hour is 60 minutes, so a car going 60 mph covers 60 miles in 60 minutes.' },
        { tex: '60 \\div 60 = 1', text: 'Divide the miles by the minutes to get a rate per ONE minute. The car goes 1 mile every minute.' },
        { tex: '30 \\times 1 = 30', text: 'Now the rate and time are both in minutes, so multiply: 30 minutes at 1 mile a minute is 30 miles.' },
        { tex: '60 \\times 0.5 = 30', text: 'Check with the other way, which changed the time to 0.5 hour. Both roads give 30 miles.' },
      ], answer: '30 \\text{ miles}' },
    },
    {
      kind: 'protip',
      head: 'Circle what\'s missing',
      body: 'Read the problem and circle which of the three — distance, rate, time — is missing. The other two are given. Missing d? Multiply. Missing r or t? Divide the distance by the one you have. The circle picks the formula for you.',
      why: 'Distance is the product of the other two, so it is the only one you get by multiplying. Rate and time are the two numbers that multiply to make the distance, so to find either one you undo the multiplying by dividing the distance by the other.',
    },
    {
      kind: 'trap',
      head: 'Trap: minutes pretending to be hours',
      body: 'At 60 mph for 30 minutes, 60 × 30 = 1800 miles is wildly wrong. That is about as far as New York to Denver! Change 30 minutes to 0.5 hour first. Then 60 × 0.5 = 30 miles.',
      art: doubleLine({ label: 'time', vals: ['0', '30 min', '1 hour'] }, { label: 'miles', vals: ['0', '30', '60'] }, { title: 'A car going 60 mph', mark: 1, alt: 'A double number line. 30 minutes lines up with 30 miles, and 1 hour lines up with 60 miles.', caption: '30 minutes comes before 1 hour, so the car goes less than 60 miles.' }),
      why: 'In 30 minutes a car has not even gone as far as it would in one hour. In one hour it goes 60 miles. So the answer must be less than 60, and 1800 is far too big. That gives you a quick check on your answer.',
    },
    {
      kind: 'trap',
      head: 'Trap: dividing the wrong pair',
      body: 'When finding speed, distance goes ON TOP: r = d ÷ t. Computing 4 ÷ 240 for the train gives a crawl of 0.0167 — obviously silly for a train. If your speed looks absurd, flip the division and check again.',
      why: 'Speed is how much distance you get for ONE unit of time, so the distance has to be shared among the hours. The number being shared is divided, and it goes first. Flipping them gives hours for each km, which is a different question.',
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two-leg trip',
      body: 'A cyclist rides 12 mph for 2 hours, then 18 mph for 1 hour. What is the total distance?',
      steps: { steps: [
        { tex: 'd_1 = 12 \\times 2 = 24', text: 'Treat each leg of the trip on its own, because the speed changes. On the first leg, distance equals rate times time, which is 24 miles.' },
        { tex: 'd_2 = 18 \\times 1 = 18', text: 'Do the same for the second leg. One hour at 18 mph covers exactly 18 miles.' },
        { tex: 'd = d_1 + d_2', text: 'The whole trip is the first leg followed by the second leg, so the total distance is the two distances added.' },
        { tex: '24 + 18 = 42', text: 'Add them to get 42. Check: the total time is 3 hours, and 42 ÷ 3 = 14 mph, which is between 12 and 18, so it makes sense.' },
      ], answer: '42 \\text{ miles}' },
    },
    {
      kind: 'summary',
      head: 'Three friends, one triangle',
      body: 'Cover the missing one in the triangle to pick your formula. Multiply to get distance. Divide the distance to get rate or time. Always match the units first: with mph, turn minutes into hours by dividing by 60.',
      art: flow([
          { label: 'circle what is missing' },
          { label: 'check the units match' },
          { label: 'cover it in the triangle' },
          { label: 'multiply or divide the other two' },
        ], { title: 'the distance-rate-time routine', caption: 'The units check is step two for a reason.' }),
    },
  ],
};
