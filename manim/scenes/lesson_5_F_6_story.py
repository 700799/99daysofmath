"""Story: Olympic Running Shortcut. Aligned to 5.F-6 (Coordinate plane / patterns).

Math: Pythagorean shortcut — going (3, 4) in one straight line is 5, not 7.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson5F6Story(StoryDeck):
    TITLE = "Story: The Olympic running shortcut"
    DOMAIN = "5.F"
    SUBTITLE = "How much running does a straight line save?"

    def b_grid(self, scene, pal, mascot):
        from manim import VGroup, Line, Text, RIGHT, LEFT, UP, DOWN
        a, corner, b = [-1.5, -1.6, 0], [1.2, -1.6, 0], [1.2, 2.0, 0]  # legs 3 and 4
        legs = VGroup(
            Line(a, corner, stroke_width=5, color=pal["accent"]),
            Line(corner, b, stroke_width=5, color=pal["accent"]),
        )
        diag = Line(a, b, stroke_width=5, color=pal["answer"])
        three = Text("3", font_size=28, color=pal["accent"], weight="BOLD").next_to(legs[0], DOWN, buff=0.2)
        four = Text("4", font_size=28, color=pal["accent"], weight="BOLD").next_to(legs[1], RIGHT, buff=0.2)
        five = Text("5", font_size=28, color=pal["answer"], weight="BOLD").move_to(diag.get_center() + LEFT * 0.4 + UP * 0.3)
        return place_right(scene, VGroup(legs, diag, three, four, five), scale=0.9)

    def b_paths(self, scene, pal, mascot):
        from manim import VGroup, Text, DOWN
        return place_right(scene, VGroup(
            Text("Long way: 7 meters", font_size=28, color=pal["accent"], weight="BOLD"),
            Text("Diagonal: 5 meters", font_size=32, color=pal["answer"], weight="BOLD"),
        ).arrange(DOWN))

    BEATS = [
        {"head": "Track day",
         "body": "A runner wants to get from point A to point B on the track. They could run east 3 meters, then north 4 meters — or just cut straight across the grass diagonally. Which path is smarter?",
         "visual": b_grid},
        {"head": "Which is shorter?",
         "body": "Going east 3 + north 4 = 7 meters of running in total. The diagonal is clearly shorter — but by exactly how much? Guessing isn’t enough; geometry can tell us the precise answer.",
         "visual": b_grid},
        {"head": "Pythagoras to the rescue",
         "body": "Pythagoras to the rescue: in a right triangle, diagonal² = 3² + 4² = 9 + 16 = 25, so the diagonal = 5 meters. You expected to save a lot? The shortcut saves exactly 2 meters.",
         "visual": b_grid},
        {"head": "Coords matter",
         "body": "On a coordinate plane, moving (3, 4) means 3 right and 4 up — two separate legs of a right triangle. The straight-line distance between the points is the hypotenuse, and that’s what really counts.",
         "visual": b_paths},
        {"head": "Another example: 6 and 8",
         "body": "Try legs of 6 and 8. Then diagonal² = 36 + 64 = 100, so the diagonal is 10. Notice it’s just the 3-4-5 triangle doubled — scaling a right triangle keeps the same ratios.",
         "visual": b_paths},
        {"head": "Pro tip: spot the right angle",
         "body": "Pro tip: the shortcut formula only works when the two legs meet at a RIGHT angle, like grid streets. East and north always do, which is why coordinate grids and Pythagoras are best friends.",
         "visual": b_paths},
        {"head": "Trap: adding the legs",
         "body": "Trap: adding 3 + 4 and calling the diagonal 7. The diagonal is always SHORTER than the two legs combined — that’s the whole point of a shortcut. Square, add, then take the root.",
         "visual": b_paths},
        {"head": "Where you’ll use it",
         "body": "Game designers use this constantly: how far apart are two characters on screen? Drones, GPS apps, and even football commentators computing a pass distance all use the same right-triangle math.",
         "visual": b_paths},
    ]
    LEARNED = "Diagonal distance on the grid is ALWAYS shorter than the L-shape."
