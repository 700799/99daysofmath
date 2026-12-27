// The mathematics behind sports odds: turning a price into a probability,
// measuring the margin built into a market, and working out what a wager is
// worth on average. Pure functions, plus the practice-question generator for
// the Sports Odds section. Nothing here places, tracks or simulates a
// student's own wager: it is probability and expected value with sports data.

import type { HintStep } from '../types/problem';

// ── conversions ────────────────────────────────────────────────────────────

/** Implied probability (0–1) of decimal odds such as 2.50. */
export function decimalToProb(decimal: number): number {
  return 1 / decimal;
}

/** Implied probability (0–1) of moneyline odds such as -150 or +200. */
export function moneylineToProb(line: number): number {
  return line < 0 ? -line / (-line + 100) : 100 / (line + 100);
}

/** Implied probability (0–1) of fractional odds "a to b" (profit a on a stake of b). */
export function fractionToProb(a: number, b: number): number {
  return b / (a + b);
}

/** Decimal odds equivalent to moneyline odds. */
export function moneylineToDecimal(line: number): number {
  return line < 0 ? 1 + 100 / -line : 1 + line / 100;
}

/** Fair decimal odds for a true probability (no margin). */
export function probToDecimal(p: number): number {
  return 1 / p;
}

/** Moneyline for a probability, rounded to a whole number. */
export function probToMoneyline(p: number): number {
  return Math.round(p >= 0.5 ? (-100 * p) / (1 - p) : (100 * (1 - p)) / p);
}

/** How far a market's implied probabilities add up beyond 1: the built-in margin. */
export function overround(probs: number[]): number {
  return probs.reduce((a, b) => a + b, 0) - 1;
}

/**
 * Average result per 1 point staked, given the true chance of winning and the
 * decimal odds offered. Negative means the wager loses on average.
 */
export function expectedValue(pWin: number, decimal: number): number {
  return pWin * (decimal - 1) - (1 - pWin);
}

/** Read "2.5", "-150", "+200" or "3/1" (also "3 to 1", "3:1") as a probability. */
export function parseOdds(input: string): { kind: 'decimal' | 'moneyline' | 'fraction'; prob: number } | null {
  const s = input.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!s) return null;
  const frac = s.match(/^(\d+(?:\.\d+)?)\s*(?:\/|:|to|-)\s*(\d+(?:\.\d+)?)$/);
  if (frac && !/^-/.test(s)) {
    const a = Number(frac[1]);
    const b = Number(frac[2]);
    if (a > 0 && b > 0) return { kind: 'fraction', prob: fractionToProb(a, b) };
    return null;
  }
  if (/^[+-]\d+$/.test(s)) {
    const line = Number(s);
    if (Math.abs(line) < 100) return null;
    return { kind: 'moneyline', prob: moneylineToProb(line) };
  }
  if (/^\d+(\.\d+)?$/.test(s)) {
    const d = Number(s);
    if (d >= 100) return { kind: 'moneyline', prob: moneylineToProb(d) };
    if (d > 1) return { kind: 'decimal', prob: decimalToProb(d) };
  }
  return null;
}

// ── long-run simulation ────────────────────────────────────────────────────

/** A small seeded generator, so a run can be repeated and tested. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * The running total after each of `n` 1-point wagers at the given odds, when
 * the true chance of winning is `pWin`. Shows what the margin does over time.
 */
export function simulateRun(pWin: number, decimal: number, n: number, rand: () => number): number[] {
  const out: number[] = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += rand() < pWin ? decimal - 1 : -1;
    out.push(Math.round(total * 100) / 100);
  }
  return out;
}

// ── practice questions ─────────────────────────────────────────────────────

export type OddsKind = 'record' | 'against' | 'decimal' | 'moneyline' | 'margin' | 'value' | 'combined' | 'expected';

export const ODDS_KINDS: OddsKind[] = ['record', 'against', 'decimal', 'moneyline', 'margin', 'value', 'combined', 'expected'];

