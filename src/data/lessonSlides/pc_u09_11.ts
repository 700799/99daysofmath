import type { SlideBank } from './types';
import { AMB, EMR, INK, ROSE, SKY, VIO, W, arcPath, arrow, art, axes, brace, circle, dot, funcGraph, line, path, polygon, rad, rect, rightMark, rightTriangle, text, unitCircle } from '../slideArt';

const CX = 200, CY = 132, R = 98;
/** Where the hand of length 1 points at `deg`, on the canvas. */
const tip = (deg: number, r = R): [number, number] => [CX + r * Math.cos(rad(deg)), CY - r * Math.sin(rad(deg))];
const rim = circle(CX, CY, R, INK, 'none', 1.8, '4 5') + arrow(CX - R - 18, CY, CX + R + 18, CY, INK, 1.6) + arrow(CX, CY + R + 18, CX, CY - R - 18, INK, 1.6);
const hand = (deg: number, col = AMB) => line(CX, CY, ...tip(deg), col, 3.2) + dot(...tip(deg), 5.5, col);
/** The two legs under the hand, each named in its own color, the up leg named outside the rim. */
function legs(deg: number, across: string, up: string): string {
  const [x, y] = tip(deg);
  const right = x >= CX;
  const mid = (y + CY) / 2;
  const edge = right ? CX + R + 10 : CX - R - 10;
  return line(CX, CY, x, CY, EMR, 4) + line(x, y, x, CY, SKY, 3.4) +
    line(x + (right ? 5 : -5), mid, edge - (right ? 4 : -4), mid, SKY, 1.4, '2 4') +
    text(edge, mid + 5, up, { size: 15, fill: SKY, anchor: right ? 'start' : 'end' }) +
    text((CX + x) / 2, y <= CY ? CY + 19 : CY - 9, across, { size: 15, fill: EMR });
}
const inDegrees = { tickText: (v: number, axis: 'x' | 'y') => (axis === 'x' ? `${v}°` : String(v).replace('-', '−')) };
/** Degree marks on the axis at height `y`, each label tucked on the side the curve leaves empty. */
const degMarks = (ax: { X: (v: number) => number; Y: (v: number) => number }, marks: [number, 'up-right' | 'up-left' | 'down-right'][]) =>
  marks.map(([d, side]) => line(ax.X(d), ax.Y(0) - 4, ax.X(d), ax.Y(0) + 4, INK, 1.6) +
    text(ax.X(d) + (side === 'up-left' ? -6 : 6), ax.Y(0) + (side === 'down-right' ? 16 : -7), `${d}°`, { size: 13, anchor: side === 'up-left' ? 'end' : 'start' })).join('');
const sinD = (d: number) => Math.sin(rad(d));

