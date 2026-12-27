import type { Lesson } from '../lessons';

// Sports Odds lessons, units 05 and 06: expected value and the long run, then
// independent results, streaks and series. Stakes are counted in points; the
// teams and players are made up.
export const ODDS_LESSONS_U05_06: Lesson[] = [
  // ---------------- ODDS Unit 5: Expected value and the long run ----------------
  {
    domain: 'ODDS', unit: 5, title: 'Expected value and the long run',
    objective: 'Find the expected value of a shot or a 1-point stake, and say what it means over many games.',
    concept: [
      'The EXPECTED VALUE is the long-run average result. Multiply each possible result by its probability, then add the products. Maya makes 35% of her three-point shots, so each attempt is worth 0.35 × 3 + 0.65 × 0 = 1.05 points on average.',
      'DECIMAL ODDS d say how many points come back for each point staked on a winner. A winning 1-point stake makes a profit of d − 1. A losing stake loses the 1 point.',
      'If the true chance of winning is p, the expected value of a 1-point stake is p × (d − 1) − (1 − p), which simplifies to p × d − 1. At odds 1.80 on a coin-flip game that is 0.5 × 1.80 − 1 = −0.10 points.',
      'The BREAK-EVEN PROBABILITY is 1 ÷ d. A price is FAIR when the true chance equals it, so the expected value is 0. A price with a MARGIN built in has a break-even above the true chance, so the expected value is negative for the person staking.',
      'The LAW OF LARGE NUMBERS: one game can go either way, but the average over many games settles near the expected value. With a negative expected value, the average result of staking again and again is a loss.',
    ],
    examples: [
      { q: 'Maya makes 35% of her three-point shots and 45% of her two-point shots. Which shot has the higher expected points?', steps: ['Three-point shot: 0.35 × 3 = 1.05 expected points (a miss adds 0).', 'Two-point shot: 0.45 × 2 = 0.90 expected points.', '1.05 is more than 0.90, so the three-point shot is worth more on average, even though it goes in less often.'], answer: 'the three-point shot (1.05 against 0.90)' },
      { q: 'The Falcons have a true win chance of 0.40 and decimal odds of 2.50. What is the expected value of a 1-point stake?', steps: ['A win makes a profit of 2.50 − 1 = 1.50 points, with chance 0.40.', 'A loss costs 1 point, with chance 1 − 0.40 = 0.60.', 'Expected value = 0.40 × 1.50 − 0.60 × 1 = 0.60 − 0.60 = 0. The price is fair.'], answer: '0 points (a fair price)' },
      { q: 'A game is a true 50-50, but the decimal odds on each team are 1.80. What is the expected value of a 1-point stake, and what does it mean over 100 stakes?', steps: ['Use the short form: expected value = p × d − 1.', '0.5 × 1.80 − 1 = 0.90 − 1 = −0.10 points per stake.', 'Over 100 stakes the average result is about 100 × (−0.10) = −10 points. Single games still swing either way.'], answer: '−0.10 points per stake, about −10 points over 100 stakes' },
    ],
    practice: [
      { q: 'What is the break-even probability at decimal odds 4.00? Give a percent.', answers: ['25%', '25', '0.25', '1/4'], steps: ['The break-even probability is the chance that makes the expected value zero.', 'It equals 1 divided by the decimal odds, so work out 1 ÷ 4.00.', 'That is 0.25, so the break-even probability is 25%.'] },
      { q: 'A team has a true win chance of 0.30 and decimal odds of 3.00. What is the expected value of a 1-point stake, in points?', answers: ['-0.1', '-0.10', '−0.1', '−0.10', '-1/10'], steps: ['Expected value of a 1-point stake is the true chance times the odds, minus 1.', 'Multiply the chance by the odds: 0.30 × 3.00 = 0.90 points come back on average.', 'Subtract the 1 point staked: 0.90 − 1 = −0.10 points, a small average loss.'] },
    ],
    watchOut: 'A team that is likely to win is not automatically a good price. A favorite with a true chance of 0.80 at odds 1.20 has expected value 0.80 × 1.20 − 1 = −0.04. Always compare the true chance with the break-even probability, 1 ÷ d.',
  },

  // ---------------- ODDS Unit 6: Independent results, streaks and series ----------------
  {
    domain: 'ODDS', unit: 6, title: 'Independent results, streaks and series',
    objective: 'Combine independent results with the multiplication rule, and find the chance of a streak or a series win.',
    concept: [
      'Two results are INDEPENDENT when one does not change the chance of the other. For independent results, MULTIPLY: P(A and B) = P(A) × P(B). If the Comets win with chance 0.7 and the Falcons with chance 0.6, both win with chance 0.7 × 0.6 = 0.42.',
      'A long combination is unlikely even when each part is likely. Four favorites at 0.8 each all win with chance 0.8 × 0.8 × 0.8 × 0.8 = 0.4096, which is less than half.',
      'For AT LEAST ONE, use the complement: P(at least one) = 1 − P(none). Maya makes 80% of her free throws, so she misses two in a row with chance 0.2 × 0.2 = 0.04 and makes at least one with chance 0.96.',
      'A streak does not change the next independent result. After five heads in a row, a fair coin still lands heads with chance 0.5. Thinking tails is "due" is the GAMBLER\'S FALLACY.',
      'To find the chance of winning a SERIES, list the orders of results that win it, multiply along each order, and add. In a best-of-three with single-game chance p, the winning orders are W W, W L W and L W W, so P(series) = p² + 2 × p² × (1 − p).',
    ],
    examples: [
      { q: 'The Comets win tonight with chance 0.7 and the Falcons win their own game with chance 0.6. The games are independent. What is the chance both win?', steps: ['The games do not affect each other, so the multiplication rule applies.', 'Multiply the two chances: 0.7 × 0.6.', '0.7 × 0.6 = 0.42, so both win in about 42 of every 100 such nights.'], answer: '0.42' },
      { q: 'Maya makes 80% of her free throws. She takes two. What is the chance she makes at least one?', steps: ['"At least one" is everything except "none", so find the chance she misses both.', 'Each miss has chance 1 − 0.8 = 0.2, so missing both has chance 0.2 × 0.2 = 0.04.', 'Subtract from 1: 1 − 0.04 = 0.96.'], answer: '0.96' },
      { q: 'The Comets win each game against the Falcons with chance 0.6. What is the chance they win a best-of-three series?', steps: ['Winning orders: W W, W L W and L W W.', 'W W has chance 0.6 × 0.6 = 0.36. Each of the other two has chance 0.6 × 0.4 × 0.6 = 0.144.', 'Add the orders: 0.36 + 0.144 + 0.144 = 0.648. The series favors the better team a little more than one game does.'], answer: '0.648' },
    ],
    practice: [
      { q: 'Three favorites each win with chance 0.8, independently. What is the chance all three win? Give a decimal.', answers: ['0.512', '.512', '51.2%', '64/125'], steps: ['The games are independent, so the chances of the three wins multiply.', 'Start with two of them: 0.8 × 0.8 = 0.64 for the first pair.', 'Multiply by the third chance: 0.64 × 0.8 = 0.512, just over one half.'] },
      { q: 'A player makes 50% of her shots. She takes three. What is the chance she makes at least one? Give a decimal.', answers: ['0.875', '.875', '87.5%', '7/8'], steps: ['At least one make is everything except missing all three shots.', 'Missing all three shots has a chance of 0.5 × 0.5 × 0.5 = 0.125.', 'Subtract that from 1 to get the answer: 1 − 0.125 = 0.875.'] },
    ],
    watchOut: 'Do not add the chances when you need several results to ALL happen. Two favorites at 0.8 each do not both win with chance 1.6, which is impossible. Multiply: 0.8 × 0.8 = 0.64. And a streak never makes the next independent result more or less likely.',
  },
];
