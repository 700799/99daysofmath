import type { SlideArt } from './types';
import {
  AMB, EMR, INK, ROSE, SKY, VIO, W,
  arcPath, arrow, art, axes, brace, circle, dot, draws, fades, head, line, path, polygon, rad, rect, rightMark, text,
} from '../slideArt';
import type { Axes, Range } from '../slideArt';

// Figures the Geometry and Trigonometry decks share: segments on a line, angle
// pairs, parallel lines, polygons, circle angles, congruent and similar
// triangles, and shapes moved around a coordinate grid. All draw on the same
// 400 × 260 canvas in the shared palette.

type Pt = [number, number];

/** A point `r` pixels from (cx, cy) at `deg` degrees, y up. */
export const polar = (cx: number, cy: number, deg: number, r: number): Pt => [
  cx + r * Math.cos(rad(deg)),
  cy - r * Math.sin(rad(deg)),
];

const title = (s: string) => text(W / 2, 22, s, { size: 12, fill: VIO });

/** Points along a straight line, with braces for the lengths between them. */
export function segmentFig(
  pts: { at: number; label: string; color?: string }[],
  lengths: { from: number; to: number; label: string; color?: string }[],
  o: { title: string; caption: string; lo?: number; hi?: number; ends?: boolean; row?: number[] },
): SlideArt {
  const lo = o.lo ?? Math.min(...pts.map((p) => p.at));
  const hi = o.hi ?? Math.max(...pts.map((p) => p.at));
  const X = (v: number) => 50 + ((v - lo) / Math.max(1e-9, hi - lo)) * 300;
  const y = 120;
  let b = title(o.title);
  b += draws(line(30, y, 370, y, INK, 2.4), 340);
  if (o.ends !== false) b += line(24, y, 34, y - 5, INK, 2) + line(24, y, 34, y + 5, INK, 2) + line(376, y, 366, y - 5, INK, 2) + line(376, y, 366, y + 5, INK, 2);
  for (const p of pts) {
    b += dot(X(p.at), y, 5.5, p.color ?? AMB);
    b += text(X(p.at), y - 16, p.label, { size: 14, fill: p.color ?? INK });
  }
  lengths.forEach((l, i) => {
    b += fades(brace(X(l.from), X(l.to), y + 26 + (o.row?.[i] ?? i) * 42, l.label, l.color ?? (i ? EMR : SKY), 14), 0.3 + i * 0.2);
  });
  return art(`Points ${pts.map((p) => p.label).join(', ')} on a straight line with the lengths between them marked`, b, o.caption);
}

/** An angle at a vertex, optionally split by an inner ray. */
export function angleFig(
  deg: number,
  o: { label: string; title: string; caption: string; split?: { at: number; a: string; b: string }; names?: [string, string, string]; inner?: string; alt?: string },
): SlideArt {
  const vx = 120, vy = 200, R = 200;
  let b = title(o.title);
  const [ex, ey] = polar(vx, vy, deg, R * (o.names && deg < 120 ? 0.72 : 0.82));
  b += draws(line(vx, vy, vx + R * 1.2, vy, INK, 2.6), 260);
  b += draws(line(vx, vy, ex, ey, INK, 2.6), 220, 0.15);
  b += dot(vx, vy, 4.5, INK);
  if (o.split) {
    const [sx, sy] = polar(vx, vy, o.split.at, R * 0.9);
    b += line(vx, vy, sx, sy, SKY, 2.2, '6 5');
    b += path(arcPath(vx, vy, 46, 0, o.split.at), EMR, 2.4) + path(arcPath(vx, vy, 58, o.split.at, deg), AMB, 2.4);
    const [ax1, ay1] = polar(vx, vy, o.split.at / 2, 78);
    const [ax2, ay2] = polar(vx, vy, (o.split.at + deg) / 2, 90);
    b += text(ax1 + 4, ay1 + 5, o.split.a, { size: 13, fill: EMR, anchor: 'start' });
    b += text(ax2, ay2 + 5, o.split.b, { size: 13, fill: AMB, anchor: 'start' });
    if (o.inner) { const [ix, iy] = polar(vx, vy, o.split.at, R * 0.9 + 14); b += text(ix, iy + 5, o.inner, { size: 13, fill: SKY }); }
    b += fades(text(310, 240, o.label, { size: 13, fill: ROSE }), 0.5);
  } else {
    if (Math.abs(deg - 90) < 0.5) b += rightMark(vx, vy, 0, 90, 16);
    else b += path(arcPath(vx, vy, 40, 0, deg), ROSE, 2.6);
    const [lx, ly] = polar(vx, vy, deg / 2, 64);
    b += fades(text(lx + 6, ly + 5, o.label, { size: 15, fill: ROSE, anchor: 'start' }), 0.4);
  }
  if (o.names) {
    const [n1, n2, n3] = o.names;
    b += text(ex, ey - 12, n1, { size: 13 });
    b += text(vx - 10, vy + 18, n2, { size: 13, anchor: 'end' });
    b += text(vx + R * 1.2 - 6, vy + 18, n3, { size: 13, anchor: 'end' });
  }
  return art(o.alt ?? `An angle of ${o.label} drawn at a vertex`, b, o.caption);
}

/** Two lines crossing at `a` degrees: vertical angles equal, neighbours add to 180. */
export function crossingFig(a: number, o: { title: string; caption: string; labels?: [string, string] }): SlideArt {
  const cx = 200, cy = 146, R = 112;
  const [l1, l2] = o.labels ?? [`${a}°`, `${180 - a}°`];
  let b = title(o.title);
  const r1 = 20, r2 = r1 + a;
  const end = (d: number) => polar(cx, cy, d, R);
  const [p1x, p1y] = end(r1), [q1x, q1y] = end(r1 + 180), [p2x, p2y] = end(r2), [q2x, q2y] = end(r2 + 180);
  b += draws(line(q1x, q1y, p1x, p1y, INK, 2.4), 320) + draws(line(q2x, q2y, p2x, p2y, INK, 2.4), 320, 0.15);
  b += path(arcPath(cx, cy, 26, r1, r2), SKY, 2.4) + path(arcPath(cx, cy, 26, r1 + 180, r2 + 180), SKY, 2.4);
  b += path(arcPath(cx, cy, 34, r2, r1 + 180), ROSE, 2.4) + path(arcPath(cx, cy, 34, r2 + 180, r1 + 360), ROSE, 2.4);
  const lab = (d: number, s: string, c: string) => {
    const [x, y] = polar(cx, cy, d, 60);
    return fades(text(x, y + 5, s, { size: 14, fill: c }), 0.5);
  };
  b += lab(r1 + a / 2, l1, SKY) + lab(r1 + a / 2 + 180, l1, SKY);
  b += lab(r2 + (180 - a) / 2, l2, ROSE) + lab(r2 + (180 - a) / 2 + 180, l2, ROSE);
  return art(`Two lines crossing to make vertical angles of ${l1} and ${l2}`, b, o.caption);
}

/**
 * Two parallel lines cut by a transversal at `acute` degrees. `mode` picks the
 * pair that is marked: corresponding (same seat at both crossings), alternate
 * interior (the Z, between the lines on opposite sides) or co-interior (the C,
 * between the lines on the same side).
 */
export function parallelFig(acute: number, o: { title: string; caption: string; mode?: 'corr' | 'alt' | 'co'; obtuseLabel?: string; acuteLabel?: string; trace?: boolean; pairOnly?: boolean; names?: boolean; question?: boolean }): SlideArt {
  const y1 = 90, y2 = 180, xLow = 170;
  const k = 1 / Math.tan(rad(acute));
  const xAt = (y: number) => xLow + (y2 - y) * k;
  const aL = o.acuteLabel ?? `${acute}°`, oL = o.obtuseLabel ?? `${180 - acute}°`;
  let b = title(o.title);
  b += line(40, y1, 360, y1, SKY, 2.6) + line(40, y2, 360, y2, SKY, 2.6);
  b += line(320, y1 - 4, 328, y1, SKY, 2) + line(320, y1 + 4, 328, y1, SKY, 2) + line(320, y2 - 4, 328, y2, SKY, 2) + line(320, y2 + 4, 328, y2, SKY, 2);
  b += draws(line(xAt(242), 242, xAt(40), 40, INK, 2.4), 230);
  const up = xAt(y1);
  const mark = (x: number, y: number, a1: number, a2: number, s: string, c: string, r = 22) => {
    const [px, py] = polar(x, y, (a1 + a2) / 2, 48);
    return path(arcPath(x, y, r, a1, a2), c, 2.4) + fades(text(px, py + 5, s, { size: 13, fill: c }), 0.5);
  };
  const mode = o.mode ?? 'corr';
  if (o.trace) {
    // The letter the pair makes: F (upside down), Z or C, drawn thick over the lines.
    const t = (d: string) => path(d, VIO, 7, 'none', undefined, 0.45);
    if (mode === 'corr') b += t(`M ${xAt(230).toFixed(1)} 230 L ${up.toFixed(1)} ${y1} L 300 ${y1}`) + t(`M ${xLow} ${y2} L 280 ${y2}`);
    if (mode === 'alt') b += t(`M 80 ${y1} L ${up.toFixed(1)} ${y1} L ${xLow} ${y2} L 310 ${y2}`);
    if (mode === 'co') b += t(`M 310 ${y1} L ${up.toFixed(1)} ${y1} L ${xLow} ${y2} L 310 ${y2}`);
  }
  if (o.names) b += text(30, y1 + 5, 'l', { size: 14, fill: SKY }) + text(30, y2 + 5, 'm', { size: 14, fill: SKY });
  if (mode === 'corr') {
    b += mark(up, y1, 0, acute, aL, AMB) + mark(xLow, y2, 0, acute, o.question ? '?' : aL, AMB);
    if (!o.pairOnly) b += mark(up, y1, acute, 180, oL, EMR, 30);
  } else if (mode === 'alt') {
    b += mark(up, y1, 180, 180 + acute, aL, AMB) + mark(xLow, y2, 0, acute, aL, AMB);
  } else {
    b += mark(up, y1, 180 + acute, 360, oL, EMR, 30) + mark(xLow, y2, 0, acute, aL, AMB);
  }
  return art(`Two parallel lines cut by a transversal, making angles of ${aL} and ${oL}`, b, o.caption);
}

