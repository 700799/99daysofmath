import type { Lesson } from '../lessons';

// Sports Odds lessons, units 03 and 04: reading the three odds formats, and
// the margin that makes implied probabilities add to more than 100%.
// All teams and listings are invented, and every stake is counted in points.
export const ODDS_LESSONS_U03_04: Lesson[] = [
  // ---------------- ODDS Unit 3: Reading odds: three formats ----------------
  {
    domain: 'ODDS', unit: 3, title: 'Reading odds: three formats',
    objective: 'Read decimal, fractional and moneyline odds, turn each into an implied probability, and find the return and profit of a stake in points.',
    concept: [
      'DECIMAL odds give the total returned per point staked, with the stake included. At 2.50 a winning 1-point stake returns 2.50 points: 1 point back and 1.50 profit. Implied probability = 1 ÷ decimal, so 2.50 implies 1 ÷ 2.50 = 0.40 = 40%.',
      'FRACTIONAL odds a/b give the profit a on a stake of b. At 5/2 a 2-point stake makes 5 points of profit and returns 7. Implied probability = b ÷ (a + b), the stake as a share of the return: 2 ÷ 7, about 28.6%.',
      'MONEYLINE odds are built around 100. A minus line −n means stake n to win 100, with implied probability n ÷ (n + 100). A plus line +n means stake 100 to win n, with implied probability 100 ÷ (n + 100). So −150 implies 150 ÷ 250 = 60% and +200 implies 100 ÷ 300 = 33.3%.',
      'To CONVERT, remember what each format counts. Decimal = fraction + 1. For a fraction of 1 or more, the plus line is the fraction times 100 (5/2 is +250). For a fraction below 1, the minus line is 100 divided by the fraction (1/2 is −200).',
      'The FAVORITE is the team with the highest implied probability: the smallest decimal, the smallest fraction, or the minus sign (if both teams have one, the bigger number after it). RETURN = stake × decimal odds and includes the stake. PROFIT = return − stake.',
    ],
    examples: [
      { q: 'The Rockets are listed at decimal odds 2.50. What is the implied probability?', steps: ['Implied probability = 1 ÷ decimal odds.', '1 ÷ 2.50 = 2 ÷ 5 = 0.40.', 'As a percent, 0.40 is 40%.'], answer: '40%' },
      { q: 'The Comets are listed at −150 on the moneyline. What is the implied probability?', steps: ['A minus line means stake 150 to win 100, so the return is 150 + 100 = 250.', 'Implied probability = stake ÷ return = 150 ÷ 250.', '150 ÷ 250 = 0.60, so −150 implies 60%.'], answer: '60%' },
      { q: 'The Storm are listed at fractional odds 5/2. Write this as decimal odds and as a moneyline.', steps: ['5 ÷ 2 = 2.5 points of profit per point staked.', 'Decimal odds add the stake back: 2.5 + 1 = 3.50.', 'A plus line is the profit on 100 points: 2.5 × 100 = 250, so the line is +250.'], answer: '3.50 and +250' },
      { q: 'A 4-point stake is placed on the Comets at decimal odds 2.75 and the Comets win. Find the return and the profit.', steps: ['Return = stake × decimal odds = 4 × 2.75 = 11 points.', 'Profit = return − stake = 11 − 4 = 7 points.', 'Check: 4 × (2.75 − 1) = 4 × 1.75 = 7 points of profit.'], answer: 'return 11 points, profit 7 points' },
    ],
    practice: [
      { q: 'The Falcons are listed at decimal odds 4.00. What is the implied probability, as a percent?', answers: ['25%', '25', '0.25', '1/4'], steps: ['Implied probability is 1 divided by the decimal odds.', 'Here that division is 1 ÷ 4.00, which equals 0.25.', 'Change the decimal to a percent: 0.25 is 25%.'] },
      { q: 'The Owls are listed at +300 on the moneyline. What is the implied probability, as a percent?', answers: ['25%', '25', '0.25', '1/4'], steps: ['A plus line means a stake of 100 wins the number shown.', 'The total return is the stake plus profit: 100 + 300 = 400.', 'Divide the stake by the return: 100 ÷ 400 = 0.25, which is 25%.'] },
      { q: 'A 6-point stake wins at fractional odds 3/2. How many points of profit does it make?', answers: ['9', '9 points'], steps: ['Fractional odds 3/2 mean 3 points of profit for every 2 points staked.', 'That is 3 ÷ 2 = 1.5 points of profit for each point.', 'Multiply by the stake: 6 × 1.5 = 9 points of profit.'] },
    ],
    watchOut: 'Return is not profit. Decimal odds give the RETURN, which includes the stake; fractional and moneyline odds give the PROFIT. And bigger odds do not mean a stronger team: the bigger the decimal or fraction, the smaller the implied probability.',
  },

  // ---------------- ODDS Unit 4: The margin ----------------
  {
    domain: 'ODDS', unit: 4, title: 'The margin: why the chances add to more than 100%',
    objective: 'Add the implied probabilities of a market, find the margin, remove it to get fair probabilities, and explain why the margin makes the average result of staking a loss.',
    concept: [
      'A MARKET lists every outcome of one event with its own odds: two outcomes when there is no draw, three (win, draw, lose) when there is. Change every listing to an implied probability and add them.',
      'True probabilities of all the outcomes total exactly 100%. Listed ones total more. The sum minus 100% is the MARGIN, also called the OVERROUND. Comets 1.60 and Falcons 2.50 give 62.5% + 40% = 102.5%, a margin of 2.5%.',
      'To REMOVE the margin, divide each implied probability by the sum. Implied 80% and 40% (sum 120%) become fair probabilities 80 ÷ 120 = 66.7% and 40 ÷ 120 = 33.3%, which total 100%.',
      'FAIR decimal odds = 1 ÷ fair probability, or listed decimal × sum. Listed 1.25 and 2.50 with sum 1.20 have fair odds 1.50 and 3.00. Listed odds are always shorter than fair odds.',
      'Because every win pays less than fair odds would, the AVERAGE result of staking is a loss. In an even game listed at 1.90, a 1-point stake returns 0.5 × 1.90 = 0.95 points on average, a loss of 0.05 points per game.',
    ],
    examples: [
      { q: 'The Rockets are listed at 1.25 and the Owls at 4.00 in a game with no draw. What is the margin?', steps: ['Implied probabilities: 1 ÷ 1.25 = 80% and 1 ÷ 4.00 = 25%.', 'Sum: 80% + 25% = 105%.', 'Margin = 105% − 100% = 5%.'], answer: '5%' },
      { q: 'A match is listed at win 2.00, draw 4.00, lose 3.20. What is the margin?', steps: ['Implied probabilities: 1 ÷ 2.00 = 50%, 1 ÷ 4.00 = 25%, 1 ÷ 3.20 = 31.25%.', 'Sum: 50% + 25% + 31.25% = 106.25%.', 'Margin = 106.25% − 100% = 6.25%.'], answer: '6.25%' },
      { q: 'The Comets are listed at 1.25 and the Falcons at 2.50. Find the fair probability and the fair decimal odds for each team.', steps: ['Implied probabilities are 80% and 40%, so the sum is 120%.', 'Fair probabilities: 80 ÷ 120 = 66.7% and 40 ÷ 120 = 33.3%.', 'Fair odds: 1 ÷ (2/3) = 1.50 and 1 ÷ (1/3) = 3.00. Both are longer than the listed odds.'], answer: 'Comets 66.7% (fair odds 1.50), Falcons 33.3% (fair odds 3.00)' },
      { q: 'In 100 even games the Comets are listed at 1.90 each time. If 1 point is staked on the Comets in every game, what is the average total result?', steps: ['Total staked: 100 × 1 = 100 points. Average wins: 100 × 0.5 = 50.', 'Total returned: 50 × 1.90 = 95 points.', 'Result: 95 − 100 = −5, an average loss of 5 points.'], answer: 'a loss of 5 points' },
    ],
    practice: [
      { q: 'The Storm are listed at 1.60 and the Owls at 2.50 in a game with no draw. What is the margin, as a percent?', answers: ['2.5%', '2.5', '0.025'], steps: ['Change each listing to an implied probability by dividing 1 by the decimal odds.', 'That gives 1 ÷ 1.60 = 62.5% for the Storm and 1 ÷ 2.50 = 40% for the Owls.', 'Add the two implied probabilities to get a sum of 102.5%.', 'Subtract 100% from the sum, so the margin is 2.5%.'] },
      { q: 'A market has implied probabilities of 63% and 42%. What is the fair probability of the first outcome, as a percent?', answers: ['60%', '60', '0.6', '3/5'], steps: ['Fair probabilities come from dividing each implied probability by the sum.', 'The sum of the two implied probabilities is 63% + 42% = 105%.', 'Divide the first by the sum: 63 ÷ 105 = 0.60.', 'The fair probability of the first outcome is 60%.'] },
      { q: 'Both teams in an even game are listed at 1.90. What are the fair decimal odds for each team?', answers: ['2', '2.0', '2.00'], steps: ['An even game means each team has a fair probability of one half.', 'Fair decimal odds are 1 divided by the fair probability.', 'So the fair odds are 1 ÷ 0.5 = 2.00, longer than the listed 1.90.'] },
    ],
    watchOut: 'Remove the margin by DIVIDING each implied probability by the sum, not by subtracting an equal piece from each. And remember every outcome: in a three-outcome market the draw has an implied probability too.',
  },
];
