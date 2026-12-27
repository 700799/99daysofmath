"""Story: Archimedes & the Golden Crown. Aligned to 6.G-3 (Volume of prisms).

Math: Different volumes displace different amounts of water -> density.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6G3Story(StoryDeck):
    TITLE = "Story: Archimedes & the golden crown"
    DOMAIN = "6.G"
    SUBTITLE = "How a bath revealed a king was getting scammed."

    def b_crown(self, scene, pal, mascot):
        from manim import Polygon, Text, VGroup, DOWN
        crown = Polygon([0, 0.6, 0], [-0.6, 0.2, 0], [-0.7, -0.2, 0],
                        [0.7, -0.2, 0], [0.6, 0.2, 0],
                        fill_color="#DAA520", fill_opacity=0.95, stroke_color=pal["accent"], stroke_width=3)
        return place_right(scene, VGroup(crown, Text("Solid gold?", font_size=28, color=pal["accent"]).next_to(crown, DOWN, buff=0.2)))

    def b_tub(self, scene, pal, mascot):
        return place_right(scene, SV.water_displacement(), scale=0.9)

    def b_eureka(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("EUREKA!", font_size=56, color=pal["answer"], weight="BOLD"))

    BEATS = [
        {"head": "Suspicious king",
         "body": "An old story says a Greek king gave his goldsmith a lump of pure gold to make a crown. When it came back, the king grew suspicious: had the smith secretly mixed in cheaper silver and pocketed some gold?",
         "visual": b_crown},
        {"head": "How to test?",
         "body": "How could anyone test it? The crown weighs exactly the right amount. But silver is LIGHTER per volume than gold — so a fake crown of equal weight would have to take up MORE space.",
         "visual": b_crown},
        {"head": "Bath time",
         "body": "As the story goes, Archimedes hops into a full tub and water spills over the edge. Eureka! He realizes an object pushes aside water equal to its OWN volume — a way to measure any shape.",
         "visual": b_tub},
        {"head": "Caught!",
         "body": "Caught! He dunks the crown and measures the overflow. It pushes out more water than an equal weight of pure gold would. More volume means silver inside — the crown was a fake.",
         "visual": b_eureka},
        {"head": "The numbers behind it",
         "body": "Try it with numbers: 1,000 grams of gold fills about 52 mL, but 1,000 grams of silver fills about 95 mL. Same weight, nearly double the space — the overflow gap is easy to spot.",
         "visual": b_eureka},
        {"head": "Pro tip: volume by dunking",
         "body": "Pro tip: you can measure ANY weird shape’s volume this way. Fill a measuring cup, submerge the object, and read how much the water rises. The rise IS the volume — no formula needed.",
         "visual": b_eureka},
        {"head": "Trap: weight vs volume",
         "body": "Trap: thinking equal weight means equal size. Weight measures how heavy; volume measures how much SPACE. A kilogram of feathers and a kilogram of gold weigh the same but fill wildly different volumes.",
         "visual": b_eureka},
        {"head": "Density: the ratio",
         "body": "Weight ÷ volume gives DENSITY, a ratio fingerprint for every material. Gold is about 19 g/mL, silver 10.5 g/mL, water exactly 1. Scientists still identify unknown materials with Archimedes’ bathtub idea.",
         "visual": b_eureka},
    ]
    LEARNED = "Volume = space something takes up. Water can measure it directly."