/** A triangle with two far angles and its extended side's exterior angle. */
export function exteriorFig(a: number, c: number, o: { title: string; caption: string }): SlideArt {
  const A: Pt = [70, 210], B: Pt = [270, 210];
  const bAng = 180 - a - c;
  const ac = (200 * Math.sin(rad(bAng))) / Math.sin(rad(c));
  const C = polar(A[0], A[1], a, ac);
  let b = title(o.title);
  b += polygon([A, B, C], AMB, `${AMB}18`, 2.6);
  b += line(B[0], B[1], 372, B[1], INK, 2.4, '6 5');
  b += path(arcPath(A[0], A[1], 26, 0, a), SKY, 2.4);
  const toA = (Math.atan2(-(A[1] - C[1]), A[0] - C[0]) * 180) / Math.PI;
  const toB = (Math.atan2(-(B[1] - C[1]), B[0] - C[0]) * 180) / Math.PI;
  b += path(arcPath(C[0], C[1], 22, toA + 360, toB + 360), SKY, 2.4);
  b += path(arcPath(B[0], B[1], 28, 0, 180 - bAng), ROSE, 2.6);
  b += text(A[0] - 14, A[1] + 6, 'A', { size: 14 }) + text(B[0], B[1] + 20, 'B', { size: 14 }) + text(C[0], C[1] - 10, 'C', { size: 14 });
  b += text(A[0] + 46, A[1] - 10, `${a}°`, { size: 13, fill: SKY });
  b += text(C[0] + 2, C[1] + 44, `${c}°`, { size: 13, fill: SKY });
  b += fades(text(B[0] + 44, B[1] - 40, `${a + c}°`, { size: 14, fill: ROSE }), 0.5);
  return art(`A triangle with angles of ${a} and ${c} degrees and an exterior angle of ${a + c} degrees`, b, o.caption);
}

