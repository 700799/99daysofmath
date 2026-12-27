import type { LessonSlide, SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arrow, art, axes, dot, line, path, rect, text } from '../slideArt';

// Sports Odds slide decks, units 09 and 10: scoring models, then luck versus
// skill. Every figure is drawn from the numbers the slide works with.

const R = String.raw;
const f = (n: number) => (Math.round(n * 100) / 100).toString();

// ── local figures ──────────────────────────────────────────────────────────

/** A plain bar chart with the value written on top of each bar. */
function barFig(
  labels: string[],
  vals: number[],
  o: { title: string; alt: string; show?: string[]; mark?: number; colors?: string[]; max?: number; note?: string; caption?: string },
): SlideArt {
  const base = 200, top = 64, x0 = 50, x1 = 370;
  const slot = (x1 - x0) / vals.length;
  const bw = Math.min(56, slot - 18);
  const max = o.max ?? Math.max(...vals);
  let b = text(W / 2, 28, o.title, { size: 13, fill: VIO });
  b += line(x0 - 8, base, x1 + 8, base, INK, 1.8);
  vals.forEach((v, i) => {
    const h = ((base - top) * v) / max;
    const cx = x0 + slot * i + slot / 2;
    const col = i === o.mark ? ROSE : (o.colors?.[i] ?? SKY);
    b += rect(cx - bw / 2, base - h, bw, h, col, `${col}44`, 2, 3);
    b += text(cx, base - h - 7, o.show?.[i] ?? String(v), { size: 12, fill: col });
    b += text(cx, base + 18, labels[i], { size: 11, op: 0.75 });
  });
  if (o.note) b += text(W / 2, 246, o.note, { size: 11, op: 0.8 });
  return art(o.alt, b, o.caption);
}

/** A normal curve with marks at each standard deviation and an optional shaded region. */
function normalFig(o: {
  mu: number;
  sigma: number;
  title: string;
  alt: string;
  shades?: { from: number; to: number; color: string }[];
  tick?: (k: number) => string;
  labels?: { at: number; y: number; s: string; color: string; size?: number }[];
  foot?: string[];
  caption?: string;
}): SlideArt {
  const { mu, sigma } = o;
  const lo = mu - 3.6 * sigma, hi = mu + 3.6 * sigma;
  const x0 = 36, x1 = W - 36, base = 196, peak = 122;
  const X = (v: number) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  const Y = (v: number) => base - peak * Math.exp(-0.5 * ((v - mu) / sigma) ** 2);
  let b = text(W / 2, 28, o.title, { size: 13, fill: VIO });
  for (const s of o.shades ?? []) {
    const a = Math.max(lo, s.from), z = Math.min(hi, s.to);
    let d = `M ${f(X(a))} ${base}`;
    for (let i = 0; i <= 50; i++) {
      const v = a + ((z - a) * i) / 50;
      d += ` L ${f(X(v))} ${f(Y(v))}`;
    }
    b += path(`${d} L ${f(X(z))} ${base} Z`, s.color, 1.2, `${s.color}44`);
  }
  let d = '';
  for (let i = 0; i <= 120; i++) {
    const v = lo + ((hi - lo) * i) / 120;
    d += `${i ? ' L' : 'M'} ${f(X(v))} ${f(Y(v))}`;
  }
  b += path(d, INK, 2.6);
  b += line(x0 - 10, base, x1 + 10, base, INK, 1.8);
  for (let k = -3; k <= 3; k++) {
    const v = mu + k * sigma;
    b += line(X(v), base - 4, X(v), base + 4, INK, 1.4, undefined, 0.6);
    b += text(X(v), base + 18, o.tick ? o.tick(k) : f(v).replace('-', '−'), { size: 10, op: 0.75 });
  }
  for (const l of o.labels ?? []) b += text(X(l.at), l.y, l.s, { size: l.size ?? 12, fill: l.color });
  (o.foot ?? []).forEach((s, i) => { b += text(W / 2, 234 + i * 17, s, { size: 11, op: 0.85 }); });
  return art(o.alt, b, o.caption);
}

/** A stretch of the 0-to-1 scale with a shaded range of two standard errors each way. */
function rangeFig(o: {
  lo: number;
  hi: number;
  ticks: number[];
  band: [number, number];
  title: string;
  alt: string;
  mark?: { at: number; label: string };
  foot: string;
  caption?: string;
}): SlideArt {
  const y = 150, x0 = 40, x1 = 360;
  const X = (v: number) => x0 + ((v - o.lo) / (o.hi - o.lo)) * (x1 - x0);
  const mid = (o.band[0] + o.band[1]) / 2;
  let b = text(W / 2, 40, o.title, { size: 13, fill: VIO });
  b += rect(X(o.band[0]), y - 20, X(o.band[1]) - X(o.band[0]), 40, SKY, `${SKY}33`, 2, 6);
  b += line(x0 - 12, y, x1 + 12, y, INK, 2);
  for (const t of o.ticks) {
    b += line(X(t), y - 6, X(t), y + 6, INK, 1.6, undefined, 0.6);
    b += text(X(t), y + 40, String(t), { size: 11, op: 0.75 });
  }
  b += dot(X(mid), y, 6, AMB);
  b += text(X(mid), y - 32, `true ${mid}`, { size: 11, fill: AMB });
  b += text(X(o.band[0]), y - 32, '−2 SE', { size: 11, fill: SKY });
  b += text(X(o.band[1]), y - 32, '+2 SE', { size: 11, fill: SKY });
  if (o.mark) {
    b += dot(X(o.mark.at), y, 6, ROSE);
    b += line(X(o.mark.at), y - 8, X(o.mark.at), y - 46, ROSE, 1.6, '4 3');
    b += text(X(o.mark.at), y - 52, o.mark.label, { size: 11, fill: ROSE });
  }
  b += text(W / 2, 230, o.foot, { size: 11, op: 0.85 });
  return art(o.alt, b, o.caption);
}

const poisson = (lam: number, k: number) => {
  let fact = 1;
  for (let i = 2; i <= k; i++) fact *= i;
  return (lam ** k * Math.exp(-lam)) / fact;
};
const pois3 = (lam: number, n: number) => Array.from({ length: n }, (_, k) => Math.round(poisson(lam, k) * 1000) / 1000);

// ── Unit 9 figures ─────────────────────────────────────────────────────────

const pitchArt = ((): SlideArt => {
  let b = text(W / 2, 28, 'Each shot has its own chance', { size: 13, fill: VIO });
  b += rect(40, 46, 320, 172, EMR, `${EMR}18`, 2.2, 6);
  b += rect(290, 86, 70, 92, EMR, 'none', 2, 2);
  b += rect(360, 112, 12, 40, INK, 'none', 2.4, 2);
  b += line(200, 46, 200, 218, EMR, 1.4, '5 5', 0.6);
  const shots: [number, number, string, string][] = [[110, 100, '0.05', SKY], [205, 176, '0.1', SKY], [262, 96, '0.3', AMB], [322, 140, '0.5', ROSE]];
  for (const [x, y, s, col] of shots) {
    b += line(x, y, 360, 132, col, 1.4, '3 4', 0.7);
    b += dot(x, y, 6, col);
    b += text(x, y - 12, s, { size: 12, fill: col });
  }
  b += text(W / 2, 246, '0.05 + 0.1 + 0.3 + 0.5 = 0.95 expected goals', { size: 12 });
  return art('A pitch seen from above with four shots aimed at the goal on the right. Each shot is labelled with its chance of scoring: 0.05 from far out, 0.1, 0.3, and 0.5 from close in. They add to 0.95 expected goals.', b, 'The closer and clearer the shot, the bigger its chance.');
})();

