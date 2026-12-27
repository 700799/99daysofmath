import type { Lesson } from '../lessons';

// Algebra 2 lessons, units 1 and 2: functions and their transformations
// (notation, domain and range, parent graphs, shifts, stretches, reflections,
// inverses), then quadratics in vertex form (completing the square, the
// vertex, solving by square roots, and the height of a thrown ball).
export const A2_LESSONS_U01_02: Lesson[] = [
  // ---------------- A2 Unit 1: Functions and transformations ----------------
  {
    domain: 'A2', unit: 1, title: 'Functions and transformations',
    objective: 'Read function notation, find domain and range, transform the parent graphs with a, h and k, and find inverse functions.',
    concept: [
      'A FUNCTION is a rule that gives exactly one output for each input. The notation f(x) = x² − 1 names the rule f, and f(3) means "put 3 in for x": f(3) = 3² − 1 = 8. It does not mean f times 3.',
      'The DOMAIN is the set of inputs the rule accepts and the RANGE is the set of outputs it produces. A square root needs its inside to be zero or more, so √(x + 4) has domain x ≥ −4.',
      'Four PARENT FUNCTIONS: the line y = x, the parabola y = x², the V shape y = |x| and the half curve y = √x. Each passes through (0, 0) and (1, 1).',
      'In g(x) = a·f(x − h) + k the graph of f shifts right h and up k, and is stretched vertically by |a|. A negative a also reflects it in the x-axis. Watch the sign: (x + 3) means h = −3, a shift LEFT 3.',
      'The INVERSE f⁻¹ undoes f: if f(2) = 4 then f⁻¹(4) = 2. It is a function only when f never gives the same output twice, so x² needs a limit such as x ≥ 0. To find it, write y = f(x), swap x and y, and solve for y. Its graph is the graph of f reflected in the line y = x.',
    ],
    examples: [
      { q: 'Let f(x) = x² − 3x. Find f(−2).', steps: ['Replace each x with (−2): f(−2) = (−2)² − 3(−2).', 'Square first: (−2)² = 4. Then multiply: −3(−2) = +6.', 'Add the parts: 4 + 6 = 10.'], answer: 'f(−2) = 10' },
      { q: 'Describe the graph of g(x) = −2|x − 1| + 4 compared with the parent y = |x|, and name its corner.', steps: ['Match to a·f(x − h) + k: a = −2, h = 1, k = 4.', 'h = 1 shifts right 1 and k = 4 shifts up 4, so the corner moves from (0, 0) to (1, 4).', 'a = −2 makes the arms twice as steep and flips the V so it opens downward.'], answer: 'right 1, up 4, stretched by 2 and reflected; corner (1, 4)' },
      { q: 'Find the inverse of f(x) = 2x − 6.', steps: ['Write y = 2x − 6, then swap x and y: x = 2y − 6.', 'Add 6 to both sides: x + 6 = 2y.', 'Divide by 2: y = (x + 6) ÷ 2. Check: f(5) = 4 and (4 + 6) ÷ 2 = 5.'], answer: 'f⁻¹(x) = (x + 6) ÷ 2' },
    ],
    practice: [
      { q: 'If f(x) = 2x² − 5, what is f(3)?', answers: ['13'], steps: ['The notation f(3) means every x in the rule is replaced by 3.', 'Squaring comes before multiplying, and 3² is 9.', 'Doubling that square gives 2 × 9, which is 18.', 'Subtracting 5 from 18 leaves the output, which is 13.'] },
      { q: 'Let f(x) = 4x + 8. What is f⁻¹(20)?', answers: ['3'], steps: ['The inverse value is the input that makes the function give 20.', 'The rule multiplies by 4 and then adds 8, so undo the adding first.', 'Taking 8 away from 20 leaves 12 before the multiplying is undone.', 'Dividing 12 by 4 gives the input, which is 3.'] },
    ],
    watchOut: 'The sign inside the parentheses works backward. f(x − 3) moves the graph RIGHT 3 and f(x + 3) moves it LEFT 3, because the key point sits where the inside equals zero. Also, f⁻¹(x) is the inverse function, not 1 ÷ f(x).',
  },

  // ---------------- A2 Unit 2: Quadratics: vertex form and completing the square ----------------
  {
    domain: 'A2', unit: 2, title: 'Quadratics: vertex form and completing the square',
    objective: 'Rewrite a quadratic in vertex form by completing the square, read its vertex, axis and maximum or minimum, and solve by square roots.',
    concept: [
      'A quadratic has three useful forms. STANDARD form ax² + bx + c shows the y-intercept c. FACTORED form a(x − r)(x − s) shows the zeros r and s. VERTEX form a(x − h)² + k shows the vertex (h, k).',
      'In vertex form the AXIS OF SYMMETRY is the line x = h. If a > 0 the parabola opens up and k is the minimum value. If a < 0 it opens down and k is the maximum value.',
      'COMPLETING THE SQUARE: x² + bx becomes a perfect square when you add (b ÷ 2)². In an area model, x² is a square, bx is two strips of width b ÷ 2, and (b ÷ 2)² is the missing corner. Example: x² + 6x + 9 = (x + 3)².',
      'To keep a function unchanged, add and subtract the same number: x² + 8x + 3 = (x² + 8x + 16) − 16 + 3 = (x + 4)² − 13. If a is not 1, factor it out of the x terms first, and remember that what you add inside is multiplied by a.',
      'SOLVING BY SQUARE ROOTS: if (x − h)² = d and d is not negative, then x = h ± √d. For a thrown ball with height h(t) = −5t² + 20t + 25, vertex form −5(t − 2)² + 45 gives the peak (45 m at 2 s), and setting the height to 0 gives the landing time (5 s).',
    ],
    examples: [
      { q: 'Write f(x) = x² + 8x + 3 in vertex form and name the vertex.', steps: ['Half of 8 is 4, and 4² = 16.', 'Add and subtract 16: (x² + 8x + 16) − 16 + 3.', 'Write the square and combine: (x + 4)² − 13.'], answer: '(x + 4)² − 13, vertex (−4, −13)' },
      { q: 'Write f(x) = 2x² − 12x + 11 in vertex form. What is its minimum value?', steps: ['Factor 2 from the x terms: 2(x² − 6x) + 11.', 'Add 9 inside. That really adds 2 × 9 = 18, so subtract 18: 2(x² − 6x + 9) + 11 − 18.', 'Simplify: 2(x − 3)² − 7. Since a = 2 is positive, the minimum is −7 at x = 3.'], answer: '2(x − 3)² − 7, minimum −7' },
      { q: 'A ball is thrown from a roof. Its height is h(t) = −5t² + 20t + 25 meters after t seconds. Find the maximum height and the time it lands.', steps: ['Complete the square: −5(t² − 4t + 4) + 25 + 20 = −5(t − 2)² + 45, so the maximum is 45 m at t = 2.', 'Set the height to 0: −5(t − 2)² + 45 = 0 gives (t − 2)² = 9.', 'Take square roots: t = 2 ± 3, so t = 5 or t = −1. Time is not negative, so it lands at t = 5.'], answer: 'maximum 45 m at 2 s; lands at 5 s' },
    ],
    practice: [
      { q: 'Write x² + 10x + 7 in vertex form (x + 5)² + k. What is the minimum value k?', answers: ['-18', '−18', 'k = -18', 'k=−18'], steps: ['Half of the middle coefficient 10 is 5, and 5² is 25.', 'A perfect square needs 25 as its constant, so add and subtract 25.', 'The expression becomes (x + 5)² − 25 + 7 after grouping the square.', 'Combining the constants gives −25 + 7, so the minimum value is −18.'] },
      { q: 'The equation (x − 4)² = 25 has two solutions. What is the larger one?', answers: ['9', 'x = 9'], steps: ['A square equals 25 when the quantity inside is 5 or −5.', 'So x − 4 is either 5 or −5, which gives two small equations.', 'Adding 4 to each gives the two solutions, 9 and −1.', 'The larger of the two solutions is the answer, which is 9.'] },
    ],
    watchOut: 'When a is not 1, the number you add inside the parentheses is multiplied by a. In 2(x² − 6x + 9) you have added 18, not 9, so subtract 18 to balance. And when you take a square root of both sides, keep both signs: (x − 3)² = 16 gives x − 3 = 4 or x − 3 = −4.',
  },
];
