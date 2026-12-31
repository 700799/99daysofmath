import type { SlideBank } from './types';
import { doubleLine, plotGrid, chips, signGrid, AMB, EMR, INK, ROSE, SKY, VIO, W, areaModel, art, axes, dot, flow, line, parabola, rect, tape, text } from '../slideArt';

// A1 Units 12-14 — Polynomials, Factoring, Quadratics. 16-17 slides per deck,
// ~3 short sentences each, written for an 11-14-year-old: objective → concepts
// → examples (with "Another way" alternates) → pro tip → trap(s) → challenge →
// summary.

const soft = (c: string) => `${c}33`;
const title = (s: string) => text(W / 2, 28, s, { size: 13, fill: VIO });

/** `n` tall x strips standing side by side, starting at x. */
const strips = (x: number, y: number, n: number, c: string) =>
  Array.from({ length: n }, (_, i) => rect(x + i * 22, y, 18, 52, c, soft(c), 2, 3) + text(x + i * 22 + 9, y + 31, 'x', { size: 13, fill: c })).join('');
/** `n` small unit squares side by side, starting at x. */
const units = (x: number, y: number, n: number, c: string) =>
  Array.from({ length: n }, (_, i) => rect(x + i * 20, y, 17, 17, c, soft(c), 2, 3) + text(x + i * 20 + 8.5, y + 13, '1', { size: 12, fill: c })).join('');

/** Four x strips and three more make seven; the x² squares cannot join them. */
const likeTermsFig = (() => {
  let b = title('Same shape: count them together');
  b += strips(30, 48, 4, SKY) + text(134, 80, '+', { size: 18 }) + strips(150, 48, 3, SKY) + text(290, 80, '4x + 3x = 7x', { size: 16, fill: SKY });
  b += line(30, 122, 370, 122, INK, 1.2, '4 4', 0.4);
  for (let i = 0; i < 3; i++) b += rect(30 + i * 60, 140, 52, 52, AMB, soft(AMB), 2, 3) + text(56 + i * 60, 171, 'x²', { size: 15, fill: AMB });
  b += text(290, 162, '3x² is a different', { size: 13, fill: AMB }) + text(290, 181, 'shape: keep it apart', { size: 13, fill: AMB });
  return art('Four x strips plus three x strips make seven x strips. Below a dashed line, three large x squared squares stay in their own group', b, 'You can count 7 strips, but strips and squares never merge.');
})();

/** (3x + 4) + (2x + 5) sorted into an x pile and a number pile. */
const sortFig = (() => {
  let b = title('(3x + 4) + (2x + 5), sorted into piles');
  b += text(44, 82, 'x pile', { size: 13, fill: SKY }) + strips(90, 50, 3, SKY) + text(168, 82, '+', { size: 18 }) + strips(184, 50, 2, AMB) + text(316, 84, '3x + 2x = 5x', { size: 16, fill: EMR });
  b += text(44, 148, 'numbers', { size: 13, fill: SKY }) + units(90, 134, 4, SKY) + text(180, 148, '+', { size: 18 }) + units(192, 134, 5, AMB) + text(344, 149, '4 + 5 = 9', { size: 16, fill: EMR });
  b += text(W / 2, 206, 'answer: 5x + 9', { size: 19, fill: EMR });
  return art('Three x strips and two x strips in one pile make 5x. Four ones and five ones in another pile make 9. The answer is 5x + 9', b, 'Blue comes from the first bracket, orange from the second.');
})();

/** The factor pairs of 12 with their sums; only 3 and 4 add to 7. */
const pairHuntFig = (() => {
  let b = title('Factor x² + 7x + 12: which pair works?');
  b += text(110, 62, 'multiply to 12', { size: 14, fill: SKY }) + text(260, 62, 'add to 7?', { size: 14, fill: AMB });
  ([['1 × 12', '1 + 12 = 13', false], ['2 × 6', '2 + 6 = 8', false], ['3 × 4', '3 + 4 = 7', true]] as [string, string, boolean][]).forEach(([p, s, ok], i) => {
    const y = 76 + i * 44;
    b += rect(40, y, 320, 36, ok ? EMR : INK, ok ? soft(EMR) : 'none', ok ? 2.6 : 1, 8);
    b += text(110, y + 24, p, { size: 17, fill: ok ? EMR : INK }) + text(260, y + 24, s, { size: 17, fill: ok ? EMR : INK });
    b += text(340, y + 24, ok ? 'yes' : 'no', { size: 14, fill: ok ? EMR : ROSE });
  });
  b += text(W / 2, 236, '(x + 3)(x + 4)', { size: 18, fill: EMR });
  return art('The pairs that multiply to 12: 1 and 12 add to 13, 2 and 6 add to 8, 3 and 4 add to 7. The last pair is marked as the one that works, giving x + 3 times x + 4', b, 'List every pair for the last number, then check each sum.');
})();

/** The U reaching height 25 at x = −5 and at x = 5. */
const height25Fig = (() => {
  const ax = axes({ x: [-8, 8], y: [0, 36] }, { ticks: { x: [-8, -6, -4, -2, 2, 4, 6, 8], y: [10, 20, 30] }, grid: true, pad: 48, xLabel: 'x', yLabel: 'y' });
  let b = title('Where is x² equal to 25?') + ax.body + ax.curve((x) => x * x, AMB, 3) + ax.curve(() => 25, SKY, 2.2, '7 5');
  for (const x of [-5, 5]) b += line(ax.X(x), ax.Y(25), ax.X(x), ax.Y(0), EMR, 1.8, '4 4') + dot(ax.X(x), ax.Y(25), 6, EMR);
  b += text(ax.X(-5) - 7, ax.Y(8), 'x = −5', { size: 14, fill: EMR, anchor: 'end' }) + text(ax.X(5) + 7, ax.Y(8), 'x = 5', { size: 14, fill: EMR, anchor: 'start' });
  b += text(ax.X(1), ax.Y(25) - 8, 'height 25', { size: 13, fill: SKY, anchor: 'start' }) + text(ax.X(6) + 8, ax.Y(34), 'y = x²', { size: 13, fill: AMB, anchor: 'start' });
  return art('The parabola y = x squared crossed by a dashed line at height 25. They meet at x = −5 and x = 5', b, 'The curve is at height 25 at both x = −5 and x = 5.');
})();