/** A regular polygon with an optional label inside and one exterior angle. */
export function polygonFig(n: number, o: { title: string; caption: string; inside?: string; exterior?: string; interior?: string; fan?: boolean; alt?: string }): SlideArt {
  const cx = 200, cy = 142, R = o.fan ? 96 : 82;
  const pts: Pt[] = Array.from({ length: n }, (_, i) => polar(cx, cy, -90 - 180 / n + (360 * i) / n, R));
  let b = title(o.title);
  b += fades(polygon(pts, AMB, `${AMB}1c`, 2.6), 0.1);
  if (o.fan) {
    // Diagonals from the top left corner cut the polygon into n - 2 triangles.
    const top = Math.ceil(n / 2);
    const at = (k: number) => pts[(top + k) % n];
    for (let k = 2; k <= n - 2; k++) b += line(at(0)[0], at(0)[1], at(k)[0], at(k)[1], ROSE, 2.2, '6 5');
    for (let k = 1; k <= n - 2; k++) {
      const far = (p: Pt): Pt => [at(0)[0] + (p[0] - at(0)[0]) * 0.8, at(0)[1] + (p[1] - at(0)[1]) * 0.8];
      const [p, q] = [far(at(k)), far(at(k + 1))];
      b += text((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 5, String(k), { size: 14, fill: SKY });
    }
    b += dot(at(0)[0], at(0)[1], 5.5, ROSE);
  }
  if (o.inside) b += text(cx, cy + 6, o.inside, { size: 15, fill: VIO });
  if (o.exterior) {
    const [p0, p1] = [pts[0], pts[1]];
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
    const ext: Pt = [p1[0] + dx * 0.55, p1[1] + dy * 0.55];
    b += line(p1[0], p1[1], ext[0], ext[1], INK, 2.2, '6 5');
    b += path(arcPath(p1[0], p1[1], 26, 0, 360 / n), ROSE, 2.8);
    const [tx, ty] = polar(p1[0], p1[1], 180 / n, 34);
    b += fades(text(tx + 2, ty + 3, o.exterior, { size: 14, fill: ROSE, anchor: 'start' }), 0.5);
  }
  if (o.interior) b += text(cx, cy + (o.inside ? 28 : 6), o.interior, { size: 13, fill: EMR });
  return art(o.alt ?? `A regular polygon with ${n} sides`, b, o.caption);
}

/** A circle with a central angle and an inscribed angle on the same arc. */
export function circleAnglesFig(arc: number, o: { title: string; caption: string; central?: string; inscribed?: string; arcLabel?: string }): SlideArt {
  const cx = 200, cy = 140, R = 90;
  const a1 = -90 - arc / 2, a2 = -90 + arc / 2;
  const P1 = polar(cx, cy, a1, R), P2 = polar(cx, cy, a2, R), T = polar(cx, cy, 90, R);
  let b = title(o.title);
  b += circle(cx, cy, R, INK, 'none', 2);
  b += path(arcPath(cx, cy, R, a1, a2), ROSE, 4.5);
  if (o.central) {
    b += line(cx, cy, P1[0], P1[1], SKY, 2.4) + line(cx, cy, P2[0], P2[1], SKY, 2.4) + dot(cx, cy, 4, SKY);
    b += path(arcPath(cx, cy, 20, a1, a2), SKY, 2.2);
    b += text(cx, cy + 40, o.central, { size: 13, fill: SKY });
  }
  if (o.inscribed) {
    b += line(T[0], T[1], P1[0], P1[1], EMR, 2.4) + line(T[0], T[1], P2[0], P2[1], EMR, 2.4) + dot(T[0], T[1], 4, EMR);
    b += text(T[0], T[1] + 50, o.inscribed, { size: 13, fill: EMR });
  }
  if (o.arcLabel) b += fades(text(cx, cy + R + 22, o.arcLabel, { size: 13, fill: ROSE }), 0.4);
  return art(`A circle with an arc of ${arc} degrees and the angles that stand on it`, b, o.caption);
}

/** A shaded sector of a circle with its arc highlighted. */
export function sectorFig(deg: number, o: { title: string; caption: string; arcLabel?: string; radius: string; angle?: string; inside?: string; alt?: string }): SlideArt {
  const cx = 200, cy = 146, r = 90;
  let b = title(o.title);
  b += circle(cx, cy, r, INK, 'none', 2, '5 5');
  const [x1, y1] = polar(cx, cy, 0, r), [x2, y2] = polar(cx, cy, deg, r);
  b += fades(path(`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`, AMB, 2.6, `${AMB}33`), 0.2);
  if (o.arcLabel) b += path(arcPath(cx, cy, r, 0, deg), ROSE, 4);
  const [lx, ly] = polar(cx, cy, deg / 2, 40);
  if (o.inside) {
    const [ix, iy] = polar(cx, cy, deg / 2, 62);
    b += path(arcPath(cx, cy, 24, 0, deg), SKY, 2.2) + text(ix, iy + 5, o.inside, { size: 13, fill: AMB });
    b += text(cx - 12, cy + 20, o.angle ?? `${deg}°`, { size: 13, fill: SKY, anchor: 'end' });
  } else b += text(lx, ly + 5, o.angle ?? `${deg}°`, { size: 13, fill: SKY });
  const [ax2, ay2] = polar(cx, cy, deg / 2, r + 18);
  if (o.arcLabel) b += text(ax2 + 4, ay2 + 4, o.arcLabel, { size: 13, fill: ROSE, anchor: 'start' });
  b += text(cx + r / 2, cy + 18, o.radius, { size: 12, fill: EMR });
  return art(o.alt ?? `A circle with a ${deg} degree sector shaded`, b, o.caption);
}

/** A tangent meeting a radius at a right angle. */
export function tangentFig(o: { title: string; caption: string; radius?: string; tangent?: string; far?: string }): SlideArt {
  const cx = 160, cy = 132, r = 76;
  const [tx, ty] = polar(cx, cy, 40, r);
  const [e1x, e1y] = polar(tx, ty, 130, 92), [e2x, e2y] = polar(tx, ty, 310, 112);
  let b = text(W / 2, 250, o.title, { size: 12, fill: VIO });
  b += circle(cx, cy, r, AMB, `${AMB}14`, 2.6) + dot(cx, cy, 4.5, INK);
  b += line(cx, cy, tx, ty, EMR, 2.6);
  b += draws(line(e1x, e1y, e2x, e2y, ROSE, 2.6), 240);
  b += rightMark(tx, ty, 220, 310, 11);
  if (o.far) b += line(cx, cy, e2x, e2y, SKY, 2.2, '6 5') + text(e2x + 8, e2y + 4, o.far, { size: 12, fill: SKY, anchor: 'start' });
  b += text(e1x + 10, e1y + 4, o.tangent ?? 'tangent', { size: 12, fill: ROSE, anchor: 'start' });
  const [mx, my] = polar(cx, cy, 40, r / 2);
  b += text(mx - 12, my + 4, o.radius ?? 'radius', { size: 12, fill: EMR, anchor: 'end' });
  return art('A circle with a radius drawn to the point where a tangent line touches it, marked with a right angle', b, o.caption);
}

/** Two triangles with matching tick marks: what a congruence or similarity criterion needs. */
export function twinTriangles(o: {
  title: string;
  caption: string;
  scale?: number;
  sides?: [string, string, string];
  sides2?: [string, string, string];
  ticks?: [number, number, number];
  arcs?: [number, number, number];
  right?: boolean;
  /** Corner letters, in the order bottom left, bottom right, top. */
  names?: [string, string, string];
  names2?: [string, string, string];
  /** Corners in the same order, y down, with the first at the origin. */
  shape?: Pt[];
  alt?: string;
}): SlideArt {
  const k = o.scale ?? 1;
  const base: Pt[] = o.shape ?? (o.right ? [[0, 0], [100, 0], [0, -80]] : [[0, 0], [110, 0], [38, -78]]);
  const place = (ox: number, oy: number, s: number): Pt[] => base.map(([x, y]) => [ox + x * s, oy + y * s]);
  // As large as the canvas allows, both triangles at the same true scale.
  const bw = base[1][0];
  const s1 = Math.min(284 / (bw * (1 + k)), 146 / (-base[2][1] * k));
  const gap = 60, x0 = (W - (bw * s1 * (1 + k) + gap)) / 2;
  const y0 = 136 + (-base[2][1] * s1 * k) / 2;
  const L = place(x0, y0, s1), Rt = place(x0 + bw * s1 + gap, y0, s1 * k);
  let b = title(o.title);
  b += polygon(L, AMB, `${AMB}18`, 2.6) + fades(polygon(Rt, SKY, `${SKY}18`, 2.6), 0.3);
  const mid = (P: Pt[], i: number): Pt => { const j = (i + 1) % 3; return [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2]; };
  const tickAt = (P: Pt[], i: number, n: number) => {
    const j = (i + 1) % 3;
    const dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len, nx = -uy * 6, ny = ux * 6;
    const [mx, my] = mid(P, i);
    let t = '';
    for (let q = 0; q < n; q++) { const off = (q - (n - 1) / 2) * 5; t += line(mx + ux * off - nx, my + uy * off - ny, mx + ux * off + nx, my + uy * off + ny, ROSE, 2); }
    return t;
  };
  const arcAt = (P: Pt[], i: number, n: number) => {
    const prev = P[(i + 2) % 3], next = P[(i + 1) % 3];
    const a1 = (Math.atan2(-(next[1] - P[i][1]), next[0] - P[i][0]) * 180) / Math.PI;
    const a2 = (Math.atan2(-(prev[1] - P[i][1]), prev[0] - P[i][0]) * 180) / Math.PI;
    let lo = a1, hi = a2;
    if (((hi - lo) % 360 + 360) % 360 > 180) [lo, hi] = [hi, lo];
    if (hi < lo) hi += 360;
    let t = '';
    for (let q = 0; q < n; q++) t += path(arcPath(P[i][0], P[i][1], 16 + q * 5, lo, hi), EMR, 2);
    return t;
  };
  for (const P of [L, Rt]) {
    (o.ticks ?? [0, 0, 0]).forEach((n, i) => { if (n) b += tickAt(P, i, n); });
    (o.arcs ?? [0, 0, 0]).forEach((n, i) => { if (n) b += arcAt(P, i, n); });
    if (o.right) b += rightMark(P[0][0], P[0][1], 0, 90, 10);
  }
  const lab = (P: Pt[], labels: [string, string, string] | undefined, color: string) => {
    if (!labels) return '';
    let t = '';
    labels.forEach((s, i) => {
      if (!s) return;
      const [mx, my] = mid(P, i);
      const off: Pt = i === 0 ? [0, 18] : i === 1 ? [12, -2] : [-12, -2];
      t += text(mx + off[0], my + off[1], s, { size: 12, fill: color, anchor: i === 0 ? 'middle' : i === 1 ? 'start' : 'end' });
    });
    return t;
  };
  b += lab(L, o.sides, AMB) + lab(Rt, o.sides2 ?? o.sides, SKY);
  const corner = (P: Pt[], n?: [string, string, string]) =>
    n ? text(P[0][0] - 12, P[0][1] + 6, n[0], { size: 14 }) + text(P[1][0] + 12, P[1][1] + 6, n[1], { size: 14 }) + text(P[2][0], P[2][1] - 9, n[2], { size: 14 }) : '';
  b += corner(L, o.names) + corner(Rt, o.names2);
  return art(o.alt ?? 'Two triangles side by side with matching marks on the parts that are equal', b, o.caption);
}

/** Shapes drawn on a coordinate grid: for transformations and coordinate proofs. */
export function gridShapes(
  shapes: { pts: Pt[]; color?: string; label?: string; dash?: boolean }[],
  o: { title: string; caption: string; range: { x: [number, number]; y: [number, number] }; mirror?: { x?: number; y?: number; diag?: boolean }; alt?: string; extra?: (ax: Axes) => string },
): SlideArt {
  const r = o.range;
  const seq = (lo: number, hi: number, most: number) => {
    const st = Math.max(1, Math.ceil((hi - lo) / most));
    const out: number[] = [];
    for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) out.push(v);
    return out;
  };
  const ax = axes(r, { ticks: { x: seq(r.x[0], r.x[1], 10), y: seq(r.y[0], r.y[1], 8) }, grid: true, pad: 30, xLabel: 'x', yLabel: 'y' });
  let b = text(W / 2, 16, o.title, { size: 12, fill: VIO }) + ax.body;
  if (o.mirror?.x !== undefined) b += line(ax.X(o.mirror.x), ax.Y(r.y[0]), ax.X(o.mirror.x), ax.Y(r.y[1]), ROSE, 2, '6 5');
  if (o.mirror?.y !== undefined) b += line(ax.X(r.x[0]), ax.Y(o.mirror.y), ax.X(r.x[1]), ax.Y(o.mirror.y), ROSE, 2, '6 5');
  if (o.mirror?.diag) { const lo = Math.max(r.x[0], r.y[0]), hi = Math.min(r.x[1], r.y[1]); b += line(ax.X(lo), ax.Y(lo), ax.X(hi), ax.Y(hi), ROSE, 2, '6 5'); }
  shapes.forEach((s, i) => {
    const col = s.color ?? (i ? SKY : AMB);
    const pp = s.pts.map(([x, y]) => [ax.X(x), ax.Y(y)] as Pt);
    b += fades(s.dash ? path(`M ${pp.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L ')} Z`, col, 2.4, `${col}14`, '6 4') : polygon(pp, col, `${col}22`, 2.6), 0.2 + i * 0.3);
    if (s.label) {
      const cx = pp.reduce((t, p) => t + p[0], 0) / pp.length, cy = pp.reduce((t, p) => t + p[1], 0) / pp.length;
      b += text(cx, cy + 5, s.label, { size: 12, fill: col });
    }
  });
  if (o.extra) b += o.extra(ax);
  return art(o.alt ?? 'Shapes drawn on a coordinate grid to show how a figure moves', b, o.caption);
}

// ── triangles and polygons with their parts named ──────────────────────────

/** Angle of the direction from `p` to `q` in degrees, y up. */
const heading = (p: Pt, q: Pt) => (Math.atan2(p[1] - q[1], q[0] - p[0]) * 180) / Math.PI;

/**
 * Any convex polygon with its angles marked inside the corners, its sides
 * labelled outside, and tick marks for equal sides. Side i runs from corner i
 * to corner i + 1. An angle label of "90" draws the square corner instead.
 */
