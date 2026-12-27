// The mock tests' choices were reordered (the correct letter had been B about
// half the time) and a few questions replaced. Finished attempts are stored as
// letters, so they are converted once, in the progress migration, to keep every
// right answer right and every wrong answer wrong.

/** New letter for each old A, B, C, D; "-" where that wrong choice is gone. */
export const CHOICE_MOVES: Record<string, string> = {
  'T1.M1.03': 'ADCB',
  'T1.M1.06': 'AD-B',
  'T1.M1.10': 'BACD',
  'T1.M1.12': 'ADCB',
  'T1.M1.21': 'BCAD',
  'T1.M2.05': 'ADCB',
  'T1.M2.11': 'ADCB',
  'T1.M2.13': 'ABDC',
  'T1.M2.17': 'BACD',
  'T2.M1.01': 'ACBD',
  'T2.M1.06': 'ADCB',
  'T2.M1.07': 'ADCB',
  'T2.M1.10': 'BCD-',
  'T2.M1.11': 'ADCB',
  'T2.M1.18': 'ADCB',
  'T2.M1.20': '-CD-',
  'T2.M1.21': 'ACD-',
  'T2.M2.01': '-CD-',
  'T2.M2.03': 'BCD-',
  'T2.M2.12': 'ADCB',
  'T2.M2.16': 'CD--',
  'T2.M2.17': '-C--',
  'T2.M2.19': 'ACBD',
  'T3.M1.05': 'ADCB',
  'T3.M1.11': 'ADCB',
  'T3.M1.12': 'BACD',
  'T3.M1.15': '--D-',
  'T3.M1.22': 'ADCB',
  'T3.M2.11': 'ADCB',
  'T3.M2.13': 'BACD',
  'T3.M2.16': 'CD--',
  'T5.M1.02': '-D--',
  'T5.M1.05': 'ADCB',
  'T5.M1.09': 'ADCB',
  'T5.M2.06': 'ADCB',
  'T5.M2.11': 'ADCB',
  'T5.M2.16': 'BC-D',
};

/** Typed-answer questions that were replaced. */
export const REPLACED_TYPED: Record<string, { was: string[]; now: string }> = {
  'T1.M1.15': { was: ["40"], now: '9' },
  'T2.M1.15': { was: ["25"], now: '6' },
  'T4.M1.17': { was: ["34"], now: '37' },
  'T5.M1.18': { was: ["720"], now: '5' },
};

export function convertSatAnswers(answers: Record<string, string>): Record<string, string> {
  const out = { ...answers };
  for (const [id, given] of Object.entries(answers)) {
    const moves = CHOICE_MOVES[id];
    const index = 'ABCD'.indexOf(given.trim().toUpperCase());
    if (moves && given.trim().length === 1 && index >= 0) {
      if (moves[index] === '-') delete out[id];
      else out[id] = moves[index];
    }
    const typed = REPLACED_TYPED[id];
    if (typed) {
      if (typed.was.includes(given.trim())) out[id] = typed.now;
      else delete out[id];
    }
  }
  return out;
}

/** Raised whenever stored letters stop matching the tests. */
export const SAT_KEY_VERSION = 2;

/**
 * Convert every saved attempt that has not been converted yet. Safe to repeat:
 * a converted attempt carries the key version, so local storage, the cloud copy
 * and a second device each get exactly one conversion.
 */
export function upgradeSatTests<T>(tests: T): T {
  if (typeof tests !== 'object' || tests === null) return tests;
  return Object.fromEntries(
    Object.entries(tests as Record<string, { answers?: Record<string, string>; keyVersion?: number }>).map(([n, r]) => [
      n,
      r?.answers && r.keyVersion !== SAT_KEY_VERSION
        ? { ...r, answers: convertSatAnswers(r.answers), keyVersion: SAT_KEY_VERSION }
        : r,
    ]),
  ) as T;
}
