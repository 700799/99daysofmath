"""Story: Hypatia of Alexandria. Aligned to 6.G-2 (Polygons on the grid).

One of the first women in mathematics we know by name. She taught in
Alexandria; most of what she wrote is lost.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6G2Story(StoryDeck):
    TITLE = "Story: Hypatia of Alexandria"
    DOMAIN = "6.G"
    SUBTITLE = "One of the first famous women in mathematics, 1,600 years ago."

    def b_scroll(self, scene, pal, mascot):
        return place_right(scene, SV.alexandria_scroll(), scale=1.1)

    def b_polys(self, scene, pal, mascot):
        return place_right(scene, SV.regular_polygons(), scale=0.95)

    def b_cone(self, scene, pal, mascot):
        return place_right(scene, SV.cone_section(), scale=0.9)

    def b_label(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("415 AD", font_size=48, color=pal["accent"], weight="BOLD"))

    BEATS = [
        {"head": "Ancient Egypt, 350 AD",
         "body": "A baby girl named Hypatia is born around 350 AD in Alexandria, Egypt, a city famous for its scholars and its great library. Her father, Theon, is a respected mathematician and astronomer who teaches there.",
         "visual": b_scroll},
        {"head": "Her dad's bet",
         "body": "Most girls of her time would learn only to weave cloth and run a home. Her father chooses differently: he teaches her math, science, and philosophy — exactly as he’d teach a son. Hypatia turns out to be a prodigy.",
         "visual": b_scroll},
        {"head": "Shapes with perfect symmetry",
         "body": "Hypatia studies the geometry of Euclid, which is full of POLYGONS: triangles, squares, pentagons, hexagons. The regular ones, where every side and every angle is exactly the same, have a perfect symmetry that makes them predictable.",
         "visual": b_polys},
        {"head": "Why polygons matter",
         "body": "Why did polygons matter so much? Builders and mosaic makers used them in floors and walls, and astronomers used triangles to work out where the stars and planets would be. Polygons were the LEGO bricks of the ancient world.",
         "visual": b_polys},
        {"head": "Slicing a cone",
         "body": "Ancient writers say she explained a famous book on “conic sections”, the shapes you get when you slice a cone at different angles. A level slice gives a circle; a tilted slice stretches it into an ellipse. One solid, a whole family of curves.",
         "visual": b_cone},
        {"head": "Famous teacher",
         "body": "Hypatia becomes the most respected teacher in Alexandria. Students travel from other lands around the Mediterranean to sit in her classroom, and letters written to her by one of them, Synesius, still exist today.",
         "visual": b_scroll},
        {"head": "Her style",
         "body": "Reports say she wore a plain philosopher’s cloak and taught in public. Letters from her student Synesius show that she knew how to build instruments, such as an astrolabe for the stars, so people could SEE and touch the math.",
         "visual": b_polys},
        {"head": "Dangerous times",
         "body": "But Alexandria is splitting apart as different religious and political groups fight for power. Hypatia is a friend and adviser of the city’s governor, and that makes her enemies. In the year 415 AD, a mob kills her.",
         "visual": b_label},
        {"head": "What survives",
         "body": "Most of what Hypatia wrote is lost. We know her from letters and histories, and some historians think her edits live on inside ancient math books we can still read, by Ptolemy and Diophantus. Her name has lasted for 1,600 years.",
         "visual": b_polys},
        {"head": "Why she matters",
         "body": "Hypatia’s story reminds us that math has no gender, no nationality, and no religion. A polygon obeys the same rules for anyone who studies it carefully, and that fairness is the quiet foundation of every math class you will ever take.",
         "visual": b_polys},
        {"head": "Polygon math you can do",
         "body": "Here’s polygon math from Hypatia’s time: a regular hexagon splits into 6 identical triangles from its center. If each triangle has area 4, the hexagon’s area is 6 × 4 = 24. Split, solve, multiply.",
         "visual": b_polys},
        {"head": "Pro tip: cut shapes apart",
         "body": "Pro tip: when a shape looks hard, slice it into triangles and rectangles you already understand. Every polygon area formula — even the fancy ones — comes from clever cutting and re-adding.",
         "visual": b_polys},
        {"head": "Trap: “regular” means special",
         "body": "Trap: calling any six-sided shape a regular hexagon. Regular means ALL sides equal AND all angles equal. A stretched, lopsided hexagon is still a hexagon — but none of the neat regular-polygon rules apply.",
         "visual": b_polys},
        {"head": "Her legacy in your app",
         "body": "When you compute the area of a triangle or figure out a composite shape in the Geometry unit, you’re using geometry that teachers like Hypatia explained sixteen centuries ago. Good math never expires.",
         "visual": b_polys},
    ]
    LEARNED = "Polygons (3 sides, 4 sides, 6 sides…) are the LEGO bricks of geometry. They were taught in Hypatia’s time, 1,600 years ago, and the same rules still work today."
