"""Story: Soccer Penalty Kick Probability. Aligned to 6.RP-5 (Percents).

Math: pros score ~75% of penalty kicks. The other ~25% are saved or miss.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6RP5Story(StoryDeck):
    TITLE = "Story: Soccer penalty kicks"
    DOMAIN = "6.RP"
    SUBTITLE = "Why do penalty kicks score 3 times out of 4?"

    def b_kick(self, scene, pal, mascot):
        return place_right(scene, SV.percent_bar(75, "Goals scored"))

    def b_corners(self, scene, pal, mascot):
        return place_right(scene, SV.fraction_eq_percent(3, 4, 75))

    def b_chance(self, scene, pal, mascot):
        return place_right(scene, SV.percent_bar(25, "Saved or missed"))

    def b_field(self, scene, pal, mascot):
        return place_right(scene, SV.penalty_box_setup(), scale=0.85)

    def b_goal(self, scene, pal, mascot):
        from manim import Text, VGroup
        return place_right(scene, VGroup(
            Text("Keeper guesses WRONG", font_size=32, color=pal["accent"], weight="BOLD"),
            Text("↓", font_size=28, color=WHITE),
            Text("Easy GOAL!", font_size=40, color=pal["answer"], weight="BOLD"),
        ).arrange(DOWN, buff=0.3), scale=0.9)

    def b_save(self, scene, pal, mascot):
        from manim import Text, VGroup
        return place_right(scene, VGroup(
            Text("Keeper guesses RIGHT", font_size=32, color=pal["accent"], weight="BOLD"),
            Text("↓", font_size=28, color=WHITE),
            Text("Maybe a SAVE!", font_size=40, color=pal["answer"], weight="BOLD"),
        ).arrange(DOWN, buff=0.3), scale=0.9)

    BEATS = [
        {"head": "12 yards from goal",
         "body": "A penalty kick puts the ball 12 yards from goal: just you against the keeper, whole stadium holding its breath. Across professional soccer, kickers score about 75% of the time.",
         "visual": b_kick},
        {"head": "Why so often?",
         "body": "Why do kickers win so often? The goal is huge and the ball flies fast, so the keeper must GUESS a direction and dive BEFORE the kick. Guess wrong, and the kicker scores easily.",
         "visual": b_goal},
        {"head": "3 out of 4 = 75%",
         "body": "That 75% can be written as the fraction 3/4 or the percent 75% — the exact same quantity in two costumes. Both simply mean 3 successes in every 4 attempts.",
         "visual": b_corners},
        {"head": "Keeper's job",
         "body": "The keeper’s side of the math: about 25% of penalties are not scored. Some of those are saved and the rest miss the goal or hit the post. Fewer than one in four is stopped by the keeper — a genuinely tough job.",
         "visual": b_save},
        {"head": "Expected goals, worked out",
         "body": "A team taking 8 penalties over a season at 75% expects 0.75 × 8 = 6 goals. Percents become predictions when you multiply the rate by the number of chances.",
         "visual": b_corners},
        {"head": "Pro tip: percent ↔ fraction ↔ decimal",
         "body": "Pro tip: master the outfit changes — 75% = 3/4 = 0.75. Use whichever form makes the arithmetic easy: fractions for shares, decimals for multiplying, percents for talking. They’re one number, three costumes.",
         "visual": b_corners},
        {"head": "Trap: 75% isn’t a promise",
         "body": "Trap: expecting exactly 3 goals in every 4 kicks. Percents describe LONG-RUN averages, not guarantees. A star can miss two in a row and still be a 75% kicker over the season.",
         "visual": b_corners},
        {"head": "Data changes the game",
         "body": "Real teams keep spreadsheets of every kicker’s favorite corner, and keepers study them before finals. Sports analytics is percents, ratios, and probability applied at full sprint — your math unit, on grass.",
         "visual": b_corners},
    ]
    LEARNED = "Percent = how many out of 100. Useful for comparing chances."