const xgStackArt = ((): SlideArt => {
  const x0 = 40, wTot = 320, y = 96;
  const segs: [number, string, string, string][] = [[0.6, 'tap-in', '0.6', ROSE], [0.3, 'close', '0.3', AMB], [0.1, 'far', '0.1', SKY]];
  let b = text(W / 2, 28, 'Add the chances end to end', { size: 13, fill: VIO });
  let x = x0;
  for (const [p, name, s, col] of segs) {
    b += rect(x, y, p * wTot, 48, col, `${col}44`, 2.2, 4);
    b += text(x + (p * wTot) / 2, y + 29, s, { size: 13, fill: col });
    b += text(x + (p * wTot) / 2, y - 10, name, { size: 11, fill: col });
    x += p * wTot;
  }
  b += line(x0, 166, x0 + wTot, 166, INK, 1.8) + line(x0, 161, x0, 171, INK, 1.8) + line(x0 + wTot, 161, x0 + wTot, 171, INK, 1.8);
  b += text(W / 2, 190, 'xG = 0.6 + 0.3 + 0.1 = 1.0', { size: 14 });
  b += text(W / 2, 226, 'one goal expected, on average', { size: 11, op: 0.8 });
  return art('A bar made of three pieces laid end to end: a tap-in worth 0.6, a close shot worth 0.3 and a far shot worth 0.1. Together they make a bar of length 1.0, the expected goals total.', b, 'Three shots, one expected goal.');
})();

const runningXgArt = ((): SlideArt => {
  const shots = [0.5, 0.3, 0.2, 0.1, 0.1];
  const ax = axes({ x: [0, 5.4], y: [0, 1.5] }, { ticks: { x: [1, 2, 3, 4, 5], y: [0.5, 1] }, grid: true, pad: 34, xLabel: 'shot', yLabel: 'running xG', tickText: (v) => String(v) });
  let b = ax.body;
  let total = 0;
  let d = `M ${f(ax.X(0))} ${f(ax.Y(0))}`;
  shots.forEach((s, i) => {
    d += ` L ${f(ax.X(i + 1))} ${f(ax.Y(total))}`;
    total = Math.round((total + s) * 10) / 10;
    d += ` L ${f(ax.X(i + 1))} ${f(ax.Y(total))}`;
  });
  b += path(d, AMB, 2.8);
  total = 0;
  shots.forEach((s, i) => {
    total = Math.round((total + s) * 10) / 10;
    b += dot(ax.X(i + 1), ax.Y(total), 5.5, i === shots.length - 1 ? ROSE : AMB);
    b += text(ax.X(i + 1), ax.Y(total) - 11, total.toFixed(1), { size: 11, fill: i === shots.length - 1 ? ROSE : AMB });
  });
  return art('A step graph of the running expected goals total after each of five shots. It climbs 0.5, 0.8, 1.0, 1.1 and ends at 1.2.', b, 'Each shot lifts the total by its own chance.');
})();

const xgVsGoalsArt = barFig(['expected goals', 'goals scored'], [42, 48], {
  title: 'Falcons, 30 matches', colors: [SKY, EMR], max: 52, note: '48 − 42 = 6 more goals than the shots predicted',
  alt: 'Two bars for the Falcons over 30 matches: expected goals 42 and goals scored 48. The scored bar is 6 taller.',
});

const pois15Art = barFig(['0', '1', '2', '3', '4', '5'], pois3(1.5, 6), {
  title: 'Goals in a match, average 1.5', note: 'number of goals', max: 0.36,
  alt: 'A bar chart of Poisson chances for an average of 1.5 goals: 0 goals 0.223, 1 goal 0.335, 2 goals 0.251, 3 goals 0.126, 4 goals 0.047, 5 goals 0.014.',
  caption: 'Low scores are likely. High scores are possible but rare.',
});

const pois2ZeroArt = barFig(['0', '1', '2', '3', '4', '5'], pois3(2, 6), {
  title: 'Goals in a match, average 2', mark: 0, note: 'the first bar is the chance of no goals', max: 0.3,
  alt: 'A bar chart of Poisson chances for an average of 2 goals. The bar for 0 goals, 0.135, is highlighted. The bars for 1 and 2 goals are both 0.271.',
});

const pois15TwoArt = barFig(['0', '1', '2', '3', '4'], pois3(1.5, 5), {
  title: 'Average 1.5: the bar for exactly 2', mark: 2, note: 'about one match in four has exactly 2 goals', max: 0.36,
  alt: 'A bar chart of Poisson chances for an average of 1.5 goals with the bar for exactly 2 goals, 0.251, highlighted.',
});

const chainArt = ((): SlideArt => {
  let b = text(W / 2, 34, 'Climb one goal at a time', { size: 13, fill: VIO });
  const boxes: [number, string, string][] = [[20, 'P(0) = 0.223', SKY], [150, 'P(1) = 0.335', AMB], [280, 'P(2) = 0.251', ROSE]];
  for (const [x, s, col] of boxes) {
    b += rect(x, 104, 100, 56, col, `${col}22`, 2.4, 10);
    b += text(x + 50, 137, s, { size: 12, fill: col });
  }
  b += arrow(123, 132, 147, 132, INK, 2.2) + arrow(253, 132, 277, 132, INK, 2.2);
  b += text(135, 90, '× 1.5/1', { size: 11, fill: EMR });
  b += text(265, 90, '× 1.5/2', { size: 11, fill: EMR });
  b += text(W / 2, 204, 'to reach k goals, multiply by λ ÷ k', { size: 12 });
  return art('Three boxes in a chain. P(0) = 0.223 is multiplied by 1.5 over 1 to give P(1) = 0.335, which is multiplied by 1.5 over 2 to give P(2) = 0.251.', b, 'Each chance is built from the one before it.');
})();

const nilNilSquareArt = ((): SlideArt => {
  const x0 = 130, y0 = 60, s = 170, sx = x0 + s * 0.3, sy = y0 + s * 0.4;
  let b = text(W / 2, 24, 'Both must happen: multiply', { size: 13, fill: VIO });
  b += rect(x0, y0, s, s, INK, 'none', 2, 2);
  b += rect(x0, y0, sx - x0, sy - y0, ROSE, `${ROSE}55`, 2.4, 2);
  b += line(sx, y0, sx, y0 + s, INK, 1.6, '5 4') + line(x0, sy, x0 + s, sy, INK, 1.6, '5 4');
  b += text((x0 + sx) / 2, y0 - 9, 'A: 0', { size: 11, fill: SKY });
  b += text((sx + x0 + s) / 2, y0 - 9, 'A: 1 or more', { size: 11, fill: SKY });
  b += text(x0 - 8, (y0 + sy) / 2 + 4, 'B: 0', { size: 11, fill: AMB, anchor: 'end' });
  b += text(x0 - 8, (sy + y0 + s) / 2 + 4, 'B: 1 or more', { size: 11, fill: AMB, anchor: 'end' });
  b += text((x0 + sx) / 2, (y0 + sy) / 2 + 4, '0–0', { size: 12, fill: ROSE });
  b += text(x0 + s + 8, y0 + 20, 'width ×', { size: 11, op: 0.8, anchor: 'start' });
  b += text(x0 + s + 8, y0 + 36, 'height', { size: 11, op: 0.8, anchor: 'start' });
  b += text(W / 2, 250, 'area of the corner = chance of 0–0', { size: 11, op: 0.85 });
  return art('A square of all possible matches. A strip on the left is the matches where team A scores 0, and a strip across the top is where team B scores 0. The corner where the strips cross is the 0–0 matches, and its area is one chance times the other.', b);
})();

const scoreboardArt = ((): SlideArt => {
  let b = rect(60, 40, 280, 116, INK, 'none', 2.6, 12);
  b += line(200, 52, 200, 144, INK, 1.4, '4 5', 0.5);
  b += text(130, 68, 'COMETS', { size: 13, fill: SKY });
  b += text(270, 68, 'FALCONS', { size: 13, fill: AMB });
  b += rect(102, 80, 56, 62, SKY, `${SKY}22`, 2.2, 8) + rect(242, 80, 56, 62, AMB, `${AMB}22`, 2.2, 8);
  b += text(130, 126, '0', { size: 40, fill: SKY });
  b += text(270, 126, '0', { size: 40, fill: AMB });
  b += text(130, 184, '0.223', { size: 14, fill: SKY });
  b += text(200, 184, '×', { size: 14 });
  b += text(270, 184, '0.368', { size: 14, fill: AMB });
  b += text(W / 2, 226, '≈ 0.082', { size: 18, fill: ROSE });
  return art('A scoreboard showing Comets 0, Falcons 0. Under the Comets score is the chance 0.223, under the Falcons score is 0.368, and their product is about 0.082.', b, 'About 8 matches in 100 end 0–0.');
})();

