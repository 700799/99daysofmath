"""Story: Tic-Tac-Toe Strategy. Aligned to 6.SP-1 (Mean, median & mode).

Math: count the 8 winning lines; center cell is in 4 of them.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6SP1Story(StoryDeck):
    TITLE = "Story: Tic-tac-toe strategy"
    DOMAIN = "6.SP"
    SUBTITLE = "Why do so many players take the CENTER first?"

    def b_board(self, scene, pal, mascot):
        return place_right(scene, SV.tictac_board(), scale=1.2)

    def b_8lines(self, scene, pal, mascot):
        from manim import Text, VGroup, DOWN
        return place_right(scene, VGroup(
            Text("3 rows + 3 cols", font_size=26, color=pal["step"]),
            Text("+ 2 diagonals", font_size=26, color=pal["step"]),
            Text("= 8 lines.", font_size=34, color=pal["answer"], weight="BOLD"),
        ).arrange(DOWN, buff=0.18))

    def b_center(self, scene, pal, mascot):
        from manim import Text, DOWN
        return place_right(scene, Text("Center: 4 of 8\nCorners: 3 each\nEdges: 2 each", font_size=28, color=pal["accent"], weight="BOLD"))

    def b_board_with_lines(self, scene, pal, mascot):
        return place_right(scene, SV.tictac_board_with_lines(highlight_all=True), scale=1.0)

    BEATS = [
        {"head": "First move",
         "body": "Watch people play tic-tac-toe and you’ll spot a favorite opening: they grab the CENTER square first. Is that superstition, or is there real math behind the habit?",
         "visual": b_board},
        {"head": "Count the lines",
         "body": "Count the ways to win: 3 rows, 3 columns, and 2 diagonals make exactly 8 winning lines. Every one of those lines passes through some specific set of three cells.",
         "visual": b_8lines},
        {"head": "Center wins",
         "body": "Now score each square by the lines it touches: the center sits on 4 of the 8 winning lines, each corner on 3, and each edge square on only 2.",
         "visual": b_center},
        {"head": "Most chances",
         "body": "By taking the center you start in the square with the MOST winning chances. It’s a counting decision, not luck. A corner is also a strong opening, because it sets traps, but the center wins the line count.",
         "visual": b_center},
        {"head": "Verify the center’s count",
         "body": "Check the center’s 4 lines yourself: its row, its column, and BOTH diagonals all pass through it. A corner only catches one row, one column, and one diagonal — three lines, one fewer.",
         "visual": b_center},
        {"head": "Pro tip: count before you move",
         "body": "Pro tip: in any game, rank moves by counting the future options each one keeps open. More open lines means more ways to threaten. Great players are quietly doing combinatorics every turn.",
         "visual": b_center},
        {"head": "Trap: edges feel safe",
         "body": "Trap: grabbing an edge square because it “looks central enough.” Edges touch just 2 winning lines — the weakest cells on the board. Feelings lie; counts don’t. Corners beat edges every time.",
         "visual": b_center},
        {"head": "Solved games",
         "body": "Tic-tac-toe is fully “solved”: with perfect play by both sides, every game ends in a draw. You can prove it by checking every line of play, and there are only 255,168 possible games — counting, at heroic scale.",
         "visual": b_center},
    ]
    LEARNED = "Counting OPTIONS helps you pick the smartest move."
