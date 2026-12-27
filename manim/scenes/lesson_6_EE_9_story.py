"""Story: The Handshake Problem. Aligned to 6.EE-9 (Writing equations from words).

Math: n people, n(n-1)/2 handshakes.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6EE9Story(StoryDeck):
    TITLE = "Story: The handshake problem"
    DOMAIN = "6.EE"
    SUBTITLE = "How many handshakes in a room of 20 people?"

    def b_six(self, scene, pal, mascot):
        return place_right(scene, SV.handshake_graph(n=6), scale=1.0)

    def b_count(self, scene, pal, mascot):
        return place_right(scene, SV.handshake_formula(6))

    def b_twenty(self, scene, pal, mascot):
        return place_right(scene, SV.handshake_formula(20))

    BEATS = [
        {"head": "A party",
         "body": "Twenty friends are at a party, and everyone shakes hands with everyone else exactly ONCE. How many handshakes happen in total? Counting them one by one would take all night.",
         "visual": b_six},
        {"head": "Start small",
         "body": "Start small to find the pattern: with 6 people, draw a dot for each person and a line between every pair. Count the lines carefully and you get exactly 15 handshakes.",
         "visual": b_six},
        {"head": "The pattern",
         "body": "Here’s the pattern: each of n people shakes hands with the other n − 1 people. But that counts every handshake TWICE — once from each side — so we divide the product by 2.",
         "visual": b_count},
        {"head": "Solve it",
         "body": "Now solve the party: 20 × 19 ÷ 2 = 380 ÷ 2 = 190 handshakes. The formula n(n − 1) ÷ 2 works instantly for any size party, no drawing required.",
         "visual": b_twenty},
        {"head": "Try a bigger party",
         "body": "A school dance with 100 students? 100 × 99 ÷ 2 = 4,950 handshakes. Notice how doubling isn’t what happens — five times the people gave us about twenty-six times the handshakes. Pairs explode fast.",
         "visual": b_twenty},
        {"head": "Pro tip: pairs are everywhere",
         "body": "Pro tip: this same formula counts ANY kind of pairing — matches in a round-robin tournament, high-fives, direct flights between cities, or lines connecting dots. Spot the word “every pair” and reach for n(n − 1) ÷ 2.",
         "visual": b_twenty},
        {"head": "Trap: forgetting to halve",
         "body": "Trap: answering 20 × 19 = 380. That counts Ana-shaking-Ben AND Ben-shaking-Ana as two different handshakes, but it’s the same event. One handshake involves two people, so always divide by 2.",
         "visual": b_twenty},
        {"head": "From pattern to formula",
         "body": "This is how real mathematicians work: test tiny cases, spot the structure, then write a formula that answers EVERY case at once. A good formula is a pattern you never have to re-count.",
         "visual": b_twenty},
    ]
    LEARNED = "When you spot a pattern, write a formula — it works for ANY size."
