"""Story: What's a Batting Average? Aligned to 6.RP-2 (Unit rates).

Math: 150 hits / 500 at-bats = 0.300 (a .300 hitter).
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6RP2Story(StoryDeck):
    TITLE = "Story: Baseball batting average"
    DOMAIN = "6.RP"
    SUBTITLE = "Why are baseball players proud of '.300'?"

    def b_q(self, scene, pal, mascot):
        return place_right(scene, SV.big_label("Is .300\ngood?", pal["accent"]))

    def b_math(self, scene, pal, mascot):
        return place_right(scene, SV.fraction_eq_percent(150, 500, 30))

    def b_meaning(self, scene, pal, mascot):
        return place_right(scene, SV.percent_bar(30, "Hits per at-bat"))

    def b_batter(self, scene, pal, mascot):
        return place_right(scene, SV.batter_at_plate(), scale=0.9)

    def b_hit(self, scene, pal, mascot):
        return place_right(scene, SV.ball_trajectory_arc(distance=2.0, success=True), scale=0.85)

    def b_miss(self, scene, pal, mascot):
        return place_right(scene, SV.ball_trajectory_arc(distance=1.5, success=False), scale=0.85)

    BEATS = [
        {"head": "A weird number",
         "body": "A baseball announcer says a player is “batting three hundred” and the crowd nods along. But what does the mysterious number .300 actually mean? It isn’t three hundred of anything.",
         "visual": b_q},
        {"head": "It's a rate",
         "body": "It’s a RATE in disguise: batting average = hits ÷ at-bats. A player with 150 hits in 500 tries has 150 ÷ 500 = 0.300. The division turns two counts into one comparable number.",
         "visual": b_math},
        {"head": "Per ONE",
         "body": "That 0.300 means “0.3 hits per 1 at-bat” — a UNIT rate. Scaling everything down to per-ONE is what lets us fairly compare players with totally different numbers of at-bats.",
         "visual": b_meaning},
        {"head": "Why it's good",
         "body": "Why is .300 special? Most major leaguers hit around .250, or 1 hit in 4 tries. Batting .300 means succeeding 3 times in every 10 attempts — and in baseball, that’s elite.",
         "visual": b_meaning},
        {"head": "Compare two players",
         "body": "Player A: 90 hits in 300 at-bats → 90 ÷ 300 = 0.300. Player B: 120 hits in 480 → 0.250. B has MORE hits, but A is the better hitter per try. Unit rates reveal it.",
         "visual": b_meaning},
        {"head": "Pro tip: per-one everything",
         "body": "Pro tip: “per-one” thinking works everywhere — price per ounce at the store, points per game, kilometers per liter. Divide the total by the count and suddenly any two options become comparable.",
         "visual": b_meaning},
        {"head": "Trap: comparing raw totals",
         "body": "Trap: judging by totals alone. 120 hits sounds better than 90 — until you notice the 480 tries behind it. Raw counts ignore opportunity; rates account for it. Always ask “out of how many?”",
         "visual": b_meaning},
        {"head": "Decimals as percents",
         "body": "Batting .300 is just 30% written as a decimal, since 0.300 × 100 = 30. Sports quietly train you to read decimals, rates, and percents — the exact skills in your Ratios unit.",
         "visual": b_meaning},
    ]
    LEARNED = "A UNIT RATE answers 'how much per ONE' — perfect for comparing."
