import type { Lesson } from '../lessons';

// AP Calculus AB, units 15-16: derivatives of inverse functions and
// L'Hospital's rule, then the remaining integration techniques and uses.

export const CALC_LESSONS_U15_16: Lesson[] = [
  // ---------------- CALC Unit 15: Inverse functions and L'Hospital's rule ----------------
  {
    domain: 'CALC', unit: 15, title: 'Inverse functions and L’Hospital’s rule',
    objective: 'Differentiate inverse functions, aˣ and logₐ x, and find limits of the form 0/0 or ∞/∞ with L’Hospital’s rule.',
    concept: [
      'INVERSE FUNCTIONS: let g be the inverse of a differentiable function f. Then g′(x) = 1/f′(g(x)) wherever f′(g(x)) ≠ 0. If f(a) = b, this says g′(b) = 1/f′(a).',
      'Find the PARTNER POINT first. To get g′(b), solve f(a) = b for a, then take 1/f′(a). The slope of f is read at a, not at b.',
      'INVERSE TRIG, with angles in radians: (arcsin x)′ = 1/√(1 − x²) and (arccos x)′ = −1/√(1 − x²) for −1 < x < 1, and (arctan x)′ = 1/(1 + x²) for all x. With an inside function, multiply by its derivative.',
      'OTHER BASES, for a > 0 and a ≠ 1: (aˣ)′ = aˣ · ln a, and (logₐ x)′ = 1/(x · ln a) for x > 0. With a = e the factor ln a is 1, and you get the rules you already know.',
      'L’HOSPITAL’S RULE: suppose f and g are differentiable near a with g′(x) ≠ 0 near a (except possibly at a), and lim f/g has the form 0/0 or ∞/∞. Then lim f/g = lim f′/g′, as long as the second limit exists or is ±∞. It also works for one-sided limits and as x → ±∞.',
      'CHECK THE FORM FIRST, every time. Find the limit of the top and the limit of the bottom separately. If the new limit is again 0/0 or ∞/∞, you may use the rule again. If it is not, stop and evaluate.',
    ],
    examples: [
      { q: 'f(x) = x³ + x and g is the inverse of f. Find g′(2).', steps: ['Find the partner point: x³ + x = 2 when x = 1, so f(1) = 2 and g(2) = 1.', 'f′(x) = 3x² + 1 is always positive, so f has an inverse. f′(1) = 4.', 'g′(2) = 1/f′(g(2)) = 1/f′(1) = 1/4.'], answer: '1/4' },
      { q: 'Find the derivative of y = arctan(3x).', steps: ['The outside derivative is 1/(1 + u²) with u = 3x, so it is 1/(1 + 9x²).', 'The inside derivative is 3.', 'Multiply: y′ = 3/(1 + 9x²).'], answer: '3/(1 + 9x²)' },
      { q: 'Find the slope of y = 2ˣ at x = 3 and the slope of y = log₂ x at x = 8.', steps: ['(2ˣ)′ = 2ˣ ln 2. At x = 3 this is 8 ln 2 ≈ 5.545.', '(log₂ x)′ = 1/(x ln 2). At x = 8 this is 1/(8 ln 2) ≈ 0.180.', 'The slopes are reciprocals, because (3, 8) and (8, 3) are partner points on inverse functions.'], answer: '8 ln 2 and 1/(8 ln 2)' },
      { q: 'Find the limit of (e^(2x) − 1)/sin x as x → 0.', steps: ['Check the form: the top goes to 1 − 1 = 0 and the bottom goes to sin 0 = 0. It is 0/0, so the rule applies.', 'Differentiate top and bottom separately: 2e^(2x) over cos x.', 'As x → 0 this goes to 2/1 = 2.'], answer: '2' },
      { q: 'Find the limit of (1 − cos x)/x² as x → 0.', steps: ['The form is 0/0. One use of the rule gives sin x/(2x).', 'Check again: sin x/(2x) is still 0/0. A second use gives cos x/2.', 'As x → 0, cos x/2 goes to 1/2.'], answer: '1/2' },
      { q: 'Find the limit of x²/eˣ as x → ∞.', steps: ['Both parts go to ∞, so the form is ∞/∞. The rule gives 2x/eˣ.', 'That is still ∞/∞. The rule again gives 2/eˣ.', 'The top is fixed at 2 and the bottom goes to ∞, so the limit is 0.'], answer: '0' },
    ],
    practice: [
      { q: 'f(x) = x³ + x and g is the inverse of f. What is g′(10)? Give a fraction.', answers: ['1/13'], steps: ['The slope of g at 10 is the reciprocal of the slope of f at the partner point.', 'Find the partner: 2³ + 2 = 10, so f(2) = 10 and the partner input is 2.', 'The derivative is f′(x) = 3x² + 1, so the slope of f there is 3 × 4 + 1 = 13.', 'Take the reciprocal of that slope to get the answer, g′(10) = 1/13.'] },
      { q: 'What is the slope of y = arctan x at x = 3? Give a fraction.', answers: ['1/10', '0.1'], steps: ['The derivative of arctan x is 1/(1 + x²), which holds for every real x.', 'Put x = 3 into the bottom of the fraction: 1 + 3² = 10.', 'The slope of the curve at x = 3 is therefore 1/10.'] },
      { q: 'What is the limit of sin(5x)/(2x) as x → 0? Give a fraction.', answers: ['5/2', '2.5'], steps: ['Check the form first: the top and the bottom both go to 0, so the rule applies.', 'Differentiate each part separately: the top gives 5 cos(5x) and the bottom gives 2.', 'As x goes to 0 the cosine goes to 1, so the limit is 5/2.'] },
      { q: 'What is the limit of (ln x)/(x² − 1) as x → 1? Give a fraction.', answers: ['1/2', '0.5'], steps: ['Check the form first: ln 1 = 0 on top and 1 − 1 = 0 on the bottom, so it is 0/0.', 'Differentiate each part separately: the top gives 1/x and the bottom gives 2x.', 'Put x = 1 into the new ratio: 1 on top and 2 on the bottom, so the limit is 1/2.'] },
    ],
    watchOut: 'L’Hospital’s rule is NOT the quotient rule: differentiate the top and the bottom separately. And it only works on 0/0 or ∞/∞. If plugging in gives a real number such as 1/2, that number is the limit. For inverses, g′(b) uses f′ at the partner point a, never f′(b).',
  },

  // ---------------- CALC Unit 16: More integration and its uses ----------------
  {
    domain: 'CALC', unit: 16, title: 'More integration and its uses',
    objective: 'Integrate to arctan, arcsin and aˣ, and use integrals for sideways areas, volumes about any line, average values and total distance.',
    concept: [
      'INVERSE TRIG FORMS, for a > 0: ∫ dx/(x² + a²) = (1/a) arctan(x/a) + C, and ∫ dx/√(a² − x²) = arcsin(x/a) + C for |x| < a. Angles are in radians.',
      'ALGEBRA FIRST: for a quadratic with no real zeros, COMPLETE THE SQUARE to reach u² + a². When the top has degree at least as large as the bottom, use LONG DIVISION before you integrate.',
      'OTHER BASES: ∫ aˣ dx = aˣ/ln a + C for a > 0, a ≠ 1. You divide by ln a, because differentiating aˣ multiplies by ln a.',
      'AREA WITH RESPECT TO y: when a region has one right edge and one left edge, use A = ∫ (right − left) dy. Write each edge as x in terms of y, and use y-values as the limits.',
      'VOLUME ABOUT y = k or x = k: use V = π∫(R² − r²) with every radius measured as a DISTANCE to the line of rotation. About y = −1, the point (x, y) above the line has radius y + 1.',
      'AVERAGE VALUE of a continuous f on [a, b] is (1/(b − a)) ∫ₐᵇ f(x) dx. The Mean Value Theorem for integrals says f takes this value at some c in [a, b].',
      'TOTAL DISTANCE = ∫ₐᵇ |v(t)| dt, while displacement = ∫ₐᵇ v(t) dt. Find where v = 0, split there, and add the sizes of the pieces.',
    ],
    examples: [
      { q: 'Evaluate the integral of 1/(x² + 9) from 0 to 3.', steps: ['Match x² + a² with a = 3. An antiderivative is (1/3) arctan(x/3).', '(1/3) arctan 1 − (1/3) arctan 0 = (1/3)(π/4) − 0.', 'The answer is π/12 ≈ 0.262.'], answer: 'π/12' },
      { q: 'Find the antiderivative of 1/(x² + 4x + 13).', steps: ['Complete the square: x² + 4x + 13 = (x + 2)² + 9.', 'Let u = x + 2, so du = dx. The integral is ∫ du/(u² + 9) = (1/3) arctan(u/3) + C.', 'Back to x: (1/3) arctan((x + 2)/3) + C.'], answer: '(1/3) arctan((x + 2)/3) + C' },
      { q: 'Find the antiderivative of (x² + 3x + 5)/(x + 1).', steps: ['The top has the larger degree, so divide: the quotient is x + 2 and the remainder is 3.', 'The integrand is x + 2 + 3/(x + 1).', 'Integrate each term: x²/2 + 2x + 3 ln|x + 1| + C.'], answer: 'x²/2 + 2x + 3 ln|x + 1| + C' },
      { q: 'Find the area of the region enclosed by x = y² and x = 2y + 3.', steps: ['Crossings: y² = 2y + 3 gives (y − 3)(y + 1) = 0, so y = −1 and y = 3.', 'At y = 0 the line has x = 3 and the parabola has x = 0, so the line is on the right.', 'Area = integral of (2y + 3 − y²) from −1 to 3 = [y² + 3y − y³/3].', 'At 3: 9 + 9 − 9 = 9. At −1: 1 − 3 + 1/3 = −5/3. The area is 9 + 5/3 = 32/3.'], answer: '32/3' },
      { q: 'The region under y = √x from x = 0 to 4 is rotated about the line y = −1. Find the volume.', steps: ['Measure from y = −1: the outer radius is √x + 1 and the inner radius is 0 + 1 = 1.', 'R² − r² = (x + 2√x + 1) − 1 = x + 2√x.', 'V = π[x²/2 + (4/3)x^(3/2)] from 0 to 4 = π(8 + 32/3) = 56π/3 ≈ 58.6.'], answer: '56π/3' },
      { q: 'A particle has velocity v(t) = t² − 4t + 3 m/s for 0 ≤ t ≤ 3. Find its displacement and its total distance.', steps: ['v = (t − 1)(t − 3), so v > 0 on (0, 1) and v < 0 on (1, 3).', 'An antiderivative is t³/3 − 2t² + 3t. From 0 to 1 it gives 4/3, and from 1 to 3 it gives 0 − 4/3 = −4/3.', 'Displacement = 4/3 − 4/3 = 0 m. Total distance = 4/3 + 4/3 = 8/3 m.'], answer: 'displacement 0 m, distance 8/3 m' },
    ],
    practice: [
      { q: 'The integral of 1/(x² + 25) from 0 to 5 equals kπ. What is k? Give a fraction.', answers: ['1/20', '0.05'], steps: ['The bottom has the form x² + a² with a = 5, so the integral gives an arctangent.', 'An antiderivative is (1/5) arctan(x/5), and it is 0 at the bottom limit.', 'At the top limit, arctan 1 = π/4 radians, so the value is (1/5) × (π/4).', 'That product is π/20, so the number in front of π is 1/20.'] },
      { q: 'What is the average value of f(x) = 3x² on [1, 3]?', answers: ['13'], steps: ['The average value is the integral divided by the length of the interval.', 'An antiderivative of 3x² is x³, so the integral is 27 − 1 = 26.', 'The interval has length 3 − 1 = 2, so the average value is 26 ÷ 2 = 13.'] },
      { q: 'What is the area enclosed by x = 4 − y² and the y-axis? Give a fraction.', answers: ['32/3'], steps: ['The curve is the right edge and the y-axis, x = 0, is the left edge, so integrate with respect to y.', 'The edges meet when 4 − y² = 0, so the limits are y = −2 and y = 2.', 'An antiderivative of 4 − y² is 4y − y³/3, which is 16/3 at 2 and −16/3 at −2.', 'Subtract the bottom value from the top value to get the area, 32/3.'] },
      { q: 'A particle has velocity v(t) = 2t − 4 m/s for 0 ≤ t ≤ 6. What total distance does it travel, in meters?', answers: ['20'], steps: ['Total distance is the integral of |v|, so first find where the velocity is zero.', 'The velocity 2t − 4 is zero at t = 2, negative before that time, and positive after it.', 'An antiderivative is t² − 4t: it changes by −4 on [0, 2] and by +16 on [2, 6].', 'Add the sizes of the two changes to get the distance, 4 + 16 = 20 meters.'] },
    ],
    watchOut: 'The integral of 1/(x² + 9) is NOT ln|x² + 9|: that needs a factor of 2x on top. About a line that is not an axis, every radius changes, including the inner one, and it is R² − r², never (R − r)². If v changes sign, the integral of v is displacement, not distance.',
  },
];
