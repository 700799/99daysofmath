import type { Domain } from '../types/problem';

export interface GeniusTip {
  text: string;
  domain?: Domain; // undefined = works anywhere
}

// Short "wow" tricks and test strategies, sprinkled onto correct-answer
// cards about 1 time in 4. Domain-tagged tips are preferred when they match
// the problem being solved.
export const GENIUS_TIPS: GeniusTip[] = [
  // General mental math
  { text: 'To multiply by 5, multiply by 10 and cut it in half: 24 × 5 = 240 ÷ 2 = 120.' },
  { text: 'To multiply by 9, multiply by 10 and subtract one copy: 9 × 7 = 70 − 7 = 63.' },
  { text: 'Adding 99? Add 100, then take 1 back.' },
  { text: 'Doubling and halving keeps a product the same: 16 × 25 = 8 × 50 = 4 × 100 = 400.' },
  { text: 'A number is divisible by 3 if its digits add to a multiple of 3. 471 → 4+7+1 = 12 ✓' },
  { text: 'A number is divisible by 9 if its digits add to a multiple of 9. 243 → 9 ✓' },
  { text: 'Even number? Divisible by 2. Ends in 0 or 5? Divisible by 5.' },
  { text: 'Multiplying by 4 = doubling twice. 35 × 4 → 70 → 140.' },
  { text: 'Multiplying by 25? Multiply by 100 and divide by 4: 25 × 32 = 3200 ÷ 4 = 800.' },
  { text: 'Subtracting from 1000: subtract each digit from 9, the last from 10. 1000 − 387 = 613.' },
  { text: 'Squares end in 0,1,4,5,6, or 9 — never 2,3,7,8. Instant answer-check!' },
  { text: '11 × any two-digit number: add the digits and tuck the sum in the middle. 11 × 35 → 3(3+5)5 = 385. If the sum is 10 or more, carry the 1: 11 × 48 = 528.' },
  // Test strategy
  { text: 'MAP strategy: estimate FIRST, then compute. If your answer is far from the estimate, recheck.' },
  { text: 'MAP strategy: questions get harder when you do well — a tough question means you are winning.' },
  { text: 'On multiple choice, cross out the impossible answers first. Even removing one boosts your odds.' },
  { text: 'Read the question twice: once for the story, once for what it actually asks.' },
  { text: 'Units are a free hint: an area answer needs square units, volume needs cubic units.' },
  { text: 'Stuck? Swap in smaller, friendlier numbers, solve that, then redo it with the real numbers.' },
  { text: 'Check subtraction by adding back up; check division by multiplying back.' },
  { text: 'Draw it! A quick sketch turns most word problems into picture problems.' },
  // 5.F
  { text: 'Each place is worth exactly 10× the place to its right — that is the whole place-value system in one fact.', domain: '5.F' },
  { text: 'Fractions only add when the pieces match. Different denominators? Resize the pieces first.', domain: '5.F' },
  { text: 'Dividing by a fraction? "How many fit?" 6 ÷ ½ asks how many halves fit in 6 — that is 12.', domain: '5.F' },
  { text: 'Comparing decimals: pad with zeros so they are the same length. 0.5 vs 0.45 → 0.50 vs 0.45.', domain: '5.F' },
  { text: 'A quarter (0.25) of a number is the number ÷ 4 — way faster than long multiplication.', domain: '5.F' },
  { text: 'Volume = how many unit cubes fit: one layer = length × width, then stack the layers.', domain: '5.F' },
  { text: 'Coordinates: run before you jump — across (x) first, then up (y).', domain: '5.F' },
  // 6.RP
  { text: '10% is always one decimal shift: 10% of 84 = 8.4. Build other percents from it!', domain: '6.RP' },
  { text: '5% = half of 10%. 15% = 10% + 5%. You can build ANY percent from 10% and 1%.', domain: '6.RP' },
  { text: 'Percent of a number is reversible: 8% of 25 = 25% of 8 = 2. Pick the easier one!', domain: '6.RP' },
  { text: 'Unit rates make comparisons instant: price ÷ amount, then compare per-1 values.', domain: '6.RP' },
  { text: 'A ratio table is just skip-counting both columns at once.', domain: '6.RP' },
  // 6.NS
  { text: 'Dividing decimals? Slide BOTH decimal points right until the divisor is whole. 3.6 ÷ 0.9 = 36 ÷ 9.', domain: '6.NS' },
  { text: 'Keep–Change–Flip works because dividing by a number = multiplying by its reciprocal.', domain: '6.NS' },
  { text: 'On a number line, "greater" always means "further right" — even for negatives. −2 > −7!', domain: '6.NS' },
  { text: 'Absolute value is distance, and distance is never negative.', domain: '6.NS' },
  { text: 'GCF hides in prime factors: break both numbers down and multiply the shared primes.', domain: '6.NS' },
  // 6.EE
  { text: 'A variable is just a box holding a number you have not met yet.', domain: '6.EE' },
  { text: 'Whatever you do to one side of an equation, do to the other — it is a balance scale.', domain: '6.EE' },
  { text: 'Check a "solution" by substituting it back in. If both sides match, it is right — guaranteed.', domain: '6.EE' },
  { text: '3(x + 2) means the 3 multiplies EVERYTHING inside: 3x AND 6.', domain: '6.EE' },
  { text: 'x means 1x. So x + x = 2x, and 5x − x = 4x.', domain: '6.EE' },
  // 6.G
  { text: 'Every parallelogram is a rectangle in disguise — slice a triangle off one end and slide it to the other.', domain: '6.G' },
  { text: 'A triangle is half of a parallelogram with the same base and height — that is where the ½ in ½bh comes from.', domain: '6.G' },
  { text: 'Weird shape? Cut it into rectangles and triangles, then add the pieces.', domain: '6.G' },
  { text: 'Surface area = unfold the box and add up the faces. Boxes have 3 matching PAIRS.', domain: '6.G' },
  { text: 'Same x-coordinates → vertical segment; same y-coordinates → horizontal. Just subtract the other pair.', domain: '6.G' },
  // 6.SP
  { text: 'The mean is the "fair share": pool everything, deal it out equally.', domain: '6.SP' },
  { text: 'One crazy value drags the mean but barely moves the median. Outliers? Trust the median.', domain: '6.SP' },
  { text: 'Always sort the data before finding the median — the middle of a mess is meaningless.', domain: '6.SP' },
  { text: 'Box plot speed-read: the line in the box is the median, the box holds the middle half.', domain: '6.SP' },
  { text: 'Range tells you spread, not center: max − min in one subtraction.', domain: '6.SP' },
  // Algebra 1
  { text: 'Always CHECK an equation: plug your x back in. Ten seconds now beats a wrong answer forever.', domain: 'A1' },
  { text: 'An equation is a balance scale — any move you make must hit BOTH sides.', domain: 'A1' },
  { text: 'In y = mx + b, b is where you START and m is how you MOVE. Read lines like a story.', domain: 'A1' },
  { text: 'Slope shortcut: down-hill lines are negative before you compute anything. Eyeball first!', domain: 'A1' },
  { text: 'Flip the inequality sign ONLY when you multiply or divide by a negative — adding never flips it.', domain: 'A1' },
  { text: 'x³ · x⁴ = x⁷ — multiplying powers ADDS the exponents. Count the copies!', domain: 'A1' },
  { text: 'Factoring check: multiply your factors back out. If it does not rebuild the original, hunt again.', domain: 'A1' },
  { text: 'x² = 25 has TWO answers: 5 and −5. Squares hide a mirror twin.', domain: 'A1' },
  { text: '“5 less than twice n” is 2n − 5, never 5 − 2n. The phrase reads backwards on purpose.', domain: 'A1' },
  { text: 'Move the SMALLER x-team across the equals sign — the x-term stays positive and sign slips vanish.', domain: 'A1' },
  { text: 'The inequality flips ONLY when you multiply or divide by a negative. Adding a negative changes nothing.', domain: 'A1' },
  { text: 'Test an inequality answer with x = 0: five seconds, and a missing flip has nowhere to hide.', domain: 'A1' },
  { text: 'f(3) is not “f times 3” — the parentheses are the machine\'s mouth, and 3 is the snack you feed it.', domain: 'A1' },
  { text: 'To undo a two-step machine, walk backwards: last operation first. Out of socks-then-shoes comes shoes-then-socks.', domain: 'A1' },
  { text: 'Slope shortcut: same y-values means slope 0 (flat road); same x-values means undefined (a wall).', domain: 'A1' },
  { text: 'In y = mx + b, b happens ONCE (the starting amount) and m happens EVERY step. Ask each number which it is.', domain: 'A1' },
  { text: 'Check a system\'s answer in BOTH equations — one equation happy is only half a solution.', domain: 'A1' },
  { text: 'You can add exponents only on the SAME base: x³ · x² = x⁵, but x³ · y² refuses to merge.', domain: 'A1' },
  { text: 'When x goes up by equal steps: constant differences = linear, constant RATIOS = exponential. Check every row, not just one.', domain: 'A1' },
  { text: '(x + 5)² = x² + 10x + 25 — three terms. The middle one is the piece everyone forgets.', domain: 'A1' },
  { text: 'After factoring, multiply back. If it does not rebuild the original exactly, the factoring is wrong.', domain: 'A1' },
  { text: 'A parabola\'s vertex sits exactly halfway between its two x-intercepts — symmetry does the work for you.', domain: 'A1' },
  // Precalculus
  { text: 'In f(x − 3) the graph moves RIGHT 3. Minus moves right — the sneakiest rule in precalc.', domain: 'PC' },
  { text: 'Composition runs inside-out: in f(g(x)), machine g goes first. Read it like nested parentheses.', domain: 'PC' },
  { text: 'A log is a question: log base 2 of 32 asks "2 to what power is 32?" Count the doublings — 5.', domain: 'PC' },
  { text: 'Multiplying inside a log becomes adding outside: log(AB) = log A + log B. Logs turn × into +.', domain: 'PC' },
  { text: 'sin²θ + cos²θ = 1 is just the Pythagorean theorem wearing a circle costume.', domain: 'PC' },
  { text: 'π radians = 180°. Every conversion is that one fact with a fraction attached.', domain: 'PC' },
  { text: 'Amplitude is HALF the peak-to-trough distance; the midline is the level it wiggles around.', domain: 'PC' },
  { text: 'Period of sin(bx) is 360° ÷ b — for positive b, a bigger b squeezes the wave tighter.', domain: 'PC' },
  { text: 'Cancel common factors first. Then vertical asymptotes come from the BOTTOM of a fraction, and zeros come from the top.', domain: 'PC' },
  { text: 'Term n of a sequence has taken (n − 1) jumps, not n. The first term has jumped zero times.', domain: 'PC' },
  { text: 'Adding 1 + 2 + … + n? Pair the ends: n(n + 1)/2. Gauss did it in seconds as a kid.', domain: 'PC' },
  { text: 'A limit asks where a function is HEADING, not where it lands — a hole cannot stop the journey.', domain: 'PC' },
];

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// Deterministic per-problem: ~1 in 4 problems shows a tip (stable across
// re-renders), preferring tips tagged with the problem's domain.
export function tipForProblem(problemId: string, domain: Domain): GeniusTip | null {
  const h = hashStr(problemId);
  if (h % 4 !== 0) return null;
  const pool = [
    ...GENIUS_TIPS.filter((t) => t.domain === domain),
    ...GENIUS_TIPS.filter((t) => !t.domain),
  ];
  return pool[h % pool.length] ?? null;
}