export function polyFig(
  pts: Pt[],
  o: {
    title: string;
    caption: string;
    alt: string;
    names?: string[];
    angles?: string[];
    angleColors?: string[];
    sides?: string[];
    sideColors?: string[];
    ticks?: number[];
    color?: string;
    extra?: string;
  },
): SlideArt {
  const n = pts.length, col = o.color ?? AMB;
  const mx = pts.reduce((t, p) => t + p[0], 0) / n, my = pts.reduce((t, p) => t + p[1], 0) / n;
  let b = title(o.title) + polygon(pts, col, `${col}18`, 2.8);
  pts.forEach((p, i) => {
    const next = pts[(i + 1) % n], prev = pts[(i + n - 1) % n];
    const label = o.angles?.[i];
    if (label === '90') b += rightMark(p[0], p[1], heading(p, next), heading(p, prev), 12);
    else if (label) {
      let lo = heading(p, next), hi = heading(p, prev);
      if (((hi - lo) % 360 + 360) % 360 > 180) [lo, hi] = [hi, lo];
      if (hi < lo) hi += 360;
      const half = (hi - lo) / 2, c = o.angleColors?.[i] ?? ROSE;
      b += path(arcPath(p[0], p[1], 22, lo, hi), c, 2.4);
      const room = (label.length * 4 + 5) / Math.max(0.12, Math.sin(rad(Math.min(90, half))));
      const [lx, ly] = polar(p[0], p[1], lo + half, Math.min(100, Math.max(38, room + 4)));
      b += fades(text(lx, ly + 5, label, { size: 14, fill: c }), 0.4);
    }
    if (o.names?.[i]) {
      const d = Math.hypot(p[0] - mx, p[1] - my);
      b += text(p[0] + ((p[0] - mx) / d) * 15, p[1] + ((p[1] - my) / d) * 15 + 5, o.names[i], { size: 14 });
    }
    const ex = next[0] - p[0], ey = next[1] - p[1], len = Math.hypot(ex, ey);
    let nx = -ey / len, ny = ex / len;
    const cx = (p[0] + next[0]) / 2, cy = (p[1] + next[1]) / 2;
    if ((cx - mx) * nx + (cy - my) * ny < 0) [nx, ny] = [-nx, -ny];
    const t = o.ticks?.[i] ?? 0;
    for (let q = 0; q < t; q++) {
      const off = (q - (t - 1) / 2) * 5, tx = cx + (ex / len) * off, ty = cy + (ey / len) * off;
      b += line(tx - nx * 7, ty - ny * 7, tx + nx * 7, ty + ny * 7, ROSE, 2.2);
    }
    if (o.sides?.[i]) {
      const gap = t ? 16 : 12;
      b += text(cx + nx * gap, cy + ny * (gap + 2) + 5, o.sides[i], { size: 14, fill: o.sideColors?.[i] ?? SKY, anchor: Math.abs(nx) < 0.3 ? 'middle' : nx > 0 ? 'start' : 'end' });
    }
  });
  return art(o.alt, b + (o.extra ?? ''), o.caption);
}

/** A triangle standing on a level base, from its two base angles. Corners: A left, B right, C top. */
export function triPts(A: number, B: number, base = 240, y = 206, maxH = 150): Pt[] {
  const C = 180 - A - B;
  let c = base;
  const h = (c * Math.sin(rad(A)) * Math.sin(rad(B))) / Math.sin(rad(C));
  if (h > maxH) c *= maxH / h;
  const b = (c * Math.sin(rad(B))) / Math.sin(rad(C));
  // Center the whole shape, also when the top leans past the base.
  const apex = b * Math.cos(rad(A));
  const lo = Math.min(0, apex), hi = Math.max(c, apex);
  const x = W / 2 - (lo + hi) / 2;
  return [[x, y], [x + c, y], [x + apex, y - b * Math.sin(rad(A))]];
}

/** A line, a ray and a segment through the same two points. */
export function lineRaySegment(): SlideArt {
  let b = title('Same two points, three figures');
  const rows: [string, string, string, boolean, boolean][] = [
    ['line AB', 'no ends', SKY, true, true],
    ['ray AB', 'one end, at A', EMR, false, true],
    ['segment AB', 'two ends', AMB, false, false],
  ];
  rows.forEach(([name, note, c, left, right], i) => {
    const y = 74 + i * 66, xa = 190, xb = 310;
    const x1 = left ? 144 : xa, x2 = right ? 376 : xb;
    b += line(x1, y, x2, y, c, 3);
    if (left) b += head(xa, y, x1, y, c, 3, 11);
    if (right) b += head(xa, y, x2, y, c, 3, 11);
    b += dot(xa, y, 5.5, INK) + dot(xb, y, 5.5, INK);
    b += text(xa, y - 13, 'A', { size: 13 }) + text(xb, y - 13, 'B', { size: 13 });
    b += text(14, y - 1, name, { size: 15, fill: c, anchor: 'start' }) + text(14, y + 16, note, { size: 12, anchor: 'start' });
  });
  return art('A line through A and B with arrows both ways, a ray from A through B with one arrow, and a segment that stops at A and B', b, 'Arrows mean "goes on forever".');
}

/** Two angles that fill a corner beside two angles that fill a straight line. */
export function anglePairsFig(): SlideArt {
  const y = 190;
  let b = '';
  const pair = (vx: number, whole: number, at: number, len: number, a: string, c: string) => {
    const [ex, ey] = polar(vx, y, whole, len), [sx, sy] = polar(vx, y, at, len);
    const [ax, ay] = polar(vx, y, at / 2, 52), [cx, cy] = polar(vx, y, (at + whole) / 2, 52);
    return line(vx, y, vx + len, y, INK, 2.6) + line(vx, y, ex, ey, INK, 2.6) + line(vx, y, sx, sy, SKY, 2.6)
      + path(arcPath(vx, y, 26, 0, at), EMR, 2.6) + path(arcPath(vx, y, 32, at, whole), AMB, 2.6)
      + text(ax, ay + 5, a, { size: 14, fill: EMR }) + text(cx, cy + 5, c, { size: 14, fill: AMB }) + dot(vx, y, 4, INK);
  };
  b += pair(34, 90, 37, 116, '37°', '53°') + pair(284, 180, 65, 100, '65°', '115°');
  b += text(92, 40, 'Complementary', { size: 14, fill: VIO }) + text(284, 40, 'Supplementary', { size: 14, fill: VIO });
  b += text(92, 226, '37° + 53° = 90°', { size: 14, fill: ROSE }) + text(284, 226, '65° + 115° = 180°', { size: 14, fill: ROSE });
  return art('On the left, 37 and 53 degree angles fill a right angle. On the right, 65 and 115 degree angles fill a straight line.', b, 'A corner is 90°. A straight line is 180°.');
}

/** Squares drawn as a group inside the group of rectangles. */
export function squaresInRectangles(o: { title: string; caption: string }): SlideArt {
  let b = title(o.title);
  b += rect(30, 42, 340, 194, SKY, `${SKY}12`, 2.6, 26) + text(50, 68, 'all rectangles', { size: 14, fill: SKY, anchor: 'start' });
  b += rect(54, 92, 140, 124, EMR, `${EMR}1c`, 2.6, 20) + text(124, 114, 'squares', { size: 14, fill: EMR });
  b += rect(74, 136, 44, 44, EMR, `${EMR}44`, 2.4, 1) + rect(140, 146, 30, 30, EMR, `${EMR}44`, 2.4, 1);
  b += rect(230, 92, 110, 44, ROSE, `${ROSE}2c`, 2.4, 1) + text(285, 119, '2 by 5', { size: 13, fill: ROSE });
  b += text(285, 168, 'a rectangle,', { size: 13, fill: ROSE }) + text(285, 186, 'but not a square', { size: 13, fill: ROSE });
  return art('The group of squares drawn inside the larger group of rectangles, with a 2 by 5 rectangle outside the squares', b, o.caption);
}

