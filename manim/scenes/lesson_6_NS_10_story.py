"""Story: Descartes & the fly. Aligned to 6.NS-10 (Coordinate plane).

A legend: lying in bed, watching a fly walk across the ceiling, Descartes
thought of coordinates. He published his geometry in 1637.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6NS10Story(StoryDeck):
    TITLE = "Story: The fly that invented coordinates"
    DOMAIN = "6.NS"
    SUBTITLE = "A famous legend: a sick man, a wandering fly, and the coordinate plane."

    def b_bed(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("A legend\nabout a fly", font_size=42, color=pal["accent"], weight="BOLD"))

    def b_fly(self, scene, pal, mascot):
        return place_right(scene, SV.ceiling_fly(), scale=1.0)

    def b_grid(self, scene, pal, mascot):
        return place_right(scene, SV.coord_with_fly(), scale=0.85)

    def b_anywhere(self, scene, pal, mascot):
        return place_right(scene, SV.x_y_anywhere())

    def b_descartes(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("(x, y)", font_size=72, color=pal["answer"], weight="BOLD"))

    def b_fly_position_1(self, scene, pal, mascot):
        from manim import VGroup, Dot, Text
        grid = SV.coordinate_grid_simple()
        p1 = Dot(grid.c2p(2, 1), radius=0.12, color=pal["accent"])
        label = Text("(2, 1)", font_size=26, color=pal["accent"], weight="BOLD").next_to(p1, DOWN, buff=0.2)
        return place_right(scene, VGroup(grid, p1, label), scale=0.85)

    def b_fly_position_2(self, scene, pal, mascot):
        from manim import VGroup, Dot, Text
        grid = SV.coordinate_grid_simple()
        p2 = Dot(grid.c2p(4, 3), radius=0.12, color=pal["step"])
        label = Text("(4, 3)", font_size=26, color=pal["step"], weight="BOLD").next_to(p2, DOWN, buff=0.2)
        return place_right(scene, VGroup(grid, p2, label), scale=0.85)

    BEATS = [
        {"head": "The legend begins",
         "body": "There is a famous legend about the French philosopher René Descartes, who published his geometry in 1637. It says he was lying sick in bed, bored out of his mind, staring at the ceiling above him.",
         "visual": b_bed},
        {"head": "Enter: the fly",
         "body": "Enter: the fly. It lands on the ceiling and starts crawling — to one corner, across the middle, back again. Descartes watches it wander and feels a question forming.",
         "visual": b_fly},
        {"head": "The question",
         "body": "The question: can I describe EXACTLY where the fly is — without pointing at it? Could I write the fly’s position in a letter to a friend who has never seen my ceiling?",
         "visual": b_fly},
        {"head": "His insight",
         "body": "His insight: pick a corner of the ceiling as a starting point. Then just TWO numbers pin the fly down: how far ACROSS it is, and how far UP from that corner. Exact location, no pointing required.",
         "visual": b_fly},
        {"head": "x and y are born",
         "body": "Today we name the across-number “x” and the up-number “y.” Every point on the ceiling, and every point on ANY flat surface, can now be named with an ordered pair of numbers: (x, y).",
         "visual": b_grid},
        {"head": "The big leap",
         "body": "Then the big leap: if a POINT is two numbers, a whole LINE is an equation relating x and y — and so is a curve, a circle, any shape. Geometry becomes something you can CALCULATE with.",
         "visual": b_grid},
        {"head": "Math fuses with geometry",
         "body": "Before Descartes, algebra and geometry were separate school subjects. He and another Frenchman, Pierre de Fermat, joined them together: equations became pictures, pictures became equations. It was one of the greatest mergers in math history.",
         "visual": b_anywhere},
        {"head": "Every screen, every map",
         "body": "Every map app, video game, spreadsheet, and weather radar runs on his idea, describing every location as a pair (x, y) — or a triple (x, y, z) once you add height for 3D worlds.",
         "visual": b_descartes},
        {"head": "Apollo and beyond",
         "body": "Three hundred years later, NASA plotted Apollo 11’s path to the Moon on Descartes’ coordinate plane — with Katherine Johnson helping do the calculations. Same fly-on-the-ceiling idea, scaled to the Moon.",
         "visual": b_anywhere},
        {"head": "Look around",
         "body": "Now look around: every screen, every grid, every graph in your math book carries two axes — x running right, y running up. That’s Descartes’ fly, immortalized in the world of pure math.",
         "visual": b_grid},
        {"head": "Name the fly’s spot",
         "body": "Play Descartes for a second: the fly sits 4 tiles right and 2 tiles up from the corner. Its address is (4, 2). Another fly at (2, 4) is at a completely DIFFERENT spot — order matters.",
         "visual": b_fly_position_2},
        {"head": "Pro tip: run before you jump",
         "body": "Pro tip: remember “run before you jump.” The first coordinate always runs horizontally, the second jumps vertically. Whisper it every time you plot and you will never reverse a point again.",
         "visual": b_fly_position_2},
        {"head": "Trap: forgetting the origin",
         "body": "Trap: coordinates mean nothing without an agreed starting corner — the ORIGIN (0, 0). Two people using different corners will describe the same fly with different numbers. Fix the origin first, then measure.",
         "visual": b_fly_position_2},
        {"head": "From flu to framework",
         "body": "Whether or not the fly was real, the idea was. It became the framework for graphs, GPS, animation, and rocket science. Keep a notebook when you’re curious — a small question can grow into the backbone of modern mathematics.",
         "visual": b_fly_position_2},
    ]
    LEARNED = "Any point on a plane = two numbers, (x, y). Descartes published the idea in 1637, and legend says a fly on the ceiling gave it to him."
