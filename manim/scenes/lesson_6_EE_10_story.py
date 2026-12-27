"""Story: Chessboard Rice Puzzle. Aligned to 6.EE-10 (Tables & relationships).

Math: rice doubles each square. Square 64 = 2^63 grains.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6EE10Story(StoryDeck):
    TITLE = "Story: The chessboard rice puzzle"
    DOMAIN = "6.EE"
    SUBTITLE = "A king regrets making a small promise."

    def b_chess(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("64\nsquares", font_size=40, color=pal["accent"], weight="BOLD"))

    def b_table(self, scene, pal, mascot):
        from manim import BLUE, DOWN, LEFT, RIGHT, YELLOW, Text, VGroup
        rows = [("Square 1", "1"), ("Square 2", "2"), ("Square 4", "8"), ("Square 10", "512"),
                ("Square 32", "2.1 billion"), ("Square 64", "9.2 quintillion")]
        table = VGroup(*[
            VGroup(
                Text(sq, font_size=22, color=BLUE, weight="BOLD"),
                Text(grains, font_size=24, color=YELLOW, weight="BOLD"),
            ).arrange(RIGHT, buff=0.6)
            for sq, grains in rows
        ]).arrange(DOWN, buff=0.22, aligned_edge=LEFT)
        return place_right(scene, table, scale=0.95)

    def b_huge(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("9.2 quintillion\ngrains.", font_size=30, color=pal["answer"], weight="BOLD"))

    BEATS = [
        {"head": "The inventor's prize",
         "body": "A very old legend says that a wise man invented the game of chess. The delighted king offered him any reward he could name. The inventor smiled and asked for something that sounded humble: rice.",
         "visual": b_chess},
        {"head": "Sounds small",
         "body": "“One grain on square 1, two on square 2, four on square 3 — doubling on every square, all 64 of them.” The king laughed at such a small request and agreed instantly.",
         "visual": b_chess},
        {"head": "Filling the table",
         "body": "Filling the board starts calmly, then explodes: square 10 holds 512 grains, by square 20 the board holds over a million, and square 32 alone holds about 2.1 billion. Doubling multiplies everything that came before, so the numbers EXPLODE.",
         "visual": b_table},
        {"head": "Bankrupt",
         "body": "Square 64 alone needs 2⁶³ grains — about 9 quintillion, far more rice than the whole world grows in a year. The king in the legend was bankrupted by exponents he mistook for simple addition.",
         "visual": b_huge},
        {"head": "Feel the powers of 2",
         "body": "The pattern is powers of two: square n holds 2 to the (n − 1) power. Ten doublings multiply by about 1,000. So every 10 squares, the pile grows a THOUSAND times bigger.",
         "visual": b_huge},
        {"head": "Pro tip: the 2-4-8 ladder",
         "body": "Pro tip: memorize the small ladder 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. Knowing that 2¹⁰ ≈ 1,000 lets you estimate huge doubling problems in your head.",
         "visual": b_huge},
        {"head": "Trap: doubling ≠ adding 2",
         "body": "Trap: treating doubling like adding. 2, 4, 6, 8 is an ADDING pattern that reaches only 128 by square 64. True doubling — 1, 2, 4, 8, 16 — reaches 9,223,372,036,854,775,808. Exponents are a different universe.",
         "visual": b_huge},
        {"head": "Same math, new places",
         "body": "Computer memory doubles this way too — kilobyte, megabyte, gigabyte, terabyte each jump by about 1,000 (ten doublings). The chessboard puzzle is literally how engineers think about data sizes.",
         "visual": b_huge},
    ]
    LEARNED = "When a table doubles row by row, the values get scary big — fast."
