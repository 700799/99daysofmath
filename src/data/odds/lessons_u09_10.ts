import type { Lesson } from '../lessons';

// Sports Odds lessons, units 09 and 10: simple scoring models (expected goals,
// the Poisson model, the normal curve for margins), then luck versus skill
// (sample size, standard error, regression to the mean, Simpson's paradox).
export const ODDS_LESSONS_U09_10: Lesson[] = [
  // ---------------- ODDS Unit 9: Scoring models ----------------
  {
    domain: 'ODDS', unit: 9, title: 'Scoring models: expected goals, Poisson and the normal curve',
    objective: 'Turn shot chances and scoring averages into the chance of a score or a margin.',
    concept: [
      'Every shot has a CHANCE of scoring between 0 and 1. EXPECTED GOALS (xG) is the sum of those chances: shots worth 0.5, 0.3 and 0.2 add to 1.0 expected goal. It is an average over many matches, not a promise for one match.',
      'Comparing goals with expected goals shows how the finishing went. A team with 1.8 expected goals that scored 3 scored 1.2 more than its shots predicted. Over a few matches that gap is mostly luck.',
      'Goals are fairly rare events that are counted, so the POISSON model fits them well. If a team averages λ goals, the chance of exactly k goals is P(k) = λ^k × e^(−λ) ÷ k!. The chance of zero goals is just e^(−λ). Use the table: e^(−0.5) ≈ 0.607, e^(−1) ≈ 0.368, e^(−1.5) ≈ 0.223, e^(−2) ≈ 0.135, e^(−2.5) ≈ 0.082, e^(−3) ≈ 0.050. For any other λ a calculator is expected.',
      'If two teams score independently, multiply their chances. The chance of a 0–0 match is e^(−λ₁) × e^(−λ₂). With averages 1.5 and 1.0 that is 0.223 × 0.368 ≈ 0.082.',
      'A POINT SPREAD is an expected margin of victory. Real margins scatter around it in a NORMAL curve: about 68% of games fall within 1 standard deviation of the expected margin, 95% within 2, and 99.7% within 3. The z-score z = (x − μ) ÷ σ counts how many standard deviations a margin x is from the expected margin μ.',
    ],
    examples: [
      { q: 'The Comets take five shots with scoring chances 0.5, 0.3, 0.2, 0.1 and 0.1. What is their expected goals total?', steps: ['Expected goals is the sum of the chances of all the shots.', '0.5 + 0.3 + 0.2 = 1.0, and 0.1 + 0.1 = 0.2.', '1.0 + 0.2 = 1.2 expected goals.'], answer: '1.2' },
      { q: 'A team averages λ = 1.5 goals a match. Using e^(−1.5) ≈ 0.223, what is the chance of exactly 2 goals?', steps: ['Use P(k) = λ^k × e^(−λ) ÷ k! with k = 2.', 'λ² = 1.5 × 1.5 = 2.25 and 2! = 2.', 'P(2) = 2.25 × 0.223 ÷ 2 ≈ 0.251, about a 25% chance.'], answer: '≈ 0.251' },
      { q: 'The Tigers are expected to win by 4 points, and margins have a standard deviation of 12 points. About how often do they win by more than 16?', steps: ['z = (16 − 4) ÷ 12 = 1, so 16 is one standard deviation above the expected margin.', 'About 68% of games fall within one standard deviation, leaving 32% outside.', 'Half of that is in the upper tail: about 16% of games.'], answer: 'about 16%' },
    ],
    practice: [
      { q: 'A team takes four shots with scoring chances 0.4, 0.3, 0.2 and 0.05. What is its expected goals total?', answers: ['0.95', '.95'], steps: ['Expected goals is found by adding the chance of every shot.', 'Add the first three chances to get a subtotal: 0.4 + 0.3 + 0.2 = 0.9.', 'Add the last chance to finish: 0.9 + 0.05 = 0.95 expected goals.'] },
      { q: 'The Comets average 1 goal a match and the Falcons average 2. Using e^(−1) ≈ 0.368 and e^(−2) ≈ 0.135, what is the chance of a 0–0 match, to two decimal places?', answers: ['0.05', '0.050', '.05', '5%', '0.0497'], steps: ['A 0–0 match needs both teams to score zero goals.', 'The chance of zero goals is 0.368 for the Comets and 0.135 for the Falcons.', 'The scores are independent, so multiply the two chances together.', 'The product 0.368 × 0.135 is about 0.0497, which rounds to 0.05.'] },
    ],
    watchOut: 'Adding shot chances gives an expected COUNT of goals, not the chance of scoring. Two shots worth 0.5 each have 1.0 expected goals, but the chance of at least one goal is 1 − 0.5 × 0.5 = 0.75, not 1.',
  },

  // ---------------- ODDS Unit 10: Luck versus skill ----------------
  {
    domain: 'ODDS', unit: 10, title: 'Luck versus skill: sample size, regression and fair comparisons',
    objective: 'Judge how much of a record is skill and how much is chance.',
    concept: [
      'SAMPLE SIZE matters. Over 10 games an even team wins 8 or more by luck about 1 time in 18. Over a full season the luck mostly cancels and the record moves toward the true level. Trust a big sample more than a small one.',
      'The STANDARD ERROR measures how much a winning percentage wobbles by chance: SE = √(p × (1 − p) ÷ n), where p is the true win chance and n is the number of games. About 95% of the time the record lands within 2 standard errors of p. For p = 0.5 and n = 100, SE = 0.05, so the rough range is 0.40 to 0.60.',
      'REGRESSION TO THE MEAN: an extreme early result is usually followed by one closer to average. Nothing causes it. A very good start is skill plus a lot of good luck, and that much luck is unlikely to come again. A very bad start works the same way in reverse.',
      'Every result splits into a SKILL part and a LUCK part: result = skill + luck. Streaks appear by luck alone. An even team wins 4 in a row with chance ½ × ½ × ½ × ½ = 1/16, so among 32 even teams about 2 will do it.',
      'A FAIR COMPARISON uses the same conditions and enough attempts. SIMPSON\'S PARADOX: Maya can lead Jo in both halves of a season and still trail overall, because the two took very different numbers of shots in the easy half and the hard half.',
    ],
    examples: [
      { q: 'An even team (p = 0.5) plays 100 games. Find the standard error of its winning percentage and the rough range of 2 standard errors.', steps: ['p × (1 − p) = 0.5 × 0.5 = 0.25, and 0.25 ÷ 100 = 0.0025.', 'SE = √0.0025 = 0.05.', 'Two standard errors is 0.10, so the range is 0.5 − 0.10 = 0.40 to 0.5 + 0.10 = 0.60.'], answer: 'SE = 0.05; range 0.40 to 0.60' },
      { q: 'Maya has made 45% of her shots over her career. She makes 12 of her first 20 this season (60%). If she shoots at her career rate for the next 80 shots, what is her percentage for all 100?', steps: ['At 45%, the next 80 shots give 0.45 × 80 = 36 makes.', 'Total makes = 12 + 36 = 48 out of 100 shots.', 'Her percentage falls from 60% to 48%, closer to her average, with no slump needed.'], answer: '48%' },
      { q: 'First half: Maya makes 8 of 10 (80%) and Jo makes 70 of 100 (70%). Second half: Maya makes 40 of 100 (40%) and Jo makes 3 of 10 (30%). Who has the better percentage overall?', steps: ['Maya overall: 8 + 40 = 48 makes in 10 + 100 = 110 shots, about 44%.', 'Jo overall: 70 + 3 = 73 makes in 100 + 10 = 110 shots, about 66%.', 'Jo is ahead overall even though Maya leads in both halves. Jo took most shots in the easier first half.'], answer: 'Jo, about 66% to 44%' },
    ],
    practice: [
      { q: 'An even team (p = 0.5) plays 25 games. What is the standard error of its winning percentage?', answers: ['0.1', '0.10', '.1', '10%', '1/10'], steps: ['Start with the product p × (1 − p), which is 0.5 × 0.5 = 0.25.', 'Divide by the number of games: 0.25 ÷ 25 = 0.01.', 'Take the square root of 0.01 to get the standard error.', 'The square root of 0.01 is 0.1, so the standard error is 0.1.'] },
      { q: 'A team wins each game with chance ½. What is the chance it wins its next 4 games in a row? Give a fraction.', answers: ['1/16', '0.0625', '6.25%'], steps: ['A streak needs every single game in it to be a win.', 'The games are independent, so multiply one half four times.', 'One half times one half is 1/4, then 1/8, then 1/16.', 'The chance of four wins in a row is 1/16.'] },
    ],
    watchOut: 'Do not average percentages from groups of different sizes. Combine the makes and the attempts first, then divide. And do not read a cause into a hot start cooling off: regression to the mean happens with no cause at all.',
  },
];