const normalRuleArt = normalFig({
  mu: 0, sigma: 1, title: 'Margins pile up near the expected margin',
  shades: [{ from: -2, to: 2, color: SKY }, { from: -1, to: 1, color: AMB }],
  tick: (k) => (k === 0 ? 'μ' : `μ${k > 0 ? '+' : '−'}${Math.abs(k)}σ`),
  labels: [{ at: 0, y: 150, s: '68%', color: AMB, size: 14 }],
  foot: ['68% within 1σ, 95% within 2σ', '99.7% within 3σ'],
  alt: 'A bell-shaped normal curve centered on the expected margin μ. The band within one standard deviation holds 68% of games, the band within two holds 95%, and almost all, 99.7%, lie within three.',
});

const tigersTailArt = normalFig({
  mu: 4, sigma: 12, title: 'Tigers margin: mean 4, SD 12',
  shades: [{ from: 16, to: 100, color: ROSE }],
  labels: [{ at: 27, y: 148, s: '16%', color: ROSE, size: 13 }, { at: 4, y: 150, s: '68%', color: SKY, size: 13 }],
  foot: ['shaded: win by more than 16'],
  alt: 'A normal curve of the Tigers winning margin centered at 4 points with marks every 12 points. The region above 16 points is shaded and labelled 16%. The middle band from −8 to 16 holds 68%.',
});

const twoShotTreeArt = ((): SlideArt => {
  let b = text(W / 2, 22, 'Two shots, each 0.5', { size: 13, fill: VIO });
  const root: [number, number] = [40, 128];
  const L1: [number, number][] = [[150, 80], [150, 176]];
  const L2: [number, number][] = [[270, 52], [270, 108], [270, 148], [270, 204]];
  b += line(root[0], root[1], L1[0][0], L1[0][1], EMR, 2.2) + line(root[0], root[1], L1[1][0], L1[1][1], ROSE, 2.2);
  b += line(L1[0][0], L1[0][1], L2[0][0], L2[0][1], EMR, 2.2) + line(L1[0][0], L1[0][1], L2[1][0], L2[1][1], ROSE, 2.2);
  b += line(L1[1][0], L1[1][1], L2[2][0], L2[2][1], EMR, 2.2) + line(L1[1][0], L1[1][1], L2[3][0], L2[3][1], ROSE, 2.2);
  b += dot(root[0], root[1], 4.5) + L1.map(([x, y]) => dot(x, y, 4.5)).join('') + L2.map(([x, y]) => dot(x, y, 4.5)).join('');
  b += text(86, 90, 'goal', { size: 11, fill: EMR }) + text(86, 172, 'miss', { size: 11, fill: ROSE });
  b += text(206, 56, 'goal', { size: 11, fill: EMR }) + text(206, 108, 'miss', { size: 11, fill: ROSE });
  b += text(206, 154, 'goal', { size: 11, fill: EMR }) + text(206, 204, 'miss', { size: 11, fill: ROSE });
  const ends = ['2 goals: 0.25', '1 goal: 0.25', '1 goal: 0.25', '0 goals: 0.25'];
  L2.forEach(([x, y], i) => { b += text(x + 12, y + 4, ends[i], { size: 11, fill: i === 3 ? ROSE : EMR, anchor: 'start' }); });
  b += text(W / 2, 246, 'at least one goal: 0.75, not 1', { size: 12 });
  return art('A tree for two shots that each score half the time. Four equally likely paths end in 2 goals, 1 goal, 1 goal and 0 goals, each with chance 0.25. Three of the four paths have at least one goal.', b);
})();

const bothScoreArt = ((): SlideArt => {
  const x0 = 110, wTot = 260;
  let b = text(W / 2, 26, 'Split each team: zero or scores', { size: 13, fill: VIO });
  const row = (y: number, name: string, p0: number, zeroInside: boolean) => {
    let o = text(x0 - 10, y + 25, name, { size: 12, anchor: 'end' });
    o += rect(x0, y, p0 * wTot, 40, ROSE, `${ROSE}44`, 2.2, 4);
    o += rect(x0 + p0 * wTot, y, (1 - p0) * wTot, 40, EMR, `${EMR}44`, 2.2, 4);
    o += text(x0 + (p0 * wTot) / 2 + (zeroInside ? 0 : 8), zeroInside ? y + 25 : y - 8, `0: ${p0}`, { size: 11, fill: ROSE });
    o += text(x0 + p0 * wTot + ((1 - p0) * wTot) / 2, y + 25, `scores: ${Math.round((1 - p0) * 1000) / 1000}`, { size: 11, fill: EMR });
    return o;
  };
  b += row(70, 'Comets', 0.135, false);
  b += row(140, 'Falcons', 0.368, true);
  b += text(W / 2, 226, '0.865 × 0.632 ≈ 0.547', { size: 15, fill: VIO });
  return art('Two bars, one for each team. The Comets bar is split into a small piece for zero goals, 0.135, and a large piece for scoring, 0.865. The Falcons bar is split into 0.368 for zero and 0.632 for scoring. Multiplying the two scoring pieces gives about 0.547.', b);
})();

// ── Unit 10 figures ────────────────────────────────────────────────────────

const runningPctArt = ((): SlideArt => {
  const seq = 'WWWLWWWWLW' + 'LLWLWLLWLL' + 'WLLWLWWLLW' + 'LWLLWLWLWL';
  const ax = axes({ x: [0, 40], y: [0, 1] }, { ticks: { x: [10, 20, 30, 40], y: [0.5, 1] }, pad: 34, xLabel: 'games', yLabel: 'win %', tickText: (v) => String(v) });
  let b = ax.body;
  b += line(ax.X(0), ax.Y(0.5), ax.X(40), ax.Y(0.5), EMR, 1.8, '6 5');
  let wins = 0, d = '';
  [...seq].forEach((c, i) => {
    if (c === 'W') wins++;
    d += `${i ? ' L' : 'M'} ${f(ax.X(i + 1))} ${f(ax.Y(wins / (i + 1)))}`;
  });
  b += path(d, AMB, 2.6);
  b += dot(ax.X(10), ax.Y(0.8), 5.5, ROSE);
  b += text(ax.X(10) + 10, ax.Y(0.8) - 8, '8–2 start', { size: 11, fill: ROSE, anchor: 'start' });
  b += dot(ax.X(40), ax.Y(wins / 40), 5.5, AMB);
  b += text(ax.X(40), ax.Y(0.5) + 18, 'true level 0.5', { size: 11, fill: EMR, anchor: 'end' });
  return art('A line graph of a team\'s running winning percentage over 40 games. It is at 0.8 after an 8 and 2 start, then drifts down and settles on the dashed line at the true level of 0.5.', b, 'A hot start fades as the games pile up.');
})();

const wobbleRangesArt = ((): SlideArt => {
  const x0 = 50, x1 = 350;
  const X = (v: number) => x0 + v * (x1 - x0);
  let b = text(W / 2, 28, 'An even team: where luck can put it', { size: 13, fill: VIO });
  b += text(W / 2, 70, '10 games: 0.18 to 0.82', { size: 12, fill: SKY });
  b += rect(X(0.18), 78, X(0.82) - X(0.18), 24, SKY, `${SKY}44`, 2.2, 5);
  b += text(W / 2, 130, '100 games: 0.40 to 0.60', { size: 12, fill: AMB });
  b += rect(X(0.4), 138, X(0.6) - X(0.4), 24, AMB, `${AMB}44`, 2.2, 5);
  b += line(X(0.5), 80, X(0.5), 100, EMR, 1.8, '5 4') + line(X(0.5), 140, X(0.5), 200, EMR, 1.8, '5 4');
  b += line(x0 - 10, 200, x1 + 10, 200, INK, 2);
  for (const t of [0, 0.25, 0.5, 0.75, 1]) {
    b += line(X(t), 195, X(t), 205, INK, 1.6, undefined, 0.6);
    b += text(X(t), 222, String(t), { size: 11, op: 0.75 });
  }
  b += text(W / 2, 246, 'winning percentage', { size: 11, op: 0.8 });
  return art('Two shaded ranges over a scale from 0 to 1. After 10 games an even team\'s winning percentage can land anywhere from about 0.18 to 0.82. After 100 games the range is only 0.40 to 0.60.', b, 'More games, narrower range.');
})();

