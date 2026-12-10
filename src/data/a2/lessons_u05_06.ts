import type { Lesson } from '../lessons';

// Algebra 2 lessons, units 05 and 06: polynomial functions (end behavior,
// zeros and multiplicity, factoring, the rational root theorem, sketching) and
// radicals with rational exponents (nth roots, simplifying, exponent rules,
// combining radicals, rationalizing a denominator).
export const A2_LESSONS_U05_06: Lesson[] = [
  // ---------------- A2 Unit 5: Polynomial functions: zeros and graphs ----------------
  {
    domain: 'A2', unit: 5, title: 'Polynomial functions: zeros and graphs',
    objective: 'Read the end behavior and the zeros of a polynomial from its formula, factor it, and sketch its graph.',
    concept: [
      'END BEHAVIOR is what the graph does far to the left and far to the right. Only the LEADING TERM decides it. An even degree sends both ends the same way; an odd degree sends them opposite ways. A positive leading coefficient makes the right end rise; a negative one makes it fall.',
      'A ZERO is an input that makes the output 0. Zeros and factors come in pairs: x = c is a zero exactly when (x − c) is a factor. On the graph, each real zero is an x-intercept.',
      'The MULTIPLICITY of a zero is how many times its factor appears. At a zero of odd multiplicity the graph CROSSES the x-axis. At a zero of even multiplicity the graph touches the axis and turns back: it BOUNCES.',
      'Three tools factor higher-degree polynomials. GROUPING splits four terms into two pairs with a shared factor. CUBES use a³ + b³ = (a + b)(a² − ab + b²) and a³ − b³ = (a − b)(a² + ab + b²). QUADRATIC FORM treats x⁴ + bx² + c as a quadratic in u = x².',
      'The RATIONAL ROOT THEOREM lists every possible rational zero of a polynomial with whole-number coefficients: p ÷ q, where p divides the constant term and q divides the leading coefficient. Test the candidates, divide out each zero you find, and factor what is left.',
    ],
    examples: [
      { q: 'Describe the end behavior of f(x) = −2x⁴ + 5x³ − 1.', steps: ['The leading term is −2x⁴, so the degree is 4 and the leading coefficient is −2.', 'An even degree means both ends go the same way.', 'A negative leading coefficient means the right end falls, so the left end falls too.'], answer: 'both ends fall' },
      { q: 'Find the zeros of f(x) = (x + 3)(x − 1)² and say what the graph does at each one.', steps: ['Set each factor to 0: x + 3 = 0 gives x = −3, and x − 1 = 0 gives x = 1.', 'The factor (x + 3) appears once, so −3 has multiplicity 1 and the graph crosses there.', 'The factor (x − 1) appears twice, so 1 has multiplicity 2 and the graph bounces there.'], answer: 'x = −3 (crosses) and x = 1 (bounces)' },
      { q: 'Find all the zeros of f(x) = 2x³ − 3x² − 8x + 12.', steps: ['Possible rational zeros are factors of 12 over factors of 2: ±1, ±2, ±3, ±4, ±6, ±12, ±1/2, ±3/2.', 'Test x = 2: 2(8) − 3(4) − 8(2) + 12 = 16 − 12 − 16 + 12 = 0, so (x − 2) is a factor.', 'Divide by (x − 2) to get 2x² + x − 6, which factors as (2x − 3)(x + 2).', 'Set each factor to 0: x = 2, x = 3/2 and x = −2.'], answer: 'x = −2, 3/2 and 2' },
    ],
    practice: [
      { q: 'What are the zeros of f(x) = x³ + 2x² − 9x − 18? Type the largest zero.', answers: ['3', 'x=3', 'x = 3'], steps: ['Four terms suggest grouping the first two terms and the last two terms.', 'The first pair gives x²(x + 2) and the second pair gives −9(x + 2).', 'Both parts share (x + 2), so the polynomial is (x + 2)(x² − 9).', 'The difference of squares splits again into (x + 2)(x − 3)(x + 3).', 'The zeros are −2, 3 and −3, so the largest zero is 3.'] },
      { q: 'How many real solutions does x⁴ − 5x² + 4 = 0 have?', answers: ['4', 'four'], steps: ['The powers are 4, 2 and 0, so treat x² as a single quantity called u.', 'The equation becomes u² − 5u + 4 = 0, which factors as (u − 1)(u − 4) = 0.', 'So x² = 1 or x² = 4, and each of those has two real square roots.', 'The solutions are 1, −1, 2 and −2, which makes 4 real solutions.'] },
    ],
    watchOut: 'A bounce is not a crossing. At a zero of even multiplicity, such as x = 1 in (x − 1)², the graph touches the x-axis and stays on the same side. Also, only the leading term sets the end behavior: in −2x⁴ + 900x³ the ends still both fall.',
  },

  // ---------------- A2 Unit 6: Radicals and rational exponents ----------------
  {
    domain: 'A2', unit: 6, title: 'Radicals and rational exponents',
    objective: 'Find nth roots, simplify radicals, rewrite roots as fractional exponents, and combine and rationalize radical expressions.',
    concept: [
      'The NTH ROOT of a undoes raising to the power n: ⁿ√a = b means bⁿ = a. An odd root works for every real number, so ∛(−8) = −2. An even root of a negative number is not real, and for a positive number the radical sign means the positive root only.',
      'SIMPLIFY a radical with the product rule ⁿ√(ab) = ⁿ√a × ⁿ√b. Pull out the largest perfect nth power: √72 = √36 × √2 = 6√2, and ∛54 = ∛27 × ∛2 = 3∛2.',
      'A RATIONAL EXPONENT is a root and a power together. a^(1/n) is the nth root of a, and a^(m/n) is the nth root raised to the power m. So 27^(2/3) = (∛27)² = 3² = 9.',
      'Every exponent rule still works with fractions: add exponents to multiply, subtract to divide, multiply for a power of a power, and a negative exponent means a reciprocal. So x^(1/2) × x^(1/3) = x^(5/6).',
      'LIKE RADICALS have the same index and the same number inside. Add them like like terms: 3√2 + 5√2 = 8√2. To clear a root from a denominator, multiply top and bottom by the root, or by the CONJUGATE when the denominator has two terms.',
    ],
    examples: [
      { q: 'Simplify √48 and ∛54.', steps: ['The largest perfect square in 48 is 16, so √48 = √16 × √3 = 4√3.', 'The largest perfect cube in 54 is 27, so ∛54 = ∛27 × ∛2.', '∛27 = 3, so ∛54 = 3∛2.'], answer: '4√3 and 3∛2' },
      { q: 'Evaluate 16^(−3/4).', steps: ['The denominator 4 is the root: the fourth root of 16 is 2, because 2⁴ = 16.', 'The numerator 3 is the power: 2³ = 8.', 'The negative sign means take the reciprocal: 1 ÷ 8.'], answer: '1/8' },
      { q: 'Rationalize the denominator of 4 ÷ (3 − √5).', steps: ['The conjugate of 3 − √5 is 3 + √5. Multiply top and bottom by it.', 'Bottom: (3 − √5)(3 + √5) = 9 − 5 = 4.', 'Top: 4(3 + √5). Divide by 4 to get 3 + √5.'], answer: '3 + √5' },
    ],
    practice: [
      { q: 'Evaluate 32^(3/5).', answers: ['8'], steps: ['The denominator of the exponent names the root, so take the fifth root first.', 'The fifth root of 32 is 2, because 2 multiplied by itself five times is 32.', 'The numerator of the exponent names the power, so raise 2 to the power 3.', 'Two cubed is 8, so 32 to the power 3/5 equals 8.'] },
      { q: '√50 + √18 simplifies to k√2. What is k?', answers: ['8', 'k=8', '8√2'], steps: ['Neither radical is simplified yet, so pull the largest perfect square out of each.', 'Since 50 = 25 × 2, the first radical splits and becomes √25 × √2 = 5√2.', 'Since 18 = 9 × 2, the second radical splits and becomes √9 × √2 = 3√2.', 'Like radicals add like like terms: 5√2 + 3√2 = 8√2, so k is 8.'] },
    ],
    watchOut: 'A root does not split over addition. √(9 + 16) = √25 = 5, but √9 + √16 = 3 + 4 = 7. The product rule works for multiplying and dividing only. In a^(m/n), the bottom number is the root and the top number is the power.',
  },
];
