// Real championship games used in Sports Odds units 11 and 12 and in the Odds lab.
// Lines are closing numbers as listed in a newspaper record of every Super Bowl
// (Las Vegas Review-Journal) and published NBA Finals series prices. Sportsbooks
// often closed half a point apart, so another record can differ slightly.

export interface SuperBowlLine {
  game: string;
  year: number;
  favorite: string;
  underdog: string;
  /** Points the favorite was expected to win by. */
  spread: number;
  /** Over/under line for the two scores added together. */
  total: number | null;
  favoriteScore: number;
  underdogScore: number;
  note?: string;
}

export const SUPER_BOWLS: SuperBowlLine[] = [
  { game: 'III', year: 1969, favorite: 'Colts', underdog: 'Jets', spread: 18, total: null, favoriteScore: 7, underdogScore: 16, note: 'One of the largest spreads in Super Bowl history.' },
  { game: 'XLII', year: 2008, favorite: 'Patriots', underdog: 'Giants', spread: 12, total: 55, favoriteScore: 14, underdogScore: 17 },
  { game: 'LI', year: 2017, favorite: 'Patriots', underdog: 'Falcons', spread: 3, total: 57, favoriteScore: 34, underdogScore: 28, note: 'Decided in overtime.' },
  { game: 'LII', year: 2018, favorite: 'Patriots', underdog: 'Eagles', spread: 4, total: 49, favoriteScore: 33, underdogScore: 41 },
  { game: 'LIII', year: 2019, favorite: 'Patriots', underdog: 'Rams', spread: 2.5, total: 56, favoriteScore: 13, underdogScore: 3 },
  { game: 'LIV', year: 2020, favorite: 'Chiefs', underdog: '49ers', spread: 1.5, total: 53, favoriteScore: 31, underdogScore: 20 },
  { game: 'LV', year: 2021, favorite: 'Chiefs', underdog: 'Buccaneers', spread: 3, total: 55, favoriteScore: 9, underdogScore: 31 },
  { game: 'LVI', year: 2022, favorite: 'Rams', underdog: 'Bengals', spread: 4.5, total: 48.5, favoriteScore: 23, underdogScore: 20, note: 'The favorite won the game but not by enough to cover.' },
  { game: 'LVII', year: 2023, favorite: 'Eagles', underdog: 'Chiefs', spread: 1.5, total: 51.5, favoriteScore: 35, underdogScore: 38 },
  { game: 'LVIII', year: 2024, favorite: '49ers', underdog: 'Chiefs', spread: 2, total: 47, favoriteScore: 22, underdogScore: 25, note: 'Overtime. The total landed exactly on the line.' },
  { game: 'LIX', year: 2025, favorite: 'Chiefs', underdog: 'Eagles', spread: 1, total: 48.5, favoriteScore: 22, underdogScore: 40 },
  { game: 'LX', year: 2026, favorite: 'Seahawks', underdog: 'Patriots', spread: 4.5, total: 45.5, favoriteScore: 29, underdogScore: 13 },
];

export type SpreadResult = 'favorite covered' | 'push' | 'favorite won, did not cover' | 'underdog won';
export type TotalResult = 'over' | 'under' | 'push';

/** How the favorite did against the spread. */
export function spreadResult(g: SuperBowlLine): SpreadResult {
  const margin = g.favoriteScore - g.underdogScore;
  if (margin > g.spread) return 'favorite covered';
  if (margin === g.spread) return 'push';
  return margin > 0 ? 'favorite won, did not cover' : 'underdog won';
}

/** Where the combined score landed against the over/under line. */
export function totalResult(g: SuperBowlLine): TotalResult | null {
  if (g.total == null) return null;
  const points = g.favoriteScore + g.underdogScore;
  return points > g.total ? 'over' : points < g.total ? 'under' : 'push';
}

/** The two team scores a spread and a total imply: half the sum and difference. */
export function impliedScores(spread: number, total: number): { favorite: number; underdog: number } {
  return { favorite: (total + spread) / 2, underdog: (total - spread) / 2 };
}

export interface FinalsSeries {
  year: number;
  favorite: string;
  underdog: string;
  /** American moneyline for the favorite before the series, e.g. -220. */
  favoritePrice: number | null;
  /** American moneyline for the underdog, e.g. 180. */
  underdogPrice: number | null;
  winner: string;
  /** Games won by the winner and by the loser. */
  games: [number, number];
  note?: string;
}

export const NBA_FINALS: FinalsSeries[] = [
  { year: 2001, favorite: 'Lakers', underdog: '76ers', favoritePrice: -2000, underdogPrice: null, winner: 'Lakers', games: [4, 1] },
  { year: 2004, favorite: 'Lakers', underdog: 'Pistons', favoritePrice: -700, underdogPrice: 500, winner: 'Pistons', games: [4, 1] },
  { year: 2011, favorite: 'Heat', underdog: 'Mavericks', favoritePrice: -175, underdogPrice: 155, winner: 'Mavericks', games: [4, 2] },
  { year: 2013, favorite: 'Heat', underdog: 'Spurs', favoritePrice: -220, underdogPrice: 180, winner: 'Heat', games: [4, 3] },
  { year: 2016, favorite: 'Warriors', underdog: 'Cavaliers', favoritePrice: -220, underdogPrice: 180, winner: 'Cavaliers', games: [4, 3], note: 'Won after trailing three games to one.' },
  { year: 2018, favorite: 'Warriors', underdog: 'Cavaliers', favoritePrice: -1075, underdogPrice: null, winner: 'Warriors', games: [4, 0] },
  { year: 2019, favorite: 'Warriors', underdog: 'Raptors', favoritePrice: null, underdogPrice: 230, winner: 'Raptors', games: [4, 2] },
  { year: 2021, favorite: 'Suns', underdog: 'Bucks', favoritePrice: null, underdogPrice: 160, winner: 'Bucks', games: [4, 2] },
  { year: 2025, favorite: 'Thunder', underdog: 'Pacers', favoritePrice: -700, underdogPrice: 500, winner: 'Thunder', games: [4, 3] },
];