const hotStartArt = barFig(['first 10', 'next 72', 'all 82'], [0.8, 0.458, 0.5], {
  title: 'Comets winning percentage', show: ['0.800', '0.458', '0.500'], colors: [ROSE, SKY, EMR], max: 1, note: '8–2, then 33–39, makes 41–41',
  alt: 'Three bars of the Comets winning percentage: 0.800 over the first 10 games, 0.458 over the next 72, and 0.500 over all 82.',
});

const seCurveArt = ((): SlideArt => {
  const ax = axes({ x: [0, 400], y: [0, 0.2] }, { ticks: { x: [100, 200, 300, 400], y: [0.05, 0.1, 0.15] }, grid: true, pad: 34, xLabel: 'games', yLabel: 'SE', tickText: (v) => String(v) });
  let b = ax.body + ax.curve((n) => (n < 6.3 ? NaN : 0.5 / Math.sqrt(n)), AMB, 2.8);
  b += dot(ax.X(25), ax.Y(0.1), 5.5, ROSE) + text(ax.X(25) + 10, ax.Y(0.1) - 6, '25 games: 0.1', { size: 11, fill: ROSE, anchor: 'start' });
  b += dot(ax.X(100), ax.Y(0.05), 5.5, SKY) + text(ax.X(100) + 8, ax.Y(0.05) - 9, '100 games: 0.05', { size: 11, fill: SKY, anchor: 'start' });
  b += dot(ax.X(400), ax.Y(0.025), 5.5, EMR) + text(ax.X(400), ax.Y(0.025) - 11, '400 games: 0.025', { size: 11, fill: EMR, anchor: 'end' });
  return art('A curve of the standard error of a winning percentage against the number of games, for an even team. It falls steeply at first and then flattens: 0.1 at 25 games, 0.05 at 100 games, 0.025 at 400 games.', b, 'Four times the games halves the wobble.');
})();

const range100Art = rangeFig({
  lo: 0.3, hi: 0.7, ticks: [0.3, 0.4, 0.5, 0.6, 0.7], band: [0.4, 0.6], title: 'Even team, 100 games', foot: 'luck alone usually stays inside 0.4 to 0.6',
  alt: 'A number line of winning percentage from 0.3 to 0.7. A shaded band runs from 0.4 to 0.6, two standard errors each side of the true level 0.5.',
});

const range25Art = rangeFig({
  lo: 0.2, hi: 0.8, ticks: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8], band: [0.3, 0.7], title: 'Even team, 25 games', mark: { at: 0.64, label: '16–9: 0.64' }, foot: 'a 16–9 record is inside the range of luck',
  alt: 'A number line of winning percentage from 0.2 to 0.8. A shaded band runs from 0.3 to 0.7. A point at 0.64, a 16 and 9 record, sits inside the band.',
});

const winsBellArt = normalFig({
  mu: 50, sigma: 5, title: 'Wins in 100 games, even team',
  shades: [{ from: 40, to: 60, color: SKY }],
  labels: [{ at: 50, y: 150, s: '95%', color: SKY, size: 14 }],
  foot: ['expected 50 wins, give or take 5', 'two SDs each way: 40 to 60 wins'],
  alt: 'A bell curve of the number of wins in 100 games for an even team, centered at 50 with marks every 5 wins. The region from 40 to 60 wins is shaded and holds about 95%.',
});

const regressionArt = ((): SlideArt => {
  const X = (v: number) => 60 + v * 300;
  const early = [0.8, 0.65, 0.5, 0.35, 0.2], later = [0.6, 0.55, 0.5, 0.45, 0.4];
  let b = text(W / 2, 26, 'Extremes drift toward the middle', { size: 13, fill: VIO });
  b += text(W / 2, 62, 'first 20 games', { size: 11, fill: ROSE });
  b += text(W / 2, 212, 'next 20 games', { size: 11, fill: SKY });
  b += line(X(0.5), 74, X(0.5), 190, EMR, 1.6, '5 4');
  b += line(X(0.1), 86, X(0.9), 86, INK, 1.4, undefined, 0.5) + line(X(0.1), 178, X(0.9), 178, INK, 1.4, undefined, 0.5);
  early.forEach((e, i) => {
    b += arrow(X(e), 94, X(later[i]), 170, INK, 1.6);
    b += dot(X(e), 86, 6, ROSE) + dot(X(later[i]), 178, 6, SKY);
  });
  for (const t of [0.2, 0.35, 0.5, 0.65, 0.8]) b += text(X(t), 242, String(t), { size: 11, op: 0.75 });
  return art('Five teams shown twice. In the first 20 games their winning percentages are spread from 0.2 to 0.8. Arrows lead to their next 20 games, where the same teams are bunched between 0.4 and 0.6, closer to 0.5.', b, 'The best and the worst both move toward 0.5.');
})();

const mayaArt = barFig(['first 20', 'next 80', 'all 100'], [60, 45, 48], {
  title: 'Maya shooting percentage', show: ['60%', '45%', '48%'], colors: [ROSE, SKY, EMR], max: 70, note: '12 makes + 36 makes = 48 of 100',
  alt: 'Three bars of Maya\'s shooting: 60% on her first 20 shots, 45% on the next 80, and 48% over all 100.',
});

const skillLuckArt = ((): SlideArt => {
  const x0 = 60, per = 5;
  let b = text(W / 2, 26, 'result = skill + luck', { size: 13, fill: VIO });
  b += rect(x0, 78, 55 * per, 26, SKY, `${SKY}44`, 2.2, 4) + rect(x0 + 55 * per, 78, 5 * per, 26, EMR, `${EMR}66`, 2.2, 4);
  b += text(x0 + (55 * per) / 2, 96, 'skill: 55 wins', { size: 12, fill: SKY });
  b += text(x0 + 57.5 * per, 70, 'luck: +5', { size: 11, fill: EMR });
  b += text(W / 2, 124, 'Season A: 55 + 5 = 60 wins', { size: 12 });
  b += rect(x0, 158, 50 * per, 26, SKY, `${SKY}44`, 2.2, 4) + rect(x0 + 50 * per, 158, 5 * per, 26, ROSE, 'none', 2.2, 4);
  b += text(x0 + (50 * per) / 2, 176, 'same skill: 55 wins', { size: 12, fill: SKY });
  b += text(x0 + 52.5 * per, 150, 'luck: −5', { size: 11, fill: ROSE });
  b += text(W / 2, 204, 'Season B: 55 − 5 = 50 wins', { size: 12 });
  b += text(W / 2, 240, 'same team, different luck', { size: 11, op: 0.8 });
  return art('Two bars for the same team in two seasons. In season A, 55 wins from skill plus 5 from good luck make 60 wins. In season B, the same 55 from skill minus 5 from bad luck make 50 wins.', b);
})();

const streakArt = barFig(['start', '1 win', '2 wins', '3 wins', '4 wins'], [32, 16, 8, 4, 2], {
  title: '32 even teams: who is still unbeaten?', mark: 4, note: 'half drop out each game, so about 2 go 4–0',
  alt: 'Five bars halving each time: 32 even teams at the start, 16 still unbeaten after one game, then 8, then 4, and 2 teams with four straight wins.',
});

const simpsonArt = ((): SlideArt => {
  const base = 196, top = 62;
  const groups: [string, string, number, number][] = [['first half', 'shots 10, 100', 80, 70], ['second half', 'shots 100, 10', 40, 30], ['whole season', 'shots 110, 110', 44, 66]];
  let b = rect(52, 22, 11, 11, SKY, `${SKY}66`, 2, 2) + text(69, 32, 'Maya', { size: 11, fill: SKY, anchor: 'start' });
  b += rect(122, 22, 11, 11, AMB, `${AMB}66`, 2, 2) + text(139, 32, 'Jo', { size: 11, fill: AMB, anchor: 'start' });
  b += line(40, base, 360, base, INK, 1.8);
  groups.forEach(([name, shots, m, j], i) => {
    const c = 100 + i * 100;
    const hm = ((base - top) * m) / 100, hj = ((base - top) * j) / 100;
    b += rect(c - 34, base - hm, 30, hm, SKY, `${SKY}44`, 2, 3) + rect(c + 4, base - hj, 30, hj, AMB, `${AMB}44`, 2, 3);
    b += text(c - 19, base - hm - 6, `${m}%`, { size: 11, fill: SKY }) + text(c + 19, base - hj - 6, `${j}%`, { size: 11, fill: AMB });
    b += text(c, base + 18, name, { size: 11, fill: i === 2 ? ROSE : INK });
    b += text(c, base + 36, shots, { size: 10, op: 0.75 });
  });
  return art('Grouped bars for Maya and Jo. In the first half Maya shoots 80% and Jo 70%. In the second half Maya shoots 40% and Jo 30%. Over the whole season Maya is at 44% and Jo at 66%, because their shots were spread differently.', b, 'Maya wins both halves and loses the season.');
})();

