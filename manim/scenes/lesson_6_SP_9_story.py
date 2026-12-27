"""Story: Florence Nightingale, pioneer of persuasive charts.
Aligned to 6.SP-9 (Displays: dot plots, histograms & box plots).

She wasn't just the Lady with the Lamp. She was a statistician whose rose
diagram helped win cleaner, safer hospitals.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6SP9Story(StoryDeck):
    TITLE = "Story: Florence Nightingale"
    DOMAIN = "6.SP"
    SUBTITLE = "A nurse who used GRAPHS to change hospitals."

    def b_lamp(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("The Lady\nwith the\nLamp", font_size=32, color=pal["accent"], weight="BOLD"))

    def b_map(self, scene, pal, mascot):
        return place_right(scene, SV.crimea_map(), scale=0.95)

    def b_compare(self, scene, pal, mascot):
        # British army deaths, Apr 1854 to Mar 1855: 11,157 disease, 772 wounds, 1,365 other.
        from manim import BLUE, DOWN, GRAY, LEFT, RED, RIGHT, Rectangle, Text, VGroup
        rows = VGroup(*[
            VGroup(
                Text(name, font_size=22, color=color, weight="BOLD"),
                Rectangle(width=3.0 * pct / 100, height=0.6, fill_color=color, fill_opacity=0.85, stroke_width=2),
                Text(f"{pct}%", font_size=22),
            ).arrange(RIGHT, buff=0.25)
            for name, pct, color in [("Disease", 84, BLUE), ("Wounds", 6, RED), ("Other", 10, GRAY)]
        ]).arrange(DOWN, buff=0.3, aligned_edge=LEFT)
        return place_right(scene, rows, scale=0.85)

    def b_rose(self, scene, pal, mascot):
        from manim import BLUE, RED
        rose = SV.rose_diagram()
        wedges, name = rose[0], rose[1]
        for w in wedges:
            w.set_fill(BLUE)  # disease is blue, as in her own chart and in the app
        wedges[3].set_fill(RED)
        name.set_color(BLUE)
        return place_right(scene, rose, scale=0.95)

    def b_numbers(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("1 in 4 soldiers\nwere dying.", font_size=32, color=pal["accent"], weight="BOLD"))

    BEATS = [
        {"head": "Florence, 1820",
         "body": "Florence Nightingale is born in 1820 to a wealthy British family, in the Italian city she is named after. Her parents expect her to marry well and host elegant parties. Florence, stubborn and brilliant, has entirely other plans.",
         "visual": b_lamp},
        {"head": "Off to nursing school",
         "body": "At 16 she feels called to serve others, and in her twenties she announces she will become a NURSE. Her parents are horrified — nursing then is considered dirty, low-paid work far beneath her class. She studies mathematics and nursing anyway.",
         "visual": b_lamp},
        {"head": "War, 1854",
         "body": "In 1854 Britain is fighting a brutal war in Crimea, on the Black Sea. Soldiers are dying by the thousands — but mostly NOT from battle wounds. Something invisible is killing them inside the hospitals.",
         "visual": b_map},
        {"head": "What she found",
         "body": "Florence arrives at the war hospital with 38 nurses and finds a horror show: rats, filthy water, wounded men packed into dirty rooms. Furious, she starts systematically WRITING DOWN every single death and its cause.",
         "visual": b_numbers},
        {"head": "The math nobody wanted",
         "body": "Her ledger reveals the truth: in that winter, about 1 of every 4 soldiers in the hospital was dying, and in the worst month even more — not from bullets, but from disease, infection, and filthy conditions. Florence can prove it with numbers.",
         "visual": b_compare},
        {"head": "Nobody listens to numbers",
         "body": "Back in Britain after the war, she writes long reports packed with careful tables. But long columns of numbers don’t move busy politicians — she realizes she needs something they cannot look away from.",
         "visual": b_lamp},
        {"head": "Her invention",
         "body": "So Florence designs a striking kind of chart: the ROSE DIAGRAM (also called a coxcomb). Each wedge is one month of the war, and the BIGGER the wedge, the MORE soldiers died that month.",
         "visual": b_rose},
        {"head": "BLUE for the truth",
         "body": "She colors deaths from preventable disease BLUE and deaths from wounds a thin red sliver. One glance tells the whole story: the blue utterly DWARFS the red. Filth — not fighting — was the real killer.",
         "visual": b_rose},
        {"head": "Hospitals get fixed",
         "body": "The numbers also show what works. In 1855, after a team cleans the drains, water, and air of the war hospital, its death rate falls from 42% to about 2%. Her charts help persuade leaders to fix army hospitals at home.",
         "visual": b_compare},
        {"head": "First woman in the club",
         "body": "In 1859 Florence becomes the first woman ever elected to the Royal Statistical Society. The members concede what her diagram proved: a graph that tells a clear, honest story is math you cannot argue with.",
         "visual": b_rose},
        {"head": "Why she matters",
         "body": "Bar graphs and pie charts were already around, but Florence showed how powerful they could be. Her insight still guides charts today: turn raw data into the RIGHT picture and the truth jumps out where words and tables failed.",
         "visual": b_rose},
        {"head": "Read her numbers",
         "body": "Feel her data: in January 1855 alone, about 2,761 soldiers died of disease versus 83 of wounds — a ratio of roughly 33 to 1. No wonder her blue wedges swallowed the red slivers.",
         "visual": b_rose},
        {"head": "Pro tip: match chart to question",
         "body": "Pro tip: choose the chart that answers YOUR question. Comparing categories? Bars. Showing change over time? A line. Parts of a whole? Pie or rose. The right picture makes the answer obvious before any words.",
         "visual": b_rose},
        {"head": "Trap: charts can lie",
         "body": "Trap: a bad chart misleads as powerfully as a good one persuades. Watch for stretched axes, missing zero lines, and cherry-picked months. Florence’s power came from honest data honestly drawn — always check the scales.",
         "visual": b_rose},
        {"head": "Data saves lives today",
         "body": "Modern hospitals still run on Nightingale’s method: dashboards track infections, and health agencies graph outbreaks to decide where help goes first. When you read a data display in this unit, you’re training for that work.",
         "visual": b_rose},
    ]
    LEARNED = "A good chart can tell a story numbers alone cannot. Florence Nightingale used one to win better, cleaner hospitals."