// Precalculus Units 9–11 — the unit circle & radians, graphing sine and
// cosine, and trig identities & equations. 17 slides per deck: objective →
// concepts → examples (with "Another way" alternates and real-world hooks)
// → pro tip → traps → challenge → summary. Plain text + unicode only.
export const PC_SLIDES_U09_11: SlideBank = {
  'PC-9': [
    {
      kind: 'objective',
      head: 'Every angle names a point',
      body: 'Today you meet the UNIT CIRCLE — a circle of radius 1 where every angle points at one exact spot. You will read cosine as the distance across and sine as the height up. Then you will measure turns in radians.',
      art: art(
        'The unit circle with a hand at angle θ ending at the point (cos θ, sin θ), the across leg labeled cos θ and the up leg labeled sin θ',
        rim + legs(50, 'cos θ', 'sin θ') + hand(50) + path(arcPath(CX, CY, 28, 0, 50), ROSE, 2.4) + text(...tip(24, 42), 'θ', { size: 15, fill: ROSE }) +
          text(tip(50)[0] + 8, tip(50)[1] - 8, '(cos θ, sin θ)', { size: 14, fill: AMB, anchor: 'start' }) + text(tip(62, 50)[0], tip(62, 50)[1], '1', { size: 15, fill: AMB }),
        'Turn to the angle, stop at the rim, read the point.',
      ),
    },
    { kind: 'concept', head: 'A circle with radius exactly 1', body: 'Draw a circle centered on the origin with radius 1. Every spot on the rim is exactly 1 unit from the center, and each angle you turn through aims at one of those spots. That one spot is written as the pair (cos θ, sin θ).',
      why: 'Rotate a hand of length 1 and its tip can only ever be 1 unit from the center, so the tip traces out a circle. Because the radius never changes, the angle alone is enough to say exactly where the tip is. One input, one point, which is why the point can be named by the angle.',
      art: art(
        'A circle of radius 1 centered on the origin with three hands of length 1 pointing at 60, 150 and 250 degrees',
        rim + hand(60, AMB) + hand(150, SKY) + hand(250, EMR) +
          text(tip(60, 116)[0], tip(60, 116)[1], '60°', { size: 15, fill: AMB }) + text(tip(150, 120)[0], tip(150, 120)[1], '150°', { size: 15, fill: SKY }) + text(tip(250, 118)[0] - 6, tip(250, 118)[1] + 2, '250°', { size: 15, fill: EMR }) +
          text(tip(48, 56)[0], tip(48, 56)[1], '1', { size: 15, fill: AMB }) + text(tip(163, 56)[0], tip(163, 56)[1], '1', { size: 15, fill: SKY }) + text(tip(262, 60)[0], tip(262, 60)[1], '1', { size: 15, fill: EMR }),
        'Every hand has length 1. Each angle lands on its own spot.',
      ),
    },
    {
      kind: 'concept',
      head: 'Cosine across, sine up',
      body: 'Aim a clock hand of length 1 at your angle. How far ACROSS the tip lands is the cosine. How far UP it lands is the sine. Across first, up second, exactly like (x, y).',
      why: 'Drop a straight line from the tip to the x-axis and you get a right triangle. The hand is the hypotenuse, with length 1. Cosine is adjacent over hypotenuse, so it is the across leg divided by 1, which is just the across leg. Sine is opposite over hypotenuse, so it is just the up leg.',
      art: art(
        'The unit circle with a hand at about 37 degrees whose tip is 0.8 across and 0.6 up',
        rim + legs(36.87, '0.8', '0.6 up') + hand(36.87) + path(arcPath(CX, CY, 28, 0, 36.87), ROSE, 2.4) + text(...tip(14, 48), '37°', { size: 14, fill: ROSE }) +
          text(tip(36.87)[0] + 4, tip(36.87)[1] - 12, '(0.8, 0.6)', { size: 15, fill: AMB, anchor: 'start' }) + text(tip(50, 56)[0], tip(50, 56)[1], '1', { size: 15, fill: AMB }),
        'At about 37°: cosine is 0.8 and sine is 0.6.',
      ),
      formula: {
        tex: '(x,\\, y) = (\\cos\\theta,\\ \\sin\\theta)',
        note: 'Alphabetical both times: c before s, x before y.',
        parts: [
          { sym: '\\cos\\theta', means: 'the ACROSS distance — left and right', tone: 'ok' },
          { sym: '\\sin\\theta', means: 'the UP distance — the height', tone: 'accent' },
        ],
      },
    },
    {
      kind: 'concept',
      head: 'Radians measure the walk',
      body: 'A radian measures an angle by how far you walk along the rim of the unit circle. The whole rim is 2π long, so a full turn is 2π radians. Half a turn is π radians, and that is 180°.',
      why: 'On a circle of radius r, an arc of length r makes one radian. The unit circle has r = 1, so the arc length simply equals the angle. The full rim is 2π × 1 = 2π, and half the rim is π, which is exactly why π radians matches 180 degrees.',
      art: art(
        'The unit circle with the arc from 0 to 1 radian drawn in the same length as the radius, and the whole top half of the rim marked as pi',
        rim + path(arcPath(CX, CY, R, 57.3, 180), SKY, 3.4) + path(arcPath(CX, CY, R, 0, 57.3), ROSE, 5) + line(CX, CY, CX + R, CY, AMB, 4) + line(CX, CY, ...tip(57.3), AMB, 2.2) + dot(...tip(0), 5, AMB) +
          text(CX + R / 2, CY + 19, 'radius 1', { size: 14, fill: AMB }) + text(tip(28, 108)[0] + 2, tip(28, 108)[1] - 4, 'walk 1', { size: 15, fill: ROSE, anchor: 'start' }) +
          text(CX + 22, CY - 10, '1 radian', { size: 13, fill: ROSE, anchor: 'start' }) + text(104, 40, 'top half: π', { size: 15, fill: SKY, anchor: 'end' }),
        'Walk a distance of 1 along the rim and you have turned 1 radian, about 57°.',
      ),
      formula: {
        tex: '180^{\\circ} = \\pi \\text{ rad}',
        note: 'Half the rim is π long, about 3.14 times the radius.',
      },
      table: {
        head: ['degrees', 'radians', 'where'],
        rows: [['0°', '0', 'right'], ['90°', 'π/2', 'top'], ['180°', 'π', 'left'], ['270°', '3π/2', 'bottom'], ['360°', '2π', 'back home']],
        note: 'Learn these five and everything else is a fraction between them.',
      },
    },
    {
      kind: 'concept',
      head: 'Four quadrants, four sign patterns',
      body: 'The axes cut the circle into four quadrants, counted counterclockwise from the top right. Left of center, cosine is negative. Below center, sine is negative. So the quadrant tells you both signs.',
      why: 'Cosine and sine are the x and y coordinates of the tip, and coordinates follow the usual rule: right of the y-axis is positive, above the x-axis is positive. At 135° the tip is up and to the left, so across is negative and up is positive. Each quadrant is one of the four left/right, up/down combinations.',
      art: art(
        'The unit circle cut into four quadrants with the signs of cosine and sine in each: plus plus, minus plus, minus minus, plus minus',
        rim +
          [['Q1', '(+, +)', 1, -1, EMR], ['Q2', '(−, +)', -1, -1, SKY], ['Q3', '(−, −)', -1, 1, AMB], ['Q4', '(+, −)', 1, 1, VIO]]
            .map(([q, s, sx, sy, c]) => text(CX + Number(sx) * 40, CY + Number(sy) * 42 - 4, String(q), { size: 16, fill: String(c) }) + text(CX + Number(sx) * 40, CY + Number(sy) * 42 + 17, String(s), { size: 16, fill: String(c) }))
            .join('') +
          text(CX + R + 24, CY + 5, '0°', { size: 14, anchor: 'start' }) + text(CX + 10, 18, '90°', { size: 14, anchor: 'start' }) + text(CX - R - 24, CY + 5, '180°', { size: 14, anchor: 'end' }) + text(CX + 10, 256, '270°', { size: 14, anchor: 'start' }),
        'Each pair is (sign of cosine, sign of sine).',
      ),
      compare: {
        cols: [
          { title: 'Q1 · all +', tex: '(+,\\,+)', lines: ['right and up'], tone: 'ok' },
          { title: 'Q2 · sine +', tex: '(-,\\,+)', lines: ['left and up'], tone: 'accent' },
          { title: 'Q3 · tan +', tex: '(-,\\,-)', lines: ['left and down'], tone: 'warn' },
        ],
        note: 'Q4 is (+, −), right and down, so only cosine is positive there. The signs are just the signs of the coordinates.',
      },
    },
    {
      kind: 'example',
      head: 'Start at zero degrees',
      body: 'Where does the tip of the hand land at 0°, and what are cos 0° and sin 0°? Think of the hand lying flat before you turn it at all.',
      steps: {
        steps: [
          { tex: '\\theta = 0^{\\circ}', text: 'The hand has not turned at all, so it still lies along the positive x-axis, pointing straight right. Zero degrees is where every angle measurement starts.' },
          { tex: '(x,\\ y) = (1,\\ 0)', text: 'The hand has length 1, so its tip is 1 unit right of the center. It has not left the x-axis, so the tip is 0 units up.' },
          { tex: '(\\cos 0^{\\circ},\\ \\sin 0^{\\circ}) = (1,\\ 0)', text: 'Cosine is the across number and sine is the up number, so read them off in order. Across is 1 and up is 0.' },
        ],
        answer: '\\cos 0^{\\circ} = 1,\\ \\sin 0^{\\circ} = 0',
      },
    },
    {
      kind: 'example',
      head: 'A quarter turn to the top',
      body: 'Turn the hand a quarter of the way round, to 90°. Where is the tip now, and what do cosine and sine equal there?',
      art: unitCircle(90, { label: '90°', point: '(0, 1)', caption: 'A quarter turn: no across at all, full height up.' }),
      steps: {
        steps: [
          { tex: '\\theta = 90^{\\circ}', text: 'A quarter turn is 360° ÷ 4 = 90°, so the hand points straight up from the center. It has swung a quarter of the way round from pointing right.' },
          { tex: 'x = 0', text: 'The hand points straight up, so the tip sits directly above the center. It is not left or right of the y-axis at all, so the across distance is 0.' },
          { tex: 'y = 1', text: 'The hand has length 1, and all of that length now points upward. So the tip is 1 unit above the center, and the up distance is 1.' },
          { tex: '(\\cos 90^{\\circ},\\ \\sin 90^{\\circ}) = (0,\\ 1)', text: 'Cosine is the across number and sine is the up number, so cos 90° = 0 and sin 90° = 1. Sine cannot go higher than 1.' },
        ],
        answer: '\\cos 90^{\\circ} = 0,\\ \\sin 90^{\\circ} = 1',
      },
    },
    {
      kind: 'example',
      head: 'The clock hand sweep',
      body: 'A clock hand moves from the 12 to the 3. How many degrees did it sweep?',
      steps: {
        steps: [
          { tex: '360^{\\circ}', text: 'One full trip round the clock face is a full turn, and a full turn is 360°. Every angle on the face is a fraction of this number.' },
          { tex: '\\dfrac{360^{\\circ}}{12} = 30^{\\circ}', text: 'The face has 12 equally spaced hour marks, so each gap is the same angle. Divide the full turn by 12 to get 30° per hour mark.' },
          { tex: '3 \\times 30^{\\circ} = 90^{\\circ}', text: 'Going from the 12 to the 3 crosses 3 hour gaps, so multiply the gap angle by 3. This also equals a quarter of 360°, which is 90°.' },
        ],
        answer: '90^{\\circ}',
      },
    },
    {
      kind: 'example',
      head: 'Swap π for 180',
      body: 'How many degrees is π/3 radians? Use the fact that π radians and 180° describe the same half turn.',
      steps: {
        steps: [
          { tex: '\\pi \\text{ rad} = 180^{\\circ}', text: 'Both sides measure a half turn around the circle, one in radians and one in degrees. So anywhere you see π in an angle, you may write 180° instead.' },
          { tex: '\\dfrac{\\pi}{3} = \\dfrac{180^{\\circ}}{3}', text: 'Replace π with 180° and leave the rest of the fraction alone. The swap is allowed because the two quantities are equal, so the angle does not change size.' },
          { tex: '180 \\div 3 = 60', text: 'Now it is ordinary arithmetic: 180 split into 3 equal parts gives 60. Check: 3 × 60 = 180, so the division is right.' },
        ],
        answer: '60^{\\circ}',
      },
    },
    {
      kind: 'example',
      head: 'The bike wheel valve',
      body: 'The valve on your bike wheel rolls all the way around once. How many radians is that one full turn?',
      steps: {
        steps: [
          { tex: '\\text{radians} = \\text{arc length}', text: 'On the unit circle a radian is measured by how far you walk along the rim. So a full turn is however long the whole rim is.' },
          { tex: 'C = 2\\pi r = 2\\pi(1) = 2\\pi', text: 'The distance round any circle is 2π times its radius. The unit circle has radius 1, so the whole rim is 2π long.' },
          { tex: '2\\pi \\text{ rad} = 2 \\times 180^{\\circ} = 360^{\\circ}', text: 'Check against degrees: π is 180°, so 2π is 360°. That is a full turn, so the answer agrees with what we already know.' },
        ],
        answer: '2\\pi \\text{ radians}',
      },
    },
    {
      kind: 'example',
      head: 'The Ferris wheel seat',
      body: 'A wheel of radius 15 m has its center 20 m up. A seat starts at the far right and turns 90°. How high is the seat now?',
      steps: {
        steps: [
          { tex: '\\text{height} = 20 + 15\\sin\\theta', text: 'The sine is the up fraction on a circle of radius 1, so on a wheel of radius 15 the rise above the center is 15 × sin θ. Add the 20 m the center sits above the ground.' },
          { tex: '\\text{height} = 20 + 15\\sin 90^{\\circ}', text: 'The seat has turned 90° from the far right, so put θ = 90° in. The center height 20 and the radius 15 stay the same.' },
          { tex: '\\sin 90^{\\circ} = 1', text: 'From the unit circle, the point at 90° is (0, 1), so its up value is 1. That means the seat is at the full radius above the center.' },
          { tex: '\\text{height} = 20 + 15(1) = 35', text: 'Multiply 15 by 1 to get 15, then add 20 to get 35 meters. That is the very top of the wheel, because 20 + 15 is center plus radius.' },
        ],
        answer: '35 \\text{ m}',
      },
    },
    {
      kind: 'example',
      head: 'Another way: slice a triangle',
      body: 'Why is sin 30° exactly 1/2? Skip the calculator and prove it with a triangle you can draw.',
      steps: {
        steps: [
          { tex: '\\text{sides } 1,1,1;\\ \\text{angles } 60^{\\circ}', text: 'Draw an equilateral triangle with every side 1. All its angles are equal, and they must add to 180°, so each is 180° ÷ 3 = 60°.' },
          { tex: '\\text{cut down the middle}', text: 'Slice from the top corner straight down to the middle of the base. By symmetry the cut splits the top 60° angle into two 30° angles and the base into two pieces.' },
          { tex: '\\text{short leg} = \\tfrac12,\\ \\text{hypotenuse} = 1', text: 'Each half of the base is 1 ÷ 2 = 1/2, and the slanted side is still 1. The short leg is opposite the 30° angle.' },
          { tex: '\\sin 30^{\\circ} = \\dfrac{\\text{opposite}}{\\text{hypotenuse}} = \\dfrac{1/2}{1}', text: 'Sine is opposite over hypotenuse, and the hypotenuse is 1 so dividing changes nothing. The answer is exactly 1/2.' },
        ],
        answer: '\\sin 30^{\\circ} = \\tfrac12',
      },
    },
    {
      kind: 'example',
      head: 'Another way: back up from a full turn',
      body: 'A game character faces 300°. Which quadrant is that, and what are the signs of cosine and sine there?',
      art: art(
        'The unit circle with a hand at 300 degrees in the lower right, 60 degrees short of a full turn',
        rim + hand(300) + path(arcPath(CX, CY, 28, 0, 300), ROSE, 2.4) + text(...tip(135, 48), '300°', { size: 14, fill: ROSE }) + path(arcPath(CX, CY, 52, 300, 360), VIO, 3) + text(tip(336, 60)[0] + 14, tip(336, 60)[1] + 10, '60°', { size: 14, fill: VIO }),
        '300° forward lands on the same spot as 60° backward.',
      ),
      steps: {
        steps: [
          { tex: '360^{\\circ} - 300^{\\circ} = 60^{\\circ}', text: 'Instead of counting 300° forwards, ask how far short of a full turn it is. A full turn is 360°, so the facing is 60° short of it.' },
          { tex: '\\text{60° backwards from due east}', text: 'Going 60° backwards from pointing right is the same as going 300° forwards, since both end at the same spot. Backwards means clockwise, so the hand points below the x-axis.' },
          { tex: '\\text{right of center, below center}', text: 'The hand is below the axis but not past the bottom, since 60° is less than 90°. So it points down and to the right, which is Quadrant 4.' },
          { tex: '\\cos 300^{\\circ} > 0,\\ \\sin 300^{\\circ} < 0', text: 'Cosine is the across value and right of center is positive. Sine is the up value and below center is negative.' },
        ],
        answer: '\\text{Quadrant 4: cos positive, sin negative}',
      },
    },
    { kind: 'protip', head: 'Sketch the circle before you answer', body: 'A five-second doodle beats memorizing a table. Draw a circle, mark right, top, left and bottom, then put your angle roughly where it belongs. You can now SEE whether the across value is negative and whether the height is above or below the middle. The table holds the exact values worth knowing.',
      table: {
        head: ['angle', 'cos (across)', 'sin (up)'],
        rows: [['0°', '1', '0'], ['30°', '√3/2 ≈ 0.866', '1/2'], ['45°', '√2/2 ≈ 0.707', '√2/2 ≈ 0.707'], ['60°', '1/2', '√3/2 ≈ 0.866'], ['90°', '0', '1']],
        note: 'As the angle opens from 0° to 90°, the across value shrinks and the up value grows. 30° and 60° swap their pair.',
      } },
    {
      kind: 'trap',
      head: 'Trap: cosine is not the height',
      body: 'At 90° the point is (0, 1). Reading that as cos 90° = 1 is the most common slip in the whole unit. Cosine is the FIRST number, the distance across, so cos 90° = 0 and sin 90° = 1.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\cos\\theta = \\text{height}', lines: ['Mixes up the pair', 'Every answer flips'], tone: 'bad' },
          { title: 'Right', tex: '\\cos\\theta = \\text{across}', lines: ['x-coordinate', 'sin is the height'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: 210 degrees',
      body: 'Where does 210° land, what are the signs there, and what is sin 210° exactly?',
      art: art(
        'The unit circle with a hand at 210 degrees in the lower left, 30 degrees past the left side, with its across leg and its down leg marked',
        rim + legs(210, 'cos', 'sin') + hand(210) + path(arcPath(CX, CY, 26, 0, 210), ROSE, 2.4) + text(...tip(52, 46), '210°', { size: 14, fill: ROSE }) + path(arcPath(CX, CY, 58, 180, 210), VIO, 2.6) + text(tip(238, 48)[0], tip(238, 48)[1], '30°', { size: 14, fill: VIO }),
        'Lower left, so cosine and sine are both negative. The hand is 30° past the left side.',
      ),
      steps: {
        steps: [
          { tex: '180^{\\circ} < 210^{\\circ} < 270^{\\circ}', text: 'Compare 210 with the quarter-turn marks: it is past 180° (the left) but short of 270° (the bottom). That puts it in Quadrant 3.' },
          { tex: '\\text{left of center, below center}', text: 'Quadrant 3 is the lower-left corner, so the tip is left of the y-axis and below the x-axis. Left makes the across value negative and below makes the up value negative.' },
          { tex: '210^{\\circ} - 180^{\\circ} = 30^{\\circ}', text: 'The reference angle is how far the hand is from the x-axis, here past the left side by 30°. It tells us the size of the values, because the picture is a mirror of the 30° picture.' },
          { tex: '\\sin 210^{\\circ} = -\\sin 30^{\\circ} = -\\tfrac12', text: 'The up distance has the same size as at 30°, which is 1/2. We attach a minus sign because the tip is below the axis. The point is (−0.866, −0.5).' },
        ],
        answer: '\\sin 210^{\\circ} = -\\tfrac12',
      },
    },
    {
      kind: 'summary',
      head: 'You can read the circle now',
      body: 'On a circle of radius 1, every angle names the point (cos θ, sin θ): cosine across, sine up. Radians measure the walk along the rim, and π radians is 180°. The quadrant tells you the signs.',
      formula: {
        tex: '(\\cos\\theta,\\ \\sin\\theta) \\quad\\text{on}\\quad x^{2} + y^{2} = 1',
        parts: [
          { sym: '\\cos', means: 'across — the x-coordinate', tone: 'ok' },
          { sym: '\\sin', means: 'up — the y-coordinate', tone: 'accent' },
          { sym: '\\pi', means: 'half a turn, so 180 degrees', tone: 'warn' },
        ],
      },
    },
  ],
  'PC-10': [
    {
      kind: 'objective',
      head: 'Waves you can read',
      body: 'Today you turn sine and cosine into GRAPHS. You will read how tall a wave is, where its middle sits, how long it takes and whether it has slid sideways, all straight from its equation.',
      art: (() => {
        const X = (d: number) => 20 + d * 0.66, Y = (v: number) => 116 - v * 62;
        let d = '';
        for (let i = 0; i <= 540; i += 6) d += `${i ? 'L' : 'M'} ${X(i).toFixed(1)} ${Y(sinD(i)).toFixed(1)} `;
        return art(
          'A wave with its midline dashed, its amplitude marked from the midline up to a peak, and its period marked from one start to the next',
          line(12, Y(0), 390, Y(0), EMR, 2.2, '6 4') + path(d, AMB, 3.4) +
            arrow(X(90), Y(0), X(90), Y(1) + 4, ROSE, 2.8) + text(X(90), Y(1) - 10, 'amplitude', { size: 14, fill: ROSE }) +
            text(X(270), Y(0) - 10, 'midline', { size: 14, fill: EMR }) +
            line(X(0), Y(0), X(0), 212, SKY, 1.6, '4 4') + line(X(360), Y(0), X(360), 212, SKY, 1.6, '4 4') + brace(X(0), X(360), 212, 'period: one full wave', SKY, 15),
          'Read these off any wave, from the picture or from its rule.',
        );
      })(),
    },
    {
      kind: 'concept',
      head: 'A sine graph is a wave',
      body: 'Plot sine as the angle grows and you get a smooth wave that rises, falls, and repeats every 360°. Cosine makes the same wave, but it starts at its peak because cos 0° = 1.',
      why: 'Plot the height of the tip as the hand turns. It climbs to 1 at the top, falls through 0 to −1 at the bottom, and climbs again. After a full turn of 360° the hand is back where it started, so every height repeats and the graph must repeat too. Cosine is the across distance of the same tip. It begins at 1, so its wave is the sine wave slid a quarter turn to the left.',
      art: (() => {
        const ax = axes({ x: [0, 370], y: [-1.5, 1.5] }, { ticks: { y: [-1, 0, 1] }, grid: true, pad: 26 });
        let b = ax.body + degMarks(ax, [[90, 'up-right'], [180, 'up-right'], [270, 'up-left']]) + ax.curve(sinD, AMB, 3.2) + ax.curve((x) => sinD(x + 90), SKY, 2.4, '6 4');
        b += text(ax.X(128), ax.Y(1.1), 'sin', { size: 16, fill: AMB }) + text(ax.X(26), ax.Y(1.12), 'cos', { size: 16, fill: SKY });
        b += line(ax.X(360), ax.Y(-1.4), ax.X(360), ax.Y(1.4), EMR, 2, '5 4');
        b += text(ax.X(353), ax.Y(1.25), 'back to the start', { size: 13, fill: EMR, anchor: 'end' });
        return art('One full sine wave and a dashed cosine wave between heights plus one and minus one, from 0 to 360 degrees', b,
          'One full turn, one full wave. Then it all repeats.');
      })(),
    },
    {
      kind: 'concept',
      head: 'Amplitude: how far it swings',
      body: 'AMPLITUDE is how far the wave swings from its middle to its top. In y = A·sin(x) it is the number A, ignoring any minus sign. A bigger A makes a taller wave, not a longer one.',
      why: 'Sine alone runs between −1 and 1, so the middle sits at 0 and the top is 1 above it. Multiplying every output by 3 makes each height 3 times as far from the middle. The peak goes from 1 to 3 and the lowest point from −1 to −3. So the number in front is the amplitude, and top to bottom is twice that.',
      formula: {
        tex: 'A = \\dfrac{\\text{max} - \\text{min}}{2}',
        note: 'Amplitude is measured from the MIDDLE to the top — half the total swing.',
      },
      art: (() => {
        const ax = axes({ x: [0, 370], y: [-3.6, 3.6] }, { ticks: { y: [-3, 0, 3] }, grid: true, pad: 26 });
        let b = ax.body + degMarks(ax, [[180, 'up-right'], [360, 'up-left']]) + ax.curve((x) => 3 * sinD(x), AMB, 3.2) + ax.curve(sinD, SKY, 2.6, '6 4');
        b += arrow(ax.X(90), ax.Y(0), ax.X(90), ax.Y(2.85), ROSE, 2.8);
        b += text(ax.X(96), ax.Y(1.7), '3 up', { size: 14, fill: ROSE, anchor: 'start' });
        b += text(ax.X(150), ax.Y(2.9), 'y = 3·sin x', { size: 14, fill: AMB, anchor: 'start' });
        b += text(ax.X(270), ax.Y(0.4), 'y = sin x', { size: 14, fill: SKY });
        return art('Two sine waves on one grid, one swinging three times as far as the other', b,
          'The number in front of sin stretches the swing — it never moves the wave up or down.');
      })(),
    },
    {
      kind: 'concept',
      head: 'Midline: the calm level',
      body: 'The MIDLINE is the level the wave rocks around. It is the number added at the end, so y = 6·sin(x) + 8 has midline y = 8. You can also find it by averaging the highest and lowest values: 14 and 2 average to 8.',
      why: 'Adding k to the output lifts every point of the graph by the same amount k, so nothing changes shape and only the position changes. The old middle at 0 moves to k. The peak and trough sit equally far above and below it, so their average lands exactly on k.',
      formula: {
        tex: 'k = \\dfrac{\\text{max} + \\text{min}}{2}',
        note: 'Average the highest and lowest and you land on the line the wave rocks about.',
      },
      art: (() => {
        const ax = axes({ x: [0, 370], y: [-1, 16] }, { ticks: { x: [180, 360], y: [2, 8, 14] }, grid: true, pad: 26, ...inDegrees });
        let b = ax.body + ax.curve((x) => 8 + 6 * sinD(x), AMB, 3.2);
        b += line(ax.X(0), ax.Y(8), ax.X(370), ax.Y(8), EMR, 2.4, '6 4');
        b += arrow(ax.X(90), ax.Y(8), ax.X(90), ax.Y(13.7), ROSE, 2.4) + text(ax.X(96), ax.Y(10.5), '6 up', { size: 14, fill: ROSE, anchor: 'start' });
        b += arrow(ax.X(270), ax.Y(8), ax.X(270), ax.Y(2.3), ROSE, 2.4) + text(ax.X(264), ax.Y(5), '6 down', { size: 14, fill: ROSE, anchor: 'end' });
        b += text(ax.X(270), ax.Y(8.8), 'midline y = 8', { size: 14, fill: EMR });
        return art('A wave rocking about a dashed horizontal line part way up the grid', b,
          'The wave reaches the same distance above the midline as below it.');
      })(),
    },
    {
      kind: 'concept',
      head: 'Period and phase shift',
      body: 'PERIOD is the width of one whole wave: 360° divided by the number B in front of x. A PHASE SHIFT slides the wave sideways. In y = sin(x − 60°) the wave starts 60° late, so it slides 60° right.',
      why: 'In y = sin(2x) the input runs twice as fast, so 2x reaches 360° when x is only 180°. That is why the period is 360° ÷ 2. For the slide, sine starts climbing when its input is 0. In sin(x − 60°) that happens at x = 60°, so the whole wave starts 60° later.',
      art: (() => {
        const ax = axes({ x: [0, 450], y: [-1.5, 1.5] }, { ticks: { y: [-1, 0, 1] }, pad: 26 });
        let b = ax.body + degMarks(ax, [[60, 'down-right'], [180, 'up-right'], [360, 'up-left']]) + ax.curve(sinD, SKY, 2.4, '6 4') + ax.curve((x) => sinD(x - 60), AMB, 3.2);
        b += arrow(ax.X(2), ax.Y(-0.62), ax.X(58), ax.Y(-0.62), ROSE, 2.8) + text(ax.X(66), ax.Y(-0.68), 'slid right 60°', { size: 14, fill: ROSE, anchor: 'start' });
        b += dot(ax.X(60), ax.Y(0), 5.5, AMB) + dot(ax.X(0), ax.Y(0), 5.5, SKY);
        b += text(ax.X(52), ax.Y(1.12), 'sin x', { size: 14, fill: SKY }) + text(ax.X(196), ax.Y(1.12), 'sin(x − 60°)', { size: 14, fill: AMB });
        return art('A dashed sine wave starting at 0 and the same wave starting at 60 degrees, with an arrow showing the slide to the right', b, 'Same wave, starting 60° later.');
      })(),
      formula: {
        tex: 'y = A\\sin\\big(B(x - C)\\big) + k',
        note: 'Four numbers and the whole wave is pinned down.',
        parts: [
          { sym: 'A', means: 'amplitude — how far it swings from the middle', tone: 'ok' },
          { sym: 'B', means: 'squeeze — the period is 360° ÷ B', tone: 'warn' },
          { sym: 'C', means: 'phase shift — how far the wave slides sideways', tone: 'accent' },
          { sym: 'k', means: 'midline — the level it rocks about', tone: 'bad' },
        ],
      },
    },
    {
      kind: 'example',
      head: 'Amplitude at a glance',
      body: 'Find the amplitude of y = 4·sin(x). What does the 4 do to the wave?',
      steps: {
        steps: [
          { tex: '-1 \\le \\sin x \\le 1', text: 'Plain sine never goes above 1 or below −1, so its amplitude is 1. This is the starting size we are going to stretch.' },
          { tex: '-4 \\le 4\\sin x \\le 4', text: 'Multiply every part of the inequality by 4. Multiplying by a positive number keeps the direction of the signs and stretches every output to 4 times as big.' },
          { tex: '\\text{max} = 4,\\ \\text{min} = -4', text: 'So the highest point is 4 and the lowest is −4. The wave swings 4 above the middle and 4 below it.' },
          { tex: 'A = \\dfrac{4 - (-4)}{2} = 4', text: 'Amplitude is half of max minus min. Half of 8 is 4, which matches the number in front of the sine.' },
        ],
        answer: 'A = 4',
      },

    },
    {
      kind: 'example',
      head: 'Midline at a glance',
      body: 'Find the midline of y = sin(x) + 7. What does adding 7 do to the graph?',
      steps: {
        steps: [
          { tex: 'y = \\sin x \\ \\text{has midline } y = 0', text: 'Plain sine rocks evenly between 1 and −1, so the level it rocks about is 0. That is our starting midline.' },
          { tex: 'y = \\sin x + 7', text: 'Adding 7 to the output lifts every point of the graph straight up by exactly 7. The shape does not change, only the position.' },
          { tex: '\\text{max} = 1 + 7 = 8,\\ \\text{min} = -1 + 7 = 6', text: 'The old peak 1 becomes 8 and the old trough −1 becomes 6. Each point moved up by the same 7.' },
          { tex: 'k = \\dfrac{8 + 6}{2} = 7', text: 'Average the peak and trough to find the middle. That gives 7, which agrees with the number we added.' },
        ],
        answer: 'y = 7',
      },
    },
    {
      kind: 'example',
      head: 'The Ferris wheel over time',
      body: 'The height of a seat in meters follows h = 18·sin(x) + 22. How high and how low does the seat get?',
      steps: {
        steps: [
          { tex: 'A = 18', text: 'The number multiplying sine is the amplitude. It is how far the seat swings above and below the middle, which on a wheel is the radius.' },
          { tex: 'k = 22', text: 'The number added at the end is the midline. It is the level the seat rocks about, which is the height of the wheel center.' },
          { tex: '\\text{highest} = 22 + 18 = 40', text: 'At the top the seat is a full amplitude above the midline. Add the amplitude to the midline to get 40 m.' },
          { tex: '\\text{lowest} = 22 - 18 = 4', text: 'At the bottom the seat is a full amplitude below the midline, so subtract. That gives 4 m, just above the ground.' },
        ],
        answer: '\\text{from } 4 \\text{ m to } 40 \\text{ m}',
      },
    },
    {
      kind: 'example',
      head: 'Period: squeeze the wave',
      body: 'Find the period of y = sin(2x), in degrees. What does the 2 inside do to the wave?',
      steps: {
        steps: [
          { tex: 'y = \\sin(Bx),\\ B = 2', text: 'Spot the number multiplying x inside the sine. Here that number is 2, and it controls the width of one wave.' },
          { tex: '\\text{one wave: } 2x \\text{ goes from } 0 \\text{ to } 360^{\\circ}', text: 'Plain sine finishes one wave when its input has gone through 360°. The input here is 2x, so we need 2x to reach 360°.' },
          { tex: 'x = \\dfrac{360^{\\circ}}{2} = 180^{\\circ}', text: 'Divide both sides of 2x = 360° by 2. So x only has to travel 180° to finish one wave, since it counts double speed.' },
          { tex: '\\text{two waves in } 360^{\\circ}', text: 'Check: 360° ÷ 180° = 2, so two whole waves fit where plain sine fits one. That matches the picture.' },
        ],
        answer: '180^{\\circ}',
      },

      art: (() => {
        const ax = axes({ x: [0, 370], y: [-1.6, 1.8] }, { ticks: { y: [-1, 0, 1] }, grid: true, pad: 26 });
        let b = ax.body + degMarks(ax, [[180, 'up-right'], [360, 'up-left']]) + ax.curve(sinD, SKY, 2.4, '6 4') + ax.curve((x) => sinD(2 * x), AMB, 3.2);
        b += line(ax.X(180), ax.Y(-1.5), ax.X(180), ax.Y(1.4), EMR, 1.8, '4 4');
        b += text(ax.X(90), ax.Y(1.45), 'wave 1', { size: 14, fill: AMB }) + text(ax.X(270), ax.Y(1.45), 'wave 2', { size: 14, fill: AMB }) + text(ax.X(270), ax.Y(-1.35), 'sin x: one wave', { size: 14, fill: SKY });
        return art('The curve sin 2x finishing one wave by 180 degrees and a second by 360, over a dashed sin x that makes one wave', b, 'Solid is sin(2x). It fits two waves where sin x fits one.');
      })(),
      formula: {
        tex: '\\text{period} = \\dfrac{360^{\\circ}}{B}',
        note: 'A bigger B squeezes more waves into the same space, so each one is shorter.',
      },
      table: {
        head: ['B', 'period', 'waves in 360°'],
        rows: [['1', '360°', '1'], ['2', '180°', '2'], ['3', '120°', '3'], ['½', '720°', '½']],
        mark: 1,
        note: 'B counts the waves in one turn. Divide 360° by it to get the width of one. In radians, divide 2π instead.',
      },
    },
    {
      kind: 'example',
      head: 'The heartbeat monitor',
      body: 'A trace is modeled by y = 3·sin(6x), with x in degrees. How wide is one beat?',
      steps: {
        steps: [
          { tex: 'y = 3\\sin(6x)', text: 'Split the equation into its parts. The 3 sits outside the sine and the 6 sits inside, multiplying x. They do different jobs.' },
          { tex: '\\text{one beat} = \\text{one full wave}', text: 'One beat of the trace is one complete wave, which is one period. So the width we want is the period.' },
          { tex: '\\text{period} = \\dfrac{360^{\\circ}}{6} = 60^{\\circ}', text: 'Use the period rule for degrees, 360° divided by the number multiplying x. 6 waves fit into 360°, so each takes 60°.' },
          { tex: '3 \\text{ does not change the width}', text: 'The 3 only multiplies the output, so it makes each beat taller and cannot change how wide it is. Inside changes width, outside changes height.' },
        ],
        answer: '60^{\\circ}',
      },
    },
    {
      kind: 'example',
      head: 'Another way: use highest and lowest',
      body: 'A harbor is 9 m deep at high tide and 3 m at low tide. No equation needed.\nMidline is the average: (9 + 3) ÷ 2 = 6 m. Amplitude is half the gap: (9 − 3) ÷ 2 = 3 m.\nSo the tide is d = 3·sin(x) + 6, where d is the depth. Two extremes hand you the whole model.',
      steps: {
        steps: [
          { tex: '\\text{max} = 9,\\ \\text{min} = 3', text: 'Read the two extremes from the story. High tide is the highest depth and low tide is the lowest, so these two numbers are all we need.' },
          { tex: 'k = \\tfrac{9 + 3}{2} = 6', text: 'The midline sits exactly halfway between the peak and the trough, so average them. 12 divided by 2 is 6 meters.' },
          { tex: 'A = \\tfrac{9 - 3}{2} = 3', text: 'Amplitude is the distance from the middle to the top, which is half of the total gap. The gap is 6, and half of 6 is 3.' },
          { tex: 'd = 3\\sin(x) + 6', text: 'Put the amplitude in front of the sine and add the midline at the end. Check: the top is 6 + 3 = 9 and the bottom is 6 − 3 = 3.' },
        ],
        answer: 'A = 3,\\ k = 6',
      },
    },
    {
      kind: 'example',
      head: 'Another way: ask when the inside is zero',
      body: 'Which way does y = sin(x − 30°) slide, and how far? Instead of memorizing a rule, ask when the wave starts.',
      steps: {
        steps: [
          { tex: 'y = \\sin(0) = 0 \\text{ and rising}', text: 'Plain sine starts its climb from the midline when its input is 0. That start is the landmark we will track.' },
          { tex: 'x - 30^{\\circ} = 0', text: 'Our wave starts the same climb when the inside expression is 0. Set the inside equal to zero and solve for x.' },
          { tex: 'x = 30^{\\circ}', text: 'Add 30° to both sides. The wave starts at x = 30° instead of at 0°, so it starts 30° later.' },
          { tex: '\\text{start is later} \\Rightarrow \\text{slide right}', text: 'Starting later means the whole picture moves to the right, like a tide that arrives late. So the wave slides 30° right, even though the sign is a minus.' },
        ],
        answer: '\\text{30° to the right}',
      },
    },
    {
      kind: 'protip',
      head: 'Name the four numbers first',
      body: 'Before you answer anything, label A, B, C and k out loud: amplitude, squeeze, slide, midline. Most exam questions ask for exactly one of them, so once they are labeled the question is nearly done.',
      compare: {
        cols: [
          { title: 'Outside the sin', tex: 'A \\ \\text{and} \\ k', lines: ['Height and level', 'Do what they say'], tone: 'ok' },
          { title: 'Inside the sin', tex: 'B \\ \\text{and} \\ C', lines: ['Squeeze and slide', 'Run backwards'], tone: 'warn' },
        ],
      },
    },
    {
      kind: 'trap',
      head: 'Trap: amplitude is not the full height',
      body: 'Daylight runs from 16 hours down to 8 hours, so the amplitude is NOT 8. Amplitude is half the gap from top to bottom: (16 − 8) ÷ 2 = 4 hours, around a midline of 12.',
      art: (() => {
        const ax = axes({ x: [0, 370], y: [4, 19] }, { ticks: { y: [8, 12, 16] }, grid: true, pad: 26, tickText: (v) => String(v) });
        let b = ax.body + ax.curve((x) => 12 + 4 * sinD(x), AMB, 3.2) + line(ax.X(0), ax.Y(12), ax.X(370), ax.Y(12), INK, 1.8, '6 4');
        b += arrow(ax.X(90), ax.Y(12), ax.X(90), ax.Y(15.8), EMR, 3) + text(ax.X(90), ax.Y(16.5), '4: amplitude', { size: 14, fill: EMR });
        b += arrow(ax.X(330), ax.Y(12), ax.X(330), ax.Y(16), ROSE, 2.4) + arrow(ax.X(330), ax.Y(12), ax.X(330), ax.Y(8), ROSE, 2.4) + text(ax.X(322), ax.Y(15), '8: full swing', { size: 14, fill: ROSE, anchor: 'end' });
        b += text(ax.X(8), ax.Y(18.3), 'hours of daylight', { size: 13, anchor: 'start' }) + text(ax.X(200), ax.Y(5), 'one year', { size: 13 });
        return art('A daylight wave between 8 and 16 hours around a midline of 12. The full swing is 8 and the amplitude, from the midline to the top, is 4', b, 'Measure from the midline, not from the bottom.');
      })(),
      compare: {
        cols: [
          { title: 'Wrong', tex: 'A = \\text{max} - \\text{min}', lines: ['Counts the whole swing', 'Twice too big'], tone: 'bad' },
          { title: 'Right', tex: 'A = \\tfrac{\\text{max} - \\text{min}}{2}', lines: ['Middle to the top', 'Half the swing'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'trap',
      head: 'Trap: the number inside is not the period',
      body: 'For y = 2·sin(9x) the period is not 9. The 9 says how many waves are squeezed into one turn, so the period is 360 ÷ 9 = 40°. A bigger number inside makes waves SHORTER, not longer.',
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\text{period} = 9', lines: ['Reads B as a length'], tone: 'bad' },
          { title: 'Right', tex: '\\tfrac{360^{\\circ}}{9} = 40^{\\circ}', lines: ['B counts the waves', 'Divide to get length'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: build the daylight model',
      body: 'A town has 16 hours of daylight at midsummer and 8 at midwinter, on a cycle we round to 360 days. Build a sine model of the hours of daylight. Let x count the days, with one degree for each day, starting in spring when the day is 12 hours long.',
      steps: {
        steps: [
          { tex: 'k = \\dfrac{16 + 8}{2} = 12', text: 'The midline is the average of the highest and lowest values, which is the typical day length the year rocks about. Add 16 and 8, then halve to get 12 hours.' },
          { tex: 'A = \\dfrac{16 - 8}{2} = 4', text: 'Amplitude is half of the total swing, not the whole swing. The gap is 8 hours and half of that is 4 hours.' },
          { tex: 'B = \\dfrac{360}{360} = 1', text: 'The period is 360 days and the rule is period = 360 ÷ B, so B = 360 ÷ period. That gives 1, so x needs no squeezing.' },
          { tex: '\\text{hours} = 4\\sin(x) + 12', text: 'Put the amplitude in front of the sine, the squeeze inside, and the midline at the end. This is one wave per 360-day year.' },
          { tex: '\\text{max} = 12 + 4 = 16,\\ \\text{min} = 12 - 4 = 8', text: 'Check the model at both extremes: the top is the midline plus the amplitude, 16, and the bottom is the midline minus it, 8. Both match the story.' },
        ],
        answer: '\\text{hours} = 4\\sin(x) + 12',
      },
    },
    {
      kind: 'summary',
      head: 'You read waves like sentences',
      body: 'A is the AMPLITUDE, k is the MIDLINE, 360° ÷ B is the PERIOD, and C is the sideways slide. Amplitude is half the gap from top to bottom. The midline is the average of the two.',
      formula: {
        tex: 'y = A\\sin\\big(B(x - C)\\big) + k',
        parts: [
          { sym: 'A', means: 'half the distance from lowest to highest', tone: 'ok' },
          { sym: 'B', means: '360° ÷ B is the width of one wave', tone: 'warn' },
          { sym: 'k', means: 'the average of the max and the min', tone: 'accent' },
        ],
      },
    },
  ],
  'PC-11': [
    {
      kind: 'objective',
      head: 'One identity, endless shortcuts',
      body: 'An identity is an equation that is true for every angle. Today you meet the most useful one in trig, and use it to find missing values. Then you will see why trig equations usually have TWO answers.',
      art: art(
        'A right triangle with hypotenuse 1, across leg cos θ and up leg sin θ, above the statement that the two squares add to 1',
        polygon([[96, 176], [272, 176], [272, 44]], AMB, `${AMB}18`, 3) + rightMark(272, 176, 180, 90, 12) + path(arcPath(96, 176, 34, 0, 36.87), ROSE, 2.6) +
          text(142, 168, 'θ', { size: 16, fill: ROSE }) + text(172, 102, '1', { size: 20, fill: VIO, anchor: 'end' }) + text(184, 198, 'cos θ', { size: 18, fill: EMR }) + text(284, 116, 'sin θ', { size: 18, fill: SKY, anchor: 'start' }) +
          text(W / 2, 240, 'sin²θ + cos²θ = 1²', { size: 20, fill: VIO }),
        'Leg squared plus leg squared equals hypotenuse squared.',
      ),
    },
    {
      kind: 'concept',
      head: 'It is the Pythagorean theorem',
      body: 'On the unit circle, drop a line from the tip to the axis. That makes a right triangle. Its legs are cos θ and sin θ, and its long side is the radius, 1. So the two legs squared add up to 1.',
      why: 'The Pythagorean theorem says the squares of the legs add up to the square of the hypotenuse. The hypotenuse here is always 1, and 1² is 1, so the total is 1 at every angle. Check at 45°: each leg is about 0.707, and each square is 0.5. Together they make 1. We write sin²θ to mean sin θ, squared.',
      art: art(
        'The unit circle with a hand of length 1 at angle θ, an across leg labeled cos θ and an up leg labeled sin θ',
        rim + legs(55, 'cos θ', 'sin θ') + hand(55) + path(arcPath(CX, CY, 26, 0, 55), ROSE, 2.4) + text(...tip(25, 40), 'θ', { size: 14, fill: ROSE }) + text(tip(67, 54)[0], tip(67, 54)[1], '1', { size: 17, fill: AMB }),
        'Turn the hand anywhere you like. The long side is always 1.',
      ),
      formula: {
        tex: '\\sin^{2}\\theta + \\cos^{2}\\theta = 1',
        note: 'Not a new fact — Pythagoras, written for a triangle whose hypotenuse is 1.',
      },
    },
    {
      kind: 'concept',
      head: 'Rearrange it into a tool',
      body: 'The two squares always fill a bar of length 1. Take one away and the other is what is left. So if cos²θ is 0.36, then sin²θ must be 1 − 0.36 = 0.64.',
      why: 'This is ordinary algebra on the equation sin²θ + cos²θ = 1: subtract the same thing from both sides and the equation stays true. Subtract sin²θ and you get cos²θ = 1 − sin²θ. Check at 30°: cos²30° = 0.75 and 1 − 0.5² = 0.75, so both sides match.',
      art: art(
        'A bar of length 1 split into cos squared, 0.36, and sin squared, 0.64',
        text(W / 2, 62, 'the whole bar is 1', { size: 16, fill: VIO }) + line(30, 78, 370, 78, VIO, 2) + line(30, 72, 30, 84, VIO, 2) + line(370, 72, 370, 84, VIO, 2) +
          rect(30, 96, 122.4, 64, EMR, `${EMR}33`, 2.8, 6) + rect(152.4, 96, 217.6, 64, SKY, `${SKY}33`, 2.8, 6) +
          text(91, 134, 'cos²θ', { size: 18, fill: EMR }) + text(261, 134, 'sin²θ', { size: 18, fill: SKY }) + text(91, 186, '0.36', { size: 18, fill: EMR }) + text(261, 186, '1 − 0.36 = 0.64', { size: 18, fill: SKY }),
        'Know one piece and you know the other.',
      ),
      compare: {
        cols: [
          { title: 'Know cos, want sin', tex: '\\sin^{2}\\theta = 1 - \\cos^{2}\\theta', lines: ['Subtract, then take the square root'], tone: 'accent' },
          { title: 'Know sin, want cos', tex: '\\cos^{2}\\theta = 1 - \\sin^{2}\\theta', lines: ['Same move, other way'], tone: 'ok' },
        ],
        note: 'Watch the sign at the end — the quadrant decides whether the root is + or −.',
      },
    },
    {
      kind: 'concept',
      head: 'Tangent is sine over cosine',
      body: 'Tangent is the up leg divided by the across leg. That is rise over run, so tan θ is the SLOPE of the hand. Here it is 0.6 ÷ 0.8 = 0.75. At 45° the two legs are equal, so tan 45° = 1.',
      why: 'Slope is rise over run. The radius from the center to the tip rises sin θ and runs cos θ, so its slope is sin θ ÷ cos θ, and that ratio is what we call tan θ. At 45° the rise and run are equal, so the slope is 1. At 90° the run is 0, and you cannot divide by 0, so tan 90° does not exist.',
      formula: {
        tex: '\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}',
        note: 'Up divided by across — which is exactly the slope of the radius.',
      },
      art: art(
        'The unit circle with a hand at angle θ, rising 0.6 and running 0.8',
        rim + legs(36.87, 'run 0.8', 'rise 0.6') + hand(36.87) + path(arcPath(CX, CY, 28, 0, 36.87), ROSE, 2.4) + text(...tip(16, 42), 'θ', { size: 14, fill: ROSE }),
        'Slope of the hand: rise over run is sin θ over cos θ.',
      ),
    },
    {
      kind: 'concept',
      head: 'Two answers in one turn',
      body: 'Going round once, the tip passes the height 0.5 twice: once climbing and once falling. So sin θ = 0.5 has TWO answers in one turn, 30° and 150°. The second one is 180° − 30°.',
      why: 'Sine is the height of the tip, and a tip going round once passes each height between the top and bottom twice, once on the way up and once on the way down. The two spots are mirror images across the vertical axis, which gives 180° − θ. Only the very top and very bottom are reached once. Cosine and tangent have partners too: 360° − θ for cosine, and θ + 180° for tangent.',
      art: (() => {
        const ax = axes({ x: [0, 370], y: [-1.4, 1.4] }, { ticks: { y: [-1, 0, 1] }, grid: true, pad: 26 });
        let b = ax.body + ax.curve(sinD, AMB, 3.2);
        b += line(ax.X(0), ax.Y(0.5), ax.X(370), ax.Y(0.5), SKY, 2.2, '6 4');
        b += text(ax.X(290), ax.Y(0.6), 'height 0.5', { size: 14, fill: SKY });
        for (const d of [30, 150]) b += line(ax.X(d), ax.Y(0.5), ax.X(d), ax.Y(0), ROSE, 2.2, '4 3') + dot(ax.X(d), ax.Y(0.5), 5.5, ROSE) + text(ax.X(d), ax.Y(-0.24), `${d}°`, { size: 15, fill: ROSE });
        return art('A sine wave crossed by a horizontal line at 0.5, meeting it twice in one period', b,
          'One horizontal line, two crossings — so a sine equation usually has two answers per turn.');
      })(),
    },
    {
      kind: 'example',
      head: 'Check the identity with numbers',
      body: 'The triangle picture showed why sin²θ + cos²θ = 1 holds for every angle. Now test it on one angle where you know the values.',
      steps: {
        steps: [
          { tex: '\\theta = 30^{\\circ}', text: 'Pick a friendly angle whose sine and cosine you know exactly. A test with easy numbers is simple to do by hand and shows the pattern.' },
          { tex: '\\sin 30^{\\circ} = 0.5,\\ \\cos 30^{\\circ} \\approx 0.866', text: 'Read the two values from the unit circle. The tip of the hand at 30° is at about (0.866, 0.5), with cosine across and sine up.' },
          { tex: '0.5^2 = 0.25,\\ \\ 0.866^2 \\approx 0.75', text: 'Square each value separately. Squaring happens before adding, so we get 0.25 and about 0.75.' },
          { tex: '0.25 + 0.75 = 1', text: 'Add the two squares and the total is 1, as the identity says. Try θ = 0° as well: 0² + 1² = 1 again.' },
        ],
        answer: '\\sin^{2} 30^{\\circ} + \\cos^{2} 30^{\\circ} = 1',
      },
    },
    {
      kind: 'example',
      head: 'Find the missing square',
      body: 'For some angle, cos θ = 0.6. Find sin θ if it is positive. Picture a bar of length 1 split into two pieces, the two squares.',
      steps: {
        steps: [
          { tex: '\\cos^{2}\\theta = 0.6^2 = 0.36', text: 'We are given the across value, so square it first. The identity talks about squares, so we need cos²θ, which is 0.36.' },
          { tex: '\\sin^{2}\\theta = 1 - \\cos^{2}\\theta = 1 - 0.36', text: 'The two squares always add to 1, so subtract the known one from 1. Like a bar of length 1, if 0.36 is one piece the other is what is left.' },
          { tex: '\\sin^{2}\\theta = 0.64', text: 'Do the subtraction carefully: 1.00 minus 0.36 is 0.64. Check at the end that 0.36 + 0.64 is 1.' },
          { tex: '\\sin\\theta = \\sqrt{0.64} = 0.8', text: 'Take the square root, since 0.8 × 0.8 = 0.64. We keep the positive root because the problem says sine is positive.' },
        ],
        answer: '\\sin\\theta = 0.8',
      },
    },
    {
      kind: 'example',
      head: 'The game motion check',
      body: 'A game stores a facing direction as cos θ = 0.6, with θ in Quadrant 1. It needs sin θ to move the sprite. Which sign is right?',
      steps: {
        steps: [
          { tex: '\\sin^{2}\\theta = 1 - \\cos^{2}\\theta', text: 'Start from the Pythagorean identity and move cos²θ to the other side. This turns a known cosine into a formula for sine.' },
          { tex: '\\sin^{2}\\theta = 1 - 0.6^2 = 1 - 0.36 = 0.64', text: 'Square 0.6 first to get 0.36, and then subtract from 1. We must square before subtracting, because the identity uses squares.' },
          { tex: '\\sin\\theta = \\pm 0.8', text: 'Take the square root. Both 0.8 and −0.8 square to 0.64, so the equation alone cannot decide between them.' },
          { tex: '\\sin\\theta = 0.8', text: 'Quadrant 1 is up and to the right, so the height is positive. Choose +0.8. Check: 0.36 + 0.64 = 1.' },
        ],
        answer: '\\sin\\theta = 0.8',
      },
    },
    {
      kind: 'example',
      head: 'Simplify with the identity',
      body: 'Simplify (1 − sin²θ) ÷ cos θ, with cos θ not zero. Look for the pattern of 1 minus a square.',
      steps: {
        steps: [
          { tex: '\\dfrac{1 - \\sin^{2}\\theta}{\\cos\\theta}', text: 'Write the expression as a fraction. The top is 1 minus a square, which is the pattern the Pythagorean identity can replace.' },
          { tex: '1 - \\sin^{2}\\theta = \\cos^{2}\\theta', text: 'Rearrange sin²θ + cos²θ = 1 by subtracting sin²θ from both sides. So you may swap the top for cos²θ without changing its value.' },
          { tex: '\\dfrac{\\cos^{2}\\theta}{\\cos\\theta} = \\dfrac{\\cos\\theta\\cdot\\cos\\theta}{\\cos\\theta}', text: 'Write the square as two copies multiplied. This lets us see what can cancel.' },
          { tex: '\\cos\\theta', text: 'Cancel one copy of cos θ from top and bottom. Dividing a number by itself gives 1, and we are allowed because cos θ is not zero.' },
        ],
        answer: '\\cos\\theta',
      },
    },
    {
      kind: 'example',
      head: 'Why tan 45° equals 1',
      body: 'Use tan θ = sin θ ÷ cos θ at 45° to show why tan 45° is exactly 1.',
      steps: {
        steps: [
          { tex: '\\tan 45^{\\circ} = \\dfrac{\\sin 45^{\\circ}}{\\cos 45^{\\circ}}', text: 'Start from the definition, tangent is sine divided by cosine. It is the up value divided by the across value, the slope of the hand.' },
          { tex: '\\text{up} = \\text{across at } 45^{\\circ}', text: 'At 45° the hand is exactly halfway between pointing right and pointing up. So by symmetry it has gone as far up as it has gone across.' },
          { tex: '\\sin 45^{\\circ} = \\cos 45^{\\circ} = \\dfrac{\\sqrt2}{2} \\approx 0.707', text: 'The two legs are equal and the hypotenuse is 1, so each leg squared is 1/2. The leg is √(1/2) = √2/2, about 0.707.' },
          { tex: '\\dfrac{\\sqrt2/2}{\\sqrt2/2} = 1', text: 'Dividing any nonzero number by itself gives 1. So the square roots cancel and the answer is exactly 1.' },
        ],
        answer: '\\tan 45^{\\circ} = 1',
      },

      art: rightTriangle({ opp: '1', adj: '1', hyp: '√2', angle: '45°', shape: { opp: 3, adj: 3 }, title: 'Equal legs, so the ratio is 1', caption: 'Tangent is opposite over adjacent. When the legs match, that ratio can only be 1.' }),
    },
    {
      kind: 'example',
      head: 'Solve sin θ = 0.5',
      body: 'Find every angle between 0° and 360° with height 0.5. Remember that a height on the circle is usually hit twice.',
      steps: {
        steps: [
          { tex: '\\sin\\theta = 0.5', text: 'Sine is the height of the tip, so we want every spot on the circle that is 0.5 above the center. A flat line at height 0.5 will cross the circle.' },
          { tex: '\\sin^{-1}(0.5) = 30^{\\circ}', text: 'Use the inverse sine, or remember the exact value, to find the first angle. A calculator gives one answer only, the one in Quadrant 1.' },
          { tex: '180^{\\circ} - 30^{\\circ} = 150^{\\circ}', text: 'Sine is also positive in Quadrant 2, where the height is the same. The mirror spot across the vertical axis is 180° minus the first angle.' },
          { tex: '\\sin 150^{\\circ} = 0.5', text: 'Check the partner. 150° has reference angle 30° and the point is above the axis, so its height is +0.5. Both answers lie in 0° to 360°.' },
        ],
        answer: '30^{\\circ} \\text{ and } 150^{\\circ}',
      },
    },
    {
      kind: 'example',
      head: 'Another way: read it off the wave',
      body: 'Same equation sin θ = 0.5, different picture. Solve it by crossing the wave with a flat line.',
      steps: {
        steps: [
          { tex: 'y = \\sin\\theta,\\ 0^{\\circ} \\le \\theta \\le 360^{\\circ}', text: 'Graph one full period of sine. The graph climbs to 1, falls to −1 and returns, and its height at each angle is the sine of that angle.' },
          { tex: 'y = 0.5', text: 'Draw a horizontal line at height 0.5. Any point where the wave sits on this line has sine equal to 0.5, which is what we want.' },
          { tex: '\\text{two crossings}', text: 'The wave crosses the line once while climbing and once while falling. The line is below the peak 1 and above the trough −1, so it is crossed twice.' },
          { tex: '\\theta = 30^{\\circ}\\ \\text{and}\\ 150^{\\circ}', text: 'Read the angles under the crossings. The climbing one is the calculator value 30° and the falling one is 180° − 30° = 150°.' },
        ],
        answer: '30^{\\circ}\\ \\text{and}\\ 150^{\\circ}',
      },

      art: funcGraph([{ f: (x) => Math.sin((x * Math.PI) / 6), label: 'y = sin θ' }, { f: () => 0.5, color: SKY, dash: '6 4' }], { range: { x: [0, 12], y: [-2, 2] }, xTickText: (v) => (v % 4 === 0 ? `${v * 30}°` : ''), xLabel: 'θ', points: [{ x: 1, y: 0.5, label: '30°' }, { x: 5, y: 0.5, label: '150°' }], title: 'The line y = 0.5 crosses the wave twice', caption: 'One crossing on the way up, one on the way down, and none in the lower half.' }),
    },
    {
      kind: 'example',
      head: 'Another way: ride the rotating platform',
      body: 'A platform lifts a robot as it spins, and its height is sin θ. Why does the height 0.5 happen twice, and where?',
      steps: {
        steps: [
          { tex: '\\sin 30^{\\circ} = 0.5', text: 'On the way up the robot reaches height 0.5 at 30°. This first visit is the one a calculator would report.' },
          { tex: '\\text{top at } 90^{\\circ},\\ 90^{\\circ} - 30^{\\circ} = 60^{\\circ}', text: 'The first visit happens 60° before the very top at 90°. The ride is symmetric about the top, so the way down is a mirror image of the way up.' },
          { tex: '90^{\\circ} + 60^{\\circ} = 150^{\\circ}', text: 'Going down, the robot passes the same height 60° after the top. So the second visit is at 150°, which is the same as 180° − 30°.' },
          { tex: '\\text{only top and bottom are hit once}', text: 'Only the very top and the very bottom are passed once per turn, because they are the turning points. Every height in between is passed twice.' },
        ],
        answer: '30^{\\circ}\\ \\text{and}\\ 150^{\\circ}',
      },
    },
    { kind: 'protip', head: 'Verify by plugging in a friendly angle', body: 'Not sure whether your simplifying step is legal? Test it at 30° and again at 60°, where you know the values. If both sides of your work agree both times, you are very likely right. Do not use only 45°, because sine and cosine are equal there and that can hide a mix-up. If they disagree, you just caught your own mistake for free.' },
    {
      kind: 'trap',
      head: 'Trap: stopping after one answer',
      body: 'Solving sin θ = 0.5 and writing only θ = 30° throws away half the answer. The flat line at height 0.5 cuts the circle in two places, so 150° counts too. Every time, ask where the partner is.',
      art: art(
        'The unit circle cut by a flat line at height 0.5, with one hand at 30 degrees and another at 150 degrees',
        rim + line(CX - R - 14, CY - R / 2, CX + R + 14, CY - R / 2, SKY, 2.4, '6 4') + hand(30, EMR) + hand(150, ROSE) +
          text(CX + R + 2, CY - R / 2 - 10, '30°', { size: 16, fill: EMR, anchor: 'start' }) + text(CX - R - 2, CY - R / 2 - 10, '150°', { size: 16, fill: ROSE, anchor: 'end' }) + text(CX + 5, CY - R / 2 - 8, 'height 0.5', { size: 12, fill: SKY, anchor: 'start' }),
        'Two spots on the circle have the same height.',
      ),
      compare: {
        cols: [
          { title: 'Wrong', tex: '\\theta = 30^{\\circ}', lines: ['Takes the calculator at its word', 'Half the answer'], tone: 'bad' },
          { title: 'Right', tex: '30^{\\circ},\\ 150^{\\circ}', lines: ['Checks the other quadrant', 'One turn, two crossings'], tone: 'ok' },
        ],
      },
    },
    {
      kind: 'challenge',
      head: 'Extra credit: verify a ramp calculation',
      body: 'An app solves tan θ = 1 for 0° ≤ θ < 360° and reports only 45°. What is missing?',
      steps: {
        steps: [
          { tex: '\\tan 45^{\\circ} = \\dfrac{0.707}{0.707} = 1', text: 'The app is right as far as it goes, because at 45° sine and cosine are both about 0.707 and a number divided by itself is 1.' },
          { tex: '\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}', text: 'Tangent is a fraction, so it only cares about the ratio. Another angle works if sine and cosine keep the same ratio.' },
          { tex: '\\dfrac{-0.707}{-0.707} = 1', text: 'If both sine and cosine flip sign, the two negatives cancel and the fraction is still 1. The hand pointing the exact opposite way does this.' },
          { tex: '45^{\\circ} + 180^{\\circ} = 225^{\\circ}', text: 'The opposite direction is half a turn away, and half a turn is 180°. 225° is in Quadrant 3, where tangent is positive.' },
        ],
        answer: '45^{\\circ}\\ \\text{and}\\ 225^{\\circ}',
      },
    },
    {
      kind: 'summary',
      head: 'You hold the master key',
      body: 'The identity is the Pythagorean theorem on the unit circle. Know one square and you can find the other. Tangent is sine over cosine, the slope of the hand. In one full turn, look for two answers.',
      formula: {
        tex: '\\begin{gathered} \\sin^{2}\\theta + \\cos^{2}\\theta = 1 \\\\ \\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} \\end{gathered}',
        parts: [
          { sym: '1', means: 'the radius squared — it is Pythagoras in disguise', tone: 'accent' },
          { sym: '\\tan', means: 'up over across, which is the slope of the radius', tone: 'ok' },
          { sym: '2', means: 'expect two answers in every full turn', tone: 'warn' },
        ],
      },
    },
  ],
};
