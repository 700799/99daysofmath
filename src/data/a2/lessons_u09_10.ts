import type { Lesson } from '../lessons';

// Algebra 2 lessons, units 09 and 10: exponential functions (growth and decay
// factors, percent change, compound interest, e, half-life) and logarithms
// (the exponent question, graphs, properties, change of base, equations).
export const A2_LESSONS_U09_10: Lesson[] = [
  // ---------------- A2 Unit 9: Exponential functions ----------------
  {
    domain: 'A2', unit: 9, title: 'Exponential functions',
    objective: 'Write, graph and use functions of the form y = a·b^x for growth, decay, interest and half-life.',
    concept: [
      'An EXPONENTIAL FUNCTION has the form y = a·b^x, with the input x in the exponent. The number a is the starting value (the output at x = 0, because b^0 = 1). The number b is the FACTOR: each time x goes up by 1, the output is multiplied by b. A linear function adds the same amount each step; an exponential function multiplies by the same amount each step.',
      'Take a positive starting value a. If b > 1 the function GROWS. If 0 < b < 1 it DECAYS. Either way the graph passes through (0, a) and gets closer and closer to the line y = 0 without touching it. That line is the horizontal ASYMPTOTE. Adding a constant k to the function moves the asymptote to y = k.',
      'A PERCENT CHANGE is a multiplier. Growing by a rate r (as a decimal) means multiplying by 1 + r. Shrinking by r means multiplying by 1 − r. So 8% growth is ×1.08 and a 15% loss is ×0.85. After x periods the amount is a·(1 ± r)^x.',
      'COMPOUND INTEREST adds interest to the balance n times a year: A = P(1 + r/n)^(nt). At a rate of 100% the yearly factor is (1 + 1/n)^n. As n grows without end, it approaches the number e ≈ 2.718, and the formula becomes CONTINUOUS growth: A = P·e^(rt).',
      'A quantity with HALF-LIFE h is multiplied by ½ every h units of time: A = A₀·(½)^(t/h). A quantity with DOUBLING TIME d is multiplied by 2 every d units: A = A₀·2^(t/d). The exponent counts how many halvings or doublings have happened.',
    ],
    examples: [
      { q: 'A colony of 50 bacteria triples every hour. Write a function for the number after x hours and find the number after 4 hours.', steps: ['The starting value is a = 50 and the factor for each hour is b = 3, so y = 50·3^x.', 'Substitute x = 4 and work out the power first: 3⁴ = 81.', 'Multiply by the starting value: 50 × 81 = 4050.'], answer: 'y = 50·3^x; 4050 bacteria' },
      { q: 'A bike worth 800 dollars loses 10% of its value each year. What is it worth after 2 years?', steps: ['Losing 10% means keeping 90%, so the yearly factor is 1 − 0.10 = 0.9.', 'Two years means two factors: 0.9² = 0.81.', 'Multiply by the starting value: 800 × 0.81 = 648.'], answer: '648 dollars' },
      { q: 'You invest 2000 dollars at 6% a year, compounded twice a year. What is the balance after 1 year?', steps: ['Each half year pays half the yearly rate: 0.06 ÷ 2 = 0.03, so the factor for one period is 1.03.', 'One year holds 2 periods, so A = 2000 × 1.03².', '1.03² = 1.0609, and 2000 × 1.0609 = 2121.80.'], answer: '2121.80 dollars' },
    ],
    practice: [
      { q: 'A population of 200 fish grows by 50% each year. How many fish are there after 2 years?', answers: ['450', '450 fish'], steps: ['Growing by 50 percent means multiplying by 1 + 0.5, which is 1.5.', 'Two years of growth means using the factor 1.5 twice.', 'The factor squared is 1.5 × 1.5 = 2.25 for the two years.', 'So the population after two years is 200 × 2.25 = 450 fish.'] },
      { q: 'A substance has a half-life of 3 days. Starting from 80 grams, how many grams remain after 9 days?', answers: ['10', '10 g', '10 grams'], steps: ['One half-life passes every 3 days, so count how many fit in 9 days.', 'There are 9 ÷ 3 = 3 half-lives in that time.', 'Halve the amount three times: 80 becomes 40, then 20, then 10.', 'So after 9 days there are 10 grams left.'] },
    ],
    watchOut: 'The multiplier is not the percent. Growth of 8% is ×1.08, not ×0.08 and not ×1.8; a loss of 8% is ×0.92. Also, in a·b^x the exponent belongs to b only: 3·2^x is NOT 6^x. Work out the power first, then multiply by a.',
  },

  // ---------------- A2 Unit 10: Logarithms ----------------
  {
    domain: 'A2', unit: 10, title: 'Logarithms',
    objective: 'Read a logarithm as an exponent, evaluate and graph logs, use their properties, and solve exponential and logarithmic equations.',
    concept: [
      'A LOGARITHM answers the exponent question: log_b x asks "b to what power gives x?" So log_b x = y means exactly the same as b^y = x. For example log₂ 8 = 3 because 2³ = 8. The base b is positive and not 1, and the input x must be positive.',
      'Three values are worth knowing by heart: log_b 1 = 0 (since b^0 = 1), log_b b = 1, and log_b (b^k) = k. Written without a base, log means base 10. The natural log, ln, means base e.',
      'The graph of y = log_b x is the graph of y = b^x with x and y swapped, a mirror image across the line y = x. It passes through (1, 0), has the vertical asymptote x = 0, and its domain is x > 0. For b > 1 it rises slowly forever.',
      'Logs are exponents, so they follow the exponent rules. PRODUCT: log_b (MN) = log_b M + log_b N. QUOTIENT: log_b (M/N) = log_b M − log_b N. POWER: log_b (M^p) = p·log_b M. CHANGE OF BASE: log_b x = log x ÷ log b, which lets a calculator find a log in any base.',
      'To solve an EXPONENTIAL equation, write both sides with the same base and set the exponents equal, or take the log of both sides and bring the exponent down. To solve a LOG equation, combine the logs into one and rewrite it in exponential form. Then CHECK each answer: any value that makes a log input zero or negative must be rejected.',
    ],
    examples: [
      { q: 'Evaluate log₂ 32 and log₅ (1/25).', steps: ['log₂ 32 asks: 2 to what power gives 32? Since 2⁵ = 32, the answer is 5.', 'log₅ (1/25) asks: 5 to what power gives 1/25? Since 5² = 25, a reciprocal needs a negative exponent.', '5^(−2) = 1/25, so log₅ (1/25) = −2.'], answer: '5 and −2' },
      { q: 'Evaluate log₆ 4 + log₆ 9 without a calculator.', steps: ['A sum of logs with the same base is the log of the product: log₆ (4 × 9).', 'The product is 36, so the expression is log₆ 36.', '6² = 36, so log₆ 36 = 2.'], answer: '2' },
      { q: 'Solve log₂ x + log₂ (x − 2) = 3.', steps: ['Combine with the product property: log₂ [x(x − 2)] = 3.', 'Rewrite in exponential form: x(x − 2) = 2³ = 8, so x² − 2x − 8 = 0.', 'Factor: (x − 4)(x + 2) = 0, so x = 4 or x = −2.', 'Check the domain: x = −2 makes log₂ x undefined, so reject it. x = 4 gives 2 + 1 = 3, which works.'], answer: 'x = 4' },
    ],
    practice: [
      { q: 'Evaluate log₅ 125.', answers: ['3'], steps: ['A log asks for an exponent: 5 to what power gives 125?', 'Climb the powers of 5, which are 5, then 25, then 125.', 'It took three factors of 5 to reach 125, so 5³ = 125.', 'So the value of the log is the exponent 3.'] },
      { q: 'Solve log₃ (x − 1) = 2.', answers: ['10', 'x=10', 'x = 10'], steps: ['A log equal to 2 means the base raised to 2 gives the input.', 'Rewrite the equation in exponential form as x − 1 = 3², which is 9.', 'Add 1 to both sides to get x = 10.', 'Check the input: 10 − 1 = 9 is positive, so the answer is 10.'] },
    ],
    watchOut: 'log(a + b) is NOT log a + log b. The product property turns multiplication inside the log into addition outside it; nothing simplifies the log of a sum. And always check a log equation\'s answers in the original equation: a log of zero or of a negative number does not exist.',
  },
];
