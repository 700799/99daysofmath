import type { SlideArt, SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, art, axes, dot, fades, line, numberLine, path, polygon, rect, rightMark, text } from '../slideArt';

// ── drawings to scale ──────────────────────────────────────────────────────
// Every figure below takes its sizes in the units of the problem, so a 5 is
// drawn five times as long as a 1 and a cube looks like a cube.

type Pt = [number, number];
interface Words { title?: string; caption?: string; alt: string; note?: string }
const words = (o: Words, noteY = 246) =>
  (o.title ? text(W / 2, 26, o.title, { size: 14, fill: VIO }) : '') + (o.note ? text(W / 2, noteY, o.note, { size: 15, fill: VIO }) : '');

/** A triangle to scale, its height dashed with a square corner at the foot. */
function tri(
  base: number,
  height: number,
  o: Words & { apex: number; b?: string; h?: string; box?: string; slant?: string; halves?: boolean },
): SlideArt {
  const s = Math.min(270 / base, (o.note ? 128 : 140) / height);
  const x0 = (W - base * s) / 2, x1 = x0 + base * s, yB = o.note ? 194 : 204, yT = yB - height * s;
  const px = x0 + base * s * o.apex;
  let b = words(o);
  if (o.box) {
    b += rect(x0, yT, x1 - x0, yB - yT, SKY, `${SKY}2e`, 2, 0);
    b += text(x0 - 6, yT + 16, 'left', { size: 12, fill: SKY, anchor: 'end' }) + text(x0 - 6, yT + 31, 'over', { size: 12, fill: SKY, anchor: 'end' });
    b += text(x1 + 6, yT + 16, 'left', { size: 12, fill: SKY, anchor: 'start' }) + text(x1 + 6, yT + 31, 'over', { size: 12, fill: SKY, anchor: 'start' });
    b += text(W / 2, yT - 9, o.box, { size: 13, fill: SKY });
  }
  b += fades(polygon([[x0, yB], [x1, yB], [px, yT]], AMB, `${AMB}4d`, 2.8), 0.15);
  if (o.slant) {
    const right = o.apex > 0.5;
    b += line(px, yT, right ? x0 : x1, yB, ROSE, 3.4);
    b += text((px + (right ? x0 : x1)) / 2 + (right ? -12 : 12), (yT + yB) / 2 - 8, o.slant, { size: 13, fill: ROSE, anchor: right ? 'end' : 'start' });
  }
  b += line(px, yT, px, yB, EMR, 2.6, '6 5');
  const toRight = o.apex <= 0.5;
  b += rightMark(px, yB, toRight ? 0 : 180, 90, 11);
  b += text(px + (toRight ? 10 : -10), yB - Math.max(22, (yB - yT) * 0.3), o.h ?? `height ${height}`, { size: 14, fill: EMR, anchor: toRight ? 'start' : 'end' });
  b += text(W / 2, yB + 22, o.b ?? `base ${base}`, { size: 14, fill: AMB });
  return art(o.alt, b, o.caption);
}

interface Side { from: Pt; to: Pt; label: string; on: 'n' | 's' | 'e' | 'w'; color?: string }
interface Piece { pts: Pt[]; color?: string; label?: string; at?: Pt; hole?: boolean; minus?: Pt[] }

