import { describe, it, expect } from 'vitest';
import { migrateProgress } from '../src/state/progress';

type Migrated = { byDomain: Record<string, { unitsUnlocked: number; unitStars: Record<string, number>; missedProblemIds: string[] }> };

// The Algebra 2 course arrives at version 33. An install from before then has
// no trail record for it.
describe('progress v33 migration', () => {
  it('seeds byDomain.A2 when missing and keeps the rest', () => {
    const migrated = migrateProgress({ byDomain: { A1: { unitsUnlocked: 5, unitStars: {}, missedProblemIds: [] } } }, 32) as Migrated;
    expect(migrated.byDomain['A2']).toEqual({ unitsUnlocked: 1, unitStars: {}, missedProblemIds: [] });
    expect(migrated.byDomain['A1'].unitsUnlocked).toBe(5);
  });

  it('leaves an existing A2 record alone', () => {
    const migrated = migrateProgress({ byDomain: { A2: { unitsUnlocked: 4, unitStars: { 2: 3 }, missedProblemIds: ['A2.011'] } } }, 32) as Migrated;
    expect(migrated.byDomain['A2'].unitsUnlocked).toBe(4);
    expect(migrated.byDomain['A2'].missedProblemIds).toEqual(['A2.011']);
  });
});
