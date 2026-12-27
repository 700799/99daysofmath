import { describe, expect, it } from 'vitest';
import { migrateProgress } from '../src/state/progress';
import { mergeProgress } from '../src/state/sync';
import { CHOICE_MOVES, REPLACED_TYPED, SAT_KEY_VERSION, upgradeSatTests } from '../src/data/sat/tests/answerMap';
import { SAT_MOCK_TESTS, allQuestions } from '../src/data/sat/tests';
import { isCorrect } from '../src/utils/satAnalysis';

// SAT choices were reordered at version 34. Finished attempts are stored as
// letters, so an old attempt must still mean what it meant when it was taken.
const byId = new Map(SAT_MOCK_TESTS.flatMap(allQuestions).map((q) => [q.id, q]));
const convert = (id: string, given: string) => upgradeSatTests({ 1: { answers: { [id]: given } } })[1].answers[id];

describe('saved SAT attempts keep their meaning', () => {
  it('sends exactly one old letter to the current key of each reordered question', () => {
    for (const [id, moves] of Object.entries(CHOICE_MOVES)) {
      const right = [...'ABCD'].filter((c) => isCorrect(byId.get(id)!, convert(id, c)));
      expect(right, id).toHaveLength(1);
      const kept = [...moves].filter((m) => m !== '-');
      expect(new Set(kept).size, id).toBe(kept.length);
    }
  });

  it('keeps right answers right and wrong answers wrong on replaced typed questions', () => {
    for (const [id, { was }] of Object.entries(REPLACED_TYPED)) {
      expect(isCorrect(byId.get(id)!, convert(id, was[0])), id).toBe(true);
      expect(isCorrect(byId.get(id)!, convert(id, '-999')), id).toBe(false);
    }
  });

  it('converts once, locally and from the cloud', () => {
    const old = () => ({ satTests: { 1: { answers: { 'T1.M1.03': 'B' } } } });
    const local = migrateProgress(old(), 33) as ReturnType<typeof old>;
    expect(local.satTests[1].answers['T1.M1.03']).toBe('D');
    expect(upgradeSatTests(local.satTests)).toEqual(local.satTests);
    const merged = mergeProgress({ xp: 1 }, old()) as unknown as { satTests: Record<number, { answers: Record<string, string>; keyVersion: number }> };
    expect(merged.satTests[1]).toEqual({ answers: { 'T1.M1.03': 'D' }, keyVersion: SAT_KEY_VERSION });
  });
});
