import type { SlideBank } from './types';
import type { SlideArt } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, arcPath, art, circle, composite, dot, flow, line, path, polygon, rect, rightMark, rightTriangle, text } from '../slideArt';
import { boxFig, circleAnglesFig, cylinderFig, doubledCube, gridShapes, netFig, polar, polyFig, polygonFig, pyramidInBox, quadFamily, sectorFig, squaresOnSides, tangentFig } from './geoArt';

// Geometry slide decks, units 8-14: the Pythagorean theorem, right-triangle
// trigonometry, polygons, circles, area, surface area and volume, and
// transformations on the coordinate plane.

/** Quadrilateral WXYZ on a circle: W = 70° stands on a 140° arc, Y = 110° on the other 220°. */
function cyclicFig(): SlideArt {
  const cx = 200, cy = 142, R = 86;
  const at = { W: 180, X: 70, Y: 10, Z: -70 };
  const P = Object.fromEntries(Object.entries(at).map(([n, a]) => [n, polar(cx, cy, a, R)])) as Record<string, [number, number]>;
  let b = text(200, 22, 'Opposite angles share the whole circle', { size: 12, fill: VIO });
  b += circle(cx, cy, R, INK, 'none', 2);
  b += path(arcPath(cx, cy, R, -70, 70), SKY, 4.5) + path(arcPath(cx, cy, R, 70, 290), ROSE, 4.5);
  b += polygon([P.W, P.X, P.Y, P.Z], AMB, `${AMB}18`, 2.4);
  for (const [n, a] of Object.entries(at)) {
    const [lx, ly] = polar(cx, cy, a, R + 15);
    b += dot(P[n][0], P[n][1], 4, INK) + text(lx, ly + 5, n, { size: 13 });
  }
  b += text(P.W[0] + 28, P.W[1] + 5, '70°', { size: 13, fill: SKY });
  b += text(P.Y[0] - 26, P.Y[1] + 9, '110°', { size: 13, fill: ROSE });
  b += text(312, 118, 'arc 140°', { size: 12, fill: SKY, anchor: 'start' });
  b += text(118, 78, 'arc 220°', { size: 12, fill: ROSE, anchor: 'end' });
  return art('Quadrilateral WXYZ with all four corners on a circle, angle W 70 degrees and angle Y 110 degrees', b, 'Arcs: 140° + 220° = 360°. Angles: 70° + 110° = 180°.');
}

/** A chord of 16 in a circle of radius 10, 6 from the center. */
function chordFig(): SlideArt {
  const cx = 200, cy = 140, R = 90;
  const y = cy - 0.6 * R, half = 0.8 * R;
  let b = text(200, 22, 'Half chord, distance, radius', { size: 12, fill: VIO });
  b += circle(cx, cy, R, INK, 'none', 2);
  b += line(cx - half, y, cx + half, y, AMB, 3);
  b += line(cx, cy, cx, y, ROSE, 2.4, '6 5') + rightMark(cx, y, 270, 0, 10);
  b += line(cx, cy, cx + half, y, SKY, 2.4) + dot(cx, cy, 4, INK);
  b += text(cx - half / 2, y - 8, '8', { size: 13, fill: AMB }) + text(cx + half / 2, y - 8, '8', { size: 13, fill: AMB });
  b += text(cx - 10, (cy + y) / 2 + 5, 'd = 6', { size: 13, fill: ROSE, anchor: 'end' });
  b += text(cx + half / 2 + 10, (cy + y) / 2 + 14, '10', { size: 13, fill: SKY, anchor: 'start' });
  return art('A chord of 16 in a circle of radius 10, with the perpendicular of length 6 from the center cutting it in half', b, 'The radius is the hypotenuse: 6² + 8² = 10².');
}

