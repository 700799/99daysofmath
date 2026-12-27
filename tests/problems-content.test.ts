import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isEquivalent } from '../src/data/normalize';
import { type Problem } from '../src/types/problem';
import { MAP5_STRANDS } from '../src/data/map5';
import { UNIT_COUNT_BY_DOMAIN } from '../src/utils/encouragement';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROBLEMS_PATH = path.resolve(__dirname, '..', 'public', 'data', 'problems.json');

const PROBLEMS: Problem[] = JSON.parse(fs.readFileSync(PROBLEMS_PATH, 'utf-8'));

const EXPECTED_BY_DOMAIN: Record<string, { count: number; units: number }> = {
  '5.F': { count: 160, units: 16 },
  '6.RP': { count: 110, units: 11 },
  '6.NS': { count: 100, units: 10 },
  '6.EE': { count: 100, units: 10 },
  '6.G': { count: 100, units: 10 },
  '6.SP': { count: 100, units: 10 },
  A1: { count: 140, units: 14 },
  GEO: { count: 140, units: 14 },
  A2: { count: 140, units: 14 },
  TRIG: { count: 140, units: 14 },
  PC: { count: 140, units: 14 },
  SAT: { count: 180, units: 18 },
  CALC: { count: 170, units: 17 },
  STAT: { count: 140, units: 14 },
};

describe('problems bank — structure', () => {
  it('contains exactly 1980 problems', () => {
    expect(PROBLEMS).toHaveLength(1980);
  });

  it('every id is globally unique', () => {
    const ids = new Set(PROBLEMS.map((p) => p.id));
    expect(ids.size).toBe(PROBLEMS.length);
  });

  it('every domain has its expected problem count', () => {
    const counts = new Map<string, number>();
    for (const p of PROBLEMS) counts.set(p.domain, (counts.get(p.domain) ?? 0) + 1);
    // Iterate the fixture (single source of truth): a domain earns a row here
    // once its problem bank ships (A1 lands with its content batch).
    for (const d of Object.keys(EXPECTED_BY_DOMAIN)) {
      expect(counts.get(d), d).toBe(EXPECTED_BY_DOMAIN[d].count);
    }
  });

  it('every (domain, unit) has exactly 10 problems with orderInUnit 1..10 unique', () => {
    const bucket = new Map<string, Problem[]>();
    for (const p of PROBLEMS) {
      const key = `${p.domain}:${p.unit}`;
      const arr = bucket.get(key) ?? [];
      arr.push(p);
      bucket.set(key, arr);
    }
    for (const d of Object.keys(EXPECTED_BY_DOMAIN)) {
      for (let u = 1; u <= EXPECTED_BY_DOMAIN[d].units; u++) {
        const arr = bucket.get(`${d}:${u}`) ?? [];
        expect(arr, `${d}:${u}`).toHaveLength(10);
        const orders = arr.map((p) => p.orderInUnit).sort((a, b) => a - b);
        expect(orders).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      }
    }
  });
});

describe('problems bank — 5.F Foundations quality bar', () => {
  const foundations = PROBLEMS.filter((p) => p.domain === '5.F');

  it('covers every Gr-5 MAP cluster with 160 problems', () => {
    expect(foundations).toHaveLength(160);
    const clusters = new Set(foundations.map((p) => p.standard.split('.').slice(0, 3).join('.')));
    for (const c of ['5.NBT.A', '5.NBT.B', '5.NF.A', '5.NF.B', '5.MD.A', '5.MD.B', '5.MD.C',
      '5.G.A', '5.G.B', '5.OA.A', '5.OA.B']) {
      expect(clusters.has(c), c).toBe(true);
    }
  });

  it('every MAP instructional area has real depth behind it', () => {
    // The score report breaks down by strand, so a strand with three problems
    // in it would give a breakdown nobody can act on.
    for (const s of MAP5_STRANDS) {
      const gradeUnits = s.sources.filter((src) => !src.above).flatMap((src) => src.units);
      const inStrand = foundations.filter((p) => gradeUnits.includes(p.unit));
      expect(inStrand.length, `${s.name} has ${inStrand.length} problems`).toBeGreaterThanOrEqual(20);
    }
  });

  it('every 5.F problem has 3+ hints and a multi-step explanation', () => {
    const failures: string[] = [];
    for (const p of foundations) {
      if (!Array.isArray(p.hints) || p.hints.length < 3) failures.push(`${p.id}: hints`);
      if (!Array.isArray(p.explanation) || p.explanation.length < 2) failures.push(`${p.id}: explanation`);
    }
    expect(failures).toEqual([]);
  });

  it('every difficulty-3 5.F problem has a 4-step titled hint series', () => {
    const failures: string[] = [];
    for (const p of foundations.filter((q) => q.difficulty === 3)) {
      if ((p.hints?.length ?? 0) !== 4) failures.push(`${p.id}: expected 4 hints`);
      else if (!p.hints!.some((h) => h.title)) failures.push(`${p.id}: no titled hint`);
    }
    expect(failures).toEqual([]);
  });

  it('at least 10 5.F problems carry diagrams', () => {
    const withDiagrams = foundations.filter((p) => p.diagram);
    expect(withDiagrams.length).toBeGreaterThanOrEqual(10);
  });
});

