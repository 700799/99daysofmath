import type { Lesson } from '../lessons';

// Algebra 2 lessons, units 07 and 08: radical functions and equations
// (graphs, domain, solving by raising to a power, extraneous solutions,
// inverses of power functions) and rational expressions and equations
// (simplifying, the four operations, complex fractions, solving, the graph
// of 1/x, and work-rate problems).
export const A2_LESSONS_U07_08: Lesson[] = [
  // ---------------- A2 Unit 7: Radical functions and equations ----------------
  {
    domain: 'A2', unit: 7, title: 'Radical functions and equations',
    objective: 'Graph square-root and cube-root functions, find their domains, solve radical equations and catch extraneous solutions, and find inverses of power functions.',
    concept: [
      'The SQUARE-ROOT FUNCTION y = √x starts at (0, 0) and rises more and more slowly through (1, 1), (4, 2) and (9, 3). A real square root needs a number that is 0 or more under the radical, so the DOMAIN is found by setting the inside ≥ 0. For √(x − 6) the domain is x ≥ 6.',
      'The form y = a√(x − h) + k moves the starting point from (0, 0) to (h, k). The number a stretches the graph up and down, and a negative a flips it over. The CUBE-ROOT FUNCTION y = ∛x accepts every real number, because a negative number has a real cube root. Its graph is an S shape through (−8, −2), (0, 0) and (8, 2).',
      'To solve a RADICAL EQUATION, get the radical alone on one side, then raise both sides to the power that matches the root: square a square root, cube a cube root. Then solve the equation that is left.',
      'Squaring can create an EXTRANEOUS SOLUTION: a number that solves the squared equation but not the original. The reason is that 3² and (−3)² are both 9, so squaring hides the difference between a side and its opposite. Always check each answer in the ORIGINAL equation. Cubing never creates extra answers.',
      'A root and a power are INVERSES: each undoes the other. The inverse of f(x) = x² for x ≥ 0 is f⁻¹(x) = √x, and the inverse of f(x) = x³ is f⁻¹(x) = ∛x. To find an inverse, swap x and y and solve for y. The two graphs are mirror images in the line y = x.',
    ],
    examples: [
      { q: 'Find the domain and the starting point of f(x) = √(x − 3) + 2.', steps: ['The inside of a square root must be 0 or more: x − 3 ≥ 0.', 'Add 3 to both sides: x ≥ 3. That is the domain.', 'The graph starts where the inside is 0. At x = 3, f(3) = √0 + 2 = 2, so the starting point is (3, 2).'], answer: 'domain x ≥ 3, starting point (3, 2)' },
      { q: 'Solve √(x + 2) = x.', steps: ['The radical is already alone. Square both sides: x + 2 = x².', 'Move everything to one side: x² − x − 2 = 0, which factors as (x − 2)(x + 1) = 0. The candidates are x = 2 and x = −1.', 'Check x = 2: √4 = 2, and the right side is 2. True.', 'Check x = −1: √1 = 1, but the right side is −1. False, so −1 is extraneous.'], answer: 'x = 2' },
      { q: 'Find the inverse of f(x) = x² + 1 for x ≥ 0.', steps: ['Write y = x² + 1, then swap the letters: x = y² + 1.', 'Subtract 1: y² = x − 1.', 'Take the square root. The original inputs were 0 or more, so the inverse gives outputs that are 0 or more: y = √(x − 1).'], answer: 'f⁻¹(x) = √(x − 1), for x ≥ 1' },
    ],
    practice: [
      { q: 'Solve √(x − 2) = 6. Give the value of x.', answers: ['38', 'x=38', 'x = 38'], steps: ['The square root is already alone on the left side of the equation.', 'Squaring undoes a square root, so square both sides of the equation.', 'The left side becomes x − 2 and the right side becomes 6² = 36.', 'Add 2 to both sides to get x = 38.', 'Check in the original: √(38 − 2) = √36 = 6, so the answer is 38.'] },
      { q: 'Squaring √(x + 6) = x leads to the candidates x = 3 and x = −2. Which one is the real solution?', answers: ['3', 'x=3', 'x = 3'], steps: ['Squaring can add a false answer, so test both candidates in the original equation.', 'For x = 3 the left side is √(3 + 6) = √9 = 3, which equals the right side.', 'For x = −2 the left side is √4 = 2, but the right side is −2.', 'A square root is never negative, so −2 is extraneous and the solution is 3.'] },
    ],
    watchOut: 'Checking is part of the method, not an extra. Solving √(x + 2) = x by squaring gives x = 2 and x = −1, but only x = 2 works in the original equation. Also isolate the radical BEFORE you square: (√x + 3)² is x + 6√x + 9, not x + 9, so squaring too early leaves a radical behind.',
  },

  // ---------------- A2 Unit 8: Rational expressions and equations ----------------
  {
    domain: 'A2', unit: 8, title: 'Rational expressions and equations',
    objective: 'Simplify, multiply, divide, add and subtract rational expressions, solve rational equations and reject extraneous solutions, graph y = 1/x with its asymptotes, and solve work-rate problems.',
    concept: [
      'A RATIONAL EXPRESSION is a fraction with polynomials on top and bottom, such as (x² − 9)/(x + 2). Division by zero has no meaning, so any x that makes the bottom zero is an EXCLUDED VALUE. To simplify, factor the top and the bottom and cancel a factor they share. Excluded values come from the ORIGINAL bottom, before canceling.',
      'Multiply rational expressions like number fractions: top times top and bottom times bottom, canceling common factors first. To divide, multiply by the reciprocal of the second fraction.',
      'To add or subtract, the bottoms must match. Build the LEAST COMMON DENOMINATOR (LCD) from the factors of each bottom, rewrite each fraction over the LCD, then add or subtract the tops only. A COMPLEX FRACTION has fractions inside a fraction. Multiply its top and bottom by the LCD of the small fractions to clear them.',
      'To solve a RATIONAL EQUATION, multiply every term on both sides by the LCD. The fractions disappear and an ordinary equation is left. A candidate that makes an original bottom zero is extraneous and must be thrown out.',
      'The graph of y = 1/x has two branches. It never touches the line x = 0 (the VERTICAL ASYMPTOTE) or the line y = 0 (the HORIZONTAL ASYMPTOTE). The graph of y = 1/(x − h) + k is the same shape with asymptotes x = h and y = k. In WORK problems, a job that takes t hours is done at a rate of 1/t of the job per hour, and rates add when people or machines work together.',
    ],
    examples: [
      { q: 'Simplify (x² − 9)/(x² + 5x + 6) and state the excluded values.', steps: ['Factor both parts: x² − 9 = (x − 3)(x + 3) and x² + 5x + 6 = (x + 2)(x + 3).', 'The original bottom is zero when x = −2 or x = −3, so those two values are excluded.', 'Cancel the shared factor (x + 3): the result is (x − 3)/(x + 2).'], answer: '(x − 3)/(x + 2), with x ≠ −2 and x ≠ −3' },
      { q: 'Add 2/(x + 1) + 3/(x − 2).', steps: ['The bottoms share no factor, so the LCD is (x + 1)(x − 2).', 'Rewrite each fraction over the LCD: 2(x − 2)/LCD + 3(x + 1)/LCD.', 'Add the tops: 2x − 4 + 3x + 3 = 5x − 1.'], answer: '(5x − 1)/((x + 1)(x − 2))' },
      { q: 'One hose fills a pool in 6 hours. A second hose fills it in 3 hours. How long do they take together?', steps: ['The rates are 1/6 pool per hour and 1/3 pool per hour.', 'Together: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 pool per hour.', 'Half a pool each hour means the whole pool takes 2 hours.'], answer: '2 hours' },
    ],
    practice: [
      { q: 'Solve 3/(x − 1) = 2/(x − 3). Give the value of x.', answers: ['7', 'x=7', 'x = 7'], steps: ['Each side is a single fraction, so multiplying by both bottoms clears them.', 'Multiply both sides by (x − 1)(x − 3) to get 3(x − 3) = 2(x − 1).', 'Expand the brackets on both sides to get 3x − 9 = 2x − 2.', 'Subtract 2x from both sides and add 9 to find x = 7.', 'Neither bottom is zero at 7, so the solution is 7.'] },
      { q: 'Pipe A fills a tank in 6 hours and pipe B fills it in 12 hours. How many hours do they take working together?', answers: ['4', '4 hours', '4h'], steps: ['Turn each time into a rate, which is the part of the tank filled in one hour.', 'Pipe A fills 1/6 of the tank per hour and pipe B fills 1/12 per hour.', 'Add the rates with a common bottom of 12: 2/12 + 1/12 = 3/12 = 1/4.', 'One fourth of the tank per hour means the full tank takes 4 hours.'] },
    ],
    watchOut: 'Cancel FACTORS, never terms. In (x + 3)/(x + 5) the x is added, not multiplied, so nothing cancels and the answer is not 3/5. Test it with x = 1: the fraction is 4/6. And when you solve a rational equation, check every candidate against the original bottoms. A value that makes a bottom zero is not a solution.',
  },
];