/** A flat figure built from pieces, in problem units with y going up. */
function figure(
  pieces: Piece[],
  o: Words & { sides?: Side[]; grid?: boolean; cuts?: [Pt, Pt][]; maxW?: number },
): SlideArt {
  const all = pieces.flatMap((p) => p.pts);
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const [ax, bx, ay, by] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const s = Math.min((o.maxW ?? 270) / (bx - ax), (o.note ? 142 : 150) / (by - ay));
  const ox = (W - (bx - ax) * s) / 2, oy = (o.note ? 124 : 132) + ((by - ay) * s) / 2;
  const X = (v: number) => ox + (v - ax) * s, Y = (v: number) => oy - (v - ay) * s;
  let b = words(o);
  pieces.forEach((p, i) => {
    const col = p.color ?? AMB;
    const q = p.pts.map(([x, y]) => [X(x), Y(y)] as Pt);
    const ring = (r: Pt[]) => r.map(([x, y], k) => `${k ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z';
    // a cutout is traced the other way round, so the fill leaves it empty
    const cut = p.minus ? ' ' + ring(p.minus.map(([x, y]) => [X(x), Y(y)] as Pt).reverse()) : '';
    b += p.hole ? path(ring(q), col, 2.6, 'none', '6 5') : fades(path(ring(q) + cut, col, 2.6, `${col}38`), 0.15 + i * 0.12);
  });
  if (o.grid) {
    for (const p of pieces) {
      if (p.hole) continue;
      const px = p.pts.map((t) => t[0]), py = p.pts.map((t) => t[1]);
      for (let x = Math.min(...px) + 1; x < Math.max(...px); x++) b += line(X(x), Y(Math.min(...py)), X(x), Y(Math.max(...py)), p.color ?? AMB, 1, undefined, 0.4);
      for (let y = Math.min(...py) + 1; y < Math.max(...py); y++) b += line(X(Math.min(...px)), Y(y), X(Math.max(...px)), Y(y), p.color ?? AMB, 1, undefined, 0.4);
    }
  }
  for (const [p, q] of o.cuts ?? []) b += line(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), ROSE, 2.6, '6 5');
  for (const p of pieces) {
    if (!p.label) continue;
    const c: Pt = p.at ?? [(Math.min(...p.pts.map((t) => t[0])) + Math.max(...p.pts.map((t) => t[0]))) / 2, (Math.min(...p.pts.map((t) => t[1])) + Math.max(...p.pts.map((t) => t[1]))) / 2];
    b += text(X(c[0]), Y(c[1]) + 5, p.label, { size: 14, fill: p.color ?? AMB });
  }
  for (const t of o.sides ?? []) {
    const mx = (X(t.from[0]) + X(t.to[0])) / 2, my = (Y(t.from[1]) + Y(t.to[1])) / 2;
    const [dx, dy, anchor] = { n: [0, -8, 'middle'], s: [0, 19, 'middle'], e: [9, 5, 'start'], w: [-9, 5, 'end'] }[t.on] as [number, number, 'start' | 'middle' | 'end'];
    b += text(mx + dx, my + dy, t.label, { size: 14, fill: t.color ?? INK, anchor });
  }
  return art(o.alt, b, o.caption);
}
const box4 = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** A box to scale: length along the front, width going back, height up. */
function box3(
  l: number,
  w: number,
  h: number,
  o: Words & { names?: [string, string, string]; cubes?: boolean; layer?: boolean; ghost?: number; faces?: { front?: string; top?: string; side?: string }; only?: 'front' | 'top' | 'side' },
): SlideArt {
  const kx = 0.46, ky = 0.34;
  const tall = Math.max(h, o.ghost ?? 0);
  const u = Math.min(230 / (l + w * kx), (o.note ? 146 : 158) / (tall + w * ky));
  const dx = w * u * kx, dy = -w * u * ky;
  const x = (W - l * u - dx) / 2, yB = (o.note ? 122 : 130) + (tall * u - dy) / 2, y = yB - h * u;
  const L = l * u, R = x + L;
  let b = words(o);
  const face = (pts: Pt[], col: string, id: 'front' | 'top' | 'side', d: number) => fades(polygon(pts, col, `${col}${o.only && o.only !== id ? '12' : o.only ? '66' : '2e'}`, 2.6), d);
  if (o.ghost) {
    const g = yB - o.ghost * u;
    b += path(`M ${x} ${y} L ${x} ${g} L ${x + dx} ${g + dy} L ${R + dx} ${g + dy} L ${R + dx} ${y + dy} M ${x} ${g} L ${R} ${g} L ${R + dx} ${g + dy} M ${R} ${g} L ${R} ${y}`, INK, 1.6, 'none', '4 5', 0.55);
  }
  b += face([[x, y], [R, y], [R, yB], [x, yB]], AMB, 'front', 0.15);
  b += face([[x, y], [x + dx, y + dy], [R + dx, y + dy], [R, y]], SKY, 'top', 0.3);
  b += face([[R, y], [R + dx, y + dy], [R + dx, yB + dy], [R, yB]], EMR, 'side', 0.45);
  if (o.layer) {
    b += fades(polygon([[x, yB - u], [R, yB - u], [R + dx, yB - u + dy], [R + dx, yB + dy], [R, yB], [x, yB]], ROSE, `${ROSE}40`, 2.4), 0.6);
  }
  if (o.cubes) {
    for (let i = 1; i < l; i++) b += line(x + i * u, y, x + i * u, yB, AMB, 1.2, undefined, 0.6) + line(x + i * u, y, x + i * u + dx, y + dy, SKY, 1.2, undefined, 0.6);
    for (let j = 1; j < h; j++) b += line(x, yB - j * u, R, yB - j * u, AMB, 1.2, undefined, 0.6) + line(R, yB - j * u, R + dx, yB - j * u + dy, EMR, 1.2, undefined, 0.6);
    for (let k = 1; k < w; k++) {
      const [ex, ey] = [(dx * k) / w, (dy * k) / w];
      b += line(x + ex, y + ey, R + ex, y + ey, SKY, 1.2, undefined, 0.6) + line(R + ex, y + ey, R + ex, yB + ey, EMR, 1.2, undefined, 0.6);
    }
  }
  const [nl, nw, nh] = o.names ?? [`${l}`, `${w}`, `${h}`];
  b += text(x + L / 2, yB + 19, nl, { size: 14, fill: AMB });
  b += text(R + dx / 2 + 8, yB + dy / 2 + 14, nw, { size: 14, fill: SKY, anchor: 'start' });
  b += text(x - 9, (y + yB) / 2 + 5, nh, { size: 14, fill: EMR, anchor: 'end' });
  if (o.faces?.front) b += text(x + L / 2, (y + yB) / 2 + 5, o.faces.front, { size: 14, fill: AMB });
  if (o.faces?.top) b += text(x + (L + dx) / 2, y + dy / 2 + 5, o.faces.top, { size: 14, fill: SKY });
  if (o.faces?.side) b += text(R + dx / 2, (y + yB + dy) / 2 + 5, o.faces.side, { size: 14, fill: EMR });
  return art(o.alt, b, o.caption);
}

/** The net of an l × w × h box, every face to scale. Matching faces share a colour. */
function net(
  l: number,
  w: number,
  h: number,
  names: { top: string; bottom: string; left: string; right: string; front: string; back: string },
  o: Words,
): SlideArt {
  const s = Math.min(330 / (2 * l + 2 * w), (o.note ? 184 : 200) / (h + 2 * w));
  const x0 = (W - (2 * l + 2 * w) * s) / 2, y0 = 38 + ((o.note ? 190 : 208) - (h + 2 * w) * s) / 2;
  const [fx, fy] = [x0 + w * s, y0 + w * s];
  const cell = (x: number, y: number, cw: number, ch: number, t: string, col: string, d: number) =>
    fades(rect(x, y, cw * s, ch * s, col, `${col}38`, 2.4, 2), d) + text(x + (cw * s) / 2, y + (ch * s) / 2 + 5, t, { size: Math.min(14, (cw * s) / (t.length * 0.6)), fill: col });
  let b = words(o, 250);
  b += cell(fx, y0, l, w, names.top, SKY, 0.15);
  b += cell(x0, fy, w, h, names.left, EMR, 0.25);
  b += cell(fx, fy, l, h, names.front, AMB, 0.35);
  b += cell(fx + l * s, fy, w, h, names.right, EMR, 0.45);
  b += cell(fx + (l + w) * s, fy, l, h, names.back, AMB, 0.55);
  b += cell(fx, fy + h * s, l, w, names.bottom, SKY, 0.65);
  return art(o.alt, b, o.caption);
}

/** Points on a grid, each label on the side that is clear of the shape. */
function grid(
  pts: { p: Pt; label?: string; on?: 'n' | 's' | 'e' | 'w'; color?: string }[],
  o: Words & {
    x: Pt; y: Pt; shape?: boolean; join?: boolean;
    /** Axis numbers to leave off, where an edge of the shape runs over them. */
    quiet?: number[];
    sides?: { from: Pt; to: Pt; label: string; on: 'n' | 's' | 'e' | 'w'; color?: string; dash?: boolean }[];
  },
): SlideArt {
  const seq = (lo: number, hi: number) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const ax = axes({ x: o.x, y: o.y }, { ticks: { x: seq(...o.x), y: seq(...o.y) }, grid: true, pad: 42, tickText: (v) => (o.quiet?.includes(v) ? '' : `${v}`.replace('-', '−')) });
  const at = ([x, y]: Pt): Pt => [ax.X(x), ax.Y(y)];
  let b = (o.title ? text(W / 2, 18, o.title, { size: 14, fill: VIO }) : '') + ax.body;
  if (o.shape) b += fades(polygon(pts.map((q) => at(q.p)), AMB, `${AMB}2e`, 2.8), 0.3);
  else if (o.join) b += line(...at(pts[0].p), ...at(pts[1].p), AMB, 3);
  const D = { n: [0, -11, 'middle'], s: [0, 21, 'middle'], e: [11, 5, 'start'], w: [-11, 5, 'end'] } as const;
  for (const t of o.sides ?? []) {
    const [p, q] = [at(t.from), at(t.to)];
    b += line(...p, ...q, t.color ?? ROSE, 4, t.dash ? '6 6' : undefined);
    const [dx, dy, anchor] = D[t.on];
    b += text((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, t.label, { size: 14, fill: t.color ?? ROSE, anchor });
  }
  pts.forEach((q, i) => {
    const [px, py] = at(q.p);
    b += fades(dot(px, py, 5.5, q.color ?? AMB), 0.15 + i * 0.1);
    if (q.label) {
      const [dx, dy, anchor] = D[q.on ?? 'n'];
      b += text(px + dx, py + dy, q.label, { size: 13, fill: q.color ?? AMB, anchor });
    }
  });
  return art(o.alt, b, o.caption);
}

/** A square and a cube side by side: what each kind of answer counts. */
function squareAndCube(o: Words & { left: string; right: string; leftSub: string; rightSub: string }): SlideArt {
  let b = words(o);
  b += fades(rect(52, 84, 84, 84, SKY, `${SKY}38`, 2.8, 2), 0.15);
  b += text(94, 188, '1', { size: 14, fill: SKY }) + text(42, 131, '1', { size: 14, fill: SKY, anchor: 'end' });
  const [x, y, s, dx, dy] = [246, 90, 78, 36, -26];
  b += fades(polygon([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], EMR, `${EMR}38`, 2.8), 0.3);
  b += fades(polygon([[x, y], [x + dx, y + dy], [x + s + dx, y + dy], [x + s, y]], EMR, `${EMR}22`, 2.4), 0.35);
  b += fades(polygon([[x + s, y], [x + s + dx, y + dy], [x + s + dx, y + s + dy], [x + s, y + s]], EMR, `${EMR}22`, 2.4), 0.4);
  b += text(x + s / 2, 188, '1', { size: 14, fill: EMR }) + text(x - 10, 134, '1', { size: 14, fill: EMR, anchor: 'end' }) + text(x + s + 24, 166, '1', { size: 14, fill: EMR, anchor: 'start' });
  b += text(94, 60, o.left, { size: 15, fill: SKY }) + text(300, 52, o.right, { size: 15, fill: EMR });
  b += text(94, 214, o.leftSub, { size: 13, fill: SKY }) + text(300, 214, o.rightSub, { size: 13, fill: EMR });
  return art(o.alt, b, o.caption);
}

/** Plain, square and cubic units: one length, two lengths, three lengths. */
function unitLadder(o: Words): SlideArt {
  let b = words(o);
  b += line(24, 152, 88, 152, ROSE, 4) + line(24, 144, 24, 160, ROSE, 3) + line(88, 144, 88, 160, ROSE, 3);
  b += fades(rect(150, 88, 64, 64, SKY, `${SKY}38`, 2.8, 2), 0.2);
  const [x, y, s, dx, dy] = [282, 88, 64, 30, -22];
  b += fades(polygon([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], EMR, `${EMR}38`, 2.8), 0.35);
  b += fades(polygon([[x, y], [x + dx, y + dy], [x + s + dx, y + dy], [x + s, y]], EMR, `${EMR}22`, 2.4), 0.4);
  b += fades(polygon([[x + s, y], [x + s + dx, y + dy], [x + s + dx, y + s + dy], [x + s, y + s]], EMR, `${EMR}22`, 2.4), 0.45);
  for (const [cx, unit, what, n, col] of [[56, 'cm', 'length', 'one edge', ROSE], [182, 'cm²', 'area', 'two edges', SKY], [322, 'cm³', 'volume', 'three edges', EMR]] as [number, string, string, string, string][]) {
    b += text(cx, 182, unit, { size: 17, fill: col }) + text(cx, 204, what, { size: 14, fill: col }) + text(cx, 224, n, { size: 13, fill: col });
  }
  return art(o.alt, b, o.caption);
}

// 6.G — Geometry. 12–14 slides per lesson, ~3 short sentences each,
// written for a 10–12-year-old: objective → concepts → simplest-to-fuller
// examples → pro tip → trap(s) → summary.
export const G_SLIDES: SlideBank = {
  '6.G-1': [
    {
      kind: 'objective',
      head: 'Area: pick the right formula',
      body: 'Today you will find the area of rectangles and triangles, and use them to handle parallelograms and trapezoids too. The trick is knowing which formula to grab — and never forgetting the ½.',
      art: figure([{ pts: box4(0, 0, 5, 3), color: SKY, label: 'b × h' }, { pts: box4(6.5, 0, 5, 3), color: SKY, hole: true }, { pts: [[6.5, 0], [11.5, 0], [8.5, 3]], color: AMB, label: '½ × b × h', at: [8.8, 0.8] }], { maxW: 330, sides: [{ from: [0, 0], to: [5, 0], label: 'base b', on: 's', color: EMR }, { from: [6.5, 0], to: [11.5, 0], label: 'base b', on: 's', color: EMR }, { from: [0, 0], to: [0, 3], label: 'h', on: 'w', color: EMR }], title: 'Same base, same height, half the area', caption: 'A rectangle fills the whole box. A triangle fills half of it.', alt: 'A rectangle with base b and height h marked b times h, beside a triangle in the same size box marked one half times b times h' }),
    },
    {
      kind: 'concept',
      head: 'Area counts unit squares',
      body: 'Area asks: how many 1-by-1 squares cover this shape? A rectangle answers that fast: area = length × width. A 7-by-3 rectangle holds 7 squares in each of 3 rows.',
      why: 'Multiplication is repeated addition. Every row of the rectangle holds the same number of squares, so 7 + 7 + 7 = 21 is the same as 7 × 3. Counting row by row and multiplying always agree, which is why the shortcut is allowed.',
      formula: { tex: 'A_{\\text{rect}} = b \\times h', note: 'Rows of squares. Multiplying is just a faster way to count them.', parts: [{ sym: 'b', means: 'how many squares fit along the base', tone: 'accent' }, { sym: 'h', means: 'how many rows of squares stack up', tone: 'ok' }] },
      art: figure([{ pts: box4(0, 0, 7, 2) }, { pts: box4(0, 2, 7, 1), color: ROSE }], { grid: true, sides: [{ from: [0, 0], to: [7, 0], label: '7 across', on: 's', color: EMR }, { from: [0, 0], to: [0, 3], label: '3 rows', on: 'w', color: SKY }, { from: [7, 2], to: [7, 3], label: '7', on: 'e', color: ROSE }, { from: [7, 1], to: [7, 2], label: '7', on: 'e', color: AMB }, { from: [7, 0], to: [7, 1], label: '7', on: 'e', color: AMB }], title: 'Every row holds 7 squares', note: '7 + 7 + 7 = 21 squares', caption: 'Three rows of seven. You could count all 21, but multiplying is the shortcut.', alt: 'A rectangle of unit squares, 7 across and 3 rows, with one row of 7 highlighted' }),
    },
    {
      kind: 'concept',
      head: 'A triangle is half a rectangle',
      body: 'Draw a rectangle around a triangle and the triangle fills exactly HALF of it. That\'s why triangle area = ½ × base × height. Same numbers as a rectangle, then cut in half.',
      why: 'The height cuts the triangle into two pieces. Each leftover corner is exactly the same size as the piece of triangle beside it. So the leftovers and the triangle are equal, and two equal parts make up the whole box. That makes the triangle half.',
      formula: { tex: 'A_{\\text{tri}} = \\tfrac{1}{2} b h', note: 'The triangle fills exactly half the rectangle drawn around it.', parts: [{ sym: 'bh', means: 'the whole rectangle the triangle sits inside', tone: 'accent' }, { sym: '\\tfrac{1}{2}', means: 'because the triangle is half of that box', tone: 'warn' }] },
      art: tri(8, 5, { apex: 0.42, b: 'base b', h: 'height h', box: 'the whole box: b × h', caption: 'The two blue leftovers together are exactly as big as the triangle. That is the reason for the ½.', alt: 'A triangle inside the rectangle with the same base and height, with the two leftover corners shaded a different colour' }),
    },
    {
      kind: 'concept',
      head: 'Height stands straight up',
      body: 'The height is NOT a slanted side. It must meet the base at a right angle — perpendicular, like a flagpole on flat ground. On a tilted triangle, the height can even be a dashed line drawn inside or outside.',
      why: 'Area measures how many rows of squares stack up above the base. Rows stack straight up, so only the straight-up distance counts them. A slanted side is a longer, tilted path, so using it would count more rows than are really there.',
      formula: { tex: 'h \\perp b', note: 'Height is the perpendicular distance, never the slanted edge.', parts: [{ sym: '\\perp', means: 'meets the base at a right angle', tone: 'accent' }, { sym: '\\text{slant}', means: 'is longer than h and never goes in the formula', tone: 'bad' }] },
      art: tri(8, 5, { apex: 0.12, slant: 'not the height', title: 'A square corner with the base', caption: 'However much the triangle leans, the height is the straight-up distance.', alt: 'A leaning triangle with base 8, a dashed height of 5 meeting the base at a square corner, and the slanted side marked not the height' }),
    },
    {
      kind: 'example',
      head: 'Rectangle 7 by 3',
      body: 'A rectangle is 7 units long and 3 units wide. How many unit squares does it take to cover it, and which formula gets you there?',
      steps: { steps: [
        { tex: 'A = b \\times h', text: 'Pick the rectangle formula. Area counts the unit squares that cover a shape, and rows times columns gives that count quickly.' },
        { tex: 'A = 7 \\times 3', text: 'Put in 7 for the base and 3 for the height. Both lengths use the same unit, so they can be multiplied directly.' },
        { tex: '7 \\times 3 = 21', text: 'Multiply. This matches counting three rows of seven squares, since 7 + 7 + 7 is also 21. The unit is square units.' },
      ], answer: '21\\text{ square units}' },
      art: figure([{ pts: box4(0, 0, 7, 3) }], { grid: true, sides: [{ from: [0, 0], to: [7, 0], label: '7', on: 's', color: EMR }, { from: [0, 0], to: [0, 3], label: '3', on: 'w', color: SKY }], note: 'A = 7 × 3 = 21', alt: 'A 7 by 3 rectangle divided into 21 unit squares' }),
    },
    {
      kind: 'example',
      head: 'Triangle: base 8, height 5',
      body: 'A triangle has base 8 and height 5. Which formula do you use, and how can you keep the half from making the arithmetic messy?',
      steps: { steps: [
        { tex: 'A = \\tfrac{1}{2} b h', text: 'Start with the triangle formula. The half is there because a triangle fills only half of the rectangle drawn around it.' },
        { tex: 'A = \\tfrac{1}{2}(8)(5)', text: 'Substitute the base 8 and the height 5. The height is the straight-up distance, which is the number given as 5.' },
        { tex: '\\tfrac{1}{2}(8) = 4', text: 'Take half of 8 first. Multiplication can be done in any order, and halving the even number avoids a fraction.' },
        { tex: '4 \\times 5 = 20', text: 'Multiply the 4 by the height 5. The result is half of the 8 by 5 rectangle, which would have area 40.' },
      ], answer: '20\\text{ square units}' },
      art: tri(8, 5, { apex: 0.35, note: 'A = ½ × 8 × 5 = 20', alt: 'A triangle with base 8 and a dashed height of 5, area 20' }),
    },
    {
      kind: 'example',
      head: 'Triangle: base 10, height 4',
      body: 'A triangle has base 10 and height 4. Find its area, and decide whether to halve first or multiply first.',
      steps: { steps: [
        { tex: 'A = \\tfrac{1}{2}(10)(4)', text: 'Put the base and height into the triangle formula. The half comes along because a triangle is half of its box.' },
        { tex: '10 \\times 4 = 40', text: 'Multiply the two lengths first. That gives the area of the whole rectangle around the triangle, a 10 by 4 box.' },
        { tex: '\\tfrac{1}{2}(40) = 20', text: 'Now take half of the box. The triangle fills exactly half of the rectangle, so the area is 20.' },
      ], answer: '20\\text{ square units}' },
      art: tri(10, 4, { apex: 0.6, box: 'box: 10 × 4 = 40', note: 'triangle: half of 40 = 20', alt: 'A triangle with base 10 and height 4 inside a 10 by 4 rectangle, filling half of it' }),
    },
    {
      kind: 'example',
      head: 'Parallelogram: base 8, height 5',
      body: 'A parallelogram has base 8 and a straight-up height of 5. Its other two sides slant. Does it need a half like a triangle does?',
      steps: { steps: [
        { tex: '\\text{cut and slide}', text: 'Cut a right triangle off one slanted end and slide it to the other end. The pieces now make a rectangle, and no area was lost.' },
        { tex: 'A = b \\times h', text: 'The rectangle has the same base and height as the parallelogram, so the area is base times height. There is no half to take.' },
        { tex: '8 \\times 5 = 40', text: 'Multiply the base 8 by the height 5. Use the straight-up height, never the slanted side, because rows of squares stack straight up.' },
      ], answer: '40\\text{ square units}' },
      art: figure([{ pts: [[2, 0], [8, 0], [10, 5], [2, 5]] }, { pts: [[0, 0], [2, 0], [2, 5]], color: ROSE, label: 'cut', at: [1.35, 0.7] }, { pts: [[8, 0], [10, 0], [10, 5]], color: ROSE, hole: true, label: 'slide', at: [9.2, 0.7] }], { sides: [{ from: [0, 0], to: [8, 0], label: 'base 8', on: 's', color: AMB }, { from: [2, 0], to: [2, 5], label: 'height 5', on: 'e', color: EMR }], title: 'Move the end piece: a rectangle', note: 'A = 8 × 5 = 40', alt: 'A parallelogram with base 8 and height 5. The triangle cut from the left end slides to the right end to make a rectangle' }),
    },
    {
      kind: 'example',
      head: 'Trapezoid: sides 4 and 8, height 5',
      body: 'A trapezoid has parallel sides 4 and 8, and the straight-up distance between them is 5. Which width do you use, 4 or 8?',
      steps: { steps: [
        { tex: 'A = \\tfrac{1}{2}(b_1 + b_2)h', text: 'Use neither one alone. The shape is 4 wide at one end and 8 wide at the other, so use the average of the two widths.' },
        { tex: '\\tfrac{1}{2}(4 + 8) = 6', text: 'Find the average by adding the two parallel sides and taking half. The trapezoid covers the same space as a rectangle that is 6 wide.' },
        { tex: '6 \\times 5 = 30', text: 'Multiply the average width by the height. The height is the straight-up distance between the parallel sides, which is 5.' },
      ], answer: '30\\text{ square units}' },
      art: figure([{ pts: [[0, 0], [8, 0], [6, 5], [2, 5]] }], { cuts: [[[2, 0], [2, 5]]], sides: [{ from: [0, 0], to: [8, 0], label: '8', on: 's', color: AMB }, { from: [2, 5], to: [6, 5], label: '4', on: 'n', color: AMB }, { from: [2, 0], to: [2, 5], label: 'height 5', on: 'e', color: ROSE }], note: 'average width 6, so 6 × 5 = 30', alt: 'A trapezoid with parallel sides 8 and 4 and a dashed height of 5' }),
    },
    {
      kind: 'example',
      head: 'Odd numbers? Halve the easy one',
      body: 'A triangle has base 7 and height 6. Neither number is easy to halve at first glance. Which one should you halve?',
      steps: { steps: [
        { tex: 'A = \\tfrac{1}{2}(7)(6)', text: 'Write the triangle formula with the numbers in place. The half can be applied to either the base or the height.' },
        { tex: '\\tfrac{1}{2}(6) = 3', text: 'Halve the even number, 6. Half of 7 would be 3.5, which is messier, and the final product is the same either way.' },
        { tex: '7 \\times 3 = 21', text: 'Multiply the untouched base 7 by the halved height 3. Check: 7 × 6 = 42, and half of 42 is also 21.' },
      ], answer: '21\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Another way: box it in',
      body: 'Find the area of a triangle with base 6 and height 4 without using the half-formula. Draw the rectangle around it instead.',
      steps: { steps: [
        { tex: '6 \\times 4 = 24', text: 'Draw the rectangle that just fits around the triangle, with the same base and height, and find its area first.' },
        { tex: '\\text{triangle} = \\tfrac{1}{2}\\,\\text{box}', text: 'The triangle fills exactly half of that box, because the leftover corner pieces fit together to equal the triangle.' },
        { tex: '24 \\div 2 = 12', text: 'Divide the box area by 2 to get the triangle. Dividing by 2 and multiplying by one-half are the same thing.' },
        { tex: '\\tfrac{1}{2}(6)(4) = 12', text: 'Check with the formula. Both routes agree, so the formula is really just the box method written in shorthand.' },
      ], answer: '12\\text{ square units}' },
      table: { head: ['shape', 'the box around it', 'area'], rows: [['rectangle', 'is the box', 'b × h'], ['triangle', 'fills half the box', '½ × b × h']], mark: 1, note: 'Draw the box first and the one-half stops being something to remember.' },
    },
    { kind: 'protip', head: 'Halve whichever number is even', body: 'For ½ × base × height, you can take half of the base OR the height — pick the even one so you avoid fractions. ½ × 7 × 6 is easiest as 7 × 3. The answer comes out the same either way.' },
    {
      kind: 'trap',
      head: 'Trap: forgetting the ½',
      body: 'Base 8, height 5 does NOT give area 40 for a triangle — that\'s the rectangle\'s area. A triangle is only HALF of that box: 20. The moment you see the word triangle, write the ½ down first.',
      art: figure([{ pts: [[0, 0], [8, 0], [8, 5]], color: EMR, label: 'triangle: 20', at: [5.6, 1.4] }, { pts: [[0, 0], [8, 5], [0, 5]], color: ROSE, label: 'extra: 20', at: [2.4, 3.6] }], { sides: [{ from: [0, 0], to: [8, 0], label: '8', on: 's' }, { from: [0, 0], to: [0, 5], label: '5', on: 'w' }], title: '8 × 5 = 40 counts both halves', caption: 'Forgetting the ½ gives the whole rectangle, double the real answer.', alt: 'An 8 by 5 rectangle cut along its diagonal into the triangle, area 20, and an extra half, area 20' }),
    },
    {
      kind: 'trap',
      head: 'Trap: using the slanted side',
      body: 'Some triangles show three numbers, and kids grab the slanted side as the height. The height must be perpendicular to the base — it makes a square corner. If a side leans, it\'s not the height.',
      art: tri(10, 4, { apex: 0.72, slant: 'not this side', title: 'The slanted edge is not the height', caption: 'The slanted side is longer than the height. Only the dashed line goes in the formula.', alt: 'A triangle with base 10 and dashed height 4, with the long slanted side marked not this side' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: find the height',
      body: 'A triangle has area 24 square units and base 8. What is its height? Work backwards from the area formula.',
      steps: { steps: [
        { tex: '24 = \\tfrac{1}{2}(8)\\,h', text: 'Write the area formula with the known numbers in place. The height is the only unknown, so call it h.' },
        { tex: '24 = 4h', text: 'Simplify the right side. Half of 8 is 4, so the equation says that 4 times the height equals 24.' },
        { tex: 'h = 24 \\div 4 = 6', text: 'Divide both sides by 4 to undo the multiplication. Division is the opposite of multiplying, so it frees h.' },
        { tex: '\\tfrac{1}{2}(8)(6) = 24', text: 'Check by putting 6 back in. Half of 8 is 4 and 4 times 6 is 24, which matches the given area.' },
      ], answer: 'h = 6' },
    },
    {
      kind: 'summary',
      head: 'Pick the shape, then the formula',
      body: 'Rectangle or parallelogram: base × height. Triangle: half of that. Trapezoid: average the two parallel sides, then × height. The height always stands straight up. Write the ½ FIRST for triangles and you\'ll never lose it.',
      compare: { cols: [{ title: 'Rectangle', tex: 'A = bh', lines: ['Two lengths, multiplied', 'No halving'], tone: 'ok' }, { title: 'Triangle', tex: 'A = \\tfrac{1}{2}bh', lines: ['Same two lengths', 'Then halve it'], tone: 'accent' }], note: 'The height must be at a right angle to the base in both.' },
    },
  ],
  '6.G-2': [
    {
      kind: 'objective',
      head: 'Shapes on the grid',
      body: 'Today you will find side lengths of polygons using their coordinates. No ruler needed — just subtraction! Then you\'ll use those lengths to find perimeter and area.',
      art: grid([{ p: [1, 1], label: 'A', on: 'w' }, { p: [7, 1], label: 'B', on: 'e' }, { p: [7, 5], label: 'C', on: 'e' }, { p: [1, 5], label: 'D', on: 'w' }], { shape: true, x: [0, 8], y: [0, 6], sides: [{ from: [1, 1], to: [7, 1], label: '6 long', on: 'n' }, { from: [1, 1], to: [1, 5], label: '4 tall', on: 'e', color: SKY }], title: 'Four corners make a rectangle', caption: 'Plot the corners, join them in order, and read the lengths off the grid.', alt: 'A rectangle on a grid with corners A at (1, 1), B at (7, 1), C at (7, 5) and D at (1, 5), 6 long and 4 tall' }),
    },
    {
      kind: 'concept',
      head: 'Plot the corners in order',
      body: 'A polygon on the grid is given by its vertices — the corner points. Plot them in the order listed and connect the dots. Going in order keeps the sides from crossing.',
      why: 'The pair (x, y) is a set of directions from the origin: walk across x steps, then up or down y steps. The order matters because (2, 5) and (5, 2) are different places. Joining corners in the listed order traces the edges as the problem intends.',
      formula: { tex: '(x,\\ y) = (\\text{across},\\ \\text{up})', note: 'Across first, then up. Swap them and you land somewhere else entirely.', parts: [{ sym: 'x', means: 'how far across from the origin', tone: 'accent' }, { sym: 'y', means: 'how far up or down from the origin', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Same x? It\'s a vertical side',
      body: 'If two points share the same x-value, like (2, 1) and (2, 6), the side goes straight up and down. Its length is the difference of the y-values: 6 − 1 = 5. You\'re just counting the steps up.',
      why: 'Two points with the same x sit on one vertical line, so no sideways movement separates them. The only distance between them is how far apart their heights are. That gap on the number line of y-values is found by subtracting.',
      formula: { tex: 'x_1 = x_2 \\implies \\text{length} = |y_2 - y_1|', note: 'Matching x means the side runs straight up and down.', parts: [{ sym: 'x_1 = x_2', means: 'both points sit on the same vertical line', tone: 'accent' }, { sym: '|y_2 - y_1|', means: 'all the distance lives in the y-values', tone: 'ok' }] },
      art: grid([{ p: [2, 1], label: '(2, 1)', on: 'w', color: SKY }, { p: [2, 6], label: '(2, 6)', on: 'w', color: SKY }], { x: [0, 8], y: [0, 7], sides: [{ from: [2, 1], to: [2, 6], label: '5 steps up', on: 'e' }], title: 'Matching x means straight up', caption: 'Both points have x = 2, so only the y-values change: 6 − 1 = 5.', alt: 'The points (2, 1) and (2, 6) joined by a vertical segment 5 units long' }),
    },
    {
      kind: 'concept',
      head: 'Same y? It\'s a horizontal side',
      body: 'If two points share the same y-value, like (1, 3) and (7, 3), the side runs left to right. Its length is the difference of the x-values: 7 − 1 = 6. Count the steps across.',
      why: 'Two points with the same y sit at one height, so nothing separates them up or down. The only distance between them is how far apart they are across. That gap on the x-values is found by subtracting the smaller from the larger.',
      art: grid([{ p: [1, 3], label: '(1, 3)', color: SKY }, { p: [7, 3], label: '(7, 3)', color: SKY }], { x: [0, 8], y: [0, 6], sides: [{ from: [1, 3], to: [7, 3], label: '6 steps across', on: 's' }], title: 'Matching y means straight across', caption: 'Both points have y = 3, so only the x-values change: 7 − 1 = 6.', alt: 'The points (1, 3) and (7, 3) joined by a horizontal segment 6 units long' }),
    },
    {
      kind: 'concept',
      head: 'Lengths feed the formulas',
      body: 'Once you know the side lengths, the grid disappears and it\'s a normal shape problem. Width × height gives a rectangle\'s area. Adding all the sides gives the perimeter.',
      why: 'Area and perimeter only care about how long the sides are, not where the shape sits on the plane. So after the grid hands you the lengths, a 6-by-3 rectangle is the same problem anywhere. Slide it around and its area and perimeter never change.',
      formula: { tex: '\\text{length} = |x_2 - x_1| \\ \\text{or}\\ |y_2 - y_1|', note: 'Whichever coordinate matches, subtract the other pair.', parts: [{ sym: '|\\ |', means: 'absolute value, because a length is never negative', tone: 'accent' }, { sym: '\\text{matching pair}', means: 'tells you which subtraction to do', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Vertical side: (2, 1) to (2, 6)',
      body: 'Two corners are (2, 1) and (2, 6). How long is the side that joins them, and how do you know which coordinate to subtract?',
      steps: { steps: [
        { tex: '\\text{both have } x = 2', text: 'Compare the x-values first. They match, so both points lie on one vertical line and the side runs straight up.' },
        { tex: '|6 - 1|', text: 'Because x matches, all of the distance is in the y-values. Subtract them, and the bars keep the answer positive.' },
        { tex: '|6 - 1| = 5', text: 'Work out the subtraction. Counting up the grid from y = 1 to y = 6 takes exactly 5 steps, which agrees.' },
      ], answer: '5\\text{ units}' },
      art: grid([{ p: [2, 1], label: '(2, 1)', on: 'e', color: SKY }, { p: [2, 6], label: '(2, 6)', on: 'e', color: SKY }], { x: [0, 6], y: [0, 7], sides: [{ from: [2, 1], to: [2, 6], label: '6 − 1 = 5', on: 'e' }], alt: 'The points (2, 1) and (2, 6) on a grid, joined by a vertical side of length 5' }),
    },
    {
      kind: 'example',
      head: 'Horizontal side: (1, 3) to (7, 3)',
      body: 'Two corners are (1, 3) and (7, 3). How long is the side between them, and which coordinates do you subtract?',
      steps: { steps: [
        { tex: '\\text{both have } y = 3', text: 'Compare the y-values first. They match, so both points are at the same height and the side runs straight across.' },
        { tex: '|7 - 1|', text: 'Because y matches, all of the distance is in the x-values. Subtract them, and the bars keep the length positive.' },
        { tex: '|7 - 1| = 6', text: 'Do the subtraction. Counting across the grid from x = 1 to x = 7 takes 6 steps, which confirms it.' },
      ], answer: '6\\text{ units}' },
    },
    {
      kind: 'example',
      head: 'Rectangle area from corners',
      body: 'A rectangle has corners (0, 0), (4, 0), (4, 3) and (0, 3). Use the coordinates to find both side lengths and then the area.',
      steps: { steps: [
        { tex: '\\text{width} = |4 - 0| = 4', text: 'The bottom side runs from (0, 0) to (4, 0). The y-values match, so subtract the x-values to get the width.' },
        { tex: '\\text{height} = |3 - 0| = 3', text: 'The left side runs from (0, 0) to (0, 3). The x-values match, so subtract the y-values to get the height.' },
        { tex: 'A = 4 \\times 3', text: 'Use the rectangle formula with the two lengths. Width times height counts the unit squares that fill the shape.' },
        { tex: '4 \\times 3 = 12', text: 'Multiply to finish. The figure shows 3 rows of 4 squares, and 4 + 4 + 4 is 12 square units.' },
      ], answer: '12\\text{ square units}' },
      art: grid([{ p: [0, 0] }, { p: [4, 0] }, { p: [4, 3] }, { p: [0, 3] }], { shape: true, x: [0, 6], y: [0, 5], sides: [{ from: [0, 3], to: [4, 3], label: '4', on: 'n' }, { from: [4, 0], to: [4, 3], label: '3', on: 'e', color: SKY }], title: 'A = 4 × 3 = 12', caption: 'Read the two side lengths off the grid, then multiply.', alt: 'A rectangle on a grid with corners (0, 0), (4, 0), (4, 3) and (0, 3), 4 wide and 3 tall' }),
    },
    {
      kind: 'example',
      head: 'Crossing below zero',
      body: 'How far is it from (3, −2) to (3, 5)? One point is below the x-axis and one is above, so watch the signs.',
      steps: { steps: [
        { tex: '\\text{both have } x = 3', text: 'The x-values match, so the side is vertical and the whole distance is found from the y-values, here −2 and 5.' },
        { tex: '|5 - (-2)|', text: 'Subtract the lower y from the upper y. Write the negative number in brackets so its sign cannot get lost.' },
        { tex: '5 + 2 = 7', text: 'Subtracting a negative is the same as adding its opposite, so the minus and the minus turn into a plus.' },
        { tex: '2 + 5 = 7', text: 'Check by counting. It takes 2 steps up from y = −2 to reach zero, then 5 more steps up to y = 5.' },
      ], answer: '7\\text{ units}' },
      art: numberLine(-3, 6, [{ at: -2, label: 'y = −2', color: SKY }, { at: 5, label: 'y = 5', color: EMR }], { span: { from: -2, to: 5, label: '7 units apart' }, caption: 'The y-values on a number line: 2 steps from −2 to zero, plus 5 more steps to 5.' }),
    },
    {
      kind: 'example',
      head: 'Square from one side',
      body: 'A square has one side from (0, 0) to (5, 0). Find its area, using the fact that a square is a special rectangle.',
      steps: { steps: [
        { tex: '|5 - 0| = 5', text: 'The y-values match, so the side is horizontal. Subtract the x-values to find that this side is 5 units long.' },
        { tex: '\\text{all four sides} = 5', text: 'A square has four equal sides, so the other three sides are also 5 long. One side tells you all of them.' },
        { tex: 'A = 5 \\times 5', text: 'Use width times height with both lengths equal to 5. Multiplying a number by itself is called squaring it.' },
        { tex: '5^2 = 25', text: 'Work out 5 times 5. The square is 5 rows of 5 unit squares, so 25 squares cover it.' },
      ], answer: '25\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Perimeter from corners',
      body: 'A rectangle has corners (0, 0), (6, 0), (6, 3) and (0, 3). How far is it all the way around?',
      steps: { steps: [
        { tex: '\\text{width} = |6 - 0| = 6', text: 'The bottom side has matching y-values, so subtract the x-values. The width is 6, and the top side is the same.' },
        { tex: '\\text{height} = |3 - 0| = 3', text: 'The left side has matching x-values, so subtract the y-values. The height is 3, and the right side is the same.' },
        { tex: 'P = 2(6) + 2(3)', text: 'A rectangle has two sides of each length, because opposite sides are equal. Perimeter adds all four sides around the edge.' },
        { tex: '12 + 6 = 18', text: 'Add the two pairs together. Walking around the edge, 6 + 3 + 6 + 3 also gives 18, so the answer checks.' },
      ], answer: '18\\text{ units}' },
    },
    {
      kind: 'example',
      head: 'Another way: add the pairs',
      body: 'Find the perimeter of a 6-by-3 rectangle a faster way. Opposite sides match, so you do not need to add four numbers.',
      steps: { steps: [
        { tex: '6 + 3 = 9', text: 'Add one width and one height. That is exactly half of the trip around the rectangle, since the sides come in pairs.' },
        { tex: '2 \\times 9', text: 'Double that half-trip. The second half of the walk uses the other two sides, which are the same lengths as the first two.' },
        { tex: '2 \\times 9 = 18', text: 'Multiply to finish. This is the formula P = 2(w + h), which is the same as adding all four sides one by one.' },
        { tex: '6 + 3 + 6 + 3 = 18', text: 'Check the long way, adding every side. Both methods agree, so the shortcut is safe to use every time.' },
      ], answer: '18\\text{ units}' },
    },
    { kind: 'protip', head: 'Sketch it, even roughly', body: 'A ten-second sketch beats staring at coordinates. Plot the points, connect them, and label each side\'s length as you find it. Mistakes practically point at themselves on a picture.' },
    {
      kind: 'trap',
      head: 'Trap: subtracting mismatched points',
      body: 'Plain subtraction only works when the points share an x (vertical side) or share a y (horizontal side). If BOTH numbers differ, the side slants, and subtracting won\'t give its length. Look for the matching number first.',
      art: grid([{ p: [1, 1], label: '(1, 1)', on: 's' }, { p: [6, 5], label: '(6, 5)' }], { join: true, x: [0, 8], y: [0, 6], sides: [{ from: [1, 1], to: [6, 1], label: '5 across', on: 's', dash: true }, { from: [6, 1], to: [6, 5], label: '4 up', on: 'e', color: SKY, dash: true }], title: 'Both numbers changed: it slants', caption: 'The slanted side is longer than 5 and longer than 4, so neither subtraction is its length.', alt: 'A slanted segment from (1, 1) to (6, 5), with dashed lines showing 5 across and 4 up' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: area and perimeter',
      body: 'A rectangle is 5 wide and 4 tall. Give both its area and its perimeter, and remember they use different units.',
      steps: { steps: [
        { tex: 'A = 5 \\times 4', text: 'For area, multiply width by height. This counts the unit squares that cover the inside of the rectangle.' },
        { tex: 'A = 20', text: 'Work out 5 times 4. That is 4 rows of 5 squares, so the area is 20, measured in square units.' },
        { tex: 'P = 2(5 + 4)', text: 'For perimeter, add one width and one height, then double it, because opposite sides of a rectangle are equal.' },
        { tex: 'P = 2(9) = 18', text: 'Add 5 and 4 to get 9, then double to get 18. Perimeter is a length around the edge, so it uses plain units.' },
      ], answer: 'A = 20\\text{ square units},\\ P = 18\\text{ units}' },
    },
    {
      kind: 'summary',
      head: 'Match, subtract, then compute',
      body: 'Same x → vertical side, subtract the y-values. Same y → horizontal side, subtract the x-values. Then feed those lengths into your area or perimeter formula. Sketch first and the grid does the measuring for you.',
      compare: { cols: [{ title: 'Matching x', tex: '|y_2 - y_1|', lines: ['Vertical side', 'Subtract the y-values'], tone: 'accent' }, { title: 'Matching y', tex: '|x_2 - x_1|', lines: ['Horizontal side', 'Subtract the x-values'], tone: 'ok' }], note: 'Find what matches first; the subtraction then picks itself.' },
    },
  ],
  '6.G-3': [
    {
      kind: 'objective',
      head: 'How much fits in the box?',
      body: 'Today you will find the volume of rectangular prisms — box shapes. One formula does it: length × width × height. It even works when the edges are fractions!',
      art: box3(5, 3, 3, { names: ['length', 'width', 'height'], note: 'V = length × width × height', caption: 'Area uses two lengths. Volume uses three, and the answer is in cubic units.', alt: 'A box with its length along the front, its width going back and its height going up' }),
    },
    {
      kind: 'concept',
      head: 'Volume counts unit cubes',
      body: 'Volume asks: how many 1×1×1 cubes fill this box? A 5-by-3 floor holds 15 cubes, and stacking 2 layers gives 30. That\'s why volume = length × width × height.',
      why: 'The floor of the box is a rectangle, so one layer holds length × width cubes, just like counting squares. Every layer is identical, so stacking h of them repeats that number h times. Repeated addition of the same number is multiplication.',
      formula: { tex: 'V = l \\times w \\times h', note: 'Three lengths multiplied, and the answer is in cubic units.', parts: [{ sym: 'l \\times w', means: 'the floor: how many cubes fit in one layer', tone: 'accent' }, { sym: 'h', means: 'how many of those layers stack up', tone: 'ok' }] },
      art: box3(5, 3, 2, { cubes: true, layer: true, title: 'One layer is shaded', note: '15 cubes per layer × 2 layers = 30', caption: 'The shaded layer holds 5 × 3 = 15 cubes. Two layers make 30.', alt: 'A 5 by 3 by 2 box built from unit cubes with the bottom layer of 15 cubes shaded' }),
    },
    {
      kind: 'concept',
      head: 'Three numbers, cubic units',
      body: 'Area uses TWO lengths and comes out in square units. Volume uses THREE lengths and comes out in CUBIC units, like cm³. If you only multiplied two numbers, you found a floor, not a box.',
      why: 'Units get multiplied right along with the numbers. A centimeter times a centimeter is a square centimeter, and one more centimeter makes cm × cm × cm, written cm³. A cube that is 1 cm on every edge is one cubic centimeter, so the unit counts those cubes.',
      formula: { tex: '\\text{units}^3 \\ \\text{because three lengths multiplied}', note: 'Count how many lengths went into the product and the units follow.', parts: [{ sym: '\\text{two lengths}', means: 'gives area, measured in square units', tone: 'warn' }, { sym: '\\text{three lengths}', means: 'gives volume, measured in cubic units', tone: 'ok' }] },
      art: squareAndCube({ left: 'Area', right: 'Volume', leftSub: 'counts squares', rightSub: 'counts cubes', caption: 'Two lengths make a square unit. Three lengths make a cubic unit.', alt: 'A 1 by 1 square labeled area beside a 1 by 1 by 1 cube labeled volume' }),
    },
    {
      kind: 'concept',
      head: 'Fractions are welcome',
      body: 'The formula doesn\'t care if an edge is ½ or 3¼. Multiply all three edges anyway: whole numbers first, then the fraction. A tiny cube with ⅓-unit edges has volume ⅓ × ⅓ × ⅓ = 1/27.',
      why: 'Layers that are only half a unit thick hold half as much space as layers a whole unit thick. Multiplying by ½ means taking half of something, which is exactly that. For a 3 by 4 floor, height 1 gives 12 and height ½ gives 6.',
      formula: { tex: 'V = l \\times w \\times h \\ \\text{even when } h = \\tfrac{1}{2}', note: 'A fraction edge changes nothing about the method.', parts: [{ sym: '\\tfrac{1}{2}', means: 'a half-unit edge multiplies like any other', tone: 'accent' }, { sym: '\\text{order}', means: 'does not matter, so save the fraction for last', tone: 'ok' }] },
      art: box3(4, 3, 0.5, { names: ['4', '3', '½'], ghost: 1, title: 'Half as tall holds half as much', note: '4 × 3 × ½ = half of 12 = 6', caption: 'The dashed box is 1 unit tall and holds 12. The solid box is ½ unit tall.', alt: 'A 4 by 3 box that is one half unit tall, inside the dashed outline of a box 1 unit tall' }),
    },
    {
      kind: 'example',
      head: 'Box 2 × 3 × 5',
      body: 'A box has edges 2, 3 and 5. How many unit cubes fill it? Plan: find the cubes on the floor, then stack the layers.',
      steps: { steps: [
        { tex: 'V = l \\times w \\times h', text: 'Use the volume formula for a box. Volume counts the unit cubes inside, and it needs all three edges.' },
        { tex: '2 \\times 3 = 6', text: 'Multiply two edges first to get the floor. This is one layer of the box, which holds 6 cubes.' },
        { tex: '6 \\times 5 = 30', text: 'Multiply the floor by the third edge. That stacks 5 layers of 6 cubes, and the third edge counts the layers.' },
      ], answer: '30\\text{ cubic units}' },
      art: box3(2, 3, 5, { cubes: true, layer: true, title: '6 cubes in one layer, 5 layers', note: 'V = 2 × 3 × 5 = 30', alt: 'A tall box with a 2 by 3 floor and height 5, built from unit cubes, with the bottom layer of 6 cubes shaded' }),
    },
    {
      kind: 'example',
      head: 'Cube with side 3',
      body: 'A cube has every edge equal to 3. What is its volume, and how does having equal edges make it easier?',
      steps: { steps: [
        { tex: 'V = 3 \\times 3 \\times 3', text: 'A cube is a box whose length, width and height are all the same, so the same number goes into each spot.' },
        { tex: '3 \\times 3 = 9', text: 'Multiply the first two edges to get the floor. The floor is a 3 by 3 square holding 9 cubes.' },
        { tex: '9 \\times 3 = 27', text: 'Multiply by the third edge to stack 3 layers of 9 cubes. Three edges multiplied means cubic units.' },
      ], answer: '27\\text{ cubic units}' },
      art: box3(3, 3, 3, { cubes: true, title: '9 cubes in one layer, 3 layers', note: 'V = 3 × 3 × 3 = 27', alt: 'A cube 3 units on every edge, built from 27 unit cubes' }),
    },
    {
      kind: 'example',
      head: 'Box 4 × 2 × 3',
      body: 'A box has edges 4, 2 and 3. Find its volume by thinking of a floor and then layers.',
      steps: { steps: [
        { tex: 'V = 4 \\times 2 \\times 3', text: 'Put the three edge lengths into the volume formula. Any edge can be called the length, width or height.' },
        { tex: '4 \\times 2 = 8', text: 'Multiply two edges to find the floor. A floor that is 4 by 2 holds 8 unit cubes in a single layer.' },
        { tex: '8 \\times 3 = 24', text: 'Stack three layers of 8 cubes by multiplying with the last edge. Multiplication is repeated addition: 8 + 8 + 8.' },
      ], answer: '24\\text{ cubic units}' },
    },
    {
      kind: 'example',
      head: 'A fraction edge: ½ × 3 × 4',
      body: 'A box has edges ½, 3 and 4. How do you multiply a fraction edge, and what is the cleanest order?',
      steps: { steps: [
        { tex: 'V = \\tfrac{1}{2} \\times 3 \\times 4', text: 'Write the volume formula with all three edges. A fraction edge is multiplied in exactly like a whole number.' },
        { tex: '3 \\times 4 = 12', text: 'Multiply the whole numbers first. Order does not matter in multiplication, and this keeps the fraction for one last step.' },
        { tex: '\\tfrac{1}{2} \\times 12 = 6', text: 'Now take half of 12. Multiplying by one-half means half of the amount, so a half-unit-tall box holds 6.' },
      ], answer: '6\\text{ cubic units}' },
    },
    {
      kind: 'example',
      head: 'Another fraction: ½ × 4 × 6',
      body: 'Find the volume of a box with edges ½, 4 and 6. Compare it with the same box that is one whole unit tall.',
      steps: { steps: [
        { tex: '4 \\times 6 = 24', text: 'Multiply the whole-number edges to get the floor area. A 4 by 6 floor holds 24 cubes in one full-height layer.' },
        { tex: '\\tfrac{1}{2} \\times 24 = 12', text: 'Take half of 24 because the box is only half a unit tall. A half-thick layer holds half as much.' },
        { tex: '24 \\div 2 = 12', text: 'Check by dividing instead. Taking half and dividing by 2 are the same operation, so both give 12.' },
      ], answer: '12\\text{ cubic units}' },
    },
    {
      kind: 'example',
      head: 'Find the missing edge',
      body: 'A box has volume 40, length 4 and width 2. How tall is it? Work backwards from the volume formula.',
      steps: { steps: [
        { tex: '40 = 4 \\times 2 \\times h', text: 'Write the volume formula with the known numbers in place. The height is the only unknown, so keep it as h.' },
        { tex: '40 = 8h', text: 'Multiply the length and width to get the floor, 8. Now the equation says the floor times the height is 40.' },
        { tex: 'h = 40 \\div 8 = 5', text: 'Divide both sides by 8. Division undoes multiplication, so this frees h and shows the box has 5 layers.' },
        { tex: '4 \\times 2 \\times 5 = 40', text: 'Check by multiplying back. The product is 40, which matches the given volume, so the height 5 is right.' },
      ], answer: 'h = 5\\text{ units}' },
    },
    {
      kind: 'example',
      head: 'Another way: layer the cubes',
      body: 'Find the volume of a 5 × 4 × 3 box by counting a single layer and then stacking, instead of using the formula directly.',
      steps: { steps: [
        { tex: '5 \\times 4 = 20', text: 'Count one layer. The bottom of the box is a 5 by 4 rectangle, so it holds 20 unit cubes in a single layer.' },
        { tex: '\\text{3 layers}', text: 'The height is 3, so three identical layers of cubes fit before the top of the box is reached.' },
        { tex: '20 + 20 + 20 = 60', text: 'Add the layers one at a time. Adding the same number three times is a slow way to multiply.' },
        { tex: '20 \\times 3 = 60', text: 'Use multiplication as the shortcut. It matches the formula l × w × h, so the layer method and formula agree.' },
      ], answer: '60\\text{ cubic units}' },
      art: box3(5, 4, 3, { cubes: true, layer: true, title: '20 cubes in one layer, 3 layers', note: '20 + 20 + 20 = 60', alt: 'A 5 by 4 by 3 box built from unit cubes with the bottom layer of 20 cubes shaded' }),
    },
    { kind: 'protip', head: 'Multiply in any order', body: 'You can multiply the three edges in whatever order is easiest — the answer never changes. For 4 × 7 × 5, do 4 × 5 = 20 first, then 20 × 7 = 140. Hunt for pairs that make tens!' },
    {
      kind: 'trap',
      head: 'Trap: stopping at two numbers',
      body: 'Volume needs all THREE edges. For a 2×3×5 box, 2 × 3 gives 6. That\'s the area of one flat face, not the volume. Count your factors: three edges in, cubic units out.',
      art: box3(2, 3, 5, { only: 'top', faces: { top: '6' }, title: '2 × 3 = 6 is only the flat top', note: 'The whole box holds 6 × 5 = 30', caption: 'Stopping at two edges tells you how much floor, not how much fits.', alt: 'A 2 by 3 by 5 box with only its 2 by 3 top face shaded and marked 6' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: fill to a depth',
      body: 'A tank has a 5 × 4 base and is filled with water 3 units deep. How much water does it hold? The water makes a box of its own.',
      steps: { steps: [
        { tex: '5 \\times 4 = 20', text: 'Find the area of the base. This is the floor of the water, and it is one layer of 20 unit cubes.' },
        { tex: '\\text{water depth} = 3', text: 'The water is 3 deep, not the full height of the tank. The depth plays the role of the height in the formula.' },
        { tex: 'V = 20 \\times 3', text: 'Multiply the base area by the depth. That stacks 3 layers of 20 cubes, filling the water box.' },
        { tex: '20 \\times 3 = 60', text: 'Work out the product. The unit is cubic units, because three lengths (5, 4 and 3) were multiplied together.' },
      ], answer: '60\\text{ cubic units}' },
    },
    {
      kind: 'summary',
      head: 'Stack the layers',
      body: 'Volume = length × width × height, in cubic units. It works with fractions — multiply the whole numbers first, then apply the fraction. Three edges multiplied, every time.',
      table: { head: ['step', 'what you compute', 'units'], rows: [['floor', 'l × w', 'square'], ['stack', '× h', 'cubic']], mark: 1, note: 'Area is one layer. Volume is that layer repeated h times.' },
    },
  ],
  '6.G-4': [
    {
      kind: 'objective',
      head: 'Unfold it: surface area',
      body: 'Today you will find the surface area of 3-D shapes — the total area of ALL their faces. The secret tool is a net: the shape unfolded flat like a cardboard box.',
      art: net(3, 2, 2, { top: 'top', bottom: 'bottom', left: 'left', right: 'right', front: 'front', back: 'back' }, { title: 'Every face, laid out flat', caption: 'Cut the box along its edges and flatten it: six faces, nothing hidden.', alt: 'The net of a box: top, front and bottom in a column, with left, right and back beside the front' }),
    },
    {
      kind: 'concept',
      head: 'A net is a flattened solid',
      body: 'Cut a cereal box along its edges and flatten it. That flat pattern is a NET. Every face becomes a flat rectangle you can see. One 3-D problem turns into six easy 2-D ones.',
      why: 'If you fold the net back up along its creases, each flat rectangle becomes exactly one face and the box is rebuilt. Because every piece lies flat, you can measure each one with an ordinary area formula, and no face is hidden behind another.',
      formula: { tex: '\\text{net} \\to \\text{every face visible at once}', note: 'Unfolding is what stops you forgetting the faces you cannot see.', parts: [{ sym: '\\text{unfold}', means: 'cut along edges and flatten the box out', tone: 'accent' }, { sym: '\\text{no hiding}', means: 'all six faces are now in plain sight', tone: 'ok' }] },
      art: net(2, 3, 1, { top: '2 × 3', bottom: '2 × 3', left: '3 × 1', right: '3 × 1', front: '2 × 1', back: '2 × 1' }, { title: 'A 2 × 3 × 1 box, unfolded', note: '6 + 3 + 2 + 3 + 2 + 6 = 22', alt: 'The net of a 2 by 3 by 1 box, drawn to scale: two 2 by 3 faces, two 3 by 1 faces and two 2 by 1 faces' }),
    },
    {
      kind: 'concept',
      head: 'Surface area = add the faces',
      body: 'Find the area of each face in the net, then add them all up. Surface area tells you how much wrapping paper covers the shape. Since it measures covering, the answer is in SQUARE units.',
      why: 'Wrapping paper that exactly covers a box is cut into one piece for each face, with no gaps and no overlaps. So the paper needed is just the sum of the face areas. Each face area is two lengths multiplied, which is why the total is in square units.',
      formula: { tex: 'SA = \\text{sum of all six face areas}', note: 'No shortcut needed — surface area really is just adding faces up.', parts: [{ sym: '\\text{face}', means: 'one flat rectangle on the outside of the box', tone: 'accent' }, { sym: '\\text{six}', means: 'a box always has exactly six of them', tone: 'ok' }] },
      art: box3(2, 3, 1, { faces: { top: '6', front: '2', side: '3' }, title: 'Write the area on each face', note: 'seen 6 + 2 + 3, hidden 6 + 2 + 3', caption: 'Three faces show and three are hidden. All six together make 22 square units.', alt: 'A 2 by 3 by 1 box with the areas 6, 2 and 3 written on its top, front and side' }),
    },
    {
      kind: 'concept',
      head: 'Boxes come in matching pairs',
      body: 'A rectangular box has 6 faces in 3 matching pairs: top & bottom, front & back, left & right. Find one of each pair, then double it. A cube is even friendlier — all 6 faces are identical squares.',
      why: 'The two faces that face opposite directions are cut from parallel, same-size sides of the box, so they have equal areas. That means computing three areas and doubling covers all six. For a 2 by 3 by 1 box, 6 + 2 + 3 = 11, and doubling gives 22.',
      formula: { tex: 'SA = 2(lw + lh + wh)', note: 'Opposite faces are identical, so compute three and double.', parts: [{ sym: 'lw', means: 'the top face, which matches the bottom', tone: 'accent' }, { sym: 'lh', means: 'the front face, which matches the back', tone: 'ok' }, { sym: 'wh', means: 'one side face, which matches the other side', tone: 'warn' }] },
      art: net(4, 3, 2, { top: 'A', bottom: 'A', left: 'B', right: 'B', front: 'C', back: 'C' }, { title: 'Same letter, same size', note: 'SA = 2A + 2B + 2C', caption: 'Compute three faces, then double. Half the work, same answer.', alt: 'The net of a box with matching faces in matching colours: two marked A, two marked B and two marked C' }),
    },
    {
      kind: 'example',
      head: 'One face of a box',
      body: 'A box is 2 × 3 × 1. What is the area of its 2 × 3 face? Remember that each face is a flat rectangle.',
      steps: { steps: [
        { tex: '\\text{face} = 2 \\times 3', text: 'Every face of a box is a rectangle, and this one has sides 2 and 3. Name those two sides first.' },
        { tex: 'A = 2 \\times 3', text: 'Use the rectangle formula, length times width. This counts the unit squares that would cover just this one face.' },
        { tex: '2 \\times 3 = 6', text: 'Multiply to get 6. That is 3 rows of 2 squares, and 2 + 2 + 2 is also 6. The other five faces are not counted yet.' },
      ], answer: '6\\text{ square units}' },
      art: box3(2, 3, 1, { only: 'top', faces: { top: '2 × 3' }, note: 'this face: 2 × 3 = 6', alt: 'A 2 by 3 by 1 box with its 2 by 3 top face shaded' }),
    },
    {
      kind: 'example',
      head: 'Cube with side 2',
      body: 'A cube has edge 2. How much surface does it have? All six faces are identical squares, so find one and use it six times.',
      steps: { steps: [
        { tex: '\\text{face} = 2 \\times 2', text: 'Every face of a cube is a square with side 2, because all of a cube\'s edges are the same length.' },
        { tex: '2^2 = 4', text: 'Work out the area of one face. A 2 by 2 square is covered by 4 unit squares.' },
        { tex: '6 \\times 4', text: 'A cube has six faces and they are identical, so multiply the single face area by 6 instead of adding six times.' },
        { tex: '6 \\times 4 = 24', text: 'Finish the multiplication. The answer is in square units, because it is a total of areas that cover the cube.' },
      ], answer: '24\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Cube with side 3',
      body: 'A cube has edge 3. Find its surface area by finding one face and using the fact that all six faces match.',
      steps: { steps: [
        { tex: '\\text{face} = 3 \\times 3', text: 'Every face of the cube is a 3 by 3 square. Square faces are the reason a cube has such a simple formula.' },
        { tex: '3^2 = 9', text: 'Work out the area of one face. Nine unit squares cover a 3 by 3 square, so each face is 9.' },
        { tex: '6 \\times 9', text: 'Multiply by the six faces. They are all the same, so one area times six is the same as adding six nines.' },
        { tex: '6 \\times 9 = 54', text: 'Finish the multiplication. The wrapping paper for this cube is 54 square units, with nothing left out.' },
      ], answer: '54\\text{ square units}' },
      art: box3(3, 3, 3, { cubes: true, title: '9 squares on every face', note: 'SA = 6 × 9 = 54', alt: 'A cube with edge 3, each visible face divided into 9 unit squares' }),
    },
    {
      kind: 'example',
      head: 'Cube with side 5',
      body: 'How much paper wraps a cube with edge 5? Find one face, then count all six.',
      steps: { steps: [
        { tex: '\\text{face} = 5 \\times 5', text: 'All the faces of a cube are the same, so describe just one. Each is a square with side 5.' },
        { tex: '5^2 = 25', text: 'Multiply 5 by 5 to get the area of one face. That is how many unit squares cover that one square face.' },
        { tex: '6 \\times 25', text: 'Multiply by 6 because a cube has six faces. Skipping this step would give the area of only one face.' },
        { tex: '6 \\times 25 = 150', text: 'Work out the product: 6 times 20 is 120 and 6 times 5 is 30, and together they make 150.' },
      ], answer: '150\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'A full box: 2 × 3 × 1',
      body: 'Find the surface area of a 2 × 3 × 1 box. It has three different kinds of face, each appearing twice.',
      steps: { steps: [
        { tex: 'lw = 6,\\ lh = 2,\\ wh = 3', text: 'Find the three different face areas by multiplying pairs of edges: 2 × 3, 2 × 1 and 3 × 1.' },
        { tex: '6 + 2 + 3 = 11', text: 'Add one of each kind. This is the area of half of the box, because every face has a twin.' },
        { tex: '2 \\times 11', text: 'Double the sum to count each twin. The top and bottom match, and so do the front and back, and the sides.' },
        { tex: '2 \\times 11 = 22', text: 'Multiply to finish. This agrees with the net, where the six faces 6, 3, 2, 3, 2 and 6 add up to 22.' },
      ], answer: '22\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Count the faces in a net',
      body: 'A net for a box shows all of its faces laid flat. How many faces should you find, and how can you check that none is missing?',
      steps: { steps: [
        { tex: '\\text{top, bottom}', text: 'Name the first pair of opposite faces. A box has a top and a bottom lying parallel to each other.' },
        { tex: '\\text{front, back; left, right}', text: 'Name the other two pairs. Opposite faces always come together, so a box has three pairs in all.' },
        { tex: '3 \\times 2 = 6', text: 'Count three pairs of two faces each to get 6 faces. Every box, cube or not, has exactly six faces.' },
        { tex: '\\text{net has 6 rectangles}', text: 'Check your net against this. If it shows more or fewer than six, a face was lost or drawn twice.' },
      ], answer: '6\\text{ faces}' },
    },
    {
      kind: 'example',
      head: 'Another way: add all six faces',
      body: 'Find the surface area of a 3 × 4 × 5 box by writing out the six faces in three pairs, instead of using one formula.',
      steps: { steps: [
        { tex: '2(3 \\times 4) = 24', text: 'The 3 by 4 faces are the top and bottom. Each has area 12, and there are two of them, so they give 24.' },
        { tex: '2(4 \\times 5) = 40', text: 'The 4 by 5 faces are the front and back. Each has area 20, and there are two of them, so they give 40.' },
        { tex: '2(3 \\times 5) = 30', text: 'The 3 by 5 faces are the two sides. Each has area 15, and there are two of them, so they give 30.' },
        { tex: '24 + 40 + 30 = 94', text: 'Add the three pairs together. All six faces are now counted exactly once, and the unit is square units.' },
      ], answer: '94\\text{ square units}' },
    },
    { kind: 'protip', head: 'Make a face checklist', body: 'Before adding, list every face: top, bottom, front, back, left, right. Check each one off as you compute its area. The checklist catches the sneaky missing face every time.' },
    {
      kind: 'trap',
      head: 'Trap: computing volume instead',
      body: 'Multiplying all three edges (2 × 3 × 1 = 6) gives volume, not surface area. Surface area adds up the areas of the faces, in square units. Ask yourself: am I filling the box, or wrapping it?',
      art: squareAndCube({ left: 'Wrapping', right: 'Filling', leftSub: 'surface area: squares', rightSub: 'volume: cubes', caption: 'The units in the answer tell you which one you actually computed.', alt: 'A flat square labeled wrapping, surface area, beside a cube labeled filling, volume' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: work backward',
      body: 'A cube has a surface area of 54 square units. How long is each edge? Start from the total and undo the steps.',
      steps: { steps: [
        { tex: '6 \\times \\text{face} = 54', text: 'The surface area is six equal square faces added together, so six times one face makes 54.' },
        { tex: '\\text{face} = 54 \\div 6 = 9', text: 'Divide by 6 to undo the multiplication. That gives the area of just one face, 9 square units.' },
        { tex: 's \\times s = 9', text: 'Each face is a square, so ask which number times itself makes 9. That number is the edge of the cube.' },
        { tex: '3 \\times 3 = 9', text: 'Three times 3 is 9, so the edge is 3. Check it forward: one face is 9, and 6 times 9 is 54.' },
      ], answer: '3\\text{ units}' },
    },
    {
      kind: 'summary',
      head: 'Unfold, compute, add',
      body: 'Unfold the solid into a net so every face is flat. Find each face\'s area and add them all — pairs make boxes fast, and a cube is 6 × (side × side). Surface area is wrapping, so it\'s always square units.',
      compare: { cols: [{ title: 'Surface area', tex: 'SA = 2(lw+lh+wh)', lines: ['The wrapping paper', 'Square units'], tone: 'accent' }, { title: 'Volume', tex: 'V = lwh', lines: ['What fits inside', 'Cubic units'], tone: 'ok' }], note: 'Same three lengths, two completely different questions.' },
    },
  ],
  '6.G-5': [
    {
      kind: 'objective',
      head: 'Weird shapes? Slice them up!',
      body: 'Today you will find the area of composite figures — shapes built from rectangles and triangles glued together. Split, solve each piece, then add. Holes get subtracted.',
      art: figure([{ pts: box4(0, 2, 4, 2.4), color: EMR, label: 'piece 1' }, { pts: box4(0, 0, 9, 2), color: SKY, label: 'piece 2' }], { cuts: [[[0, 2], [4, 2]]], title: 'One cut turns an L into two rectangles', caption: 'There is no L-shape formula. Cut once and you have two rectangles you already know.', alt: 'An L-shape cut by a dashed line into two rectangles, piece 1 on top and piece 2 below' }),
    },
    {
      kind: 'concept',
      head: 'Split into shapes you know',
      body: 'An L shape or a house shape looks scary, but it\'s just rectangles and triangles in disguise. Draw a line to cut it into pieces with formulas you know. There\'s often more than one good way to slice!',
      why: 'Area is a count of the space a shape covers, and that count does not change when you imagine a line across it. The cut only sorts the unit squares into groups. If each group is a shape you know, the group counts add up to the total.',
      formula: { tex: 'A_{\\text{total}} = A_1 + A_2', note: 'Cut once, and you have two shapes you already know how to do.', parts: [{ sym: 'A_1', means: 'the area of the first piece you cut off', tone: 'accent' }, { sym: 'A_2', means: 'the area of what is left over', tone: 'ok' }] },
      art: figure([{ pts: box4(0, 0, 6, 3), color: SKY, label: 'rectangle' }, { pts: [[0, 3], [6, 3], [3, 5.4]], color: EMR, label: 'triangle', at: [3, 3.6] }], { cuts: [[[0, 3], [6, 3]]], title: 'A house is a rectangle and a triangle', caption: 'The dashed cut is the whole trick. After it, you use formulas you already know.', alt: 'A house shape cut by a dashed line into a rectangle below and a triangle above' }),
    },
    {
      kind: 'concept',
      head: 'Add the pieces',
      body: 'Find each piece\'s area separately, then add them together. The pieces share an edge but never overlap, so nothing gets counted twice. Piece by piece, the weird shape becomes easy.',
      why: 'Every unit square of the shape lands in exactly one piece, because the cut line is thin and has no area of its own. Adding the piece areas therefore counts each square once. If pieces overlapped, the squares in the overlap would be counted twice.',
      formula: { tex: 'A = \\text{piece 1} + \\text{piece 2}', note: 'The seam between pieces has no area — count each piece exactly once.', parts: [{ sym: '+', means: 'add every piece the cut created', tone: 'accent' }, { sym: '\\text{seam}', means: 'a line, not a region, so it adds nothing', tone: 'warn' }] },
    },
    {
      kind: 'concept',
      head: 'Holes get subtracted',
      body: 'If a shape has a cut-out — like a square hole in a bigger square — work backwards. Find the FULL shape\'s area, then subtract the hole. What\'s removed can\'t count toward the area.',
      why: 'The area of the whole shape counts every square inside its outline, including the squares where the hole is. Those squares are not really part of the figure, so they have to be taken away. A 5 by 5 square has 25 squares, and a hole of 4 leaves 21.',
      formula: { tex: 'A = A_{\\text{whole}} - A_{\\text{hole}}', note: 'Find the big area, find the hole, subtract. Never add a hole.', parts: [{ sym: 'A_{\\text{whole}}', means: 'the full shape as if nothing were missing', tone: 'accent' }, { sym: 'A_{\\text{hole}}', means: 'the piece removed, which comes back off', tone: 'bad' }] },
      art: figure([{ pts: box4(0, 0, 5, 5), minus: box4(1.5, 1.5, 2, 2) }, { pts: box4(1.5, 1.5, 2, 2), color: ROSE, hole: true, label: 'hole' }], { sides: [{ from: [0, 0], to: [5, 0], label: 'whole square', on: 's', color: AMB }], title: 'Whole minus hole', caption: 'Find the big area, find the hole, subtract. The hole never gets added.', alt: 'A large square with a smaller square hole missing from its middle' }),
    },
    {
      kind: 'example',
      head: 'L-shape: two rectangles',
      body: 'An L shape has a top strip 4 wide and 2 tall, and a bottom strip 9 wide and 2 tall. Cut it along the seam and find the total.',
      steps: { steps: [
        { tex: '\\text{top: } 4 \\times 2', text: 'Draw the cut between the strips so the shape becomes two rectangles. The top one is 4 wide and 2 tall.' },
        { tex: '4 \\times 2 = 8', text: 'Find the area of the top piece with the rectangle formula, length times width. It covers 8 unit squares.' },
        { tex: '9 \\times 2 = 18', text: 'Find the bottom piece the same way. It is 9 wide and 2 tall, so it covers 18 unit squares.' },
        { tex: '8 + 18 = 26', text: 'Add the two areas. The pieces touch only along the cut line, which has no area, so nothing is counted twice.' },
      ], answer: '26\\text{ square units}' },
      art: figure([{ pts: box4(0, 2, 4, 2), color: EMR, label: '8' }, { pts: box4(0, 0, 9, 2), color: SKY, label: '18' }], { cuts: [[[0, 2], [4, 2]]], sides: [{ from: [0, 4], to: [4, 4], label: '4', on: 'n', color: EMR }, { from: [0, 2], to: [0, 4], label: '2', on: 'w', color: EMR }, { from: [0, 0], to: [9, 0], label: '9', on: 's', color: SKY }, { from: [0, 0], to: [0, 2], label: '2', on: 'w', color: SKY }], note: 'Total = 8 + 18 = 26', alt: 'An L-shape cut into a 4 by 2 rectangle of area 8 and a 9 by 2 rectangle of area 18' }),
    },
    {
      kind: 'example',
      head: 'Side-by-side rectangles',
      body: 'Two rectangles, 3 × 4 and 2 × 4, are joined side by side. What is the combined area?',
      steps: { steps: [
        { tex: 'A_1 = 3 \\times 4 = 12', text: 'Find the area of the first rectangle by multiplying its two sides. It covers 12 unit squares by itself.' },
        { tex: 'A_2 = 2 \\times 4 = 8', text: 'Find the area of the second rectangle the same way. It is a separate piece, so it gets its own count of 8.' },
        { tex: '12 + 8 = 20', text: 'Add the two pieces. They touch along one edge but never overlap, so each square is counted exactly once.' },
        { tex: '5 \\times 4 = 20', text: 'Check by treating the joined shape as one rectangle, 5 wide and 4 tall. The area is 20, which matches.' },
      ], answer: '20\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Square with a hole',
      body: 'A 5 × 5 square has a 2 × 2 square cut out of it. What area is left? Remember that a hole is taken away, not added.',
      steps: { steps: [
        { tex: 'A_{\\text{whole}} = 5 \\times 5 = 25', text: 'Compute the full square first, as if there were no hole. That counts every square inside the outline.' },
        { tex: 'A_{\\text{hole}} = 2 \\times 2 = 4', text: 'Compute the piece that was removed. Its 4 unit squares were counted in the whole but are not really there.' },
        { tex: '25 - 4', text: 'Subtract the hole from the whole. Taking away is the opposite of adding, so the removed squares come back off.' },
        { tex: '25 - 4 = 21', text: 'Work out the difference. It must be smaller than 25, which is a quick way to see that you subtracted.' },
      ], answer: '21\\text{ square units}' },
      art: figure([{ pts: box4(0, 0, 5, 5), minus: box4(1.5, 1.5, 2, 2) }, { pts: box4(1.5, 1.5, 2, 2), color: ROSE, hole: true, label: '2 × 2' }], { sides: [{ from: [0, 0], to: [5, 0], label: '5', on: 's', color: AMB }, { from: [0, 0], to: [0, 5], label: '5', on: 'w', color: AMB }], note: '25 − 4 = 21', alt: 'A 5 by 5 square with a 2 by 2 square hole in the middle' }),
    },
    {
      kind: 'example',
      head: 'The house shape',
      body: 'A house is a 6 × 3 rectangle with a triangle roof on top, with base 6 and height 2. Find the whole area by splitting it.',
      steps: { steps: [
        { tex: 'A_{\\text{rect}} = 6 \\times 3 = 18', text: 'Find the rectangle part first with length times width. This is the wall of the house, and it covers 18 squares.' },
        { tex: 'A_{\\text{roof}} = \\tfrac{1}{2}(6)(2)', text: 'The roof is a triangle, so use half of base times height. The height is the straight-up distance, 2.' },
        { tex: '\\tfrac{1}{2}(6)(2) = 6', text: 'Halve the 6 to get 3, then multiply by 2. The roof covers 6 square units, which is half of a 6 by 2 box.' },
        { tex: '18 + 6 = 24', text: 'Add the wall and the roof. The roof sits on top of the wall without overlapping it, so the total is 24.' },
      ], answer: '24\\text{ square units}' },
      art: figure([{ pts: box4(0, 0, 6, 3), color: SKY, label: '18' }, { pts: [[0, 3], [6, 3], [3, 5]], color: EMR, label: '6', at: [3, 3.6] }], { cuts: [[[0, 3], [6, 3]]], sides: [{ from: [0, 0], to: [6, 0], label: '6', on: 's' }, { from: [0, 0], to: [0, 3], label: '3', on: 'w' }, { from: [0, 3], to: [0, 5], label: 'roof 2 tall', on: 'w', color: EMR }], note: '18 + 6 = 24', alt: 'A house made of a 6 by 3 rectangle and a triangle roof with base 6 and height 2' }),
    },
    {
      kind: 'example',
      head: 'Corner bite: 10 × 10 minus 5 × 5',
      body: 'A 10 × 10 square loses a 5 × 5 corner. What area is left? Treat the bite as a hole to subtract.',
      steps: { steps: [
        { tex: '10 \\times 10 = 100', text: 'Find the area of the full square as if the corner were still there. It holds 100 unit squares in all.' },
        { tex: '5 \\times 5 = 25', text: 'Find the area of the corner that was bitten off. These 25 squares are missing from the real shape.' },
        { tex: '100 - 25', text: 'Subtract the bite from the full square. The bite was counted in the 100, so it has to be taken back out.' },
        { tex: '100 - 25 = 75', text: 'Work out the difference. Check: the L left behind is 100 minus a quarter of it, so 75 is three quarters of 100.' },
      ], answer: '75\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Find a missing side first',
      body: 'An L-shape is 8 wide and 5 tall, and its notch is 3 wide and 2 tall. Some lengths are not labeled, so find them before you compute.',
      steps: { steps: [
        { tex: '8 \\times (5 - 2) = 8 \\times 3', text: 'Cut off the full-width bottom strip. Its height is the total 5 minus the 2 the notch takes up, which is 3.' },
        { tex: '8 \\times 3 = 24', text: 'Find the area of the bottom strip with length times width. It is 8 wide and 3 tall, so it covers 24 squares.' },
        { tex: '8 - 3 = 5', text: 'The top piece is narrower, because the notch takes 3 of the 8. The unlabeled width is the difference, 5.' },
        { tex: '5 \\times 2 = 10', text: 'Find the area of the top piece, which is 5 wide and 2 tall. Then add the pieces: 24 + 10 = 34.' },
      ], answer: '34\\text{ square units}' },
      art: figure([{ pts: box4(0, 3, 5, 2), color: EMR, label: '10' }, { pts: box4(0, 0, 8, 3), color: SKY, label: '24' }], { cuts: [[[0, 3], [5, 3]]], sides: [{ from: [0, 0], to: [8, 0], label: '8', on: 's' }, { from: [0, 0], to: [0, 5], label: '5', on: 'w' }, { from: [5, 3], to: [8, 3], label: '3', on: 'n' }, { from: [5, 3], to: [5, 5], label: '2', on: 'e' }, { from: [0, 5], to: [5, 5], label: '8 − 3 = 5', on: 'n', color: ROSE }, { from: [8, 0], to: [8, 3], label: '5 − 2 = 3', on: 'e', color: ROSE }], maxW: 210, note: '24 + 10 = 34', alt: 'An L-shape 8 wide and 5 tall with a 3 by 2 notch, and its two missing sides worked out as 5 and 3' }),
    },
    {
      kind: 'example',
      head: 'Another way: subtract the notch',
      body: 'An L-shape is an 8 × 6 rectangle with a 2 × 4 bite removed. Find the area by subtracting rather than splitting.',
      steps: { steps: [
        { tex: '8 \\times 6 = 48', text: 'Pretend the bite is not missing and find the area of the whole rectangle around the L. It holds 48 squares.' },
        { tex: '2 \\times 4 = 8', text: 'Find the area of the bite. These 8 squares were counted in the whole but are not part of the real shape.' },
        { tex: '48 - 8 = 40', text: 'Subtract the bite from the whole to remove the squares that are not really there. The area left is 40.' },
        { tex: '\\text{check by splitting}', text: 'Split the L another way: one piece is 6 × 6 = 36 and the other is 2 × 2 = 4, and 36 + 4 = 40, which agrees.' },
      ], answer: '40\\text{ square units}' },
    },
    { kind: 'protip', head: 'Draw the cut lines', body: 'Actually draw your slicing lines on the figure, then label every piece\'s base and height. Unlabeled lengths cause more errors than bad arithmetic. Sometimes a side\'s length is hiding — find it by subtracting known sides. If you need the PERIMETER, add only the outside edges, never the cut lines.' },
    {
      kind: 'trap',
      head: 'Trap: double-counting the seam',
      body: 'If your pieces overlap, some area gets counted twice and your answer comes out too big. Cut so the pieces touch along an edge but never sit on top of each other.',
      art: figure([{ pts: box4(0, 0, 2.4, 4), color: EMR, label: 'piece 1', at: [1.2, 3] }, { pts: box4(0, 0, 6.6, 2), color: SKY, label: 'piece 2', at: [4.5, 1] }, { pts: box4(0, 0, 2.4, 2), color: ROSE, label: 'twice' }], { title: 'These two pieces overlap', caption: 'The corner is inside both pieces, so it gets counted twice. Stop one piece where the other begins.', alt: 'An L-shape covered by two overlapping rectangles, with the shared corner marked as counted twice' }),
    },
    { kind: 'trap', head: 'Trap: adding a hole', body: 'A cut-out is missing area, so it must be SUBTRACTED. Adding the hole\'s area gives a total bigger than the original shape — an instant red flag. Ask: is this piece part of the shape, or removed from it?' },
    {
      kind: 'challenge',
      head: 'Extra credit: house shape',
      body: 'A wall is a 6 × 8 rectangle plus a triangle roof (base 6, height 4), minus a 2 × 2 window. Add the roof, subtract the window.',
      steps: { steps: [
        { tex: '6 \\times 8 = 48', text: 'Find the area of the wall rectangle with length times width. This is the biggest part of the shape.' },
        { tex: '\\tfrac{1}{2}(6)(4) = 12', text: 'Find the roof with half of base times height. The roof is a triangle, so the half is needed, and it adds 12.' },
        { tex: '2 \\times 2 = 4', text: 'Find the window. It is a hole in the wall, so it is not part of the painted area, and it takes away 4.' },
        { tex: '48 + 12 - 4 = 56', text: 'Add the roof because it is glued on, and subtract the window because it is cut out. 48 + 12 is 60, minus 4 is 56.' },
      ], answer: '56\\text{ square units}' },
    },
    {
      kind: 'summary',
      head: 'Split, solve, combine',
      body: 'Slice composite figures into rectangles and triangles. Find each piece\'s area, then ADD the parts — or SUBTRACT the holes. Label every length and never let pieces overlap.',
      table: { head: ['situation', 'what you do'], rows: [['shape sticks out', 'cut and add'], ['shape has a hole', 'subtract the hole']], mark: 1, note: 'Part of the shape? Add it. Missing from the shape? Subtract it.' },
    },
  ],
  '6.G-6': [
    {
      kind: 'objective',
      head: 'Area or volume? You choose',
      body: 'Today is formula-picking day: rectangles, triangles, and prisms all in one review. The winning move is reading the question FIRST — flat shape or solid, square units or cubic?',
      art: squareAndCube({ left: 'Flat: area', right: 'Solid: volume', leftSub: 'square units', rightSub: 'cubic units', caption: 'Two lengths multiplied gives area. Three gives volume.', alt: 'A flat square labeled area, square units, beside a cube labeled volume, cubic units' }),
    },
    {
      kind: 'concept',
      head: 'Flat vs. solid',
      body: 'A flat shape (rectangle, triangle) has AREA, measured in square units. A solid shape (prism, cube) has VOLUME, measured in cubic units. The units tell you which world you\'re in before you compute anything.',
      why: 'A flat shape has only length and width, so you measure it by covering it with flat square tiles. A solid also has depth, so you measure it by filling it with little cubes. The kind of piece you count, a square or a cube, decides the unit.',
      formula: { tex: '\\text{flat} \\to \\text{area} \\qquad \\text{solid} \\to \\text{volume}', note: 'Read the shape before you reach for a formula.', parts: [{ sym: '\\text{flat}', means: 'lives on paper, measured in square units', tone: 'accent' }, { sym: '\\text{solid}', means: 'holds stuff, measured in cubic units', tone: 'ok' }] },
      art: box3(5, 3, 3, { names: ['length', 'width', 'height'], only: 'front', faces: { front: 'area' }, title: 'One figure, two questions', note: 'one face = area, whole box = volume', caption: 'The shaded front face is flat, so it has area. The whole box has volume.', alt: 'A box with its front face shaded and labeled area' }),
    },
    {
      kind: 'concept',
      head: 'The three formulas',
      body: 'Rectangle: area = length × width. Triangle: area = ½ × base × height. Rectangular prism: volume = length × width × height. Two numbers for flat shapes, three for solids.',
      why: 'All three formulas come from one idea. The rectangle formula counts rows of squares. The triangle is half of the rectangle around it. The prism stacks identical layers, each one a rectangle of squares, so you multiply the floor by the height.',
      formula: { tex: 'A = bh \\qquad A = \\tfrac{1}{2}bh \\qquad V = lwh', note: 'Rectangle, triangle, prism. Almost every question is one of these three.', parts: [{ sym: 'bh', means: 'a rectangle: two lengths multiplied', tone: 'accent' }, { sym: '\\tfrac{1}{2}bh', means: 'a triangle: half of that rectangle', tone: 'ok' }, { sym: 'lwh', means: 'a prism: three lengths, so cubic units', tone: 'warn' }] },
    },
    {
      kind: 'concept',
      head: 'Underline before you calculate',
      body: 'Underline what is asked before touching numbers. "How much carpet?" is area. "How much water fits?" is volume. "How much fence goes around?" is perimeter, so add the sides. "How much paint covers every face?" is surface area, so add the faces.',
      why: 'Carpet and paint cover a surface, so they need square units. Water, sand and air fill a space, so they need cubic units. Each formula is perfectly correct for its own question, so choosing the formula first is what really gets the answer right.',
      formula: { tex: '\\text{lengths multiplied} \\to \\text{the units}', note: 'You never have to memorize units. Count the multiplications.', parts: [{ sym: '\\text{two}', means: 'square units, because it is a flat area', tone: 'accent' }, { sym: '\\text{three}', means: 'cubic units, because it is a volume', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Rectangle 8 × 4',
      body: 'A rectangle is 8 long and 4 wide. Is the question about area or volume, and what is the answer?',
      steps: { steps: [
        { tex: '\\text{flat shape} \\to \\text{area}', text: 'Decide what is being asked. A rectangle is flat, so the question is about covering it, which means area.' },
        { tex: 'A = 8 \\times 4', text: 'Use the rectangle formula, length times width, because two lengths multiplied give a flat area.' },
        { tex: '8 \\times 4 = 32', text: 'Multiply to get 32. That is 4 rows of 8 squares, and the unit is square units since two lengths went in.' },
      ], answer: '32\\text{ square units}' },
      art: figure([{ pts: box4(0, 0, 8, 4) }], { grid: true, sides: [{ from: [0, 0], to: [8, 0], label: '8', on: 's', color: EMR }, { from: [0, 0], to: [0, 4], label: '4', on: 'w', color: SKY }], title: 'Two lengths make square units', note: 'A = 8 × 4 = 32', alt: 'An 8 by 4 rectangle divided into 32 unit squares' }),
    },
    {
      kind: 'example',
      head: 'Triangle: base 6, height 9',
      body: 'A triangle has base 6 and height 9. Is it area or volume, and what formula includes the half?',
      steps: { steps: [
        { tex: 'A = \\tfrac{1}{2}(6)(9)', text: 'A triangle is flat, so find its area with half of base times height. The half is there because it is half of a box.' },
        { tex: '\\tfrac{1}{2}(6) = 3', text: 'Halve the even number first. Multiplication works in any order, so this avoids fractions and keeps the work short.' },
        { tex: '3 \\times 9 = 27', text: 'Multiply by the other length. This equals half of the 6 by 9 box, which is 54 ÷ 2, so the answer checks.' },
      ], answer: '27\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Prism 2 × 3 × 5',
      body: 'A prism has edges 2, 3 and 5. Is the question about area or volume, and how many lengths get multiplied?',
      steps: { steps: [
        { tex: '\\text{three edges} \\to \\text{volume}', text: 'A prism is a solid with three different edges, so the question is about how much fits inside, which is volume.' },
        { tex: '2 \\times 3 = 6', text: 'Multiply two edges to get the floor. It is one layer of 6 unit cubes.' },
        { tex: '6 \\times 5 = 30', text: 'Multiply by the third edge to stack 5 layers. Three lengths were multiplied, so the unit is cubic units.' },
      ], answer: '30\\text{ cubic units}' },
      art: box3(2, 3, 5, { cubes: true, layer: true, title: 'Three lengths make cubic units', note: 'V = 2 × 3 × 5 = 30', alt: 'A 2 by 3 by 5 box built from unit cubes with the bottom layer of 6 cubes shaded' }),
    },
    {
      kind: 'example',
      head: 'Cube with side 4',
      body: 'A cube has side 4. Is it a flat shape or a solid, and what does that mean for the formula?',
      steps: { steps: [
        { tex: '\\text{solid} \\to \\text{volume}', text: 'A cube is a solid, so the question is how much space it holds. That means volume, with three edges used.' },
        { tex: 'V = 4 \\times 4 \\times 4', text: 'Every edge of a cube is the same, so the same number goes into the length, width and height spots.' },
        { tex: '4 \\times 4 = 16', text: 'Do the floor first. A 4 by 4 floor holds 16 unit cubes in one layer.' },
        { tex: '16 \\times 4 = 64', text: 'Stack the 4 layers by multiplying with the last edge. Three lengths were multiplied, so the answer is in cubic units.' },
      ], answer: '64\\text{ cubic units}' },
    },
    {
      kind: 'example',
      head: 'Triangle: base 10, height 3',
      body: 'A triangle has base 10 and height 3. Pick the right formula and decide which number to halve.',
      steps: { steps: [
        { tex: 'A = \\tfrac{1}{2}(10)(3)', text: 'A triangle is flat, so use area with the half. The half is there because the triangle is half of its box.' },
        { tex: '\\tfrac{1}{2}(10) = 5', text: 'Halve the ten, since it is the even number. This avoids working with a fraction like 1.5 for the 3.' },
        { tex: '5 \\times 3 = 15', text: 'Multiply the half-base 5 by the height 3. Two lengths were used, so the answer is in square units.' },
      ], answer: '15\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Mixed question, careful read',
      body: 'A box is 3 × 4 × 2. How much space is INSIDE it? Read the question first, before you pick a formula.',
      steps: { steps: [
        { tex: '\\text{"inside"} \\to \\text{volume}', text: 'The words how much space is inside ask for volume, since inside means filling the box rather than covering it.' },
        { tex: '3 \\times 4 = 12', text: 'Multiply two edges to find the floor. One layer of the box holds 12 unit cubes.' },
        { tex: '12 \\times 2 = 24', text: 'Multiply by the third edge to stack 2 layers. Using all three edges is what makes this a volume.' },
        { tex: '12 \\neq 24', text: 'Notice that 12 is only the area of the floor. It is a different measure with different units, so it answers another question.' },
      ], answer: '24\\text{ cubic units}' },
    },
    {
      kind: 'example',
      head: 'Another way: half of the box',
      body: 'Find the area of a right triangle with legs 5 and 8 by drawing the rectangle around it instead of using the formula.',
      steps: { steps: [
        { tex: '5 \\times 8 = 40', text: 'Draw the rectangle with sides 5 and 8 around the triangle and find its area. The legs are its two sides.' },
        { tex: '\\text{triangle} = \\tfrac{1}{2}\\,\\text{box}', text: 'A right triangle fills exactly half of that rectangle, because its diagonal cuts the box into two equal pieces.' },
        { tex: '40 \\div 2 = 20', text: 'Divide the box area by 2 to get the triangle. Halving is the same as multiplying by one-half in the formula.' },
        { tex: '\\tfrac{1}{2}(5)(8) = 20', text: 'Check with the formula. The legs of a right triangle meet at a right angle, so one acts as base and one as height.' },
      ], answer: '20\\text{ square units}' },
    },
    { kind: 'protip', head: 'Count the lengths you multiplied', body: 'After solving, count your factors. Two lengths multiplied → area → square units. Three lengths → volume → cubic units. If your count doesn\'t match the question, you picked the wrong formula.' },
    {
      kind: 'trap',
      head: 'Trap: mixing up the units',
      body: 'Writing "30 square units" for a prism\'s volume — or "27 cubic units" for a triangle\'s area — is the classic review-day slip. Square units cover flat shapes; cubic units fill solids. Match the units to the shape every single time.',
      art: squareAndCube({ left: 'cm × cm', right: 'cm × cm × cm', leftSub: 'cm² covers a flat shape', rightSub: 'cm³ fills a solid', caption: 'You never have to memorize the units. Count how many lengths you multiplied.', alt: 'A square labeled cm times cm beside a cube labeled cm times cm times cm' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: floor then volume',
      body: 'A room floor is 5 × 4. A box sits on it and is 3 tall. Give the floor area and the box volume, with the right unit for each.',
      steps: { steps: [
        { tex: 'A = 5 \\times 4', text: 'The floor is flat, so find its area by multiplying length and width. Two lengths multiplied means square units.' },
        { tex: 'A = 20', text: 'Work out the product. The floor is covered by 20 unit squares, so its area is 20 square units.' },
        { tex: 'V = 20 \\times 3', text: 'The box is a solid, so find its volume. The floor area is one layer of the box, and the height 3 counts the layers.' },
        { tex: 'V = 60', text: 'Multiply 20 by 3. Three lengths were multiplied, so this one is 60 cubic units, a different unit from the floor area.' },
      ], answer: 'A = 20\\text{ square units},\\ V = 60\\text{ cubic units}' },
    },
    {
      kind: 'summary',
      head: 'Read, pick, compute',
      body: 'Flat → area (square units); solid → volume (cubic units). Rectangle: l × w. Triangle: ½ × b × h. Prism: l × w × h. Underline what\'s asked first, and the formula picks itself.',
      compare: { cols: [{ title: 'Area', tex: 'bh \\text{ or } \\tfrac{1}{2}bh', lines: ['A flat surface', 'Square units'], tone: 'accent' }, { title: 'Volume', tex: 'lwh', lines: ['A solid space', 'Cubic units'], tone: 'ok' }], note: 'The question names the shape; the shape names the formula.' },
    },
  ],
  '6.G-7': [
    {
      kind: 'objective',
      head: 'Composite figures, level up',
      body: 'Today you will master areas of shapes built from rectangles and triangles — including tricky cutouts and missing side lengths. Break it, label it, add it (or subtract it).',
      art: figure([{ pts: [[0, 0], [9, 0], [9, 2.2], [5, 2.2], [5, 4.4], [0, 4.4]], label: 'the shape', at: [2.6, 2.2] }, { pts: box4(5, 2.2, 4, 2.2), color: ROSE, hole: true, label: 'cut out' }], { title: 'Two routes to the same answer', caption: 'Add the pieces of the shape, or take the whole box and subtract the dashed corner.', alt: 'An L-shape with the missing corner of its surrounding box drawn as a dashed rectangle' }),
    },
    {
      kind: 'concept',
      head: 'Break into known pieces',
      body: 'Every composite figure hides simple shapes inside. Slice it into rectangles and triangles whose formulas you already know. One straight cut is often all it takes.',
      why: 'There is no formula for an odd shape, but area adds up: the space of the whole equals the space of its parts, as long as the parts cover everything and never overlap. So the right cut turns one unknown problem into several known ones.',
      formula: { tex: 'A = A_1 + A_2 + \\cdots', note: 'No composite formula exists. Cut it into shapes that do have formulas.', parts: [{ sym: 'A_1, A_2', means: 'the simple rectangles your cut produced', tone: 'accent' }, { sym: '+', means: 'add them, once each, with nothing double-counted', tone: 'ok' }] },
      art: figure([{ pts: box4(0, 2, 3, 3), color: EMR, label: '3 × 3 = 9' }, { pts: box4(0, 0, 8, 2), color: SKY, label: '8 × 2 = 16' }], { cuts: [[[0, 2], [3, 2]]], sides: [{ from: [0, 5], to: [3, 5], label: '3', on: 'n', color: EMR }, { from: [0, 2], to: [0, 5], label: '3', on: 'w', color: EMR }, { from: [0, 0], to: [8, 0], label: '8', on: 's', color: SKY }, { from: [0, 0], to: [0, 2], label: '2', on: 'w', color: SKY }], title: 'One straight cut, two rectangles', note: '9 + 16 = 25', caption: 'Label the lengths, cut, find each area, then add.', alt: 'An L-shape cut by a dashed line into a 3 by 3 square of area 9 and an 8 by 2 rectangle of area 16' }),
    },
    {
      kind: 'concept',
      head: 'Add pieces, subtract cutouts',
      body: 'Pieces glued ON get ADDED — like a triangular roof on a rectangle. Pieces cut OUT get SUBTRACTED — like a window hole in a wall. Decide add-or-subtract for each piece before you compute.',
      why: 'A glued-on piece makes the shape bigger, because its squares really belong to the figure. A cutout makes it smaller, because the whole box counted squares that are not really there. A roof of 16 added to a wall of 40 gives 56, while a 4-square window takes the wall down to 36.',
      formula: { tex: 'A = A_{\\text{box}} - A_{\\text{cutout}}', note: 'The other route: take the whole box and remove what is not there.', parts: [{ sym: 'A_{\\text{box}}', means: 'the full rectangle drawn around the shape', tone: 'accent' }, { sym: 'A_{\\text{cutout}}', means: 'the missing corner, taken back off', tone: 'bad' }] },
      art: figure([{ pts: box4(0, 0, 8, 5), color: SKY, minus: box4(5, 1.5, 2, 2), label: 'wall 40', at: [2.5, 2.4] }, { pts: [[0, 5], [8, 5], [4, 9]], color: EMR, label: '+ 16', at: [4, 6.2] }, { pts: box4(5, 1.5, 2, 2), color: ROSE, hole: true, label: '− 4' }], { title: 'The roof is on, the window is out', note: '40 + 16 − 4 = 52', caption: 'The roof adds area. The window takes area away.', alt: 'A house: a wall of area 40, a roof that adds 16 and a window hole that takes away 4' }),
    },
    {
      kind: 'concept',
      head: 'Label every length first',
      body: 'Most composite-figure errors aren\'t math errors — they\'re missing or confused side lengths. Before computing, write a number on EVERY side of every piece. If a length isn\'t given, find it by adding or subtracting the sides you know.',
      why: 'Opposite sides of a figure that has square corners cover the same total distance. So if the whole side is 10 and the labeled parts add to 4, the missing part must be 10 − 4 = 6. The missing length is always forced by the labeled ones, so it never has to be guessed.',
      formula: { tex: '\\text{missing} = \\text{whole} - \\text{known part}', note: 'An unlabeled side always comes from subtracting two labeled ones.', parts: [{ sym: '\\text{whole}', means: 'the full length across the whole shape', tone: 'accent' }, { sym: '\\text{known part}', means: 'the labeled part you take away from it', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Two rectangles side-by-side',
      body: 'Rectangles 3 × 2 and 2 × 2 are joined side by side. Find the total area by solving one piece completely, then the next.',
      steps: { steps: [
        { tex: 'A_1 = 3 \\times 2 = 6', text: 'Find the area of the first rectangle by multiplying its two sides. It covers 6 unit squares on its own.' },
        { tex: 'A_2 = 2 \\times 2 = 4', text: 'Find the area of the second rectangle the same way. It is a separate piece, so it gets its own count of 4.' },
        { tex: '6 + 4 = 10', text: 'Add the two pieces. They touch along one edge but never overlap, so every square is counted exactly once.' },
        { tex: '5 \\times 2 = 10', text: 'Check by joining them into one rectangle, 5 wide and 2 tall. Its area is also 10, which matches the sum.' },
      ], answer: '10\\text{ square units}' },
      art: figure([{ pts: box4(0, 0, 3, 2), color: EMR }, { pts: box4(3, 0, 2, 2), color: SKY }], { grid: true, sides: [{ from: [0, 0], to: [3, 0], label: '3', on: 's', color: EMR }, { from: [3, 0], to: [5, 0], label: '2', on: 's', color: SKY }, { from: [0, 0], to: [0, 2], label: '2', on: 'w' }, { from: [0, 2], to: [3, 2], label: '6 squares', on: 'n', color: EMR }, { from: [3, 2], to: [5, 2], label: '4 squares', on: 'n', color: SKY }], note: '6 + 4 = 10', caption: 'Solve one rectangle completely before you look at the next.', alt: 'A 3 by 2 rectangle of 6 squares joined to a 2 by 2 square of 4 squares' }),
    },
    {
      kind: 'example',
      head: 'Another pair: 5 × 4 and 5 × 3',
      body: 'Two rectangles, 5 × 4 and 5 × 3, share a side of length 5. Find the total area of the joined shape.',
      steps: { steps: [
        { tex: 'A_1 = 5 \\times 4 = 20', text: 'Find the area of the first rectangle with length times width. It holds 20 unit squares.' },
        { tex: 'A_2 = 5 \\times 3 = 15', text: 'Find the area of the second rectangle the same way. It is solved separately, so nothing gets mixed up.' },
        { tex: '20 + 15 = 35', text: 'Add both pieces. The shared side is only a line with no area, so adding the two areas counts each square once.' },
        { tex: '5 \\times 7 = 35', text: 'Check: the shared side 5 means the pieces stack into one 5 by 7 rectangle, since 4 + 3 = 7, and its area matches.' },
      ], answer: '35\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Rectangle with a cutout',
      body: 'A 6 × 5 rectangle has a 2 × 2 square removed from a corner. What area is left? The cutout comes off, it is not added.',
      steps: { steps: [
        { tex: '6 \\times 5 = 30', text: 'Find the area of the big rectangle as if nothing were missing. It counts every square, including the cutout squares.' },
        { tex: '2 \\times 2 = 4', text: 'Find the area of the cutout. These 4 squares were counted in the 30 but are not part of the real shape.' },
        { tex: '30 - 4', text: 'Subtract the cutout from the whole. Removing a piece takes its area away, so the answer must be below 30.' },
        { tex: '30 - 4 = 26', text: 'Work out the difference. The shape now holds 26 unit squares, which is smaller than the whole box, as it should be.' },
      ], answer: '26\\text{ square units}' },
      art: figure([{ pts: [[0, 0], [6, 0], [6, 3], [4, 3], [4, 5], [0, 5]], color: EMR, label: 'keep', at: [2, 2.4] }, { pts: box4(4, 3, 2, 2), color: ROSE, hole: true, label: '2 × 2' }], { sides: [{ from: [0, 0], to: [6, 0], label: '6', on: 's' }, { from: [0, 0], to: [0, 5], label: '5', on: 'w' }], title: 'Big rectangle minus the corner', note: '30 − 4 = 26', alt: 'A 6 by 5 rectangle with a 2 by 2 square missing from one corner' }),
    },
    {
      kind: 'example',
      head: 'The house: rectangle + roof',
      body: 'A rectangle 8 × 5 has a triangle on top, with base 8 and height 4. Find the area of the whole house.',
      steps: { steps: [
        { tex: '8 \\times 5 = 40', text: 'Find the rectangle part first with length times width. This is the wall, and it covers 40 unit squares.' },
        { tex: '\\tfrac{1}{2}(8)(4)', text: 'The roof is a triangle, so use half of base times height. The base 8 matches the top of the wall.' },
        { tex: '\\tfrac{1}{2}(8)(4) = 16', text: 'Halve the 8 to get 4, then multiply by 4. The roof covers 16 square units, which is half of an 8 by 4 box.' },
        { tex: '40 + 16 = 56', text: 'Add the wall and the roof. The roof is glued on top of the wall, so it adds area instead of taking it away.' },
      ], answer: '56\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Bigger cutout: 10 × 6 minus 3 × 2',
      body: 'A 10 × 6 rectangle has a 3 × 2 piece cut out of it. Use the whole-minus-hole method to find the area left.',
      steps: { steps: [
        { tex: 'A_{\\text{box}} = 10 \\times 6 = 60', text: 'Compute the whole rectangle first, as if it had no cutout. It holds 60 unit squares in total.' },
        { tex: 'A_{\\text{cut}} = 3 \\times 2 = 6', text: 'Compute the piece that was removed. Those 6 squares were counted in the whole, but they are not really there.' },
        { tex: '60 - 6', text: 'Subtract the cutout from the whole box. A removed piece always comes off the total, never gets added on.' },
        { tex: '60 - 6 = 54', text: 'Work out the difference. The answer is a little smaller than 60, which makes sense for a small cutout.' },
      ], answer: '54\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Hunt the hidden length',
      body: 'A T-shape has a top bar 9 wide and 2 tall. The stem is 3 wide, and the whole T is 6 tall. The stem height is not labeled, so find it.',
      steps: { steps: [
        { tex: '6 - 2 = 4', text: 'The whole T is 6 tall and the bar uses 2 of that. The unlabeled stem height is the difference, which is 4.' },
        { tex: '9 \\times 2 = 18', text: 'Find the area of the top bar with length times width. It is 9 wide and 2 tall, so it covers 18 squares.' },
        { tex: '3 \\times 4 = 12', text: 'Find the area of the stem, using the height we just worked out. It is 3 wide and 4 tall, so it covers 12.' },
        { tex: '18 + 12 = 30', text: 'Add the bar and the stem. They touch along one edge without overlapping, so the T has area 30.' },
      ], answer: '30\\text{ square units}' },
      art: figure([{ pts: box4(0, 4, 9, 2), color: SKY, label: '18' }, { pts: box4(3, 0, 3, 4), color: EMR, label: '12' }], { cuts: [[[3, 4], [6, 4]]], sides: [{ from: [0, 6], to: [9, 6], label: '9', on: 'n', color: SKY }, { from: [0, 4], to: [0, 6], label: '2', on: 'w', color: SKY }, { from: [3, 0], to: [6, 0], label: '3', on: 's', color: EMR }, { from: [6, 0], to: [6, 4], label: '6 − 2 = 4', on: 'e', color: ROSE }], note: '18 + 12 = 30', alt: 'A T-shape with a 9 by 2 bar on a stem 3 wide, whose height is worked out as 6 minus 2, which is 4' }),
    },
    {
      kind: 'example',
      head: 'Another way: big box minus corners',
      body: 'A T-shape fits inside a 10 × 8 rectangle, with two 3 × 4 corners removed. Find its area by subtracting instead of splitting.',
      steps: { steps: [
        { tex: '10 \\times 8 = 80', text: 'Find the area of the whole box around the T. It counts every square, including the two empty corners.' },
        { tex: '3 \\times 4 = 12', text: 'Find the area of one corner that is not part of the T. It is 3 wide and 4 tall, so it holds 12 squares.' },
        { tex: '2 \\times 12 = 24', text: 'Double it, because there are two matching corners. Together the empty corners take up 24 squares of the box.' },
        { tex: '80 - 24 = 56', text: 'Subtract both corners from the whole box. What remains is the T-shape itself, with area 56.' },
      ], answer: '56\\text{ square units}' },
    },
    { kind: 'protip', head: 'Solve the same shape two ways', body: 'Many figures can be sliced vertically OR horizontally — both must give the same area. When you have time, compute it both ways as a built-in answer check. Matching answers mean you can trust your work.' },
    { kind: 'trap', head: 'Trap: adding when you should subtract', body: 'A roof glued ON adds area; a hole cut OUT removes it. Kids often add everything in sight, hole included. Say it out loud for each piece: "on means add, out means subtract."' },
    {
      kind: 'trap',
      head: 'Trap: trusting an unlabeled side',
      body: 'Don\'t guess a length because it "looks like 3." Every length you use must be given or computed from given sides — often by subtracting (whole side − known part). Label first, calculate second.',
      art: figure([{ pts: [[0, 0], [10, 0], [10, 2.2], [6, 2.2], [6, 4.6], [0, 4.6]] }], { sides: [{ from: [0, 0], to: [10, 0], label: 'whole side: 10', on: 's', color: SKY }, { from: [6, 2.2], to: [10, 2.2], label: '4', on: 'n', color: SKY }, { from: [0, 4.6], to: [6, 4.6], label: '10 − 4 = 6', on: 'n', color: ROSE }], title: 'Work the missing side out', caption: 'The bottom is 10 and one part is 4, so the other part has to be 6.', alt: 'An L-shape with a bottom side of 10, a step of 4 and the missing top side worked out as 6' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: wall with windows',
      body: 'A 10 × 8 wall has two 2 × 3 windows. How much area is left to paint? The windows are holes, so they come off.',
      steps: { steps: [
        { tex: '10 \\times 8 = 80', text: 'Find the area of the whole wall as if it had no windows. It is the full box, so it counts the window squares too.' },
        { tex: '2 \\times 3 = 6', text: 'Find the area of one window. It is 2 wide and 3 tall, so each window takes up 6 squares of the wall.' },
        { tex: '2 \\times 6 = 12', text: 'Double it for the two matching windows. Together they remove 12 squares, which you do not paint.' },
        { tex: '80 - 12 = 68', text: 'Subtract the windows from the wall. Windows are cut out, so they take area away and 68 is left to paint.' },
      ], answer: '68\\text{ square units}' },
    },
    {
      kind: 'summary',
      head: 'Label, split, add or subtract',
      body: 'Label every side length, computing missing ones from the sides you know. Split the figure into rectangles and triangles. Add the pieces that build the shape; subtract the cutouts. That routine cracks any composite figure.',
      table: { head: ['route', 'when it is easier'], rows: [['split and add', 'the shape sticks out'], ['box and subtract', 'a corner is missing']], mark: 1, note: 'Both give the same answer — pick whichever needs fewer pieces.' },
    },
  ],
  '6.G-8': [
    {
      kind: 'objective',
      head: 'Volume, fractions included',
      body: 'Today you will compute the volume of right rectangular prisms — box shapes — as length × width × height. And you\'ll handle fraction edges like ½ without breaking a sweat.',
      art: box3(3, 2, 0.5, { names: ['3', '2', '½'], ghost: 1, title: 'A box only half a unit tall', note: 'V = 3 × 2 × ½ = 3', caption: 'The dashed box is 1 unit tall and holds 6. Half as tall holds 3.', alt: 'A 3 by 2 box that is one half unit tall, inside the dashed outline of a box 1 unit tall' }),
    },
    {
      kind: 'concept',
      head: 'V = l × w × h, in cubic units',
      body: 'Volume measures the space inside a box, counted in unit cubes. Multiply the three edges: length × width × height. The answer is in CUBIC units, like in³, cm³, or ft³.',
      why: 'The floor holds l × w cubes in one layer, and every layer is the same, so h layers hold h times as many. The unit is cubic because each little cube is 1 unit long, 1 unit wide and 1 unit tall, and inch × inch × inch is written in³.',
      formula: { tex: 'V = l \\times w \\times h', note: 'Three edge lengths multiplied together, every time.', parts: [{ sym: 'l \\times w', means: 'the floor area of one layer', tone: 'accent' }, { sym: 'h', means: 'how many of those layers stack up', tone: 'ok' }] },
      art: box3(5, 3, 1, { cubes: true, title: 'One layer of 15 cubes', note: 'V = 5 × 3 × 1 = 15', alt: 'A 5 by 3 by 1 box made of a single layer of 15 unit cubes' }),
    },
    {
      kind: 'concept',
      head: 'Fraction edges multiply the same way',
      body: 'When an edge is a fraction, multiply tops together and bottoms together. ½ × ½ = 1/4, because 1 × 1 = 1 on top and 2 × 2 = 4 on the bottom. Whole numbers are just fractions over 1.',
      why: 'Half of a half means cutting a whole into 2 pieces, then cutting each into 2 more, which makes 2 × 2 = 4 equal pieces, and you keep 1 of them. So the bottoms multiply to count the pieces and the tops multiply to count how many you keep.',
      formula: { tex: 'V = l \\times w \\times \\tfrac{1}{2}', note: 'A fraction edge is just another number in the product.', parts: [{ sym: '\\tfrac{1}{2}', means: 'halves the answer, like any other factor', tone: 'accent' }, { sym: '\\text{order}', means: 'is free, so do the whole numbers first', tone: 'ok' }] },
      art: figure([{ pts: box4(0, 0, 1, 1), color: SKY }, { pts: box4(0, 0, 0.5, 0.5), color: AMB, label: '¼' }], { cuts: [[[0.5, 0], [0.5, 1]], [[0, 0.5], [1, 0.5]]], sides: [{ from: [0, 0], to: [0.5, 0], label: '½', on: 's', color: AMB }, { from: [0, 0], to: [0, 0.5], label: '½', on: 'w', color: AMB }, { from: [0, 1], to: [1, 1], label: '1', on: 'n', color: SKY }, { from: [1, 0], to: [1, 1], label: '1', on: 'e', color: SKY }], note: '½ × ½ = ¼', caption: 'Half of a half is 1 of the 4 equal pieces.', alt: 'A unit square cut into 4 equal pieces, with the one half by one half piece shaded and marked one quarter' }),
    },
    {
      kind: 'concept',
      head: 'Cubes: V = s³',
      body: 'A cube\'s edges are all equal, so its volume is side × side × side. We write that s³ and say "s cubed." The little 3 means the side is used three times. A side-3 cube has volume 3 × 3 × 3 = 27.',
      why: 'A cube is a box whose length, width and height are the same number, so the volume formula l × w × h turns into s × s × s. The small raised 3 is shorthand for using s as a factor three times. Side 2 gives 2 layers of 4, which is 8.',
      formula: { tex: 'V = s^3', note: 'Every edge of a cube is the same, so the formula collapses.', parts: [{ sym: 's', means: 'the one edge length a cube has', tone: 'accent' }, { sym: 's^3', means: 's × s × s, so the units are cubic', tone: 'ok' }] },
      art: box3(3, 3, 3, { cubes: true, names: ['s', 's', 's'], title: 'Every edge the same: here s = 3', note: 'V = 3 × 3 × 3 = 27', alt: 'A cube with every edge labeled s, drawn for s equal to 3 with its unit cubes showing' }),
    },
    {
      kind: 'example',
      head: 'Box 1 × 3 × 5',
      body: 'A box has edges 1, 3 and 5. Find the volume, and notice what multiplying by 1 does.',
      steps: { steps: [
        { tex: 'V = 1 \\times 3 \\times 5', text: 'Write the volume formula with the three edges. Any of them can be the length, width or height.' },
        { tex: '1 \\times 3 = 3', text: 'Multiply two edges to get the floor. Multiplying by 1 changes nothing, so the floor is a 1 by 3 strip of 3 cubes.' },
        { tex: '3 \\times 5 = 15', text: 'Multiply by the third edge to stack 5 layers of 3 cubes. Three edges multiplied gives cubic units.' },
      ], answer: '15\\text{ cubic units}' },
      art: box3(1, 3, 5, { cubes: true, layer: true, title: '3 cubes in one layer, 5 layers', note: 'V = 1 × 3 × 5 = 15', alt: 'A tall thin box with a 1 by 3 floor and height 5, built from unit cubes, bottom layer shaded' }),
    },
    {
      kind: 'example',
      head: 'Box 2 × 4 × 5',
      body: 'A box has edges 2, 4 and 5. Find its volume by finding the floor first and then stacking layers.',
      steps: { steps: [
        { tex: 'V = 2 \\times 4 \\times 5', text: 'Put the three edges into the volume formula. Volume counts every unit cube that fits inside the box.' },
        { tex: '2 \\times 4 = 8', text: 'Do the floor first. A 2 by 4 floor holds 8 unit cubes in a single layer.' },
        { tex: '8 \\times 5 = 40', text: 'Stack the five layers by multiplying with the last edge. Five layers of 8 cubes is the same as 8 + 8 + 8 + 8 + 8.' },
      ], answer: '40\\text{ cubic units}' },
    },
    {
      kind: 'example',
      head: 'Cube with edge 3',
      body: 'A cube has edge 3. Find its volume using the cube shortcut, s³.',
      steps: { steps: [
        { tex: 'V = s^3 = 3 \\times 3 \\times 3', text: 'All three edges of a cube are the same, so cubing the side means using 3 as a factor three times.' },
        { tex: '3 \\times 3 = 9', text: 'Multiply the first two to get the floor. It is a 3 by 3 square holding 9 cubes in one layer.' },
        { tex: '9 \\times 3 = 27', text: 'Multiply by the third 3 to stack 3 layers of 9 cubes. The answer is in cubic units, since three lengths went in.' },
      ], answer: '27\\text{ cubic units}' },
    },
    {
      kind: 'example',
      head: 'Fraction edge: 1 × 2 × ½',
      body: 'A box has edges 1, 2 and ½. Find its volume, and think about what multiplying by a half does.',
      steps: { steps: [
        { tex: 'V = 1 \\times 2 \\times \\tfrac{1}{2}', text: 'Write all three edges in the volume formula. A fraction edge goes in the product like any other number.' },
        { tex: '1 \\times 2 = 2', text: 'Multiply the whole numbers first, to get a floor of 2. That is a layer of 2 cubes that is 1 unit thick.' },
        { tex: '2 \\times \\tfrac{1}{2} = 1', text: 'Now multiply by one-half. That means half of 2, since the box is only half a unit tall, which is 1.' },
      ], answer: '1\\text{ cubic unit}' },
      art: box3(2, 1, 0.5, { names: ['2', '1', '½'], ghost: 1, title: 'Half the height of 2 cubes', note: '2 × ½ = 1', alt: 'A box 2 long, 1 wide and one half unit tall, inside the dashed outline of 2 whole cubes' }),
    },
    {
      kind: 'example',
      head: 'Two fractions: ½ × ½ × 4',
      body: 'A box has edges ½, ½ and 4. A box this skinny sounds small, so check how much it really holds.',
      steps: { steps: [
        { tex: 'V = \\tfrac{1}{2} \\times \\tfrac{1}{2} \\times 4', text: 'Write the volume formula with all three edges. Two of them are fractions, and both go into the product.' },
        { tex: '\\tfrac{1}{2} \\times \\tfrac{1}{2} = \\tfrac{1}{4}', text: 'Multiply the two fractions first. Tops give 1 × 1 = 1 and bottoms give 2 × 2 = 4, so the floor is one quarter.' },
        { tex: '\\tfrac{1}{4} \\times 4 = \\tfrac{4}{4}', text: 'Now bring in the whole number. A quarter taken four times is four quarters, because the tops multiply and 1 × 4 is 4.' },
        { tex: '\\tfrac{4}{4} = 1', text: 'Four quarters is one whole. A long skinny box can hold exactly as much as one unit cube.' },
      ], answer: '1\\text{ cubic unit}' },
    },
    {
      kind: 'example',
      head: 'Mixed: ½ × 3 × 8',
      body: 'A box has edges ½, 3 and 8. Which order of multiplying keeps the work simplest?',
      steps: { steps: [
        { tex: 'V = \\tfrac{1}{2} \\times 3 \\times 8', text: 'Write the volume formula with the three edges. The fraction edge is one factor in a product of three.' },
        { tex: '3 \\times 8 = 24', text: 'Do the whole numbers first. Order does not matter in multiplication, so the fraction can wait for the end.' },
        { tex: '\\tfrac{1}{2} \\times 24 = 12', text: 'Apply the fraction last. Multiplying by one-half means half of 24, which is 12, so the box holds 12 cubes.' },
      ], answer: '12\\text{ cubic units}' },
    },
    {
      kind: 'example',
      head: 'Another way: fill then check',
      body: 'A box is 3½ × 2 × 4. Find its volume by turning the mixed number into a decimal, then check it another way.',
      steps: { steps: [
        { tex: '3\\tfrac{1}{2} = 3.5', text: 'Change the mixed number to a decimal. Half of a whole is 0.5, so 3½ is the same number as 3.5.' },
        { tex: '3.5 \\times 2 = 7', text: 'Multiply the first two edges to get the floor. Two halves make a whole, so 3.5 doubled is 7.' },
        { tex: '7 \\times 4 = 28', text: 'Multiply by the height to stack 4 layers of 7 cubes. The unit is cubic units, since three lengths went in.' },
        { tex: '2 \\times 4 \\times 3 + 2 \\times 4 \\times \\tfrac{1}{2} = 24 + 4', text: 'Check by splitting 3½ into 3 and ½. The 3 part holds 24 and the ½ part holds 4, so the total is 28 again.' },
      ], answer: '28\\text{ cubic units}' },
    },
    { kind: 'protip', head: 'Save the fraction for last', body: 'Multiply the whole-number edges first, then hit the result with the fraction. For ½ × 3 × 8, do 3 × 8 = 24, then halve it: 12. One clean fraction step beats juggling fractions the whole way.' },
    {
      kind: 'trap',
      head: 'Trap: wrong units on the answer',
      body: 'Volume is always in cubic units: 15 cm³, not 15 cm or 15 cm². Plain cm measures a length and cm² measures an area. Three edges multiplied means a little 3 on the unit.',
      art: unitLadder({ title: 'Count the edges you multiplied', alt: 'A line for length in cm, a square for area in square cm and a cube for volume in cubic cm' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: half-unit cubes',
      body: 'How many cubes with edge ½ fill a 1 × 1 × 1 cube? Find the volume of one tiny cube first.',
      steps: { steps: [
        { tex: 'V_{\\text{tiny}} = \\tfrac{1}{2} \\times \\tfrac{1}{2} \\times \\tfrac{1}{2}', text: 'A tiny cube has all three edges equal to one half, so its volume uses one half as a factor three times.' },
        { tex: '\\tfrac{1 \\times 1 \\times 1}{2 \\times 2 \\times 2} = \\tfrac{1}{8}', text: 'Multiply the tops and the bottoms separately. The top is 1 and the bottom is 8, so each tiny cube is one eighth.' },
        { tex: '1 \\div \\tfrac{1}{8} = 8', text: 'To see how many fit, divide the big cube\'s volume 1 by the tiny volume. There are 8 eighths in one whole.' },
        { tex: '2 \\times 2 \\times 2 = 8', text: 'Check by lining them up. Two tiny cubes fit along each edge, so 2 across, 2 deep and 2 high gives 8.' },
      ], answer: '8\\text{ tiny cubes}' },
    },
    {
      kind: 'summary',
      head: 'Three edges, tops and bottoms',
      body: 'Volume = length × width × height, always in cubic units. Fractions multiply tops × tops and bottoms × bottoms — or save the fraction for the last step. Cubes are the shortcut case: V = s³.',
      compare: { cols: [{ title: 'Whole edges', tex: 'V = lwh', lines: ['Straight multiplication', 'Cubic units'], tone: 'ok' }, { title: 'Fraction edge', tex: 'V = lw \\times \\tfrac{1}{2}', lines: ['Same method', 'Save it for last'], tone: 'accent' }], note: 'A fraction never changes the rule — only the order you choose.' },
    },
  ],
  '6.G-9': [
    {
      kind: 'objective',
      head: 'Polygons meet coordinates',
      body: 'Today you will find side lengths and areas of polygons drawn on the coordinate plane. Subtraction with absolute value does the measuring — even across negative numbers.',
      art: grid([{ p: [1, 1], label: '(1, 1)', on: 's' }, { p: [6, 1], label: '(6, 1)', on: 's' }, { p: [6, 4], label: '(6, 4)' }, { p: [1, 4], label: '(1, 4)' }], { shape: true, x: [0, 8], y: [0, 6], sides: [{ from: [1, 1], to: [6, 1], label: '6 − 1 = 5', on: 'n' }, { from: [6, 1], to: [6, 4], label: '4 − 1 = 3', on: 'e', color: SKY }], title: 'The grid hands you the lengths', caption: 'Every side is one subtraction.', alt: 'A rectangle on a grid with corners (1, 1), (6, 1), (6, 4) and (1, 4), 5 long and 3 tall' }),
    },
    {
      kind: 'concept',
      head: 'Horizontal: subtract the x\'s',
      body: 'If two vertices share a y-value, the segment between them is horizontal. Its length is |x₂ − x₁| — the difference of the x-values. Those straight bars mean absolute value: the distance, always positive.',
      why: 'Two points at the same height are separated only by how far apart they are across. Walking from one x-value to the other takes that many unit steps. If you subtract in the wrong order you get a negative, but the walk is the same length, so the bars drop the sign.',
      formula: { tex: '\\text{length} = |x_2 - x_1|', note: 'Matching y-values mean all the distance is in x.', parts: [{ sym: '|\\ |', means: 'absolute value keeps the distance positive', tone: 'accent' }, { sym: 'y_1 = y_2', means: 'is what tells you the side is horizontal', tone: 'ok' }] },
      art: grid([{ p: [2, 3], label: '(2, 3)', color: SKY }, { p: [7, 3], label: '(7, 3)', color: SKY }], { x: [0, 8], y: [0, 6], sides: [{ from: [2, 3], to: [7, 3], label: '7 − 2 = 5', on: 's' }], title: 'Same y: only x changes', caption: 'The y-values match, so the whole change is in x.', alt: 'The points (2, 3) and (7, 3) joined by a horizontal segment of length 5' }),
    },
    {
      kind: 'concept',
      head: 'Vertical: subtract the y\'s',
      body: 'If two vertices share an x-value, the segment is vertical. Its length is |y₂ − y₁|. Same idea, just up-and-down instead of left-and-right.',
      why: 'Two points on the same vertical line are separated only by how far apart they are up and down. Climbing from one y-value to the other takes that many unit steps. Absolute value keeps the answer positive, since a count of steps cannot be negative.',
      formula: { tex: '\\text{length} = |y_2 - y_1|', note: 'Matching x-values mean all the distance is in y.', parts: [{ sym: '|\\ |', means: 'a distance can never come out negative', tone: 'accent' }, { sym: 'x_1 = x_2', means: 'is what tells you the side is vertical', tone: 'ok' }] },
      art: grid([{ p: [3, 1], label: '(3, 1)', on: 'w', color: SKY }, { p: [3, 6], label: '(3, 6)', on: 'w', color: SKY }], { x: [0, 8], y: [0, 7], sides: [{ from: [3, 1], to: [3, 6], label: '6 − 1 = 5', on: 'e' }], title: 'Same x: only y changes', caption: 'The x-values match, so the whole change is in y.', alt: 'The points (3, 1) and (3, 6) joined by a vertical segment of length 5' }),
    },
    {
      kind: 'concept',
      head: 'Negatives: distance still positive',
      body: 'From (−3, 4) to (2, 4), the length is |2 − (−3)| = |2 + 3| = 5. Subtracting a negative turns into adding, and absolute value keeps the answer positive. Distance is never negative — it\'s how far, not which way.',
      why: 'On a number line the distance from −3 to 2 is 3 steps to reach zero plus 2 more, which is 5. Subtracting a negative does the same job, because 2 − (−3) turns into 2 + 3. Either order of subtraction gives the same size, only the sign changes.',
      formula: { tex: '|a - b| = |b - a|', note: 'Subtract in either order — the gap on the line is the same.', parts: [{ sym: 'a - b', means: 'may come out negative depending on order', tone: 'warn' }, { sym: '|\\ |', means: 'strips the sign, leaving the true distance', tone: 'ok' }] },
      art: numberLine(-4, 3, [{ at: -3, label: '−3', color: SKY }, { at: 2, label: '2', color: EMR }], { title: 'Look at just the x-values, −3 and 2', span: { from: -3, to: 2, label: '3 steps to zero + 2 more = 5' }, caption: 'A distance is a count of steps, and you cannot take a negative number of steps.' }),
    },
    {
      kind: 'concept',
      head: 'Rectangle area from the grid',
      body: 'For an axis-aligned rectangle (sides run along the grid), find the horizontal length and the vertical length. Then area = horizontal × vertical. The coordinates hand you both numbers.',
      why: 'In a rectangle with sides along the grid, opposite sides are equal, so one horizontal gap and one vertical gap give every side. After that it is the ordinary length times width. A width of 5 and a height of 2 means 2 rows of 5 squares, which is 10.',
      art: grid([{ p: [0, 0] }, { p: [5, 0] }, { p: [5, 2] }, { p: [0, 2] }], { shape: true, x: [0, 7], y: [0, 4], sides: [{ from: [0, 2], to: [5, 2], label: '5 across', on: 'n' }, { from: [5, 0], to: [5, 2], label: '2 up', on: 'e', color: SKY }], title: 'A = 5 × 2 = 10', alt: 'A rectangle on a grid with corners (0, 0), (5, 0), (5, 2) and (0, 2), 5 across and 2 up' }),
    },
    {
      kind: 'example',
      head: 'Horizontal: (2, 1) to (7, 1)',
      body: 'How long is the segment from (2, 1) to (7, 1)? First decide which coordinate matches, then subtract the other one.',
      steps: { steps: [
        { tex: '\\text{both have } y = 1', text: 'Compare the y-values. They match, so both points are at the same height and the segment is horizontal.' },
        { tex: '|7 - 2|', text: 'Since y matches, all of the distance is in the x-values. Subtract them, using absolute value to keep it positive.' },
        { tex: '|7 - 2| = 5', text: 'Work out the subtraction. Counting along the grid from x = 2 to x = 7 takes 5 steps, which confirms it.' },
      ], answer: '5\\text{ units}' },
      art: grid([{ p: [2, 1], label: '(2, 1)', color: SKY }, { p: [7, 1], label: '(7, 1)', color: SKY }], { x: [0, 8], y: [0, 4], sides: [{ from: [2, 1], to: [7, 1], label: '7 − 2 = 5', on: 's' }], alt: 'The points (2, 1) and (7, 1) on a grid, joined by a horizontal segment of length 5' }),
    },
    {
      kind: 'example',
      head: 'Vertical: (1, 2) to (1, 6)',
      body: 'How long is the segment from (1, 2) to (1, 6)? Find the matching coordinate first, then subtract the other one.',
      steps: { steps: [
        { tex: '\\text{both have } x = 1', text: 'Compare the x-values. They match, so both points lie on one vertical line and the segment goes straight up.' },
        { tex: '|6 - 2|', text: 'Since x matches, all of the distance is in the y-values. Subtract them, and the bars keep the length positive.' },
        { tex: '|6 - 2| = 4', text: 'Work out the subtraction. Counting up the grid from y = 2 to y = 6 takes 4 steps, which agrees.' },
      ], answer: '4\\text{ units}' },
    },
    {
      kind: 'example',
      head: 'With a negative: (−3, 4) to (2, 4)',
      body: 'How long is the segment from (−3, 4) to (2, 4)? One of the x-values is negative, so take care with the signs.',
      steps: { steps: [
        { tex: '\\text{both have } y = 4', text: 'Compare the y-values. They match, so the segment is horizontal and all the distance is in the x-values, −3 and 2.' },
        { tex: '|2 - (-3)|', text: 'Subtract the left x from the right x. Put the negative number in brackets so its sign cannot get lost.' },
        { tex: '|2 + 3| = |5|', text: 'Subtracting a negative is the same as adding its opposite, so the two minus signs become a plus.' },
        { tex: '3 + 2 = 5', text: 'Check by counting. It takes 3 steps to get from −3 to zero and then 2 more steps to reach 2.' },
      ], answer: '5\\text{ units}' },
    },
    {
      kind: 'example',
      head: 'Rectangle: (0,0), (4,0), (4,3), (0,3)',
      body: 'A rectangle has corners (0, 0), (4, 0), (4, 3) and (0, 3). Use the coordinates to find the width and height, then the area.',
      steps: { steps: [
        { tex: '\\text{width} = |4 - 0| = 4', text: 'The bottom side has matching y-values, so subtract its x-values. The width is 4, and the top side is the same.' },
        { tex: '\\text{height} = |3 - 0| = 3', text: 'The left side has matching x-values, so subtract its y-values. The height is 3, and the right side is the same.' },
        { tex: 'A = 4 \\times 3', text: 'Use the rectangle formula with the two lengths. Width times height counts the unit squares inside the shape.' },
        { tex: '4 \\times 3 = 12', text: 'Multiply to finish. The grid shows 3 rows of 4 squares, and the answer is in square units.' },
      ], answer: '12\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Rectangle: (0,0), (5,0), (5,2), (0,2)',
      body: 'A rectangle has corners (0, 0), (5, 0), (5, 2) and (0, 2). Let the corners do the measuring, then find the area.',
      steps: { steps: [
        { tex: '\\text{width} = |5 - 0| = 5', text: 'The bottom side runs from (0, 0) to (5, 0). The y-values match, so subtract the x-values to get the width.' },
        { tex: '\\text{height} = |2 - 0| = 2', text: 'The left side runs from (0, 0) to (0, 2). The x-values match, so subtract the y-values to get the height.' },
        { tex: 'A = 5 \\times 2', text: 'Use width times height, because the sides run along the grid and the shape is a true rectangle.' },
        { tex: '5 \\times 2 = 10', text: 'Multiply to get 10. This is 2 rows of 5 unit squares, so the area is in square units.' },
      ], answer: '10\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Rectangle crossing zero',
      body: 'A rectangle has corners (−2, −1), (3, −1), (3, 2) and (−2, 2). Some coordinates are negative, so subtract carefully.',
      steps: { steps: [
        { tex: '\\text{width} = |3 - (-2)| = 5', text: 'The bottom side has matching y-values, so subtract its x-values. Subtracting the negative −2 turns into adding 2.' },
        { tex: '\\text{height} = |2 - (-1)| = 3', text: 'The right side has matching x-values, so subtract its y-values. Subtracting −1 turns into adding 1, giving 3.' },
        { tex: 'A = 5 \\times 3', text: 'Use the rectangle formula with width 5 and height 3. The shape crosses the axes, but its area is still length times width.' },
        { tex: '5 \\times 3 = 15', text: 'Multiply to get 15. Check the lengths by counting: 2 left of zero plus 3 right is 5, and 1 below plus 2 above is 3.' },
      ], answer: '15\\text{ square units}' },
      art: grid([{ p: [-2, -1], label: '(−2, −1)', on: 's' }, { p: [3, -1], label: '(3, −1)', on: 's' }, { p: [3, 2], label: '(3, 2)' }, { p: [-2, 2], label: '(−2, 2)' }], { shape: true, quiet: [-2, -1, 2, 3], x: [-4, 5], y: [-2, 3], sides: [{ from: [-2, -1], to: [3, -1], label: '5', on: 's' }, { from: [3, -1], to: [3, 2], label: '3', on: 'e', color: SKY }], title: 'A = 5 × 3 = 15', alt: 'A rectangle crossing both axes with corners (−2, −1), (3, −1), (3, 2) and (−2, 2), 5 wide and 3 tall' }),
    },
    {
      kind: 'example',
      head: 'Another way: count grid squares',
      body: 'A rectangle spans x = −3 to 4 and y = 0 to 5. Find its width by counting along the grid instead of subtracting.',
      steps: { steps: [
        { tex: '\\text{left of zero: } 3', text: 'Count the steps from x = −3 to the y-axis at zero. That is 3 unit steps on the left side of the axis.' },
        { tex: '\\text{right of zero: } 4', text: 'Count the steps from zero to x = 4. That is 4 unit steps on the right side of the axis.' },
        { tex: '3 + 4 = 7', text: 'Add the two counts, because the width is the whole walk across the axis and the two parts do not overlap.' },
        { tex: '|4 - (-3)| = 7', text: 'Check with subtraction. Subtracting −3 adds 3 to 4, so both methods give the same width.' },
      ], answer: '7\\text{ units}' },
    },
    { kind: 'protip', head: 'Say "distance," not "difference"', body: 'When you subtract coordinates, you\'re measuring a distance — so wrap it in absolute value and expect a positive number. |2 − 7| and |7 − 2| both equal 5. Order can\'t hurt you if you take the absolute value.' },
    {
      kind: 'trap',
      head: 'Trap: the "negative distance"',
      body: 'Computing 2 − 7 = −5 and calling a side −5 long is the classic slip. A negative just means you flipped the subtraction order. Take the absolute value: the length is 5, full stop.',
      art: numberLine(0, 8, [{ at: 7, label: 'x = 7', color: SKY }, { at: 2, label: 'x = 2', color: EMR }], { title: 'Count the steps from 2 to 7', span: { from: 2, to: 7, label: '5, not −5' }, caption: 'Subtracting the other way around flips the sign, but the gap on the line never changes.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: across the axes',
      body: 'A rectangle runs from x = −3 to 4 and from y = −2 to 3. Find its area and its perimeter.',
      steps: { steps: [
        { tex: '\\text{width} = |4 - (-3)| = 7', text: 'Find the horizontal length by subtracting the x-values. Subtracting −3 adds 3, so the width is 7.' },
        { tex: '\\text{height} = |3 - (-2)| = 5', text: 'Find the vertical length by subtracting the y-values. Subtracting −2 adds 2, so the height is 5.' },
        { tex: 'A = 7 \\times 5 = 35', text: 'For area, multiply width by height. That counts the unit squares inside, so the unit is square units.' },
        { tex: 'P = 2(7 + 5) = 24', text: 'For perimeter, add one width and one height, then double, since opposite sides are equal. Perimeter is a length.' },
      ], answer: 'A = 35\\text{ square units},\\ P = 24\\text{ units}' },
    },
    {
      kind: 'summary',
      head: 'Absolute value measures the grid',
      body: 'Same y → horizontal, length = |x₂ − x₁|. Same x → vertical, length = |y₂ − y₁|. Multiply horizontal × vertical for an axis-aligned rectangle\'s area. Distances are always positive!',
      table: { head: ['points share', 'subtract', 'gives'], rows: [['x', 'y-values', 'vertical side'], ['y', 'x-values', 'horizontal side']], mark: 0, note: 'Find the match first, and the subtraction picks itself.' },
    },
  ],
  '6.G-10': [
    {
      kind: 'objective',
      head: 'Wrap it up: surface area',
      body: 'Today you will compute surface area — the total area of every face of a prism — using nets. Cubes get a shortcut formula, and boxes get the three-pairs trick.',
      art: net(2, 3, 4, { top: '2 × 3', bottom: '2 × 3', left: '3 × 4', right: '3 × 4', front: '2 × 4', back: '2 × 4' }, { title: 'A 2 × 3 × 4 box, unfolded', note: '6 + 12 + 8 + 12 + 8 + 6 = 52', alt: 'The net of a 2 by 3 by 4 box, drawn to scale, with the size of each of its six faces' }),
    },
    {
      kind: 'concept',
      head: 'Nets show every face at once',
      body: 'A NET is the prism unfolded flat, like a cardboard box opened up. Every face becomes a rectangle you can see on paper. No face can hide from you in a net.',
      why: 'In a drawing of a box you can see only three faces and the other three are hidden. A net lays all of them flat, so you can count the rectangles and measure each with an ordinary area formula. A box always gives six rectangles in its net.',
      art: net(4, 3, 2, { top: 'top', bottom: 'bottom', left: 'left', right: 'right', front: 'front', back: 'back' }, { title: 'Nothing hidden around the back', caption: 'A drawing of a box hides three faces, and those are the ones people forget. A net shows all six.', alt: 'The net of a box with its six faces named top, bottom, left, right, front and back' }),
    },
    {
      kind: 'concept',
      head: 'Sum the faces, in square units',
      body: 'Surface area = the SUM of all the face areas. It measures covering — paint, wrapping paper, cardboard — so it comes out in SQUARE units. Add every face, skip none.',
      why: 'Paint or paper that covers a box goes on once, as one patch for each face with no gaps and no overlap. So the amount needed is the total of the patch areas. Each patch area is two lengths multiplied, which is why the answer is in square units.',
      formula: { tex: 'SA = \\text{all six face areas added}', note: 'Every face counted once, and the answer is in square units.', parts: [{ sym: '\\text{face}', means: 'one flat rectangle on the outside', tone: 'accent' }, { sym: '\\text{units}^2', means: 'because each face area is two lengths', tone: 'ok' }] },
      art: box3(2, 3, 4, { faces: { top: '6', front: '8', side: '12' }, title: 'Write the area on each face', note: 'seen 6 + 8 + 12, hidden 6 + 8 + 12', caption: 'Three faces show, three are hidden. All six together make 52.', alt: 'A 2 by 3 by 4 box with the areas 6, 8 and 12 written on its top, front and side' }),
    },
    {
      kind: 'concept',
      head: 'Cube shortcut: SA = 6s²',
      body: 'A cube has 6 identical square faces. One face has area s × s = s², so the whole cube has SA = 6 × s². Edge 3? One face is 9, so SA = 6 × 9 = 54.',
      why: 'Every face of a cube is a square with the same side s, so adding the six areas means adding s² six times. Repeated addition of the same number is multiplication, so it becomes 6 × s². Double the edge and every face is four times as big, so the surface is four times as big.',
      formula: { tex: 'SA = 6s^2', note: 'Every face of a cube is the same square, so one area times six.', parts: [{ sym: 's^2', means: 'the area of a single square face', tone: 'accent' }, { sym: '6', means: 'how many identical faces a cube has', tone: 'ok' }] },
      art: box3(3, 3, 3, { names: ['s', 's', 's'], faces: { top: 's²', front: 's²', side: 's²' }, title: 'Six faces, each s × s', note: 'SA = 6 × s²', caption: 'Every face is the same square, so find one and multiply by six.', alt: 'A cube with every edge labeled s and the area s squared written on each face you can see' }),
    },
    {
      kind: 'concept',
      head: 'Boxes: three pairs',
      body: 'A rectangular prism has 6 faces in 3 identical pairs: top & bottom, front & back, left & right. Compute the three different faces, add them, then DOUBLE the total. That\'s SA = 2 × (lw + lh + wh).',
      why: 'Opposite faces of a box are parallel and cut from the same two edges, so they match exactly. That means the six areas are really three areas, each used twice. For a 2 by 3 by 4 box the three faces are 6, 8 and 12, which add to 26, and doubling gives 52.',
      formula: { tex: 'SA = 2(lw + lh + wh)', note: 'Three different faces, each used twice. Half the work, same answer.', parts: [{ sym: 'lw + lh + wh', means: 'one of each of the three distinct faces', tone: 'accent' }, { sym: '2', means: 'because opposite faces always match', tone: 'ok' }] },
      art: net(4, 3, 2, { top: 'l × w', bottom: 'l × w', left: 'w × h', right: 'w × h', front: 'l × h', back: 'l × h' }, { title: 'Same color, same size', note: 'SA = 2(lw + lh + wh)', caption: 'Opposite faces match, so three areas doubled cover the whole box.', alt: 'The net of a box with matching faces in matching colours: two l by w, two w by h and two l by h' }),
    },
    {
      kind: 'example',
      head: 'How many faces?',
      body: 'How many faces does a rectangular prism have, and how can you be sure that you counted every one?',
      steps: { steps: [
        { tex: '\\text{top, bottom}', text: 'Name the first pair of opposite faces. The top and the bottom lie parallel to each other on opposite ends.' },
        { tex: '\\text{front, back; left, right}', text: 'Name the other two pairs. Opposite faces always come together, so a box has three pairs in total.' },
        { tex: '3 \\times 2 = 6', text: 'Count three pairs of two faces each. Every box has the same number of faces, whether it is a cube or not.' },
      ], answer: '6\\text{ faces}' },
      art: box3(4, 3, 2, { faces: { top: 'top', front: 'front', side: 'side' }, names: ['', '', ''], title: 'Each face you see has a hidden twin', note: '3 you see + 3 hidden = 6', alt: 'A box showing its top, front and side; the bottom, back and other side are hidden' }),
    },
    {
      kind: 'example',
      head: 'Cube with edge 3',
      body: 'Find the surface area of a cube with edge 3. All faces match, so find one face and use it six times.',
      steps: { steps: [
        { tex: '\\text{face} = 3 \\times 3', text: 'Every face of a cube is a square with side 3, because all of a cube\'s edges are the same length.' },
        { tex: 's^2 = 3^2 = 9', text: 'Work out the area of one face. A 3 by 3 square is covered by 9 unit squares.' },
        { tex: '6 \\times 9', text: 'A cube has six faces and all of them match, so multiply the single face area by 6 rather than adding six times.' },
        { tex: '6 \\times 9 = 54', text: 'Finish the multiplication. The answer is in square units, because it is a total of flat areas.' },
      ], answer: '54\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Cube with edge 5',
      body: 'Find the surface area of a cube with edge 5. Use the fact that one face repeated six times covers the cube.',
      steps: { steps: [
        { tex: '\\text{face} = 5 \\times 5', text: 'All faces of a cube are squares with side 5, so find one face and the other five are exactly the same.' },
        { tex: 's^2 = 25', text: 'Multiply 5 by 5 to get the area of one face. This is how many unit squares cover that single face.' },
        { tex: '6 \\times 25', text: 'Multiply by 6 because a cube has six faces. If you stopped before this step, you would have only one face.' },
        { tex: '6 \\times 25 = 150', text: 'Work out the product: 6 times 20 is 120 and 6 times 5 is 30, so together they make 150.' },
      ], answer: '150\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Prism 2 × 3 × 4, step by step',
      body: 'Find the surface area of a 2 × 3 × 4 prism. It has three different kinds of face, and each kind appears twice.',
      steps: { steps: [
        { tex: 'lw = 6,\\ lh = 8,\\ wh = 12', text: 'Find the three different face areas by multiplying pairs of edges: 2 × 3, 2 × 4 and 3 × 4.' },
        { tex: '6 + 8 + 12 = 26', text: 'Add one of each kind. This is the area of half of the box, because every face has a twin on the other side.' },
        { tex: '2 \\times 26', text: 'Double the sum to count each twin. The top matches the bottom, the front matches the back, and the sides match.' },
        { tex: '2 \\times 26 = 52', text: 'Multiply to finish. This agrees with the net, where the six faces 6, 12, 8, 12, 8 and 6 add up to 52.' },
      ], answer: '52\\text{ square units}' },
      art: net(2, 3, 4, { top: '6', bottom: '6', left: '12', right: '12', front: '8', back: '8' }, { title: 'The area of every face', note: '2 × (6 + 8 + 12) = 52', alt: 'The net of a 2 by 3 by 4 box with the areas of its faces: two 6s, two 12s and two 8s' }),
    },
    {
      kind: 'example',
      head: 'Prism 1 × 2 × 3',
      body: 'Find the surface area of a 1 × 2 × 3 prism using the three-pairs method.',
      steps: { steps: [
        { tex: 'lw = 2,\\ lh = 3,\\ wh = 6', text: 'Compute the three different faces by multiplying pairs of edges: 1 × 2, 1 × 3 and 2 × 3.' },
        { tex: '2 + 3 + 6 = 11', text: 'Add one of each kind of face. The sum covers exactly half of the surface of the prism.' },
        { tex: '2 \\times 11 = 22', text: 'Double it, because each face has a matching twin on the opposite side. This counts all six faces once each.' },
      ], answer: '22\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Same box, from the net',
      body: 'Unfold a 2 × 3 × 4 prism into its net of six rectangles. Add the faces one by one and see whether they agree with the formula.',
      steps: { steps: [
        { tex: '2 \\times 3 = 6 \\ (\\times 2)', text: 'Two of the rectangles in the net are 2 by 3. Each has area 6, and there are two of them, the top and the bottom.' },
        { tex: '2 \\times 4 = 8 \\ (\\times 2)', text: 'Two more rectangles are 2 by 4. Each has area 8, and they are the front and back, so there are two of them.' },
        { tex: '3 \\times 4 = 12 \\ (\\times 2)', text: 'The last two rectangles are 3 by 4. Each has area 12, and they are the two sides of the box.' },
        { tex: '6 + 6 + 8 + 8 + 12 + 12 = 52', text: 'Add all six faces one at a time. The total matches the formula 2(6 + 8 + 12), so both methods agree.' },
      ], answer: '52\\text{ square units}' },
    },
    {
      kind: 'example',
      head: 'Another way: six faces, not a formula',
      body: 'Find the surface area of a 2 × 5 × 6 prism by writing out the six faces in three pairs, not by memorizing a formula.',
      steps: { steps: [
        { tex: '2(2 \\times 5) = 20', text: 'The 2 by 5 faces come in a pair. Each has area 10, and there are two of them, so together they give 20.' },
        { tex: '2(5 \\times 6) = 60', text: 'The 5 by 6 faces come in a pair. Each has area 30, and there are two of them, so together they give 60.' },
        { tex: '2(2 \\times 6) = 24', text: 'The 2 by 6 faces come in a pair. Each has area 12, and there are two of them, so together they give 24.' },
        { tex: '20 + 60 + 24 = 104', text: 'Add the three pairs. Every face has now been counted exactly once, and the answer is in square units.' },
      ], answer: '104\\text{ square units}' },
    },
    { kind: 'protip', head: 'Three products, add, double', body: 'For any box, make just three multiplications: l × w, l × h, and w × h. Add the three answers, then double. That rhythm — three products, add, double — computes any prism\'s surface area in seconds.' },
    {
      kind: 'trap',
      head: 'Trap: surface area vs. volume',
      body: 'Multiplying 2 × 3 × 4 = 24 gives volume, not surface area, which is 52. Surface area ADDS face areas, in square units. Volume MULTIPLIES three edges, in cubic units. Wrapping or filling? Decide before you compute.',
      compare: { cols: [{ title: 'Surface area', tex: 'SA = 2(lw+lh+wh)', lines: ['The skin', 'Square units'], tone: 'accent' }, { title: 'Volume', tex: 'V = lwh', lines: ['The stuffing', 'Cubic units'], tone: 'ok' }], note: 'Wrapping it is surface area. Filling it is volume.' },
      art: box3(2, 3, 4, { cubes: true, title: 'Wrap it or fill it?', note: 'wrapping: 52, filling: 24', caption: 'The skin takes 52 squares. The inside takes 24 cubes.', alt: 'A 2 by 3 by 4 box built from unit cubes' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: surface to volume',
      body: 'A cube has a surface area of 150 square units. What is its volume? You cannot jump straight there, so find the edge first.',
      steps: { steps: [
        { tex: '150 \\div 6 = 25', text: 'A cube has six equal faces, so divide the surface area by 6. One face has an area of 25 square units.' },
        { tex: '5 \\times 5 = 25', text: 'Each face is a square, so ask which number times itself makes 25. That is 5, so the edge of the cube is 5.' },
        { tex: 'V = 5 \\times 5 \\times 5', text: 'Now you know the edge, so you can use the volume formula. Volume multiplies the edge three times, once for each direction.' },
        { tex: '25 \\times 5 = 125', text: 'Multiply to finish. The surface is 150 square units and the volume is 125 cubic units, two different measures of the same cube.' },
      ], answer: '125\\text{ cubic units}' },
    },
    { kind: 'summary', head: 'Every face counts', body: 'Unfold the prism into a net and add up ALL the face areas, in square units. Cube: SA = 6s². Box: find the three different faces, add, then double. Wrapping = surface area; filling = volume.' },
  ],
};
