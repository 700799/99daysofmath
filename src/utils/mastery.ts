import { DOMAINS, DOMAIN_LABELS, type Domain, type Problem } from '../types/problem';
import type { ProblemStat } from '../state/progress';

// CCSS 6th-grade cluster headings, paraphrased kid-friendly. The ~10 clusters
// are granular enough to guide study without the noise of per-standard splits.
export const CLUSTER_LABELS: Record<string, string> = {
  '5.NBT.A': 'Place value (Gr 5)',
  '5.NBT.B': 'Whole-number & decimal operations (Gr 5)',
  '5.NF.A': 'Add & subtract fractions (Gr 5)',
  '5.NF.B': 'Multiply & divide fractions (Gr 5)',
  '5.MD.A': 'Measurement conversions (Gr 5)',
  '5.MD.B': 'Line plots & data (Gr 5)',
  '5.MD.C': 'Volume (Gr 5)',
  '5.G.A': 'Coordinate plane (Gr 5)',
  '5.G.B': 'Classifying shapes (Gr 5)',
  '5.OA.A': 'Expressions & grouping (Gr 5)',
  '5.OA.B': 'Patterns & relationships (Gr 5)',
  '6.RP.A': 'Ratios & unit rates',
  '6.NS.A': 'Dividing fractions',
  '6.NS.B': 'Decimal & multi-digit computation',
  '6.NS.C': 'Integers & the coordinate plane',
  '6.EE.A': 'Writing & evaluating expressions',
  '6.EE.B': 'One-variable equations & inequalities',
  '6.EE.C': 'Dependent & independent variables',
  '6.G.A': 'Area, surface area & volume',
  '6.SP.A': 'Understanding data & variability',
  '6.SP.B': 'Summarizing data sets',
  'A1.EXP.A': 'The language of algebra (Alg 1)',
  'A1.EQ.A': 'Solving equations (Alg 1)',
  'A1.INEQ.A': 'Inequalities (Alg 1)',
  'A1.FUN.A': 'Functions (Alg 1)',
  'A1.LIN.A': 'Slope & graphing lines (Alg 1)',
  'A1.LIN.B': 'Writing linear equations (Alg 1)',
  'A1.SYS.A': 'Systems of equations (Alg 1)',
  'A1.EXPO.A': 'Exponents & exponential growth (Alg 1)',
  'A1.POLY.A': 'Polynomials & factoring (Alg 1)',
  'A1.QUAD.A': 'Quadratics (Alg 1)',
  'PC.FUN.A': 'Functions & transformations (Precalc)',
  'PC.POLY.A': 'Polynomial functions (Precalc)',
  'PC.RAT.A': 'Rational functions (Precalc)',
  'PC.EXP.A': 'Exponential functions (Precalc)',
  'PC.LOG.A': 'Logarithms (Precalc)',
  'PC.TRIG.A': 'Triangle trigonometry (Precalc)',
  'PC.TRIG.B': 'Trig graphs & identities (Precalc)',
  'PC.TRIG.C': 'Laws of Sines & Cosines (Precalc)',
  'PC.SEQ.A': 'Sequences & series (Precalc)',
  'PC.LIM.A': 'Limits & rates of change (Precalc)',
};

export type MasteryLevel = 'strong' | 'on-track' | 'needs-work' | 'unassessed';

export interface SkillStat {
  key: string; // cluster key (e.g. "6.RP.A") or domain key (e.g. "6.RP")
  label: string;
  domain: Domain;
  attempts: number;
  correct: number;
  accuracy: number; // 0..1 (0 when unassessed)
  level: MasteryLevel;
}

