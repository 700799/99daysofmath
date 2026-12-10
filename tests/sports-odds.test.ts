import { describe, it, expect } from 'vitest';
import katex from 'katex';
import {
  decimalToProb, moneylineToProb, fractionToProb, moneylineToDecimal, probToMoneyline, overround,
  expectedValue, parseOdds, seeded, simulateRun, makeOddsQuestion, makeOddsRound, oddsAnswerMatches, ODDS_KINDS,
} from '../src/utils/sportsOdds';

describe('sports odds maths', () => {
  it('turns each odds format into its implied probability', () => {
    expect(decimalToProb(2.5)).toBeCloseTo(0.4);
    expect(moneylineToProb(-150)).toBeCloseTo(0.6);
    expect(moneylineToProb(200)).toBeCloseTo(1 / 3);
    expect(fractionToProb(3, 1)).toBeCloseTo(0.25);
    expect(moneylineToDecimal(-200)).toBeCloseTo(1.5);
    expect(moneylineToDecimal(150)).toBeCloseTo(2.5);
    expect(probToMoneyline(0.6)).toBe(-150);
    expect(probToMoneyline(0.25)).toBe(300);
  });
  it('finds the margin and the expected value', () => {
    expect(overround([decimalToProb(1.6), decimalToProb(2.5)])).toBeCloseTo(0.025);
    expect(expectedValue(0.5, 2)).toBeCloseTo(0);
    expect(expectedValue(0.5, 1.91)).toBeCloseTo(-0.045);
  });
  it('reads odds typed in any format', () => {
    expect(parseOdds('2.50')).toMatchObject({ kind: 'decimal' });
    expect(parseOdds('-150')?.prob).toBeCloseTo(0.6);
    expect(parseOdds('+200')).toMatchObject({ kind: 'moneyline' });
    expect(parseOdds('3/1')?.prob).toBeCloseTo(0.25);
    expect(parseOdds('3 to 1')?.prob).toBeCloseTo(0.25);
    expect(parseOdds('hello')).toBeNull();
    expect(parseOdds('')).toBeNull();
  });
  it('simulates a run whose average matches the expected value', () => {
    let sum = 0;
    for (let s = 1; s <= 200; s++) sum += simulateRun(0.5, 1.91, 1000, seeded(s))[999];
    expect(sum / 200).toBeGreaterThan(-75);
    expect(sum / 200).toBeLessThan(-15); // expected -45
  });
});

describe('sports odds practice', () => {
  const words = (s: string) => s.replace(/\$[^$]*\$/g, ' ').split(/\s+/).filter((x) => /[A-Za-z]{2,}/.test(x)).length;
  const all = Array.from({ length: 40 }, (_, s) => makeOddsRound(s + 1)).flat();

  it('makes one question of every kind per round', () => {
    expect(makeOddsRound(3).map((q) => q.kind).sort()).toEqual([...ODDS_KINDS].sort());
  });
  it('accepts its own answer and rejects a wrong one', () => {
    for (const q of all) {
      expect(oddsAnswerMatches(String(q.answer), q), q.prompt).toBe(true);
      expect(oddsAnswerMatches(`${q.answer}%`, q)).toBe(true);
      expect(oddsAnswerMatches(String(q.answer + 7), q)).toBe(false);
      expect(oddsAnswerMatches('', q)).toBe(false);
    }
  });
  it('gives layered hints, a worked solution and a second approach', () => {
    for (const q of all) {
      expect(q.hints.map((h) => h.level)).toEqual(['nudge', 'guide', 'reveal']);
      expect(words(q.hints[0].text)).toBeGreaterThanOrEqual(8);
      expect(words(q.hints[1].text)).toBeGreaterThanOrEqual(8);
      expect(words(q.hints[2].text)).toBeGreaterThanOrEqual(5);
      expect(q.explanation.length).toBeGreaterThanOrEqual(3);
      expect(q.alternative.steps.length).toBeGreaterThanOrEqual(2);
      for (const s of [...q.explanation, ...q.alternative.steps]) expect(words(s), s).toBeGreaterThanOrEqual(6);
    }
  });
  it('typesets every math span and never prints a broken number', () => {
    for (const q of all) {
      for (const s of [q.prompt, ...q.hints.map((h) => h.text), ...q.explanation, ...q.alternative.steps]) {
        expect(s).not.toMatch(/NaN|undefined|Infinity/);
        expect((s.match(/\$/g) ?? []).length % 2, s).toBe(0);
        for (const m of s.matchAll(/\$([^$]+)\$/g)) {
          expect(() => katex.renderToString(m[1], { throwOnError: true, strict: false }), m[1]).not.toThrow();
        }
      }
    }
  });
  it('checks each kind against an independent calculation', () => {
    const r = seeded(5);
    for (let n = 0; n < 60; n++) {
      const q = makeOddsQuestion('moneyline', r);
      const line = Number(q.prompt.match(/\$([+-]\d+)\$/)![1]);
      expect(Math.abs(q.answer - moneylineToProb(line) * 100)).toBeLessThan(0.06);
      const d = makeOddsQuestion('decimal', r);
      expect(Math.abs(d.answer - 100 / Number(d.prompt.match(/odds of \$([\d.]+)\$/)![1]))).toBeLessThan(0.06);
    }
  });
});