export interface OddsQuestion {
  kind: OddsKind;
  prompt: string;
  /** The numeric answer, and how close a typed answer must be. */
  answer: number;
  tolerance: number;
  /** Shown after the answer box, e.g. "%". */
  unit: string;
  hints: HintStep[];
  explanation: string[];
  alternative: { title: string; steps: string[] };
}

const pick = <T,>(xs: T[], r: () => number): T => xs[Math.floor(r() * xs.length)];
const pct = (p: number, dp = 1) => Number((p * 100).toFixed(dp));
/** '=' when the percent is exact at one decimal place, '\\approx' when it was rounded. */
const rel = (p: number) => (Math.abs(p * 100 - pct(p)) < 1e-9 ? '=' : '\\approx');
const TEAMS = ['the Comets', 'the Falcons', 'the Tigers', 'the Rockets', 'the Wolves', 'the Sharks', 'the Hornets', 'the Bears'];

function tiers(nudge: string, guide: string, reveal: string): HintStep[] {
  return [
    { level: 'nudge', text: nudge },
    { level: 'guide', text: guide },
    { level: 'reveal', text: reveal },
  ];
}

export function makeOddsQuestion(kind: OddsKind, r: () => number): OddsQuestion {
  switch (kind) {
    case 'record': {
      const [wins, games] = pick([[12, 20], [9, 12], [15, 25], [18, 24], [21, 30], [14, 40], [27, 36], [11, 44]], r);
      const team = pick(TEAMS, r);
      const p = wins / games;
      return {
        kind, unit: '%', answer: pct(p), tolerance: 0.6,
        prompt: `${team[0].toUpperCase() + team.slice(1)} have won $${wins}$ of their last $${games}$ games. Based on that record, what is the probability they win their next game, as a percent?`,
        hints: tiers(
          'A probability from a record is the part that went one way out of the whole. Which number is the part and which is the whole?',
          `The part is the $${wins}$ wins and the whole is the $${games}$ games, so set up the fraction $\\frac{${wins}}{${games}}$ and turn it into a percent.`,
          `$\\frac{${wins}}{${games}} = ${p.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}$, so the chance of a win is about $${pct(p)}\\%$.`,
        ),
        explanation: [
          `A record gives an estimate of probability: wins divided by games played.`,
          `Here that is $\\frac{${wins}}{${games}}$, because ${team} won $${wins}$ times out of $${games}$ chances.`,
          `Divide and multiply by $100$ to get a percent: $${wins} \\div ${games} \\times 100 = ${pct(p)}\\%$.`,
        ],
        alternative: {
          title: 'Scale to 100 games',
          steps: [
            `Ask how many wins the same rate would give in $100$ games, since a percent means "out of $100$".`,
            `Multiply both numbers by $\\frac{100}{${games}}$: $${wins}$ wins in $${games}$ games is the same rate as $${pct(p)}$ wins in $100$ games, so the answer is $${pct(p)}\\%$.`,
          ],
        },
      };
    }
    case 'against': {
      const [a, b] = pick([[3, 1], [4, 1], [9, 1], [3, 2], [7, 3], [1, 1], [5, 3], [19, 1]], r);
      const p = fractionToProb(a, b);
      return {
        kind, unit: '%', answer: pct(p), tolerance: 0.6,
        prompt: `The odds against a team winning are $${a}$ to $${b}$. What probability of winning does that describe, as a percent?`,
        hints: tiers(
          'Odds compare the two outcomes with each other. A probability compares one outcome with the total. What is the total number of parts here?',
          `"$${a}$ to $${b}$ against" means $${a}$ parts lose for every $${b}$ parts win, so there are $${a} + ${b} = ${a + b}$ parts in all. The winning share is $\\frac{${b}}{${a + b}}$.`,
          `$\\frac{${b}}{${a + b}} = ${pct(p)}\\%$, so the odds describe a $${pct(p)}\\%$ chance of winning.`,
        ),
        explanation: [
          `Odds against of $${a}$ to $${b}$ split the outcomes into $${a}$ losing parts and $${b}$ winning parts.`,
          `Probability needs the whole, so add the parts: $${a} + ${b} = ${a + b}$.`,
          `The chance of winning is the winning parts over the whole: $\\frac{${b}}{${a + b}} = ${pct(p)}\\%$.`,
        ],
        alternative: {
          title: 'Picture the games',
          steps: [
            `Imagine $${a + b}$ games that go exactly as the odds say: the team loses $${a}$ of them and wins $${b}$.`,
            `Winning $${b}$ ${b === 1 ? 'game' : 'games'} out of $${a + b}$ is $${b} \\div ${a + b} = ${pct(p)}\\%$ of the time.`,
          ],
        },
      };
    }
    case 'decimal': {
      const d = pick([1.25, 1.5, 1.6, 2, 2.5, 4, 5, 8, 1.8, 3.2], r);
      const p = decimalToProb(d);
      return {
        kind, unit: '%', answer: pct(p), tolerance: 0.6,
        prompt: `A team is listed at decimal odds of $${d}$. What probability do those odds imply, as a percent?`,
        hints: tiers(
          'Decimal odds say how many points come back for each point staked, stake included. Short odds mean a likely result. Which operation turns a big chance into a small number?',
          `The implied probability is $1$ divided by the decimal odds, so work out $1 \\div ${d}$ and write it as a percent.`,
          `$1 \\div ${d} ${p === Number(p.toFixed(4)) ? '=' : '\\approx'} ${p.toFixed(4).replace(/0+$/, '').replace(/\.$/, '')}$, so the odds imply a chance of $${pct(p)}\\%$.`,
        ),
        explanation: [
          `Decimal odds of $${d}$ return $${d}$ points for every $1$ point staked if the team wins.`,
          `At a fair price, staking $1$ point should bring back $1$ point on average, so probability times $${d}$ must equal $1$.`,
          `Dividing both sides by $${d}$ gives a probability of $1 \\div ${d} ${rel(p)} ${pct(p)}\\%$.`,
        ],
        alternative: {
          title: 'Break-even count',
          steps: [
            `Stake $1$ point on each of $100$ games at odds of $${d}$. You pay $100$ points in total.`,
            `Each win returns $${d}$ points, so you need $100 \\div ${d} ${rel(p)} ${pct(p)}$ wins to get your $100$ points back. Winning $${pct(p)}$ games in $100$ is $${pct(p)}\\%$.`,
          ],
        },
      };
    }
    case 'moneyline': {
      const line = pick([-150, -200, -300, -120, 150, 200, 300, 400, -400, 120], r);
      const p = moneylineToProb(line);
      const fav = line < 0;
      const n = Math.abs(line);
      const shown = fav ? `-${n}` : `+${n}`;
      return {
        kind, unit: '%', answer: pct(p), tolerance: 0.6,
        prompt: `A team is listed at a moneyline of $${shown}$. What probability does that line imply, as a percent?`,
        hints: tiers(
          fav
            ? 'A minus line names the favorite: it is the stake needed to win 100. Is the implied chance above or below one half?'
            : 'A plus line names the underdog: it is the profit on a stake of 100. Is the implied chance above or below one half?',
          fav
            ? `Risking $${n}$ to win $100$ means $${n}$ parts against $100$ parts. The implied probability is $\\frac{${n}}{${n} + 100}$.`
            : `Risking $100$ to win $${n}$ means $100$ parts against $${n}$ parts. The implied probability is $\\frac{100}{${n} + 100}$.`,
          fav
            ? `$\\frac{${n}}{${n + 100}} ${rel(p)} ${pct(p)}\\%$, so the line implies a chance of $${pct(p)}\\%$.`
            : `$\\frac{100}{${n + 100}} ${rel(p)} ${pct(p)}\\%$, so the line implies a chance of $${pct(p)}\\%$.`,
        ),
        explanation: fav
          ? [
              `A line of $${shown}$ means a stake of $${n}$ wins a profit of $100$.`,
              `The price is fair when the chance of losing $${n}$ balances the chance of winning $100$, so the stake is the winning share of the total $${n} + 100$.`,
              `So the probability the line implies is $\\frac{${n}}{${n + 100}} ${rel(p)} ${pct(p)}\\%$.`,
            ]
          : [
              `A line of $${shown}$ means a stake of $100$ wins a profit of $${n}$.`,
              `The price is fair when the chance of losing $100$ balances the chance of winning $${n}$, so the stake is the winning share of the total $100 + ${n}$.`,
              `So the probability the line implies is $\\frac{100}{${n + 100}} ${rel(p)} ${pct(p)}\\%$.`,
            ],
        alternative: {
          title: 'Convert to decimal odds first',
          steps: [
            fav
              ? `A stake of $${n}$ returns $${n} + 100 = ${n + 100}$, so each point returns $${n + 100} \\div ${n} ${moneylineToDecimal(line) === Number(moneylineToDecimal(line).toFixed(3)) ? '=' : '\\approx'} ${moneylineToDecimal(line).toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}$ points. Those are the decimal odds.`
              : `A stake of $100$ returns $100 + ${n} = ${n + 100}$, so each point returns $${n + 100} \\div 100 = ${moneylineToDecimal(line).toFixed(2).replace(/0+$/, '').replace(/\.$/, '')}$ points. Those are the decimal odds.`,
            `The implied probability is $1$ divided by the decimal odds, which is ${rel(p) === '=' ? '' : 'about '}$${pct(p)}\\%$.`,
          ],
        },
      };
    }
    case 'margin': {
      const [d1, d2] = pick([[1.6, 2.5], [1.25, 4], [1.8, 2], [1.5, 2.5], [1.25, 3.75], [1.6, 2.3], [1.4, 2.8]], r);
      const p1 = decimalToProb(d1);
      const p2 = decimalToProb(d2);
      const m = overround([p1, p2]);
      return {
        kind, unit: '%', answer: pct(m), tolerance: 0.4,
        prompt: `In a game with only two outcomes, one team is listed at decimal odds of $${d1}$ and the other at $${d2}$. By how many percentage points do the two implied probabilities add up to more than $100\\%$? Round to one decimal place if needed.`,
        hints: tiers(
          'One of the two teams must win, so true probabilities add to exactly 100%. What would you compare the listed odds with?',
          `Turn each price into a probability with $1 \\div \\text{odds}$: $1 \\div ${d1}$ and $1 \\div ${d2}$. Add the two percents and see how far past $100$ they go.`,
          `The two add to $${pct(p1)}\\% + ${pct(p2)}\\% ${rel(p1 + p2)} ${pct(p1 + p2)}\\%$, which is ${rel(m) === '=' ? '' : 'about '}$${pct(m)}$ points over $100\\%$.`,
        ),
        explanation: [
          `Find the probability each price implies: $1 \\div ${d1} ${rel(p1)} ${pct(p1)}\\%$ and $1 \\div ${d2} ${rel(p2)} ${pct(p2)}\\%$.`,
          `Add them: $${pct(p1)}\\% + ${pct(p2)}\\% ${rel(p1 + p2)} ${pct(p1 + p2)}\\%$. Real probabilities of two outcomes that cover everything add to $100\\%$.`,
          `The extra ${rel(m) === '=' ? '' : 'of about '}$${pct(m)}$ points are the margin built into the prices. It is why both prices are a little worse than fair.`,
        ],
        alternative: {
          title: 'Stake to get 100 back either way',
          steps: [
            `To get $100$ points back whichever team wins, stake $100 \\div ${d1} ${rel(p1)} ${pct(p1)}$ points on one and $100 \\div ${d2} ${rel(p2)} ${pct(p2)}$ points on the other.`,
            `That costs ${rel(m) === '=' ? '' : 'about '}$${pct(p1 + p2)}$ points to be sure of getting $100$ back, a certain loss of ${rel(m) === '=' ? '' : 'about '}$${pct(m)}$ points. That loss is the margin.`,
          ],
        },
      };
    }
    case 'value': {
      const [pw, d] = pick([[0.5, 1.91], [0.5, 1.8], [0.25, 3.6], [0.4, 2.3], [0.6, 1.6], [0.2, 4.5], [0.75, 1.25]], r);
      const ev = expectedValue(pw, d);
      const per100 = Number((ev * 100).toFixed(2));
      return {
        kind, unit: 'points', answer: per100, tolerance: 0.6,
        prompt: `A team truly has a $${pct(pw, 0)}\\%$ chance of winning, and it is listed at decimal odds of $${d}$. On average, how many points does a $100$-point stake gain or lose? Give a negative number for a loss.`,
        hints: tiers(
          'An average result weighs each outcome by how often it happens. What are the two outcomes of the stake, and how much does each one change the total?',
          `A win pays a profit of $100 \\times (${d} - 1) = ${Number((100 * (d - 1)).toFixed(1))}$ points and happens $${pct(pw, 0)}\\%$ of the time. A loss costs $100$ points and happens $${pct(1 - pw, 0)}\\%$ of the time. Multiply each by its chance and add.`,
          `$${pw} \\times ${Number((100 * (d - 1)).toFixed(1))} - ${Number((1 - pw).toFixed(2))} \\times 100 = ${per100}$, so the stake ${per100 < 0 ? 'loses' : 'gains'} $${Math.abs(per100)}$ points on average.`,
        ),
        explanation: [
          `Expected value is the long-run average: each result times its probability, added together.`,
          `Winning brings a profit of $${Number((100 * (d - 1)).toFixed(1))}$ points with probability $${pw}$. Losing costs $100$ points with probability $${Number((1 - pw).toFixed(2))}$.`,
          `$${pw} \\times ${Number((100 * (d - 1)).toFixed(1))} - ${Number((1 - pw).toFixed(2))} \\times 100 = ${per100}$ points. ${per100 < 0 ? 'The average is a loss, because the price is worse than the true chance deserves.' : 'The average is a gain, because the price is better than the true chance deserves.'}`,
        ],
        alternative: {
          title: 'Compare with the fair price',
          steps: [
            `A $${pct(pw, 0)}\\%$ chance deserves fair decimal odds of $1 \\div ${pw} ${Math.abs(1 / pw - Number(probToDecimal(pw).toFixed(2))) < 1e-9 ? '=' : '\\approx'} ${Number(probToDecimal(pw).toFixed(2))}$.`,
            `The listed odds of $${d}$ return $${pw} \\times ${d} = ${Number((pw * d).toFixed(4))}$ points per point staked on average, so $100$ points come back as $${Number((pw * d * 100).toFixed(2))}$: a change of $${per100}$ points.`,
          ],
        },
      };
    }
    case 'combined': {
      const [p1, p2, p3] = pick([[0.5, 0.5, 0.5], [0.6, 0.5, 0], [0.8, 0.5, 0], [0.9, 0.9, 0.9], [0.7, 0.6, 0], [0.75, 0.8, 0.5]], r);
      const ps = [p1, p2, p3].filter((x) => x > 0);
      const p = ps.reduce((a, b) => a * b, 1);
      const list = ps.map((x) => `$${pct(x, 0)}\\%$`).join(ps.length === 2 ? ' and ' : ', ');
      const product = ps.join(' \\times ');
      return {
        kind, unit: '%', answer: pct(p), tolerance: 0.6,
        prompt: `${ps.length === 2 ? 'Two' : 'Three'} games are independent. The home teams have win probabilities of ${list}. What is the probability that ${ps.length === 2 ? 'both' : 'all three'} home teams win, as a percent?`,
        hints: tiers(
          'Each game is its own event and one result does not change another. Does needing several things to happen make the chance bigger or smaller?',
          `For independent events, the chance that all of them happen is the product of the separate chances. Write the percents as decimals and multiply: $${product}$.`,
          `$${product} = ${Number(p.toFixed(4))}$, so the chance that every home team wins is $${pct(p)}\\%$.`,
        ),
        explanation: [
          `The games do not affect each other, so they are independent events.`,
          `For independent events, multiply the probabilities to get the chance that every one happens: $${product}$.`,
          `The product is $${Number(p.toFixed(4))}$, so all the home teams win about $${pct(p)}\\%$ of the time, less often than any single one of them.`,
        ],
        alternative: {
          title: 'Follow 1,000 tries',
          steps: [
            `Imagine $1000$ attempts. The first home team wins in about $${Math.round(1000 * ps[0])}$ of them.`,
            `Of those, the next wins in a share of $${ps[1]}$${ps[2] ? `, and the last in a share of $${ps[2]}$` : ''}, leaving about $${Math.round(1000 * p)}$ attempts where all win. That is $${pct(p)}\\%$.`,
          ],
        },
      };
    }
    case 'expected': {
      const [p, n, what] = pick<[number, number, string]>([[0.8, 25, 'free throws'], [0.3, 40, 'at-bats'], [0.45, 20, 'three-point shots'], [0.75, 16, 'penalty kicks'], [0.6, 15, 'games'], [0.35, 60, 'shots on goal']], r);
      const e = Number((p * n).toFixed(2));
      const success = what === 'games' ? 'wins' : what === 'at-bats' ? 'hits' : what === 'penalty kicks' || what === 'shots on goal' ? 'goals' : 'makes';
      const opening = what === 'games' ? `A team wins $${pct(p, 0)}\\%$ of its games.` : what === 'at-bats' ? `A batter gets a hit in $${pct(p, 0)}\\%$ of at-bats.` : what === 'penalty kicks' || what === 'shots on goal' ? `A player scores on $${pct(p, 0)}\\%$ of ${what}.` : `A player makes $${pct(p, 0)}\\%$ of ${what}.`;
      return {
        kind, unit: success, answer: e, tolerance: 0.26,
        prompt: `${opening} Over the next $${n}$ ${what}, how many ${success} should you expect?`,
        hints: tiers(
          'A percent is a rate "per hundred". You want the same rate applied to a different number of tries.',
          `Write $${pct(p, 0)}\\%$ as the decimal $${p}$ and multiply it by the number of tries: $${p} \\times ${n}$.`,
          `$${p} \\times ${n} = ${e}$, so you should expect about $${e}$ ${success}.`,
        ),
        explanation: [
          `The expected number of successes is the probability of one success times the number of tries.`,
          `Here that is $${p} \\times ${n}$, because each of the $${n}$ ${what} succeeds $${pct(p, 0)}\\%$ of the time.`,
          `$${p} \\times ${n} = ${e}$. Any one stretch may give more or fewer; this is the average over many stretches.`,
        ],
        alternative: {
          title: 'Use a fraction of the tries',
          steps: [
            `$${pct(p, 0)}\\%$ is the fraction $\\frac{${pct(p, 0)}}{100}$, so take that fraction of the $${n}$ ${what}.`,
            `$\\frac{${pct(p, 0)}}{100} \\times ${n} = ${e}$, the same expected count of ${success}.`,
          ],
        },
      };
    }
  }
}

/** One question of each kind, in a shuffled order. */
export function makeOddsRound(seed: number): OddsQuestion[] {
  const r = seeded(seed);
  const kinds = [...ODDS_KINDS];
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
  }
  return kinds.map((k) => makeOddsQuestion(k, r));
}

/** Does a typed answer match? Accepts "37.5", "37.5%", "-4.5 points". */
export function oddsAnswerMatches(input: string, q: OddsQuestion): boolean {
  const m = input.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  if (!m) return false;
  let v = Number(m[0]);
  if (/^\s*[−–]/.test(input)) v = -Math.abs(v);
  return Math.abs(v - q.answer) <= q.tolerance;
}
