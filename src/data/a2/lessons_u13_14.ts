import type { Lesson } from '../lessons';

// Algebra 2 lessons, units 13 and 14: conic sections (circle, parabola,
// ellipse, hyperbola), then counting, probability and the binomial theorem.
export const A2_LESSONS_U13_14: Lesson[] = [
  // ---------------- A2 Unit 13: Conic sections ----------------
  {
    domain: 'A2', unit: 13, title: 'Conic sections',
    objective: 'Write and read the equations of circles, parabolas, ellipses and hyperbolas, find their centers, vertices, foci and asymptotes, and tell the four apart from an equation.',
    concept: [
      'A CIRCLE is every point at distance r from a center (h, k). Its equation is (x − h)² + (y − k)² = r², which is the Pythagorean theorem for the triangle from the center to the point. If the equation is expanded, such as x² + y² − 6x + 4y − 12 = 0, complete the square on the x terms and on the y terms to get back to this form.',
      'A PARABOLA is every point that is the same distance from a point (the FOCUS) as from a line (the DIRECTRIX). With the vertex at the origin, focus (0, p) and directrix y = −p, the equation is x² = 4py. The vertex is halfway between the focus and the directrix. A sideways parabola trades the letters: y² = 4px has focus (p, 0) and directrix x = −p. If the vertex moves to (h, k), write x − h for x and y − k for y, as with a circle.',
      'An ELLIPSE is every point whose distances to two foci add to 2a. Centered at the origin with a horizontal long axis: x²/a² + y²/b² = 1, with vertices (±a, 0), co-vertices (0, ±b) and foci (±c, 0), where c² = a² − b². The larger denominator is a² and tells you which axis is the long one.',
      'A HYPERBOLA is every point whose distances to two foci differ by 2a. Opening left and right: x²/a² − y²/b² = 1, with vertices (±a, 0), asymptotes y = ±(b/a)x and foci (±c, 0), where c² = a² + b². The positive term tells you which way it opens.',
      'To tell them apart, look at the squared terms. Only one squared term: parabola. Both, with opposite signs: hyperbola. Both, with the same sign: ellipse, or a circle if the two coefficients are equal.',
    ],
    examples: [
      { q: 'Find the center and radius of x² + y² + 8x − 2y − 8 = 0.', steps: ['Group and move the constant: (x² + 8x) + (y² − 2y) = 8.', 'Complete each square. Half of 8 is 4 and 4² = 16. Half of −2 is −1 and (−1)² = 1. Add 16 and 1 to both sides: (x + 4)² + (y − 1)² = 8 + 16 + 1 = 25.', 'Read the form: x + 4 is x − (−4), so h = −4. k = 1. r = √25 = 5.'], answer: 'center (−4, 1), radius 5' },
      { q: 'A parabola has vertex (0, 0) and focus (0, 2). Write its equation and its directrix.', steps: ['The focus is 2 above the vertex, so p = 2.', 'Use x² = 4py: x² = 4(2)y = 8y.', 'The directrix is the same distance on the other side of the vertex: y = −2.'], answer: 'x² = 8y, directrix y = −2' },
      { q: 'Find the vertices and foci of the ellipse x²/100 + y²/36 = 1 and of the hyperbola x²/36 − y²/64 = 1.', steps: ['Ellipse: a² = 100 and b² = 36, so a = 10 and b = 6. Vertices are (±10, 0).', 'Ellipse foci: c² = a² − b² = 100 − 36 = 64, so c = 8 and the foci are (±8, 0).', 'Hyperbola: a² = 36 and b² = 64, so a = 6 and b = 8. Vertices are (±6, 0) and the asymptotes are y = ±(8/6)x = ±(4/3)x.', 'Hyperbola foci: c² = a² + b² = 36 + 64 = 100, so c = 10 and the foci are (±10, 0).'], answer: 'ellipse: vertices (±10, 0), foci (±8, 0); hyperbola: vertices (±6, 0), foci (±10, 0)' },
    ],
    practice: [
      { q: 'What is the radius of the circle x² + y² − 4x + 10y − 7 = 0?', answers: ['6', 'r = 6', 'r=6'], steps: ['A circle hides its radius until both squares are completed.', 'Group the terms and move the constant: (x² − 4x) + (y² + 10y) = 7.', 'Half of −4 squared is 4 and half of 10 squared is 25, so add both to each side.', 'Written with squared brackets, the equation becomes (x − 2)² + (y + 5)² = 7 + 4 + 25 = 36.', 'The right side is the radius squared, so the radius is √36 = 6.'] },
      { q: 'An ellipse has equation x²/25 + y²/16 = 1. Its foci are at (±c, 0). What is c?', answers: ['3', 'c = 3', 'c=3'], steps: ['In an ellipse the foci sit inside the vertices, so the rule subtracts.', 'The larger denominator is a² = 25 and the smaller is b² = 16.', 'Use the ellipse rule c² = a² − b², which here gives c² = 25 − 16 = 9.', 'Take the positive square root to get c = 3.'] },
    ],
    watchOut: 'The focus rules have opposite signs: c² = a² − b² for an ellipse (foci inside the vertices) and c² = a² + b² for a hyperbola (foci outside). Also, the right side of a circle equation is r², not r: (x − 1)² + y² = 9 has radius 3. And (x + 4)² means the center has x-coordinate −4.',
  },

  // ---------------- A2 Unit 14: Counting, probability and the binomial theorem ----------------
  {
    domain: 'A2', unit: 14, title: 'Counting, probability and the binomial theorem',
    objective: 'Count outcomes with the counting principle, permutations and combinations, expand (a + b)ⁿ with Pascal\'s triangle and the binomial theorem, and find probabilities by counting.',
    concept: [
      'The COUNTING PRINCIPLE: if one decision can be made in m ways and the next in n ways, together they can be made in m × n ways. Keep multiplying for more decisions. A tree diagram shows why: every first choice branches into all the second choices.',
      'n FACTORIAL, written n!, is n × (n − 1) × … × 2 × 1, and 0! = 1. It counts the orders of n different things. A PERMUTATION is an ordered arrangement of r things from n: nPr = n! ÷ (n − r)!, which is just the first r factors of n!. Example: 5P3 = 5 × 4 × 3 = 60.',
      'A COMBINATION is a group of r things from n where order does not matter: nCr = n! ÷ (r!(n − r)!). It equals nPr ÷ r!, because each group was counted once for each of its r! orders. Example: 5C3 = 60 ÷ 6 = 10. Also nCr = nC(n − r).',
      'PASCAL\'S TRIANGLE has 1 at the ends of each row, and every other entry is the sum of the two above it. Entry r of row n (counting from 0) is nCr. Row 4 is 1, 4, 6, 4, 1.',
      'The BINOMIAL THEOREM: (a + b)ⁿ is the sum of the terms nCr × aⁿ⁻ʳ × bʳ for r = 0 to n. The coefficients are row n of Pascal\'s triangle, the powers of a fall and the powers of b rise. When all outcomes are equally likely, probability = (number of good outcomes) ÷ (number of all outcomes), and combinations count both.',
    ],
    examples: [
      { q: 'A club has 8 members. (a) In how many ways can it pick a president, a secretary and a treasurer? (b) In how many ways can it pick a group of 3 to clean up?', steps: ['(a) The three jobs are different, so order matters: 8P3 = 8 × 7 × 6 = 336.', '(b) The clean-up group has no roles, so order does not matter: 8C3 = 336 ÷ 3!.', '3! = 6, and 336 ÷ 6 = 56.'], answer: '(a) 336 ways, (b) 56 ways' },
      { q: 'Expand (x + 3)³.', steps: ['Row 3 of Pascal\'s triangle is 1, 3, 3, 1.', 'Attach falling powers of x and rising powers of 3: 1·x³ + 3·x²·3 + 3·x·3² + 1·3³.', 'Simplify each term: x³ + 9x² + 27x + 27.', 'Check with x = 1: (1 + 3)³ = 64 and 1 + 9 + 27 + 27 = 64.'], answer: 'x³ + 9x² + 27x + 27' },
      { q: 'A box holds 6 good bulbs and 2 broken ones. You take 2 at random. What is the probability that both are good?', steps: ['All pairs: 8C2 = (8 × 7) ÷ 2 = 28.', 'Pairs of good bulbs: 6C2 = (6 × 5) ÷ 2 = 15.', 'Probability = 15 ÷ 28. The fraction 15/28 is already in lowest terms.'], answer: '15/28' },
    ],
    practice: [
      { q: 'A coach must choose 2 captains from a team of 9 players. The two captains have the same role. How many different pairs are possible?', answers: ['36', '36 pairs', '36 ways'], steps: ['The two captains are equal, so swapping them gives the same pair and order does not matter.', 'That makes this a combination, written as 9 choose 2.', 'Count the ordered picks first, which gives 9 × 8 = 72 ways.', 'Each pair was counted twice, so divide by 2! = 2.', 'The number of different pairs is 72 ÷ 2 = 36.'] },
      { q: 'What is the coefficient of x² in the expansion of (x + 2)⁴?', answers: ['24'], steps: ['The binomial theorem builds each term from a coefficient, a power of x and a power of 2.', 'The exponents must total 4, so x² goes with 2².', 'The coefficient from row 4 of Pascal\'s triangle for this term is 4C2 = 6.', 'Multiply the coefficient by the power of two: 6 × 2² = 6 × 4 = 24.', 'So the term is 24x² and the coefficient is 24.'] },
    ],
    watchOut: 'Decide whether order matters before you choose a formula. Gold, silver and bronze from 5 runners is 5P3 = 60, but a team of 3 from 5 is 5C3 = 10. In a binomial expansion, raise the WHOLE term to the power: in (2x − 1)⁵ the piece (2x)³ is 8x³, not 2x³, and a negative b keeps its sign.',
  },
];
