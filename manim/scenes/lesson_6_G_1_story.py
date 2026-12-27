"""Story: Egyptian 3-4-5 Triangle. Aligned to 6.G-1 (Area of triangles & rectangles).

Math: 3² + 4² = 9 + 16 = 25 = 5² — first right triangle.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6G1Story(StoryDeck):
    TITLE = "Story: The Egyptian 3-4-5 triangle"
    DOMAIN = "6.G"
    SUBTITLE = "How did Egyptians build perfect pyramid corners?"

    def b_tri(self, scene, pal, mascot):
        return place_right(scene, SV.triangle_345(), scale=0.95)

    def b_check(self, scene, pal, mascot):
        from manim import VGroup, Text, WHITE
        return place_right(scene, VGroup(
            Text("3² + 4² = 9 + 16", font_size=30, color=WHITE),
            Text("= 25 = 5²", font_size=34, color=pal["answer"], weight="BOLD"),
        ).arrange(DOWN))

    def b_rope(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("Knotted rope", font_size=32, color=pal["accent"], weight="BOLD"))

    BEATS = [
        {"head": "4,500 years ago",
         "body": "About 4,500 years ago, Egyptians had no steel rulers or laser levels, yet the corners of the Great Pyramid are within a small fraction of a degree of perfect right angles. How could anyone build so precisely?",
         "visual": b_rope},
        {"head": "A knotted rope",
         "body": "A popular story says their tool was a knotted rope: 12 evenly spaced knots tied in a loop, pulled tight into a triangle with sides of 3, 4, and 5. No record proves they used it, but the trick really works.",
         "visual": b_tri},
        {"head": "Why those numbers?",
         "body": "Why those numbers? Because 3² + 4² = 9 + 16 = 25 = 5². Whenever a triangle’s sides fit that squared relationship, the corner opposite the longest side is EXACTLY 90°. Rope-made magic.",
         "visual": b_tri},
        {"head": "Still used today",
         "body": "The trick never expired: carpenters, builders, and gardeners still measure 3 feet, 4 feet, and check the diagonal is 5 to make square corners. Ancient technology, still perfectly accurate today.",
         "visual": b_tri},
        {"head": "Scale it up",
         "body": "Any multiple works too: 6-8-10, 9-12-15, even 30-40-50 for a whole building site. Multiplying all three sides by the same number keeps the ratios — and the right angle — perfectly intact.",
         "visual": b_tri},
        {"head": "Pro tip: check corners backwards",
         "body": "Pro tip: use it in reverse to TEST a corner. Mark 3 units along one edge and 4 along the other; if the diagonal between the marks isn’t exactly 5, your corner isn’t square.",
         "visual": b_tri},
        {"head": "Trap: any old triangle",
         "body": "Trap: thinking every triangle with a 5 side has a right angle. Sides 2-4-5 give 4 + 16 = 20, not 25 — no right angle. The SQUARES must add up exactly.",
         "visual": b_tri},
        {"head": "Why right angles matter",
         "body": "Right angles make walls stand straight, floors lie flat, and bricks stack without leaning. A knotted rope can solve a problem that every builder in history has faced: how do you trust a corner?",
         "visual": b_tri},
    ]
    LEARNED = "The 3-4-5 ratio always makes a right angle. Ancient tech, still works."
