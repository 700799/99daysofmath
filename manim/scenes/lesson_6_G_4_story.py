"""Story: Maryam Mirzakhani. Aligned to 6.G-4 (Surface area with nets).

The first woman to win the Fields Medal, math's most famous prize. She
doodled on giant sheets of paper to understand curved surfaces.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6G4Story(StoryDeck):
    TITLE = "Story: Maryam Mirzakhani"
    DOMAIN = "6.G"
    SUBTITLE = "First woman to win math's biggest prize — she got there by doodling."

    def b_iran(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("Tehran,\n1977.", font_size=42, color=pal["accent"], weight="BOLD"))

    def b_doodle(self, scene, pal, mascot):
        return place_right(scene, SV.doodle_curves(), scale=0.95)

    def b_net(self, scene, pal, mascot):
        return place_right(scene, SV.hex_net(), scale=1.1)

    def b_saddle(self, scene, pal, mascot):
        return place_right(scene, SV.saddle_surface(), scale=0.85)

    def b_medal(self, scene, pal, mascot):
        return place_right(scene, SV.fields_medal(), scale=1.0)

    BEATS = [
        {"head": "Tehran, Iran, 1977",
         "body": "Maryam Mirzakhani is born in 1977 to a normal middle-class family in Tehran, Iran. As a kid she WANTS to be a writer — she devours novels, writes stories, and dreams of being the next Jane Austen.",
         "visual": b_iran},
        {"head": "Math finds her",
         "body": "In her first year of middle school, Maryam does poorly in math and loses her confidence. The next year she has a more encouraging teacher, and her marks climb. Hard puzzles start to feel like fun… and she falls completely in love.",
         "visual": b_iran},
        {"head": "Olympiad champion",
         "body": "By age 17, Maryam wins gold at the International Math Olympiad — the world’s hardest math contest for high schoolers — one of the first girls ever on Iran’s team. The next year she returns and wins gold AGAIN.",
         "visual": b_doodle},
        {"head": "Off to Harvard",
         "body": "She moves to America for grad school at Harvard. Her working style is unusual: she draws the same shapes again and again on huge sheets of paper spread across the floor. It looks like doodling. It is really deep thinking.",
         "visual": b_doodle},
        {"head": "Her question",
         "body": "Maryam studies SHAPES — but not flat ones. She explores CURVED surfaces like saddles, donuts, and pretzels, asking questions like: how many simple loops can you draw on one, and how does it change when you bend and stretch it?",
         "visual": b_saddle},
        {"head": "Nets, but curved",
         "body": "In school you learn nets — the flat pattern you fold up to make a cube or pyramid. Curved surfaces can be built that way too: glue the matching sides of a flat eight-sided shape together, and you get a two-holed donut.",
         "visual": b_net},
        {"head": "Why curves matter",
         "body": "Curved surfaces appear all over real life: planets, soap bubbles, eggshells, even spacetime itself. Knowing their areas and curves tells scientists about gravity, light, and how the universe began — geometry at the largest possible scale.",
         "visual": b_saddle},
        {"head": "The breakthrough",
         "body": "After years of work, Maryam and her partner Alex Eskin prove a huge theorem about how these surfaces move and change. It is so powerful that other mathematicians nickname it the “magic wand” theorem.",
         "visual": b_doodle},
        {"head": "Fields Medal, 2014",
         "body": "In 2014, at age 37, Maryam becomes the FIRST woman EVER to win the Fields Medal — math’s biggest prize, given to only about 60 people in 90 years. Iran throws a national celebration in her honor.",
         "visual": b_medal},
        {"head": "Her secret",
         "body": "What was her secret? Patience. She called herself a slow mathematician, and she once said that “the beauty of mathematics only shows itself to more patient followers.” For Maryam, the slow drawing and thinking WAS the work.",
         "visual": b_doodle},
        {"head": "Why she matters",
         "body": "Maryam died young in 2017, but her ideas live on and keep growing. Kids around the world — especially girls in Iran — keep her photo on their walls as proof that math belongs to everyone, even a kid who once struggled with it.",
         "visual": b_medal},
        {"head": "Nets you can try",
         "body": "Try the starting idea today: unfold a cereal box into its flat net and add up the six rectangle areas. That total IS the surface area. Curved shapes have surface area too, but most of them cannot be flattened without stretching.",
         "visual": b_medal},
        {"head": "Pro tip: go slow on purpose",
         "body": "Pro tip: Maryam’s superpower was patience. When a problem feels impossible, slow down, draw it big, and stare. Fast answers win quizzes; slow, deep thinking wins Fields Medals.",
         "visual": b_medal},
        {"head": "Trap: mixing up area and surface area",
         "body": "Trap: confusing area with surface area. Area covers ONE flat face; surface area adds up EVERY face of a 3D object. A cube with 2-unit edges has faces of 4 — but a total surface area of 6 × 4 = 24.",
         "visual": b_medal},
        {"head": "Her legacy in your app",
         "body": "When you unfold nets and total up surface areas in the Geometry unit, you’re standing at the entrance of Maryam’s world. She simply kept walking — from cubes, to donuts, to the shape of the universe.",
         "visual": b_medal},
    ]
    LEARNED = "Surface area is not just for cubes. Curved shapes have it too, and Maryam Mirzakhani spent her life studying curvy surfaces."
