// The Math Story for the Sports Odds course: the unfinished game that started
// probability. Illustrated the way the high-school and AP stories are, with a
// figure on every beat and no video.
import type { Story } from './stories';
import { tex, draw, label, line, arrow, INK, DIM, HI, OK, SKY } from './mathFigure';

const box = (x: number, y: number, w: number, h: number, stroke: string, fill = 'none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

/** A scoreboard: two named sides with their wins so far, and the target. */
function scoreboard(a: number, b: number, note: string): string {
  return (
    box(60, 90, 120, 110, HI) +
    box(220, 90, 120, 110, SKY) +
    label(120, 125, 'Player A', { size: 15, fill: HI }) +
    label(280, 125, 'Player B', { size: 15, fill: SKY }) +
    label(120, 180, String(a), { size: 44, fill: INK }) +
    label(280, 180, String(b), { size: 44, fill: INK }) +
    label(200, 50, 'first to 3 wins takes all 64 points', { size: 15, fill: INK }) +
    label(200, 250, note, { size: 14, fill: DIM })
  );
}

export const ODDS_STORIES: Story[] = [
  // ── Sports Odds · Unit 5 Expected value and the long run ───────────────
  {
    id: 'ODDS-5-unfinished-game',
    domain: 'ODDS',
    unit: 5,
    title: 'Story: The unfinished game',
    subtitle: 'Two friends, a game cut short, and the letters of 1654 that turned chance into mathematics',
    learned:
      'To share fairly, do not look back at the score. Look forward: list every way the game could still end, weigh each by its chance, and split by what each player could expect.',
    learnedFigure: tex(
      ['P(A \\text{ wins}) = \\tfrac{3}{4}, \\qquad P(B \\text{ wins}) = \\tfrac{1}{4}', '\\tfrac{3}{4} \\times 64 = 48, \\qquad \\tfrac{1}{4} \\times 64 = 16'],
      'Share by what each player could expect',
    ),
    beats: [
      {
        head: 'A game with no ending',
        body: 'Two players each put 32 points into a pot and agree that the first to win three rounds takes all 64. Every round is a fair toss, so each of them has an even chance each time. Then, with the score at two rounds to one, they are called away. The game will never be finished. How should the 64 points be shared?',
        figure: draw('A scoreboard showing player A with 2 wins and player B with 1 win in a first-to-3 game', scoreboard(2, 1, 'the game stops here')),
      },
      {
        head: 'A puzzle for two hundred years',
        body: 'This is called the problem of points, and it is old. Writers in Italy argued about it in the 1400s and 1500s and kept getting it wrong. In 1654 a French gambler and writer, the Chevalier de Méré, brought a version of it to his friend Blaise Pascal. Pascal was a mathematician. He could not leave it alone.',
        figure: draw(
          'A timeline from 1400 to 1700 with marks for early attempts in 1494 and 1556 and the solution in 1654',
          line(40, 170, 360, 170, DIM, 3) +
            [[1494, 'first attempts'], [1556, 'still wrong'], [1654, 'solved']]
              .map(([yr, txt], i) => {
                const x = 40 + ((Number(yr) - 1400) / 300) * 320;
                const hi = i === 2;
                return (
                  `<circle cx="${x.toFixed(1)}" cy="170" r="${hi ? 9 : 6}" fill="${hi ? HI : INK}"/>` +
                  line(x, 170, x, i % 2 ? 220 : 120, hi ? HI : DIM, 2) +
                  label(x, i % 2 ? 244 : 108, String(yr), { size: 14, fill: hi ? HI : INK }) +
                  label(x, i % 2 ? 264 : 88, String(txt), { size: 12, fill: DIM })
                );
              })
              .join('') +
            label(40, 200, '1400', { size: 12, fill: DIM }) +
            label(360, 200, '1700', { size: 12, fill: DIM }),
        ),
      },
      {
        head: 'The tempting wrong answer',
        body: 'The old answer was to share by the score so far. Player A has won two of the three rounds played, so A takes two thirds of the pot and B takes one third. It sounds fair. But try it when the game stops after a single round at one to nothing. That rule would hand A the whole pot for winning one toss.',
        figure: tex(
          ['\\text{by the score: } \\tfrac{2}{3} \\times 64 \\approx 42.7 \\text{ and } \\tfrac{1}{3} \\times 64 \\approx 21.3', '\\text{at } 1\\text{–}0: \\; \\tfrac{1}{1} \\times 64 = 64 \\;\\; \\text{for one lucky toss?}'],
          'Sharing by the past gives a silly answer',
        ),
      },
      {
        head: 'Letters between two mathematicians',
        body: 'Pascal wrote to Pierre de Fermat, a lawyer in Toulouse who did mathematics in his spare time. Over that summer the two exchanged letters and found the same answer by two different roads. Their idea was simple and new. What has already happened does not matter. What matters is what could still happen, and how likely each ending is.',
        figure: draw(
          'Two boxes labelled Pascal in Paris and Fermat in Toulouse with arrows going both ways between them',
          box(40, 110, 130, 90, HI) +
            box(230, 110, 130, 90, SKY) +
            label(105, 150, 'Pascal', { size: 17, fill: HI }) +
            label(105, 178, 'Paris', { size: 13, fill: DIM }) +
            label(295, 150, 'Fermat', { size: 17, fill: SKY }) +
            label(295, 178, 'Toulouse', { size: 13, fill: DIM }) +
            arrow(175, 135, 225, 135, HI, 3) +
            arrow(225, 175, 175, 175, SKY, 3) +
            label(200, 60, 'the letters of 1654', { size: 15, fill: INK }) +
            label(200, 250, 'look forward, not back', { size: 14, fill: OK }),
        ),
      },
      {
        head: 'Every way it could still end',
        body: 'At two to one, at most two more rounds are needed. If A wins the next round, A has three and the game is over. If B wins it, the score is level at two each, and one last round decides everything. So B takes the pot only by winning twice in a row. Each of those tosses is one half.',
        figure: draw(
          'A tree: from the score 2 to 1, A wins the next round with chance one half and takes the pot, or B wins and a final round follows where each wins with chance one half',
          label(60, 165, '2 – 1', { size: 18, fill: INK }) +
            line(95, 155, 190, 95, HI, 3) +
            line(95, 165, 190, 225, SKY, 3) +
            label(135, 105, '1/2', { size: 13, fill: HI }) +
            label(135, 220, '1/2', { size: 13, fill: SKY }) +
            label(240, 98, 'A wins', { size: 15, fill: HI }) +
            label(225, 232, '2 – 2', { size: 16, fill: INK }) +
            line(255, 222, 320, 190, HI, 3) +
            line(255, 232, 320, 268, SKY, 3) +
            label(350, 190, 'A wins', { size: 14, fill: HI }) +
            label(350, 274, 'B wins', { size: 14, fill: SKY }) +
            label(200, 40, 'what could still happen', { size: 15, fill: INK }),
        ),
      },
      {
        head: 'Weigh each ending by its chance',
        body: 'B needs two wins in a row: one half times one half is one quarter. Everything else belongs to A, so A has three quarters. Now share the pot the same way. A gets three quarters of 64, which is 48 points. B gets one quarter, which is 16. That is each player\'s expected value: the average they would get if this game could be finished many times.',
        figure: draw(
          'A bar 64 points long split into 48 points for player A and 16 points for player B',
          `<rect x="40" y="130" width="240" height="60" rx="6" fill="${HI}" opacity="0.85"/>` +
            `<rect x="280" y="130" width="80" height="60" rx="6" fill="${SKY}" opacity="0.85"/>` +
            label(160, 168, '48', { size: 26, fill: '#1e1b4b' }) +
            label(320, 168, '16', { size: 26, fill: '#1e1b4b' }) +
            label(160, 220, 'A: 3/4 of the pot', { size: 14, fill: HI }) +
            label(320, 220, 'B: 1/4', { size: 14, fill: SKY }) +
            label(200, 80, 'share 64 points by the chances', { size: 15, fill: INK }),
        ),
      },
      {
        head: 'Why it matters',
        body: 'That one idea, each outcome times its chance and then added up, is expected value. It is still a main tool for judging prices, forecasts and predictions about uncertain results. Unit 5 of this course is where you use it: you will work out what a stake is worth on average, and see why a price with a margin built in loses in the long run.',
        figure: tex(
          ['E = p_1 x_1 + p_2 x_2 + \\cdots', 'E_A = \\tfrac{3}{4}(64) + \\tfrac{1}{4}(0) = 48'],
          'Unit 5: expected value and the long run',
        ),
      },
    ],
  },
];
