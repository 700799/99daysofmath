import { DOMAIN_COLORS, type Domain } from '../types/problem';

// ── Courses ────────────────────────────────────────────────────────────────
// A *domain* is a body of content (`6.RP`, `A1`, …). A *course* is what a
// student actually chooses on Home, and it may gather several domains: the
// five 6th-grade Common Core strands are one course, not five, and Geometry
// runs from its 6th-grade foundations straight into the high-school material.
//
// Content keeps its domain tags, so nothing about problems, progress or the
// shared assessments moves — this layer only decides how the shelf is
// arranged.

export type CourseId =
  | 'sat'
  | 'calcab'
  | 'apstats'
  | 'sportsodds'
  | 'precalc'
  | 'trig'
  | 'algebra2'
  | 'algebra1'
  | 'geometry'
  | 'grade6'
  | 'grade5';

export interface CourseStrand {
  domain: Domain;
  /** How this strand is named inside its course. */
  label: string;
  /**
   * True when the course draws on content whose home is another course. The
   * Geometry course opens with the 6th-grade geometry strand, but that strand
   * still belongs to 6th Grade Common Core — so back links and breadcrumbs
   * send it there rather than splitting the Common Core standards up.
   */
  borrowed?: boolean;
}

export interface Course {
  id: CourseId;
  /** Shown on the Home card and as the page title. */
  name: string;
  /** Short form for back links and breadcrumbs. */
  short: string;
  emoji: string;
  color: string;
  /** One line under the name on the Home card. */
  kicker: string;
  blurb: string;
  strands: CourseStrand[];
  /** A course with its own bespoke section UI goes there instead. */
  customPath?: string;
}

export const COURSES: Course[] = [
  {
    id: 'sat',
    name: 'SAT Math',
    short: 'SAT Math',
    emoji: '🎯',
    color: DOMAIN_COLORS.SAT,
    kicker: 'Digital SAT prep',
    blurb:
      'The full blueprint: 18 illustrated lessons, 18 unit playbooks, 180 practice questions with worked explanations, 130 strategy tips, and 5 full-length mock tests with scoring and a recovery plan.',
    strands: [{ domain: 'SAT', label: 'SAT Math' }],
    customPath: '/sat',
  },
  {
    id: 'calcab',
    name: 'AP Calculus AB',
    short: 'Calc AB',
    emoji: '📈',
    color: DOMAIN_COLORS.CALC,
    kicker: 'After Precalculus',
    blurb:
      'The full AB course: limits and continuity, the derivative and every rule for taking it, related rates and optimization, Riemann sums, the Fundamental Theorem of Calculus, integrals for area and volume, inverse functions and L\'Hospital\'s rule, and differential equations.',
    strands: [{ domain: 'CALC', label: 'AP Calculus AB' }],
  },
  {
    id: 'apstats',
    name: 'AP Statistics',
    short: 'AP Stats',
    emoji: '🧪',
    color: DOMAIN_COLORS.STAT,
    kicker: 'After Algebra 2',
    blurb:
      'The full AP course: describing and collecting data, probability and random variables, sampling distributions, confidence intervals, significance tests, chi-square and inference for regression.',
    strands: [{ domain: 'STAT', label: 'AP Statistics' }],
  },
  {
    id: 'sportsodds',
    name: 'Sports Odds',
    short: 'Sports Odds',
    emoji: '🏟️',
    color: DOMAIN_COLORS.ODDS,
    kicker: 'Probability in the real world',
    blurb:
      'The mathematics of chance, told with sports: probability from a record, reading odds, the margin, expected value, streaks, Pythagorean expectation, ratings, scoring models, telling luck from skill, and the point spreads and over/unders of real Super Bowls and NBA Finals. A math course, with nothing to wager.',
    strands: [{ domain: 'ODDS', label: 'Sports Odds' }],
  },
  {
    id: 'precalc',
    name: 'Precalculus',
    short: 'Precalculus',
    emoji: '🎢',
    color: DOMAIN_COLORS.PC,
    kicker: 'After Algebra 2',
    blurb:
      'Function transformations, polynomials and rational functions, exponentials and logarithms, trigonometry, sequences, and a first look at limits.',
    strands: [{ domain: 'PC', label: 'Precalculus' }],
  },
  {
    id: 'trig',
    name: 'Trigonometry',
    short: 'Trigonometry',
    emoji: '🌊',
    color: DOMAIN_COLORS.TRIG,
    kicker: 'Angles, waves, and triangles',
    blurb:
      'Degrees and radians, right-triangle trig, the unit circle, graphs of sine and cosine, the reciprocal and inverse functions, identities, equations, and the Laws of Sines and Cosines.',
    strands: [{ domain: 'TRIG', label: 'Trigonometry' }],
  },
  {
    id: 'algebra2',
    name: 'Algebra 2',
    short: 'Algebra 2',
    emoji: '🧬',
    color: DOMAIN_COLORS.A2,
    kicker: 'The second algebra course',
    blurb:
      'Function transformations, quadratics and complex numbers, polynomial division and graphs, radicals and rational exponents, rational expressions, exponentials and logarithms, systems and matrices, sequences and series, conic sections, and counting and probability.',
    strands: [{ domain: 'A2', label: 'Algebra 2' }],
  },
  {
    id: 'algebra1',
    name: 'Algebra 1',
    short: 'Algebra 1',
    emoji: '🚀',
    color: DOMAIN_COLORS.A1,
    kicker: 'The first algebra course',
    blurb:
      'Expressions and equations, inequalities, functions, lines and slope, systems, exponents, polynomials, and quadratics — built for middle schoolers taking it early.',
    strands: [{ domain: 'A1', label: 'Algebra 1' }],
  },
  {
    id: 'geometry',
    name: 'Geometry',
    short: 'Geometry',
    emoji: '📐',
    color: DOMAIN_COLORS.GEO,
    kicker: 'Foundations through high school',
    blurb:
      'Starts with the 6th-grade foundations — area, surface area, volume, polygons on the plane — then runs the full high-school course: proof, congruence, similarity, right triangles, circles, solids, and transformations.',
    strands: [
      { domain: '6.G', label: 'Foundations', borrowed: true },
      { domain: 'GEO', label: 'High School Geometry' },
    ],
  },
  {
    id: 'grade6',
    name: '6th Grade Common Core',
    short: '6th Grade',
    emoji: '🧮',
    color: DOMAIN_COLORS['6.EE'],
    kicker: 'All five CCSS strands',
    blurb:
      'The complete 6th-grade standards: ratios and proportions, the number system, expressions and equations, geometry, and statistics and probability.',
    strands: [
      { domain: '6.RP', label: 'Ratios & Proportions' },
      { domain: '6.NS', label: 'The Number System' },
      { domain: '6.EE', label: 'Expressions & Equations' },
      { domain: '6.G', label: 'Geometry' },
      { domain: '6.SP', label: 'Statistics & Probability' },
    ],
  },
  {
    id: 'grade5',
    name: '5th Grade Common Core',
    short: '5th Grade',
    emoji: '🧱',
    color: DOMAIN_COLORS['5.F'],
    kicker: 'Standards and MAP prep',
    blurb:
      'Fractions and decimals, place value, multi-digit arithmetic, measurement and volume, and the coordinate plane — plus NWEA MAP Growth prep organised by instructional area, with an adaptive practice test.',
    strands: [{ domain: '5.F', label: '5th Grade Foundations' }],
  },
];

