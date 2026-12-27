"""Story: Ramanujan's Taxi Number. Aligned to 6.NS-3 (GCF, LCM & distributing).

Math: 1729 = 1³+12³ = 9³+10³ — smallest number expressible as sum of two cubes
in two different ways. Number theory wonderland.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6NS3Story(StoryDeck):
    TITLE = "Story: Ramanujan's taxi number"
    DOMAIN = "6.NS"
    SUBTITLE = "How a math genius made 1729 famous."

    def b_taxi(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("Taxi #1729", font_size=40, color=pal["accent"], weight="BOLD"))

    def b_boring(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("\"Dull number,\nright?\"", font_size=28, color=pal["step"]))

    def b_wow(self, scene, pal, mascot):
        return place_right(scene, SV.taxi_1729(), scale=0.85)

    def b_cubes_first(self, scene, pal, mascot):
        return place_right(scene, SV.cubes_comparison(1, 12, left_color=pal["accent"], right_color=pal["step"]), scale=0.9)

    def b_cubes_second(self, scene, pal, mascot):
        return place_right(scene, SV.cubes_comparison(9, 10, left_color=pal["accent"], right_color=pal["step"]), scale=0.9)

    BEATS = [
        {"head": "Hospital visit",
         "body": "Srinivasa Ramanujan was one of the greatest self-taught mathematicians in history, famous for seeing patterns nobody else could. One day his friend and collaborator G.H. Hardy visited him in a London hospital.",
         "visual": b_taxi},
        {"head": "Boring taxi",
         "body": "Making small talk, Hardy said: “I came in taxi number 1729 — a rather dull number.” Ramanujan instantly disagreed, because to him no number was ever boring once you looked closely.",
         "visual": b_boring},
        {"head": "Two ways!",
         "body": "“1729 is the smallest number that is the sum of TWO positive cubes in two different ways!” he said. A cube means a number times itself twice: 1³ + 12³ works, AND so does 9³ + 10³.",
         "visual": b_wow},
        {"head": "Check it",
         "body": "Check it yourself: 1 + 1,728 = 1,729, and 729 + 1,000 = 1,729. Both routes land on the same number. He had the answer ready at once, from a hospital bed.",
         "visual": b_wow},
        {"head": "Build the cubes",
         "body": "Work the cubes step by step: 12³ means 12 × 12 × 12 = 144 × 12 = 1,728. And 9³ = 729 while 10³ = 1,000. Two totally different cube pairs, one shared sum.",
         "visual": b_cubes_first},
        {"head": "Pro tip: play with numbers",
         "body": "Pro tip: Ramanujan filled notebooks by simply PLAYING — cubing numbers, adding pairs, hunting coincidences. Try it: list the cubes 1, 8, 27, 64, 125 and see which sums repeat. That’s real research.",
         "visual": b_cubes_first},
        {"head": "Trap: cubes aren’t triples",
         "body": "Trap: confusing 12³ with 12 × 3. Cubing means multiplying a number by itself twice (12 × 12 × 12 = 1,728), not multiplying by three (36). Exponents count repeated multiplication.",
         "visual": b_cubes_first},
        {"head": "Taxicab numbers live on",
         "body": "Mathematicians now call these “taxicab numbers” in honor of that hospital chat, and computers still hunt for bigger ones today. One casual joke about a dull number became a whole field of study.",
         "visual": b_cubes_first},
    ]
    LEARNED = "Numbers hide secrets. The deeper you look, the more patterns appear."
