import type { Lesson } from '../lessons';

// Sports Odds lessons, units 11 and 12: real championship games. Unit 11 reads
// point spreads and over/under totals against real Super Bowl scores. Unit 12
// turns real NBA Finals series prices into chances and asks what an upset does
// and does not show. Every real number comes from src/data/odds/realFinals.ts.
export const ODDS_LESSONS_U11_12: Lesson[] = [
  // ---------------- ODDS Unit 11: Spreads and totals ----------------
  {
    domain: 'ODDS', unit: 11, title: 'Point spreads and over/under in real Super Bowls',
    objective: 'Read a point spread and an over/under total, check them against a real final score, and find the two team scores that the lines imply.',
    concept: [
      'A SPREAD is a handicap: the number of points the favorite is expected to win by. Work out the favorite\'s margin (favorite score − underdog score), then margin − spread. Above 0 the favorite COVERED, exactly 0 is a PUSH, below 0 the underdog side has it. In Super Bowl LIV the Chiefs were favored by 1.5 and won 31–20: 11 − 1.5 = 9.5, so they covered.',
      'A team can WIN THE GAME AND NOT COVER. In Super Bowl LVI the Rams were favored by 4.5 and won 23–20. Their margin was 3, and 3 − 4.5 = −1.5.',
      'The TOTAL, or OVER/UNDER, is a line for both scores added together. More points than the line is OVER, fewer is UNDER, equal is a PUSH. Super Bowl LVIII finished 25–22, exactly on its line of 47. A line with a half point, such as 48.5, can never push, because scores are whole numbers.',
      'A spread and a total together give two IMPLIED TEAM SCORES: favorite = (total + spread) ÷ 2 and underdog = (total − spread) ÷ 2. For Super Bowl LIV (total 53, spread 1.5) that is 27.25 and 25.75. It is a sum-and-difference puzzle: two numbers that add to 53 and differ by 1.5.',
      'How far off was a line? ERROR = actual − line. In Super Bowl LIII the total line was 56 and only 16 points were scored: 16 − 56 = −40. The lines here are closing lines as one newspaper record lists them. Sportsbooks often closed half a point apart, so another record can differ slightly.',
    ],
    examples: [
      { q: 'Super Bowl XLII: the Patriots were favored by 12. The Giants won 17–14. What is the Patriots\' margin minus the spread?', steps: ['The margin is always favorite minus underdog: 14 − 17 = −3.', 'Subtract the spread: −3 − 12 = −15.', 'The result is below 0, so the favorite did not cover. The underdog won the game outright.'], answer: '−15 (did not cover)' },
      { q: 'Super Bowl LII: the total line was 49. The Eagles won 41–33. Over, under or push, and by how much?', steps: ['Add both scores: 41 + 33 = 74 points.', 'Compare with the line: 74 is more than 49, so the game went over.', 'The difference is 74 − 49 = 25 points.'], answer: 'over, by 25' },
      { q: 'Super Bowl LX had a spread of 4.5 (Seahawks favored) and a total of 45.5. What team scores do the two lines imply?', steps: ['Favorite: (45.5 + 4.5) ÷ 2 = 50 ÷ 2 = 25.', 'Underdog: (45.5 − 4.5) ÷ 2 = 41 ÷ 2 = 20.5.', 'Check: 25 + 20.5 = 45.5 and 25 − 20.5 = 4.5. The real score was Seahawks 29, Patriots 13.'], answer: 'Seahawks 25, Patriots 20.5' },
    ],
    practice: [
      { q: 'Super Bowl LIII: the Patriots were favored by 2.5 and beat the Rams 13–3. What is the margin minus the spread?', answers: ['7.5', '+7.5', '7.5 points'], steps: ['Start with the margin, which is the favorite score minus the underdog score.', 'The Patriots scored 13 and the Rams scored 3, so the margin is 10.', 'Now take the spread away from the margin: 10 − 2.5.', 'The result is 7.5, which is above zero, so the Patriots covered.'] },
      { q: 'Super Bowl LI had a spread of 3 and a total of 57. What score do the two lines imply for the favorite?', answers: ['30', '30 points', '30.0'], steps: ['The favorite gets half of the total plus the spread.', 'Add the total and the spread first: 57 + 3 = 60.', 'Halve that sum to share it out: 60 ÷ 2 = 30.', 'So the lines imply a score of 30 for the favorite.'] },
    ],
    watchOut: 'The margin is always FAVORITE minus UNDERDOG, so it is negative when the underdog wins. And winning is not covering: the Rams won Super Bowl LVI by 3 with a spread of 4.5, so 3 − 4.5 = −1.5 and they did not cover.',
  },

  // ---------------- ODDS Unit 12: Real finals ----------------
  {
    domain: 'ODDS', unit: 12, title: 'Real finals: favorites, upsets and what the prices said',
    objective: 'Turn real series prices into chances, remove the margin, compare a moneyline with a prediction-market price, and judge what an upset does and does not show.',
    concept: [
      'A series price is a moneyline. A minus price −a implies a ÷ (a + 100) and a plus price +b implies 100 ÷ (b + 100). Before the 2016 NBA Finals the Warriors were −220 and the Cavaliers +180: 220 ÷ 320 = 68.75% and 100 ÷ 280 ≈ 35.7%. Prices differ a little between sportsbooks; these are the ones a published record lists.',
      'The two sides add to MORE than 100%: 68.75% + 35.7% ≈ 104.5%. The extra 4.5% is the MARGIN from unit 4. Remove it by dividing each side by the sum: 68.75 ÷ 104.46 ≈ 65.8% and 35.71 ÷ 104.46 ≈ 34.2%.',
      'A PREDICTION MARKET such as Kalshi quotes a "Yes" contract from 1 to 99 cents. It pays 100 cents if the event happens and 0 if not, so the price in cents IS the implied chance in percent. For Super Bowl LX a table listed Seahawks Yes at 67 cents and Patriots at 33 cents (sum 100), beside a moneyline of −230 and +190 (69.7% + 34.5% ≈ 104.2%). The average result of one contract is p × 100 − c cents, which is 0 when the price matches the true chance. Any extra over 100, plus fees, is that market\'s margin.',
      'An UPSET does not prove a price was wrong. The 2004 Pistons were +500, about 16.7%, and a 1 in 6 event happens about one time in six. Among several underdogs priced near 35 to 40%, some should win. A single result cannot tell you whether a chance was right.',
      'Through Super Bowl LIX, 58 games had a favorite. Favorites won 37 of them outright (about 64%), but went 28–28–2 against the spread, and in the 58 games with a listed total, 29 went over, 28 under and 1 was a push. (One game had no favorite and Super Bowl I had no listed total, so each count is 58 of 59.) The handicap turns a lopsided game into something close to a coin flip. A comeback from 3 games to 1 down needs three straight wins: for even teams ½ × ½ × ½ = 1/8. The 2016 Cavaliers did it.',
    ],
    examples: [
      { q: 'Before the 2004 NBA Finals the Lakers were −700 and the Pistons +500. What is the margin in this market?', steps: ['Lakers: 700 ÷ (700 + 100) = 700 ÷ 800 = 87.5%.', 'Pistons: 100 ÷ (500 + 100) = 100 ÷ 600 ≈ 16.7%.', 'Sum: 87.5% + 16.7% ≈ 104.2%, so the margin is about 4.2%.'], answer: '≈ 4.2%' },
      { q: 'For Super Bowl LX the Seahawks were −230 on the moneyline and 67 cents on a prediction market. Which price implies the larger chance?', steps: ['Moneyline: 230 ÷ (230 + 100) = 230 ÷ 330 ≈ 69.7%.', 'Contract: 67 cents out of 100 cents is 67%, with no conversion.', '69.7% is larger. The moneyline pair sums to about 104.2%, and dividing by that sum gives 69.7 ÷ 104.2 ≈ 66.9%, almost the same as 67%.'], answer: 'the moneyline (69.7% against 67%)' },
      { q: 'A team trails 3 games to 1 in a best-of-seven series. If each game is an even chance, what is the chance it wins the series?', steps: ['The team must win games 5, 6 and 7 in a row. One loss ends the series.', 'Multiply along the only winning path: ½ × ½ × ½.', 'That is 1/8, or 12.5%. Rare, but it should happen about once in every 8 such series.'], answer: '1/8 (12.5%)' },
    ],
    practice: [
      { q: 'Before the 2016 NBA Finals the Warriors were listed at −220. What is the implied probability, as a percent?', answers: ['68.75%', '68.75', '0.6875', '68.8%', '68.8'], steps: ['A minus price means a stake of that many points wins 100 points.', 'So the total returned is the stake plus the profit: 220 + 100 = 320.', 'The implied probability is the stake divided by the total returned.', 'Dividing 220 by 320 gives 0.6875, which is the same as 68.75%.'] },
      { q: 'On a prediction market a "Yes" contract costs 67 cents and pays 100 cents if the event happens. What chance does the price imply, as a percent?', answers: ['67%', '67', '0.67'], steps: ['The contract pays 100 cents when the event happens and nothing otherwise.', 'The implied chance is the price paid divided by the 100 cents it can pay.', 'Set up that division for this contract as 67 ÷ 100.', 'So the price of 67 cents implies a chance of 67%.'] },
    ],
    watchOut: 'Match the formula to the sign. A minus price puts the price on top: −700 is 700 ÷ 800 = 87.5%, not 100 ÷ 800. Quick check: a favorite must come out above 50% and an underdog below. And one upset is one result, not proof that a price was wrong.',
  },
];
