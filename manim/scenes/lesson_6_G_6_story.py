"""Story: Why Honeycombs are Hexagons. Aligned to 6.G-6 (Area & volume review).

Math: Hexagons tile a plane with the LEAST wall material for the same area.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6G6Story(StoryDeck):
    TITLE = "Story: Why honeycombs are hexagons"
    DOMAIN = "6.G"
    SUBTITLE = "How bees solved a math problem millions of years ago."

    def b_q(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("Why not\nsquares?\nCircles?", font_size=30, color=pal["accent"]))

    def b_hexes(self, scene, pal, mascot):
        return place_right(scene, SV.hex_tiling(), scale=0.9)

    def b_efficient(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("Least wax,\nsame area.", font_size=32, color=pal["answer"], weight="BOLD"))

    BEATS = [
        {"head": "Inside a hive",
         "body": "Look inside any beehive and you’ll find cells built in PERFECT hexagons — every single one, six walls each. Bees have been building this shape for many millions of years.",
         "visual": b_hexes},
        {"head": "Why not squares?",
         "body": "Why not squares? Squares tile a surface just fine, and circles are strong but waste space between them. Among shapes that tile perfectly, regular hexagons enclose the same area using the LEAST total wall material.",
         "visual": b_q},
        {"head": "Why it matters",
         "body": "Why does wall material matter to a bee? Because bees must MAKE the wax themselves — eating about eight grams of honey to produce one gram of wax. Less wall means more honey stored for less costly wax.",
         "visual": b_hexes},
        {"head": "Bees know math",
         "body": "Bees never took a geometry class, yet evolution found the most EFFICIENT shape by trial and error over millions of years. Mathematicians finally PROVED hexagons are optimal in 1999. The bees knew first.",
         "visual": b_efficient},
        {"head": "Compare the perimeters",
         "body": "Check the efficiency yourself: to enclose an area of about 10 square units, a triangle needs roughly 14.4 units of wall, a square 12.6, and a hexagon only about 11.8. Six sides wins.",
         "visual": b_efficient},
        {"head": "Pro tip: only 3 shapes tile",
         "body": "Pro tip: only three regular polygons can tile a flat surface with no gaps — triangles, squares, and hexagons. Their corner angles (60°, 90°, 120°) divide evenly into 360°, so corners meet perfectly.",
         "visual": b_efficient},
        {"head": "Trap: pentagons don’t fit",
         "body": "Trap: assuming any shape can tile. Try regular pentagons: each corner is 108°, and 360 ÷ 108 isn’t a whole number, so gaps always appear. That’s why you never see pentagon honeycombs.",
         "visual": b_efficient},
        {"head": "Hexagons all around you",
         "body": "Engineers copy the bees constantly: aircraft panels, cardboard packing, telescope mirrors, and soccer nets all use hexagonal patterns to get maximum strength from minimum material. Nature’s geometry became human technology.",
         "visual": b_efficient},
    ]
    LEARNED = "Shape choice matters. Hexagons pack space the most efficiently."