export const GEO_SLIDES_U08_14: SlideBank = {
  // ---------------- GEO-8 — Right triangles and the Pythagorean theorem ----------------
  'GEO-8': [
    {
      kind: 'objective',
      head: 'The square corner rule',
      body: 'A right triangle with legs 6 and 8 has a longest side, the hypotenuse, of exactly 10. The rule behind it is the Pythagorean theorem. Today you will use it, run it backwards, and find distances on a grid.',
      art: rightTriangle({ opp: '6', adj: '8', hyp: '10', shape: { opp: 3, adj: 4 }, title: '6² + 8² = 10²', caption: '36 + 64 = 100.' }),
    },
    {
      kind: 'concept',
      head: 'The Pythagorean theorem',
      body: 'In a right triangle, the squares of the two legs add up to the square of the hypotenuse. The hypotenuse is the longest side, across from the right angle.',
      art: squaresOnSides(),
      why: 'Draw a square on each side of the triangle. The two small squares have areas a² and b², and the big square on the hypotenuse has area c². The theorem says the two small squares together cover exactly the big one. With sides 3, 4 and 5, the small squares hold 9 and 16 unit squares, and the big one holds 25.',
      formula: { tex: 'a^2 + b^2 = c^2', note: 'c is always the hypotenuse.', parts: [{ sym: 'a,\\ b', means: 'the legs that form the right angle', tone: 'accent' }, { sym: 'c', means: 'the hypotenuse, across from the right angle', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'The converse: is it a right triangle?',
      body: 'Run the theorem backwards. Let c be the longest side and compare a² + b² with c². If they are equal, the triangle has a right angle. If not, the table tells you which kind it is.',
      why: 'Fix two sides a and b and swing them open like a pair of scissors. At exactly 90° the third side is c, where c² = a² + b². Open the angle wider and the third side must be longer, so c² is bigger than a² + b² (obtuse). Close it and the third side shrinks (acute).',
      table: { head: ['Compare a² + b² with c²', 'Triangle'], rows: [['equal', 'right'], ['bigger', 'acute'], ['smaller', 'obtuse']] },
    },
    {
      kind: 'concept',
      head: 'The distance formula is Pythagoras',
      body: 'The distance between two points is the hypotenuse of a right triangle whose legs are the changes in x and y.',
      why: 'Any two points on a grid can be joined by a slanted segment. Drop a vertical line from one point and run a horizontal line from the other, and they meet at a right angle. The horizontal side has length x₂ − x₁, the vertical side has length y₂ − y₁, and the slanted segment is the hypotenuse.',
      formula: { tex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}', note: 'Legs are the run and the rise.', parts: [{ sym: 'x_2 - x_1', means: 'the horizontal leg', tone: 'accent' }, { sym: 'y_2 - y_1', means: 'the vertical leg', tone: 'ok' }] },
      art: gridShapes([{ pts: [[1, 1], [7, 1], [7, 9]], color: AMB }], { range: { x: [0, 10], y: [0, 10] }, title: 'From (1, 1) to (7, 9)', alt: 'The points (1, 1) and (7, 9) on a grid joined by a slanted segment, with a horizontal leg of 6 and a vertical leg of 8', caption: '6² + 8² = 100, so the distance is √100 = 10.', extra: (ax) => rightMark(ax.X(7), ax.Y(1), 180, 90, 11) + dot(ax.X(1), ax.Y(1), 5, ROSE) + dot(ax.X(7), ax.Y(9), 5, ROSE) + text(ax.X(4), ax.Y(1) + 15, '7 − 1 = 6', { size: 13, fill: SKY }) + text(ax.X(7) + 8, ax.Y(5) + 5, '9 − 1 = 8', { size: 13, fill: EMR, anchor: 'start' }) + text(ax.X(3.7), ax.Y(5.4), 'distance', { size: 13, fill: ROSE, anchor: 'end' }) }),
    },
    {
      kind: 'example',
      head: 'Hypotenuse: legs 9 and 12',
      body: 'You know both legs of a right triangle and want the side across from the right angle. Which theorem connects the three sides, and what do you do with it?',
      art: rightTriangle({ opp: '9', adj: '12', hyp: 'c = ?', shape: { opp: 9, adj: 12 }, title: 'Legs 9 and 12', caption: 'c is across from the right angle.' }),
      steps: { steps: [
        { tex: 'a^2 + b^2 = c^2', text: 'Start with the Pythagorean theorem. It applies because the triangle has a right angle, and it links the two legs a and b to the hypotenuse c.' },
        { tex: '9^2 + 12^2 = 81 + 144', text: 'Put in the legs and square each one. Squaring means multiplying a number by itself, so 9 × 9 is 81 and 12 × 12 is 144.' },
        { tex: 'c^2 = 225', text: 'Add the two squares. The sum is c², the square of the hypotenuse, not yet the hypotenuse itself, so there is one more step.' },
        { tex: 'c = \\sqrt{225} = 15', text: 'Take the positive square root to undo the squaring. A length cannot be negative, so we keep only 15, and check that 15 is longer than both legs.' },
      ], answer: 'c = 15' },
    },
    {
      kind: 'example',
      head: 'A missing leg: hypotenuse 13, leg 5',
      body: 'You know the hypotenuse and one leg and want the other leg. The theorem still works, but the unknown now sits on the other side. What changes?',
      steps: { steps: [
        { tex: '5^2 + b^2 = 13^2', text: 'Write the theorem with 13 alone on the right, because 13 is the hypotenuse, the side across from the right angle. The unknown leg is b.' },
        { tex: 'b^2 = 13^2 - 5^2 = 169 - 25', text: 'Subtract 5² from both sides to get b² alone. This is why a missing leg means subtracting: the hypotenuse squared is the biggest piece.' },
        { tex: 'b^2 = 144', text: 'Finish the subtraction: 169 minus 25 is 144. Check that it is positive and smaller than 169, as a leg squared must be.' },
        { tex: 'b = \\sqrt{144} = 12', text: 'Take the positive square root, because a length is positive. The leg is 12, shorter than the hypotenuse 13, so the answer makes sense.' },
      ], answer: 'b = 12' },
    },
    {
      kind: 'example',
      head: 'Another way: spot a triple',
      body: 'Instead of squaring, look for a famous whole-number right triangle hiding in the numbers. Do the legs 9 and 12 match a scaled version of one?',
      steps: { steps: [
        { tex: '9 = 3 \\times 3,\\quad 12 = 3 \\times 4', text: 'Divide each leg by 3 and see what you get. 9 ÷ 3 is 3 and 12 ÷ 3 is 4, so the legs are the 3 and 4 of the 3-4-5 triangle, each tripled.' },
        { tex: '3^2 + 4^2 = 9 + 16 = 25 = 5^2', text: 'The 3-4-5 triangle is a true right triangle, because 3² + 4² equals 5². So the hypotenuse of the small one is 5.' },
        { tex: '5 \\times 3 = 15', text: 'Scaling every side of a triangle by the same number gives a similar triangle with the same angles, so it is still a right triangle. Triple the hypotenuse too.' },
        { tex: '9^2 + 12^2 = 81 + 144 = 225 = 15^2', text: 'Check with the theorem to be safe. The squares add to 225, which is 15², so the shortcut agrees with the long method.' },
      ], answer: 'c = 15' },
      table: { head: ['Triple', 'Scaled'], rows: [['3, 4, 5', '9, 12, 15'], ['5, 12, 13', '10, 24, 26'], ['8, 15, 17', '16, 30, 34']], mark: 0, note: 'Multiply every side by the same number.' },
    },
    {
      kind: 'example',
      head: 'Special triangles: 45-45-90',
      body: 'A 45-45-90 triangle is half of a square, so its two legs are equal. How long is the hypotenuse when each leg is 7?',
      steps: { steps: [
        { tex: 'a = b = 7', text: 'The two acute angles are both 45°, and equal angles sit across from equal sides, so the legs are equal. Both legs are 7.' },
        { tex: 'c^2 = 7^2 + 7^2 = 49 + 49 = 98', text: 'Use the Pythagorean theorem because the triangle is right. Each leg squared is 49, and adding two of them gives 98.' },
        { tex: 'c = \\sqrt{98} = \\sqrt{49 \\cdot 2}', text: 'Take the square root and pull out the biggest perfect square. 98 is 49 times 2, and 49 is a perfect square, so it can come out of the root.' },
        { tex: 'c = 7\\sqrt{2}', text: 'The square root of 49 is 7, leaving √2 inside. This shows the pattern: in any 45-45-90 triangle the hypotenuse is a leg times √2.' },
      ], answer: 'c = 7\\sqrt{2}' },
      art: polyFig([[125, 214], [275, 214], [275, 64]], { angles: ['45°', '90', '45°'], sides: ['7', '7', 'c'], extra: line(125, 214, 125, 64, INK, 1.6, '5 5') + line(125, 64, 275, 64, INK, 1.6, '5 5'), title: 'Half a square', alt: 'A square of side 7 cut along its diagonal. The half is a right triangle with two 45 degree angles and hypotenuse c.', caption: 'The diagonal c is the hypotenuse.' }),
    },
    {
      kind: 'example',
      head: 'Is 7, 24, 25 a right triangle?',
      body: 'Given three side lengths, is there a right angle? Use the converse of the Pythagorean theorem and compare squares.',
      steps: { steps: [
        { tex: 'c = 25', text: 'Pick the longest side to be c. In a right triangle the hypotenuse is always the longest side, so it is the only one that can play that role.' },
        { tex: '7^2 + 24^2 = 49 + 576 = 625', text: 'Square the two shorter sides and add them. 7 × 7 is 49 and 24 × 24 is 576, and they add to 625.' },
        { tex: '25^2 = 625', text: 'Square the longest side so you can compare. 25 × 25 is 625, and the comparison needs the same kind of number on both sides.' },
        { tex: '7^2 + 24^2 = 25^2', text: 'The two numbers are equal, so by the converse of the theorem the triangle has a right angle, opposite the side of length 25.' },
      ], answer: '\\text{Yes, it is a right triangle}' },
      formula: { tex: '7^2 + 24^2 = 625 = 25^2', note: 'Equal, so there is a right angle.', parts: [{ sym: '7^2 + 24^2', means: 'the two shorter sides squared', tone: 'accent' }, { sym: '25^2', means: 'the longest side squared', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: 30-60-90',
      body: 'An equilateral triangle has sides of 10. Sketch it and cut it in half from the top corner straight down. Each half is a 30-60-90 triangle. Find its three sides.',
      steps: { steps: [
        { tex: '60^\\circ,\\ 90^\\circ,\\ 30^\\circ', text: 'The bottom corner keeps its 60° angle. The cut meets the base at 90°, and it splits the top 60° angle into two 30° angles.' },
        { tex: '\\text{hypotenuse} = 10,\\quad \\text{short leg} = 10 \\div 2 = 5', text: 'The slanted side is a full side of the equilateral triangle, 10. The cut lands in the middle of the base, so the short leg, across from 30°, is half of 10.' },
        { tex: 'h^2 = 10^2 - 5^2 = 75', text: 'The cut itself is the long leg, across from 60°. Use the Pythagorean theorem and subtract, because 10 is the hypotenuse and h is a leg.' },
        { tex: 'h = \\sqrt{75} = \\sqrt{25 \\cdot 3} = 5\\sqrt{3}', text: 'Pull the perfect square 25 out of the root to get simplest radical form. The long leg is 5√3, about 8.66, which is shorter than 10.' },
        { tex: 'x,\\ x\\sqrt{3},\\ 2x', text: 'This is the pattern for every 30-60-90 triangle. Halve the hypotenuse to get the short leg x, then multiply x by √3 to get the long leg.' },
      ], answer: '5,\\ 5\\sqrt{3},\\ 10' },
      art: rightTriangle({ opp: '5√3', adj: '5', hyp: '10', angle: '60°', shape: { opp: 1.732, adj: 1 }, title: 'Half of an equilateral triangle', caption: 'Short leg 5 across from 30°; long leg 5√3 across from 60°.' }),
    },
    {
      kind: 'protip',
      head: 'Find the hypotenuse first',
      body: 'Before writing the formula, find the side across from the right angle. That one goes alone on the right. Adding when you should subtract is the most common slip.',
      art: flow([{ label: 'Find the right angle', color: SKY }, { label: 'The side across it is c', color: AMB }, { label: 'Missing c? Add. Missing a leg? Subtract.', color: EMR }], { title: 'Add or subtract?', horizontal: false, caption: 'Knowing c decides the operation.' }),
    },
    {
      kind: 'trap',
      head: 'The hypotenuse is never a leg',
      body: 'A right triangle has hypotenuse 13 and one leg 5. Writing 5² + 13² = c² gives a "hypotenuse" longer than 13, which is impossible. The hypotenuse always stands alone on one side.',
      compare: { cols: [{ title: 'Wrong', tex: '5^2 + 13^2 = c^2', lines: ['Treated 13 as a leg'], tone: 'bad' }, { title: 'Right', tex: '5^2 + b^2 = 13^2', lines: ['13 is the hypotenuse'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: distance from (−2, 3) to (4, −5)',
      body: 'Treat the two points as the ends of the hypotenuse of a right triangle. Find the horizontal and vertical legs, then use Pythagoras.',
      steps: { steps: [
        { tex: '\\Delta x = 4 - (-2) = 6', text: 'Find the horizontal leg by subtracting the x-coordinates. Subtracting a negative adds, so 4 − (−2) is 6.' },
        { tex: '\\Delta y = -5 - 3 = -8', text: 'Find the vertical leg the same way with the y-coordinates. It comes out negative because the second point is lower, but we only need its length, 8.' },
        { tex: 'd^2 = 6^2 + (-8)^2 = 36 + 64 = 100', text: 'Square both legs and add, as in the Pythagorean theorem. Squaring makes the negative sign disappear: (−8)² is 64.' },
        { tex: 'd = \\sqrt{100} = 10', text: 'Take the positive square root to turn d² into the distance. This is the distance formula, which is just the Pythagorean theorem on a grid.' },
      ], answer: 'd = 10' },
    },
    {
      kind: 'summary',
      head: 'Pythagoras, wrapped up',
      body: 'In a right triangle, a² + b² = c², with c the hypotenuse. Run backwards, it tests for a right angle. On a grid, it gives the distance between two points. Some triangles are worth knowing by heart.',
      table: { head: ['Triangle', 'Sides'], rows: [['3-4-5', '3, 4, 5'], ['45-45-90', 'x, x, x√2'], ['30-60-90', 'x, x√3, 2x']] },
    },
  ],

  // ---------------- GEO-9 — Right-triangle trigonometry ----------------
  'GEO-9': [
    {
      kind: 'objective',
      head: 'Angles that measure distance',
      body: 'In a right triangle, one angle and one side are enough to find any other side. That is how surveyors measure a tree without climbing it. Today you will use sine, cosine and tangent.',
      art: rightTriangle({ opp: 'opposite', adj: 'adjacent', hyp: 'hypotenuse', angle: 'θ', title: 'Sides named from the angle θ', caption: 'Opposite is across from θ; adjacent touches it.' }),
    },
    {
      kind: 'concept',
      head: 'SOH-CAH-TOA',
      body: 'Each ratio divides two sides. Sine is opposite over hypotenuse. Cosine is adjacent over hypotenuse. Tangent is opposite over adjacent.',
      why: 'Any two right triangles with the same acute angle are similar, so their sides are in the same proportion no matter how big they are. That means opposite ÷ hypotenuse depends only on the angle. Sine, cosine and tangent are just names for those fixed ratios.',
      formula: { tex: '\\begin{gathered} \\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}} \\qquad \\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}} \\\\[4pt] \\tan\\theta = \\frac{\\text{opp}}{\\text{adj}} \\end{gathered}', note: 'SOH, CAH, TOA.', parts: [{ sym: '\\text{opp}', means: 'the side across from θ', tone: 'accent' }, { sym: '\\text{adj}', means: 'the leg touching θ', tone: 'ok' }, { sym: '\\text{hyp}', means: 'the longest side', tone: 'warn' }] },
    },
    {
      kind: 'concept',
      head: 'Choosing the ratio',
      body: 'Mark the side you know and the side you want. Name each one from the angle: opposite, adjacent or hypotenuse. Then pick the ratio that uses exactly those two.',
      why: 'Each ratio uses exactly two of the three sides and leaves the third out. If your known side and your wanted side are the two named in a ratio, that ratio gives one equation with one unknown. A ratio that includes the unused side would have two unknowns.',
      table: { head: ['Know and want', 'Use'], rows: [['opposite & hypotenuse', 'sin'], ['adjacent & hypotenuse', 'cos'], ['opposite & adjacent', 'tan']] },
    },
    {
      kind: 'concept',
      head: 'Inverse trig finds the angle',
      body: 'When you know two sides and want the angle, use the inverse. It turns a ratio back into the angle it came from. Sine and cosine have inverses too, written sin⁻¹ and cos⁻¹.',
      why: 'A trig ratio takes an angle and gives a number. The inverse runs the machine backwards: you hand it the number and it returns the angle. Since tan 45° = 1, we get tan⁻¹(1) = 45°, the same way a square root undoes squaring.',
      formula: { tex: '\\theta = \\tan^{-1}\\!\\left(\\tfrac{\\text{opp}}{\\text{adj}}\\right)', note: 'The inverse undoes the ratio.', parts: [{ sym: '\\tan^{-1}', means: 'the angle whose tangent is this ratio', tone: 'accent' }, { sym: '\\theta', means: 'the angle you are finding', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'A side: angle 35°, hypotenuse 20, find opposite',
      body: 'You know an angle and the hypotenuse, and you want the side across from the angle. Which of sine, cosine and tangent uses exactly those two sides?',
      art: rightTriangle({ opp: 'x', hyp: '20', angle: '35°', shape: { opp: 0.7, adj: 1 }, title: 'Know the hypotenuse, want the opposite', caption: 'x is across from the 35° angle.' }),
      steps: { steps: [
        { tex: '\\text{opp and hyp} \\Rightarrow \\sin', text: 'Label the sides from the 35° angle. We know the hypotenuse and want the opposite side, and sine, SOH, is the ratio of opposite to hypotenuse.' },
        { tex: '\\sin 35^\\circ = \\frac{x}{20}', text: 'Write the ratio with the numbers in place: sine of the angle equals the opposite side x over the hypotenuse 20.' },
        { tex: 'x = 20 \\sin 35^\\circ', text: 'Multiply both sides by 20 to get x alone. Multiplying by 20 undoes the division by 20.' },
        { tex: 'x \\approx 20(0.5736) \\approx 11.5', text: 'Use a calculator in degree mode, where sin 35° is about 0.5736, then multiply by 20. The opposite side is shorter than the hypotenuse, which is a good check.' },
      ], answer: 'x \\approx 11.5' },
    },
    {
      kind: 'example',
      head: 'An angle: opposite 8, adjacent 15',
      body: 'You know two sides and want the angle between the base and the hypotenuse. Which ratio uses the opposite and adjacent sides?',
      steps: { steps: [
        { tex: '\\text{opp and adj} \\Rightarrow \\tan', text: 'The sides we know are the opposite and the adjacent leg, and tangent, TOA, is opposite over adjacent. So tangent is the right ratio.' },
        { tex: '\\tan\\theta = \\frac{8}{15} \\approx 0.5333', text: 'Write the ratio and divide. This gives the tangent of the angle as a number, not the angle itself.' },
        { tex: '\\theta = \\tan^{-1}(0.5333)', text: 'Apply the inverse tangent to both sides. It is the button that turns a tangent value back into the angle that produced it.' },
        { tex: '\\theta \\approx 28.1^\\circ', text: 'Read the calculator, in degree mode. The answer is below 45°, which makes sense because the opposite side 8 is shorter than the adjacent side 15.' },
      ], answer: '\\theta \\approx 28.1^\\circ' },
    },
    {
      kind: 'example',
      head: 'Angle of elevation: a 50 ft tree',
      body: 'You stand 40 ft from a 50 ft tree on level ground and look up at its top. The tree, the ground and your line of sight make a right triangle. What is the angle of elevation θ? (Ignore your eye height.)',
      steps: { steps: [
        { tex: '\\text{opp} = 50,\\ \\text{adj} = 40', text: 'The tree is straight up, so it is the side opposite the angle where you stand, 50 ft. The ground distance touches the angle, so it is the adjacent leg, 40 ft.' },
        { tex: '\\tan\\theta = \\frac{50}{40} = 1.25', text: 'Both known sides are the opposite and adjacent, so use tangent. Divide 50 by 40 to get 1.25.' },
        { tex: '\\theta = \\tan^{-1}(1.25)', text: 'Use the inverse tangent to turn the ratio into an angle, since the angle is what we want to find.' },
        { tex: '\\theta \\approx 51.3^\\circ', text: 'Calculate in degree mode. The result is a little over 45°, which makes sense because the tree is taller than the distance from it.' },
      ], answer: '\\theta \\approx 51.3^\\circ' },
      art: rightTriangle({ opp: '50 ft', adj: '40 ft', angle: 'θ', shape: { opp: 5, adj: 4 }, title: 'Looking up: elevation', caption: 'The angle is measured up from the ground.' }),
    },
    {
      kind: 'example',
      head: 'Another way: use the other acute angle',
      body: 'Solve the same 20-hypotenuse triangle from the other corner. In a right triangle the two acute angles add to 90°, so one angle gives you the other.',
      steps: { steps: [
        { tex: '90^\\circ - 35^\\circ = 55^\\circ', text: 'The three angles of a triangle add to 180° and the right angle uses 90°, so the two acute angles share 90°. The other angle is 90° − 35° = 55°.' },
        { tex: 'x \\text{ is adjacent to } 55^\\circ', text: 'The side opposite 35° runs from the 35° corner to the right angle, so it touches the 55° angle. From the 55° angle it is the adjacent side.' },
        { tex: '\\cos 55^\\circ = \\frac{x}{20}', text: 'Adjacent and hypotenuse means cosine, CAH. Write the ratio using the 55° angle.' },
        { tex: 'x = 20\\cos 55^\\circ \\approx 20(0.5736) \\approx 11.5', text: 'Multiply by 20 and evaluate. The answer matches 20 sin 35°, because cos 55° and sin 35° are the same number for complementary angles.' },
      ], answer: 'x \\approx 11.5' },
      formula: { tex: '20 \\sin 35^\\circ = 20 \\cos 55^\\circ', note: 'Sine of an angle is cosine of its complement.', parts: [{ sym: '35^\\circ', means: 'one acute angle', tone: 'accent' }, { sym: '55^\\circ', means: 'its complement', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: angle of depression',
      body: 'From the top of a 60 m cliff, the angle of depression to a boat is 25°. How far is the boat from the base? Sketch the cliff, the horizontal line from the top, and the line of sight down. Then decide which angle is inside the right triangle.',
      steps: { steps: [
        { tex: '\\angle \\text{at boat} = 25^\\circ', text: 'The horizontal line at the top is parallel to the sea. A line of sight crossing two parallel lines makes equal alternate angles, so the 25° depression equals the angle of elevation at the boat.' },
        { tex: '\\tan 25^\\circ = \\frac{60}{d}', text: 'The cliff height 60 is opposite the 25° angle and the distance d is adjacent. Opposite and adjacent means tangent.' },
        { tex: 'd = \\frac{60}{\\tan 25^\\circ}', text: 'Multiply both sides by d, then divide both sides by tan 25°. The unknown is in the denominator, so it ends up with tan below 60.' },
        { tex: 'd \\approx \\frac{60}{0.4663} \\approx 129', text: 'Calculate in degree mode, where tan 25° is about 0.4663. The boat is about 129 m from the base, far away because the angle is small.' },
      ], answer: 'd \\approx 129 \\text{ m}' },
      art: polyFig([[60, 206], [330, 206], [330, 80]], { angles: ['25°', '90', ''], sides: ['distance d', '60 m', ''], extra: line(60, 80, 330, 80, INK, 1.8, '6 5') + path(arcPath(330, 80, 34, 180, 205), ROSE, 2.4) + text(284, 97, '25°', { size: 14, fill: ROSE, anchor: 'end' }) + text(52, 201, 'boat', { size: 13, anchor: 'end' }) + text(330, 68, 'cliff top', { size: 13 }), title: 'Depression at the top = elevation at the boat', alt: 'A 60 meter cliff with a horizontal dashed line from the top and a line of sight down to a boat. The angle below the horizontal and the angle at the boat are both 25 degrees.', caption: 'The dashed line and the sea are parallel, so the two angles match.' }),
    },
    {
      kind: 'example',
      head: 'Cosine: adjacent from hypotenuse',
      body: 'A 10 m ramp rises at 12°. How much ground does it cover? The ramp, the ground and the vertical rise form a right triangle. The ramp is the hypotenuse and the ground distance touches the 12° angle, so it is adjacent.',
      steps: { steps: [
        { tex: '\\text{adj and hyp} \\Rightarrow \\cos', text: 'We know the hypotenuse, 10 m, and want the adjacent side. Cosine, CAH, is adjacent over hypotenuse, so it fits.' },
        { tex: '\\cos 12^\\circ = \\frac{x}{10}', text: 'Write the ratio with the angle and the sides in place, using x for the ground distance.' },
        { tex: 'x = 10\\cos 12^\\circ', text: 'Multiply both sides by 10 to isolate x, since multiplying by 10 undoes the division by 10 on the right.' },
        { tex: 'x \\approx 10(0.9781) \\approx 9.78', text: 'Evaluate in degree mode, where cos 12° is about 0.9781. The ground distance is just under 10 m because a gentle ramp is almost flat.' },
      ], answer: 'x \\approx 9.78 \\text{ m}' },
      table: { head: ['Know', 'Want', 'Ratio'], rows: [['hyp = 10', 'adjacent', 'cos'], ['angle = 12°', '10 cos 12°', '≈ 9.78 m']], mark: 1 },
    },
    {
      kind: 'protip',
      head: 'Check calculator mode',
      body: 'Your calculator must be in DEGREE mode for these problems. In radian mode, sin 30 gives −0.988 instead of 0.5 — a quick test that catches it.',
      formula: { tex: '\\sin 30^\\circ = 0.5', note: 'If you get anything else, switch to degrees.', parts: [{ sym: '30^\\circ', means: 'degrees, not radians', tone: 'accent' }, { sym: '0.5', means: 'the check value', tone: 'ok' }] },
    },
    {
      kind: 'trap',
      head: 'Adjacent is not the hypotenuse',
      body: 'Both touch the angle, but the hypotenuse is the long side across from the right angle. Adjacent is the other side touching the angle.',
      art: rightTriangle({ opp: 'opposite', adj: 'adjacent', hyp: 'hypotenuse', angle: 'θ', title: 'Two sides touch θ', caption: 'The hypotenuse faces the square corner. The other one is adjacent.' }),
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two angles of elevation',
      body: 'From 100 m away, the angle of elevation to the top of a tower is 30°. How tall is it, and how far away are you when the angle is 45°? Each view forms a right triangle. First find the height from the 100 m view, then use that same height at 45°.',
      steps: { steps: [
        { tex: '\\tan 30^\\circ = \\frac{h}{100}', text: 'The tower height h is opposite the 30° angle and the 100 m is adjacent. Opposite and adjacent means tangent.' },
        { tex: 'h = 100\\tan 30^\\circ \\approx 57.7', text: 'Multiply both sides by 100 and evaluate tan 30° ≈ 0.5774. The tower is about 57.7 m tall.' },
        { tex: '\\tan 45^\\circ = \\frac{57.7}{d}', text: 'The tower has not changed, so the height is still 57.7. At 45° the new ground distance d is adjacent.' },
        { tex: 'd = \\frac{57.7}{1} = 57.7', text: 'Since tan 45° = 1, divide 57.7 by 1. At 45° the opposite and adjacent legs are equal, so you are standing 57.7 m away.' },
      ], answer: 'h \\approx 57.7 \\text{ m},\\ d \\approx 57.7 \\text{ m}' },
    },
    {
      kind: 'summary',
      head: 'Right-triangle trig, wrapped up',
      body: 'Name opposite, adjacent and hypotenuse from the angle. SOH-CAH-TOA picks the ratio, and inverse trig finds an angle. An angle of elevation is measured up from horizontal. An angle of depression is measured down.',
      table: { head: ['Ratio', 'Sides'], rows: [['sin', 'opp / hyp'], ['cos', 'adj / hyp'], ['tan', 'opp / adj']] },
    },
  ],

  // ---------------- GEO-10 — Quadrilaterals and polygons ----------------
  'GEO-10': [
    {
      kind: 'objective',
      head: 'Angles of any polygon',
      body: 'The six angles of any hexagon add to 720°. In a regular hexagon they are all equal, so each is 120°. Today you will sort the special quadrilaterals and find the angles of any polygon.',
      art: polygonFig(6, { inside: '720° in all', interior: '120° each', title: 'A regular hexagon', caption: 'Six equal angles share 720°.' }),
    },
    {
      kind: 'concept',
      head: 'Interior angle sum',
      body: 'Pick one corner and cut the polygon into triangles from it. A polygon with n sides makes n − 2 triangles, and the angles of each one add to 180°.',
      art: polygonFig(6, { fan: true, title: 'A hexagon holds 4 triangles', alt: 'A hexagon cut into 4 triangles by the diagonals from one corner', caption: '6 sides, 4 triangles: 4 × 180° = 720°.' }),
      why: 'Pick one corner and draw a diagonal to every corner that is not next to it. That cuts the polygon into triangles, and it always takes two fewer triangles than sides. A hexagon gives 4 triangles, so 4 × 180° = 720°.',
      formula: { tex: 'S = (n - 2) \\times 180^\\circ', note: 'Triangles inside, times 180.', parts: [{ sym: 'n', means: 'the number of sides', tone: 'accent' }, { sym: 'n - 2', means: 'triangles you can cut it into', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Exterior angles add to 360°',
      body: 'Walk around any convex polygon and you turn one full circle. So the exterior angles always add to 360°, whatever the number of sides.',
      why: 'Imagine walking around the polygon, turning at each corner by the exterior angle. When you are back at the start, facing the way you began, you have turned exactly one full circle. A full circle is 360°, so the turns must add to 360° for any convex polygon.',
      formula: { tex: '\\text{each exterior} = \\frac{360^\\circ}{n}', note: 'For a regular polygon.', parts: [{ sym: '360^\\circ', means: 'one full turn around the shape', tone: 'accent' }, { sym: 'n', means: 'equal turns, one per corner', tone: 'ok' }] },
      art: polygonFig(5, { exterior: '72°', title: 'A regular pentagon turns 72° at each corner', caption: '5 × 72° = 360°.' }),
    },
    {
      kind: 'concept',
      head: 'The quadrilateral family',
      body: 'A parallelogram has two pairs of parallel sides. Add right angles for a rectangle, or equal sides for a rhombus. A square has both. A trapezoid is outside this family: it has just one pair of parallel sides.',
      why: 'A rectangle is a parallelogram with right angles, so it keeps every parallelogram fact. A square has every property of both a rectangle and a rhombus. Diagonals follow the same pattern: in every parallelogram they bisect each other, in a rectangle they are also equal, and in a rhombus they are also perpendicular.',
      art: quadFamily(),
    },
    {
      kind: 'example',
      head: 'Angle sum of an octagon',
      body: 'An octagon has 8 sides and you want the total of its interior angles. Cut it into triangles, because every triangle has a known angle sum of 180°.',
      art: polygonFig(8, { fan: true, title: 'Diagonals from one corner', alt: 'An octagon cut into 6 triangles by the diagonals from one corner', caption: 'Count the triangles: 8 sides, 6 triangles.' }),
      steps: { steps: [
        { tex: 'n = 8', text: 'An octagon has 8 sides, so n is 8. The count of sides decides how many triangles fit inside.' },
        { tex: 'n - 2 = 8 - 2 = 6', text: 'Draw diagonals from one corner. Two of the sides touch that corner and cannot form a triangle with it, so there are 6 triangles instead of 8.' },
        { tex: '6 \\times 180^\\circ = 1080^\\circ', text: 'Every triangle has angles that add to 180°, and the triangles fill the octagon exactly with no overlap. So the octagon total is 6 times 180°.' },
      ], answer: '1{,}080^\\circ' },
    },
    {
      kind: 'example',
      head: 'Each angle of a regular hexagon',
      body: 'A regular hexagon has 6 equal angles. First find the total of all its interior angles, then share it equally.',
      steps: { steps: [
        { tex: 'S = (6 - 2) \\times 180^\\circ', text: 'Use the interior angle sum formula. A hexagon splits into 6 − 2 = 4 triangles, and each triangle contributes 180°.' },
        { tex: 'S = 4 \\times 180^\\circ = 720^\\circ', text: 'Multiply to get the total of the six angles. This is 720° altogether.' },
        { tex: '720^\\circ \\div 6 = 120^\\circ', text: 'Divide by 6 because regular means all six angles are equal, so each gets an equal share of the total.' },
      ], answer: '120^\\circ' },
    },
    {
      kind: 'example',
      head: 'Another way: use the exterior angle',
      body: 'Rather than add up triangles, turn the polygon around you. At each corner of a regular hexagon you turn by the same exterior angle.',
      steps: { steps: [
        { tex: '\\text{exterior} = \\frac{360^\\circ}{6} = 60^\\circ', text: 'Exterior angles of any convex polygon add to 360°, one full turn. A regular hexagon has 6 equal turns, so divide 360° by 6.' },
        { tex: '\\text{interior} + \\text{exterior} = 180^\\circ', text: 'At a corner, the interior angle and its exterior angle sit side by side along a straight line, and a straight line measures 180°.' },
        { tex: '\\text{interior} = 180^\\circ - 60^\\circ', text: 'Subtract the exterior angle from 180° to get the interior angle, since the two together make the straight line.' },
        { tex: '\\text{interior} = 120^\\circ', text: 'The result matches the triangle method, 720° ÷ 6, which confirms the answer. This route used smaller numbers.' },
      ], answer: '120^\\circ' },
      table: { head: ['Step', 'Value'], rows: [['exterior', '360 ÷ 6 = 60°'], ['interior', '180 − 60 = 120°']], mark: 1, note: 'Same answer with smaller numbers.' },
    },
    {
      kind: 'example',
      head: 'How many sides? Each exterior is 24°',
      body: 'The polygon is regular, so every exterior angle is 24°. Use the fact that all the exterior angles together make one full turn.',
      steps: { steps: [
        { tex: 'n \\times 24^\\circ = 360^\\circ', text: 'Exterior angles of a convex polygon add to 360°. A regular polygon with n sides has n equal exterior angles of 24°, so n times 24 is 360.' },
        { tex: 'n = \\frac{360}{24}', text: 'Divide both sides by 24 to get n alone, because dividing undoes the multiplication by 24.' },
        { tex: 'n = 15', text: 'Since 24 × 15 is 360, the division comes out evenly. A whole number is needed because you cannot have part of a side.' },
      ], answer: '15 \\text{ sides}' },
      formula: { tex: 'n = \\frac{360}{24} = 15', note: 'Divide the full turn by each turn.', parts: [{ sym: '24', means: 'each exterior angle', tone: 'accent' }, { sym: '15', means: 'the number of sides', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Parallelogram angles',
      body: 'In parallelogram ABCD, angle A is 65°. Find the other three angles. Use the angle facts that parallel lines force, starting from the one angle you know.',
      steps: { steps: [
        { tex: '\\angle A = 65^\\circ', text: 'Start with the given angle. Call it angle A. We need the other three angles.' },
        { tex: '\\angle B = 180^\\circ - 65^\\circ = 115^\\circ', text: 'A neighboring angle sits between the same two parallel lines on the same side of the slanted side. Such angles add to 180°, so subtract 65 from 180.' },
        { tex: '\\angle C = \\angle A = 65^\\circ', text: 'Opposite angles of a parallelogram are equal. The angle across from A is also 65°.' },
        { tex: '\\angle D = \\angle B = 115^\\circ', text: 'The last angle is across from B, so it equals B. Check: 65 + 115 + 65 + 115 = 360, the sum for any quadrilateral.' },
      ], answer: '65^\\circ,\\ 115^\\circ,\\ 65^\\circ,\\ 115^\\circ' },
      art: polyFig([[77, 206], [267, 206], [323, 86], [133, 86]], { names: ['A', 'B', 'C', 'D'], angles: ['65°', '?', '?', '?'], angleColors: [SKY, ROSE, ROSE, ROSE], title: 'Parallelogram ABCD', alt: 'Parallelogram ABCD with angle A marked 65 degrees and the other three angles unknown', caption: 'Opposite sides are parallel.' }),
    },
    {
      kind: 'example',
      head: 'Picture it first: a stop sign',
      body: 'A stop sign has 8 equal sides and 8 equal corners. Sketch it and draw diagonals from one corner to see the triangles.',
      steps: { steps: [
        { tex: '8 - 2 = 6 \\text{ triangles}', text: 'Diagonals from one corner cut the octagon into 6 triangles, since the two sides at that corner are not used. That is the n − 2 rule.' },
        { tex: '6 \\times 180^\\circ = 1080^\\circ', text: 'Each triangle has angles that add to 180°, and together they fill the sign exactly. The eight corners share 1,080°.' },
        { tex: '1080^\\circ \\div 8', text: 'The sign is regular, so all eight corners are equal. Divide the total by 8 to find one corner.' },
        { tex: '= 135^\\circ', text: 'This is a plausible corner for an octagon, bigger than the 90° of a square and smaller than 180°, which would be a straight line.' },
      ], answer: '135^\\circ' },
      art: polygonFig(8, { fan: true, title: 'A stop sign cut into triangles', alt: 'An octagon cut into 6 triangles by the diagonals from one corner', caption: '6 triangles share 8 equal corners.' }),
    },
    {
      kind: 'protip',
      head: 'Exterior first, then interior',
      body: 'For regular polygons, 360 ÷ n is the easiest calculation. Get the exterior angle, then subtract from 180 for the interior. Small numbers, fewer mistakes.',
      formula: { tex: '\\text{interior} = 180^\\circ - \\frac{360^\\circ}{n}', note: 'Interior and exterior form a straight line.', parts: [{ sym: '360/n', means: 'each exterior angle', tone: 'accent' }, { sym: '180 -', means: 'turns it into the interior angle', tone: 'ok' }] },
    },
    {
      kind: 'trap',
      head: 'Every square is a rectangle, not the other way',
      body: 'A square has all the properties of a rectangle, so it is a rectangle. But a rectangle does not need equal sides, so it is not always a square.',
      compare: { cols: [{ title: 'True', lines: ['Every square is a rectangle'], tone: 'ok' }, { title: 'False', lines: ['Every rectangle is a square'], tone: 'bad' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: interior angle 156°',
      body: 'You know one interior angle of a regular polygon and need the number of sides. Move to the exterior angle, where the number of sides is easy to find.',
      steps: { steps: [
        { tex: '180^\\circ - 156^\\circ = 24^\\circ', text: 'Each interior angle and the exterior angle at the same corner lie along a straight line, so they add to 180°. The exterior angle is 24°.' },
        { tex: 'n \\times 24^\\circ = 360^\\circ', text: 'A regular polygon has n equal exterior angles, and they add to one full turn, 360°.' },
        { tex: 'n = 360 \\div 24', text: 'Divide both sides by 24 to get n alone, because dividing undoes the multiplication by 24.' },
        { tex: 'n = 15', text: 'Check with the interior sum: (15 − 2) × 180 = 2,340, and 2,340 ÷ 15 = 156. That matches the given interior angle.' },
      ], answer: '15 \\text{ sides}' },
    },
    {
      kind: 'summary',
      head: 'Polygons, wrapped up',
      body: 'Interior angles add to (n − 2) × 180°. The exterior angles of a convex polygon always add to 360°. A rectangle and a rhombus are parallelograms with something extra, and a square is both.',
      table: { head: ['Polygon', 'Angle sum'], rows: [['triangle', '180°'], ['quadrilateral', '360°'], ['pentagon', '540°'], ['hexagon', '720°']] },
    },
  ],

  // ---------------- GEO-11 — Circles ----------------
  'GEO-11': [
    {
      kind: 'objective',
      head: 'Angles that stand on arcs',
      body: 'A central angle equals its arc, but an inscribed angle on the same arc is only half of it. An 80° arc gives a 40° inscribed angle. Today you will relate angles, arcs, chords, tangents, and sectors.',
      art: circleAnglesFig(80, { central: '80°', inscribed: '40°', arcLabel: 'arc 80°', title: 'Central 80°, inscribed 40°', caption: 'The inscribed angle is half the arc.' }),
    },
    {
      kind: 'concept',
      head: 'Central and inscribed angles',
      body: 'A central angle has its vertex at the center, and it equals its arc. An inscribed angle has its vertex on the circle, and it is half its arc. The arc is the part of the circle inside the angle.',
      why: 'Start with the case where one side of the inscribed angle runs through the center. The radii to its vertex and to the far end of the arc make an isosceles triangle with equal base angles. The central angle is an exterior angle of that triangle, so it is both base angles together: double the inscribed angle. Every other position splits into two of these.',
      formula: { tex: '\\text{inscribed} = \\tfrac{1}{2}\\,\\text{arc}', note: 'The central angle equals the arc.', parts: [{ sym: '\\text{inscribed}', means: 'vertex on the circle', tone: 'accent' }, { sym: '\\tfrac{1}{2}', means: 'half the intercepted arc', tone: 'ok' }] },
    },
    {
      kind: 'concept',
      head: 'Tangents meet radii at 90°',
      body: 'A tangent touches the circle at one point. The radius to that point is perpendicular to the tangent, which gives you a right triangle to work with.',
      why: 'Every point of a tangent line other than the point of contact lies outside the circle, so it is farther from the center than the radius. The shortest path from the center to a line is the perpendicular, and the radius to the contact point is that shortest path.',
      art: tangentFig({ title: 'Radius ⟂ tangent', caption: 'That right angle is the key to most tangent problems.' }),
    },
    {
      kind: 'concept',
      head: 'Arc length and sector area',
      body: 'An angle of θ degrees takes θ/360 of the whole circle. Take that fraction of the circumference for arc length, or of the area for sector area.',
      why: 'A full turn is 360°, so an angle of θ degrees is a share of θ/360 of the turn. The arc is the same share of the circumference, and the sector is the same share of the area. A 90° angle is 1/4 of the circle, so its arc is 1/4 of the circumference.',
      formula: { tex: 's = \\tfrac{\\theta}{360} \\cdot 2\\pi r, \\quad A = \\tfrac{\\theta}{360} \\cdot \\pi r^2', note: 'The same fraction, two wholes.', parts: [{ sym: '\\tfrac{\\theta}{360}', means: 'the fraction of the circle', tone: 'accent' }, { sym: '2\\pi r', means: 'the whole circumference', tone: 'ok' }] },
      art: sectorFig(60, { arcLabel: 'arc 3π', radius: 'r = 9', title: 'A 60° sector is 1/6 of the circle', caption: '1/6 of 18π is 3π.' }),
    },
    {
      kind: 'example',
      head: 'Four corners on a circle: angle W = 70°',
      body: 'Quadrilateral WXYZ has all four corners on a circle, and angle W is 70°. Find the opposite angle, Y, by following the arcs.',
      steps: { steps: [
        { tex: '\\text{arc } XYZ = 2 \\times 70^\\circ = 140^\\circ', text: 'Angle W has its vertex on the circle, so it is an inscribed angle. It is half of the arc it cuts off, from X through Y to Z, so that arc is double 70°.' },
        { tex: '\\text{arc } ZWX = 360^\\circ - 140^\\circ = 220^\\circ', text: 'The rest of the circle is the arc from Z through W to X. The two arcs together make one full turn, 360°, so subtract.' },
        { tex: '\\angle Y = \\tfrac{1}{2} \\times 220^\\circ = 110^\\circ', text: 'Angle Y is also inscribed, and it cuts off that other arc. Use the inscribed angle theorem again and take half of 220°.' },
        { tex: '70^\\circ + 110^\\circ = 180^\\circ', text: 'The two opposite angles add to 180°. This always happens, because their arcs make the whole 360° and each angle is half of its arc.' },
      ], answer: '\\angle Y = 110^\\circ' },
      formula: { tex: '\\angle W + \\angle Y = 180^\\circ', note: 'Only when all four corners are on the circle.', parts: [{ sym: '\\angle W', means: 'half of the arc XYZ', tone: 'accent' }, { sym: '\\angle Y', means: 'half of the rest of the circle', tone: 'ok' }] },
      art: cyclicFig(),
    },
    {
      kind: 'example',
      head: 'An angle in a semicircle',
      body: 'Look at an inscribed angle whose two sides end at the ends of a diameter. What arc does it cut off, and what does the theorem then give?',
      steps: { steps: [
        { tex: '\\text{arc} = 180^\\circ', text: 'A diameter passes through the center and splits the circle into two equal halves. The arc cut off by the angle is one half circle, which is 180°.' },
        { tex: '\\text{inscribed} = \\tfrac{1}{2}\\,\\text{arc}', text: 'Apply the inscribed angle theorem again. The angle with its vertex on the circle is half of the arc it cuts off.' },
        { tex: '\\tfrac{1}{2} \\times 180^\\circ = 90^\\circ', text: 'Halve 180 to get 90. So any angle drawn from a point on the circle to the ends of a diameter is a right angle, wherever the point is.' },
      ], answer: '90^\\circ' },
      art: circleAnglesFig(180, { inscribed: '90°', arcLabel: 'semicircle: 180°', title: 'Standing on a diameter: 90°', caption: 'Every angle in a semicircle is a right angle.' }),
    },
    {
      kind: 'example',
      head: 'Tangent length: radius 5, center 13 away',
      body: 'A point is 13 units from the center, and a tangent line from it touches the circle. Which right angle lets you find the tangent length?',
      steps: { steps: [
        { tex: '\\text{radius} \\perp \\text{tangent}', text: 'The radius to the point of contact meets the tangent at 90°. This is the tangent-radius theorem, and it gives a right triangle.' },
        { tex: '5^2 + t^2 = 13^2', text: 'In that triangle the legs are the radius 5 and the tangent t. The side from the center to the outside point is across from the right angle, so it is the hypotenuse, 13.' },
        { tex: 't^2 = 169 - 25 = 144', text: 'Subtract 5² from both sides to get t² alone. We subtract because we are looking for a leg, not the hypotenuse.' },
        { tex: 't = \\sqrt{144} = 12', text: 'Take the positive square root, since a length cannot be negative. The tangent segment is 12, shorter than the 13 hypotenuse.' },
      ], answer: 't = 12' },
    },
    {
      kind: 'example',
      head: 'Another way to get a right triangle: a chord',
      body: 'A chord 16 units long is drawn in a circle of radius 10. How far is the chord from the center? There is no tangent this time, so make your own right angle.',
      steps: { steps: [
        { tex: '\\text{distance} \\perp \\text{chord}', text: 'Distance to a line is measured straight across, at 90°. So draw the perpendicular from the center to the chord, and call its length d.' },
        { tex: '16 \\div 2 = 8', text: 'A perpendicular from the center cuts a chord exactly in half. The two ends of the chord are the same distance from the center, so the picture is symmetric.' },
        { tex: 'd^2 + 8^2 = 10^2', text: 'Draw the radius to one end of the chord. It is across from the right angle, so it is the hypotenuse, 10, and the legs are d and the half chord, 8.' },
        { tex: 'd^2 = 100 - 64 = 36', text: 'Subtract 8² from both sides to get d² alone. We subtract because d is a leg, not the hypotenuse.' },
        { tex: 'd = \\sqrt{36} = 6', text: 'Take the positive square root. The chord is 6 units from the center, less than the radius of 10, as it must be.' },
      ], answer: 'd = 6' },
      formula: { tex: 'd^2 + \\left(\\tfrac{\\text{chord}}{2}\\right)^2 = r^2', note: 'Half the chord, not the whole chord.', parts: [{ sym: 'd', means: 'distance from the center to the chord', tone: 'accent' }, { sym: 'r', means: 'the radius, which is the hypotenuse', tone: 'ok' }] },
      art: chordFig(),
    },
    {
      kind: 'example',
      head: 'Picture it first: a slice of pizza',
      body: 'A pizza 12 inches across is cut into 8 equal slices. What is the area of one slice? Sketch the circle with the cuts like spokes. One slice is a sector, a fraction of the whole circle.',
      steps: { steps: [
        { tex: '\\tfrac{360^\\circ}{8} = 45^\\circ', text: 'Eight equal slices share one full turn of 360°, so each slice has a central angle of 45°.' },
        { tex: '\\tfrac{45}{360} = \\tfrac{1}{8}', text: 'The slice covers 45/360 of the circle, which simplifies to 1/8. A sector area is the same fraction of the whole circle area.' },
        { tex: '\\pi r^2 = \\pi (6)^2 = 36\\pi', text: 'Find the area of the whole pizza first. The diameter is 12, so the radius is 6, and 6 squared is 36.' },
        { tex: 'A = \\tfrac{1}{8}(36\\pi) = 4.5\\pi \\approx 14.1', text: 'Take one eighth of the whole area. Then 4.5 times 3.1416 is about 14.1 square inches.' },
      ], answer: 'A \\approx 14.1 \\text{ in}^2' },
      art: sectorFig(45, { arcLabel: 'crust: 1.5π', radius: 'r = 6', title: 'One of eight slices: 45°', caption: 'Area 4.5π square inches; crust 1.5π inches.' }),
    },
    {
      kind: 'example',
      head: 'Two tangents from one point',
      body: 'Two tangent segments, PA = 3x + 2 and PB = 17, are drawn from one outside point P to the circle. Which fact relates their lengths, and what is x?',
      steps: { steps: [
        { tex: 'PA = PB', text: 'Tangent segments from the same outside point are equal. Joining the center to the point and to each contact point gives two right triangles with a shared hypotenuse and equal radii, so they match.' },
        { tex: '3x + 2 = 17', text: 'Set the two expressions equal, since the two segments have the same length.' },
        { tex: '3x = 15', text: 'Subtract 2 from both sides to get the x-term alone. This undoes the + 2.' },
        { tex: 'x = 5', text: 'Divide both sides by 3 to undo the multiplication. Check: 3(5) + 2 = 17, which matches the other tangent.' },
      ], answer: 'x = 5' },
      table: { head: ['Fact', 'Use'], rows: [['tangents from one point are equal', '3x + 2 = 17'], ['solve', 'x = 5']], mark: 1 },
    },
    {
      kind: 'protip',
      head: 'Draw the radius to the tangent point',
      body: 'Whenever a tangent appears, draw the radius to the point of contact and mark the right angle. Most tangent problems become Pythagoras.',
      art: tangentFig({ radius: 'r = 5', tangent: 'tangent = ?', far: '13', title: 'Draw the radius, then Pythagoras', caption: '5² + t² = 13², so t = 12.' }),
    },
    {
      kind: 'trap',
      head: 'Inscribed is half, central is equal',
      body: 'Do not double or halve the wrong angle. The central angle equals the arc; the inscribed angle is half. A 40° inscribed angle sits on an 80° arc, not a 20° one.',
      compare: { cols: [{ title: 'Central', tex: '\\text{angle} = \\text{arc}', lines: ['Vertex at the center'], tone: 'accent' }, { title: 'Inscribed', tex: '\\text{angle} = \\tfrac{1}{2}\\,\\text{arc}', lines: ['Vertex on the circle'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: inscribed angles on the same arc',
      body: 'Two inscribed angles, 2x + 10 and 50 degrees, cut off the same arc. Use the inscribed angle theorem to relate them, then find x and the arc.',
      steps: { steps: [
        { tex: '2x + 10 = 50', text: 'Each inscribed angle is half of the same arc, so the two angles are equal. That gives an equation.' },
        { tex: '2x = 40', text: 'Subtract 10 from both sides to get the x-term by itself.' },
        { tex: 'x = 20', text: 'Divide both sides by 2. Check: 2(20) + 10 is 50, matching the other angle.' },
        { tex: '\\text{arc} = 2 \\times 50^\\circ = 100^\\circ', text: 'An inscribed angle is half its arc, so the arc is double the angle. Doubling 50° gives 100°.' },
      ], answer: '100^\\circ' },
    },
    {
      kind: 'summary',
      head: 'Circles, wrapped up',
      body: 'A central angle equals its arc, and an inscribed angle is half its arc. A radius meets a tangent at 90°. Opposite angles of a four-sided shape with all corners on a circle add to 180°. An arc or sector is θ/360 of the circle.',
      table: { head: ['Angle', 'Relation to arc'], rows: [['central', 'equal'], ['inscribed', 'half'], ['in a semicircle', '90°']] },
    },
  ],

  // ---------------- GEO-12 — Perimeter, area and composite figures ----------------
  'GEO-12': [
    {
      kind: 'objective',
      head: 'Break it into pieces',
      body: 'A room shaped like an "L" is just two rectangles stuck together. Find each area and add. Today you will use the standard area formulas, and split or subtract to handle any shape.',
      art: composite([[90, 60], [200, 60], [200, 133], [310, 133], [310, 207], [90, 207]], { cuts: [[200, 133, 90, 133]], pieces: [{ x: 145, y: 102, label: '6 × 4 = 24' }, { x: 200, y: 175, label: '12 × 4 = 48' }, { x: 145, y: 52, label: '6', color: SKY }, { x: 76, y: 102, label: '4', color: SKY }, { x: 76, y: 175, label: '4', color: SKY }, { x: 200, y: 226, label: '12', color: SKY }], title: 'An L-shape is two rectangles', caption: '24 + 48 = 72 square units.' }),
    },
    {
      kind: 'concept',
      head: 'The area formulas',
      body: 'Here b is the base, h is the height, and r is the radius. A trapezoid has two parallel sides, b₁ and b₂. Its area is their average times the height.',
      why: 'Every formula here grows from the rectangle. A parallelogram can be cut and slid into a rectangle with the same base and height. A triangle is half of a parallelogram, and a trapezoid is half of a parallelogram whose base is b₁ + b₂. A circle is the one shape that needs π.',
      table: { head: ['Shape', 'Area'], rows: [['rectangle', 'lw'], ['triangle', '½bh'], ['parallelogram', 'bh'], ['trapezoid', '½(b₁ + b₂)h'], ['circle', 'πr²']] },
    },
    {
      kind: 'concept',
      head: 'Height is always perpendicular',
      body: 'The height of a triangle or parallelogram meets the base at a right angle. A slanted side is not the height, even when it looks like it.',
      why: 'Area counts how many unit squares fit inside, and squares are stacked in straight rows at right angles to the base. Only the perpendicular distance tells you how many rows there are. A slanted side can be much longer than the height without adding any extra rows.',
      art: polyFig([[70, 200], [330, 200], [158, 92]], { sides: ['base 12', '', ''], sideColors: [SKY], extra: line(158, 92, 158, 200, EMR, 3, '6 5') + rightMark(158, 200, 0, 90, 12) + text(168, 150, 'height 5', { size: 14, fill: EMR, anchor: 'start' }), title: 'Height meets the base at 90°', alt: 'A triangle with base 12 and a dashed height of 5 meeting the base at a right angle', caption: 'Area = ½ × 12 × 5 = 30.' }),
    },
    {
      kind: 'concept',
      head: 'Add pieces or subtract holes',
      body: 'Split a composite shape into pieces you know and add them. Or take the big shape and subtract the part that is missing. Pick whichever is fewer steps.',
      art: polyFig([[118, 218], [288, 218], [288, 48], [118, 48]], { sides: ['10', '10', '', ''], extra: rect(136, 82, 34, 34, ROSE, `${ROSE}55`, 2.6, 1) + text(180, 104, '2 by 2 hole', { size: 13, fill: ROSE, anchor: 'start' }) + text(203, 172, '100 − 4 = 96', { size: 16, fill: VIO }), title: 'Whole minus hole', alt: 'A 10 by 10 square with a 2 by 2 square hole cut out of it', caption: 'Whole 10 × 10 = 100. Hole 2 × 2 = 4.' }),
      why: 'Area is additive: the area of a figure is the sum of the areas of non-overlapping parts, and what remains after cutting a part out is the whole minus that part. A 10 by 10 square with a 2 by 2 hole has 100 − 4 = 96 square units left, the same as adding the leftover pieces.',
      formula: { tex: 'A = A_{\\text{whole}} - A_{\\text{hole}}', note: 'Shaded regions are often whole minus hole.', parts: [{ sym: 'A_{\\text{whole}}', means: 'the outside shape', tone: 'accent' }, { sym: 'A_{\\text{hole}}', means: 'the piece cut away', tone: 'bad' }] },
    },
    {
      kind: 'example',
      head: 'A trapezoid: bases 8 and 14, height 5',
      body: 'A trapezoid has one pair of parallel sides, the bases. Its area is the average of the bases times the perpendicular height.',
      art: polyFig([[88, 190], [312, 190], [264, 110], [136, 110]], { sides: ['14', '', '8', ''], extra: line(136, 110, 136, 190, EMR, 3, '6 5') + rightMark(136, 190, 0, 90, 11) + text(146, 155, '5', { size: 14, fill: EMR, anchor: 'start' }), title: 'Two parallel sides: 8 and 14', alt: 'A trapezoid with parallel sides 8 and 14 and a perpendicular height of 5', caption: 'The height 5 meets both bases at a right angle.' }),
      steps: { steps: [
        { tex: 'A = \\tfrac{1}{2}(b_1 + b_2)h', text: 'Use the trapezoid formula. It works because two copies of the trapezoid, one flipped, fit together into a parallelogram with base b₁ + b₂ and the same height. Our trapezoid is half of that.' },
        { tex: '\\tfrac{1}{2}(8 + 14) = 11', text: 'Add the two parallel sides and halve the sum to get the average base. The average is a base that gives the same area as the slanted shape.' },
        { tex: 'A = 11 \\times 5', text: 'Multiply the average base by the height of 5. The height is the perpendicular distance between the two bases.' },
        { tex: 'A = 55', text: 'Eleven times five is 55 square units. This lies between the areas of a rectangle 8 by 5, which is 40, and 14 by 5, which is 70, so it is reasonable.' },
      ], answer: 'A = 55' },
    },
    {
      kind: 'example',
      head: 'A shaded ring: radii 5 and 3',
      body: 'The shaded ring is a big circle with a smaller circle cut out of its middle. Whole minus hole is the plan.',
      steps: { steps: [
        { tex: 'A = A_{\\text{big}} - A_{\\text{small}}', text: 'Use whole minus hole. The ring is what remains of the big circle after the small circle is removed.' },
        { tex: '\\pi(5)^2 - \\pi(3)^2 = 25\\pi - 9\\pi', text: 'Use the circle area formula πr² for each one. Square the radius first, so 5² is 25 and 3² is 9, then multiply by π.' },
        { tex: '25\\pi - 9\\pi = 16\\pi', text: 'Subtract the two terms. They both have π, so we subtract the numbers in front of π, as in 25 apples minus 9 apples.' },
        { tex: '16\\pi \\approx 50.3', text: 'Multiply by 3.1416 for a decimal value. About 50.3 square units, which is less than the whole big circle, 25π ≈ 78.5, as expected.' },
      ], answer: '16\\pi \\approx 50.3' },
    },
    {
      kind: 'example',
      head: 'Another way: the L-shape as whole minus corner',
      body: 'Fill in the missing corner to make a full rectangle, find its area, and then take the filler away. The L-shape is 12 wide and 8 tall.',
      steps: { steps: [
        { tex: '12 \\times 8 = 96', text: 'Pretend the notch is filled in. The shape is a full rectangle 12 by 8, so its area is length times width, 96.' },
        { tex: '6 \\times 4 = 24', text: 'The missing corner is a smaller rectangle 6 wide and 4 tall. Find its area the same way, because that is the part we added by mistake.' },
        { tex: '96 - 24 = 72', text: 'Subtract the filler from the full rectangle. Whole minus hole leaves just the L-shape.' },
        { tex: '24 + 48 = 72', text: 'Check against the add-the-pieces method, which gave 24 + 48. Both ways give 72, which confirms the answer.' },
      ], answer: '72 \\text{ square units}' },
      art: composite([[80, 60], [200, 60], [200, 140], [320, 140], [320, 220], [80, 220]], { ghost: [[200, 60], [320, 60], [320, 140], [200, 140]], pieces: [{ x: 260, y: 106, label: 'missing 24', color: ROSE }, { x: 160, y: 186, label: '96 − 24 = 72' }], title: 'Fill the corner, then take it away', caption: 'Whole rectangle minus the missing corner.' }),
    },
    {
      kind: 'example',
      head: 'Perimeter of the L-shape',
      body: 'Find the perimeter of the same L-shape, 12 wide and 8 tall with a 6 by 4 corner missing. Walk the boundary once and add every outside edge.',
      steps: { steps: [
        { tex: '6,\\ 4,\\ 6,\\ 4,\\ 12,\\ 8', text: 'List the six outside edges in order as you walk around. The dashed cut line used for splitting the shape is inside the shape, so it is not on the list.' },
        { tex: 'P = 6 + 4 + 6 + 4 + 12 + 8', text: 'Add all the edge lengths together. Perimeter is a sum of lengths, not a product.' },
        { tex: 'P = 40', text: 'The total is 40 units of length. It is not square units, because perimeter measures a distance, not a region.' },
        { tex: '12 + 8 + 12 + 8 = 40', text: 'Check by comparison with the box around the shape. Cutting a notch from a corner replaces two sides with two equal-length edges, so the perimeter equals that of the 12 by 8 rectangle.' },
      ], answer: 'P = 40 \\text{ units}' },
      formula: { tex: 'P = 6 + 4 + 6 + 4 + 12 + 8 = 40', note: 'Only the outside edges.', parts: [{ sym: 'P', means: 'distance around the outside', tone: 'accent' }, { sym: '40', means: 'units of length, not square units', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: a window',
      body: 'A window is a rectangle 4 ft wide and 3 ft tall with a half circle on top. Sketch it first. Find the area of each piece, then add them.',
      steps: { steps: [
        { tex: 'A_{\\text{rect}} = 4 \\times 3 = 12', text: 'The rectangular part is 4 ft wide and 3 ft tall, so use length times width. That gives 12 square feet.' },
        { tex: 'r = 4 \\div 2 = 2', text: 'The half circle sits on the 4 ft top, so that 4 is its diameter. The radius is half of the diameter, 2 ft.' },
        { tex: 'A_{\\text{half}} = \\tfrac{1}{2}\\pi(2)^2 = 2\\pi', text: 'Half of a circle has half of the circle area πr². Squaring the radius gives 4, and half of 4π is 2π.' },
        { tex: 'A = 12 + 2\\pi \\approx 18.3', text: 'Add the pieces, because the window is the rectangle together with the half circle. Then 2π is about 6.28, so the total is about 18.3.' },
      ], answer: 'A \\approx 18.3 \\text{ ft}^2' },
      table: { head: ['Piece', 'Area'], rows: [['rectangle 4 × 3', '12'], ['half circle, r = 2', '2π ≈ 6.28'], ['total', '≈ 18.3 ft²']], mark: 2 },
    },
    {
      kind: 'example',
      head: 'A parallelogram: base 10, slant 6, height 5',
      body: 'A parallelogram has base 10, a slanted side of 6, and a height of 5. Which of the two, 6 or 5, belongs in the area formula?',
      steps: { steps: [
        { tex: 'A = bh', text: 'Use the parallelogram formula, base times height. It works because a triangle cut off one end and slid to the other makes a rectangle of the same base and height.' },
        { tex: 'h = 5,\\ \\text{not } 6', text: 'The height must be perpendicular to the base. The slanted side is tilted, so it is longer than the height and must not be used.' },
        { tex: 'A = 10 \\times 5', text: 'Multiply the base 10 by the perpendicular height 5, the two measurements the formula asks for.' },
        { tex: 'A = 50', text: 'The area is 50 square units, the same as a 10 by 5 rectangle. It is less than 10 × 6 = 60 because the true height, 5, is shorter than the slanted side, 6.' },
      ], answer: 'A = 50' },
      art: polyFig([[72, 194], [280, 194], [349, 90], [141, 90]], { sides: ['base 10', '', '', 'slant 6'], sideColors: [SKY, SKY, SKY, ROSE], extra: polygon([[72, 194], [141, 194], [141, 90]], AMB, `${AMB}44`, 2) + polygon([[280, 194], [349, 194], [349, 90]], AMB, 'none', 1.8).replace('/>', ' stroke-dasharray="6 5"/>') + line(141, 90, 141, 194, EMR, 3) + rightMark(141, 194, 0, 90, 11) + text(151, 148, 'height 5', { size: 14, fill: EMR, anchor: 'start' }), title: 'Slide the triangle to make a rectangle', alt: 'A parallelogram with base 10, slanted side 6 and height 5. The triangle on the left end fits in the dashed space on the right to make a 10 by 5 rectangle.', caption: 'The new shape is a rectangle, 10 by 5.' }),
    },
    {
      kind: 'protip',
      head: 'Label every piece before calculating',
      body: 'Draw the cut lines, label each piece with its dimensions, and write each area inside it. Then the total is just one addition at the end.',
      art: flow([{ label: 'Draw the cut lines', color: SKY }, { label: 'Label each piece', color: AMB }, { label: 'Add or subtract the areas', color: EMR }], { title: 'Composite figures in three steps', caption: 'Missing side lengths come from the long sides.' }),
    },
    {
      kind: 'trap',
      head: 'The slant is not the height',
      body: 'For a parallelogram with base 10, slanted side 6 and height 5, the area is 50, not 60. Only the height that meets the base at a right angle counts.',
      compare: { cols: [{ title: 'Used the slant', tex: '10 \\times 6 = 60', lines: ['Too big'], tone: 'bad' }, { title: 'Used the height', tex: '10 \\times 5 = 50', lines: ['Perpendicular height'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: a square with a circle cut out',
      body: 'A circle of radius 4 is cut out of a 10 by 10 square. The area left is the whole square minus the circle. Find each area, subtract, and then convert to a decimal.',
      steps: { steps: [
        { tex: 'A_{\\text{square}} = 10^2 = 100', text: 'A square has area side times side, so the 10 by 10 square has area 100.' },
        { tex: 'A_{\\text{circle}} = \\pi(4)^2 = 16\\pi', text: 'Use πr² with radius 4, squared to 16. Leave it as 16π for an exact answer.' },
        { tex: 'A = 100 - 16\\pi', text: 'Subtract the hole from the whole. This is the exact answer, because π is kept as a symbol.' },
        { tex: '16\\pi \\approx 50.27,\\ \\ 100 - 50.27 \\approx 49.7', text: 'To get a decimal, use π ≈ 3.1416 so 16π is about 50.27, then subtract from 100 and round to one decimal.' },
      ], answer: '100 - 16\\pi \\approx 49.7' },
    },
    {
      kind: 'summary',
      head: 'Area, wrapped up',
      body: 'In an area formula, the height always meets the base at a right angle. Split a composite shape into pieces and add, or subtract the hole from the whole. Perimeter counts only the outside edges.',
      formula: { tex: 'A_{\\text{trap}} = \\tfrac{1}{2}(b_1 + b_2)h', note: 'The formula people forget most.', parts: [{ sym: 'b_1 + b_2', means: 'the two parallel sides', tone: 'accent' }, { sym: 'h', means: 'the perpendicular height', tone: 'ok' }] },
    },
  ],

  // ---------------- GEO-13 — Surface area and volume ----------------
  'GEO-13': [
    {
      kind: 'objective',
      head: 'Wrapping versus filling',
      body: 'Surface area is the wrapping paper. Volume is what fits inside. A box 4 by 3 by 5 holds 60 unit cubes and needs 94 square units of paper. Today you will find both for many solids.',
      art: boxFig(4, 3, 5, { labels: ['4', '3', '5'], layers: true, title: 'Five layers of 12 cubes', alt: 'A box 4 long, 3 deep and 5 tall, cut into 5 flat layers with the bottom layer shaded', caption: 'One layer: 4 × 3 = 12. Five layers: 12 × 5 = 60.' }),
    },
    {
      kind: 'concept',
      head: 'Volume: base times height',
      body: 'Prisms and cylinders are stacks of the same base, so V = Bh, where B is the area of the base. Pyramids and cones hold one third of the prism or cylinder around them.',
      art: pyramidInBox(),
      why: 'Picture a prism as layers of paper, each one the same shape as the base. Volume is the area of one layer times the number of layers, which is Bh. A pyramid fits in a prism three times over, so it holds one third as much, and a cone is a third of its cylinder in the same way.',
      table: { head: ['Solid', 'Volume'], rows: [['prism / cylinder', 'Bh'], ['pyramid / cone', '⅓Bh'], ['sphere', '(4/3)πr³']] },
    },
    {
      kind: 'concept',
      head: 'Surface area: unfold it',
      body: 'Unfold a solid into a flat net and add the areas of all its faces. A box has three pairs of matching rectangles.',
      why: 'The outside of a solid is made of flat faces or faces that unroll flat, so cutting along edges and laying them out gives a net. The surface area is the paint needed for the outside, which is the total of the areas on the net. A box has opposite faces that match, so the net has three pairs.',
      art: netFig(),
    },
    {
      kind: 'concept',
      head: 'Scaling: k, k², k³',
      body: 'Scale every length by k and surface area grows by k², while volume grows by k³. Doubling the sides makes 4 times the paper and 8 times the space.',
      art: doubledCube(),
      why: 'Stretch a 1 by 1 by 1 cube by k. Each face grows from 1 by 1 to k by k, so area grows by k². The cube grows from 1 cube to k by k by k, so volume grows by k³. Doubling gives 4 times the face area and 8 times the volume.',
      formula: { tex: 'L \\times k,\\quad SA \\times k^2,\\quad V \\times k^3', note: 'One k per dimension.', parts: [{ sym: 'k^2', means: 'surface area is two-dimensional', tone: 'accent' }, { sym: 'k^3', means: 'volume is three-dimensional', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'A cylinder: r = 3, h = 10',
      body: 'A cylinder is a stack of identical circles. Find the area of one circle, then multiply by how tall the stack is.',
      art: cylinderFig('r = 3', 'h = 10'),
      steps: { steps: [
        { tex: 'V = Bh', text: 'Use the volume formula for any prism or cylinder. Volume equals the area of the base times the height, because each layer has the base area and there are h layers.' },
        { tex: 'B = \\pi r^2 = \\pi(3)^2 = 9\\pi', text: 'The base of a cylinder is a circle, so find B with the circle formula. Square the radius first: 3² is 9.' },
        { tex: 'V = 9\\pi \\times 10 = 90\\pi', text: 'Multiply the base area by the height of 10. Keep π as a symbol to stay exact.' },
        { tex: '90\\pi \\approx 282.7', text: 'For a decimal, multiply 90 by 3.1416. The volume is about 282.7 cubic units.' },
      ], answer: 'V = 90\\pi \\approx 282.7' },
    },
    {
      kind: 'example',
      head: 'A cone: r = 3, h = 4',
      body: 'A cone is one third of the cylinder with the same base and height. Find that cylinder first.',
      steps: { steps: [
        { tex: 'V_{\\text{cyl}} = \\pi(3)^2(4)', text: 'Write the volume of the matching cylinder, with the same radius and height as the cone. The cone sits inside it exactly.' },
        { tex: 'V_{\\text{cyl}} = 9\\pi \\times 4 = 36\\pi', text: 'Square the radius to get 9, multiply by π for the base area, then by the height 4.' },
        { tex: 'V_{\\text{cone}} = \\tfrac{1}{3} V_{\\text{cyl}}', text: 'A cone holds one third as much as a cylinder with the same base and height, just as a pyramid holds a third of a prism.' },
        { tex: '\\tfrac{1}{3} \\times 36\\pi = 12\\pi', text: 'Divide 36π by 3 to get 12π. This is about 37.7 cubic units, well below the cylinder at about 113.1.' },
      ], answer: 'V = 12\\pi' },
    },
    {
      kind: 'example',
      head: 'A sphere: r = 3',
      body: 'The volume of a sphere depends only on its radius. Use the formula and cube the radius.',
      steps: { steps: [
        { tex: 'V = \\tfrac{4}{3}\\pi r^3', text: 'Use the sphere volume formula. It has r cubed because volume is three-dimensional, and the 4/3 comes from comparing a sphere with a cylinder around it.' },
        { tex: 'r^3 = 3 \\times 3 \\times 3 = 27', text: 'Cube the radius first. Cubing means multiplying three copies together, not multiplying by 3.' },
        { tex: 'V = \\tfrac{4}{3}\\pi(27)', text: 'Put the cube into the formula in place of r³.' },
        { tex: 'V = 36\\pi \\approx 113.1', text: 'Multiply 27 by 4/3. That is 27 ÷ 3 = 9, then 9 × 4 = 36. Times 3.1416 gives about 113.1.' },
      ], answer: 'V = 36\\pi \\approx 113.1' },
      formula: { tex: 'V = \\tfrac{4}{3}\\pi(3)^3 = 36\\pi', note: 'Cube the radius first.', parts: [{ sym: 'r^3', means: '3 × 3 × 3 = 27', tone: 'accent' }, { sym: '36\\pi', means: 'four thirds of 27π', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Another way: surface area by pairs',
      body: 'Instead of adding all six faces one at a time, notice the opposite faces of a box are equal. Find one face of each pair and double the total.',
      steps: { steps: [
        { tex: 'lw = 4 \\times 3 = 12', text: 'The top and bottom are matching rectangles, length by width. One of them has area 12.' },
        { tex: 'lh = 4 \\times 5 = 20,\\quad wh = 3 \\times 5 = 15', text: 'The front and back match, and the two sides match. Find one of each by multiplying their two dimensions.' },
        { tex: '12 + 20 + 15 = 47', text: 'Add one face from each pair. This is the area of three faces, half of the box surface.' },
        { tex: 'SA = 2(47) = 94', text: 'Double the sum because every face has a matching twin on the opposite side. The surface area is 94 square units, as the net also showed.' },
      ], answer: 'SA = 94 \\text{ square units}' },
      formula: { tex: 'SA = 2(lw + lh + wh)', note: 'One of each pair, then double.', parts: [{ sym: 'lw + lh + wh', means: 'one face from each pair', tone: 'accent' }, { sym: '2(\\dots)', means: 'every face has a twin', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Picture it first: a fish tank',
      body: 'A fish tank is 50 cm by 30 cm by 40 cm tall. How many liters does it hold? Picture water 1 cm deep on the bottom, then 40 of those layers stacked up.',
      steps: { steps: [
        { tex: 'B = 50 \\times 30 = 1500', text: 'The bottom is a rectangle 50 by 30, so a single layer has area 1,500 square centimeters.' },
        { tex: 'V = Bh = 1500 \\times 40', text: 'The tank is a box, which is a prism, so volume is base area times height. The height is 40 cm, the same as 40 layers.' },
        { tex: 'V = 60{,}000 \\text{ cm}^3', text: 'Multiply: 1,500 times 40 is 60,000. The unit is cubic centimeters because volume is measured in cubes.' },
        { tex: '60{,}000 \\div 1000 = 60 \\text{ L}', text: 'One liter is 1,000 cubic centimeters, so divide to change units. The tank holds 60 liters.' },
      ], answer: 'V = 60{,}000 \\text{ cm}^3 = 60 \\text{ L}' },
      art: boxFig(50, 30, 40, { labels: ['50 cm', '30 cm', '40 cm'], title: 'Bottom area times height', alt: 'A fish tank 50 centimeters long, 30 centimeters deep and 40 centimeters tall', caption: 'The bottom is 50 by 30, and the tank is 40 tall.' }),
    },
    {
      kind: 'example',
      head: 'Scaling a box by 3',
      body: 'Take the 4 by 3 by 5 box from the start, with surface area 94 and volume 60, and triple every length. Compare it with the original box.',
      steps: { steps: [
        { tex: '12 \\times 9 \\times 15', text: 'Tripling each length gives a box of 12 by 9 by 15. All three dimensions are multiplied by the same scale factor k = 3.' },
        { tex: 'SA = 2(108 + 180 + 135) = 846', text: 'Use the pairs method on the new box. 12 × 9 is 108, 12 × 15 is 180 and 9 × 15 is 135. These add to 423, and doubling gives 846.' },
        { tex: '846 \\div 94 = 9 = 3^2', text: 'Compare with the old surface area of 94. The ratio is 9, because area is two-dimensional and each of its two lengths is tripled.' },
        { tex: 'V = 12 \\cdot 9 \\cdot 15 = 1620,\\quad 1620 \\div 60 = 27 = 3^3', text: 'Volume is length times width times height, so it triples three times over. 1,620 divided by the old 60 is 27, which is 3³.' },
      ], answer: 'SA \\times 9,\\ V \\times 27' },
      table: { head: ['Measure', 'Factor'], rows: [['length', '× 3'], ['surface area', '× 9'], ['volume', '× 27']] },
    },
    {
      kind: 'protip',
      head: 'Units tell you which one',
      body: 'Surface area is in square units (cm²); volume is in cubic units (cm³). If the question asks how much paint, it is surface area; how much water, volume.',
      art: flow([{ label: 'Covering it? Surface area: units²', color: SKY }, { label: 'Filling it? Volume: units³', color: AMB }, { label: 'Scaled? k² or k³', color: EMR }], { title: 'Which measure?', horizontal: false, caption: 'Paint and wrapping are surface area; water and sand are volume.' }),
    },
    {
      kind: 'trap',
      head: 'Doubling sides does not double volume',
      body: 'Doubling every length makes the volume 2³ = 8 times larger, not 2. A cube of side 2 holds 8 unit cubes.',
      compare: { cols: [{ title: 'Tempting', tex: 'V \\times 2', lines: ['Treated volume like length'], tone: 'bad' }, { title: 'Correct', tex: 'V \\times 8', lines: ['Three dimensions'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: a cone in a cylinder',
      body: 'A cone fits exactly inside a cylinder of radius 5 and height 12. How much space is around it? That space is what is left of the cylinder when the cone is removed. Find both volumes, then subtract.',
      steps: { steps: [
        { tex: 'V_{\\text{cyl}} = \\pi(5)^2(12)', text: 'A cone that fits exactly shares the base and height of the cylinder. Use the cylinder volume πr²h with radius 5 and height 12.' },
        { tex: 'V_{\\text{cyl}} = 25\\pi \\times 12 = 300\\pi', text: 'Square the radius to get 25, then multiply by 12 for the height. This gives 300π.' },
        { tex: 'V_{\\text{cone}} = \\tfrac{1}{3}(300\\pi) = 100\\pi', text: 'The cone is one third of the cylinder with the same base and height. One third of 300π is 100π.' },
        { tex: '300\\pi - 100\\pi = 200\\pi', text: 'Subtract the cone from the cylinder to find the leftover space. It is two thirds of the cylinder, as expected.' },
      ], answer: '200\\pi' },
    },
    {
      kind: 'summary',
      head: 'Surface area and volume, wrapped up',
      body: 'Volume of a prism or cylinder is Bh; pyramids and cones are a third of that; a sphere is (4/3)πr³. Surface area adds the faces of the net. Scaling multiplies area by k² and volume by k³.',
      table: { head: ['Solid', 'Volume'], rows: [['cylinder', 'πr²h'], ['cone', '⅓πr²h'], ['sphere', '(4/3)πr³']] },
    },
  ],

  // ---------------- GEO-14 — Transformations and coordinate geometry ----------------
  'GEO-14': [
    {
      kind: 'objective',
      head: 'Slide, flip, turn, stretch',
      body: 'A translation slides a shape, a reflection flips it, a rotation turns it, and a dilation resizes it. Each has a simple rule on the grid. Today you will apply the rules and prove facts with slope and distance.',
      art: gridShapes([{ pts: [[1, 1], [4, 1], [1, 3]], label: 'A' }, { pts: [[5, 4], [8, 4], [5, 6]], label: "A'" }], { range: { x: [0, 9], y: [0, 7] }, title: 'A translation: right 4, up 3', caption: 'Every point moves the same way: (x, y) → (x + 4, y + 3).' }),
    },
    {
      kind: 'concept',
      head: 'The coordinate rules',
      body: 'Each move changes the coordinates of every point in the same way. The turn and the dilation are centered at the origin, (0, 0). Dilate means resize.',
      why: 'A point (x, y) is x steps across and y steps up. Reflecting over the x-axis flips up to down, so only y changes sign. A quarter turn sends the right-pointing step (1, 0) to (0, 1) and the up-pointing step (0, 1) to (−1, 0), so (x, y) becomes (−y, x). Dilating by k stretches every distance from the origin by k.',
      table: { head: ['Move', '(x, y) becomes'], rows: [['reflect over the x-axis', '(x,\u00a0−y)'], ['reflect over the y-axis', '(−x,\u00a0y)'], ['turn 90° counterclockwise', '(−y,\u00a0x)'], ['dilate by k', '(kx,\u00a0ky)']] },
    },
    {
      kind: 'concept',
      head: 'Rigid moves keep size',
      body: 'Translations, reflections and rotations keep lengths and angles, so the image is congruent. A dilation keeps angles but scales lengths, so the image is only similar.',
      why: 'A slide, a flip or a turn moves the whole shape without bending or stretching it, like moving a cut-out on a table. Every distance between two points stays the same, so the corresponding sides and angles match. A dilation multiplies every distance by k, so the size changes but the angles stay. If a flip lands a shape exactly on itself, the mirror is a line of symmetry: a regular polygon with n sides has n of them.',
      art: gridShapes([{ pts: [[-4, 1], [-1, 1], [-4, 4]], label: 'A' }, { pts: [[4, 1], [1, 1], [4, 4]], label: "A'" }], { range: { x: [-5, 5], y: [-1, 5] }, mirror: { x: 0 }, title: 'Reflect over the y-axis', caption: '(x, y) → (−x, y): same size, flipped.' }),
    },
    {
      kind: 'concept',
      head: 'Slope, midpoint, distance',
      body: 'Lines with equal slopes are parallel. If two slopes multiply to −1, the lines are perpendicular. To find a midpoint, average the x-values and average the y-values.',
      art: gridShapes([], { range: { x: [0, 9], y: [0, 7] }, title: 'Same slope, so parallel', alt: 'Two parallel segments on a grid, each rising 2 for every 4 across, with the midpoint of the lower one marked', caption: 'Both rise 2 and run 4, so both slopes are ½.', extra: (ax) => line(ax.X(1), ax.Y(1), ax.X(5), ax.Y(3), AMB, 3.4) + line(ax.X(1), ax.Y(4), ax.X(5), ax.Y(6), SKY, 3.4) + [[1, 1], [5, 3]].map(([x, y]) => dot(ax.X(x), ax.Y(y), 5, AMB)).join('') + [[1, 4], [5, 6]].map(([x, y]) => dot(ax.X(x), ax.Y(y), 5, SKY)).join('') + dot(ax.X(3), ax.Y(2), 6, ROSE) + text(ax.X(3) + 8, ax.Y(2) + 18, 'midpoint (3, 2)', { size: 13, fill: ROSE, anchor: 'start' }) + text(ax.X(1) - 2, ax.Y(1) - 10, '(1, 1)', { size: 13, fill: AMB }) + text(ax.X(5) + 10, ax.Y(3) + 4, '(5, 3)', { size: 13, fill: AMB, anchor: 'start' }) + line(ax.X(1), ax.Y(4), ax.X(5), ax.Y(4), SKY, 1.8, '5 4') + line(ax.X(5), ax.Y(4), ax.X(5), ax.Y(6), SKY, 1.8, '5 4') + text(ax.X(3), ax.Y(4) + 15, 'run 4', { size: 13, fill: SKY }) + text(ax.X(5) + 8, ax.Y(5) + 4, 'rise 2', { size: 13, fill: SKY, anchor: 'start' }) }),
      why: 'Slope measures steepness as rise over run, so lines with the same steepness never meet and are parallel. Perpendicular lines have slopes that are negative reciprocals, such as 2 and −1/2, whose product is −1. The midpoint is halfway in each direction, so it is the average of the x-values and of the y-values.',
      formula: { tex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}, \\quad M = \\left(\\tfrac{x_1 + x_2}{2}, \\tfrac{y_1 + y_2}{2}\\right)', note: 'The tools for coordinate proofs.', parts: [{ sym: 'm', means: 'slope: parallel or perpendicular', tone: 'accent' }, { sym: 'M', means: 'midpoint: average the coordinates', tone: 'ok' }] },
    },
    {
      kind: 'example',
      head: 'Reflect (3, −2) over the x-axis',
      body: 'The x-axis is the mirror, so the point jumps to the other side of it. Which coordinate says how far above or below the axis the point is?',
      art: gridShapes([], { range: { x: [-1, 6], y: [-3, 3] }, title: 'The x-axis is the mirror', alt: 'The point (3, −2) below the x-axis on a grid, with a dashed line straight up to a question mark 2 units above the axis', caption: 'Same distance, other side of the mirror.', mirror: { y: 0 }, extra: (ax) => line(ax.X(3), ax.Y(-2), ax.X(3), ax.Y(2), SKY, 2.2, '5 5') + dot(ax.X(3), ax.Y(-2), 6, AMB) + circle(ax.X(3), ax.Y(2), 6, SKY, 'none', 2.6) + text(ax.X(3) + 12, ax.Y(-2) + 5, '(3, −2)', { size: 14, fill: AMB, anchor: 'start' }) + text(ax.X(3) + 12, ax.Y(2) + 5, '?', { size: 16, fill: SKY, anchor: 'start' }) + text(ax.X(3) + 10, ax.Y(-1.3) + 5, '2 down', { size: 13, anchor: 'start' }) + text(ax.X(3) + 10, ax.Y(1) + 5, '2 up', { size: 13, anchor: 'start' }) }),
      steps: { steps: [
        { tex: '(x, y) \\to (x, -y)', text: 'The y-coordinate is the distance above or below the x-axis. A mirror keeps the left-right position and flips above to below, so only y changes sign.' },
        { tex: '(3, -2)', text: 'Read the point carefully. It is 3 to the right and 2 below the x-axis, because the y-coordinate is negative.' },
        { tex: '(3, -(-2)) = (3, 2)', text: 'Apply the rule by flipping the sign of y, and the negative of −2 is +2. The image is 2 above the axis, the same distance as the original is below.' },
        { tex: '\\text{distance to the axis: } 2 \\to 2', text: 'Check by distance. The original and the image are each 2 units from the x-axis on opposite sides, as a reflection requires.' },
      ], answer: '(3,\\ 2)' },
    },
    {
      kind: 'example',
      head: 'Rotate (2, 5) by 90° counterclockwise',
      body: 'A quarter turn about the origin keeps the distance from the origin but changes the direction by 90°. Use the rotation rule and check it on a picture.',
      formula: { tex: '(x, y) \\to (-y, x)', note: 'A quarter turn left about the origin.', parts: [{ sym: '-y', means: 'the old y, with its sign flipped, becomes the new x', tone: 'accent' }, { sym: 'x', means: 'the old x becomes the new y', tone: 'ok' }] },
      steps: { steps: [
        { tex: '(x, y) \\to (-y, x)', text: 'Use the rule for 90° counterclockwise about the origin. The new x is the opposite of the old y, and the new y is the old x.' },
        { tex: 'x = 2,\\ y = 5', text: 'Read the old coordinates so we know what to swap. The x-value is 2 and the y-value is 5.' },
        { tex: '(2, 5) \\to (-5, 2)', text: 'Swap the two numbers to get (5, 2) and then negate the new first one. The negation is needed because a left turn pushes the point to the left side.' },
        { tex: '(-5, 2) \\text{ is in Quadrant II}', text: 'Check the quadrant. A point in Quadrant I turned by 90° counterclockwise lands in Quadrant II, where x is negative and y is positive.' },
      ], answer: '(-5,\\ 2)' },
    },
    {
      kind: 'example',
      head: 'Dilate by 2 from the origin',
      body: 'Dilate the triangle with vertices (1, 1), (3, 1) and (1, 2) by 2 from the origin. A scale factor of 2 moves each point to twice as far away on the same ray. The rule multiplies both coordinates by 2.',
      steps: { steps: [
        { tex: '(x, y) \\to (2x, 2y)', text: 'Use the dilation rule with k = 2. Doubling both coordinates puts each point twice as far from the origin along the same line.' },
        { tex: '(1, 1) \\to (2, 2),\\ (3, 1) \\to (6, 2)', text: 'Apply it to the first two vertices by doubling each coordinate. Both coordinates are doubled, not just one.' },
        { tex: '(1, 2) \\to (2, 4)', text: 'Apply it to the last vertex as well. The image has vertices (2, 2), (6, 2) and (2, 4).' },
        { tex: '\\text{legs: } 2, 1 \\to 4, 2', text: 'Check the sizes. The horizontal and vertical legs double from 2 and 1 to 4 and 2, so every side is twice as long. The angles stay the same, so the image is similar, not congruent.' },
      ], answer: '(2,\\ 2),\\ (6,\\ 2),\\ (2,\\ 4)' },
      art: gridShapes([{ pts: [[1, 1], [3, 1], [1, 2]], label: '' }, { pts: [[2, 2], [6, 2], [2, 4]], label: '×2', dash: true }], { range: { x: [0, 7], y: [0, 5] }, title: 'Dilation by 2: twice as big', caption: 'Similar, not congruent.' }),
    },
    {
      kind: 'example',
      head: 'Another way: rotate by sketching',
      body: 'If you forget the rule, you can rotate by drawing. Make a right triangle with the point, the origin and the x-axis, then turn the whole triangle a quarter turn.',
      steps: { steps: [
        { tex: '(0,0),\\ (2,0),\\ (2,5)', text: 'Plot the point (2, 5), then draw a right triangle down to the x-axis and back to the origin. The horizontal leg is 2 long and the vertical leg is 5 long.' },
        { tex: '\\text{turn } 90^\\circ \\text{ left}', text: 'Turn the whole triangle a quarter turn counterclockwise about the origin. A turn keeps all lengths, so the legs are still 2 and 5.' },
        { tex: '\\text{horizontal leg} \\to \\text{up},\\quad \\text{vertical leg} \\to \\text{left}', text: 'A quarter turn left turns right into up, and up into left. The 2-unit leg now points up and the 5-unit leg now points left.' },
        { tex: '(2, 5) \\to (-5, 2)', text: 'The point moves 5 left of the origin and 2 up, so it lands at (−5, 2). This agrees with the rule (x, y) → (−y, x).' },
      ], answer: '(-5,\\ 2)' },
      art: gridShapes([{ pts: [[0, 0], [2, 5], [2, 0]], label: '' }, { pts: [[0, 0], [-5, 2], [0, 2]], label: '', dash: true }], { range: { x: [-6, 4], y: [-1, 6] }, title: 'A quarter turn left about the origin', caption: '(2, 5) turns to (−5, 2).' }),
    },
    {
      kind: 'example',
      head: 'Prove it is a parallelogram',
      body: 'Show that (0, 0), (4, 1), (5, 4) and (1, 3), joined in order, form a parallelogram. Both pairs of opposite sides must be parallel, and parallel sides have equal slopes.',
      art: gridShapes([{ pts: [[0, 0], [4, 1], [5, 4], [1, 3]], color: AMB }], { range: { x: [0, 7], y: [0, 5] }, title: 'Compare the slopes of opposite sides', alt: 'The quadrilateral with corners (0, 0), (4, 1), (5, 4) and (1, 3) on a grid, opposite sides in matching colors', caption: 'Same color, same slope.', extra: (ax) => [[0, 0, 4, 1, SKY], [1, 3, 5, 4, SKY], [4, 1, 5, 4, EMR], [0, 0, 1, 3, EMR]].map(([a, b, c, d, col]) => line(ax.X(Number(a)), ax.Y(Number(b)), ax.X(Number(c)), ax.Y(Number(d)), String(col), 3.6)).join('') + text(ax.X(4) + 9, ax.Y(1) + 5, '(4, 1)', { size: 13, anchor: 'start' }) + text(ax.X(5) + 9, ax.Y(4) + 3, '(5, 4)', { size: 13, anchor: 'start' }) + text(ax.X(1) + 4, ax.Y(3) - 11, '(1, 3)', { size: 13, anchor: 'start' }) }),
      steps: { steps: [
        { tex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}', text: 'Use the slope formula, rise over run. Equal slopes mean the lines are equally steep and never meet, so the sides are parallel.' },
        { tex: '(0,0) \\to (4,1):\\ m = \\tfrac14,\\quad (1,3) \\to (5,4):\\ m = \\tfrac14', text: 'Find the slopes of one pair of opposite sides. The rise is 1 over a run of 4 for each, so the two slopes are equal and these sides are parallel.' },
        { tex: '(4,1) \\to (5,4):\\ m = 3,\\quad (0,0) \\to (1,3):\\ m = 3', text: 'Find the slopes of the other pair. A rise of 3 over a run of 1 gives slope 3 for both, so these two sides are parallel as well.' },
        { tex: '\\text{both pairs parallel}', text: 'A quadrilateral with both pairs of opposite sides parallel is the definition of a parallelogram, so the proof is complete.' },
      ], answer: '\\text{The quadrilateral is a parallelogram.}' },
      table: { head: ['Side', 'Slope'], rows: [['(0,0) to (4,1)', '1/4'], ['(1,3) to (5,4)', '1/4'], ['(4,1) to (5,4)', '3'], ['(0,0) to (1,3)', '3']], note: 'Opposite slopes match: both pairs parallel.' },
    },
    {
      kind: 'example',
      head: 'Picture it first: a mirror line y = x',
      body: 'Draw the diagonal line y = x and plot the point (1, 4) above it. A reflection puts the image the same distance from the mirror on the opposite side.',
      steps: { steps: [
        { tex: 'y = x', text: 'Draw the line y = x, which passes through points where the two coordinates are equal, such as (2, 2) and (5, 5). This is the mirror.' },
        { tex: '(1, 4) \\text{ is above the line}', text: 'The point has y greater than x, so it lies above the mirror. Its image must lie the same distance below it.' },
        { tex: '(x, y) \\to (y, x)', text: 'Swapping the coordinates puts the point at (4, 1). This works because the mirror line y = x treats the two axes as the same.' },
        { tex: 'M = (2.5,\\ 2.5),\\ \\ m = \\tfrac{1-4}{4-1} = -1', text: 'Check with the midpoint and slope. The midpoint of the two points lies on y = x, and the segment between them has slope −1, which is perpendicular to the mirror of slope 1.' },
      ], answer: '(4,\\ 1)' },
      art: gridShapes([{ pts: [[1, 4], [2, 4], [1, 6]], label: '' }, { pts: [[4, 1], [4, 2], [6, 1]], label: '' }], { range: { x: [0, 7], y: [0, 7] }, mirror: { diag: true }, title: 'Mirror y = x: swap x and y', caption: '(x, y) → (y, x).' }),
    },
    {
      kind: 'protip',
      head: 'Test one point',
      body: 'Not sure a rule is right? Try it on one easy point, like (1, 0), and sketch where it should go. A 90° counterclockwise turn sends (1, 0) to (0, 1).',
      formula: { tex: '(1, 0) \\to (0, 1)', note: 'A quarter turn left about the origin.', parts: [{ sym: '(1, 0)', means: 'an easy test point', tone: 'accent' }, { sym: '(0, 1)', means: 'where a 90° turn sends it', tone: 'ok' }] },
    },
    {
      kind: 'trap',
      head: 'Which coordinate flips?',
      body: 'Reflecting over the x-axis changes y, not x. The point moves up or down across the x-axis. Flipping x by mistake reflects over the y-axis instead.',
      compare: { cols: [{ title: 'Over the x-axis', tex: '(x, y) \\to (x, -y)', lines: ['Moves up or down'], tone: 'accent' }, { title: 'Over the y-axis', tex: '(x, y) \\to (-x, y)', lines: ['Moves left or right'], tone: 'ok' }] },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: two moves in a row',
      body: 'Reflect (2, 3) over the y-axis, then translate the image 5 units down. Apply the two moves in the order given. The first image is the starting point for the second move.',
      steps: { steps: [
        { tex: '(x, y) \\to (-x, y)', text: 'Use the rule for reflecting over the y-axis. The y-axis is vertical, so the point flips left to right and only the x-coordinate changes sign.' },
        { tex: '(2, 3) \\to (-2, 3)', text: 'Apply it to the starting point (2, 3). The image is at (−2, 3), the same height but the opposite side of the y-axis.' },
        { tex: '(x, y) \\to (x, y - 5)', text: 'A translation 5 units down subtracts 5 from the y-coordinate, because down is the negative y direction. The x-coordinate is unchanged.' },
        { tex: '(-2, 3) \\to (-2, 3 - 5) = (-2, -2)', text: 'Apply the translation to the reflected point, not the original one, since it is the second move. The result is (−2, −2).' },
      ], answer: '(-2,\\ -2)' },
    },
    {
      kind: 'summary',
      head: 'Transformations, wrapped up',
      body: 'Slides, flips and turns are rigid moves: the image is congruent. A dilation changes the size, so the image is only similar. Slope, midpoint and distance prove facts about figures on the grid.',
      table: { head: ['Move', 'Keeps size?'], rows: [['translation', 'yes'], ['reflection', 'yes'], ['rotation', 'yes'], ['dilation', 'no: similar']] },
    },
  ],
};
