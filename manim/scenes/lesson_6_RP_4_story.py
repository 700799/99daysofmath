"""Story: Alan Turing's Secret Codes. Aligned to 6.RP-4 (Part-to-part vs part-to-whole).

Math: Letter frequencies — E is ~13% of English text. Enigma hid those counts, so Turing's team
guessed words and counted matches between lined-up messages.
"""
from _helpers import StoryDeck
import story_visuals as SV
from _story_util import place_right


class Lesson6RP4Story(StoryDeck):
    TITLE = "Story: Turing's secret codes"
    DOMAIN = "6.RP"
    SUBTITLE = "How counting letters helped win World War II."

    def b_enigma(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("ENIGMA\nMACHINE", font_size=36, color=pal["accent"], weight="BOLD"))

    def b_letters(self, scene, pal, mascot):
        return place_right(scene, SV.letter_freq(), scale=0.95)

    def b_match(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("Line up two messages.\nCount the matches.", font_size=30, color=pal["accent"], weight="BOLD"))

    def b_win(self, scene, pal, mascot):
        from manim import Text
        return place_right(scene, Text("Cracked.", font_size=42, color=pal["answer"], weight="BOLD"))

    BEATS = [
        {"head": "Unbreakable code",
         "body": "In World War II, Germany scrambled its military messages with a machine called Enigma. With billions of possible settings that changed daily, everyone believed the code was completely unbreakable.",
         "visual": b_enigma},
        {"head": "Frequency trick",
         "body": "Language leaves fingerprints: in ordinary English text the letter E appears about 13% of the time, T about 9%, A about 8%. Every language has its own stable ratios. In a simple code that swaps letters, counting gives the secret away.",
         "visual": b_letters},
        {"head": "Pattern hunting",
         "body": "Enigma was built to hide those counts, so Alan Turing and the team at Bletchley Park went further. They guessed likely words, built machines to test settings, and counted how often letters matched when two messages were lined up.",
         "visual": b_match},
        {"head": "History changed",
         "body": "Cracking Enigma may have shortened the war by about two years, some historians estimate. Clever guessing, fast machines, and comparing RATIOS saved a great many lives.",
         "visual": b_win},
        {"head": "Try frequency counting",
         "body": "Test the fingerprint yourself: take any paragraph and tally its letters. In 100 letters you’ll find roughly 13 Es but only 1 or 2 Zs. Even short texts echo the language-wide ratios.",
         "visual": b_win},
        {"head": "Pro tip: big samples, steady ratios",
         "body": "Pro tip: ratios stabilize as samples grow. Ten letters might fool you, but a thousand letters almost never lie. When using data, more observations mean the pattern you see is the pattern that’s real.",
         "visual": b_win},
        {"head": "Trap: tiny samples",
         "body": "Trap: trusting a ratio from a tiny sample. The word “fizz” is 50% Z — but English isn’t! Codebreakers needed long messages for the frequencies to emerge. Small data makes loud, wrong claims.",
         "visual": b_win},
        {"head": "Statistics still guard secrets",
         "body": "Modern cybersecurity uses the same idea: computers detect spam, fraud, and hacked accounts by spotting when letter and number patterns drift from expected ratios. Statistical fingerprints never went out of style.",
         "visual": b_win},
    ]
    LEARNED = "A ratio (E : everything else) is a powerful clue, even in spy stuff."
