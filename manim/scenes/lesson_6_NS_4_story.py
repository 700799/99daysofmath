"""Story: The Invention of Zero. Aligned to 6.NS-4 (Integers & absolute value).

Math: Zero is the origin of the number line — without it negatives can't exist.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6NS4Story(StoryDeck):
    TITLE = "Story: The invention of zero"
    DOMAIN = "6.NS"
    SUBTITLE = "Someone had to INVENT 'nothing'."

    def b_old(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("1, 2, 3...\nbut no 0?", font_size=32, color=pal["accent"]))

    def b_brahma(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("India,\n628 AD", font_size=34, color=pal["accent"], weight="BOLD"))

    def b_line(self, scene, pal, mascot):
        return place_right(scene, SV.number_line_zero(), scale=0.95)

    def b_crossing(self, scene, pal, mascot):
        return place_right(scene, SV.number_line_crossing(), scale=0.9)

    def b_progression(self, scene, pal, mascot):
        return place_right(scene, SV.negative_positive_progression())

    BEATS = [
        {"head": "No zero?!",
         "body": "Many ancient cultures had no symbol for “nothing” at all. Try doing math without zero — how do you tell 205 from 25, or mark an empty column? It’s a genuine nightmare.",
         "visual": b_old},
        {"head": "Indian breakthrough",
         "body": "The breakthrough came from India: in 628 AD the mathematician Brahmagupta treated zero as a number in its own right, not just a mark for an empty place, and wrote down rules for adding and multiplying with it.",
         "visual": b_brahma},
        {"head": "Negatives unlocked",
         "body": "Once zero exists as a true anchor point, you can go BELOW it — NEGATIVE numbers, for debts, temperatures, and depths. Zero unlocked the whole family of integers stretching in both directions.",
         "visual": b_crossing},
        {"head": "Modern math",
         "body": "Today every number line, every coordinate plane, every thermometer, and every computer chip is built on zero. Computers literally think in 1s and 0s. Quietly, zero became the most important number ever invented.",
         "visual": b_line},
        {"head": "Zero as placeholder",
         "body": "Zero’s first job is holding places: in 507, the zero shouts “no tens here!” Without it, 57 and 507 would look identical. Place value only works because empty columns get their own symbol.",
         "visual": b_line},
        {"head": "Pro tip: anchor at zero",
         "body": "Pro tip: when comparing integers, always picture zero as the anchor. Numbers right of zero are positive, left are negative, and −3 is LESS than −1 because it sits farther left.",
         "visual": b_progression},
        {"head": "Trap: zero isn’t “nothing to do”",
         "body": "Trap: treating zero like it does nothing in every operation. Adding 0 changes nothing, true — but multiplying by 0 wipes any number to 0, and dividing BY zero is forbidden entirely. Zero has sharp rules.",
         "visual": b_progression},
        {"head": "From India to your phone",
         "body": "This zero traveled from India through scholars in Baghdad like al-Khwarizmi into Europe, arriving around 1200 AD with Fibonacci’s books. Eight centuries later, every app you open runs on oceans of zeros.",
         "visual": b_progression},
    ]
    LEARNED = "Zero is the ANCHOR of the number line. Positives right, negatives left."