export const A1_SLIDES_U12_14: SlideBank = {
  'A1-12': [
    {
      kind: 'objective',
      head: 'Polynomials: combine and multiply',
      body: 'Today you will add, subtract, and multiply polynomials. The secret is sorting: terms come in kinds, like stickers. Once you can sort, the rest is arithmetic you already know.',
      art: areaModel([{ label: 'x', w: 2 }, { label: '2', w: 1 }], [{ label: 'x', h: 2 }, { label: '3', h: 1 }], [['x²', '2x'], ['3x', '6']], { title: '(x + 3)(x + 2), drawn as a garden', total: 'x² + 5x + 6', caption: 'Every piece of the box is one term of the answer. Four pieces, and the two x pieces combine.' }),
    },
    {
      kind: 'concept',
      head: 'Like terms: same kind of sticker',
      body: 'You can only count apples with apples. 4x and 3x are the same kind, so 4x + 3x = 7x. But x² and x are DIFFERENT kinds — they never merge into one pile.',
      why: 'Think of 4x as four copies of one block called x. Four blocks plus three of the same block is seven blocks, because the distributive property says 4x + 3x = (4 + 3)x. But x² is a square block, and how many x-blocks fit in it depends on x. Try x = 10: 4x + 3x² is 40 + 300 = 340, which is neither 7x = 70 nor 7x² = 700.',
      formula: { tex: '\\begin{gathered} 4x + 3x = 7x \\\\ 4x + 3x^2 \\ \\text{stays put} \\end{gathered}', note: 'Only matching blocks combine. x and x² are different-sized blocks.', parts: [{ sym: '4x,\\ 3x', means: 'same letter, same power, so they add', tone: 'ok' }, { sym: '3x^2', means: 'a different power, so it never joins them', tone: 'bad' }] },
      art: likeTermsFig,
    },
    {
      kind: 'concept',
      head: 'Adding: sort, then combine',
      body: 'To add two polynomials, drop the parentheses and sort into piles. All the x²-terms together, all the x-terms together, all the plain numbers together. Combine each pile and you are done.',
      why: 'Addition can be done in any order and grouped any way (the commutative and associative properties), so you are allowed to slide like terms next to each other. Then the distributive property lets you add their coefficients in one move. Check with x = 2: (3x + 4) + (2x + 5) is 10 + 9 = 19, and the answer 5x + 9 is also 19.',
      art: sortFig,
    },
    {
      kind: 'concept',
      head: 'Subtracting: the minus visits EVERYONE',
      body: 'A minus in front of parentheses reaches every term inside. So (5x + 7) − (2x + 3) becomes 5x + 7 − 2x − 3. Both the 2x and the 3 change sign, with no exceptions.',
      why: 'Subtracting a bracket means adding its opposite, and the opposite of a sum flips every part of it. Numbers show it: 10 − (2 + 3) = 5, and 10 − 2 − 3 = 5 as well. If only the first term flipped you would get 10 − 2 + 3 = 11, which is wrong.',
      formula: { tex: 'a - (b + c) = a - b - c', note: 'The minus belongs to every term in the bracket, not just the first.', parts: [{ sym: '-(b + c)', means: 'the sign is shared across the whole bracket', tone: 'accent' }, { sym: '-b - c', means: 'both terms flip, which is the usual slip', tone: 'warn' }] },
      art: flow([{ label: '(5x + 7) − (2x + 3)', color: SKY }, { label: 'The minus reaches 2x and 3', color: ROSE }, { label: '= 5x + 7 − 2x − 3 = 3x + 4', color: EMR }], { title: 'Distribute the minus sign', caption: 'The subtraction sign belongs to every term in the bracket, not just the first one.' }),
    },
    {
      kind: 'concept',
      head: 'Multiplying: hand out the snacks',
      body: 'To multiply, the outside term hands a snack to everyone inside the bracket. Here 2x times 3x is 6x², and 2x times 4 is 8x. Both terms got their snack, so nothing is left out.',
      why: 'This is the distributive property: a(b + c) is a groups of (b + c), which is a groups of b plus a groups of c. In the box, each cell is the area of one piece, so no piece can be forgotten. Check with numbers: 3(4 + 5) = 27, and 3·4 + 3·5 = 12 + 15 = 27. Also x · x is x², an area, not 2x.',
      formula: { tex: '(x + a)(x + b) = x^2 + (a+b)x + ab', note: 'Four pieces in the box, so four terms — two of which combine.', parts: [{ sym: 'x^2', means: 'the big corner: x times x', tone: 'accent' }, { sym: '(a+b)x', means: 'the two middle pieces, added together', tone: 'ok' }, { sym: 'ab', means: 'the small corner: the two numbers multiplied', tone: 'warn' }] },
      art: areaModel([{ label: '3x', w: 2 }, { label: '4', w: 1 }], [{ label: '2x', h: 1 }], [['6x²', '8x']], { title: '2x(3x + 4) = 6x² + 8x', total: 'The 2x visits both terms', caption: 'One row, two columns, two pieces. The box never lets you forget a term.' }),
    },
    {
      kind: 'example',
      head: 'Subtracting into a negative: (4x − 5) − (7x − 2)',
      body: 'You are subtracting one polynomial from another, and the second bracket has a minus inside it too. How do you handle the signs, and what happens when you take away more x than you started with?',
      steps: { steps: [
        { tex: '4x - 5 - 7x + 2', text: 'Distribute the minus sign to every term in the second bracket. Subtracting a bracket means adding its opposite, so +7x becomes −7x and −2 flips to +2.' },
        { tex: '4x - 7x - 5 + 2', text: 'Put the like terms next to each other. Addition can be reordered freely as long as each term keeps its own sign, so this makes one pile of x-terms and one pile of plain numbers.' },
        { tex: '4x - 7x = (4-7)x = -3x', text: 'Combine the x pile by adding the coefficients, which is the distributive property. 4 − 7 is −3, because you take away more x-blocks than you had.' },
        { tex: '-5 + 2 = -3', text: 'Combine the number pile. Start at −5 on a number line and walk two steps to the right, which lands on −3.' },
      ], answer: '-3x - 3' },
      art: chips(4, 7, { pairs: 4, result: '4x − 7x = −3x', title: 'Taking away more than you have', caption: 'Four positive blocks meet seven negative ones. Four pairs cancel and three negatives are left.' }),
    },
    {
      kind: 'example',
      head: 'Two negative brackets: (x − 3)(x − 5)',
      body: 'Two brackets with minus signs multiply into four pieces. Which piece is positive, and why does the last corner not copy the minus signs?',
      steps: { steps: [
        { tex: 'x\\cdot x + x(-5) + (-3)x + (-3)(-5)', text: 'Multiply every term in the first bracket by every term in the second. That is the distributive property used twice, and it gives four pieces, one for each cell of the box.' },
        { tex: 'x \\cdot x = x^2', text: 'The big corner is x times x. Multiplying the same letter adds the powers, and x means x¹, so 1 + 1 gives x².' },
        { tex: '(-3)(-5) = +15', text: 'The small corner is a negative times a negative. Two numbers with the same sign multiply to a positive, so this corner is +15 even though both edges have minus signs.' },
        { tex: '-5x - 3x = -8x', text: 'The two middle pieces are both x-terms, so they are like terms. Add the coefficients: −5 + (−3) is −8, so they merge into −8x.' },
      ], answer: 'x^2 - 8x + 15' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '−5', w: 1 }], [{ label: 'x', h: 2 }, { label: '−3', h: 1 }], [['x²', '−5x'], ['−3x', '+15']], { title: '(x − 3)(x − 5) = x² − 8x + 15', total: 'The corner turns positive', caption: 'Two of the four pieces are negative. The last corner is a negative times a negative, so it is positive.' }),
    },
    {
      kind: 'example',
      head: 'Distribute a negative: −3x(2x − 4)',
      body: 'A negative term sits outside the bracket. It has to multiply both terms inside, and each product needs the right sign.',
      steps: { steps: [
        { tex: '-3x(2x-4) = (-3x)(2x) + (-3x)(-4)', text: 'Use the distributive property: the −3x multiplies each term in the bracket, and the minus sign in front of the 4 stays attached to the 4.' },
        { tex: '(-3x)(2x) = -6x^2', text: 'Multiply the numbers: −3 times 2 is −6, and the signs differ so it is negative. Multiply the letters: x times x is x².' },
        { tex: '(-3x)(-4) = +12x', text: 'Multiply the numbers: −3 times −4 is +12, because two negatives make a positive. The x has no partner to multiply, so it stays as x.' },
        { tex: '-6x^2 + 12x', text: 'Write the two pieces together. They cannot combine because x² and x are different kinds of terms, so this is as short as it gets.' },
      ], answer: '-6x^2 + 12x' },
      art: areaModel([{ label: '2x', w: 2 }, { label: '−4', w: 1 }], [{ label: '−3x', h: 1 }], [['−6x²', '+12x']], { title: '−3x(2x − 4) = −6x² + 12x', total: 'One piece flips, one does not', caption: 'The sign of each piece comes from multiplying the signs of its two edges.' }),
    },
    {
      kind: 'example',
      head: 'Combine: 4x + 3x + 2',
      body: 'Three terms, but not all of them are the same kind. Which ones can merge, and which one has to stay alone?',
      steps: { steps: [
        { tex: '4x + 3x + 2', text: 'Sort the terms by kind. 4x and 3x both have x to the first power, so they are like terms. The 2 is a plain number with no x, so it is a different kind.' },
        { tex: '4x + 3x = (4+3)x = 7x', text: 'Combine the like terms with the distributive property: four blocks of x plus three blocks of x make seven blocks of x.' },
        { tex: '7x + 2', text: 'Leave the 2 alone. It has no like partner, and adding unlike terms is not possible, so 7x + 2 cannot be shortened any more.' },
      ], answer: '7x + 2' },
      art: tape([{ label: 'x blocks', boxes: 7, each: 'x', color: SKY }, { label: 'ones', boxes: 2, each: '1', color: EMR }], { total: '7x + 2, and no further', title: 'Two piles that never merge' }),
    },
    {
      kind: 'example',
      head: 'Add: (3x + 4) + (2x + 5)',
      body: 'Add two polynomials. Because it is addition, the brackets are easy; the work is sorting the terms into piles.',
      steps: { steps: [
        { tex: '3x + 4 + 2x + 5', text: 'Drop the parentheses. With addition there is no minus sign to distribute, so every term keeps its sign and the brackets change nothing.' },
        { tex: '3x + 2x + 4 + 5', text: 'Rearrange so like terms sit together. Addition can go in any order (the commutative property), so this does not change the value.' },
        { tex: '3x + 2x = (3+2)x = 5x', text: 'Combine the x-terms by adding their coefficients. This is the distributive property: three x-blocks and two x-blocks make five.' },
        { tex: '4 + 5 = 9', text: 'Add the plain numbers. They are their own kind of term, and they never mix with the x-terms.' },
      ], answer: '5x + 9' },
    },
    {
      kind: 'example',
      head: 'Subtract: (5x + 7) − (2x + 3)',
      body: 'This time the middle sign is a minus. Before sorting into piles, you must decide what that minus does to the second bracket.',
      steps: { steps: [
        { tex: '(5x+7)-(2x+3) = 5x + 7 - 2x - 3', text: 'Distribute the minus across the whole second bracket. Subtracting means adding the opposite, so both 2x and 3 flip sign, not just the first one.' },
        { tex: '5x - 2x = (5-2)x = 3x', text: 'Combine the x-terms by subtracting their coefficients. Five x-blocks with two taken away leaves three.' },
        { tex: '7 - 3 = 4', text: 'Combine the plain numbers. The −3 came from flipping the +3, so we subtract it from the 7.' },
      ], answer: '3x + 4' },
    },
    {
      kind: 'example',
      head: 'Profit at the phone case stand',
      body: 'Your phone case business earns 3x² + 5x dollars and spends x² + 2x. Profit is revenue minus cost, so what polynomial describes the profit?',
      steps: { steps: [
        { tex: '(3x^2+5x)-(x^2+2x)', text: 'Profit is revenue minus cost, so subtract the whole cost expression. Keep it in parentheses so the minus applies to every term of the cost.' },
        { tex: '3x^2 + 5x - x^2 - 2x', text: 'Distribute the minus. Subtracting a bracket adds its opposite, so +x² becomes −x² and +2x becomes −2x.' },
        { tex: '3x^2 - x^2 = 2x^2', text: 'Combine the x² terms. They are like terms, and x² means 1x², so 3 − 1 is 2.' },
        { tex: '5x - 2x = 3x', text: 'Combine the x-terms by subtracting their coefficients. The x² and x piles never merge with each other.' },
      ], answer: '2x^2 + 3x' },
      art: tape([{ label: 'x² terms', boxes: 2, each: 'x²', color: SKY }, { label: 'x terms', boxes: 3, each: 'x', color: EMR }], { total: 'profit = 2x² + 3x', title: 'Two kinds of profit, kept apart', caption: 'The x² pile and the x pile are different kinds, so the profit stays as two terms.' }),
    },
    {
      kind: 'example',
      head: 'The garden: (x + 3)(x + 2)',
      body: 'A garden is (x + 3) m by (x + 2) m. What is its area, and how does cutting it into four patches help you find it?',
      steps: { steps: [
        { tex: '\\text{area} = (x+3)(x+2)', text: 'The area of a rectangle is length times width, so multiply the two brackets. Each bracket is a side length.' },
        { tex: 'x\\cdot x = x^2,\\ \\ x\\cdot 2 = 2x,\\ \\ 3\\cdot x = 3x,\\ \\ 3\\cdot 2 = 6', text: 'Cut the length into x and 3, and the width into x and 2. Every length piece times every width piece gives one patch, so four patches and no product is skipped.' },
        { tex: 'x^2 + 2x + 3x + 6 = x^2 + 5x + 6', text: 'Add the patch areas. The 2x and 3x patches are both x-terms, so they combine into 5x. The other two patches stay as they are.' },
      ], answer: 'x^2 + 5x + 6 \\text{ square meters}' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '2', w: 1 }], [{ label: 'x', h: 2 }, { label: '3', h: 1 }], [['x²', '2x'], ['3x', '6']], { title: 'Add the four pieces', total: 'x² + 2x + 3x + 6 = x² + 5x + 6' }),
    },
    {
      kind: 'example',
      head: 'Distribute: 2x(3x + 4)',
      body: 'A term outside a bracket must multiply every term inside it. What does 2x do to the 3x and to the 4?',
      steps: { steps: [
        { tex: '2x(3x+4) = 2x\\cdot 3x + 2x\\cdot 4', text: 'Use the distributive property: the 2x hands a product to each term in the bracket, so both terms get multiplied and nothing is left out.' },
        { tex: '2x\\cdot 3x = 6x^2', text: 'Multiply the numbers (2 times 3 is 6) and then the letters (x times x is x²). Squaring comes from the two x\'s, not from adding them.' },
        { tex: '2x\\cdot 4 = 8x', text: 'Multiply the numbers: 2 times 4 is 8. The 4 has no x, so the answer keeps just the single x from the 2x.' },
      ], answer: '6x^2 + 8x' },
    },
    {
      kind: 'example',
      head: 'Another way: FOIL after the picture',
      body: 'FOIL is a memory trick for (x + 3)(x + 2): multiply the Firsts, Outers, Inners and Lasts. Why does that list always catch every piece?',
      steps: { steps: [
        { tex: 'F:\\ x\\cdot x = x^2', text: 'First terms: multiply the first term of each bracket. x times x is x², the big corner of the box.' },
        { tex: 'O:\\ x\\cdot 2 = 2x,\\ \\ I:\\ 3\\cdot x = 3x', text: 'Outer and inner terms: these are the two middle strips of the box. FOIL lists them separately so that neither one is forgotten.' },
        { tex: 'L:\\ 3\\cdot 2 = 6', text: 'Last terms: multiply the second term of each bracket, which is the small corner of the box.' },
        { tex: 'x^2 + 2x + 3x + 6 = x^2 + 5x + 6', text: 'Add the four products and combine the two x-terms. FOIL works because it is just the distributive property written as a four-item list.' },
      ], answer: 'x^2 + 5x + 6' },
    },
    {
      kind: 'example',
      head: 'Another way: check with a number',
      body: 'Is (x + 3)(x + 2) really x² + 5x + 6? A single test number can catch a mistake without redoing the algebra.',
      steps: { steps: [
        { tex: 'x = 5', text: 'Pick a simple number to test. If two expressions are equal for every x, they must give the same result for x = 5, so any difference proves a mistake.' },
        { tex: '(5+3)(5+2) = 8\\cdot 7 = 56', text: 'Evaluate the factored form first: do the brackets, then multiply.' },
        { tex: '5^2 + 5\\cdot 5 + 6 = 25 + 25 + 6 = 56', text: 'Evaluate the expanded form. Follow the order of operations: the exponent (25), then the multiplication (25), then add.' },
        { tex: '56 = 56', text: 'Both forms give 56, so the expansion passes. One match does not prove it for every x, but a mismatch would prove a slip, and most slips show up this way.' },
      ], answer: '56 = 56 \\text{, so it checks out}' },
      art: flow([{ label: 'Pick x = 5' }, { label: 'Compute both forms' }, { label: 'They must agree' }], { title: 'A number settles a doubt' }),
    },
    {
      kind: 'protip',
      head: 'Draw the box before you multiply',
      body: 'For binomial times binomial, sketch a quick 2-by-2 box and label the sides. Fill each cell with one little product, then combine. The box makes it impossible to skip a patch.',
      art: areaModel([{ label: 'x', w: 2 }, { label: '4', w: 1 }], [{ label: 'x', h: 2 }, { label: '2', h: 1 }], [['x²', '4x'], ['2x', '8']], { title: 'Four cells, four pieces', total: 'x² + 6x + 8', caption: 'The box will not let you forget a term — every cell has to be filled.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: (x + 3)² is NOT x² + 9',
      body: 'Squaring a binomial means multiplying it by itself: (x + 3)(x + 3). The box has four pieces: x², 3x, 3x and 9. The two middle strips add to 6x, so the answer is x² + 6x + 9. Do not leave them out.',
      compare: { cols: [{ title: 'Correct', tex: '(x+3)^2 = x^2 + 6x + 9', lines: ['Four pieces in the box', 'A middle term'], tone: 'ok' }, { title: 'Wrong', tex: '(x+3)^2 = x^2 + 9', lines: ['Only the corners', 'Middle pieces dropped'], tone: 'bad' }], note: 'Squaring a bracket gives four pieces; two of them make the middle term.' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '3', w: 1 }], [{ label: 'x', h: 2 }, { label: '3', h: 1 }], [['x²', '3x'], ['3x', '9']], { title: 'The two middle pieces are real', total: 'x² + 6x + 9, not x² + 9', caption: 'Squaring a bracket gives four pieces. Skipping the two 3x strips loses the middle term.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: a wider garden',
      body: 'Multiply (2x + 1)(x + 3). One side now has a 2x in it, so watch the numbers in front of the x as you build the four patches.',
      steps: { steps: [
        { tex: '(2x+1)(x+3) = 2x\\cdot x + 2x\\cdot 3 + 1\\cdot x + 1\\cdot 3', text: 'Multiply each term of the first bracket by each term of the second (distributive property). That gives four patches, one for each cell of the box.' },
        { tex: '2x\\cdot x = 2x^2,\\ \\ 2x\\cdot 3 = 6x', text: 'Multiply numbers with numbers and letters with letters. 2 times 1 is 2, and x times x is x²; then 2 times 3 is 6, and the single x stays.' },
        { tex: '1\\cdot x = x,\\ \\ 1\\cdot 3 = 3', text: 'Multiplying by 1 changes nothing, so these two patches are just x and 3.' },
        { tex: '6x + x = 7x', text: 'Combine the two x-strips. They are like terms, and x means 1x, so 6 + 1 is 7. The 2x² and the 3 stay put because they are different kinds.' },
      ], answer: '2x^2 + 7x + 3' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '3', w: 1 }], [{ label: '2x', h: 2 }, { label: '1', h: 1 }], [['2x²', '6x'], ['x', '3']], { title: '(2x + 1)(x + 3)', total: '2x² + 7x + 3' }),
    },
    {
      kind: 'summary',
      head: 'Sort, distribute, draw the box',
      body: 'Like terms are the same kind of sticker — only they combine. A minus in front of parentheses flips EVERY term inside. To multiply binomials, draw the garden box: four patches, then combine the middle strips.',
      art: flow([{ label: 'Adding? Sort into piles', color: SKY }, { label: 'Subtracting? Distribute the minus', color: ROSE }, { label: 'Multiplying? Draw the box', color: EMR }], { title: 'Three jobs, three moves' }),
    },
  ],
  'A1-13': [
    {
      kind: 'objective',
      head: 'Factoring: un-multiply it',
      body: 'Today you will factor polynomials — multiplying in reverse. You know the garden\'s area; you find its sides. Every factoring problem is a little detective case.',
      art: areaModel([{ label: 'x', w: 2 }, { label: '2', w: 1 }], [{ label: 'x', h: 2 }, { label: '3', h: 1 }], [['x²', '2x'], ['3x', '6']], { title: 'x² + 5x + 6 came from here', total: 'so it factors to (x + 3)(x + 2)', caption: 'Factoring is reading the box backwards: you have the inside, and you want the edges.' }),
    },
    {
      kind: 'concept',
      head: 'Run the area model backwards',
      body: 'Multiplying turned sides into an area. Factoring starts with the area and hunts for the sides. The 6 is the product of two edge numbers, and the strips must add to 5x. So the edges are 2 and 3.',
      why: 'Multiplying fills each cell with edge times edge. Going backwards works because the cells still have to obey that rule: x² can only be x times x, and the 6 is the product of the two number edges. The two strips must add up to the middle term. Check: edges 2 and 3 give strips 2x and 3x, which total 5x, so (x + 2)(x + 3) is right.',
      art: areaModel([{ label: 'x', w: 2 }, { label: '+ ?', w: 1 }], [{ label: 'x', h: 2 }, { label: '+ ?', h: 1 }], [['x²', '3x'], ['2x', '6']], { title: 'x² + 5x + 6: which edges made this?', total: '? = 3 on top, ? = 2 on the side', alt: 'A box with cells x squared, 3x, 2x and 6. The edges are x plus an unknown number on the top and on the side', caption: 'The edges are the factors: (x + 3)(x + 2).' }),
    },
    {
      kind: 'concept',
      head: 'GCF first — always',
      body: 'Before anything fancy, pull out what EVERY term shares. In 6x + 12, both terms hold a 6, so 6x + 12 = 6(x + 2). Skipping the GCF makes every later step harder.',
      why: 'Factoring out a GCF is the distributive property read right to left: ab + ac = a(b + c). If a divides every term, you can pull it out front and what stays inside is each term divided by a. You can always check by multiplying back: 6(x + 2) = 6x + 12. Taking the greatest common factor leaves nothing more to pull out of the bracket.',
      formula: { tex: '6x + 12 = 6(x + 2)', note: 'Pull out what both terms share before you try anything else.', parts: [{ sym: '6', means: 'the largest factor both terms contain', tone: 'accent' }, { sym: '(x + 2)', means: 'what is left inside once the 6 comes out', tone: 'ok' }] },
      art: areaModel([{ label: 'x', w: 2 }, { label: '2', w: 1 }], [{ label: '6', h: 1 }], [['6x', '12']], { title: '6x + 12 = 6(x + 2)', total: 'Pull the 6 out front', caption: 'Both pieces share a 6, so it becomes the height of the box and the factor out front.' }),
    },
    {
      kind: 'concept',
      head: 'The two-number hunt',
      body: 'To factor x² + bx + c, hunt for two numbers that MULTIPLY to c and ADD to b. For x² + 7x + 12, the pair is 3 and 4. Then the answer is just (x + 3)(x + 4).',
      why: 'Expanding (x + p)(x + q) gives x² + (p + q)x + pq, so the middle coefficient is the SUM of the two numbers and the last term is their PRODUCT. Factoring just asks which p and q made those. Check: (x + 3)(x + 4) has 3 + 4 = 7 in the middle and 3 · 4 = 12 at the end.',
      formula: { tex: 'x^2 + bx + c = (x + p)(x + q)', note: 'Find a pair that multiplies to c AND adds to b.', parts: [{ sym: 'pq = c', means: 'the pair must multiply to the last number', tone: 'accent' }, { sym: 'p + q = b', means: 'and add to the middle number', tone: 'ok' }] },
      art: pairHuntFig,
    },
    {
      kind: 'concept',
      head: 'Difference of squares',
      body: 'A square minus a square splits at once: a² − b² = (a + b)(a − b). It works because the two middle strips are opposites and cancel. So x² − 25 = (x + 5)(x − 5).',
      why: 'Expand (a + b)(a − b) and you get a² − ab + ab − b². The middle pieces −ab and +ab are opposites, so they add to zero and leave a² − b². A number check: 10² − 3² = 91, and (10 + 3)(10 − 3) = 13 · 7 = 91.',
      formula: { tex: 'x^2 - a^2 = (x + a)(x - a)', note: 'The two middle pieces are equal and opposite, so they cancel.', parts: [{ sym: '+ax,\\ -ax', means: 'the middle pieces, which vanish on adding', tone: 'accent' }, { sym: '\\text{no middle term}', means: 'is the signature of this pattern', tone: 'ok' }] },
      art: areaModel([{ label: 'x', w: 2 }, { label: '5', w: 1 }], [{ label: 'x', h: 2 }, { label: '−5', h: 1 }], [['x²', '5x'], ['−5x', '−25']], { title: 'x² − 25 = (x + 5)(x − 5)', total: 'The +5x and −5x cancel', caption: 'The middle pieces are equal and opposite, so they vanish and only the two squares remain.' }),
    },
    {
      kind: 'concept',
      head: 'The signs tell you what pair to hunt',
      body: 'In x² + bx + c, the sign of c says whether the pair matches. A positive c means both have the SAME sign, and then b says which. A negative c means the pair has DIFFERENT signs.',
      why: 'A product is positive only when the two numbers have the same sign, and negative only when the signs differ. That is why the sign of c tells you which kind of pair to hunt. The sign of b then picks the pair: same-signed numbers add up to a sum with their shared sign, while for mixed signs the sum takes the sign of the number farther from zero. For example 5 and −3 give 2.',
      art: signGrid({ title: 'The last sign decides the pair', mark: '−−', caption: 'A positive c came from two same-signed numbers; a negative c came from two different ones.' }),
      compare: { cols: [{ title: 'c positive', tex: 'pq > 0', lines: ['Both same sign', 'b tells you which sign'], tone: 'accent' }, { title: 'c negative', tex: 'pq < 0', lines: ['One of each sign', 'The bigger one has b’s sign'], tone: 'warn' }], note: 'Read the last sign first and you halve the number of pairs to try.' },
    },
    {
      kind: 'example',
      head: 'Both negative: x² − 7x + 12',
      body: 'Factor x² − 7x + 12. You need two numbers that multiply to +12 and add to −7. Use the signs to narrow the search before you test pairs.',
      steps: { steps: [
        { tex: 'pq = 12,\\ \\ p + q = -7', text: 'Expanding (x + p)(x + q) gives x² + (p + q)x + pq. So we need two numbers whose product is the last term, 12, and whose sum is the middle number, −7.' },
        { tex: 'pq = 12 > 0 \\ \\Rightarrow\\ \\text{same sign}', text: 'A positive product means the two numbers share a sign. The sum is −7, which is negative, and two positives could never add to a negative, so both numbers are negative.' },
        { tex: '-3 + (-4) = -7', text: 'List the negative pairs for 12: −1 and −12, −2 and −6, −3 and −4. Their sums are −13, −8 and −7. Only −3 and −4 give the middle number.' },
        { tex: '(x-3)(x-4)', text: 'Put each number in a bracket: p = −3 gives (x + (−3)), which is (x − 3). Check by expanding: x² − 4x − 3x + 12 = x² − 7x + 12.' },
      ], answer: '(x-3)(x-4)' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '−4', w: 1 }], [{ label: 'x', h: 2 }, { label: '−3', h: 1 }], [['x²', '−4x'], ['−3x', '+12']], { title: 'x² − 7x + 12 = (x − 3)(x − 4)', total: 'Both edges negative' }),
    },
    {
      kind: 'example',
      head: 'Mixed signs: x² + 2x − 15',
      body: 'Factor x² + 2x − 15. The last number is negative, so the two numbers pull in opposite directions. Which one wins?',
      steps: { steps: [
        { tex: 'pq = -15,\\ \\ p + q = 2', text: 'Expanding (x + p)(x + q) gives x² + (p + q)x + pq, so the numbers must multiply to −15 and add to +2.' },
        { tex: 'pq < 0 \\ \\Rightarrow\\ \\text{signs differ}', text: 'A negative product happens only when the signs differ. So the sum is the difference of their sizes, and it takes the sign of the bigger one. The sum is +2, so the bigger number is the positive one.' },
        { tex: '5 - 3 = 2', text: 'The pairs that multiply to 15 are 1 and 15, or 3 and 5. We need the sizes to differ by 2, and only 3 and 5 do. Make the bigger one positive: 5 and −3.' },
        { tex: '5\\cdot(-3) = -15,\\ \\ 5 + (-3) = 2', text: 'Check both conditions. The product is −15 and the sum is 2, so (x + 5)(x − 3) is correct.' },
      ], answer: '(x+5)(x-3)' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '−3', w: 1 }], [{ label: 'x', h: 2 }, { label: '+5', h: 1 }], [['x²', '−3x'], ['+5x', '−15']], { title: 'x² + 2x − 15 = (x + 5)(x − 3)', total: 'One edge each way', caption: 'A negative last corner means the two edges disagree in sign.' }),
    },
    {
      kind: 'example',
      head: 'Gift bags: factor 6x + 12',
      body: 'You have 6x red tickets and 12 blue tickets to split into identical gift bags. What is the most bags that is sure to work for every whole number x, and what goes in each one?',
      steps: { steps: [
        { tex: '\\gcd(6, 12) = 6', text: 'Find the greatest common factor. The factors of 6 are 1, 2, 3, 6, and 6 is also a factor of 12, so 6 is the biggest number that divides both terms.' },
        { tex: '6x + 12 = 6\\cdot x + 6\\cdot 2', text: 'Rewrite each term as 6 times something. This is allowed because 6x really is 6 · x and 12 really is 6 · 2, so only the look changes, not the value.' },
        { tex: '6x + 12 = 6(x+2)', text: 'Use the distributive property backwards: ab + ac = a(b + c). That makes six bags, each with x red and 2 blue tickets. Check: 6(x + 2) = 6x + 12.' },
      ], answer: '6(x + 2)' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '2', w: 1 }], [{ label: '6', h: 1 }], [['6x', '12']], { title: '6x + 12 = 6(x + 2)', total: 'The 6 becomes the height' }),
    },
    {
      kind: 'example',
      head: 'The hunt: x² + 5x + 6',
      body: 'Find two numbers that multiply to 6 and add to 5, then use them to build the brackets.',
      steps: { steps: [
        { tex: 'pq = 6,\\ \\ p + q = 5', text: 'Expanding (x + p)(x + q) gives x² + (p + q)x + pq. So the pair must multiply to the last term, 6, and add to the middle term, 5.' },
        { tex: '1\\cdot 6: 1 + 6 = 7,\\ \\ 2\\cdot 3: 2 + 3 = 5', text: 'List the whole-number pairs that multiply to 6 and add each pair. Both numbers are positive because the product and the sum are positive. Only 2 and 3 add to 5.' },
        { tex: '(x+2)(x+3)', text: 'Put 2 and 3 into the brackets. Check by expanding: x² + 3x + 2x + 6 = x² + 5x + 6, which is what we started with.' },
      ], answer: '(x + 2)(x + 3)' },
    },
    {
      kind: 'example',
      head: 'The banner: x² + 7x + 12',
      body: 'A banner\'s area is x² + 7x + 12 square feet. Area is length times width, so finding the sides means factoring.',
      steps: { steps: [
        { tex: 'pq = 12,\\ \\ p + q = 7', text: 'Area is length times width, so we need two brackets that multiply to the area. That means two numbers that multiply to 12 and add to 7.' },
        { tex: '1\\cdot 12: 13,\\ \\ 2\\cdot 6: 8,\\ \\ 3\\cdot 4: 7', text: 'List the pairs that multiply to 12 and add each pair. All are positive because the product and the sum are both positive. Only 3 and 4 give a sum of 7.' },
        { tex: '(x+3)(x+4)', text: 'Each number goes in a bracket, and each bracket is one side of the banner. Check: x² + 4x + 3x + 12 = x² + 7x + 12.' },
      ], answer: '(x+3) \\text{ ft by } (x+4) \\text{ ft}' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '3', w: 1 }], [{ label: 'x', h: 2 }, { label: '4', h: 1 }], [['x²', '3x'], ['4x', '12']], { title: '3 × 4 = 12 and 3 + 4 = 7', total: '(x + 3)(x + 4)' }),
    },
    {
      kind: 'example',
      head: 'Split the squares: x² − 25',
      body: 'Spot the pattern: a square, a minus sign, and another square. That signature lets you factor with no hunting at all.',
      steps: { steps: [
        { tex: 'x^2 - 25 = x^2 - 5^2', text: 'Check that both terms are perfect squares. x² is x squared, and 25 is 5 squared. With a minus sign between them, this is a difference of squares.' },
        { tex: 'a^2 - b^2 = (a+b)(a-b)', text: 'Use the pattern with a = x and b = 5. It is true because expanding the right side gives −ab + ab in the middle, and those cancel.' },
        { tex: '(x+5)(x-5)', text: 'Substitute a = x and b = 5. Check by expanding: x² − 5x + 5x − 25 = x² − 25, so the middle terms cancel as promised.' },
      ], answer: '(x + 5)(x - 5)' },
    },
    {
      kind: 'example',
      head: 'Watch the signs: x² − x − 6',
      body: 'Factor x² − x − 6. The last number is negative and the middle number is a tiny −1, so the signs need careful handling.',
      steps: { steps: [
        { tex: 'pq = -6,\\ \\ p + q = -1', text: 'Expanding (x + p)(x + q) gives x² + (p + q)x + pq. So the numbers multiply to −6 and add to −1. The product is negative, so the signs differ.' },
        { tex: '1 \\text{ and } 6: \\text{differ by } 5,\\ \\ 2 \\text{ and } 3: \\text{differ by } 1', text: 'With different signs, the sum is the difference of the sizes. We need a difference of 1, so the pair is 2 and 3. The sum is negative, so the bigger number, 3, takes the minus sign.' },
        { tex: '(-3)(2) = -6,\\ \\ -3 + 2 = -1', text: 'Check both conditions with p = −3 and q = 2. The product is −6 and the sum is −1, so both work.' },
        { tex: '(x-3)(x+2)', text: 'Put the numbers into brackets. Check by expanding: x² + 2x − 3x − 6 = x² − x − 6.' },
      ], answer: '(x - 3)(x + 2)' },
    },
    {
      kind: 'example',
      head: 'Another way: run the area model backwards',
      body: 'Factor x² + 5x + 6 with an empty 2-by-2 box. Put what you know in the corners and let the box tell you the edges.',
      steps: { steps: [
        { tex: 'x^2 \\text{ top left},\\ \\ 6 \\text{ bottom right}', text: 'Put x² in one corner and 6 in the opposite corner. A cell is edge times edge, and x² can only come from x times x, so the first edges are x and x.' },
        { tex: '2\\cdot 3 = 6,\\ \\ 2x + 3x = 5x', text: 'The 6 is the product of the two number edges, and the other two cells must total 5x. Edges 2 and 3 give 2x and 3x, which add to 5x. Edges 1 and 6 would give 7x, which is wrong.' },
        { tex: '(x+2)(x+3)', text: 'Read the edges: the top edge is x + 3 and the side edge is x + 2. The edges of the box are the factors.' },
      ], answer: '(x+2)(x+3)' },
    },
    {
      kind: 'example',
      head: 'Another way: guess and check the pair',
      body: 'Factor x² + 7x + 12 by testing guesses and expanding to check each one. A wrong guess still tells you which way to adjust.',
      steps: { steps: [
        { tex: '(x+2)(x+6) = x^2 + 6x + 2x + 12 = x^2 + 8x + 12', text: 'Try the pair 2 and 6, which multiplies to 12. Expand to check it. The middle term comes out as 8x, but we need 7x, so the sum 8 is too big.' },
        { tex: 'p + q = 7 \\text{ and } pq = 12 \\ \\Rightarrow\\ 3, 4', text: 'Adjust the guess. The pair must still multiply to 12 but add to 7, not 8. The pair 3 and 4 has product 12 and sum 7.' },
        { tex: '(x+3)(x+4) = x^2 + 4x + 3x + 12 = x^2 + 7x + 12', text: 'Expand the new guess to check it. The middle term is 4x + 3x = 7x and the last term is 12, so it matches the original exactly.' },
      ], answer: '(x+3)(x+4)' },
      art: flow([{ label: 'List the factor pairs of c' }, { label: 'Add each pair' }, { label: 'Stop when a sum equals b' }], { title: 'A short list, checked in order' }),
    },
    {
      kind: 'protip',
      head: 'List the pairs, then scan the sums',
      body: 'Write every factor pair of c in a tiny table, then scan for the one that adds to b. For 12: 1·12, 2·6, 3·4 — sums 13, 8, 7. The table turns a guessing game into a checklist.',
      art: doubleLine({ label: 'pairs of 12', vals: [1, 2, 3, 4] }, { label: 'their partners', vals: [12, 6, 4, 3] }, { title: 'Every pair that multiplies to 12', caption: 'Write the pairs out, then scan their sums for the middle number.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: x² − 9 is NOT (x − 3)²',
      body: 'Careful: (x − 3)² expands to x² − 6x + 9, not x² − 9. A difference of squares needs BOTH signs: x² − 9 = (x + 3)(x − 3). One plus, one minus — that is what makes the middle cancel.',
      compare: { cols: [{ title: 'x² − 9', tex: '(x+3)(x-3)', lines: ['No middle term', 'Signs differ'], tone: 'ok' }, { title: '(x − 3)²', tex: 'x^2 - 6x + 9', lines: ['Has a middle term', 'Both signs the same'], tone: 'bad' }], note: 'Only opposite signs make the middle pieces cancel.' },
      art: areaModel([{ label: 'x', w: 2 }, { label: '−3', w: 1 }], [{ label: 'x', h: 2 }, { label: '−3', h: 1 }], [['x²', '−3x'], ['−3x', '9']], { title: '(x − 3)² is really x² − 6x + 9', total: 'Two middle pieces, both −3x', caption: 'Squaring leaves a middle term behind. Only opposite signs make the middle cancel.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: GCF then hunt',
      body: 'Factor 2x² + 14x + 24 completely. There is a number shared by every term, so deal with it before you start hunting for a pair.',
      steps: { steps: [
        { tex: '2x^2 + 14x + 24 = 2(x^2 + 7x + 12)', text: 'Pull out the GCF first. 2 divides all three terms: 2x² ÷ 2 is x², 14x ÷ 2 is 7x, and 24 ÷ 2 is 12. The bracket now holds smaller numbers.' },
        { tex: 'pq = 12,\\ \\ p + q = 7', text: 'Now factor the inside. Expanding (x + p)(x + q) gives x² + (p + q)x + pq, so the numbers must multiply to 12 and add to 7.' },
        { tex: '3\\cdot 4 = 12,\\ \\ 3 + 4 = 7', text: 'The pairs of 12 are 1 and 12, 2 and 6, and 3 and 4. Their sums are 13, 8 and 7, so only 3 and 4 work.' },
        { tex: '2(x+3)(x+4)', text: 'Keep the 2 out in front, because it is a factor of the whole expression. Check: (x + 3)(x + 4) = x² + 7x + 12, and times 2 gives 2x² + 14x + 24.' },
      ], answer: '2(x+3)(x+4)' },
      art: flow([{ label: 'Pull the GCF out first', color: SKY }, { label: 'Now the numbers are smaller', color: AMB }, { label: 'Then hunt the pair', color: EMR }], { title: 'GCF first, always' }),
    },
    {
      kind: 'summary',
      head: 'GCF, hunt, check',
      body: 'Factoring is un-multiplying: from the area back to the sides. Pull the GCF first, every time. For x² + bx + c, hunt two numbers that multiply to c and add to b — then expand to check your answer.',
      art: flow([{ label: 'Pull out any shared factor' }, { label: 'Hunt the pair for the rest' }, { label: 'Multiply back to check' }], { title: 'Three moves, every factoring' }),
    },
  ],
  'A1-14': [
    {
      kind: 'objective',
      head: 'Quadratics: the parabola',
      body: 'Today you meet the parabola, a curve shaped like the letter U. Turned upside down, it is the path of a thrown ball. You will solve equations like x² = 25 and find that squares can hide TWO answers.',
      art: parabola({ a: 1, b: -2, c: -3 }, { range: { x: [-3, 5], y: [-5, 7] }, roots: [-1, 3], title: 'x² − 2x − 3 = 0 has two roots', caption: 'A parabola meets the x-axis where the expression equals zero — usually twice.' }),
    },
    {
      kind: 'concept',
      head: 'The U shape is everywhere',
      body: 'Graph y = x² and you get a U called a parabola. A basketball shot, a fountain jet and a tossed beanbag all follow one, turned upside down. Its turning point is called the VERTEX.',
      why: 'In y = x², squaring gives the same result for a number and its opposite: (−2)² = 4 and 2² = 4. So the graph is a mirror image on the left and right. The outputs 1, 4, 9, 16 grow by bigger and bigger jumps as x increases, so the curve keeps bending upward instead of going in a straight line.',
      art: parabola({ a: -5, b: 20, c: 0 }, { range: { x: [0, 5], y: [0, 25] }, roots: [], vertex: true, xLabel: 'seconds', yLabel: 'meters', title: 'A fountain jet: h = 20t − 5t²', caption: 'Up, over, down. Anything thrown traces a parabola, and the vertex is the top of the arc.' }),
    },
    {
      kind: 'concept',
      head: 'Two ways to land',
      body: 'x² = 25 has TWO solutions: 5 and −5, because (−5) × (−5) = 25 too. The U reaches height 25 in two places, one on the left and one on the right. Give both, unless the problem asks for just one.',
      why: 'A square erases the sign: 5 · 5 = 25 and (−5)(−5) = 25. A square root asks for every number whose square is k, and for k above zero there are two of them. On the graph, the line y = 25 cuts the U in two places, at x = −5 on the left and x = 5 on the right.',
      formula: { tex: 'x^2 = k \\implies x = \\pm\\sqrt{k}', note: 'No x term? Square-root both sides — and keep BOTH answers.', parts: [{ sym: '\\pm', means: 'both the positive and negative root count', tone: 'accent' }, { sym: '\\sqrt{k}', means: 'the size of the answer, before the sign', tone: 'ok' }] },
      art: height25Fig,
    },
    {
      kind: 'concept',
      head: 'The zero-product rule',
      body: 'If two things multiply to zero, at least one of them is zero. There is no other way. So (x − 3)(x + 5) = 0 splits into x − 3 = 0 or x + 5 = 0. That gives x = 3 or x = −5.',
      why: 'Suppose ab = 0 and a is not zero. Then you can divide both sides by a, which leaves b = 0. So at least one of the two must be zero. This only works for zero: 3 · 4 = 12 does not tell you that either factor is 12, which is why the equation must equal 0 first.',
      formula: { tex: 'ab = 0 \\implies a = 0 \\ \\text{or} \\ b = 0', note: 'Nothing else multiplies to zero. That fact turns one equation into two.', parts: [{ sym: 'ab = 0', means: 'two things whose product is zero', tone: 'accent' }, { sym: '\\text{or}', means: 'at least one of them must itself be zero', tone: 'ok' }] },
      art: parabola({ a: 1, b: 2, c: -15 }, { range: { x: [-7, 5], y: [-18, 12] }, roots: [-5, 3], vertex: false, title: 'y = (x − 3)(x + 5) is zero at 3 and −5', alt: 'The parabola y = (x − 3)(x + 5) crossing the x-axis at −5 and at 3', caption: 'At x = 3 the first bracket is 0. At x = −5 the second one is.' }),
    },
    {
      kind: 'concept',
      head: 'The vertex: top of the arc',
      body: 'The vertex is the U\'s highest or lowest point — the peak of the ball\'s flight. A parabola is symmetric, so the vertex sits exactly halfway between the two landing spots.',
      why: 'The two roots are at the same height (zero), and a parabola is symmetric, so its mirror line must sit exactly halfway between them. For roots 0 and 4 the midpoint is 2. The formula −b/2a is that midpoint in general. Check with y = 4x − x²: −4 / (2 · (−1)) = 2.',
      formula: { tex: 'x_{\\text{vertex}} = \\dfrac{-b}{2a}', note: 'The parabola is symmetric, so the peak sits midway between the roots.', parts: [{ sym: '-b/2a', means: 'the x-value where the curve turns around', tone: 'accent' }, { sym: '\\text{midway}', means: 'exactly halfway between the two crossings', tone: 'ok' }] },
      art: parabola({ a: -1, b: 4, c: 0 }, { range: { x: [-2, 6], y: [-4, 6] }, roots: [0, 4], title: 'The peak sits halfway between the roots', caption: 'Roots at 0 and 4, so the vertex is at x = 2 — the parabola is symmetric about it.' }),
    },
    {
      kind: 'example',
      head: 'A negative root: x² + 3x − 10 = 0',
      body: 'Solve x² + 3x − 10 = 0. Factor first, then use the zero-product rule. Watch how a minus sign inside a bracket turns into a root on each side of zero.',
      steps: { steps: [
        { tex: 'pq = -10,\\ \\ p + q = 3', text: 'To factor we need two numbers that multiply to the last term, −10, and add to the middle term, 3. The product is negative, so the signs differ.' },
        { tex: '2 \\text{ and } 5: \\text{differ by } 3', text: 'With different signs, the sum is the difference of the sizes. The pairs of 10 are 1 and 10, or 2 and 5, and only 2 and 5 differ by 3. The sum is positive, so the bigger number, 5, is positive and the pair is 5 and −2.' },
        { tex: '(x+5)(x-2) = 0', text: 'Put the numbers into brackets. Check: x² − 2x + 5x − 10 = x² + 3x − 10, so the factoring is right.' },
        { tex: 'x + 5 = 0 \\ \\text{or} \\ x - 2 = 0', text: 'Use the zero-product rule. The product is zero, and nothing else multiplies to zero, so at least one of the brackets must be zero.' },
        { tex: 'x = -5 \\ \\text{or} \\ x = 2', text: 'Solve each bracket by undoing the operation on both sides: subtract 5 from x + 5 = 0, and add 2 to x − 2 = 0.' },
      ], answer: '-5 \\text{ and } 2' },
      art: parabola({ a: 1, b: 3, c: -10 }, { range: { x: [-7, 4], y: [-14, 8] }, roots: [-5, 2], vertex: false, title: 'It crosses at −5 and at 2', caption: 'A root can sit left of zero. The curve cuts the axis on both sides here.' }),
    },
    {
      kind: 'example',
      head: 'Both roots negative: x² + 7x + 12 = 0',
      body: 'Everything in this equation is positive, but the answers are not. Factor, split with the zero-product rule, and see why plus signs inside give minus signs outside.',
      steps: { steps: [
        { tex: 'pq = 12,\\ \\ p + q = 7 \\ \\Rightarrow\\ 3, 4', text: 'Find two numbers that multiply to 12 and add to 7. Both are positive because the product and sum are positive. Of the pairs 1 and 12, 2 and 6, 3 and 4, only 3 and 4 add to 7.' },
        { tex: '(x+3)(x+4) = 0', text: 'Put the numbers into brackets. Check: x² + 4x + 3x + 12 = x² + 7x + 12, so the factoring is right.' },
        { tex: 'x + 3 = 0 \\ \\text{or} \\ x + 4 = 0', text: 'Use the zero-product rule. Two things multiply to zero, so at least one of them is zero.' },
        { tex: 'x = -3 \\ \\text{or} \\ x = -4', text: 'Subtract 3 from both sides of the first equation and 4 from both sides of the second. A plus inside the bracket gives a minus outside, because x has to cancel the number.' },
      ], answer: '-3 \\text{ and } {-4}' },
      art: parabola({ a: 1, b: 7, c: 12 }, { range: { x: [-7, 1], y: [-3, 10] }, roots: [-4, -3], vertex: false, title: 'Both crossings sit left of the origin', caption: 'Positive numbers inside the brackets give negative roots — set x + 3 to zero and x must be −3.' }),
    },
    {
      kind: 'concept',
      head: 'A negative a turns the U upside down',
      body: 'The sign of a decides which way the parabola opens. Positive a gives a U with a lowest point; negative a gives an arch with a highest point. Anything thrown into the air has a negative a.',
      why: 'The x² part is never negative, so a · x² has the sign of a. When a is positive, that term pushes the curve up on both sides, which makes a bowl. When a is negative it pushes down on both sides, which makes an arch. Test x = 10 in y = −x² + 2x + 3: it is −77, far below the axis, so the ends point down.',
      art: parabola({ a: -1, b: 2, c: 3 }, { range: { x: [-3, 5], y: [-6, 6] }, roots: [-1, 3], title: 'a = −1, so it opens downward', caption: 'The vertex is now the top of the arc rather than the bottom of a bowl.' }),
      formula: { tex: 'y = ax^2 + bx + c', note: 'The sign of a alone decides whether the vertex is a peak or a floor.', parts: [{ sym: 'a > 0', means: 'opens upward, and the vertex is the minimum', tone: 'ok' }, { sym: 'a < 0', means: 'opens downward, and the vertex is the maximum', tone: 'bad' }] },
    },
    {
      kind: 'example',
      head: 'Solve x² = 25',
      body: 'There is a square and a number but no x term. Which tool undoes a square, and how many answers does it give?',
      steps: { steps: [
        { tex: 'x^2 = 25', text: 'The equation has only an x² and a number, so factoring is not needed. Undo the squaring with a square root.' },
        { tex: 'x = \\pm\\sqrt{25}', text: 'Take the square root of both sides, which keeps the equation balanced. Squaring erases signs, so both a positive and a negative root must be kept. That is what ± means.' },
        { tex: 'x = \\pm 5', text: 'Evaluate: the square root of 25 is 5, so the answers are +5 and −5.' },
        { tex: '5^2 = 25,\\ \\ (-5)^2 = 25', text: 'Check both in the original equation. 5 times 5 is 25, and a negative times a negative is positive, so (−5)(−5) is 25 too.' },
      ], answer: 'x = 5 \\text{ or } x = -5' },
      art: parabola({ a: 1, b: 0, c: -25 }, { range: { x: [-7, 7], y: [-28, 12] }, roots: [-5, 5], title: 'Two answers: x = 5 and x = −5', caption: 'The curve crosses twice, which is why the negative root is just as real as the positive one.' }),
    },
    {
      kind: 'example',
      head: 'Zero-product: (x − 3)(x + 5) = 0',
      body: 'Two brackets multiply to zero. The equation is already factored, so what does that tell you about the brackets?',
      steps: { steps: [
        { tex: 'ab = 0 \\ \\Rightarrow\\ a = 0 \\ \\text{or} \\ b = 0', text: 'The zero-product rule says that if two things multiply to zero, at least one of them is zero. It works because a nonzero number times a nonzero number is never zero.' },
        { tex: 'x - 3 = 0 \\ \\text{or} \\ x + 5 = 0', text: 'Make each bracket its own equation set equal to zero. We do not know which one is zero, so we must try both.' },
        { tex: 'x = 3 \\ \\text{or} \\ x = -5', text: 'Solve each one by undoing it on both sides: add 3 to the first, and subtract 5 from the second.' },
        { tex: '(3-3)(3+5) = 0\\cdot 8 = 0,\\ \\ (-5-3)(-5+5) = (-8)\\cdot 0 = 0', text: 'Check both answers in the original equation. In each case one bracket turns into 0, so the whole product is 0.' },
      ], answer: 'x = 3 \\text{ or } x = -5' },
    },
    {
      kind: 'example',
      head: 'Factor then solve: x² − 5x + 6 = 0',
      body: 'This equation is not factored yet. Factor it first, and then use the zero-product rule to turn it into two easy equations.',
      steps: { steps: [
        { tex: 'pq = 6,\\ \\ p + q = -5', text: 'To factor we need two numbers that multiply to 6 and add to −5. The product is positive, so they share a sign, and the sum is negative, so both are negative.' },
        { tex: '(-2)(-3) = 6,\\ \\ -2 + (-3) = -5', text: 'The negative pairs for 6 are −1 and −6 (sum −7), and −2 and −3 (sum −5). Only −2 and −3 work.' },
        { tex: '(x-2)(x-3) = 0', text: 'Put the numbers into brackets. Check: x² − 3x − 2x + 6 = x² − 5x + 6, so the factoring is right.' },
        { tex: 'x - 2 = 0 \\ \\text{or} \\ x - 3 = 0', text: 'Use the zero-product rule. The product is zero, so at least one of the brackets must be zero.' },
        { tex: 'x = 2 \\ \\text{or} \\ x = 3', text: 'Solve each equation by adding to both sides: add 2 to the first and 3 to the second.' },
      ], answer: '2 \\text{ and } 3' },
      art: parabola({ a: 1, b: -5, c: 6 }, { range: { x: [-1, 6], y: [-3, 7] }, roots: [2, 3], vertex: false, title: '(x − 2)(x − 3) = 0', caption: 'Factor, set each bracket to zero, and the two crossings are your answers.' }),
    },
    {
      kind: 'example',
      head: 'The dropped ball: h = 45 − 5t²',
      body: 'A ball drops from a balcony, and its height is h = 45 − 5t². When does it land? Think about what the height is at the moment it lands.',
      steps: { steps: [
        { tex: '0 = 45 - 5t^2', text: 'Height h is measured above the ground, so the ball lands when h is 0. Replace h with 0 to turn the question into an equation.' },
        { tex: '5t^2 = 45', text: 'Add 5t² to both sides. Adding the same thing on each side keeps the equation balanced, and it makes the t² term positive.' },
        { tex: 't^2 = 9', text: 'Divide both sides by 5. Dividing both sides by the same number keeps the equation balanced and leaves t² alone.' },
        { tex: 't = \\pm 3', text: 'Take the square root of both sides. Squaring erases signs, so both 3 and −3 square to 9.' },
        { tex: 't = 3', text: 'Pick the answer that makes sense. Time cannot be negative here, because t = −3 would be before the ball was dropped. Check: 45 − 5 · 9 = 0.' },
      ], answer: '3 \\text{ seconds}' },
    },
    {
      kind: 'example',
      head: 'The fountain jet: h = 20t − 5t²',
      body: 'Water leaves the spout and lands when the height is zero. Set the height to 0 and factor, because there is a plain t term this time, so taking a square root will not work.',
      steps: { steps: [
        { tex: '20t - 5t^2 = 0', text: 'The water lands when h is 0, so set the height expression equal to zero. Now the equation has zero on one side, which is what factoring needs.' },
        { tex: '20t - 5t^2 = 5t(4 - t)', text: 'Factor out the greatest common factor, 5t. Check: 5t · 4 is 20t and 5t · t is 5t², so multiplying back gives the original.' },
        { tex: '5t = 0 \\ \\text{or} \\ 4 - t = 0', text: 'Use the zero-product rule. The product is zero, so at least one of the two factors must be zero.' },
        { tex: 't = 0 \\ \\text{or} \\ t = 4', text: 'Solve each one. Divide 5t = 0 by 5, and add t to both sides of 4 − t = 0.' },
        { tex: 't = 4', text: 'Interpret the answers. t = 0 is the moment the water leaves the spout, so it is the launch, not the landing. The splash-down is at t = 4.' },
      ], answer: 't = 4 \\text{ seconds}' },
      art: parabola({ a: -5, b: 20, c: 0 }, { range: { x: [-1, 5], y: [-6, 26] }, roots: [0, 4], xLabel: 'seconds', yLabel: 'meters', title: 'Up, over, and back down', caption: 'It leaves the ground at t = 0 and returns at t = 4, peaking exactly halfway between.' }),
    },
    {
      kind: 'example',
      head: 'Another way: a table of values',
      body: 'Solve x² − 5x + 6 = 0 without factoring. Try inputs one by one and look for the ones that make the expression equal zero.',
      steps: { steps: [
        { tex: 'x = 1:\\ \\ 1 - 5 + 6 = 2', text: 'Put x = 1 into the expression and evaluate. 1² is 1, then 1 − 5 is −4, and −4 + 6 is 2. That is not zero, so 1 is not a solution.' },
        { tex: 'x = 2:\\ \\ 4 - 10 + 6 = 0,\\ \\ x = 3:\\ \\ 9 - 15 + 6 = 0', text: 'Try 2 and 3. Both make the expression exactly 0. A solution of the equation is an x that makes the expression zero, so both are solutions.' },
        { tex: 'x = 0: 6,\\ \\ x = 4: 2', text: 'Check the neighbors. The values are 6, 2, 0, 0, 2 along the row. They fall to zero and rise again, so the U-shape has turned around and there are no more zeros.' },
        { tex: 'x = 2 \\ \\text{or} \\ x = 3', text: 'Read off the zeros. These match what factoring gives: (x − 2)(x − 3) = 0. A table only finds roots that are easy numbers, so it is a check rather than a method for every equation.' },
      ], answer: '2 \\text{ and } 3' },
      art: plotGrid([{ x: 0, y: 6 }, { x: 1, y: 2 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 2 }], { join: true, range: { x: [0, 5], y: [0, 7] }, title: 'The table traces the U', caption: 'Plot a few rows and the curve shows you where it touches zero.' }),
    },
    {
      kind: 'example',
      head: 'Another way: use the arc\'s symmetry',
      body: 'For the fountain h = 20t − 5t², find the peak without new tools. A parabola is symmetric, so use the two moments the water is at ground level.',
      steps: { steps: [
        { tex: '20t - 5t^2 = 5t(4 - t) = 0 \\ \\Rightarrow\\ t = 0 \\ \\text{or} \\ t = 4', text: 'Set h = 0, factor out 5t, and use the zero-product rule. The water is at ground height at t = 0 (launch) and t = 4 (landing).' },
        { tex: 't = \\dfrac{0 + 4}{2} = 2', text: 'The arc is symmetric, so the peak is exactly halfway between two moments at the same height. Up-time equals down-time, so the middle of 0 and 4 is 2.' },
        { tex: 'h = 20(2) - 5(2)^2 = 40 - 20 = 20', text: 'Put t = 2 into the height formula. Follow the order of operations: the exponent first (2² = 4), then multiply (5 · 4 = 20 and 20 · 2 = 40), then subtract.' },
      ], answer: '20 \\text{ meters, at } t = 2' },
    },
    {
      kind: 'protip',
      head: 'Get zero on one side first',
      body: 'The zero-product rule ONLY works when the product equals zero. Before factoring, move everything to one side so the equation reads ... = 0. Then factor, split, and solve each piece.',
      art: flow([{ label: 'Move everything to one side', color: SKY }, { label: 'Now it equals zero', color: AMB }, { label: 'Only then can you factor', color: EMR }], { title: 'Zero first, factor second', caption: 'The zero-product rule only works when the other side really is zero.' }),
    },
    {
      kind: 'trap',
      head: 'Trap: x² = 25 is not just x = 5',
      body: 'Half the answer is hiding! (−5)² = 25 too, so x² = 25 has solutions 5 AND −5. Only drop the negative root when the story forbids it — like a length or a time.',
      compare: { cols: [{ title: 'Both roots', tex: 'x = \\pm 5', lines: ['5² = 25', '(−5)² = 25'], tone: 'ok' }, { title: 'One root', tex: 'x = 5', lines: ['Half the answer', 'The curve crosses twice'], tone: 'bad' }], note: 'The parabola meets the axis twice, so there are two answers.' },
      art: parabola({ a: 1, b: 0, c: -25 }, { range: { x: [-7, 7], y: [-28, 12] }, roots: [-5, 5], title: 'y = x² − 25 is zero in two places', caption: 'x² = 25 means x² − 25 = 0, and that happens at −5 and at 5.' }),
    },
    { kind: 'trap', head: 'Trap: from x² = 36, x is 6, NOT 18', body: 'Do not divide by 2 — squaring is not doubling. x² means x times x, so undo it with a square root: x = 6 (or −6). Dividing 36 by 2 to get 18 answers a completely different question.' },
    {
      kind: 'challenge',
      head: 'Extra credit: the toy rocket peak',
      body: 'A toy rocket follows h = 30t − 5t², with h in meters after t seconds. Find its maximum height. You do not need the vertex formula, because you can find when the flight starts and ends.',
      steps: { steps: [
        { tex: '30t - 5t^2 = 5t(6 - t) = 0', text: 'The rocket is at ground level when h is 0. Set the height to zero and factor out the greatest common factor 5t. Check: 5t · 6 is 30t and 5t · t is 5t².' },
        { tex: 't = 0 \\ \\text{or} \\ t = 6', text: 'Use the zero-product rule: one of the factors 5t or 6 − t must be zero. That gives the launch time and the landing time.' },
        { tex: 't = \\dfrac{0 + 6}{2} = 3', text: 'A parabola is symmetric, so the peak is exactly halfway between the two ground-level times. The midpoint of 0 and 6 is 3.' },
        { tex: 'h = 30(3) - 5(3)^2 = 90 - 45 = 45', text: 'Put t = 3 into the height formula. The exponent comes first (3² = 9), then 5 · 9 = 45 and 30 · 3 = 90, and then subtract.' },
      ], answer: '45 \\text{ meters}' },
      art: parabola({ a: -5, b: 30, c: 0 }, { range: { x: [-1, 7], y: [-12, 56] }, roots: [0, 6], xLabel: 'seconds', yLabel: 'meters', title: 'The peak sits halfway between the roots' }),
    },
    {
      kind: 'summary',
      head: 'Two roots, one rule, one peak',
      body: 'A parabola is the path of every thrown ball, and x² = 25 lands two ways: 5 and −5. To solve by factoring, get zero on one side, factor, then use the zero-product rule. The vertex sits halfway between the landing spots.',
      art: parabola({ a: 1, b: -2, c: -3 }, { range: { x: [-3, 5], y: [-5, 7] }, roots: [-1, 3], title: 'Two roots, with the vertex halfway between' }),
    },
  ],
};
