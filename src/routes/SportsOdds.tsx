import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MathText } from '../components/MathText';
import { Hint } from '../components/Hint';
import { Explanation } from '../components/Explanation';
import { useSeo } from '../lib/seo';
import { NBA_FINALS, SUPER_BOWLS, impliedScores, spreadResult, totalResult } from '../data/odds/realFinals';
import {
  expectedValue,
  makeOddsRound,
  moneylineToProb,
  oddsAnswerMatches,
  parseOdds,
  probToDecimal,
  probToMoneyline,
  seeded,
  simulateRun,
} from '../utils/sportsOdds';

// Sports Odds: the mathematics of chance, told with sports. It teaches how a
// price turns into a probability, why a market's probabilities add to more
// than 100%, and what expected value says about the long run. It is a maths
// section: there is nothing to wager, no coins at stake and no links out.

const IDEAS: { title: string; idea: string; example: string; another: string }[] = [
  {
    title: 'A record is a probability',
    idea: 'A team that has won $12$ of $20$ games has won $\\frac{12}{20}$ of the time. That fraction is our best simple estimate of its chance next time.',
    example: '$12 \\div 20 = 0.6$, so the estimate is $60\\%$. A free-throw shooter who makes $45$ of $50$ is a $90\\%$ shooter.',
    another: 'A percent means "out of $100$". Winning $12$ of $20$ is the same rate as winning $60$ of $100$.',
  },
  {
    title: 'Odds and probability say the same thing two ways',
    idea: 'Probability compares one outcome with the total. Odds compare the two outcomes with each other. Odds of $3$ to $1$ against mean $3$ losses for each $1$ win.',
    example: '$3$ losses and $1$ win make $4$ parts, so the chance of winning is $\\frac{1}{4} = 25\\%$.',
    another: 'Picture $4$ games that go exactly as the odds say: $3$ lost, $1$ won. One win in four is $25\\%$.',
  },
  {
    title: 'Every odds format hides a probability',
    idea: 'Decimal odds give what comes back per point staked. A moneyline of $-150$ means staking $150$ to win $100$; $+200$ means staking $100$ to win $200$. Each one converts to an implied probability.',
    example: 'Decimal $2.50$: $1 \\div 2.5 = 40\\%$. Moneyline $-150$: $\\frac{150}{150 + 100} = 60\\%$. Moneyline $+200$: $\\frac{100}{200 + 100} = 33.3\\%$.',
    another: 'Ask how often you would need to win to break even. At decimal $2.50$, $40$ wins in $100$ returns exactly the $100$ points staked.',
  },
  {
    title: 'The probabilities add to more than 100%',
    idea: 'In a two-team game the true chances add to exactly $100\\%$. Listed prices usually add to more. The extra is the margin, and it is how the side setting the prices earns its living.',
    example: 'One team at decimal $1.60$ and the other at $2.50$: they imply $62.5\\%$ and $40\\%$, and $62.5\\% + 40\\% = 102.5\\%$. The margin is $2.5$ points.',
    another: 'To be sure of $100$ points back, you would stake $62.5$ on one team and $40$ on the other: $102.5$ points paid for a certain $100$.',
  },
  {
    title: 'Expected value is the long-run average',
    idea: 'Multiply each result by its probability and add. A fair price has an expected value of zero. A price with a margin has a negative one for the person staking.',
    example: 'A true $50\\%$ chance at decimal $1.91$: $0.5 \\times 0.91 - 0.5 \\times 1 = -0.045$. On average $4.5$ points are lost per $100$ staked.',
    another: 'Fair odds for $50\\%$ are $2.00$. Being paid $1.91$ instead returns $0.5 \\times 1.91 = 0.955$ per point, a loss of $4.5\\%$.',
  },
  {
    title: 'Several results at once multiply',
    idea: 'If games do not affect each other they are independent, and the chance that all of them go one way is the product of the separate chances. That shrinks quickly.',
    example: 'Three $50\\%$ results in a row: $0.5 \\times 0.5 \\times 0.5 = 0.125$, only $12.5\\%$.',
    another: 'Of $1000$ tries, about $500$ get the first, $250$ of those get the second, and $125$ get all three.',
  },
  {
    title: 'A streak does not change the next game',
    idea: 'After five losses a team is not "due" a win, and a coin that landed heads five times is still $50\\%$ to land heads. Independent events have no memory. The large-number pattern shows up over many games, not the next one.',
    example: 'A $60\\%$ team that has lost three in a row is still about $60\\%$ to win its next game.',
    another: 'Over $1000$ games a $60\\%$ team wins close to $600$. Over the next $5$ it can easily win $1$ or all $5$.',
  },
];

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-line bg-surface p-4 ${className}`}>{children}</section>;
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-lg font-extrabold text-ink">{children}</h2>;
}

function pctText(p: number): string {
  return `${(p * 100).toFixed(1)}%`;
}

/** Type any odds format and see the probability it implies. */
function Converter() {
  const [raw, setRaw] = useState('-150');
  const parsed = parseOdds(raw);
  const names = { decimal: 'Decimal odds', moneyline: 'Moneyline', fraction: 'Fractional odds (against)' } as const;
  return (
    <Card>
      <H2>Odds to probability</H2>
      <p className="mt-1 text-sm text-ink-muted">
        Type odds in any format: <b>2.50</b>, <b>-150</b>, <b>+200</b> or <b>3/1</b>.
      </p>
      <label className="mt-3 block">
        <span className="sr-only">Odds</span>
        <input
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          inputMode="text"
          className="w-full rounded-lg border-2 border-line bg-surface px-3 py-2 font-mono text-lg text-ink focus:border-ink-muted focus:outline-none"
          placeholder="-150"
        />
      </label>
      {parsed ? (
        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          {[
            ['Read as', names[parsed.kind]],
            ['Implied chance', pctText(parsed.prob)],
            ['Decimal', probToDecimal(parsed.prob).toFixed(2)],
            ['Moneyline', (probToMoneyline(parsed.prob) > 0 ? '+' : '') + probToMoneyline(parsed.prob)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-surface-2 px-3 py-2">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-ink-dim">{k}</dt>
              <dd className="font-mono text-[15px] font-bold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-3 text-sm text-ink-muted">That does not read as odds yet. Try 2.50, -150, +200 or 3/1.</p>
      )}
    </Card>
  );
}

/** What a margin does over many games: a run of 1-point stakes, drawn as a line. */
const pct = (p: number) => `${(p * 100).toFixed(1)}%`;
const price = (n: number | null) => (n == null ? '–' : n > 0 ? `+${n}` : `−${-n}`);

// Real championship games: what the line said, and what happened. Each row is
// worked from the data, so the table and the lessons can never disagree.
function RealFinals() {
  const [sport, setSport] = useState<'nfl' | 'nba'>('nfl');
  const th = 'px-2 py-1.5 text-left text-[10px] font-bold uppercase tracking-wider text-ink-dim';
  const td = 'px-2 py-1.5 align-top';
  return (
    <Card>
      <H2>Real finals: the line and the result</H2>
      <p className="mt-1 text-sm text-ink-muted">
        Closing lines from published records. Sportsbooks often closed half a point apart, so another record can differ slightly.
      </p>
      <div className="mt-3 flex gap-2" role="tablist" aria-label="Choose a league">
        {([['nfl', 'Super Bowls'], ['nba', 'NBA Finals']] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={sport === id}
            onClick={() => setSport(id)}
            className={`min-h-11 rounded-lg px-4 font-display text-sm font-bold ${sport === id ? 'bg-ink text-surface' : 'bg-surface-2 text-ink'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-3 overflow-x-auto">
        {sport === 'nfl' ? (
          <table className="w-full min-w-[560px] border-collapse text-sm text-ink">
            <thead>
              <tr className="border-b border-line">
                <th className={th}>Game</th>
                <th className={th}>Line</th>
                <th className={th}>Over/under</th>
                <th className={th}>Final score</th>
                <th className={th}>Spread</th>
                <th className={th}>Total</th>
              </tr>
            </thead>
            <tbody>
              {SUPER_BOWLS.map((g) => {
                const points = g.favoriteScore + g.underdogScore;
                const favWon = g.favoriteScore > g.underdogScore;
                const tot = totalResult(g);
                const imp = g.total == null ? null : impliedScores(g.spread, g.total);
                return (
                  <tr key={g.game} className="border-b border-line/60">
                    <td className={td}>
                      <b>{g.game}</b> <span className="text-ink-dim">{g.year}</span>
                    </td>
                    <td className={td}>
                      {g.favorite} by {g.spread}
                      {imp && <div className="text-[11px] text-ink-dim">implies {imp.favorite}–{imp.underdog}</div>}
                    </td>
                    <td className={`${td} font-mono`}>{g.total ?? '–'}</td>
                    <td className={td}>
                      {favWon ? `${g.favorite} ${g.favoriteScore}, ${g.underdog} ${g.underdogScore}` : `${g.underdog} ${g.underdogScore}, ${g.favorite} ${g.favoriteScore}`}
                    </td>
                    <td className={td}>{spreadResult(g)}</td>
                    <td className={td}>{tot ? `${tot} (${points})` : '–'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <table className="w-full min-w-[520px] border-collapse text-sm text-ink">
            <thead>
              <tr className="border-b border-line">
                <th className={th}>Year</th>
                <th className={th}>Favorite</th>
                <th className={th}>Underdog</th>
                <th className={th}>Result</th>
              </tr>
            </thead>
            <tbody>
              {NBA_FINALS.map((s) => (
                <tr key={s.year} className="border-b border-line/60">
                  <td className={td}><b>{s.year}</b></td>
                  <td className={td}>
                    {s.favorite} <span className="font-mono">{price(s.favoritePrice)}</span>
                    {s.favoritePrice != null && <div className="text-[11px] text-ink-dim">implied {pct(moneylineToProb(s.favoritePrice))}</div>}
                  </td>
                  <td className={td}>
                    {s.underdog} <span className="font-mono">{price(s.underdogPrice)}</span>
                    {s.underdogPrice != null && <div className="text-[11px] text-ink-dim">implied {pct(moneylineToProb(s.underdogPrice))}</div>}
                  </td>
                  <td className={td}>
                    {s.winner} won {s.games[0]}–{s.games[1]}
                    {s.winner === s.underdog && <span className="ml-1 text-[11px] font-bold uppercase tracking-wider text-ink-dim">upset</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="mt-3 text-sm text-ink-muted">
        {sport === 'nfl'
          ? 'The spread is how many points the favorite is expected to win by; the over/under is a line for the two scores added together. Through 59 Super Bowls, favorites went 28–28–2 against the spread, and the 58 games with a listed total split 29 over, 28 under, 1 push: a well-set line cuts the results in half. A prediction market quotes the same idea as a price in cents: on the day of Super Bowl LX a Kalshi contract on the Seahawks cost 67 cents and one on the Patriots 33 cents, which reads directly as 67% and 33%.'
          : 'A series price turns into an implied chance. The two chances add to more than 100%; the extra is the margin. An underdog at 36% winning is not a broken price: it should happen about one time in three.'}{' '}
        <Link to="/unit/ODDS/11" className="underline">Units 11 and 12</Link> work through these games.
      </p>
    </Card>
  );
}

function LongRun() {
  const [chance, setChance] = useState(50);
  const [decimal, setDecimal] = useState(1.91);
  const [seed, setSeed] = useState(7);
  const p = chance / 100;
  const ev = expectedValue(p, decimal);
  const run = useMemo(() => simulateRun(p, decimal, 1000, seeded(seed)), [p, decimal, seed]);
  const lo = Math.min(0, ...run);
  const hi = Math.max(0, ...run);
  const span = hi - lo || 1;
  const W = 320;
  const H = 110;
  const y = (v: number) => 6 + (H - 12) * (1 - (v - lo) / span);
  const pts = run.filter((_, i) => i % 5 === 4).map((v, i) => `${((i + 1) / 200) * W},${y(v).toFixed(1)}`).join(' ');
  const end = run[run.length - 1];
  const fair = probToDecimal(p);
  return (
    <Card>
      <H2>What the margin does over 1,000 games</H2>
      <p className="mt-1 text-sm text-ink-muted">
        A model, not a game: it stakes 1 point on each of 1,000 games at the price you set and draws the running total.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-sm text-ink">
          True chance of winning: <b className="font-mono">{chance}%</b>
          <input type="range" min={10} max={90} step={5} value={chance} onChange={(e) => setChance(Number(e.target.value))} className="mt-1 w-full accent-[rgb(var(--ink-muted))]" />
        </label>
        <label className="text-sm text-ink">
          Decimal odds offered: <b className="font-mono">{decimal.toFixed(2)}</b>
          <input type="range" min={1.05} max={10} step={0.01} value={decimal} onChange={(e) => setDecimal(Number(e.target.value))} className="mt-1 w-full accent-[rgb(var(--ink-muted))]" />
        </label>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full rounded-lg bg-surface-2" role="img" aria-label={`Running total over 1,000 games, ending at ${end.toFixed(0)} points`}>
        <line x1="0" x2={W} y1={y(0)} y2={y(0)} stroke="rgb(var(--line-strong))" strokeDasharray="3 4" />
        <polyline points={`0,${y(0)} ${pts}`} fill="none" stroke={end < 0 ? 'rgb(var(--bad))' : 'rgb(var(--ok))'} strokeWidth="1.6" />
      </svg>
      <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
        {[
          ['Fair odds', fair.toFixed(2)],
          ['Average per 100 staked', `${ev >= 0 ? '+' : ''}${(ev * 100).toFixed(1)}`],
          ['This run ended at', `${end >= 0 ? '+' : ''}${end.toFixed(0)}`],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-surface-2 px-3 py-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-ink-dim">{k}</div>
            <div className="font-mono text-[15px] font-bold text-ink">{v}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="min-h-11 rounded-lg bg-ink px-4 font-display text-sm font-bold text-surface">
          Run another 1,000
        </button>
        <p className="min-w-0 flex-1 text-sm text-ink-muted">
          {ev < -0.0005
            ? 'The offered odds are below fair, so the line drifts down. One run can end up, but the average of many runs is a loss.'
            : ev > 0.0005
              ? 'These odds are above fair, which listed prices are usually not: the margin normally sits on the other side.'
              : 'These are the fair odds: the line wanders but has no drift.'}
        </p>
      </div>
    </Card>
  );
}

/** One round: a question of each kind, with layered hints and two explanations. */
function PracticeRound() {
  const [seed, setSeed] = useState(1);
  const round = useMemo(() => makeOddsRound(seed), [seed]);
  const [i, setI] = useState(0);
  const [val, setVal] = useState('');
  const [checked, setChecked] = useState(false);
  const [right, setRight] = useState(0);
  const q = round[i];
  const done = i >= round.length;
  const correct = !done && oddsAnswerMatches(val, q);

  const check = () => {
    if (!val.trim() || checked) return;
    setChecked(true);
    if (oddsAnswerMatches(val, q)) setRight((n) => n + 1);
  };
  const next = () => {
    setI((n) => n + 1);
    setVal('');
    setChecked(false);
  };
  const restart = () => {
    setSeed((s) => s + 1);
    setI(0);
    setVal('');
    setChecked(false);
    setRight(0);
  };

  if (done) {
    return (
      <Card>
        <H2>Round complete</H2>
        <p className="mt-1 text-sm text-ink-muted">
          You got {right} of {round.length}. A new round uses new numbers.
        </p>
        <button type="button" onClick={restart} className="mt-3 min-h-11 rounded-lg bg-ink px-4 font-display text-sm font-bold text-surface">
          Start a new round
        </button>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-baseline justify-between gap-2">
        <H2>Practice</H2>
        <span className="font-mono text-xs text-ink-dim">
          {i + 1} / {round.length}
        </span>
      </div>
      <div className="mt-2 text-[15px] leading-relaxed text-ink">
        <MathText text={q.prompt} />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <input
          key={`${seed}-${i}`}
          value={val}
          onChange={(e) => { setVal(e.target.value); }}
          onKeyDown={(e) => { if (e.key === 'Enter') check(); }}
          disabled={checked}
          inputMode="decimal"
          placeholder="Your answer"
          aria-label="Your answer"
          className="min-w-0 flex-1 rounded-lg border-2 border-line bg-surface px-3 py-2 font-mono text-lg text-ink focus:border-ink-muted focus:outline-none"
        />
        <span className="shrink-0 text-sm text-ink-muted">{q.unit}</span>
        {!checked ? (
          <button type="button" onClick={check} disabled={!val.trim()} className="min-h-11 shrink-0 rounded-lg bg-ink px-4 font-display text-sm font-bold text-surface disabled:bg-surface-2 disabled:text-ink-dim">
            Check
          </button>
        ) : (
          <button type="button" onClick={next} className="min-h-11 shrink-0 rounded-lg bg-ink px-4 font-display text-sm font-bold text-surface">
            Next
          </button>
        )}
      </div>
      {!checked && <Hint key={`h-${seed}-${i}`} tiers={q.hints} />}
      {checked && (
        <>
          <div className={`mt-3 font-display text-sm font-extrabold ${correct ? 'text-ok' : 'text-bad'}`}>
            {correct ? 'Correct.' : `Not quite. The answer is ${q.answer} ${q.unit}.`}
          </div>
          <Explanation steps={q.explanation} alternatives={[q.alternative]} />
        </>
      )}
    </Card>
  );
}

export function SportsOdds() {
  useSeo({
    title: 'Sports Odds: The Math of Chance in Sports | Math10x',
    description:
      'Learn the mathematics behind sports odds: probability from a record, converting decimal, fractional and moneyline odds to implied probability, margins, and expected value.',
    canonicalPath: '/sports-odds',
  });
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[640px] space-y-3 pb-6 text-ink">
      <header>
        <h1 className="font-display text-2xl font-extrabold text-ink">Sports Odds lab</h1>
        <p className="mt-1 text-sm text-ink-muted">
          The mathematics of chance, told with sports: how a record becomes a probability, how odds hide one, and what
          the long run looks like.
        </p>
      </header>

      <Link
        to="/trail/ODDS"
        className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-line-strong"
      >
        <div className="min-w-0 flex-1">
          <div className="font-display text-[15px] font-extrabold text-ink">The Sports Odds course</div>
          <div className="mt-0.5 text-sm text-ink-muted">
            Twelve illustrated units, from a win-loss record to ratings, luck versus skill, and real Super Bowls and NBA Finals.
          </div>
        </div>
        <div className="shrink-0 font-mono text-ink-dim">→</div>
      </Link>

      <Card className="bg-surface-2">
        <p className="text-sm leading-relaxed text-ink">
          <b>This is a math section.</b> There is nothing to wager here. Betting is for adults only where it is legal,
          and the expected-value work below shows why it loses money on average.
        </p>
      </Card>

      <Card>
        <H2>Seven ideas</H2>
        <div className="mt-2 space-y-1.5">
          {IDEAS.map((it, n) => (
            <div key={it.title} className="rounded-lg border border-line bg-surface-2/60">
              <button
                type="button"
                onClick={() => setOpen(open === n ? null : n)}
                aria-expanded={open === n}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left"
              >
                <span className="grid h-6 w-6 flex-none place-items-center rounded-md bg-line font-mono text-[11px] font-bold text-ink-muted">{n + 1}</span>
                <span className="min-w-0 flex-1 font-display text-[14px] font-bold text-ink">{it.title}</span>
                <span className="font-mono text-ink-dim" aria-hidden="true">{open === n ? '−' : '+'}</span>
              </button>
              {open === n && (
                <div className="space-y-2 px-3 pb-3 text-[14px] leading-relaxed text-ink-muted">
                  <p><MathText text={it.idea} /></p>
                  <p className="rounded-lg border border-accent/30 bg-accent-soft px-3 py-2 text-ink">
                    <b className="mr-1 text-[11px] uppercase tracking-wider text-accent">Example</b>
                    <MathText text={it.example} />
                  </p>
                  <p className="rounded-lg border border-ok/30 bg-ok-soft px-3 py-2 text-ink">
                    <b className="mr-1 text-[11px] uppercase tracking-wider text-ok">Another way</b>
                    <MathText text={it.another} />
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Converter />
      <LongRun />
      <RealFinals />
      <PracticeRound />

      <p className="text-center text-[12px] text-ink-dim">
        Want more on these ideas? See probability in{' '}
        <Link to="/trail/6.SP" className="underline">6th-grade statistics</Link> and expected value in{' '}
        <Link to="/trail/STAT" className="underline">AP Statistics</Link>.
      </p>
    </div>
  );
}