const twoSeArt = barFig(['25', '100', '400', '1600'], [0.2, 0.1, 0.05, 0.025], {
  title: 'Two standard errors, even team', mark: 2, note: 'games played', max: 0.22,
  alt: 'Four bars showing two standard errors for an even team: 0.2 at 25 games, 0.1 at 100 games, 0.05 at 400 games and 0.025 at 1600 games. The 400-game bar is highlighted.',
});

// ── the decks ──────────────────────────────────────────────────────────────

const U9: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Models that predict scores',
    body: 'A model is a simple rule that turns what we know into a chance. In this lesson you add shot chances to get expected goals, use the Poisson model to find the chance of 0, 1 or 2 goals, and use the normal curve for winning margins.',
    art: pitchArt,
  },
  {
    kind: 'concept',
    head: 'Expected goals: add the chances',
    body: 'Every shot has a chance of scoring between 0 and 1. A tap-in from right in front of goal might be 0.6 and a long shot 0.1. Add the chances of all the shots and you get expected goals, written xG.',
    formula: {
      tex: R`\text{xG} = p_1 + p_2 + \cdots + p_n`,
      note: 'Expected goals is the sum of the scoring chances of every shot.',
      parts: [
        { sym: R`\text{xG}`, means: 'expected goals: the average number of goals these shots produce' },
        { sym: R`p_1, p_2, \ldots`, means: 'the chance of scoring from each shot, between 0 and 1', tone: 'accent' },
        { sym: 'n', means: 'the number of shots taken', tone: 'plain' },
      ],
    },
    art: xgStackArt,
    why: 'A shot with chance 0.3 scores 3 times in every 10 tries, so on average it is worth 0.3 of a goal. Averages can always be added, which is why the average goals from several shots is the sum of the separate averages.',
    alt: { title: 'Replay the match many times', text: 'Imagine the same three shots taken in 100 matches. The 0.6 shot scores about 60 times, the 0.3 shot about 30 times and the 0.1 shot about 10 times. That is 100 goals in 100 matches, or 1.0 goal per match. Expected goals is that long-run average.' },
  },
  {
    kind: 'example',
    head: 'Five shots, one total',
    body: 'The Comets take five shots with chances 0.5, 0.3, 0.2, 0.1 and 0.1. Find their expected goals. The graph shows the total growing shot by shot.',
    art: runningXgArt,
    steps: {
      steps: [
        { tex: R`0.5 + 0.3 + 0.2 = 1.0`, text: 'Add the three biggest chances first, because they make a round number that is easy to hold.' },
        { tex: R`0.1 + 0.1 = 0.2`, text: 'Add the two small chances together, since every shot counts toward the total.' },
        { tex: R`1.0 + 0.2 = 1.2`, text: 'Combine the two subtotals to get the sum of all five scoring chances.' },
      ],
      answer: R`\text{xG} = 1.2`,
    },
    alt: { title: 'Work in tenths', text: 'Write each chance as a number of tenths: 5, 3, 2, 1 and 1. Those add to 12 tenths. Twelve tenths is 1.2, so the Comets have 1.2 expected goals. Counting in tenths avoids decimal slips.' },
  },
  {
    kind: 'example',
    head: 'Goals against expected goals',
    body: 'Over 30 matches the Falcons had 42 expected goals and scored 48 goals. Compare the two totals, then find each as a rate per match.',
    art: xgVsGoalsArt,
    steps: {
      steps: [
        { tex: R`48 - 42 = 6`, text: 'Subtract expected goals from real goals to see how far the scoring ran ahead of the shot chances.' },
        { tex: R`42 \div 30 = 1.4`, text: 'Divide expected goals by the matches played to get the expected rate for one match.' },
        { tex: R`48 \div 30 = 1.6`, text: 'Divide real goals by the matches played so both numbers are on the same per-match scale.' },
      ],
      answer: R`+6 \text{ goals, or } 1.6 \text{ against } 1.4 \text{ per match}`,
    },
    alt: { title: 'Compare per match first', text: 'Find the gap for one match and scale up. The Falcons scored 1.6 a match against 1.4 expected, a gap of 0.2 goals a match. Over 30 matches that gap adds up to 0.2 times 30, which is 6 goals. A small gap per match is often just luck.' },
  },
  {
    kind: 'concept',
    head: 'Goals are rare events: the Poisson model',
    body: 'Goals come one at a time and not very often. For counts like that, the Poisson model gives the chance of exactly k goals when the average is λ (say "lambda"). The table on a later slide gives the values of e^(−λ) you need.',
    formula: {
      tex: R`P(k) = \frac{\lambda^{k}\, e^{-\lambda}}{k!}`,
      note: 'The chance of exactly k goals when the average is λ goals.',
      parts: [
        { sym: R`\lambda`, means: 'the average number of goals in a match', tone: 'accent' },
        { sym: 'k', means: 'the exact number of goals you are asking about: 0, 1, 2 and so on' },
        { sym: R`e^{-\lambda}`, means: 'a number read from a table or a calculator; it is also the chance of 0 goals', tone: 'ok' },
        { sym: 'k!', means: 'k factorial: k × (k − 1) × … × 1, with 0! = 1', tone: 'plain' },
      ],
    },
    art: pois15Art,
    why: 'Split a match into many tiny moments, each with the same very small chance of a goal, whatever happened before. Counting the goals over all those moments gives exactly this pattern of chances, and the only number it depends on is the average.',
    alt: { title: 'Read it as three jobs', text: 'The formula does three jobs. The number e to the minus lambda is the chance of no goals at all. Multiplying by lambda to the power k raises the chance for each goal wanted. Dividing by k factorial corrects for the order of the goals, which does not matter.' },
  },
  {
    kind: 'example',
    head: 'The chance of no goals',
    body: 'The Comets average λ = 2 goals a match. Find the chance they score 0 goals. Use e^(−2) ≈ 0.135 from the table.',
    art: pois2ZeroArt,
    steps: {
      steps: [
        { tex: R`P(0) = \frac{2^{0}\, e^{-2}}{0!}`, text: 'Put k = 0 and λ = 2 into the Poisson formula, because zero goals is the count wanted.' },
        { tex: R`2^{0} = 1, \quad 0! = 1`, text: 'Any number to the power zero is 1, and zero factorial is defined as 1 as well.' },
        { tex: R`P(0) = e^{-2} \approx 0.135`, text: 'Only the table value is left, so the chance of no goals is read straight from it.' },
      ],
      answer: R`P(0) \approx 0.135`,
    },
    alt: { title: 'Shortcut for zero', text: 'For zero goals there is nothing to calculate. The chance of no goals is always e to the minus lambda, so look up the average in the table. An average of 2 gives 0.135, which means about 13 or 14 scoreless matches in every 100.' },
  },
  {
    kind: 'example',
    head: 'The chance of exactly 2 goals',
    body: 'The Falcons average λ = 1.5 goals a match. Find the chance they score exactly 2. Use e^(−1.5) ≈ 0.223.',
    art: pois15TwoArt,
    steps: {
      steps: [
        { tex: R`P(2) = \frac{1.5^{2} \times 0.223}{2!}`, text: 'Put k = 2 and λ = 1.5 into the formula and swap in the table value.' },
        { tex: R`1.5^{2} = 2.25, \quad 2! = 2`, text: 'Work out the power and the factorial separately so each piece is a plain number.' },
        { tex: R`\frac{2.25 \times 0.223}{2} = \frac{0.50175}{2}`, text: 'Multiply the top first, which keeps the division for the very last move.' },
        { tex: R`P(2) \approx 0.251`, text: 'Halve the top and round to three places, giving about one chance in four.' },
      ],
      answer: R`P(2) \approx 0.251`,
    },
    alt: { title: 'Halve before multiplying', text: 'Divide 2.25 by 2 first to get 1.125. Then multiply 1.125 by 0.223. One times 0.223 is 0.223 and one eighth of 0.223 is about 0.028. Together they make 0.251, the same chance, with smaller numbers along the way.' },
  },
  {
    kind: 'example',
    head: 'Another way: build P(2) one goal at a time',
    body: 'There is a second route to the same 0.251. Start at P(0) and step up. To get from the chance of k − 1 goals to the chance of k goals, multiply by λ ÷ k.',
    art: chainArt,
    steps: {
      steps: [
        { tex: R`P(0) = e^{-1.5} \approx 0.223`, text: 'Begin with the chance of no goals, which comes straight from the table.' },
        { tex: R`P(1) = 0.223 \times \frac{1.5}{1} \approx 0.335`, text: 'Step up to one goal by multiplying by λ over 1, because k is now 1.' },
        { tex: R`P(2) = 0.335 \times \frac{1.5}{2} \approx 0.251`, text: 'Step up again with λ over 2, and the result matches the formula answer.' },
      ],
      answer: R`P(2) \approx 0.251`,
    },
    alt: { title: 'Why the step works', text: 'Compare the formula for k goals with the formula for one goal fewer. The top gains one more lambda and the bottom gains one more factor of k. Everything else is the same, so the two chances differ by exactly lambda divided by k.' },
  },
  {
    kind: 'concept',
    head: 'A 0–0 match: multiply two chances',
    body: 'A match ends 0–0 only if both teams score nothing. If one team scoring does not change the other team\'s chances, the two events are independent. For independent events, multiply.',
    formula: {
      tex: R`P(0\text{–}0) = e^{-\lambda_1} \times e^{-\lambda_2}`,
      note: 'Chance team 1 scores zero, times chance team 2 scores zero.',
      parts: [
        { sym: R`\lambda_1`, means: 'the average goals for the first team', tone: 'accent' },
        { sym: R`\lambda_2`, means: 'the average goals for the second team', tone: 'warn' },
        { sym: R`e^{-\lambda}`, means: 'the chance that a team with that average scores 0 goals', tone: 'ok' },
      ],
    },
    art: nilNilSquareArt,
    why: 'Out of all the matches where the first team scores nothing, the second team still scores nothing in its usual share of them. Taking a share of a share is multiplication, so the two chances are multiplied, not added.',
    alt: { title: 'Count all the goals together', text: 'A 0–0 match is a match with no goals from anyone. Together the teams average the sum of their two averages. The chance of zero goals at that combined average is e to the minus the sum, which is the same number as the product of the two separate chances.' },
  },
  {
    kind: 'example',
    head: 'Comets against Falcons, 0–0',
    body: 'The Comets average 1.5 goals and the Falcons average 1.0. Find the chance the match ends 0–0. Use e^(−1.5) ≈ 0.223 and e^(−1) ≈ 0.368.',
    art: scoreboardArt,
    steps: {
      steps: [
        { tex: R`P(\text{Comets } 0) \approx 0.223`, text: 'The chance the Comets score nothing is e to the minus 1.5, read from the table.' },
        { tex: R`P(\text{Falcons } 0) \approx 0.368`, text: 'The chance the Falcons score nothing is e to the minus 1, also from the table.' },
        { tex: R`0.223 \times 0.368 \approx 0.082`, text: 'The two scores are independent, so multiply the chances to get both happening together.' },
      ],
      answer: R`P(0\text{–}0) \approx 0.082`,
    },
    alt: { title: 'One combined average', text: 'Add the two averages: 1.5 plus 1.0 is 2.5 goals a match in total. A scoreless match means zero goals in total, and the table gives e to the minus 2.5 as 0.082. One lookup gives the same answer as the multiplication.' },
  },
  {
    kind: 'concept',
    head: 'Point spreads and the normal curve',
    body: 'In high-scoring sports a model gives an expected margin of victory, called the point spread. Real margins scatter around it in a bell shape, the normal curve. The 68–95–99.7 rule says how much lands within 1, 2 and 3 standard deviations.',
    formula: {
      tex: R`z = \frac{x - \mu}{\sigma}`,
      note: 'The z-score counts standard deviations from the expected margin.',
      parts: [
        { sym: 'x', means: 'the margin you are asking about, such as winning by 16' },
        { sym: R`\mu`, means: 'the expected margin, which is the point spread', tone: 'accent' },
        { sym: R`\sigma`, means: 'the standard deviation: how widely margins scatter', tone: 'warn' },
        { sym: 'z', means: 'how many standard deviations x is above (or below) the expected margin', tone: 'ok' },
      ],
    },
    art: normalRuleArt,
    why: 'A final margin is the sum of many small things: dozens of possessions that each go a little better or worse than average. Sums of many small independent pieces pile up in a bell shape around their average, whatever the pieces look like.',
    alt: { title: 'Think in steps of one SD', text: 'Mark the expected margin on a line, then step out one standard deviation at a time in both directions. About two thirds of games land inside the first pair of marks, nearly all inside the second pair, and almost none beyond the third.' },
  },
  {
    kind: 'example',
    head: 'Winning by more than 16',
    body: 'The Tigers are expected to win by 4 points, and margins have a standard deviation of 12. About how often do they win by more than 16? Find the z-score, then use the 68–95–99.7 rule.',
    art: tigersTailArt,
    steps: {
      steps: [
        { tex: R`z = \frac{16 - 4}{12} = 1`, text: 'Subtract the expected margin and divide by the standard deviation to count the steps above average.' },
        { tex: R`100\% - 68\% = 32\%`, text: 'About 68% of games are within one standard deviation, so the rest lie outside it.' },
        { tex: R`32\% \div 2 = 16\%`, text: 'The curve is symmetric, so half of the outside games are in the upper tail.' },
      ],
      answer: R`\text{about } 16\%`,
    },
    alt: { title: 'Count games out of 100', text: 'Picture 100 Tigers games. About 68 finish with a margin between minus 8 and 16. That leaves 32 games, and by symmetry 16 are big losses below minus 8 and 16 are big wins above 16. So about 16 games in 100.' },
  },
  {
    kind: 'protip',
    head: 'Keep the e-table beside you',
    body: 'You only need a calculator for e^(−λ) when λ is not in this table. Find P(0) first, then build the other chances from it. Every Poisson answer starts with this one number.',
    table: {
      head: ['Average λ', 'e^(−λ) = chance of 0 goals'],
      rows: [['0.5', '0.607'], ['1', '0.368'], ['1.5', '0.223'], ['2', '0.135'], ['2.5', '0.082'], ['3', '0.050']],
      note: 'The bigger the average, the smaller the chance of scoring nothing.',
    },
  },
  {
    kind: 'trap',
    head: 'Expected goals is not the chance of scoring',
    body: 'Two shots worth 0.5 each give 1.0 expected goals. That does not mean a goal is certain. The chance of at least one goal is 1 − 0.5 × 0.5 = 0.75. Adding chances counts goals on average; it does not give the chance that something happens.',
    art: twoShotTreeArt,
    compare: {
      cols: [
        { title: 'Expected goals', tex: R`0.5 + 0.5 = 1.0`, lines: ['An average count of goals.', 'Can be bigger than 1.'], tone: 'ok' },
        { title: 'Chance of at least one', tex: R`1 - 0.5 \times 0.5 = 0.75`, lines: ['A probability.', 'Never bigger than 1.'], tone: 'warn' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: both teams score',
    body: 'The Comets average 2 goals and the Falcons average 1, independently. Find the chance that both teams score at least once. Use e^(−2) ≈ 0.135 and e^(−1) ≈ 0.368.',
    art: bothScoreArt,
    steps: {
      steps: [
        { tex: R`P(\text{Comets score}) = 1 - 0.135 = 0.865`, text: 'Scoring at least once is the opposite of scoring zero, so subtract from one.' },
        { tex: R`P(\text{Falcons score}) = 1 - 0.368 = 0.632`, text: 'Do the same for the Falcons, using their own chance of zero goals.' },
        { tex: R`0.865 \times 0.632 \approx 0.547`, text: 'The teams score independently, so multiply the two chances for both to happen.' },
      ],
      answer: R`\approx 0.547`,
    },
  },
  {
    kind: 'summary',
    head: 'Scoring models in four lines',
    body: 'Expected goals is the sum of the shot chances. The Poisson model gives the chance of exactly k goals, and P(0) = e^(−λ). Independent teams multiply, so 0–0 is one zero chance times the other. A point spread is an expected margin, and the normal curve with a z-score tells you how often a margin is beaten.',
    compare: {
      cols: [
        { title: 'Low scores', lines: ['Count goals.', 'Use the Poisson model.', 'Needs the average λ.'], tone: 'accent' },
        { title: 'High scores', lines: ['Measure the margin.', 'Use the normal curve.', 'Needs μ and σ.'], tone: 'ok' },
      ],
      note: 'A model describes averages over many matches. It never tells you what one match will do.',
    },
  },
];

const U10: LessonSlide[] = [
  {
    kind: 'objective',
    head: 'Is it skill, or is it luck?',
    body: 'A team starts 8–2. Is it great, or just lucky? In this lesson you measure how much a record wobbles by chance, see why hot starts cool off, and learn what makes a comparison between players fair.',
    art: runningPctArt,
  },
  {
    kind: 'concept',
    head: 'Small samples wobble',
    body: 'A sample is the set of games you have seen so far. Ten games is a small sample, and luck can push it a long way from the true level. A full season is a large sample, and the luck mostly cancels out.',
    art: wobbleRangesArt,
    why: 'In a short run, one or two lucky bounces are a big share of all the games, so they move the percentage a lot. In a long run the same few bounces are a tiny share, and good and bad breaks have room to cancel.',
    alt: { title: 'Flip one result', text: 'Change a single win into a loss. An 8 and 2 record becomes 7 and 3, a fall from 0.800 to 0.700. An 80 and 20 record becomes 79 and 21, a fall of only 0.010. The bigger the sample, the less any one game matters.' },
  },
  {
    kind: 'example',
    head: 'A hot start over a full season',
    body: 'The Comets start 8–2 and finish the 82-game season at 41–41. Find their winning percentage at the start, over the remaining games, and overall.',
    art: hotStartArt,
    steps: {
      steps: [
        { tex: R`8 \div 10 = 0.800`, text: 'Divide wins by games for the first ten games to get the early winning percentage.' },
        { tex: R`41 - 8 = 33, \quad 82 - 10 = 72`, text: 'Subtract the start from the season totals to find the record in the remaining games.' },
        { tex: R`33 \div 72 \approx 0.458`, text: 'Divide again to get the winning percentage over the 72 games after the start.' },
        { tex: R`41 \div 82 = 0.500`, text: 'The full season is the largest sample, so it is the best measure of the team.' },
      ],
      answer: R`0.800,\ 0.458,\ 0.500`,
    },
    alt: { title: 'Compare with an even team', text: 'An even team expects 5 wins in 10 games and 36 in 72. The Comets were 3 wins above that at the start and 3 below it afterwards. The two cancel exactly, leaving 41 wins in 82, the record of an even team.' },
  },
  {
    kind: 'concept',
    head: 'The standard error measures the wobble',
    body: 'The standard error, SE, is the typical distance between a winning percentage and the true win chance. About 95% of the time the record lands within 2 standard errors of the true level. Use that as a rough range for luck.',
    formula: {
      tex: R`SE = \sqrt{\frac{p(1 - p)}{n}}`,
      note: 'How much a winning percentage wobbles by chance over n games.',
      parts: [
        { sym: 'p', means: 'the true chance of winning one game', tone: 'accent' },
        { sym: '1 - p', means: 'the chance of not winning that game' },
        { sym: 'n', means: 'the number of games played (the sample size)', tone: 'warn' },
        { sym: 'SE', means: 'the standard error: the typical size of the luck in the percentage', tone: 'ok' },
      ],
    },
    art: seCurveArt,
    why: 'The number of games sits under a square root in the bottom of the fraction, so more games always means a smaller wobble. Because of the square root, you need four times as many games to cut the wobble in half.',
    alt: { title: 'A shortcut for even teams', text: 'When the true chance is one half, the top of the fraction is one quarter, and its square root is one half. So the standard error is simply 0.5 divided by the square root of the number of games. For 100 games that is 0.5 divided by 10.' },
  },
  {
    kind: 'example',
    head: 'The wobble over 100 games',
    body: 'An even team has p = 0.5 and plays n = 100 games. Find the standard error and the rough range of 2 standard errors each way.',
    art: range100Art,
    steps: {
      steps: [
        { tex: R`p(1 - p) = 0.5 \times 0.5 = 0.25`, text: 'Start inside the square root with the product on top of the fraction.' },
        { tex: R`\frac{0.25}{100} = 0.0025`, text: 'Divide by the number of games, since more games shrink the effect of luck.' },
        { tex: R`SE = \sqrt{0.0025} = 0.05`, text: 'Take the square root to get the standard error of the winning percentage.' },
        { tex: R`0.5 \pm 2 \times 0.05 = 0.40 \text{ to } 0.60`, text: 'Step two standard errors each way from the true level to get the rough range.' },
      ],
      answer: R`SE = 0.05;\ \text{range } 0.40 \text{ to } 0.60`,
    },
    alt: { title: 'Split the square root', text: 'Take the square root of the top and the bottom separately. The root of 0.25 is 0.5 and the root of 100 is 10. Dividing 0.5 by 10 gives 0.05 straight away, with no small decimals to square-root.' },
  },
  {
    kind: 'example',
    head: 'Is 16–9 better than even?',
    body: 'The Falcons are 16–9 after 25 games, a winning percentage of 0.64. Could an even team with p = 0.5 have this record by luck alone? Check it against the 2 standard error range.',
    art: range25Art,
    steps: {
      steps: [
        { tex: R`SE = \sqrt{\frac{0.25}{25}} = \sqrt{0.01} = 0.1`, text: 'Find the standard error for an even team over this many games.' },
        { tex: R`0.5 \pm 2 \times 0.1 = 0.3 \text{ to } 0.7`, text: 'Two standard errors each way gives the range where luck alone usually lands.' },
        { tex: R`0.3 < 0.64 < 0.7`, text: 'The Falcons record sits inside the range, so luck alone could explain it.' },
      ],
      answer: R`\text{Yes: } 0.64 \text{ is inside } 0.3 \text{ to } 0.7`,
    },
    alt: { title: 'Count standard errors', text: 'Measure the gap instead of building the range. The record is 0.64 minus 0.5, which is 0.14 above even. One standard error is 0.1, so the gap is 1.4 standard errors. That is less than 2, so the record is not strong evidence of skill.' },
  },
  {
    kind: 'example',
    head: 'Another way: count wins, not percentages',
    body: 'The 100-game range can be found in wins. The expected number of wins is n × p, and the wobble in wins is √(n × p × (1 − p)). The answer matches 0.40 to 0.60.',
    formula: {
      tex: R`\text{SD of wins} = \sqrt{n\,p\,(1 - p)}`,
      note: 'The typical distance between the wins and the expected wins.',
      parts: [
        { sym: 'n', means: 'the number of games played', tone: 'warn' },
        { sym: 'p', means: 'the true chance of winning one game', tone: 'accent' },
      ],
    },
    art: winsBellArt,
    steps: {
      steps: [
        { tex: R`n \times p = 100 \times 0.5 = 50`, text: 'Multiply games by the win chance to get the expected number of wins.' },
        { tex: R`\sqrt{100 \times 0.5 \times 0.5} = \sqrt{25} = 5`, text: 'Use the wins version of the formula to find the typical wobble in wins.' },
        { tex: R`50 \pm 2 \times 5 = 40 \text{ to } 60`, text: 'Step two of these each way, which is the same range as 0.40 to 0.60.' },
      ],
      answer: R`40 \text{ to } 60 \text{ wins}`,
    },
    alt: { title: 'Convert the percentage range', text: 'Take the range found earlier, 0.40 to 0.60, and multiply each end by the 100 games. That gives 40 wins and 60 wins. The wins formula is just the percentage formula multiplied through by the number of games.' },
  },
  {
    kind: 'concept',
    head: 'Regression to the mean',
    body: 'An extreme early result is usually followed by one closer to average. This is called regression to the mean. Nothing causes it: no slump, no pressure. The extreme result had a lot of luck in it, and that much luck is unlikely to come again.',
    art: regressionArt,
    why: 'To be far above average you usually need both skill and good luck at once. The skill carries on into the next stretch of games, but the good luck is no more likely than bad luck, so the next result tends to sit lower.',
    alt: { title: 'Look at the worst teams too', text: 'Regression works in both directions. The teams with the worst early records usually improve, even if they change nothing. Their terrible start was partly bad luck. People often give the credit to a new coach or a team talk, when chance alone explains it.' },
  },
  {
    kind: 'example',
    head: 'Maya cools off without getting worse',
    body: 'Maya has made 45% of her shots over her career. She makes 12 of her first 20 this season, which is 60%. If she shoots at her usual 45% for the next 80 shots, what is her percentage over all 100?',
    art: mayaArt,
    steps: {
      steps: [
        { tex: R`0.45 \times 80 = 36`, text: 'Apply her career rate to the next 80 shots, because skill is what carries on.' },
        { tex: R`12 + 36 = 48`, text: 'Add the early makes to the later makes to get her total for the season.' },
        { tex: R`48 \div 100 = 48\%`, text: 'Divide by all 100 shots, and the percentage has moved from 60% toward 45%.' },
      ],
      answer: R`48\%`,
    },
    alt: { title: 'A weighted average', text: 'The season is one fifth hot start and four fifths normal shooting. One fifth of 60 is 12 and four fifths of 45 is 36. Together they make 48 percent. The big block of ordinary shots pulls the average most of the way back.' },
  },
  {
    kind: 'concept',
    head: 'Every result is skill plus luck',
    body: 'Split any record into two parts. The skill part is what the true level would give on average. The luck part is the rest, and it can be positive or negative. Streaks live in the luck part: they show up even when skill never changes.',
    formula: {
      tex: R`\text{result} = \text{skill} + \text{luck}`,
      note: 'The luck part averages zero in the long run; the skill part stays.',
      parts: [
        { sym: R`\text{skill}`, means: 'expected wins from the true level: n × p', tone: 'accent' },
        { sym: R`\text{luck}`, means: 'the result minus the skill part; positive or negative', tone: 'warn' },
      ],
    },
    art: skillLuckArt,
    why: 'The same team does not win the same number of games every season, yet its players are just as good. Whatever changed between the seasons cannot be skill, so there must be a second part to every result that comes from chance.',
    alt: { title: 'Run the season twice', text: 'Imagine replaying a whole season with the same players. The scores would come out differently each time. The part of the record that stays the same across replays is skill. The part that changes from replay to replay is luck.' },
  },
  {
    kind: 'example',
    head: 'A streak from chance alone',
    body: 'Each of 32 teams wins every game with chance ½. Find the chance one team wins its first 4 games, and how many of the 32 teams you expect to start 4–0.',
    art: streakArt,
    steps: {
      steps: [
        { tex: R`\tfrac12 \times \tfrac12 \times \tfrac12 \times \tfrac12 = \tfrac{1}{16}`, text: 'The games are independent, so multiply one half for each of the four wins.' },
        { tex: R`\tfrac{1}{16} = 0.0625`, text: 'Write the fraction as a decimal to see that the streak is unlikely for one team.' },
        { tex: R`32 \times \tfrac{1}{16} = 2`, text: 'Multiply by the number of teams to get how many streaks to expect in the league.' },
      ],
      answer: R`\tfrac{1}{16} \text{ each, so about } 2 \text{ teams}`,
    },
    alt: { title: 'Halve the league each game', text: 'Start with all 32 teams. About half win the first game, leaving 16 unbeaten. Half of those win again, leaving 8, then 4, then 2. Two teams are 4 and 0, and nobody needed any skill to get there.' },
  },
  {
    kind: 'example',
    head: 'Simpson\'s paradox: ahead twice, behind overall',
    body: 'Maya beats Jo in the first half of the season and again in the second half. Shooting was easier for everyone in the first half. Find each player\'s percentage for the whole season.',
    table: {
      head: ['', 'Maya', 'Jo'],
      rows: [['First half', '8 of 10 (80%)', '70 of 100 (70%)'], ['Second half', '40 of 100 (40%)', '3 of 10 (30%)'], ['Whole season', '48 of 110 (44%)', '73 of 110 (66%)']],
      mark: 2,
      note: 'Maya leads in each half. Jo leads overall.',
    },
    art: simpsonArt,
    steps: {
      steps: [
        { tex: R`\text{Maya: } \frac{8 + 40}{10 + 100} = \frac{48}{110} \approx 44\%`, text: 'Add the makes and add the shots, then divide; never average the two percentages.' },
        { tex: R`\text{Jo: } \frac{70 + 3}{100 + 10} = \frac{73}{110} \approx 66\%`, text: 'Do the same for Jo so both players are measured over the whole season.' },
        { tex: R`66\% > 44\%`, text: 'Jo is ahead overall, because most of Jo\'s shots came in the easier first half.' },
      ],
      answer: R`\text{Jo } 66\%,\ \text{Maya } 44\%`,
    },
    alt: { title: 'Follow the weights', text: 'Maya took 100 of her 110 shots in the hard second half, so her season sits close to her 40 percent. Jo took 100 of 110 shots in the easy first half, so Jo’s season sits close to the 70 percent. The mix of shots decides the total.' },
  },
  {
    kind: 'protip',
    head: 'Three checks for a fair comparison',
    body: 'Before you say one player is better, check three things. Are the samples big enough? Were the conditions the same? Is the gap bigger than 2 standard errors? If any answer is no, the comparison is not settled.',
    compare: {
      cols: [
        { title: 'Enough attempts', lines: ['10 shots tells you little.', '500 shots tells you a lot.'], tone: 'accent' },
        { title: 'Same conditions', lines: ['Same difficulty of shots.', 'Compare like with like.'], tone: 'ok' },
        { title: 'Beyond luck', lines: ['Find the standard error.', 'Is the gap more than 2 SE?'], tone: 'warn' },
      ],
    },
  },
  {
    kind: 'trap',
    head: 'Inventing a cause for luck',
    body: 'When a hot team cools off, people say it "lost focus". When a cold team improves, they praise the new coach. Often it is only regression to the mean. Also, a team is never "due" a win: past games do not change the next one.',
    compare: {
      cols: [
        { title: 'The story', lines: ['"They got lazy after 8–2."', '"They are due a win."'], tone: 'bad' },
        { title: 'The mathematics', lines: ['Early luck did not repeat.', 'Each game starts fresh.'], tone: 'ok' },
      ],
    },
  },
  {
    kind: 'challenge',
    head: 'Extra credit: how many games is enough?',
    body: 'For an even team, the rough range is 0.5 plus or minus 2 standard errors. How many games are needed before that range shrinks to 0.45 to 0.55, so that 2 standard errors is only 0.05?',
    art: twoSeArt,
    steps: {
      steps: [
        { tex: R`2 \times SE = 0.05 \;\Rightarrow\; SE = 0.025`, text: 'Halve the target width to find the standard error that one step must have.' },
        { tex: R`\frac{0.5}{\sqrt{n}} = 0.025`, text: 'For an even team the standard error is 0.5 over root n, so set that equal.' },
        { tex: R`\sqrt{n} = \frac{0.5}{0.025} = 20`, text: 'Rearrange to find the square root of the number of games by dividing.' },
        { tex: R`n = 20^{2} = 400`, text: 'Square to undo the root, which shows that the range narrows very slowly.' },
      ],
      answer: R`n = 400 \text{ games}`,
    },
  },
  {
    kind: 'summary',
    head: 'Luck versus skill in four lines',
    body: 'Small samples wobble, so trust big ones. The standard error √(p(1 − p) ÷ n) measures the wobble, and about 2 standard errors each way is the range of luck. Extreme results regress to the mean with no cause. Compare fairly: enough attempts, the same conditions, and totals combined before dividing.',
    compare: {
      cols: [
        { title: 'Skill', lines: ['Carries on next time.', 'Shows up in big samples.'], tone: 'accent' },
        { title: 'Luck', lines: ['Does not repeat.', 'Averages out to zero.'], tone: 'warn' },
      ],
      note: 'Every record is some of each.',
    },
  },
];

export const ODDS_SLIDES_U09_10: SlideBank = {
  'ODDS-9': U9,
  'ODDS-10': U10,
};
