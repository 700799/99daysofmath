import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { AuthProvider, SsoCallback } from './components/AuthProvider';
import { Home } from './routes/Home';
import { Mascot } from './components/Mascot';

const DomainTrail = lazy(() => import('./routes/DomainTrail').then((m) => ({ default: m.DomainTrail })));
const Unit = lazy(() => import('./routes/Unit').then((m) => ({ default: m.Unit })));
const UnitResults = lazy(() => import('./routes/UnitResults').then((m) => ({ default: m.UnitResults })));
const Settings = lazy(() => import('./routes/Settings').then((m) => ({ default: m.Settings })));
const Privacy = lazy(() => import('./routes/Privacy').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('./routes/Terms').then((m) => ({ default: m.Terms })));
const Shop = lazy(() => import('./routes/Shop').then((m) => ({ default: m.Shop })));
const Rewards = lazy(() => import('./routes/Rewards').then((m) => ({ default: m.Rewards })));
const DailyMix = lazy(() => import('./routes/DailyMix').then((m) => ({ default: m.DailyMix })));
const MockTest = lazy(() => import('./routes/MockTest').then((m) => ({ default: m.MockTest })));
const Review = lazy(() => import('./routes/Review').then((m) => ({ default: m.Review })));
const Practice = lazy(() => import('./routes/Practice').then((m) => ({ default: m.Practice })));
const Report = lazy(() => import('./routes/Report').then((m) => ({ default: m.Report })));
const Videos = lazy(() => import('./routes/Videos').then((m) => ({ default: m.Videos })));
const SportsOdds = lazy(() => import('./routes/SportsOdds').then((m) => ({ default: m.SportsOdds })));
const Stories = lazy(() => import('./routes/Stories').then((m) => ({ default: m.Stories })));
const Mathematicians = lazy(() => import('./routes/Mathematicians').then((m) => ({ default: m.Mathematicians })));
const Finals = lazy(() => import('./routes/Finals').then((m) => ({ default: m.Finals })));
const FinalsCourse = lazy(() =>
  import('./routes/FinalsCourse').then((m) => ({ default: m.FinalsCourse })),
);
const FinalQuiz = lazy(() => import('./routes/FinalQuiz').then((m) => ({ default: m.FinalQuiz })));
const ArcadeHub = lazy(() => import('./routes/arcade/ArcadeHub').then((m) => ({ default: m.ArcadeHub })));
const ConnectFour = lazy(() => import('./routes/arcade/ConnectFour').then((m) => ({ default: m.ConnectFour })));
const Wheel = lazy(() => import('./routes/arcade/Wheel').then((m) => ({ default: m.Wheel })));
const MemoryMatch = lazy(() => import('./routes/arcade/MemoryMatch').then((m) => ({ default: m.MemoryMatch })));
const Shootout = lazy(() => import('./routes/arcade/Shootout').then((m) => ({ default: m.Shootout })));
const MathRunner = lazy(() => import('./routes/arcade/MathRunner').then((m) => ({ default: m.MathRunner })));
const Platformer = lazy(() => import('./routes/arcade/Platformer').then((m) => ({ default: m.Platformer })));
const RaceCar = lazy(() => import('./routes/arcade/RaceCar').then((m) => ({ default: m.RaceCar })));
const GemDigger = lazy(() => import('./routes/arcade/GemDigger').then((m) => ({ default: m.GemDigger })));
const Twenty48 = lazy(() => import('./routes/arcade/Twenty48').then((m) => ({ default: m.Twenty48 })));
const Snake = lazy(() => import('./routes/arcade/Snake').then((m) => ({ default: m.Snake })));
const BrickBreaker = lazy(() => import('./routes/arcade/BrickBreaker').then((m) => ({ default: m.BrickBreaker })));
const Sudoku = lazy(() => import('./routes/arcade/Sudoku').then((m) => ({ default: m.Sudoku })));
const Tetris = lazy(() => import('./routes/arcade/Tetris').then((m) => ({ default: m.Tetris })));
const BobaShop = lazy(() => import('./routes/arcade/BobaShop').then((m) => ({ default: m.BobaShop })));
const SushiMatch = lazy(() => import('./routes/arcade/SushiMatch').then((m) => ({ default: m.SushiMatch })));
const TicTacToe = lazy(() => import('./routes/arcade/TicTacToe').then((m) => ({ default: m.TicTacToe })));
const KpopDressMatch = lazy(() => import('./routes/arcade/KpopDressMatch').then((m) => ({ default: m.KpopDressMatch })));
const ForestSurvival = lazy(() => import('./routes/arcade/ForestSurvival').then((m) => ({ default: m.ForestSurvival })));
const FruitSlice = lazy(() => import('./routes/arcade/FruitSlice').then((m) => ({ default: m.FruitSlice })));
const SumoMath = lazy(() => import('./routes/arcade/SumoMath').then((m) => ({ default: m.SumoMath })));
const MonsterRogue = lazy(() => import('./routes/arcade/MonsterRogue').then((m) => ({ default: m.MonsterRogue })));
const Mode7Racer = lazy(() => import('./routes/arcade/Mode7Racer').then((m) => ({ default: m.Mode7Racer })));
const Wordle = lazy(() => import('./routes/arcade/Wordle').then((m) => ({ default: m.Wordle })));
const HeroRescue = lazy(() => import('./routes/arcade/HeroRescue').then((m) => ({ default: m.HeroRescue })));
const EscapeRoom = lazy(() => import('./routes/arcade/EscapeRoom').then((m) => ({ default: m.EscapeRoom })));
const PocketTown = lazy(() => import('./routes/arcade/PocketTown').then((m) => ({ default: m.PocketTown })));
const TankAttack = lazy(() => import('./routes/arcade/TankAttack').then((m) => ({ default: m.TankAttack })));
const DressToImpress = lazy(() => import('./routes/arcade/DressToImpress').then((m) => ({ default: m.DressToImpress })));
const DesertRig = lazy(() => import('./routes/arcade/DesertRig').then((m) => ({ default: m.DesertRig })));
const MathPop = lazy(() => import('./routes/arcade/MathPop').then((m) => ({ default: m.MathPop })));
const TaikoTap = lazy(() => import('./routes/arcade/TaikoTap').then((m) => ({ default: m.TaikoTap })));
const ShinobiMatch = lazy(() => import('./routes/arcade/ShinobiMatch').then((m) => ({ default: m.ShinobiMatch })));
const SpeedLab = lazy(() => import('./routes/arcade/SpeedLab').then((m) => ({ default: m.SpeedLab })));
const FractionPizza = lazy(() => import('./routes/arcade/FractionPizza').then((m) => ({ default: m.FractionPizza })));
const ChessPuzzle = lazy(() => import('./routes/arcade/ChessPuzzle').then((m) => ({ default: m.ChessPuzzle })));
const ChineseCheckers = lazy(() => import('./routes/arcade/ChineseCheckers').then((m) => ({ default: m.ChineseCheckers })));
const GreedyCrawler = lazy(() => import('./routes/arcade/GreedyCrawler').then((m) => ({ default: m.GreedyCrawler })));
const CritterCottage = lazy(() => import('./routes/arcade/CritterCottage').then((m) => ({ default: m.CritterCottage })));
const Asteroids = lazy(() => import('./routes/arcade/Asteroids').then((m) => ({ default: m.Asteroids })));
const SpaceBlaster = lazy(() => import('./routes/arcade/SpaceBlaster').then((m) => ({ default: m.SpaceBlaster })));
const ZombieZapper = lazy(() => import('./routes/arcade/ZombieZapper').then((m) => ({ default: m.ZombieZapper })));
const HungryHippo = lazy(() => import('./routes/arcade/HungryHippo').then((m) => ({ default: m.HungryHippo })));
const JungleBlitz = lazy(() => import('./routes/arcade/JungleBlitz').then((m) => ({ default: m.JungleBlitz })));
const LeapFrog = lazy(() => import('./routes/arcade/LeapFrog').then((m) => ({ default: m.LeapFrog })));
const RogueDelve = lazy(() => import('./routes/arcade/RogueDelve').then((m) => ({ default: m.RogueDelve })));
const MochiSurvivors = lazy(() => import('./routes/arcade/MochiSurvivors').then((m) => ({ default: m.MochiSurvivors })));
const Fishing = lazy(() => import('./routes/arcade/Fishing').then((m) => ({ default: m.Fishing })));
const Tangram = lazy(() => import('./routes/arcade/Tangram').then((m) => ({ default: m.Tangram })));
const BubblePop = lazy(() => import('./routes/arcade/BubblePop').then((m) => ({ default: m.BubblePop })));
const SatHub = lazy(() => import('./routes/sat/SatHub').then((m) => ({ default: m.SatHub })));
const SatUnit = lazy(() => import('./routes/sat/SatUnit').then((m) => ({ default: m.SatUnit })));
const SatTips = lazy(() => import('./routes/sat/SatTips').then((m) => ({ default: m.SatTips })));
const SatTest = lazy(() => import('./routes/sat/SatTest').then((m) => ({ default: m.SatTest })));
const SatAnalysis = lazy(() => import('./routes/sat/SatAnalysis').then((m) => ({ default: m.SatAnalysis })));
const SatRecovery = lazy(() => import('./routes/sat/SatRecovery').then((m) => ({ default: m.SatRecovery })));
const Map5Hub = lazy(() => import('./routes/map5/Map5Hub').then((m) => ({ default: m.Map5Hub })));
const Map5Test = lazy(() => import('./routes/map5/Map5Test').then((m) => ({ default: m.Map5Test })));
const Course = lazy(() => import('./routes/Course').then((m) => ({ default: m.Course })));
const NotFound = lazy(() => import('./routes/NotFound').then((m) => ({ default: m.NotFound })));