describe('problems bank — multiple-choice integrity', () => {
  it('every MC problem has exactly one correct choice whose id equals primaryAnswer', () => {
    const mcProblems = PROBLEMS.filter((p) => p.answerType === 'multiple-choice');
    expect(mcProblems.length).toBeGreaterThan(0);
    const errors: string[] = [];
    for (const p of mcProblems) {
      if (!Array.isArray(p.choices) || p.choices.length < 2) {
        errors.push(`${p.id}: MC needs ≥2 choices`);
        continue;
      }
      const correct = p.choices.filter((c) => c.correct);
      if (correct.length !== 1) {
        errors.push(`${p.id}: must have exactly 1 correct choice (got ${correct.length})`);
        continue;
      }
      if (correct[0].id !== p.primaryAnswer) {
        errors.push(`${p.id}: primaryAnswer "${p.primaryAnswer}" must equal correct id "${correct[0].id}"`);
      }
    }
    expect(errors).toEqual([]);
  });
});

describe('problems bank — every answer self-accepts', () => {
  it('isEquivalent(primaryAnswer, problem) is true for every problem', () => {
    const failures: string[] = [];
    for (const p of PROBLEMS) {
      if (!isEquivalent(p.primaryAnswer, p)) {
        failures.push(`${p.id}: primaryAnswer "${p.primaryAnswer}" not accepted`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('every alternativeAnswers entry is accepted', () => {
    const failures: string[] = [];
    for (const p of PROBLEMS) {
      for (const alt of p.alternativeAnswers ?? []) {
        if (!isEquivalent(alt, p)) {
          failures.push(`${p.id}: alt "${alt}" not accepted`);
        }
      }
    }
    expect(failures).toEqual([]);
  });
});

describe('problems bank — units 7-10 quality bar', () => {
  // This bar describes the grade-5/6 content rounds, whose domains top out at
  // unit 10. The course-length domains — Algebra 1, Geometry, Trigonometry and
  // Precalculus run to unit 14, SAT Math to unit 18 — each have their own
  // (stricter) bar below.
  const COURSE_LENGTH: string[] = ['A1', 'A2', 'GEO', 'TRIG', 'PC', 'SAT', 'CALC', 'STAT'];
  const advanced = PROBLEMS.filter((p) => p.unit >= 7 && !COURSE_LENGTH.includes(p.domain));

  it('covers every unit past 6 in the grade-level domains', () => {
    // Derived, not hardcoded: 5.F grew from 6 units to 16 for MAP prep, and a
    // literal here would simply have gone stale.
    const expected = Object.entries(UNIT_COUNT_BY_DOMAIN)
      .filter(([d]) => !COURSE_LENGTH.includes(d))
      .reduce((sum, [, units]) => sum + Math.max(0, units - 6) * 10, 0);
    expect(advanced).toHaveLength(expected);
  });

  it('every unit-7-10 problem has 3 or 4 non-descending hint tiers', () => {
    const failures: string[] = [];
    const order: Record<string, number> = { nudge: 1, guide: 2, reveal: 3 };
    for (const p of advanced) {
      const len = p.hints?.length ?? 0;
      if (!Array.isArray(p.hints) || len < 3 || len > 4) {
        failures.push(`${p.id}: expected 3 or 4 hint tiers, got ${len}`);
        continue;
      }
      let last = 0;
      for (const h of p.hints) {
        const n = order[h.level];
        if (n < last) {
          failures.push(`${p.id}: hint tiers must be non-descending (saw "${h.level}" after a later tier)`);
          break;
        }
        last = n;
      }
    }
    expect(failures).toEqual([]);
  });

  it('every unit-7-10 problem has a multi-step explanation (≥2 steps)', () => {
    const failures: string[] = [];
    for (const p of advanced) {
      if (!Array.isArray(p.explanation) || p.explanation.length < 2) {
        failures.push(`${p.id}: explanation needs ≥2 steps (got ${p.explanation?.length ?? 0})`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('at least 55% of unit-7-10 problems have alternativeExplanations', () => {
    const withAlts = advanced.filter(
      (p) => Array.isArray(p.alternativeExplanations) && p.alternativeExplanations.length >= 1,
    );
    const ratio = withAlts.length / advanced.length;
    expect(ratio).toBeGreaterThanOrEqual(0.55);
  });
});

describe('problems bank — Algebra 1 quality bar', () => {
  const a1 = PROBLEMS.filter((p) => p.domain === 'A1');

  it('is a 14-unit course of 140 problems, 10 per unit', () => {
    expect(a1).toHaveLength(140);
    const units = new Set(a1.map((p) => p.unit));
    expect(units.size).toBe(14);
    for (let u = 1; u <= 14; u++) {
      expect(a1.filter((p) => p.unit === u), `A1 unit ${u}`).toHaveLength(10);
    }
  });

  it('EVERY problem has an alternate explanation (the course promise)', () => {
    const missing = a1
      .filter((p) => !(p.alternativeExplanations ?? []).length)
      .map((p) => p.id);
    expect(missing).toEqual([]);
  });

  it('every hardest problem carries two explanations, one a trap walkthrough', () => {
    // The deepening pass: difficulty-3 problems teach the escape from the
    // engineered wrong answer, not just a second route to the right one.
    for (const p of a1.filter((q) => q.difficulty === 3)) {
      const alts = p.alternativeExplanations ?? [];
      expect(alts.length, p.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('every problem has a full 3-tier hint ladder and a multi-step explanation', () => {
    const failures: string[] = [];
    for (const p of a1) {
      const levels = new Set((p.hints ?? []).map((h) => h.level));
      if (!levels.has('nudge') || !levels.has('guide') || !levels.has('reveal')) {
        failures.push(`${p.id}: missing a hint tier`);
      }
      if ((p.explanation?.length ?? 0) < 2) failures.push(`${p.id}: explanation too short`);
    }
    expect(failures).toEqual([]);
  });

  it('is anchored in the real world (40%+ word problems)', () => {
    const words = a1.filter((p) => (p.tags ?? []).includes('word-problem'));
    expect(words.length / a1.length).toBeGreaterThanOrEqual(0.4);
  });
});

describe('problems bank — Round 6 challenge upgrades (no zero-d3 standards)', () => {
  const MAP_TARGET_STANDARDS = [
    '6.EE.A.2.a',
    '6.EE.A.2.b',
    '6.EE.B.8',
    '6.NS.B.2',
    '6.NS.C.6.a',
    '6.NS.C.6.b',
    '6.NS.C.6.c',
    '6.NS.C.7.b',
    '6.SP.A.1',
  ];

  it('every MAP-gap standard has at least one d3 problem', () => {
    const failures: string[] = [];
    for (const std of MAP_TARGET_STANDARDS) {
      const d3 = PROBLEMS.filter((p) => p.standard === std && p.difficulty === 3);
      if (d3.length === 0) failures.push(std);
    }
    expect(failures).toEqual([]);
  });

  it('every MAP-gap d3 problem carries the "MAP-practice" tag and ≥1 alternativeExplanation', () => {
    const failures: string[] = [];
    for (const std of MAP_TARGET_STANDARDS) {
      const d3 = PROBLEMS.filter((p) => p.standard === std && p.difficulty === 3);
      for (const p of d3) {
        if (!(p.tags ?? []).includes('MAP-practice')) failures.push(`${p.id}: missing MAP-practice tag`);
        if (!Array.isArray(p.alternativeExplanations) || p.alternativeExplanations.length < 1) {
          failures.push(`${p.id}: missing alternativeExplanations`);
        }
      }
    }
    expect(failures).toEqual([]);
  });
});

describe('problems bank — Round 6 hint enrichment invariants', () => {
  it('every problem has at least 3 hints (legacy singletons enriched)', () => {
    const failures: string[] = [];
    for (const p of PROBLEMS) {
      if (!Array.isArray(p.hints) || p.hints.length < 3) {
        failures.push(`${p.id}: only ${p.hints?.length ?? 0} hint(s)`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('every difficulty-3 problem across all domains has exactly 4 hints', () => {
    const failures: string[] = [];
    for (const p of PROBLEMS.filter((q) => q.difficulty === 3)) {
      if ((p.hints?.length ?? 0) !== 4) {
        failures.push(`${p.id} (${p.domain}): expected 4 hints, got ${p.hints?.length ?? 0}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('every difficulty-3 problem carries at least one titled hint', () => {
    const failures: string[] = [];
    for (const p of PROBLEMS.filter((q) => q.difficulty === 3)) {
      if (!(p.hints ?? []).some((h) => !!h.title)) {
        failures.push(`${p.id} (${p.domain}): no titled hint`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('all hint series are non-descending in tier (nudge→guide→reveal)', () => {
    const order: Record<string, number> = { nudge: 1, guide: 2, reveal: 3 };
    const failures: string[] = [];
    for (const p of PROBLEMS) {
      let last = 0;
      for (const h of p.hints ?? []) {
        const n = order[h.level];
        if (n < last) {
          failures.push(`${p.id}: tier dropped at "${h.level}"`);
          break;
        }
        last = n;
      }
    }
    expect(failures).toEqual([]);
  });
});

describe('problems bank — Precalculus quality bar', () => {
  const pc = PROBLEMS.filter((p) => p.domain === 'PC');

  it('is a 14-unit course of 140 problems, 10 per unit', () => {
    expect(pc).toHaveLength(140);
    for (let u = 1; u <= 14; u++) {
      expect(pc.filter((p) => p.unit === u), `PC unit ${u}`).toHaveLength(10);
    }
  });

  it('EVERY problem has an alternate explanation (the course promise)', () => {
    const missing = pc.filter((p) => !(p.alternativeExplanations ?? []).length).map((p) => p.id);
    expect(missing).toEqual([]);
  });

  it('every problem has a full hint ladder and a multi-step explanation', () => {
    const failures: string[] = [];
    for (const p of pc) {
      const levels = new Set((p.hints ?? []).map((h) => h.level));
      if (!levels.has('nudge') || !levels.has('guide') || !levels.has('reveal')) {
        failures.push(`${p.id}: missing a hint tier`);
      }
      if ((p.explanation?.length ?? 0) < 2) failures.push(`${p.id}: explanation too short`);
    }
    expect(failures).toEqual([]);
  });

  it('covers the full precalc arc from functions through limits', () => {
    const strands = new Set(pc.map((p) => p.standard.split('.')[1]));
    for (const s of ['FUN', 'POLY', 'RAT', 'EXP', 'LOG', 'TRIG', 'SEQ', 'LIM']) {
      expect(strands.has(s), s).toBe(true);
    }
  });

  it('is anchored in the real world (40%+ word problems)', () => {
    const words = pc.filter((p) => (p.tags ?? []).includes('word-problem'));
    expect(words.length / pc.length).toBeGreaterThanOrEqual(0.4);
  });
});

// The two AP courses hold the Precalculus bar and add their own: every
// problem has a full hint ladder, a multi-step explanation and an alternate
// explanation; the standards cover the whole course arc; and the problems are
// anchored in context, since both exams are built on applied questions.
describe.each([
  ['CALC', ['LIM', 'DER', 'APP', 'INT'], 0.3],
  ['STAT', ['DATA', 'COLL', 'PROB', 'INF'], 0.5],
] as const)('problems bank — %s quality bar', (domain, strands, wordShare) => {
  const bank = PROBLEMS.filter((p) => p.domain === domain);

  const units = domain === 'CALC' ? 17 : 14;

  it('has ten problems in every unit', () => {
    expect(bank).toHaveLength(units * 10);
    for (let u = 1; u <= units; u++) {
      expect(bank.filter((p) => p.unit === u), `${domain} unit ${u}`).toHaveLength(10);
    }
  });

  it('every problem has an alternate explanation, a full hint ladder and a multi-step explanation', () => {
    const failures: string[] = [];
    for (const p of bank) {
      if (!(p.alternativeExplanations ?? []).length) failures.push(`${p.id}: no alternate explanation`);
      const levels = new Set((p.hints ?? []).map((h) => h.level));
      if (!levels.has('nudge') || !levels.has('guide') || !levels.has('reveal')) failures.push(`${p.id}: missing a hint tier`);
      if ((p.explanation?.length ?? 0) < 2) failures.push(`${p.id}: explanation too short`);
    }
    expect(failures).toEqual([]);
  });

  it('covers the whole course arc', () => {
    const seen = new Set(bank.map((p) => p.standard.split('.')[1]));
    for (const s of strands) expect(seen.has(s), s).toBe(true);
  });

  it('climbs in difficulty inside every unit', () => {
    for (let u = 1; u <= 14; u++) {
      const d = bank.filter((p) => p.unit === u).map((p) => p.difficulty);
      expect(d.filter((x) => x === 1).length, `${domain} unit ${u} easy`).toBeGreaterThanOrEqual(2);
      expect(d.filter((x) => x === 3).length, `${domain} unit ${u} hard`).toBeGreaterThanOrEqual(2);
    }
  });

  it(`is anchored in context (${Math.round(wordShare * 100)}%+ word problems)`, () => {
    const words = bank.filter((p) => (p.tags ?? []).includes('word-problem'));
    expect(words.length / Math.max(1, bank.length)).toBeGreaterThanOrEqual(wordShare);
  });
});