export function getCourse(id: string): Course | null {
  return COURSES.find((c) => c.id === id) ?? null;
}

/** The domains a course is made of. */
export function courseDomains(c: Course): Domain[] {
  return c.strands.map((s) => s.domain);
}

/**
 * Where a Home card points. A course with a bespoke section goes there; a
 * single-strand course goes straight to that trail, since a course page
 * listing one strand would just be a click in the way; anything else gets
 * the course page.
 */
export function courseHref(c: Course): string {
  if (c.customPath) return c.customPath;
  if (c.strands.length === 1) return `/trail/${c.strands[0].domain}`;
  return `/course/${c.id}`;
}

/**
 * The course a domain calls home, for back links and breadcrumbs. A domain can
 * appear in more than one course — 6.G is the Geometry course's foundations
 * and a 6th-grade Common Core strand — so a course that only borrows it is
 * skipped, and the domain answers to the course it actually belongs to.
 */
export function courseOfDomain(d: Domain): Course | null {
  const owner = COURSES.find((c) => c.strands.some((s) => s.domain === d && !s.borrowed));
  return owner ?? COURSES.find((c) => c.strands.some((s) => s.domain === d)) ?? null;
}

// ── Starting point ─────────────────────────────────────────────────────────
// Deliberately NOT inferred from the school year. A 5th grader may be doing
// Algebra 1 and a 9th grader may need 6th-grade fractions; picking a course
// from a grade would be wrong for both of them and would start the app by
// telling a kid what level they are. The student chooses, and can change it.

export const GRADE_LEVELS: { value: number; label: string }[] = [
  { value: 4, label: '4th or below' },
  { value: 5, label: '5th' },
  { value: 6, label: '6th' },
  { value: 7, label: '7th' },
  { value: 8, label: '8th' },
  { value: 9, label: '9th' },
  { value: 10, label: '10th' },
  { value: 11, label: '11th' },
  { value: 12, label: '12th' },
];

export const AGE_RANGE = { min: 7, max: 18 };

/**
 * One line per course describing who it suits, in terms of what a student can
 * already do rather than what year they are in — that is the thing they can
 * actually judge about themselves.
 */
export const COURSE_FIT: Record<CourseId, string> = {
  grade5: 'Still building multiplication, fractions and decimals.',
  grade6: 'Comfortable with fractions and decimals; ready for ratios, negatives and variables.',
  algebra1: 'Can solve with variables and want equations, lines and quadratics.',
  algebra2: 'Finished Algebra 1 and ready for complex numbers, logarithms and harder functions.',
  geometry: 'Ready for shapes, proof, and reasoning about why things are true.',
  trig: 'Know right triangles and want angles, the unit circle and waves.',
  precalc: 'Finished Algebra 2 and heading toward calculus.',
  sat: 'Preparing for the Digital SAT, whatever year you are in.',
  calcab: 'Done with precalculus and ready for limits, derivatives and integrals.',
  apstats: 'Comfortable with algebra and curious how data and chance really work.',
  sportsodds: 'Like sports and want to see what the numbers behind a game really say.',
};
