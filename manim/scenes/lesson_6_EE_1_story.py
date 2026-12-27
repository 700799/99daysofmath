"""Story: Penny Doubles Every Day. Aligned to 6.EE-1 (Exponents).

Math: After 30 days of doubling, $0.01 -> 2^29 cents = $5,368,709.12.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6EE1Story(StoryDeck):
    TITLE = "Story: Penny doubles every day"
    DOMAIN = "6.EE"
    SUBTITLE = "Would you take a penny that doubles… or $1,000,000?"

    def b_choice(self, scene, pal, mascot):
        return place_right(scene, SV.big_label("$1,000,000\nor 1¢?", pal["accent"]))

    def b_table(self, scene, pal, mascot):
        return place_right(scene, SV.doubling_table(), scale=0.95)

    def b_million(self, scene, pal, mascot):
        return place_right(scene, SV.big_label("$5.37 million!", "#83C167"))

    BEATS = [
        {"head": "The deal",
         "body": "Your boss offers a choice: $1,000,000 cash right now, OR one penny today that doubles every single day for 30 days. Which offer actually wins? Your instinct might betray you here.",
         "visual": b_choice},
        {"head": "Most kids pick the million",
         "body": "Most kids pick the million — it looks like a no-brainer. But that “tiny” penny is hiding a secret: doubling is an EXPONENT, and exponential growth starts slow, then grows scary fast.",
         "visual": b_choice},
        {"head": "Let's count",
         "body": "Let’s count the doubling: Day 5 is only 16¢. Day 10 is about $5. Day 20 jumps to roughly $5,000. Each doubling multiplies everything that came before — Day 30: BOOM.",
         "visual": b_table},
        {"head": "The winner",
         "body": "Day 30 lands on $5,368,709.12 — more than FIVE times the million dollars. The penny wins because 2 multiplied by itself 29 times is over 500 million pennies.",
         "visual": b_million},
        {"head": "The math behind it",
         "body": "The amount on day n is 1¢ × 2 raised to the (n − 1) power. Day 30 means 2²⁹ pennies. Exponents count repeated MULTIPLICATION, and multiplication compounds far faster than addition ever can.",
         "visual": b_million},
        {"head": "Pro tip: watch the last doubles",
         "body": "Pro tip: half of all the money arrives on the very last day! Each double equals everything before it, so with exponential growth the final steps matter the most. Never quit doubling early.",
         "visual": b_million},
        {"head": "Trap: thinking in straight lines",
         "body": "Trap: assuming growth is a straight line, like +$100 a day. Linear growth adds; exponential growth multiplies. Our brains expect lines, which is exactly why the penny fools almost everyone.",
         "visual": b_million},
        {"head": "Doubling in real life",
         "body": "Doubling rules the real world: bank interest compounds, viral videos spread, bacteria colonies double every few hours. Understanding exponents helps you spot when something small is about to become enormous.",
         "visual": b_million},
    ]
    LEARNED = "Exponents (doubling, tripling…) explode much faster than adding."
