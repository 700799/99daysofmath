"""Story: Fibonacci's Rabbits. Aligned to 6.EE-6 (Variables that change together).

Math: Fib sequence 1,1,2,3,5,8,13,21,... each term = sum of previous two.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6EE6Story(StoryDeck):
    TITLE = "Story: Fibonacci's rabbits"
    DOMAIN = "6.EE"
    SUBTITLE = "A math riddle from 800 years ago — about bunnies."

    def b_pair(self, scene, pal, mascot):
        return place_right(scene, SV.rabbit_row(2), scale=1.4)

    def b_grow(self, scene, pal, mascot):
        return place_right(scene, SV.rabbit_row(8), scale=1.0)

    def b_seq(self, scene, pal, mascot):
        return place_right(scene, SV.fib_sequence(), scale=0.9)

    BEATS = [
        {"head": "Italy, year 1202",
         "body": "In Italy, year 1202, Fibonacci poses a puzzle: if every pair of rabbits produces a new pair each month once it is two months old, how many pairs will there be after a year? The answer hides a famous pattern.",
         "visual": b_pair},
        {"head": "Each month",
         "body": "Every rabbit pair from last month is still here, PLUS every pair that was around two months ago has a new pair. So each month’s total is built from the two months before it.",
         "visual": b_grow},
        {"head": "The pattern",
         "body": "The pattern goes 1, 1, 2, 3, 5, 8, 13, 21… Each number equals the SUM of the two numbers before it — a simple rule that generates the sequence forever.",
         "visual": b_seq},
        {"head": "It's everywhere",
         "body": "It often shows up in plants: count the spirals on a sunflower head, a pinecone, or a pineapple and you will usually get a Fibonacci number. The pattern appears because it packs new growth efficiently around old growth.",
         "visual": b_seq},
        {"head": "Work the next terms",
         "body": "Extend it yourself: after 21 comes 13 + 21 = 34, then 21 + 34 = 55, then 34 + 55 = 89. The twelfth number in the list is 144, so month twelve has 144 pairs of rabbits!",
         "visual": b_seq},
        {"head": "Pro tip: write the rule",
         "body": "Pro tip: don’t memorize the list — memorize the RULE: next = previous + one-before-previous. A rule that builds each term from earlier terms is called a recurrence, and it fits in one sentence.",
         "visual": b_seq},
        {"head": "Trap: adding the wrong pair",
         "body": "Trap: adding a number to ITSELF instead of to its neighbor. After 5, 8 the next term is 5 + 8 = 13, not 8 + 8 = 16. Always add the LAST TWO terms.",
         "visual": b_seq},
        {"head": "The golden connection",
         "body": "Divide neighboring Fibonacci numbers — 21 ÷ 13, 34 ÷ 21, 55 ÷ 34 — and the answers creep toward 1.618, the “golden ratio” that also appears in regular pentagons and five-pointed stars.",
         "visual": b_seq},
    ]
    LEARNED = "A rule that links each term to the previous ones is called a RECURRENCE."
