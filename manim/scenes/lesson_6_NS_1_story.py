"""Story: Benjamin Banneker. Aligned to 6.NS-1 (Adding & subtracting decimals).

A self-taught Black astronomer + surveyor who helped lay out the original
boundaries of Washington, D.C.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6NS1Story(StoryDeck):
    TITLE = "Story: Benjamin Banneker"
    DOMAIN = "6.NS"
    SUBTITLE = "Self-taught American mathematician who surveyed Washington, D.C."

    def b_year(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("Maryland,\n1731.", font_size=42, color=pal["accent"], weight="BOLD"))

    def b_clock(self, scene, pal, mascot):
        return place_right(scene, SV.wooden_clock(), scale=1.0)

    def b_almanac(self, scene, pal, mascot):
        return place_right(scene, SV.almanac_grid(), scale=0.85)

    def b_dc(self, scene, pal, mascot):
        return place_right(scene, SV.dc_compass(), scale=0.95)

    def b_letter(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text('"All men are\ncreated equal"', font_size=32, color=pal["answer"], weight="BOLD"))

    BEATS = [
        {"head": "Maryland, 1731",
         "body": "Benjamin Banneker is born in 1731 to a free Black mother and a formerly enslaved father in colonial Maryland. He gets only a little formal schooling — his family needs his hands on the tobacco farm.",
         "visual": b_year},
        {"head": "He teaches himself",
         "body": "So Benjamin teaches himself. He borrows books from a kind neighbor — math books, astronomy books, surveying books — and reads them by candlelight after long days of farm work, patiently working through every single problem.",
         "visual": b_year},
        {"head": "The wooden clock",
         "body": "At 22, he is said to borrow a pocket watch, take it apart, and draw every tiny gear. Then he carves an entire striking clock out of WOOD. His homemade clock keeps time for about 40 years.",
         "visual": b_clock},
        {"head": "Stars on the ceiling",
         "body": "Decades later, neighbors lend him a telescope. Benjamin teaches himself ASTRONOMY from books and observation, and by 1789 he is working out when an eclipse of the Sun will happen, using nothing but books, patience, and arithmetic.",
         "visual": b_clock},
        {"head": "The almanac",
         "body": "He begins publishing an almanac — a yearly book of sunrise times, tide tables, weather predictions, and moon phases. Producing it means working out thousands of numbers entirely by hand, each one a careful calculation about the sky.",
         "visual": b_almanac},
        {"head": "Why decimals matter",
         "body": "Why does such precision matter? Try it with decimals. Sunrise at 6.32 means 6 hours plus 32 hundredths of an hour. Being off by just 0.05 — three minutes — could ruin a farmer’s planting plan or a fisherman’s tide window.",
         "visual": b_almanac},
        {"head": "Surveying D.C.",
         "body": "In 1791, the surveyor Andrew Ellicott picks Banneker to help him survey the boundary of America’s new capital city. Using a telescope, a clock, and the stars, he helps start the ten-mile square that becomes Washington, D.C.",
         "visual": b_dc},
        {"head": "The famous letter",
         "body": "Around the same time, Banneker writes boldly to Thomas Jefferson — author of the Declaration of Independence and a slave owner — enclosing his almanac as living PROOF that Black people possess every bit of mathematical genius.",
         "visual": b_letter},
        {"head": "Jefferson replies",
         "body": "Jefferson writes back, admitting he is impressed, and forwards the almanac to the French Academy of Sciences in Paris. Historians still study this exchange of letters today.",
         "visual": b_letter},
        {"head": "Decimals = precision",
         "body": "Eclipses, tides, and survey angles all need numbers finer than whole hours or whole degrees. Decimals are one neat way to write them. Each extra decimal place multiplies the precision by ten. That is the math you practice today.",
         "visual": b_almanac},
        {"head": "Decimal precision, worked out",
         "body": "Feel the power of one decimal place: 6.3 hours could be anywhere in a six-minute window, but 6.32 pins it inside 36 seconds. Every digit you add divides the uncertainty by ten.",
         "visual": b_almanac},
        {"head": "Pro tip: estimate, then refine",
         "body": "Pro tip: work like a careful almanac maker. Rough answer first, then refine digit by digit. Estimate 6.3, check, adjust to 6.32. Working coarse-to-fine catches big errors before they poison hours of work.",
         "visual": b_almanac},
        {"head": "Trap: decimals aren’t minutes",
         "body": "Trap: reading 6.32 hours as “6 hours 32 minutes.” It’s 6 hours plus 0.32 × 60 ≈ 19 minutes! Converting decimal hours to minutes means multiplying the decimal part by 60.",
         "visual": b_almanac},
        {"head": "Self-taught is still taught",
         "body": "Banneker had very little school and a candle. You have lessons, videos, and games in your pocket. His story’s real lesson: curiosity plus steady practice outruns any head start.",
         "visual": b_almanac},
    ]
    LEARNED = "Decimals turn 'about 6 hours' into 'exactly 6.32 hours'. Precision like that is what Banneker chased by candlelight to predict the sky."
