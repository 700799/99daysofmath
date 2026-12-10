import type { Lesson } from '../lessons';

// Sports Odds lessons, units 01 and 02: reading a probability off a record,
// and the two ways to state a chance (probability and odds).
export const ODDS_LESSONS_U01_02: Lesson[] = [
  // ---------------- ODDS Unit 1: Probability from a record ----------------
  {
    domain: 'ODDS', unit: 1, title: 'Probability from a record',
    objective: 'Turn a win-loss or shooting record into a probability, and use it to estimate what happens next.',
    concept: [
      'A RECORD counts what already happened: 12 wins in 20 games, or 18 makes in 24 shots. The estimated PROBABILITY of a success is successes ÷ total tries. For 12 wins in 20 games that is 12/20.',
      'One probability has three forms. 12/20 simplifies to 3/5, which is the decimal 0.6 and the percent 60%. Divide the top by the bottom for the decimal, then multiply by 100 for the percent.',
      'A probability is a number from 0 to 1. 0 means it never happens, 1 means it always happens, and 0.5 means it happens half the time. A probability can never be below 0 or above 1.',
      'The chance of the OPPOSITE result is 1 − p. This is the COMPLEMENT. If the chance of a win is 0.6, the chance of not winning is 1 − 0.6 = 0.4. The two always add to 1.',
      'The EXPECTED NUMBER of successes in n tries is p × n. A shooter with p = 0.75 expects 0.75 × 20 = 15 makes in 20 shots. A record with more tries gives a steadier estimate of p than a short one.',
    ],
    examples: [
      { q: 'The Comets have won 12 of their 20 games. Write the probability of a win as a fraction, a decimal and a percent.', steps: ['Probability = wins ÷ games = 12/20.', 'Simplify by dividing top and bottom by 4: 12/20 = 3/5.', '3 ÷ 5 = 0.6, and 0.6 × 100 = 60%.'], answer: '3/5 = 0.6 = 60%' },
      { q: 'Maya has made 18 of 24 free throws. Leo has made 21 of 30. Who has the better rate?', steps: ['Maya: 18 ÷ 24 = 0.75, which is 75%.', 'Leo: 21 ÷ 30 = 0.70, which is 70%.', 'Leo made more shots, but he also took more. Compare the rates: 75% is greater than 70%, so Maya has the better rate.'], answer: 'Maya (75% against 70%)' },
      { q: 'The Falcons have 27 wins and 18 losses. Estimate the chance they lose their next game, and the number of wins to expect in their next 15 games.', steps: ['Games played = 27 + 18 = 45, so p(win) = 27/45 = 0.6.', 'The chance of a loss is the complement: 1 − 0.6 = 0.4, or 40%.', 'Expected wins in 15 games = 0.6 × 15 = 9.'], answer: 'loss 40%; about 9 wins' },
    ],
    practice: [
      { q: 'A goalkeeper has saved 15 of the 25 penalty kicks she has faced. What is the probability she saves the next one, as a decimal?', answers: ['0.6', '.6', '0.60', '3/5', '60%', '15/25'], steps: ['The probability of a save is the number of saves divided by the number of penalty kicks.', 'That is 15 out of 25, and dividing top and bottom by 5 gives 3 out of 5.', 'Divide 3 by 5 to turn the fraction into the decimal 0.6.'] },
      { q: 'A forward scores on 0.3 of his shots. How many goals should he expect from 40 shots?', answers: ['12', '12 goals'], steps: ['The expected number of successes is the probability times the number of tries.', 'Here the probability is 0.3 and the number of shots is 40.', 'Multiply 0.3 × 40 to get 12, so he should expect about 12 goals.'] },
    ],
    watchOut: 'Divide by ALL the tries, not by the losses. A team with 12 wins and 8 losses has played 20 games, so the probability of a win is 12/20 = 0.6. The number 12/8 = 1.5 cannot be a probability, because a probability is never greater than 1.',
  },

  // ---------------- ODDS Unit 2: Odds and probability ----------------
  {
    domain: 'ODDS', unit: 2, title: 'Odds and probability',
    objective: 'Read odds as a part-to-part comparison and convert between odds and probability.',
    concept: [
      'PROBABILITY compares a part to the WHOLE: wins out of all games. ODDS compare a part to the OTHER PART: wins to losses. A team with 3 wins and 2 losses has probability 3/5 of winning and odds of 3 to 2.',
      'ODDS FOR a result put the successes first: wins to losses. ODDS AGAINST put the failures first: losses to wins. "3 to 1 against" means 3 losses for each 1 win.',
      'To turn odds a to b (for) into a probability, add the parts to get the whole: p = a/(a + b). Odds of 3 to 2 give 3/(3 + 2) = 3/5 = 0.6.',
      'To turn a probability into odds, compare p with 1 − p. For p = 0.75 the odds are 0.75 to 0.25, which simplifies to 3 to 1. Odds simplify like any ratio: 12 to 8 is 3 to 2.',
      'EVEN ODDS are 1 to 1: probability 1/2. The side with probability above 1/2 is the FAVOURITE. The side with probability below 1/2 is the UNDERDOG.',
    ],
    examples: [
      { q: 'The odds for the Comets winning are 3 to 2. What is the probability that they win?', steps: ['Odds of 3 to 2 mean 3 wins for every 2 losses.', 'The whole is 3 + 2 = 5 games.', 'Probability of a win = 3/5 = 0.6.'], answer: '3/5 = 0.6' },
      { q: 'The odds are 3 to 1 against the Rockets. What is the probability that the Rockets win?', steps: ['"Against" puts the losses first: 3 losses for each 1 win.', 'The whole is 3 + 1 = 4 games, and only 1 of them is a win.', 'Probability of a win = 1/4 = 0.25.'], answer: '1/4 = 0.25' },
      { q: 'A team has a 0.8 probability of winning. Write the odds for a win in simplest form.', steps: ['The chance of a loss is 1 − 0.8 = 0.2.', 'Odds for = p to (1 − p) = 0.8 to 0.2.', 'Multiply both parts by 10 to get 8 to 2, then divide both by 2: 4 to 1.'], answer: '4 to 1' },
    ],
    practice: [
      { q: 'The odds for a striker scoring a penalty are 4 to 1. What is the probability that she scores, as a decimal?', answers: ['0.8', '.8', '0.80', '4/5', '80%'], steps: ['Odds of 4 to 1 mean 4 goals for every 1 miss.', 'Add the two parts to find the whole, which is 4 + 1 = 5 kicks.', 'The probability is 4 out of 5, and 4 ÷ 5 is 0.8.'] },
      { q: 'A team has won 15 games and lost 10. Write the odds for a win in simplest form, as "a to b".', answers: ['3 to 2', '3:2', '3-2', '3 : 2', '3to2'], steps: ['Odds for a win compare the wins with the losses, so start with 15 to 10.', 'Both numbers can be divided by 5, just like simplifying a ratio.', 'Dividing gives 3 to 2, so the odds for a win are 3 to 2.'] },
    ],
    watchOut: 'Odds of 3 to 1 against do NOT mean a probability of 1/3. The numbers in odds are two separate parts, so add them to get the whole first: 3 + 1 = 4. The probability of a win is 1/4.',
  },
];
