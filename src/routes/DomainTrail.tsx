import { useParams, Link, Navigate } from 'react-router-dom';
import { DOMAINS, DOMAIN_LABELS, DOMAIN_DESCRIPTIONS, DOMAIN_COLORS, domainCourseName, gradeLabelFor, type Domain } from '../types/problem';
import { useUnitsForDomain } from '../hooks/useProblems';
import { useProgress } from '../state/progress';
import { LESSONS, getLesson, lessonKey } from '../data/lessons';
import { useSeo, courseJsonLd, breadcrumbJsonLd, SITE_URL } from '../lib/seo';

// ── Sector Map — spacey mission-control replacement for the bubble trail. ──
// Precise stats first (telemetry strip), then one compact angular row per
// unit: score %, stars, the lesson-step sequence (strictly in order, greyed
// until reached), and a tick-mark sparkline of the last 6 runs. Units are
// freely jumpable; only the steps INSIDE a unit are sequential.


type StepState = 'done' | 'cur' | 'lock';
interface Step { label: string; state: StepState }

function stepsFor(lessonDone: boolean, ranPractice: boolean, stars: number): Step[] {
  // The strict in-unit ladder: Lesson → Practice → Quiz (★) → Mastery (★★★).
  const s: Step[] = [];
  s.push({ label: 'L', state: lessonDone ? 'done' : 'cur' });
  s.push({ label: 'P', state: ranPractice || stars > 0 ? 'done' : lessonDone ? 'cur' : 'lock' });
  s.push({ label: 'Q', state: stars >= 1 ? 'done' : ranPractice ? 'cur' : 'lock' });
  s.push({ label: 'M', state: stars === 3 ? 'done' : stars >= 1 ? 'cur' : 'lock' });
  return s;
}

function Spark({ runs }: { runs: number[] }) {
  const bars = [...runs.slice(-6)];
  while (bars.length < 6) bars.unshift(-1); // pad left with "no run" stubs
  return (
    <div>
      <div className="flex h-[18px] items-end gap-[2px]" aria-label="Recent run scores">
        {bars.map((v, i) => {
          const last = i === bars.length - 1 && v >= 0;
          const h = v < 0 ? 3 : Math.max(4, Math.round((v / 100) * 18));
          const col = v < 0 ? 'rgb(var(--line))' : v >= 80 ? 'rgb(var(--ok))' : v >= 50 ? 'rgb(var(--warn))' : 'rgb(var(--bad))';
          return (
            <span key={i} className="block w-[4px]"
              style={{ height: h, background: col, outline: last ? '1px solid rgb(var(--accent))' : undefined, outlineOffset: 1 }} />
          );
        })}
      </div>
    </div>
  );
}