// Warm-up gate wraps every arcade game with a short adaptive quiz.
const ArcadeGate = lazy(() => import('./routes/arcade/ArcadeWarmup').then((m) => ({ default: m.ArcadeGate })));

function RouteFallback() {
  return (
    <div className="text-center py-12">
      <Mascot mood="thinking" size={72} />
      <div className="mt-3 text-slate-500 font-display font-bold">Loading…</div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* SAT Math is its own section rather than a star trail. */}
            <Route path="/sat" element={<SatHub />} />
            <Route path="/sat/tips" element={<SatTips />} />
            <Route path="/sat/unit/:n" element={<SatUnit />} />
            <Route path="/sat/test/:n" element={<SatTest />} />
            <Route path="/sat/analysis/:n" element={<SatAnalysis />} />
            <Route path="/sat/recovery/:n" element={<SatRecovery />} />
            <Route path="/trail/SAT" element={<Navigate to="/sat" replace />} />
            <Route path="/map5" element={<Map5Hub />} />
            <Route path="/map5/test" element={<Map5Test />} />
            <Route path="/course/:id" element={<Course />} />
            <Route path="/trail/:domain" element={<DomainTrail />} />
            <Route path="/unit/:domain/:unit" element={<Unit />} />
            <Route path="/unit/:domain/:unit/results" element={<UnitResults />} />
            <Route path="/mix" element={<DailyMix />} />
            <Route path="/test" element={<MockTest />} />
            <Route path="/review" element={<Review />} />
            <Route path="/review/:domain" element={<Review />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/report" element={<Report />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/sports-odds" element={<SportsOdds />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/mathematicians" element={<Mathematicians />} />
            <Route path="/finals" element={<Finals />} />
            {/* A bare number is a pre-course finals link; FinalsCourse redirects it. */}
            <Route path="/finals/:courseId" element={<FinalsCourse />} />
            <Route path="/finals/:courseId/:n" element={<FinalQuiz />} />
            <Route path="/arcade" element={<ArcadeHub />} />
            <Route path="/arcade/connect4" element={<ArcadeGate title="Connect 4"><ConnectFour /></ArcadeGate>} />
            <Route path="/arcade/wheel" element={<ArcadeGate title="Prize Wheel"><Wheel /></ArcadeGate>} />
            <Route path="/arcade/memory" element={<ArcadeGate title="Memory Match"><MemoryMatch /></ArcadeGate>} />
            <Route path="/arcade/shootout" element={<ArcadeGate title="Cannon Shot"><Shootout /></ArcadeGate>} />
            <Route path="/arcade/runner" element={<ArcadeGate title="Math Runner"><MathRunner /></ArcadeGate>} />
            <Route path="/arcade/platformer" element={<ArcadeGate title="Platformer"><Platformer /></ArcadeGate>} />
            <Route path="/arcade/racer" element={<ArcadeGate title="Race Car"><RaceCar /></ArcadeGate>} />
            <Route path="/arcade/digger" element={<ArcadeGate title="Gem Digger"><GemDigger /></ArcadeGate>} />
            <Route path="/arcade/2048" element={<ArcadeGate title="2048"><Twenty48 /></ArcadeGate>} />
            <Route path="/arcade/snake" element={<ArcadeGate title="Math Snake"><Snake /></ArcadeGate>} />
            <Route path="/arcade/bricks" element={<ArcadeGate title="Brick Breaker"><BrickBreaker /></ArcadeGate>} />
            <Route path="/arcade/sudoku" element={<ArcadeGate title="Sudoku"><Sudoku /></ArcadeGate>} />
            <Route path="/arcade/tetris" element={<ArcadeGate title="Alien Tetris"><Tetris /></ArcadeGate>} />
            <Route path="/arcade/boba" element={<ArcadeGate title="Boba Shop"><BobaShop /></ArcadeGate>} />
            <Route path="/arcade/sushi" element={<ArcadeGate title="Sushi Match"><SushiMatch /></ArcadeGate>} />
            <Route path="/arcade/tictactoe" element={<ArcadeGate title="Tic Tac Toe"><TicTacToe /></ArcadeGate>} />
            <Route path="/arcade/kpop" element={<ArcadeGate title="K-Pop Dress-Up"><KpopDressMatch /></ArcadeGate>} />
            <Route path="/arcade/survival" element={<ArcadeGate title="Forest Survival"><ForestSurvival /></ArcadeGate>} />
            <Route path="/arcade/fruit" element={<ArcadeGate title="Fruit Slice"><FruitSlice /></ArcadeGate>} />
            <Route path="/arcade/sumo" element={<ArcadeGate title="Sumo Math"><SumoMath /></ArcadeGate>} />
            <Route path="/arcade/monster" element={<ArcadeGate title="Monster Rogue"><MonsterRogue /></ArcadeGate>} />
            <Route path="/arcade/racer2" element={<ArcadeGate title="Turbo Dash"><Mode7Racer /></ArcadeGate>} />
            <Route path="/arcade/wordle" element={<ArcadeGate title="Word Guess"><Wordle /></ArcadeGate>} />
            <Route path="/arcade/hero" element={<ArcadeGate title="Hero Rescue"><HeroRescue /></ArcadeGate>} />
            <Route path="/arcade/escape" element={<ArcadeGate title="Logic Escape"><EscapeRoom /></ArcadeGate>} />
            <Route path="/arcade/town" element={<ArcadeGate title="Pocket Town"><PocketTown /></ArcadeGate>} />
            <Route path="/arcade/tank" element={<ArcadeGate title="Tank Attack"><TankAttack /></ArcadeGate>} />
            <Route path="/arcade/dress" element={<ArcadeGate title="Cool vs Warm Dress Up"><DressToImpress /></ArcadeGate>} />
            <Route path="/arcade/rig" element={<ArcadeGate title="Desert Rig"><DesertRig /></ArcadeGate>} />
            <Route path="/arcade/mathpop" element={<ArcadeGate title="Math Pop"><MathPop /></ArcadeGate>} />
            <Route path="/arcade/taiko" element={<ArcadeGate title="Taiko Tap"><TaikoTap /></ArcadeGate>} />
            <Route path="/arcade/shinobi" element={<ArcadeGate title="Shinobi Match"><ShinobiMatch /></ArcadeGate>} />
            <Route path="/arcade/speedlab" element={<ArcadeGate title="Speed Lab"><SpeedLab /></ArcadeGate>} />
            <Route path="/arcade/fraction" element={<ArcadeGate title="Fraction Pizzeria"><FractionPizza /></ArcadeGate>} />
            <Route path="/arcade/chess" element={<ArcadeGate title="Checkmate Lab"><ChessPuzzle /></ArcadeGate>} />
            <Route path="/arcade/starhop" element={<ArcadeGate title="Star Hop"><ChineseCheckers /></ArcadeGate>} />
            <Route path="/arcade/crawler" element={<ArcadeGate title="Lucky Crawl"><GreedyCrawler /></ArcadeGate>} />
            <Route path="/arcade/carpenter" element={<ArcadeGate title="Critter Cottage"><CritterCottage /></ArcadeGate>} />
            <Route path="/arcade/asteroids" element={<ArcadeGate title="Asteroids"><Asteroids /></ArcadeGate>} />
            <Route path="/arcade/space" element={<ArcadeGate title="Space Blaster"><SpaceBlaster /></ArcadeGate>} />
            <Route path="/arcade/zapper" element={<ArcadeGate title="Zombie Zapper"><ZombieZapper /></ArcadeGate>} />
            <Route path="/arcade/hippo" element={<ArcadeGate title="Hungry Hippo"><HungryHippo /></ArcadeGate>} />
            <Route path="/arcade/blitz" element={<ArcadeGate title="Jungle Blitz"><JungleBlitz /></ArcadeGate>} />
            <Route path="/arcade/leapfrog" element={<ArcadeGate title="Leap Frog"><LeapFrog /></ArcadeGate>} />
            <Route path="/arcade/rogue" element={<ArcadeGate title="Rogue Delve"><RogueDelve /></ArcadeGate>} />
            <Route path="/arcade/survivors" element={<ArcadeGate title="Mochi Survivors"><MochiSurvivors /></ArcadeGate>} />
            <Route path="/arcade/fishing" element={<ArcadeGate title="Fishing"><Fishing /></ArcadeGate>} />
            <Route path="/arcade/tangram" element={<ArcadeGate title="Tangram"><Tangram /></ArcadeGate>} />
            <Route path="/arcade/bubbles" element={<ArcadeGate title="Bubble Pop"><BubblePop /></ArcadeGate>} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/shop" element={<Shop />} />
            {/* Google sign-in returns here; Clerk finishes it and moves on. */}
            <Route path="/sso-callback" element={<SsoCallback />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </AppShell>
    </AuthProvider>
  );
}
