"""Story: The Birthday Paradox. Aligned to 6.SP-4 (Displaying data).

Math: With 23 people in a room, there's a ~50.7% chance two share a birthday.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6SP4Story(StoryDeck):
    TITLE = "Story: The birthday paradox"
    DOMAIN = "6.SP"
    SUBTITLE = "How few people do you need before two share a birthday?"

    def b_guess(self, scene, pal, mascot):
        return place_right(scene, SV.big_label("365?\n180?\n100?", pal["accent"]))

    def b_real(self, scene, pal, mascot):
        return place_right(scene, SV.big_label("23.", "#83C167"))

    def b_curve(self, scene, pal, mascot):
        return place_right(scene, SV.birthday_curve(), scale=0.85)

    def b_people(self, scene, pal, mascot):
        return place_right(scene, SV.people_dots_random(count=23, radius=0.10))

    BEATS = [
        {"head": "Make a guess",
         "body": "Make a guess: how many people must be in a room for a 50/50 chance that at least TWO of them share the exact same birthday? Lock in your number before reading on.",
         "visual": b_guess},
        {"head": "Most people say 180",
         "body": "Most people guess around 180, reasoning that it should take half of 365. But the true answer is dramatically smaller — and it surprises nearly everyone the first time they hear it.",
         "visual": b_guess},
        {"head": "Just 23!",
         "body": "Just 23 people! The secret is that we’re matching PAIRS, not individuals: 23 people create 23 × 22 ÷ 2 = 253 different pairs, and each pair is a fresh chance to match.",
         "visual": b_real},
        {"head": "The whole curve",
         "body": "The curve climbs shockingly fast: with 40 people the chance of a shared birthday is 89%, and with 60 it passes 99%. Try the experiment with your own classroom!",
         "visual": b_curve},
        {"head": "Why pairs, worked out",
         "body": "Each of 23 people can pair with 22 others, giving 23 × 22 = 506 orderings — but Ana-Ben and Ben-Ana are the same pair, so halve it: 253 pairs. That’s 253 lottery tickets for a match.",
         "visual": b_curve},
        {"head": "Pro tip: flip the question",
         "body": "Pro tip: mathematicians compute the chance of NO shared birthday first — multiplying 365/365 × 364/365 × 363/365… — then subtract from 100%. Flipping to the opposite event often makes impossible-looking problems easy.",
         "visual": b_curve},
        {"head": "Trap: “it’s about MY birthday”",
         "body": "Trap: hearing “someone shares MY birthday.” That’s a different, much rarer event needing 253 people for 50/50. The paradox asks about ANY two people matching — and pairs multiply much faster than people.",
         "visual": b_curve},
        {"head": "Paradox with a job",
         "body": "This isn’t just a party trick: computer scientists use “birthday attacks” to test password security, because random collisions appear far sooner than intuition expects. Counting pairs correctly protects your accounts.",
         "visual": b_curve},
    ]
    LEARNED = "Counting PAIRS gets big fast — way faster than counting people."
