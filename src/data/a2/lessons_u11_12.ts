import type { Lesson } from '../lessons';

// Algebra 2 lessons, units 11 and 12: systems and matrices (three-variable
// elimination, a line with a parabola, matrix arithmetic, the 2 × 2
// determinant and inverse) and sequences and series (arithmetic, geometric,
// sigma notation, finite sums and the infinite geometric sum).
export const A2_LESSONS_U11_12: Lesson[] = [
  // ---------------- A2 Unit 11: Systems and matrices ----------------
  {
    domain: 'A2', unit: 11, title: 'Systems and matrices',
    objective: 'Solve systems with three unknowns and systems of a line and a parabola, do arithmetic with matrices, and use the inverse of a 2 × 2 matrix to solve a system.',
    concept: [
      'A system with THREE UNKNOWNS x, y and z needs three equations. Eliminate one letter twice, using two different pairs of equations. That leaves a system of two equations in two letters. Solve it, then substitute back to find the third letter.',
      'A LINE AND A PARABOLA can meet at 2 points, 1 point or 0 points. When both rules say y = something, set the two right sides equal and solve the quadratic. Each real solution x gives one meeting point; put it into the line to get y.',
      'A MATRIX is a grid of numbers. Its SIZE is rows × columns, rows first. Matrices of the same size add entry by entry. A SCALAR MULTIPLE multiplies every entry by one number.',
      'To MULTIPLY matrices, each entry of the product is a row of the first matrix times a column of the second: multiply in pairs, then add. The order matters, because AB is usually not equal to BA.',
      'For the 2 × 2 matrix with rows a, b and c, d, the DETERMINANT is ad − bc. If it is not 0, the INVERSE is 1 ÷ (ad − bc) times the matrix with rows d, −b and −c, a. A system AX = B then has the solution X = A⁻¹B.',
    ],
    examples: [
      { q: 'Solve x + y + z = 6, 2x − y + z = 3 and x + 2y − z = 2.', steps: ['Add the first and third equations so z cancels: 2x + 3y = 8.', 'Add the second and third equations so z cancels again: 3x + y = 5.', 'From 3x + y = 5, y = 5 − 3x. Then 2x + 3(5 − 3x) = 8 gives −7x = −7, so x = 1 and y = 2.', 'Use the first equation: z = 6 − 1 − 2 = 3.'], answer: 'x = 1, y = 2, z = 3' },
      { q: 'Find the points where the line y = x + 1 meets the parabola y = x² − 2x − 3.', steps: ['Set the rules equal: x² − 2x − 3 = x + 1.', 'Move everything to one side: x² − 3x − 4 = 0, which factors as (x − 4)(x + 1) = 0.', 'So x = 4 or x = −1. The line gives y = 5 and y = 0.'], answer: '(4, 5) and (−1, 0)' },
      { q: 'Solve 4x + 3y = 18 and 2x + 2y = 10 with an inverse matrix.', steps: ['The coefficient matrix has rows 4, 3 and 2, 2. Its determinant is 4 × 2 − 3 × 2 = 2.', 'The inverse is ½ times the matrix with rows 2, −3 and −2, 4, which has rows 1, −1.5 and −1, 2.', 'Multiply the inverse by the column 18, 10: x = 18 − 15 = 3 and y = −18 + 20 = 2.'], answer: 'x = 3, y = 2' },
    ],
    practice: [
      { q: 'What is the determinant of the matrix with rows 3, 2 and 1, 4?', answers: ['10'], steps: ['The determinant of a 2 × 2 matrix is ad − bc, the main diagonal product minus the other diagonal product.', 'The main diagonal holds 3 and 4, and their product is 3 × 4 = 12.', 'The other diagonal holds 2 and 1, and their product is 2 × 1 = 2.', 'Subtract the second product from the first to get 12 − 2 = 10.'] },
      { q: 'The line y = x + 2 meets the parabola y = x² at two points. What is the larger x-coordinate?', answers: ['2', 'x=2', 'x = 2'], steps: ['Both rules give y, so set them equal to get x² = x + 2.', 'Move everything to one side so the quadratic equals zero: x² − x − 2 = 0.', 'Factor the quadratic into two brackets as (x − 2)(x + 1) = 0.', 'The solutions are x = 2 and x = −1, and the larger one is 2.'] },
    ],
    watchOut: 'Matrix multiplication is not entry by entry, and the order matters: AB is usually different from BA. Always find the determinant before you look for an inverse. If ad − bc = 0 the matrix has no inverse.',
  },
  // ---------------- A2 Unit 12: Sequences and series ----------------
  {
    domain: 'A2', unit: 12, title: 'Sequences and series',
    objective: 'Write rules for arithmetic and geometric sequences, read sigma notation, and find the sums of arithmetic and geometric series, including an infinite geometric series.',
    concept: [
      'An ARITHMETIC sequence adds the same number d (the common difference) at every step. The recursive rule is aₙ = aₙ₋₁ + d. The explicit rule is aₙ = a₁ + (n − 1)d, because term n is n − 1 steps after term 1.',
      'A GEOMETRIC sequence multiplies by the same number r (the common ratio) at every step. The recursive rule is aₙ = r × aₙ₋₁. The explicit rule is aₙ = a₁ × rⁿ⁻¹.',
      'SIGMA NOTATION is a short way to write a sum. The number under Σ is where the counter starts, the number on top is where it stops, and the rule beside it gives each term.',
      'The sum of a finite ARITHMETIC series is Sₙ = n(a₁ + aₙ) ÷ 2. Pair the first term with the last, the second with the second to last, and so on: every pair has the same total.',
      'The sum of a finite GEOMETRIC series is Sₙ = a₁(1 − rⁿ) ÷ (1 − r). If |r| < 1 the terms shrink toward 0 and the INFINITE series has the sum a₁ ÷ (1 − r). If |r| ≥ 1 the infinite series has no sum.',
    ],
    examples: [
      { q: 'Find the 20th term of the arithmetic sequence 5, 8, 11, 14, …', steps: ['The common difference is 8 − 5 = 3.', 'Term 20 is 19 steps after term 1, so a₂₀ = 5 + 19 × 3.', '19 × 3 = 57, and 5 + 57 = 62.'], answer: '62' },
      { q: 'A theater has 20 rows. The front row has 12 seats and each row has 2 more than the row in front. How many seats are there?', steps: ['The rows are arithmetic with a₁ = 12, d = 2 and n = 20.', 'The last row has 12 + 19 × 2 = 50 seats.', 'Pair the rows: S = 20 × (12 + 50) ÷ 2 = 10 × 62 = 620.'], answer: '620 seats' },
      { q: 'Find the sum of the infinite series 12 + 6 + 3 + 1.5 + …', steps: ['Each term is half the one before, so r = ½ and |r| < 1.', 'Use S = a₁ ÷ (1 − r) = 12 ÷ (1 − ½).', '12 ÷ ½ = 24.'], answer: '24' },
    ],
    practice: [
      { q: 'An arithmetic sequence starts 6, 10, 14, … What is the 12th term?', answers: ['50'], steps: ['Subtract neighbors to find the common difference, which is 10 − 6 = 4.', 'Term 12 is 11 steps after term 1, so use 6 + 11 × 4.', 'Multiply first to find that the 11 steps add 44 in total.', 'Add the first term to get 6 + 44 = 50 for the 12th term.'] },
      { q: 'Find the sum of the infinite geometric series 8 + 4 + 2 + 1 + …', answers: ['16'], steps: ['Divide neighbors to find the common ratio, which is 4 ÷ 8 = ½.', 'The ratio is between −1 and 1, so the infinite series has a sum.', 'Use the rule first term ÷ (1 − ratio), which is 8 ÷ (1 − ½).', 'Dividing 8 by ½ doubles it, so the sum is 16.'] },
    ],
    watchOut: 'The exponent and the multiplier in the explicit rules are n − 1, not n, because the first term has had no steps yet. And the infinite sum a₁ ÷ (1 − r) works only when |r| < 1.',
  },
];
