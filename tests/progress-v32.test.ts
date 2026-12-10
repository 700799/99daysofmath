import { describe, it, expect } from 'vitest';
import { migrateProgress } from '../src/state/progress';

type Migrated = { byDomain: Record<string, { unitsUnlocked: number; unitStars: Record<string, number>; missedProblemIds: string[] }> };

// The Sports Odds course arrives at version 32. An install from before then
// has no trail record for it.
describe('progress v32 migration', () => {
  it('seeds byDomain.ODDS when missing and keeps the rest', () => {
    const migrated = migrateProgress({ byDomain: { STAT: { unitsUnlocked: 3, unitStars: {}, missedProblemIds: [] } } }, 31) as Migrated;
    expect(migrated.byDomain['ODDS']).toEqual({ unitsUnlocked: 1, unitStars: {}, missedProblemIds: [] });
    expect(migrated.byDomain['STAT'].unitsUnlocked).toBe(3);
  });

  it('preserves an existing record', () => {
    const migrated = migrateProgress(
      { byDomain: { ODDS: { unitsUnlocked: 4, unitStars: { 2: 3 }, missedProblemIds: ['ODDS.011'] } } },
      31,
    ) as Migrated;
    expect(migrated.byDomain['ODDS'].unitsUnlocked).toBe(4);
    expect(migrated.byDomain['ODDS'].missedProblemIds).toEqual(['ODDS.011']);
  });
});