/** A square beside a pushed-over square: same four sides, different angles. */
export function rhombusFig(): SlideArt {
  const s = 116, y = 196;
  const sq: Pt[] = [[34, y], [34 + s, y], [34 + s, y - s], [34, y - s]];
  const h = s * Math.sin(rad(60)), d = s * Math.cos(rad(60));
  const rh: Pt[] = [[204, y], [204 + s, y], [204 + s + d, y - h], [204 + d, y - h]];
  let b = title('Four equal sides, but not a square');
  const tick = (P: Pt[]) => P.map((p, i) => {
    const q = P[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const nx = (-(q[1] - p[1]) / l) * 7, ny = ((q[0] - p[0]) / l) * 7, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    return line(mx - nx, my - ny, mx + nx, my + ny, ROSE, 2.4);
  }).join('');
  b += polygon(sq, EMR, `${EMR}18`, 2.8) + polygon(rh, AMB, `${AMB}18`, 2.8) + tick(sq) + tick(rh);
  b += [[0, 0, 90], [1, 90, 180], [2, 180, 270], [3, 270, 360]].map(([i, a, c]) => rightMark(sq[i][0], sq[i][1], a, c, 11)).join('');
  b += path(arcPath(rh[0][0], rh[0][1], 22, 0, 60), SKY, 2.4) + path(arcPath(rh[1][0], rh[1][1], 18, 60, 180), VIO, 2.4);
  b += text(rh[0][0] + 38, y - 15, '60°', { size: 13, fill: SKY }) + text(rh[1][0] - 14, y - 27, '120°', { size: 13, fill: VIO });
  b += text(34 + s / 2, y + 26, 'square', { size: 14, fill: EMR }) + text(204 + s / 2, y + 26, 'rhombus', { size: 14, fill: AMB });
  return art('A square with four right angles beside a rhombus with the same side length and angles of 60 and 120 degrees', b, 'The rhombus fits the "if" but breaks the "then".');
}

/** Side, side, angle: the swinging side lands in two places. */
export function ssaFig(o: { title: string; caption: string; a: string; b: string; angle: string; two: [string, string] }): SlideArt {
  // A = 30°, b = 10, a = 6, drawn to scale.
  const k = 17, A: Pt = [56, 186];
  const C = polar(A[0], A[1], 30, 10 * k);
  const foot = C[0], half = Math.sqrt(36 - 25) * k;
  const B1: Pt = [foot - half, A[1]], B2: Pt = [foot + half, A[1]];
  let b = title(o.title);
  b += line(A[0], A[1], 372, A[1], INK, 2, '5 5');
  b += path(arcPath(C[0], C[1], 6 * k, heading(C, B1) - 8, heading(C, B2) + 8), INK, 1.6, 'none', '4 5', 0.6);
  b += polygon([A, B2, C], SKY, `${SKY}14`, 2.6) + polygon([A, B1, C], AMB, `${AMB}2a`, 2.8);
  b += path(arcPath(A[0], A[1], 28, 0, 30), ROSE, 2.6) + text(A[0] + 50, A[1] - 9, o.angle, { size: 13, fill: ROSE });
  b += text((A[0] + C[0]) / 2 - 10, (A[1] + C[1]) / 2 - 8, o.b, { size: 14, anchor: 'end' });
  b += text((C[0] + B1[0]) / 2 - 8, (C[1] + B1[1]) / 2 + 2, o.a, { size: 14, fill: AMB, anchor: 'end' }) + text((C[0] + B2[0]) / 2 + 9, (C[1] + B2[1]) / 2, o.a, { size: 14, fill: SKY, anchor: 'start' });
  b += dot(B1[0], B1[1], 5, AMB) + dot(B2[0], B2[1], 5, SKY) + dot(C[0], C[1], 4, INK) + dot(A[0], A[1], 4, INK);
  b += text(B1[0], B1[1] + 22, o.two[0], { size: 13, fill: AMB }) + text(B2[0], B2[1] + 22, o.two[1], { size: 13, fill: SKY });
  return art('One angle and two sides fixed: the second side swings and meets the base line in two places, giving a small and a large triangle', b, o.caption);
}

/** A triangle whose midsegment is half the base. */
export function midsegmentFig(base: string, mid: string): SlideArt {
  const A: Pt = [60, 212], B: Pt = [340, 212], C: Pt = [160, 52];
  const m = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const P = m(A, C), Q = m(B, C);
  const tick = (p: Pt, q: Pt, n: number) => {
    const [x, y] = m(p, q), l = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / l, uy = (q[1] - p[1]) / l;
    let t = '';
    for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * 5; t += line(x + ux * off - uy * 7, y + uy * off + ux * 7, x + ux * off + uy * 7, y + uy * off - ux * 7, SKY, 2.2); }
    return t;
  };
  let b = title('The midsegment is half the third side');
  b += polygon([A, B, C], AMB, `${AMB}18`, 2.8) + line(P[0], P[1], Q[0], Q[1], ROSE, 3.4);
  b += tick(A, P, 1) + tick(P, C, 1) + tick(B, Q, 2) + tick(Q, C, 2) + dot(P[0], P[1], 5, ROSE) + dot(Q[0], Q[1], 5, ROSE);
  b += text((P[0] + Q[0]) / 2, P[1] + 20, mid, { size: 14, fill: ROSE }) + text(200, 234, base, { size: 14, fill: AMB });
  return art('A triangle with a segment joining the midpoints of two sides, parallel to the base and half as long', b, 'It joins two midpoints and runs parallel to the base.');
}

/** Sides 4 and 6 swung down onto a base of 11: they do not meet. */
export function tooShortFig(): SlideArt {
  const k = 28, y = 184, x0 = 46, x1 = x0 + 11 * k;
  const L = polar(x0, y, 34, 4 * k), R = polar(x1, y, 180 - 24, 6 * k);
  let b = title('4 and 6 cannot reach across 11');
  b += path(arcPath(x0, y, 4 * k, 0, 60), AMB, 1.8, 'none', '4 5') + path(arcPath(x1, y, 6 * k, 130, 180), SKY, 1.8, 'none', '4 5');
  b += line(x0, y, x1, y, INK, 3) + line(x0, y, L[0], L[1], AMB, 4) + line(x1, y, R[0], R[1], SKY, 4);
  b += line(x0 + 4 * k, y, x0 + 5 * k, y, ROSE, 6) + text(x0 + 4.5 * k, y + 19, 'gap of 1', { size: 13, fill: ROSE });
  b += text((x0 + L[0]) / 2 - 10, (y + L[1]) / 2 - 6, '4', { size: 15, fill: AMB }) + text((x1 + R[0]) / 2 + 8, (y + R[1]) / 2 - 8, '6', { size: 15, fill: SKY });
  b += brace(x0, x1, y + 32, '11', INK, 14);
  return art('A base of 11 with sides of 4 and 6 hinged at its ends. Swung down flat, they leave a gap of 1.', b, 'Even lying flat, 4 + 6 = 10 is 1 short.');
}

/** The 3-4-5 triangle with a square built on each side. */
export function squaresOnSides(): SlideArt {
  const u = 19, ox = 166, oy = 152;
  const P = (x: number, y: number): Pt => [ox + x * u, oy - y * u];
  const cells = (o0: Pt, e: Pt, f: Pt, n: number, c: string) => {
    let t = polygon([P(o0[0], o0[1]), P(o0[0] + e[0] * n, o0[1] + e[1] * n), P(o0[0] + (e[0] + f[0]) * n, o0[1] + (e[1] + f[1]) * n), P(o0[0] + f[0] * n, o0[1] + f[1] * n)], c, `${c}22`, 2.6);
    for (let i = 1; i < n; i++) {
      const g = (a: Pt, d: Pt) => { const [p, q] = [P(o0[0] + a[0] * i, o0[1] + a[1] * i), P(o0[0] + a[0] * i + d[0] * n, o0[1] + a[1] * i + d[1] * n)]; return line(p[0], p[1], q[0], q[1], c, 1, undefined, 0.45); };
      t += g(e, f) + g(f, e);
    }
    return t;
  };
  let b = cells([0, 0], [0, 1], [-1, 0], 3, SKY) + cells([0, 0], [1, 0], [0, -1], 4, EMR) + cells([4, 0], [-0.8, 0.6], [0.6, 0.8], 5, VIO);
  b += polygon([P(0, 0), P(4, 0), P(0, 3)], AMB, `${AMB}55`, 3) + rightMark(ox, oy, 0, 90, 10);
  const put = (x: number, y: number, s: string, c: string) => { const [px, py] = P(x, y); return text(px, py + 5, s, { size: 17, fill: c }); };
  b += put(-1.5, 1.5, '9', SKY) + put(2, -2, '16', EMR) + put(3.5, 3.5, '25', VIO);
  b += text(20, 34, '3² = 9', { size: 14, fill: SKY, anchor: 'start' }) + text(20, 204, '4² = 16', { size: 14, fill: EMR, anchor: 'start' }) + text(310, 204, '5² = 25', { size: 14, fill: VIO, anchor: 'start' });
  return art('A 3-4-5 right triangle with a square on each side. The squares hold 9, 16 and 25 unit squares.', b, 'The two small squares hold as much as the big one: 9 + 16 = 25.');
}

/** The parallelogram family as a diamond: two routes down to the square. */
export function quadFamily(): SlideArt {
  let b = title('Each arrow adds a property');
  const par = (x: number, y: number, w: number, h: number, lean: number, c: string) => polygon([[x - w / 2 - lean / 2, y + h / 2], [x + w / 2 - lean / 2, y + h / 2], [x + w / 2 + lean / 2, y - h / 2], [x - w / 2 + lean / 2, y - h / 2]], c, `${c}22`, 2.6);
  b += par(200, 58, 74, 32, 22, SKY) + text(200, 92, 'parallelogram', { size: 14, fill: SKY });
  b += par(78, 136, 74, 34, 0, AMB) + text(78, 172, 'rectangle', { size: 14, fill: AMB });
  b += polygon([[322, 113], [354, 136], [322, 159], [290, 136]], EMR, `${EMR}22`, 2.6) + text(322, 177, 'rhombus', { size: 14, fill: EMR });
  b += par(200, 210, 38, 38, 0, ROSE) + text(200, 246, 'square', { size: 14, fill: ROSE });
  b += arrow(142, 84, 112, 112, INK, 2.2) + arrow(258, 84, 288, 112, INK, 2.2) + arrow(118, 180, 172, 204, INK, 2.2) + arrow(282, 182, 228, 204, INK, 2.2);
  b += text(70, 88, '4 right angles', { size: 12.5 }) + text(332, 88, '4 equal sides', { size: 12.5 });
  b += text(80, 206, '4 equal sides', { size: 12.5 }) + text(326, 206, '4 right angles', { size: 12.5 });
  return art('A parallelogram at the top. Adding four right angles gives a rectangle, adding four equal sides gives a rhombus, and having both gives a square.', b, 'A square is both a rectangle and a rhombus.');
}

