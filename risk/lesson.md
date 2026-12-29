# Risk: lesson plan

**Edition taught:** the current classic box, Hasbro B7404 (rules © 2015, file reprinted 2023, code 0323B7404IN13). 2 to 5 players.
**Version taught:** Secret Mission Risk for 3 to 5 players, because the rulebook puts it first and recommends reading it first. With 2 players, the rulebook's own 2-player game with a neutral army. Classic (conquer all 42 territories) and Capital are in the guide only.

## Sources
- Official rulebook, read in full: https://instructions.hasbro.com/en-us/instruction/risk-game (same PDF as https://consumercare.hasbro.com/api/download/B7404_en-us). Its FAQ is on page 15.
- Not in the rulebook text, because it is printed on the board: continent bonuses (Asia 7, North America 5, Europe 5, Africa 3, South America 2, Australia 2). Taken from a second source: https://lehi-innovation.github.io/boardgame-rules/rules/risk/. The lesson tells players to read the number on their board.
- Mission types and the "your own army" case: Risk FAQ v5.61, https://www.kent.ac.uk/ims/personal/odl/riskfaq.htm. These cards vary by printing, so the guide says to follow the card.

## Rules by pile
- **First turn:** goal, setup, three parts of a turn, 1 troop per 3 territories (at least 3), where you can attack, up to 3 red dice and 2 blue, highest pairs, ties to the defender, leave 1 behind, moving in, one card a turn, one maneuver.
- **Later:** continent bonus at the start of your turn, Cavalry and Artillery, card sets and rising value, +2 on a pictured territory, must trade at 5 or more, eliminating a player, winning by mission.
- **Often wrong:** ties go to the defender, not a re-roll. The continent bonus arrives at the start of your next turn, not when you take it. One card a turn, however many you capture. The maneuver can go through a whole chain (older boxes: next door only). The set value counts everyone's sets.
- **Reference only:** Classic, Capital, running out of pieces, mission cards for your own army, 6+ cards after an elimination in detail.

## The example game (fixed; `check` in `index.html` logs `ILLEGAL MOVE`)
You are green, Sam black, Mia yellow, Leo blue, Ana red. With 2 players, yellow is the neutral army. Sam sits on your left.

| | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Starting Infantry each | 40 | 35 | 30 | 25 |
| Your territories | 14 | 14 | 11 | 9 |
| New troops, turn 1 | 4 | 4 | 3 | 3 |
| Turn 2 (one more territory, +2 for South America) | 5+2 | 5+2 | 4+2 | 3+2 |

Start near South America: you have Venezuela 5, Peru 2, Argentina 3. Mia has Brazil 3. Sam has Central America 2, North Africa 5.
1. All new troops go on Venezuela (9 or 8).
2. Venezuela attacks Brazil. Red 6 4 2, blue 5 4. 6 beats 5, and 4 ties 4, so each side loses 1. Brazil 2.
3. Again. Red 6 5 1, blue 3 2. Brazil loses 2 and is captured. The 3 attackers stay, and 1 more moves in. Brazil 4.
4. Take one territory card (Japan, Cavalry). Maneuver 2 from Argentina to Venezuela or Brazil (both are borders, both accepted).
5. Sam places troops on North Africa and attacks Brazil. Red 5 3 1, your blue 5 2. The tie saves you; 3 beats 2. Each side loses 1. Sam stops.
6. Your second turn: territories plus South America's 2.
7. "A few turns later": cards Brazil (Infantry), Japan and Iceland (Cavalry), Ural (Artillery). Leave out either Cavalry. First set of the game: 4 troops, and 2 more on Brazil.
8. "Near the end": Central America is Mia's last territory (with 2 players, Sam's). Red 5 4 2, blue 3. She is out. You take her 2 cards, show the mission "destroy the yellow army", and win.

## Topics
goal, map, armies (with 1/5/10), missions, deal, place, first | turn, count, reinforce | target, troops, compare, again, capture, enough (attack as often as you like, or not at all), card | maneuver, pass, defense | continent | sets, value, picture, five | eliminate, win

Chapters: Goal, Set up, Troops, Attack, Maneuver, Bonus, Cards, End.

