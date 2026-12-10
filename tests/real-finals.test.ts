import { describe, expect, it } from 'vitest';
import { NBA_FINALS, SUPER_BOWLS, impliedScores, spreadResult, totalResult } from '../src/data/odds/realFinals';

const sb = (game: string) => SUPER_BOWLS.find((g) => g.game === game)!;

describe('real finals data', () => {
  it('grades the spread from the final margin', () => {
    expect(spreadResult(sb('LIII'))).toBe('favorite covered');
    expect(spreadResult(sb('LVI'))).toBe('favorite won, did not cover');
    expect(spreadResult(sb('XLII'))).toBe('underdog won');
    expect(spreadResult({ ...sb('LI'), spread: 6 })).toBe('push');
  });

  it('grades the over/under from the combined score', () => {
    expect(totalResult(sb('LII'))).toBe('over');
    expect(totalResult(sb('LIII'))).toBe('under');
    expect(totalResult(sb('LVIII'))).toBe('push');
    expect(totalResult(sb('III'))).toBeNull();
  });

  it('splits a spread and a total into two implied scores', () => {
    const s = impliedScores(1.5, 53);
    expect(s).toEqual({ favorite: 27.25, underdog: 25.75 });
    expect(s.favorite + s.underdog).toBe(53);
    expect(s.favorite - s.underdog).toBe(1.5);
  });

  it('keeps every row internally consistent', () => {
    for (const g of SUPER_BOWLS) {
      expect(g.spread).toBeGreaterThan(0);
      expect(g.favoriteScore).not.toBe(g.underdogScore);
    }
    for (const s of NBA_FINALS) {
      expect([s.favorite, s.underdog]).toContain(s.winner);
      expect(s.games[0]).toBe(4);
      expect(s.games[1]).toBeLessThan(4);
      if (s.favoritePrice != null) expect(s.favoritePrice).toBeLessThan(-100);
      if (s.underdogPrice != null) expect(s.underdogPrice).toBeGreaterThan(100);
    }
  });
});
