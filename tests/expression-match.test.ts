import { describe, expect, it } from 'vitest';
import { canonicalExpression, sameExpression } from '../src/data/expressionMatch';
import { isEquivalent } from '../src/data/normalize';
import { lessonAnswerMatches } from '../src/data/lessons';
import type { Problem } from '../src/types/problem';

const problem = (over: Partial<Problem>): Problem => ({
  id: 'T.1', domain: 'A1', unit: 1, orderInUnit: 1, standard: 'A1.EXP.A', difficulty: 1, prompt: 'p',
  answerType: 'numeric', primaryAnswer: '0', alternativeAnswers: [], acceptanceMode: 'normalized',
  hint: 'h', explanation: ['e'], tags: [], estimatedSeconds: 30, ...over,
});

describe('the same expression written another way', () => {
  it.each([
    ['5x + 9', '9+5x'],
    ['x^2 + 3x - 10', '-10 + 3x + x²'],
    ['(x + 2)(x + 3)', '(x+3)(x+2)'],
    ['(x + 2)(x + 3)', '(3+x)*(2+x)'],
    ['50L + 20', '20 + L*50'],
    ['y = 5x + 1', '1 + 5x = y'],
    ['x > 4', '4 < x'],
    ['s <= 40', '40 ≥ s'],
    ['7sqrt(2)', '7√2'],
    ['5pi/4', '(5/4)π'],
    ['-sqrt(3)/2', '-√(3)/2'],
    ['3 × (8 + 5)', '(5+8)*3'],
    ['tan(theta)', 'tanθ'],
    ['1x + 4', 'x+4'],
  ])('%s = %s', (a, b) => expect(sameExpression(a, b)).toBe(true));
});

describe('a different answer stays different', () => {
  it.each([
    ['2x + 6', '2(x + 3)'], // expanding is the question
    ['(x + 2)(x + 3)', 'x^2 + 5x + 6'],
    ['7x', '4x + 3x'],
    ['x^7', 'x^3 * x^4'],
    ['x > 4', 'x < 4'],
    ['x > 4', 'x >= 4'],
    ['2n - 5', '5 - 2n'],
    ['x^2', '2x'],
    ['(x - 3)(x + 2)', '(x + 3)(x - 2)'],
    ['5pi/4', '4pi/5'],
    ['8/2', '2/8'],
  ])('%s ≠ %s', (a, b) => expect(sameExpression(a, b)).toBe(false));

  it('does not treat words as products of letters', () => {
    for (const w of ['mean', 'SAS', 'converse', 'co-interior']) expect(canonicalExpression(w)).toBeNull();
    expect(isEquivalent('ssa', problem({ answerType: 'short-text', primaryAnswer: 'SAS' }))).toBe(false);
  });
});

describe('numbers as students write them', () => {
  const thousand = problem({ primaryAnswer: '1000' });
  it('reads thousands separators, signs, dollars and "x ="', () => {
    for (const s of ['1,000', '$1,000', '+1000', 'x = 1000', '1,000.00']) expect(isEquivalent(s, thousand)).toBe(true);
    expect(isEquivalent('1,00', thousand)).toBe(false);
  });

  it('takes 25 or 25% when the question asks for a percent', () => {
    const exact = problem({ answerType: 'short-text', acceptanceMode: 'exact', prompt: '$12$ is what percent of $48$?', primaryAnswer: '25%' });
    expect(isEquivalent('25', exact)).toBe(true);
    expect(isEquivalent('25%', exact)).toBe(true);
    expect(isEquivalent('0.25', exact)).toBe(false);
    expect(isEquivalent('25%', problem({ prompt: 'What is the **percent increase**?', primaryAnswer: '25' }))).toBe(true);
    expect(isEquivalent('20%', problem({ prompt: 'What is $25\\%$ of $80$?', primaryAnswer: '20' }))).toBe(false);
  });

  it('takes a point with or without brackets', () => {
    const pt = problem({ answerType: 'short-text', primaryAnswer: '(-3, 2)' });
    for (const s of ['(-3,2)', '-3, 2', '(−3 , 2)']) expect(isEquivalent(s, pt)).toBe(true);
    expect(isEquivalent('(2,-3)', pt)).toBe(false);
  });

  it('keeps 1 1/2 apart from 11/2 in a lesson', () => {
    expect(lessonAnswerMatches('1 1/2', ['1.5'])).toBe(true);
    expect(lessonAnswerMatches('1 1/2', ['11/2'])).toBe(false);
    expect(lessonAnswerMatches('9+5x', ['5x + 9'])).toBe(true);
    expect(lessonAnswerMatches('30', ['30%'])).toBe(true);
  });
});
