import type { Lesson } from '../lessons';

// Sports Odds lessons, units 07 and 08: Pythagorean expectation (predicting a
// winning percentage from points scored and allowed) and Elo-style ratings
// (predicting a result from a rating gap, then updating the ratings).
export const ODDS_LESSONS_U07_08: Lesson[] = [
  // ---------------- ODDS Unit 7: Pythagorean expectation ----------------
  {
    domain: 'ODDS', unit: 7, title: 'Pythagorean expectation',
    objective: 'Predict a team\'s winning percentage from what it scores and what it allows, and compare the prediction with its real record.',
    concept: [
      'The PYTHAGOREAN EXPECTATION predicts the share of games a team should win from two totals: S, the points (or runs, or goals) it scored, and A, the points it allowed. The rule is win% ≈ S² ÷ (S² + A²). It gives a number from 0 to 1.',
      'It is called "Pythagorean" only because S² + A² looks like the a² + b² in the Pythagorean theorem. There is no triangle in a season. The name is a look-alike, not the theorem itself.',
      'EXPECTED WINS = win% × games played. A team with win% 0.64 over 50 games is expected to win 0.64 × 50 = 32 games.',
      'Compare expected wins with ACTUAL wins. More wins than expected means results have run ahead of the scoring (often called lucky). Fewer means they have run behind (unlucky). The gap is a description of the past, not a promise about the future.',
      'If S = A the formula gives exactly one half. Squaring rewards a big scoring margin: a team that scores twice what it allows has 2/3 of the points but a predicted win% of 4/5. Other sports fit better with a different exponent k: win% ≈ S^k ÷ (S^k + A^k).',
    ],
    examples: [
      { q: 'The Comets scored 400 points and allowed 300. What win% does the formula predict?', steps: ['Square both totals: 400² = 160 000 and 300² = 90 000.', 'Add the squares for the bottom of the fraction: 160 000 + 90 000 = 250 000.', 'Divide the scored square by the total: 160 000 ÷ 250 000 = 0.64.'], answer: '0.64 (64%)' },
      { q: 'The Falcons scored 300 points and allowed 400 in 50 games, and won 21. Were they lucky or unlucky, and by how many wins?', steps: ['The ratio 300 : 400 is 3 : 4, so win% = 9 ÷ (9 + 16) = 9 ÷ 25 = 0.36.', 'Expected wins = 0.36 × 50 = 18.', 'Actual minus expected = 21 − 18 = 3. They won 3 more games than their scoring suggests.'], answer: 'lucky by 3 wins' },
      { q: 'In a league where the exponent k = 3 fits best, the Rockets scored 200 and allowed 100. What win% is predicted? (Calculator allowed.)', steps: ['The ratio 200 : 100 is 2 : 1, so use 2 and 1.', 'Raise each to the power 3: 2³ = 8 and 1³ = 1.', 'win% = 8 ÷ (8 + 1) = 8 ÷ 9 ≈ 0.889. With k = 2 it would be 4 ÷ 5 = 0.8.'], answer: '≈ 0.889' },
    ],
    practice: [
      { q: 'The Owls scored 300 points and allowed 100. Using win% ≈ S² ÷ (S² + A²), what win% does the formula predict? Give a decimal.', answers: ['0.9', '0.90', '90%', '9/10'], steps: ['Only the ratio matters, and 300 to 100 is the same as 3 to 1.', 'Square each number in the ratio to get 9 and 1.', 'The total of the two squares is 9 + 1 = 10.', 'The scored share of that total is 9 ÷ 10 = 0.9.'] },
      { q: 'A team has a Pythagorean win% of 0.64 and has played 25 games. How many wins does the formula expect?', answers: ['16'], steps: ['Expected wins come from multiplying the win% by the games played.', 'Set up the product for this team as 0.64 × 25.', 'Since 25 is a quarter of 100, the product is a quarter of 64, which is 16.', 'So the formula expects this team to have 16 wins.'] },
    ],
    watchOut: 'Square BEFORE you divide. 400 ÷ (400 + 300) ≈ 0.57 is only the share of points; the Pythagorean win% is 400² ÷ (400² + 300²) = 0.64. And the bottom is a SUM of squares, never S² ÷ A².',
  },

  // ---------------- ODDS Unit 8: Ratings and predictions ----------------
  {
    domain: 'ODDS', unit: 8, title: 'Ratings and predictions',
    objective: 'Turn a rating gap into an expected score, and update a rating after a game.',
    concept: [
      'A RATING is one number that stands for a team\'s strength. A higher rating means a stronger team. Only the GAP between two ratings matters for a prediction, not the ratings themselves.',
      'The Elo EXPECTED SCORE is E = 1 ÷ (1 + 10^((R_opponent − R_team) ÷ 400)). Equal ratings give 0.5. Leading by 200 gives about 0.76, and leading by 400 gives about 0.91. A calculator is expected for gaps that are not in the table.',
      'The two teams\' expected scores ADD TO 1. If the Comets expect 0.76, the Falcons expect 1 − 0.76 = 0.24.',
      'After a game, UPDATE: new = old + K × (actual − expected). Actual is 1 for a win, 0.5 for a draw and 0 for a loss. K sets the size of the step (often 20 or 32).',
      'An UPSET moves ratings more than an expected result, because (actual − expected) is bigger. HOME ADVANTAGE is handled by adding extra rating points (for example 100) to the home team before finding the gap.',
    ],
    examples: [
      { q: 'The Comets (1700) play the Falcons (1500). Use the table (gap 200 → 0.76) to give both expected scores.', steps: ['The Comets lead by 1700 − 1500 = 200 rating points.', 'The table gives the team that leads by 200 an expected score of 0.76.', 'The two expected scores add to 1, so the Falcons get 1 − 0.76 = 0.24.'], answer: 'Comets 0.76, Falcons 0.24' },
      { q: 'The Comets (1500, expected 0.24) beat the Falcons (1700). With K = 20, what is the Comets\' new rating?', steps: ['A win counts as actual = 1, so actual − expected = 1 − 0.24 = 0.76.', 'Multiply by K: 20 × 0.76 = 15.2.', 'New rating = 1500 + 15.2 = 1515.2. The Falcons drop by the same 15.2, to 1684.8.'], answer: '1515.2' },
      { q: 'Home advantage is worth 100 points. The Comets (1500) host the Falcons (1600). What is the Comets\' expected score?', steps: ['Add the home points to the home team: 1500 + 100 = 1600.', 'Now the gap is 1600 − 1600 = 0.', 'Equal ratings give an expected score of 0.5.'], answer: '0.5' },
    ],
    practice: [
      { q: 'The Comets have an expected score of 0.76 against the Falcons. What is the Falcons\' expected score?', answers: ['0.24', '24%', '.24'], steps: ['The two expected scores in one game always add up to 1.', 'So the Falcons get whatever is left after the Comets take 0.76.', 'Work out the subtraction 1 − 0.76 to find that leftover share.', 'The expected score for the Falcons is therefore 0.24.'] },
      { q: 'A team rated 1500 has an expected score of 0.5, wins its game, and K = 20. What is its new rating?', answers: ['1510', '1510.0'], steps: ['The update rule is new = old + K × (actual − expected).', 'A win counts as 1, so the surprise is 1 − 0.5 = 0.5.', 'Multiply the surprise by K to get 20 × 0.5 = 10 points.', 'Add those points to the old rating: 1500 + 10 = 1510.'] },
    ],
    watchOut: 'In the exponent the OPPONENT\'s rating comes first: R_opponent − R_team. Swap them and you get the other team\'s expected score. Quick check: the higher-rated team must come out above 0.5.',
  },
];
