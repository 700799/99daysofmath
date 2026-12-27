import type { Lesson } from '../lessons';

// Algebra 2 lessons, units 03 and 04: complex numbers with the quadratic
// formula, and polynomial arithmetic with long and synthetic division.
export const A2_LESSONS_U03_04: Lesson[] = [
  // ---------------- A2 Unit 3: Complex numbers and the quadratic formula ----------------
  {
    domain: 'A2', unit: 3, title: 'Complex numbers and the quadratic formula',
    objective: 'Compute with complex numbers, solve any quadratic equation with the quadratic formula, and use the discriminant to tell what kind of solutions it has.',
    concept: [
      'No real number has a negative square, so x² = −1 has no real solution. The IMAGINARY UNIT i is a new number defined by i² = −1. With it, the square root of any negative number can be written: √(−9) = √9 × √(−1) = 3i.',
      'The powers of i repeat in a cycle of four: i¹ = i, i² = −1, i³ = −i, i⁴ = 1, and then the pattern starts again. To simplify a power of i, divide the exponent by 4 and keep only the remainder.',
      'A COMPLEX NUMBER has the form a + bi, with a real part a and an imaginary part b. Add and subtract by combining real parts and imaginary parts separately. Multiply like two binomials, then replace i² with −1. On the COMPLEX PLANE, a + bi is the point a units across and b units up. Its distance from 0 is √(a² + b²), by the Pythagorean theorem.',
      'The CONJUGATE of a + bi is a − bi. Their product is a² + b², a real number. To divide by a complex number, multiply the top and the bottom by the conjugate of the bottom.',
      'Completing the square on ax² + bx + c = 0 gives the QUADRATIC FORMULA x = (−b ± √(b² − 4ac)) ÷ (2a). The DISCRIMINANT D = b² − 4ac tells the story before you solve: D > 0 means two real solutions, D = 0 means one real solution, and D < 0 means two complex solutions that are conjugates of each other.',
    ],
    examples: [
      { q: 'Multiply (2 + 3i)(1 − 4i) and write the result as a + bi.', steps: ['Multiply each term by each term: 2 × 1 = 2, 2 × (−4i) = −8i, 3i × 1 = 3i, 3i × (−4i) = −12i².', 'Replace i² with −1, so −12i² becomes +12.', 'Combine the real parts and the imaginary parts: (2 + 12) + (−8 + 3)i = 14 − 5i.'], answer: '14 − 5i' },
      { q: 'Divide (5 + 5i) ÷ (2 + i).', steps: ['Multiply the top and the bottom by the conjugate of the bottom, 2 − i.', 'Bottom: (2 + i)(2 − i) = 2² + 1² = 5.', 'Top: (5 + 5i)(2 − i) = 10 − 5i + 10i − 5i² = 15 + 5i.', 'Divide each part by 5: (15 + 5i) ÷ 5 = 3 + i.'], answer: '3 + i' },
      { q: 'Solve x² − 4x + 13 = 0.', steps: ['Here a = 1, b = −4 and c = 13, so D = (−4)² − 4 × 1 × 13 = 16 − 52 = −36.', 'D is negative, so the solutions are complex. √(−36) = 6i.', 'x = (4 ± 6i) ÷ 2 = 2 ± 3i.'], answer: 'x = 2 + 3i or x = 2 − 3i' },
    ],
    practice: [
      { q: 'Write (4 + 3i)(2 − i) in the form a + bi. What is the real part a?', answers: ['11', 'a = 11', 'a=11'], steps: ['Multiply each term of the first number by each term of the second.', 'The four products you get are 8, −4i, 6i and −3i².', 'Because i² = −1, the last product −3i² is really +3.', 'The real parts are 8 and 3, so the real part is 8 + 3 = 11.'] },
      { q: 'What is the discriminant of 2x² − 3x + 5 = 0? (It is negative, so the equation has two complex solutions.)', answers: ['-31', '−31', 'D = -31', 'D=−31'], steps: ['The discriminant is b² − 4ac, so first read off a, b and c.', 'Reading from this equation gives a = 2, b = −3 and c = 5.', 'Square b to get 9, and multiply 4 × 2 × 5 to get 40.', 'Subtract to find that the discriminant is 9 − 40 = −31.'] },
    ],
    watchOut: 'i² is −1, not 1 and not i. So 3i × 4i = 12i² = −12, a real number. In the quadratic formula the whole top, −b ± √(b² − 4ac), is divided by 2a, and when b is negative, −b is positive and b² is still positive.',
  },

  // ---------------- A2 Unit 4: Polynomial arithmetic and division ----------------
  {
    domain: 'A2', unit: 4, title: 'Polynomial arithmetic and division',
    objective: 'Add, subtract and multiply polynomials, divide them by long and synthetic division, and use the remainder and factor theorems.',
    concept: [
      'A POLYNOMIAL is a sum of terms such as 4x³ − 2x² + 7x − 5, where every power of x is a whole number. STANDARD FORM lists the powers from highest to lowest. The DEGREE is the highest power, and the LEADING COEFFICIENT is the number in front of it.',
      'Add and subtract by combining LIKE TERMS, which are terms with the same power of x. When you subtract, change the sign of every term being taken away. Multiply by giving each term of one polynomial a turn with each term of the other; an area model keeps the pieces organized.',
      'Three SPECIAL PRODUCTS save time: (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², and (a + b)(a − b) = a² − b².',
      'Polynomials divide like whole numbers: dividend = divisor × quotient + remainder. LONG DIVISION works for any divisor. SYNTHETIC DIVISION is a shortcut for a divisor of the form x − c that uses only the coefficients. Write a 0 for any missing power.',
      'The REMAINDER THEOREM says that dividing P(x) by x − c leaves the remainder P(c). The FACTOR THEOREM follows: x − c is a factor of P(x) exactly when P(c) = 0.',
    ],
    examples: [
      { q: 'Multiply (2x + 3)(x² − 4x + 5).', steps: ['Multiply 2x by each term: 2x³ − 8x² + 10x.', 'Multiply 3 by each term: 3x² − 12x + 15.', 'Combine like terms: 2x³ + (−8 + 3)x² + (10 − 12)x + 15 = 2x³ − 5x² − 2x + 15.'], answer: '2x³ − 5x² − 2x + 15' },
      { q: 'Use synthetic division to divide 2x³ + 3x² − 8x + 5 by x + 3.', steps: ['The divisor is x − (−3), so use c = −3 with the coefficients 2, 3, −8, 5.', 'Bring down 2. Then 2 × (−3) = −6 and 3 + (−6) = −3. Then −3 × (−3) = 9 and −8 + 9 = 1. Then 1 × (−3) = −3 and 5 + (−3) = 2.', 'The bottom row 2, −3, 1 gives the quotient 2x² − 3x + 1, and the last number 2 is the remainder.'], answer: '2x² − 3x + 1, remainder 2' },
      { q: 'Is x − 3 a factor of P(x) = x³ − 4x² + x + 6?', steps: ['By the factor theorem, x − 3 is a factor exactly when P(3) = 0.', 'P(3) = 27 − 36 + 3 + 6.', 'That is 0, so x − 3 is a factor. Dividing gives P(x) = (x − 3)(x² − x − 2).'], answer: 'Yes, because P(3) = 0' },
    ],
    practice: [
      { q: 'Expand (2x − 7)². What is the coefficient of x in the result?', answers: ['-28', '−28'], steps: ['Use the pattern for the square of a difference, a² − 2ab + b².', 'Here a is 2x and b is 7 in that pattern.', 'The middle term is −2 × 2x × 7, which equals −28x.', 'So the coefficient of x in the result is −28.'] },
      { q: 'What is the remainder when x³ − 2x² + 4x − 1 is divided by x − 2?', answers: ['7', 'remainder 7', 'r = 7', 'r=7'], steps: ['The remainder theorem says the remainder equals P(2) for this divisor.', 'Substitute 2 for x in the polynomial to get the sum 8 − 8 + 8 − 1.', 'The first two numbers cancel and leave 8 − 1 behind.', 'So the remainder of this division is exactly 7.'] },
    ],
    watchOut: '(a + b)² is not a² + b². The two middle pieces, 2ab, are missing. In synthetic division, dividing by x + 3 means using −3, and every missing power needs a 0 in its place, so x³ − 8 is entered as 1, 0, 0, −8.',
  },
];