// The high-school courses number their standards finely (A2.LOG.B.2), so their
// skills are reported one level up, by strand.
export const STRAND_LABELS: Record<string, string> = {
  'GEO.BASIC': 'Points, lines & planes (Geometry)',
  'GEO.ANG': 'Angle relationships (Geometry)',
  'GEO.PAR': 'Parallel lines (Geometry)',
  'GEO.PROOF': 'Proof & logic (Geometry)',
  'GEO.CONG': 'Congruent triangles (Geometry)',
  'GEO.SIM': 'Similarity (Geometry)',
  'GEO.RT': 'Right triangles (Geometry)',
  'GEO.QUAD': 'Quadrilaterals & polygons (Geometry)',
  'GEO.CIRC': 'Circles (Geometry)',
  'GEO.AREA': 'Perimeter & area (Geometry)',
  'GEO.VOL': 'Surface area & volume (Geometry)',
  'GEO.TRANS': 'Transformations & coordinates (Geometry)',
  'A2.FUN': 'Functions & transformations (Algebra 2)',
  'A2.QUAD': 'Quadratics (Algebra 2)',
  'A2.CPLX': 'Complex numbers (Algebra 2)',
  'A2.POLY': 'Polynomials (Algebra 2)',
  'A2.RAD': 'Radicals & rational exponents (Algebra 2)',
  'A2.RAT': 'Rational expressions (Algebra 2)',
  'A2.EXP': 'Exponential functions (Algebra 2)',
  'A2.LOG': 'Logarithms (Algebra 2)',
  'A2.SYS': 'Systems & matrices (Algebra 2)',
  'A2.SEQ': 'Sequences & series (Algebra 2)',
  'A2.CONIC': 'Conic sections (Algebra 2)',
  'A2.PROB': 'Counting & probability (Algebra 2)',
  'TRIG.ANG': 'Angles & radians (Trig)',
  'TRIG.RT': 'Right-triangle trig (Trig)',
  'TRIG.CIRC': 'The unit circle (Trig)',
  'TRIG.GRAPH': 'Graphs of trig functions (Trig)',
  'TRIG.INV': 'Inverse trig functions (Trig)',
  'TRIG.IDENT': 'Identities (Trig)',
  'TRIG.EQ': 'Trig equations (Trig)',
  'TRIG.LAW': 'Laws of Sines & Cosines (Trig)',
  'SAT.ALG': 'Algebra (SAT)',
  'SAT.ADV': 'Advanced Math (SAT)',
  'SAT.PSDA': 'Problem-Solving & Data Analysis (SAT)',
  'SAT.GEO': 'Geometry & Trigonometry (SAT)',
  'CALC.LIM': 'Limits & continuity (Calculus)',
  'CALC.DER': 'Derivatives (Calculus)',
  'CALC.APP': 'Applications of derivatives (Calculus)',
  'CALC.INT': 'Integrals & differential equations (Calculus)',
  'STAT.DATA': 'Exploring data (Statistics)',
  'STAT.COLL': 'Collecting data (Statistics)',
  'STAT.PROB': 'Probability & sampling (Statistics)',
  'STAT.INF': 'Inference (Statistics)',
  'ODDS.PROB': 'Probability (Sports Odds)',
  'ODDS.ODDS': 'Reading odds & margins (Sports Odds)',
  'ODDS.EV': 'Expected value (Sports Odds)',
  'ODDS.MODEL': 'Prediction models (Sports Odds)',
};

const MIN_ATTEMPTS = 3;

// A standard like "6.RP.A.3.c" → cluster "6.RP.A" (domain + cluster letter).
export function clusterOf(standard: string): string {
  const parts = standard.split('.');
  const strand = `${parts[0]}.${parts[1]}`;
  if (strand in STRAND_LABELS) return strand;
  if (parts.length >= 3) return `${parts[0]}.${parts[1]}.${parts[2]}`;
  return standard;
}

function levelFor(attempts: number, accuracy: number): MasteryLevel {
  if (attempts < MIN_ATTEMPTS) return 'unassessed';
  if (accuracy >= 0.8) return 'strong';
  if (accuracy >= 0.6) return 'on-track';
  return 'needs-work';
}

interface Tally {
  attempts: number;
  correct: number;
}