/** A box drawn to its true proportions, with length, depth and height on their own edges. */
export function boxFig(l: number, w: number, h: number, o: { title: string; caption: string; alt: string; labels: [string, string, string]; layers?: boolean; inside?: string }): SlideArt {
  // Depth is drawn at 45° and shortened, the usual way to sketch a box.
  const d = 0.55, k = Math.min(250 / (l + w * d * 0.8), 158 / (h + w * d * 0.6));
  const dx = w * d * 0.8 * k, dy = w * d * 0.6 * k, bw = l * k, bh = h * k;
  const x = (W - bw - dx) / 2, y = 48 + dy;
  let b = title(o.title);
  b += line(x + dx, y - dy, x + dx, y - dy + bh, AMB, 1.6, '4 4', 0.6) + line(x + dx, y - dy + bh, x + dx + bw, y - dy + bh, AMB, 1.6, '4 4', 0.6) + line(x, y + bh, x + dx, y - dy + bh, AMB, 1.6, '4 4', 0.6);
  b += polygon([[x, y], [x + bw, y], [x + bw, y + bh], [x, y + bh]], AMB, `${AMB}1e`, 2.6);
  b += polygon([[x, y], [x + dx, y - dy], [x + dx + bw, y - dy], [x + bw, y]], AMB, `${AMB}12`, 2.6);
  b += polygon([[x + bw, y], [x + dx + bw, y - dy], [x + dx + bw, y - dy + bh], [x + bw, y + bh]], AMB, `${AMB}2c`, 2.6);
  if (o.layers) {
    b += polygon([[x, y + bh - k], [x + bw, y + bh - k], [x + bw + dx, y + bh - k - dy], [x + bw + dx, y + bh - dy], [x + bw, y + bh], [x, y + bh]], ROSE, `${ROSE}44`, 2);
    for (let i = 1; i < h; i++) b += path(`M ${x.toFixed(1)} ${(y + bh - i * k).toFixed(1)} h ${bw.toFixed(1)} l ${dx.toFixed(1)} ${(-dy).toFixed(1)}`, ROSE, 1.5);
    b += text(x - 10, y + bh - k / 2 + 5, 'one layer', { size: 13, fill: ROSE, anchor: 'end' });
  }
  if (o.inside) b += text(x + bw / 2, y + bh / 2 + 5, o.inside, { size: 15, fill: VIO });
  b += text(x + bw / 2, y + bh + 20, o.labels[0], { size: 14, fill: SKY });
  b += text(x + bw + dx / 2 + 8, y + bh - dy / 2 + 14, o.labels[1], { size: 14, fill: EMR, anchor: 'start' });
  b += text(x + bw + dx + 10, y - dy + bh / 2 + 5, o.labels[2], { size: 14, fill: VIO, anchor: 'start' });
  return art(o.alt, b, o.caption);
}

/** The net of a 4 by 3 by 5 box, drawn to scale. */
export function netFig(): SlideArt {
  const u = 14.5, l = 4 * u, w = 3 * u, h = 5 * u;
  const x = (W - 2 * (l + w)) / 2, y = 44 + w;
  let b = title('The net of a 4 × 3 × 5 box');
  const face = (fx: number, fy: number, fw: number, fh: number, c: string, s: string, area: string) =>
    rect(fx, fy, fw, fh, c, `${c}26`, 2.4, 1) + text(fx + fw / 2, fy + fh / 2 - 2, s, { size: 12.5, fill: c }) + text(fx + fw / 2, fy + fh / 2 + 14, area, { size: 13, fill: INK });
  b += face(x, y, w, h, EMR, '3 × 5', '15') + face(x + w, y, l, h, AMB, '4 × 5', '20') + face(x + w + l, y, w, h, EMR, '3 × 5', '15') + face(x + 2 * w + l, y, l, h, AMB, '4 × 5', '20');
  b += face(x + w, y - w, l, w, SKY, '4 × 3', '12') + face(x + w, y + h, l, w, SKY, '4 × 3', '12');
  b += text(W / 2, 238, '2(12 + 20 + 15) = 94', { size: 15, fill: VIO });
  return art('The net of a 4 by 3 by 5 box: six rectangles in three matching pairs with areas 12, 20 and 15', b, 'Matching colors are matching faces.');
}

/** A unit cube beside a cube with every edge doubled. */
export function doubledCube(): SlideArt {
  const cube = (x: number, y: number, n: number, k: number, c: string) => {
    const s = n * k, dx = s * 0.42, dy = s * 0.32;
    let t = polygon([[x, y], [x + s, y], [x + s, y - s], [x, y - s]], c, `${c}22`, 2.6) + polygon([[x, y - s], [x + dx, y - s - dy], [x + s + dx, y - s - dy], [x + s, y - s]], c, `${c}14`, 2.6) + polygon([[x + s, y], [x + s + dx, y - dy], [x + s + dx, y - s - dy], [x + s, y - s]], c, `${c}34`, 2.6);
    for (let i = 1; i < n; i++) {
      const q = i / n;
      t += line(x + s * q, y, x + s * q, y - s, c, 1.6) + line(x, y - s * q, x + s, y - s * q, c, 1.6);
      t += line(x + s * q, y - s, x + s * q + dx, y - s - dy, c, 1.6) + line(x + dx * q, y - s - dy * q, x + s + dx * q, y - s - dy * q, c, 1.6);
      t += line(x + s + dx * q, y - dy * q, x + s + dx * q, y - s - dy * q, c, 1.6) + line(x + s, y - s * q, x + s + dx, y - s * q - dy, c, 1.6);
    }
    return t;
  };
  let b = title('Double every edge');
  b += cube(58, 178, 1, 52, SKY) + arrow(158, 150, 186, 150, INK, 2.4) + text(172, 138, '× 2', { size: 14 }) + cube(214, 178, 2, 52, AMB);
  b += text(84, 202, 'edge 1', { size: 14, fill: SKY }) + text(84, 222, 'face 1', { size: 13 }) + text(84, 240, 'volume 1', { size: 13 });
  b += text(266, 202, 'edge 2', { size: 14, fill: AMB }) + text(266, 222, 'face 2 × 2 = 4', { size: 13 }) + text(266, 240, 'volume 2 × 2 × 2 = 8', { size: 13 });
  return art('A 1 by 1 by 1 cube beside a 2 by 2 by 2 cube that is made of 8 of them', b, 'Each face is 4 times as big. The cube holds 8 times as much.');
}

/** A pyramid inside the box with the same base and height. */
export function pyramidInBox(): SlideArt {
  const x = 118, y = 208, s = 118, dx = 54, dy = 38, h = 128;
  let b = title('Same base, same height');
  const T: Pt = [x + (s + dx) / 2, y - dy / 2 - h];
  const base: Pt[] = [[x, y], [x + s, y], [x + s + dx, y - dy], [x + dx, y - dy]];
  const up = (p: Pt): Pt => [p[0], p[1] - h];
  b += polygon(base, SKY, `${SKY}22`, 2.2) + polygon(base.map(up), SKY, 'none', 2.2);
  base.forEach((p) => { b += line(p[0], p[1], p[0], p[1] - h, SKY, 2.2, '5 4'); });
  b += polygon([base[0], base[1], T], AMB, `${AMB}44`, 2.8) + polygon([base[1], base[2], T], AMB, `${AMB}66`, 2.8);
  b += text(x + s / 2, y + 20, 'base area B', { size: 14, fill: SKY }) + text(x + s + dx + 12, y - dy - h / 2 + 5, 'height h', { size: 14, fill: SKY, anchor: 'start' });
  b += text(x - 14, y - h + 6, 'box: Bh', { size: 14, fill: SKY, anchor: 'end' }) + text(x - 14, y - h + 30, 'pyramid: ⅓Bh', { size: 14, fill: AMB, anchor: 'end' });
  return art('A pyramid standing inside the box that has the same base and height', b, 'The box holds as much as three of these pyramids.');
}

/** A cylinder with its radius and height marked and one thin layer shaded. */
export function cylinderFig(r: string, h: string): SlideArt {
  const cx = 200, top = 66, bot = 206, rx = 46, ry = 13;
  const oval = (y: number, c: string, fill: string, dash?: string) => path(`M ${cx - rx} ${y} A ${rx} ${ry} 0 0 1 ${cx + rx} ${y} A ${rx} ${ry} 0 0 1 ${cx - rx} ${y} Z`, c, 2.6, fill, dash);
  let b = title('A stack of circles');
  b += path(`M ${cx - rx} ${bot} L ${cx - rx} ${bot - 14} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot - 14} L ${cx + rx} ${bot} A ${rx} ${ry} 0 0 1 ${cx - rx} ${bot} Z`, ROSE, 2, `${ROSE}44`);
  b += oval(top, AMB, `${AMB}22`) + line(cx - rx, top, cx - rx, bot, AMB, 2.6) + line(cx + rx, top, cx + rx, bot, AMB, 2.6);
  b += path(`M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot}`, AMB, 2.6) + path(`M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 1 ${cx + rx} ${bot}`, AMB, 1.6, 'none', '4 4');
  b += dot(cx, top, 4, INK) + line(cx, top, cx + rx, top, SKY, 3) + text(cx + rx / 2, top - 20, r, { size: 14, fill: SKY });
  b += line(cx + rx + 18, top, cx + rx + 18, bot, EMR, 2) + line(cx + rx + 12, top, cx + rx + 24, top, EMR, 2) + line(cx + rx + 12, bot, cx + rx + 24, bot, EMR, 2) + text(cx + rx + 30, (top + bot) / 2 + 5, h, { size: 14, fill: EMR, anchor: 'start' });
  b += text(cx - rx - 12, bot - 2, 'one layer', { size: 13, fill: ROSE, anchor: 'end' });
  return art(`A cylinder with ${r} and ${h}, and one thin circular layer shaded at the bottom`, b, 'Area of one circle, times the height.');
}