export function DomainTrail() {
  const { domain } = useParams<{ domain: string }>();
  if (!domain || !DOMAINS.includes(domain as Domain)) {
    return <Navigate to="/" replace />;
  }
  const d = domain as Domain;
  useSeo({
    title: `${domainCourseName(d)} | Math10x`,
    description: `Learn ${DOMAIN_LABELS[d]} (${d}) for ${gradeLabelFor(d)}: ${DOMAIN_DESCRIPTIONS[d]}. Free lessons, worked examples, and practice on Math10x.`,
    canonicalPath: `/trail/${d}`,
    jsonLd: [
      courseJsonLd(
        domainCourseName(d),
        DOMAIN_DESCRIPTIONS[d],
        `${SITE_URL}/trail/${d}`,
      ),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: DOMAIN_LABELS[d], path: `/trail/${d}` },
      ]),
    ],
  });
  const { data: units, loading, error } = useUnitsForDomain(d);
  const dp = useProgress((s) => s.byDomain[d]);
  const xp = useProgress((s) => s.xp);
  const dailyStreak = useProgress((s) => s.dailyStreak);
  const lessonsViewed = useProgress((s) => s.lessonsViewed);
  const problemStats = useProgress((s) => s.problemStats);
  const unitRuns = useProgress((s) => s.unitRuns ?? {});

  // Telemetry — precise, up front.
  const lessonsDone = lessonsViewed.length;
  const lessonsTotal = LESSONS.length;
  let att = 0, corr = 0;
  for (const st of Object.values(problemStats)) { att += st.attempts; corr += st.correct; }
  const accuracy = att > 0 ? Math.round((corr / att) * 100) : 0;

  // Sector average: mean of each attempted unit's latest run %.
  const sectorRuns = (units ?? [])
    .map((u) => unitRuns[lessonKey(d, u)])
    .filter((r): r is number[] => !!r && r.length > 0)
    .map((r) => r[r.length - 1]);
  const sectorAvg = sectorRuns.length
    ? Math.round(sectorRuns.reduce((a, b) => a + b, 0) / sectorRuns.length)
    : null;

  return (
    <div className="mx-auto max-w-[480px] pb-6 text-ink">
      {/* The 5th-grade course doubles as MAP Growth prep, so it advertises
          that surface here rather than costing Home an eighth card. */}
      {/* Sports Odds has a lab beside its units: a converter and a long-run model. */}
      {d === 'ODDS' && (
        <Link
          to="/sports-odds"
          className="mb-2 flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2 transition-colors hover:border-line-strong"
        >
          <div className="min-w-0 flex-1">
            <div className="font-display text-[13px] font-black uppercase tracking-[0.14em] text-ink">Odds lab</div>
            <div className="mt-0.5 text-[11.5px] leading-relaxed text-ink-muted">
              Convert any odds to a probability, watch what a margin does over 1,000 games, and try quick mixed
              practice. A math tool: there is nothing to wager.
            </div>
          </div>
          <div className="shrink-0 font-mono text-ink-dim">→</div>
        </Link>
      )}
      {d === '5.F' && (
        <Link
          to="/map5"
          className="mb-2 flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2 transition-colors hover:border-line-strong"
        >
          <div className="text-3xl">🎓</div>
          <div className="min-w-0 flex-1">
            <div className="font-display text-[13px] font-black uppercase tracking-[0.14em] text-accent">
              MAP Growth prep
            </div>
            <div className="mt-0.5 text-[11.5px] leading-relaxed text-ink-muted">
              This course by NWEA instructional area, plus an adaptive practice test and strategy
              for a test with no timer and no going back.
            </div>
          </div>
          <div className="shrink-0 font-mono text-ink-dim">→</div>
        </Link>
      )}

      {/* ── the numbers, in one quiet row ── */}
      <div className="grid grid-cols-4 gap-2 rounded-xl border border-line bg-surface px-3 py-2">
        {[
          { v: xp.toLocaleString(), l: 'XP' },
          { v: `${lessonsDone}/${lessonsTotal}`, l: 'Lessons' },
          { v: `${accuracy}%`, l: 'Accuracy' },
          { v: `${dailyStreak}d`, l: 'Streak' },
        ].map((s) => (
          <div key={s.l} className="min-w-0">
            <b className="block truncate font-mono text-[14px] leading-tight tabular-nums text-ink">{s.v}</b>
            <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-dim">{s.l}</span>
          </div>
        ))}
      </div>

      {/* ── the course's units ── */}
      <div className="relative mt-2 rounded-xl border border-line bg-surface px-2.5 py-2.5">
        <div className="mb-1.5 flex items-center gap-2.5 px-0.5">
          <div className="grid h-7 w-7 flex-none place-items-center rounded-lg font-mono text-[10px] font-bold text-[color:rgb(var(--on-accent))]"
            style={{ background: DOMAIN_COLORS[d] }}>
            {d.replace('6.', '').replace('5.', '')}
          </div>
          <div className="min-w-0">
            <div className="truncate font-display text-[15px] font-extrabold leading-tight text-ink">{DOMAIN_LABELS[d]}</div>
            <div className="font-mono text-[10px] text-ink-dim">{units?.length ?? 0} units</div>
          </div>
          {sectorAvg != null && (
            <div className="ml-auto text-right">
              <b className="font-mono text-[14px] tabular-nums text-ink">{sectorAvg}%</b>
              <span className="block text-[8px] font-bold uppercase tracking-[0.12em] text-ink-dim">average</span>
            </div>
          )}
        </div>

        {loading && <div className="py-10 text-center font-mono text-sm text-ink-muted">Loading units…</div>}
        {error && <div className="py-6 text-center font-mono text-xs text-bad">{error.message}</div>}

        {(units ?? []).map((u) => {
          const key = lessonKey(d, u);
          const lesson = getLesson(d, u);
          const stars = dp?.unitStars[u] ?? 0;
          const runs = unitRuns[key] ?? [];
          const lessonDone = lessonsViewed.includes(key);
          const steps = stepsFor(lessonDone, runs.length > 0, stars);
          const latest = runs.length ? runs[runs.length - 1] : null;
          const mastered = stars === 3;
          const started = lessonDone || stars > 0 || runs.length > 0;
          const nodeBg = mastered ? 'rgb(var(--ok))' : started ? 'rgb(var(--ink-muted))' : 'rgb(var(--line))';

          return (
            <Link key={u} to={`/unit/${d}/${u}`}
              className="mt-1 grid grid-cols-[26px_1fr_auto] items-center gap-2.5 rounded-lg border border-line bg-surface-2/60 px-2 py-1.5 no-underline transition-colors hover:border-line-strong hover:bg-surface-2"
              data-haptic="tap">
              <div className="grid h-[24px] w-[24px] place-items-center rounded-md font-mono text-[11px] font-bold"
                style={{ background: nodeBg, color: started ? 'rgb(var(--surface))' : 'rgb(var(--ink-muted))' }}>
                {u}
              </div>
              <div className="min-w-0">
                <div className="truncate font-display text-[13.5px] font-bold leading-snug text-ink">
                  {lesson?.title ?? `Unit ${u}`}
                </div>
                {/* Progress only appears once there is some: stars, the latest
                    score, and the lesson → practice → quiz → mastery steps. */}
                {started && (
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="text-[10px] tracking-[0.08em] text-warn">
                      {'★'.repeat(stars)}<span className="text-line-strong">{'★'.repeat(3 - stars)}</span>
                    </span>
                    {latest != null && (
                      <span className="font-mono text-[10px] font-bold tabular-nums text-ink-muted">{latest}%</span>
                    )}
                    <span className="flex gap-[3px]" aria-hidden="true">
                      {steps.map((st, i) => (
                        <span key={i} className="h-[5px] w-[12px] rounded-full"
                          style={{ background: st.state === 'done' ? 'rgb(var(--ok))' : st.state === 'cur' ? 'rgb(var(--ink-muted))' : 'rgb(var(--line-strong))' }} />
                      ))}
                    </span>
                  </div>
                )}
              </div>
              {runs.length > 0 ? <Spark runs={runs} /> : <span className="pr-1 font-mono text-[14px] text-ink-dim" aria-hidden="true">›</span>}
            </Link>
          );
        })}
      </div>

      <div className="mt-2 text-center text-[11px] text-ink-dim">
        Open any unit. Each one goes lesson, practice, quiz, then mastery.
      </div>
    </div>
  );
}
