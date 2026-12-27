import type { Lesson } from '../lessons';

// AP Calculus AB, unit 17: differential equations. Verifying a solution, slope
// fields, separable equations with an initial condition (including the solutions
// that dividing can lose, and the interval where an answer is valid),
// exponential growth and decay, and writing an equation from words.

export const CALC_LESSONS_U17: Lesson[] = [
  // ---------------- CALC Unit 17: Differential equations ----------------
  {
    domain: 'CALC', unit: 17, title: 'Differential equations',
    objective: 'Verify, picture and solve equations that contain a derivative, and write them from a description in words.',
    concept: [
      'A DIFFERENTIAL EQUATION is an equation with a derivative in it, like dy/dx = 2x. Its solution is a FUNCTION, not a number. To VERIFY a solution, find its derivative, substitute both into the equation, and check that the two sides agree for every x in an interval.',
      'The GENERAL SOLUTION has a constant C and stands for a whole family of curves. An INITIAL CONDITION such as y(1) = 3 picks out one curve, the PARTICULAR SOLUTION.',
      'A SLOPE FIELD draws a short segment at many points (x, y), with the slope that the equation gives there. A solution curve through a point follows the segments, so you can sketch solutions without solving anything.',
      'A SEPARABLE equation has the form dy/dx = g(x)·h(y). Where h(y) ≠ 0, write dy/h(y) = g(x) dx, integrate both sides, put + C on one side, use the initial condition, then solve for y.',
      'Dividing by h(y) can LOSE solutions. If h(c) = 0, the constant function y = c is also a solution, so check for it separately. A solution also lives on ONE interval that contains the starting x, with no break in it.',
      'EXPONENTIAL CHANGE: dy/dt = ky means the rate is proportional to the amount. Every solution is y = y₀e^(kt), where y₀ is the amount at t = 0. If k > 0 it grows; if k < 0 it decays.',
      'FROM WORDS: "the rate of change of y" is dy/dt, "is" is an equals sign, and "proportional to" means a constant k times. "Proportional to the difference between T and 20" becomes k(T − 20).',
    ],
    examples: [
      { q: 'Verify that y = e^(−2x) + 3 is a solution of dy/dx + 2y = 6.', steps: ['Differentiate: dy/dx = −2e^(−2x).', 'Substitute into the left side: −2e^(−2x) + 2(e^(−2x) + 3).', 'The exponential terms cancel and leave 6, which is the right side, for every x.'], answer: 'Yes: the left side is 6 for every real x' },
      { q: 'A slope field is drawn for dy/dx = x − y. What slopes does it show at (0, 1), (1, 1) and (2, 0)?', steps: ['Put each point into x − y.', 'At (0, 1): 0 − 1 = −1. At (1, 1): 1 − 1 = 0. At (2, 0): 2 − 0 = 2.', 'So the segments fall, lie flat, and rise steeply, in that order.'], answer: '−1, 0 and 2' },
      { q: 'Solve dy/dx = −x/y with y(3) = −4.', steps: ['Separate (y ≠ 0): y dy = −x dx.', 'Integrate: y²/2 = −x²/2 + C.', 'Use (3, −4): 8 = −9/2 + C, so C = 25/2 and x² + y² = 25.', 'y(3) is negative, so take the negative root: y = −√(25 − x²).', 'The equation has no meaning when y = 0, so the solution holds for −5 < x < 5.'], answer: 'y = −√(25 − x²), for −5 < x < 5' },
      { q: 'Solve dy/dx = 2xy² with y(0) = 1. State the domain.', steps: ['The constant y = 0 solves the equation, but it does not pass through (0, 1). Set it aside.', 'For y ≠ 0, separate: y⁻² dy = 2x dx.', 'Integrate: −1/y = x² + C. At (0, 1), C = −1.', 'So −1/y = x² − 1, which gives y = 1/(1 − x²).', 'The formula breaks at x = ±1. The interval that contains x = 0 is −1 < x < 1.'], answer: 'y = 1/(1 − x²), for −1 < x < 1' },
      { q: 'A culture of bacteria grows at a rate proportional to its size. It has 200 cells at t = 0 and 600 at t = 4 hours. How many cells are there at t = 10 hours?', steps: ['The equation is dy/dt = ky, so y = 200e^(kt).', 'At t = 4: 600 = 200e^(4k), so e^(4k) = 3 and k = (ln 3)/4.', 'At t = 10: y = 200e^(10k) = 200·3^(10/4) = 200·3^2.5.', 'That is about 3118 cells.'], answer: '200·3^2.5 ≈ 3118 cells' },
      { q: 'Coffee at 90°C is left in a 20°C room. It cools at a rate proportional to the difference between its temperature and the room. After 10 minutes it is 60°C. How hot is it after 20 minutes?', steps: ['The equation is dT/dt = k(T − 20), with T(0) = 90.', 'Separate and integrate: ln|T − 20| = kt + C, so T = 20 + 70e^(kt).', 'At t = 10: 60 = 20 + 70e^(10k), so e^(10k) = 4/7.', 'At t = 20: T = 20 + 70·(4/7)² = 20 + 160/7 ≈ 42.9°C.'], answer: '20 + 160/7 ≈ 42.9°C' },
    ],
    practice: [
      { q: 'The function y = x² + k is a solution of x·(dy/dx) − 2y = 10. What is k?', answers: ['-5', '−5', 'k = -5', 'k = −5'], steps: ['A solution must make the equation true, so find its derivative first: dy/dx = 2x.', 'Substitute both into the left side: x(2x) − 2(x² + k) simplifies to −2k.', 'Set the left side equal to the right side: −2k = 10, so k = −5.'] },
      { q: 'A slope field is drawn for dy/dx = x² + 3y. What is the slope of the segment at the point (3, −2)?', answers: ['3'], steps: ['The equation itself gives the slope at any point you choose.', 'Put x = 3 and y = −2 into the right side: 3² + 3(−2) = 9 − 6.', 'The segment drawn at that point has slope 3.'] },
      { q: 'Solve dy/dx = 3x²/(2y) with y(1) = 3. What is y(2)?', answers: ['4', 'y = 4'], steps: ['Separate the variables so each side has only one letter: 2y dy = 3x² dx.', 'Integrate both sides and add one constant: y² = x³ + C.', 'Use the starting point (1, 3) to find the constant: 9 = 1 + C, so C = 8.', 'The start is positive, so y = √(x³ + 8), and at x = 2 that is √16 = 4.'] },
      { q: 'A drug leaves the body at a rate proportional to the amount present. A dose of 80 mg falls to 40 mg in 6 hours. How many mg are left after 18 hours?', answers: ['10', '10 mg'], steps: ['A rate proportional to the amount means exponential decay: y = 80e^(kt).', 'The amount halves in 6 hours, so e^(6k) = ½, and 18 hours is three times as long.', 'Raise the factor to the third power: 80 × ½ × ½ × ½ = 10 mg are left.'] },
    ],
    watchOut: 'Add + C at the moment you integrate, not at the end. For dy/dx = y with y(0) = 5, the solution is y = 5e^x, not e^x + 4: a constant added inside the logarithm becomes a constant that MULTIPLIES. And before you divide by an expression in y, ask where it is zero, because those constant solutions vanish when you divide.',
  },
];