/** An equilateral triangle of side 2 cut down the middle. */
export function halfEquilateral(): SlideArt {
  const A: Pt = [106, 214], B: Pt = [294, 214], C: Pt = [200, 51], D: Pt = [200, 214];
  let b = polygon([A, D, C], AMB, `${AMB}30`, 3) + polygon([D, B, C], INK, 'none', 1.8);
  b += line(200, 214, 200, 51, EMR, 3) + rightMark(200, 214, 90, 180, 12);
  b += path(arcPath(A[0], A[1], 24, 0, 60), ROSE, 2.4) + text(A[0] + 38, A[1] - 13, '60°', { size: 13, fill: ROSE });
  b += path(arcPath(C[0], C[1], 32, 240, 270), ROSE, 2.4) + text(C[0] - 16, C[1] + 66, '30°', { size: 13, fill: ROSE });
  b += text(142, 126, '2', { size: 15, fill: VIO, anchor: 'end' }) + text(153, 234, '1', { size: 15, fill: SKY }) + text(247, 234, '1', { size: 15 }) + text(210, 140, '√3', { size: 15, fill: EMR, anchor: 'start' }) + text(258, 126, '2', { size: 15, anchor: 'start' });
  b += text(W / 2, 24, 'Half of an equilateral triangle', { size: 12, fill: VIO });
  return art('An equilateral triangle with sides of 2 cut in half. The left half is a 30-60-90 triangle with sides 1, square root of 3, and 2.', b, 'Short leg 1, long leg √3, hypotenuse 2.');
}

// ── angles on the unit circle ───────────────────────────────────────────────

const CX = 200, CY = 131, CR = 95;
const NUMERAL = ['I', 'II', 'III', 'IV'];
/** Center of each quadrant's corner label, outside the circle. */
const CORNER: Pt[] = [[322, 34], [78, 34], [78, 238], [322, 238]];

const circleAxes = (r = CR) => circle(CX, CY, r, INK, 'none', 1.8, '4 5') + arrow(CX - r - 22, CY, CX + r + 22, CY, INK, 1.6) + arrow(CX, CY + r + 18, CX, CY - r - 18, INK, 1.6);

/** An arc with an arrowhead, so the direction of the turn shows. */
function turnArc(r: number, to: number, c: string): string {
  const step = to > 0 ? -14 : 14;
  const [hx, hy] = polar(CX, CY, to, r), [tx, ty] = polar(CX, CY, to + step, r);
  return path(arcPath(CX, CY, r, 0, to), c, 2.6) + head(tx, ty, hx, hy, c, 2.6, 8);
}

/**
 * An angle in standard position on the unit circle. The turn has an arrowhead,
 * labels keep off the axes and the ray, and the reference angle, the triangle's
 * legs, the quadrant numbers or the arc itself can be picked out.
 */
export function angleCircle(
  deg: number,
  o: {
    label: string;
    caption: string;
    alt?: string;
    point?: string;
    legs?: [string, string];
    ref?: string;
    quads?: boolean;
    arc?: string;
    radius?: string;
  },
): SlideArt {
  const [px, py] = polar(CX, CY, deg, CR);
  const x = px - CX, up = CY - py;
  const norm = ((deg % 360) + 360) % 360;
  let b = '';
  if (o.quads) NUMERAL.forEach((q, i) => {
    const on = Math.floor(norm / 90) === i && norm % 90 !== 0;
    b += text(CORNER[i][0], CORNER[i][1], q, { size: on ? 20 : 15, fill: on ? EMR : INK });
  });
  b += circleAxes();
  const r = o.legs || o.ref ? 20 : 28;
  if (o.ref) {
    const base = norm < 90 ? 0 : norm < 270 ? 180 : 360;
    const [a1, a2] = [Math.min(base, norm), Math.max(base, norm)];
    const s = polar(CX, CY, a1, 46);
    b += `<path d="M ${CX} ${CY} L ${s[0].toFixed(1)} ${s[1].toFixed(1)} ${arcPath(CX, CY, 46, a1, a2).replace(/^M [^A]*/, '')} Z" fill="${EMR}40" stroke="${EMR}" stroke-width="2.4"/>`;
    const wide = Math.abs(norm - base) >= 40;
    const [lx, ly] = polar(CX, CY, (norm + base) / 2, wide ? 33 : 66);
    b += text(lx, ly + 5, o.ref, { size: 13, fill: EMR });
  }
  if (o.arc) {
    b += path(arcPath(CX, CY, CR, 0, deg), EMR, 5);
    const [ax, ay] = polar(CX, CY, deg / 2, CR + 12);
    b += text(ax, ay, o.arc, { size: 13, fill: EMR, anchor: 'start' });
  }
  if (o.legs) {
    b += line(CX, CY, px, CY, EMR, 3.2) + line(px, CY, px, py, SKY, 2.8, '5 4');
    b += text(CX + x * 0.6, CY + (up > 0 ? 18 : -9), o.legs[0], { size: 13, fill: EMR });
    const mid = CY - up / 2, edge = Math.sqrt(CR * CR - (up / 2) ** 2);
    const w = o.legs[1].length * 7.2, side = x >= 0 ? 1 : -1;
    const lx = edge - Math.abs(x) > w + 8 ? px + side * 6 : CX + side * (edge + 7);
    b += text(lx, mid + 5, o.legs[1], { size: 13, fill: SKY, anchor: side > 0 ? 'start' : 'end' });
  }
  b += line(CX, CY, px, py, AMB, 3.2) + turnArc(r, deg, ROSE) + dot(CX, CY, 3.5, INK) + dot(px, py, 5.5, AMB);
  if (o.radius) { const [rx, ry] = polar(CX, CY, deg, CR * 0.62); b += text(rx - 10, ry - 4, o.radius, { size: 13, fill: AMB, anchor: 'end' }); }
  // The angle's own label: as near the middle of the turn as it can sit clear of every line.
  const w = o.label.length * 3.9 + 4, h = 8;
  const hits = (cx: number, cy: number, clear: boolean) => {
    const boxX = (v: number) => Math.abs(v - cx) < w, boxY = (v: number) => Math.abs(v - cy) < h;
    if (boxX(CX) || boxY(CY)) return true;
    // Clear of the turn's own arc and arrowhead as well.
    if (clear && Math.hypot(Math.max(0, Math.abs(cx - CX) - w), Math.max(0, Math.abs(cy - CY) - h)) < r + 5) return true;
    for (let t = 0; t <= 1; t += 0.04) if (boxX(CX + x * t) && boxY(CY - up * t)) return true;
    // Past the vertical leg it would sit on that leg's own name.
    if (o.legs?.[1] && Math.sign(cx - CX) === Math.sign(x) && Math.abs(cx - CX) > Math.abs(x)) return true;
    return Boolean(o.legs && boxX(px) && cy > Math.min(py, CY) && cy < Math.max(py, CY));
  };
  let best: Pt | undefined, score = 1e9;
  // In a narrow triangle there is no room clear of the turn, so then only keep off the lines.
  for (const clear of [true, false]) if (!best) for (let a = 4; a <= Math.abs(deg) - 4; a += 2) for (const rr of [r + 18, r + 24, r + 30, r + 38, r + 48, r + 58]) {
    const at = deg > 0 ? a : -a, p = polar(CX, CY, at, rr);
    const inRef = o.ref && Math.abs(norm - (((at % 360) + 360) % 360)) < 60 && Math.floor(norm / 90) === Math.floor((((at % 360) + 360) % 360) / 90);
    const s = Math.abs(a - Math.abs(deg) / 2) + (rr - r) * 0.8 + (inRef ? 500 : 0);
    if (s < score && !hits(p[0], p[1], clear)) { best = p; score = s; }
  }
  const [lx, ly] = best ?? polar(CX, CY, deg / 2, r + 34);
  b += text(lx, ly + 5, o.label, { size: 14, fill: ROSE });
  if (o.point) {
    const right = norm < 90 || norm > 270 || norm === 90;
    b += text(px + (right ? 10 : -10), py + (norm > 180 ? 18 : -9), o.point, { size: 13, fill: AMB, anchor: right ? 'start' : 'end' });
  }
  return art(o.alt ?? `A circle centered at the origin with an angle of ${o.label} drawn from the positive x-axis`, b, o.caption);
}

/** The four quadrants with the angles that bound them, and one line of text in each. */
export function quadrantFig(o: { title: string; caption: string; alt: string; lines: [string, string, string, string]; notes?: [string, string, string, string] }): SlideArt {
  const cx = 200, cy = 136;
  let b = title(o.title);
  const C = [EMR, SKY, AMB, ROSE];
  ([[1, -1], [-1, -1], [-1, 1], [1, 1]] as Pt[]).forEach(([sx, sy], i) => {
    b += `<rect x="${sx > 0 ? cx + 3 : cx - 153}" y="${sy > 0 ? cy + 3 : cy - 91}" width="150" height="88" rx="8" fill="${C[i]}1c"/>`;
    const x = cx + sx * 80, y = cy + sy * 47;
    b += text(x, y - (o.notes ? 14 : 5), NUMERAL[i], { size: 17, fill: C[i] }) + text(x, y + (o.notes ? 7 : 17), o.lines[i], { size: 14 });
    if (o.notes) b += text(x, y + 26, o.notes[i], { size: 13 });
  });
  b += arrow(cx - 158, cy, cx + 160, cy, INK, 2) + arrow(cx, cy + 94, cx, cy - 96, INK, 2);
  b += text(cx + 166, cy + 5, '0°', { size: 13, fill: VIO, anchor: 'start' }) + text(cx - 164, cy + 5, '180°', { size: 13, fill: VIO, anchor: 'end' });
  b += text(cx + 8, cy - 94, '90°', { size: 13, fill: VIO, anchor: 'start' }) + text(cx, cy + 112, '270°', { size: 13, fill: VIO });
  return art(o.alt, b, o.caption);
}

