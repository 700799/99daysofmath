"""Story: Gauss adds 1 to 100. Aligned to 6.NS-7 (Whole-number ops).

Math (verified):
  1 + 2 + ... + 100 = 50 pairs × 101 = 5050.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6NS7Story(StoryDeck):
    TITLE = "Story: Gauss adds 1 to 100"
    DOMAIN = "6.NS"
    SUBTITLE = "A famous story about a schoolboy, a long sum, and a clever shortcut."

    def b_class(self, scene, pal, mascot):
        return place_right(scene, SV.big_label("Class. Silence!", pal["accent"]))

    def b_trick(self, scene, pal, mascot):
        return place_right(scene, SV.pair_sums(), scale=0.85)

    def b_total(self, scene, pal, mascot):
        return place_right(scene, SV.big_total())

    BEATS = [
        {"head": "Long, long ago",
         "body": "A favorite story, retold many ways, goes like this. In Germany, young Carl Gauss sits in elementary school. His teacher is grumpy, the class is noisy, and the teacher wants everyone silently busy for a full hour.",
         "visual": b_class},
        {"head": "The mean assignment",
         "body": "So he assigns the longest problem he can think of: “Add every whole number from 1 to 100.” One hundred additions in a row — he expects it to take the class all day.",
         "visual": b_class},
        {"head": "Gauss's trick",
         "body": "Gauss stares for a moment and sees a hidden structure: pair the ends! 1 + 100 = 101, 2 + 99 = 101, 3 + 98 = 101… every pair sums to 101, and 100 numbers make exactly 50 pairs.",
         "visual": b_trick},
        {"head": "Moments later",
         "body": "Moments later, Gauss walks up with his slate: 50 × 101 = 5,050. The teacher’s jaw drops. One clever pairing replaced ninety-nine tedious additions with a single multiplication.",
         "visual": b_total},
        {"head": "Use the trick yourself",
         "body": "Add 1 to 20 with Gauss’s trick: 1 + 20 = 21, and there are 10 pairs, so the total is 10 × 21 = 210. The general formula is n × (n + 1) ÷ 2.",
         "visual": b_total},
        {"head": "Pro tip: hunt for structure",
         "body": "Pro tip: before grinding through a long calculation, pause and ask “is there a pattern that collapses this?” Pairing, grouping, and reordering are legal because addition doesn’t care about order.",
         "visual": b_total},
        {"head": "Trap: miscounting the pairs",
         "body": "Trap: pairing 1 to 100 and claiming 100 pairs. Each pair uses TWO numbers, so 100 numbers form only 50 pairs. Halve the count, or the famous shortcut doubles your answer.",
         "visual": b_total},
        {"head": "Gauss grew up",
         "body": "That schoolboy became the “Prince of Mathematicians,” reshaping algebra, geometry, astronomy, and statistics. The instinct was the same all his life: never brute-force what a pattern can finish in one line.",
         "visual": b_total},
    ]
    LEARNED = "Look for PATTERNS, not just brute force. Math is sneaky."