function emptyTally(): Tally {
  return { attempts: 0, correct: 0 };
}

export interface Breakdown {
  byCluster: SkillStat[];
  byDomain: SkillStat[];
}

// Aggregate per-problem stats up to cluster + domain level.
export function skillBreakdown(
  problemStats: Record<string, ProblemStat>,
  allProblems: Problem[],
): Breakdown {
  const clusters = new Map<string, Tally>();
  const domains = new Map<Domain, Tally>();

  for (const p of allProblems) {
    const st = problemStats[p.id];
    if (!st || st.attempts === 0) continue;
    const ck = clusterOf(p.standard);
    const ct = clusters.get(ck) ?? emptyTally();
    ct.attempts += st.attempts;
    ct.correct += st.correct;
    clusters.set(ck, ct);

    const dt = domains.get(p.domain) ?? emptyTally();
    dt.attempts += st.attempts;
    dt.correct += st.correct;
    domains.set(p.domain, dt);
  }

  // Build a stable cluster list from the known label set, ordered by domain.
  // High-school strands join it once practised, so the list stays readable.
  const labels: Record<string, string> = { ...CLUSTER_LABELS };
  for (const [k, label] of Object.entries(STRAND_LABELS)) if (clusters.has(k)) labels[k] = label;
  const byCluster: SkillStat[] = Object.keys(labels)
    .sort(
      (a, b) =>
        DOMAINS.indexOf(domainOfCluster(a)) - DOMAINS.indexOf(domainOfCluster(b)) ||
        a.localeCompare(b),
    )
    .map((key) => {
      const t = clusters.get(key) ?? emptyTally();
      const accuracy = t.attempts > 0 ? t.correct / t.attempts : 0;
      return {
        key,
        label: labels[key],
        domain: domainOfCluster(key),
        attempts: t.attempts,
        correct: t.correct,
        accuracy,
        level: levelFor(t.attempts, accuracy),
      };
    });

  const byDomain: SkillStat[] = DOMAINS.map((d) => {
    const t = domains.get(d) ?? emptyTally();
    const accuracy = t.attempts > 0 ? t.correct / t.attempts : 0;
    return {
      key: d,
      label: DOMAIN_LABELS[d],
      domain: d,
      attempts: t.attempts,
      correct: t.correct,
      accuracy,
      level: levelFor(t.attempts, accuracy),
    };
  });

  return { byCluster, byDomain };
}

function domainOfCluster(cluster: string): Domain {
  // All grade-5 standards live in the single 5.F Foundations domain.
  if (cluster.startsWith('5.')) return '5.F';
  // All Algebra 1 strands (A1.EQ.A, A1.LIN.B, …) live in the single A1 domain.
  if (cluster.startsWith('A1.')) return 'A1';
  if (cluster.startsWith('A2.')) return 'A2';
  // All Precalculus strands (PC.TRIG.B, PC.LOG.A, …) live in the single PC domain.
  if (cluster.startsWith('PC.')) return 'PC';
  // The AP courses likewise: CALC.DER.A, STAT.INF.B, …
  if (cluster.startsWith('CALC.')) return 'CALC';
  if (cluster.startsWith('STAT.')) return 'STAT';
  if (cluster.startsWith('ODDS.')) return 'ODDS';
  const parts = cluster.split('.');
  // GEO.CIRC, TRIG.LAW, SAT.ALG: the course name alone is the domain.
  if ((DOMAINS as string[]).includes(parts[0])) return parts[0] as Domain;
  return `${parts[0]}.${parts[1]}` as Domain;
}

// The assessed cluster with the lowest accuracy — what to study next.
export function recommendedFocus(byCluster: SkillStat[]): SkillStat | null {
  const assessed = byCluster.filter((c) => c.level !== 'unassessed');
  if (assessed.length === 0) return null;
  return assessed.reduce((lowest, c) => (c.accuracy < lowest.accuracy ? c : lowest));
}