/** The four points where the unit circle meets the axes. */
export function axisPoints(): SlideArt {
  let b = circleAxes();
  const P: [number, string, string, Pt, 'start' | 'middle' | 'end'][] = [
    [0, '(1, 0)', '0°', [12, -10], 'start'], [90, '(0, 1)', '90°', [12, -8], 'start'],
    [180, '(−1, 0)', '180°', [-12, -10], 'end'], [270, '(0, −1)', '270°', [12, 18], 'start'],
  ];
  const C = [EMR, SKY, AMB, ROSE];
  P.forEach(([a, p, d, off, anchor], i) => {
    const [x, y] = polar(CX, CY, a, CR);
    b += dot(x, y, 6, C[i]) + text(x + off[0], y + off[1], p, { size: 14, fill: C[i], anchor });
    const inner: Pt = a === 0 ? [x - 24, y - 8] : a === 180 ? [x + 26, y - 8] : a === 90 ? [x - 22, y + 22] : [x - 24, y - 12];
    b += text(inner[0], inner[1], d, { size: 13 });
  });
  return art('The unit circle with its four axis points: (1, 0) at 0 degrees, (0, 1) at 90, (−1, 0) at 180 and (0, −1) at 270', b, 'First number: cosine. Second number: sine.');
}

/** 30°, 390° and −330° ending on the same ray. */
export function coterminalFig(): SlideArt {
  const cx = 268, cy = 138;
  const pol = (a: number, r: number) => polar(cx, cy, a, r);
  const spiral = (to: number, r0: number, r1: number, c: string) => {
    const n = Math.ceil(Math.abs(to) / 6);
    const P = Array.from({ length: n + 1 }, (_, i) => pol((to * i) / n, r0 + ((r1 - r0) * i) / n));
    const [q, e] = [P[n - 2], P[n]];
    return path('M ' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L '), c, 2.8) + head(q[0], q[1], e[0], e[1], c, 2.8, 9);
  };
  let b = title('Three turns, one ending side');
  b += arrow(cx - 112, cy, cx + 118, cy, INK, 1.6) + arrow(cx, cy + 104, cx, cy - 104, INK, 1.6);
  const e = pol(30, 122);
  b += line(cx, cy, e[0], e[1], AMB, 3.6);
  b += spiral(30, 26, 26, ROSE) + spiral(390, 40, 60, SKY) + spiral(-330, 84, 84, EMR);
  ([['30°', 'a small turn', ROSE], ['390°', '30° + 360°', SKY], ['−330°', '30° − 360°', EMR]] as const).forEach(([a, n, c], i) => {
    b += text(14, 72 + i * 58, a, { size: 18, fill: c, anchor: 'start' }) + text(14, 91 + i * 58, n, { size: 13, anchor: 'start' });
  });
  return art('Angles of 30, 390 and negative 330 degrees all ending on the same ray', b, 'A full turn brings you back to the same side.');
}

/** Two points of the unit circle that share a height, or share an x-value. */
export function twinPoints(o: {
  axis: 'y' | 'x';
  ref: number;
  refLabel: string;
  points: [string, string];
  level: string;
  title: string;
  caption: string;
  alt: string;
  colors?: [string, string];
  noRef?: boolean;
}): SlideArt {
  const cy = 142, r = 90;
  const angles = o.axis === 'y' ? [o.ref, 180 - o.ref] : [o.ref, -o.ref];
  const P = angles.map((a) => polar(CX, cy, a, r));
  const c = o.colors ?? [ROSE, ROSE];
  let b = title(o.title) + circle(CX, cy, r, INK, 'none', 1.8, '4 5') + arrow(CX - r - 22, cy, CX + r + 22, cy, INK, 1.6) + arrow(CX, cy + r + 14, CX, cy - r - 14, INK, 1.6);
  if (o.axis === 'y') b += line(CX - r - 42, P[0][1], CX + r + 42, P[0][1], SKY, 2.2, '6 5') + text(CX + r + 46, P[0][1] + 5, o.level, { size: 13, fill: SKY, anchor: 'start' });
  else b += line(P[0][0], cy - r - 6, P[0][0], cy + r + 6, SKY, 2.2, '6 5') + (P[0][0] < CX ? text(P[0][0] - 7, cy - 9, o.level, { size: 13, fill: SKY, anchor: 'end' }) : text(P[0][0] + 8, cy - r + 4, o.level, { size: 13, fill: SKY, anchor: 'start' }));
  P.forEach((p, i) => {
    b += line(CX, cy, p[0], p[1], AMB, 2.8);
    if (!o.noRef) {
      const [a1, a2] = o.axis === 'y' ? (i ? [180 - o.ref, 180] : [0, o.ref]) : i ? [-o.ref, 0] : [0, o.ref];
      b += path(arcPath(CX, cy, 34, a1, a2), EMR, 3);
      const [lx, ly] = polar(CX, cy, (a1 + a2) / 2, 52);
      b += text(lx, ly + 5, o.refLabel, { size: 13, fill: EMR });
    }
    b += dot(p[0], p[1], 6, c[i]);
    const s = p[0] >= CX ? 1 : -1;
    b += text(p[0] + s * 10, p[1] + (p[1] > cy ? 20 : -10), o.points[i], { size: 14, fill: c[i], anchor: s > 0 ? 'start' : 'end' });
  });
  return art(o.alt, b, o.caption);
}

// ── waves ───────────────────────────────────────────────────────────────────

/** A two-headed arrow with a label beside it, for measuring on a graph. */
export function span(x1: number, y1: number, x2: number, y2: number, label: string, c: string, side: 'left' | 'right' | 'above' | 'below'): string {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const [tx, ty, anchor] = side === 'left' ? [mx - 7, my + 5, 'end'] as const : side === 'right' ? [mx + 7, my + 5, 'start'] as const : side === 'above' ? [mx, my - 8, 'middle'] as const : [mx, my + 17, 'middle'] as const;
  return arrow(x1, y1, x2, y2, c, 2.4) + head(x2, y2, x1, y1, c, 2.4) + text(tx, ty, label, { size: 13, fill: c, anchor });
}

/**
 * Curves on axes with the names in a row above the plot and the x-axis numbers
 * below it, so neither sits on a curve.
 */
export function waveGraph(
  curves: { f: (x: number) => number; label?: string; color: string; dash?: string }[],
  o: {
    range: Range;
    yTicks?: number[];
    xTicks?: number[];
    xTickText: (v: number) => string;
    title: string;
    caption: string;
    alt: string;
    vAsymptotes?: number[];
    midline?: { at: number; label: string };
    points?: { x: number; y: number; label?: string; color?: string; below?: boolean }[];
    extra?: (ax: Axes) => string;
  },
): SlideArt {
  const r = o.range;
  const ints = (lo: number, hi: number) => Array.from({ length: Math.floor(hi) - Math.ceil(lo) + 1 }, (_, i) => Math.ceil(lo) + i);
  const xs = o.xTicks ?? ints(r.x[0], r.x[1]);
  const named = curves.filter((c) => c.label);
  const ax = axes(r, { ticks: { x: xs, y: o.yTicks ?? ints(r.y[0], r.y[1]) }, grid: true, pad: named.length ? 60 : 44, xLabel: 'x', yLabel: 'y', tickText: (v, axis) => (axis === 'x' ? '' : v < 0 ? `−${-v}` : String(v)) });
  let b = title(o.title) + ax.body;
  for (const v of xs) b += text(ax.X(v), ax.Y(r.y[0]) + 18, o.xTickText(v), { size: 12.5 });
  const widths = named.map((c) => c.label!.length * 7.4 + 24);
  let x = (W - widths.reduce((a, w) => a + w, 0)) / 2;
  named.forEach((c, i) => {
    b += line(x, 38, x + 16, 38, c.color, 3, c.dash ? '5 4' : undefined) + text(x + 20, 43, c.label!, { size: 13, fill: c.color, anchor: 'start' });
    x += widths[i] + 8;
  });
  for (const a of o.vAsymptotes ?? []) b += line(ax.X(a), ax.Y(r.y[0]), ax.X(a), ax.Y(r.y[1]), ROSE, 2.2, '6 5');
  if (o.midline) b += line(ax.X(r.x[0]), ax.Y(o.midline.at), ax.X(r.x[1]), ax.Y(o.midline.at), ROSE, 2.2, '6 5') + text(ax.X(r.x[1]), ax.Y(o.midline.at) - 7, o.midline.label, { size: 13, fill: ROSE, anchor: 'end' });
  curves.forEach((c, i) => { b += draws(ax.curve(c.f, c.color, 3, c.dash), 900, 0.1 * i); });
  for (const p of o.points ?? []) {
    const c = p.color ?? ROSE;
    b += dot(ax.X(p.x), ax.Y(p.y), 5.5, c);
    if (p.label) b += text(ax.X(p.x), ax.Y(p.y) + (p.below ? 20 : -11), p.label, { size: 13, fill: c });
  }
  if (o.extra) b += o.extra(ax);
  return art(o.alt, b, o.caption);
}