## Play along moves (ask / move / reply)
| Topic | Ask | Move | Reply |
|---|---|---|---|
| reinforce | Venezuela borders the enemy, so put them all there. Tap Venezuela. | troops land | Now it's strong enough to attack. |
| target (real choice) | Brazil is all you need to control South America... choose which to attack from Venezuela | Brazil | You can attack across a border or a sea-line. |
| troops | Tap the red dice | rolls both colors | none: next line explains pairing |
| compare (real choice) | Who loses troops? 3 buttons | Each loses 1 | 6 beats 5, so Brazil loses one. 4 against 4 is a tie, and the defender wins ties. |
| card | Tap the deck | card to hand | One card, however many you captured. |
| maneuver (real choice) | Argentina is safe. Which would you strengthen? | Venezuela or Brazil | one reply each |
| defense (real choice) | Brazil has 4 or more troops. How many blue dice can you roll, at most? 1, 2 or 4 | 2, then both roll | Fives tie, so Sam loses one. Three beats two, so you lose one too. |
| sets (real choice) | Four cards. Which can you leave out? | either Cavalry | That leaves one of each, which is a set. |

Wrong answers: Central America "Venezuela can reach it, but it isn't part of South America." North Africa "It isn't connected to Venezuela. Its sea-line goes to Brazil." Peru "That's your own territory." Hint: "Look for the last territory in South America that isn't yours." / Brazil loses 2 "Only one red die is higher." You lose 2 "Your 6 beats their 5." Hint "Compare 6 with 5, then 4 with 4. The defender wins ties." / Peru (maneuver) "Peru has no enemies next door either." / Infantry or Artillery "Then you'd have two Cavalry and one other, which isn't a set." Hint "Leave out a design you have twice."

Auto is the same lesson without the questions. Text: a short headline and one support line for each topic, with the same moves.

## Choices made without asking
- Secret Mission rather than world domination (shorter, first in the book). The guide explains how Classic differs.
- The rulebook doesn't say who goes first with 2 players. The lesson uses its Secret Mission rule: highest roll.
- The demo mission is "destroy the yellow army", the kind the rulebook itself describes.

## Gemini's review (gemini-helium-xhigh, 2026-12-23)
| Suggestion | Taken? | Why |
|---|---|---|
| 2 players need their own ending | Yes | No missions with 2. The ending has its own line |
| Teach the 2-player setup and neutral army | Yes | Own setup lines; the other player rolls for neutral troops |
| Wild cards out for the deal, back in after; unused army missions out | Yes | Setup steps people get wrong |
| 4 players get 10 or 11 territories, 5 get 8 or 9 | Yes | Said in the lesson |
| Place Infantry 1 at a time, mostly on borders | Yes | An early choice that matters |
| Need 2 troops to attack; attacker picks dice first | Yes | In the dice line and guide |
| Say attacking is optional and you can stop | Yes | "enough" step |
| All three kinds of set, and the real values | Yes | Shown on the table |
| Trade straight away at 6+ after an elimination | Yes | In the elimination line |
| Explain Cavalry and Artillery during setup | Yes | Moved from the Bonus chapter |
| Say clockwise; explain sea-lines on the map, including Alaska to Kamchatka | Yes | Said when first shown |
| Trace the maneuver through the chain | Yes | Troops travel through Peru |
| Hints that don't rely on color | Yes | "South America" instead of "orange" |
| Move the older-box note to the guide | Yes | It confuses first-timers |
| Turn "tap the blue dice" into a question | Yes | How many dice is a real decision |
| Cut the mission card tap | Yes | It taught nothing |
| Cut the draw-a-card tap | No | It is one of the moves people forget to make |
| More questions: red dice, troops to move in, bonus timing | No | The narration has just given each answer, and there are four real choices already |
| Compare small and large continents | Briefly | One line in the Bonus chapter. More would be strategy |
| "At least as many move in as dice rolled" | Reworded | This rulebook says the surviving attackers must stay, so the lesson says that |

## Not checked
- The lettering on the live page (the test browser wasn't signed in). The app's preview used a fallback font.
- Listening to the voice, a real phone, and real beginners.
- East Africa and the Middle East: the map shows no sea-line between them, because the rulebook's picture of the board was too small to tell. Some editions connect them. The lesson never plays there.
