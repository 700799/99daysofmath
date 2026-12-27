"""Story: The Pizza Size Scam. Aligned to 5.F-3 (Multiplying & dividing fractions).

Math: area = π·r². 7" pie ≈ 38 in², two of them ≈ 76, one 14" pie ≈ 154.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson5F3Story(StoryDeck):
    TITLE = "Story: The pizza size scam"
    DOMAIN = "5.F"
    SUBTITLE = "Is a 14-inch pizza twice as big as a 7-inch?"

    def b_pies(self, scene, pal, mascot):
        return place_right(scene, SV.pizza_pair(big_d=2.8, small_d=1.4), scale=0.5)

    def b_area(self, scene, pal, mascot):
        return place_right(scene, SV.area_compare(154, 38))

    def b_deal(self, scene, pal, mascot):
        return place_right(scene, SV.big_label("BIG > 2 small", "#83C167"))

    BEATS = [
        {"head": "The diner offer",
         "body": "Two 7-inch pizzas for $12, or one 14-inch for $12. The 14-inch is double the diameter — same deal, right? Before you answer, remember that pizza value is about AREA, not width.",
         "visual": b_pies},
        {"head": "Diameters double, areas QUADRUPLE",
         "body": "Pizza is round, so we measure it with circle area: Area = π × radius × radius. Because the radius gets multiplied by ITSELF, doubling the radius means 2 × 2 = 4 times the area.",
         "visual": b_pies},
        {"head": "The numbers",
         "body": "One 7-inch pizza is about 38 in² of food. One 14-inch is about 154 in². Two 7-inchers together? Only about 76 in², just half of the big one, for the same price.",
         "visual": b_area},
        {"head": "Pick the big one",
         "body": "At the same price, pick the big one. One big circle holds twice as much pizza as two small ones with the same total diameter, because area grows with the SQUARE of the size.",
         "visual": b_deal},
        {"head": "Work it with π ≈ 3",
         "body": "Try the math yourself with π ≈ 3. The 7-inch has radius 3.5, so area ≈ 3 × 3.5 × 3.5 ≈ 37 in². The 14-inch has radius 7: 3 × 7 × 7 = 147 in². Four times bigger!",
         "visual": b_deal},
        {"head": "Pro tip: compare per dollar",
         "body": "Pro tip: divide area by price to get square inches per dollar. 154 ÷ 12 ≈ 13 in² per dollar for the big pizza, but only 76 ÷ 12 ≈ 6 for the two small ones.",
         "visual": b_deal},
        {"head": "Trap: judging by diameter",
         "body": "Trap: “14 is double 7, so it’s double the pizza.” Wrong! Diameter is a LENGTH, but food is an AREA. Lengths double; areas quadruple. Never compare circles by width alone.",
         "visual": b_deal},
        {"head": "Real-world radar",
         "body": "This shows up everywhere: TV screens, cake pans, garden hoses, even pupil sizes. Whenever something is measured by one length but used as an area, small size changes make surprisingly big differences.",
         "visual": b_deal},
    ]
    LEARNED = "Area grows by the SQUARE of the size — circles especially."
