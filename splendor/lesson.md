# Splendor: the lesson

Edition: the current Splendor (Space Cowboys, 2024 revised box, 2 to 4 players), base game only.

Sources
- Rulebook, English, from the publisher, read in full: https://cdn.svc.asmodee.net/production-spacecowboys/uploads/2025/10/SCSPL01EN_SPLENDOR_RULES_LIGHT.pdf (linked from https://www.spacecowboys.fr/splendor-english)
- Cross-check, the older box, on the publisher's server (German): https://cdn.svc.asmodee.net/production-unboxnowcom/uploads/sites/8/2022/11/5254753-003_rules_splendor_d.pdf
- No official FAQ was found. The publisher's tournament guide says the normal rules apply.

Box differences: older boxes have different pictures, say "tokens" or "chips" for the pieces, and have no first player marker. Every rule taught here is the same. The older rulebook adds that you can't turn a noble down, and doesn't mention sharing a win that is still tied. Splendor Duel, Marvel and Pokémon have their own rules.

## Facts for each player count

| Players | Gems of each color | Gold | Nobles |
|---|---|---|---|
| 2 | 4 | 5 | 3 |
| 3 | 5 | 5 | 4 |
| 4 | 7 | 5 | 5 |

90 cards: 40 with one dot, 30 with two, 20 with three.

## Topics (every mode covers each one, in this order)

| t | Rule |
|---|---|
| goal | Collect gems, spend them on cards. Cards score prestige points. Most points wins |
| fifteen | Reaching 15 points brings the last round |
| card | Cost, points, bonus |
| decks | Three decks shuffled separately, one dot at the bottom. Four cards face up beside each |
| nobles | One more than the number of players. Rest in the box |
| gems | 4, 5 or 7 of each color. Always all 5 gold |
| first | Youngest player takes the first player marker |
| acts | Exactly one of four actions a turn |
| three | Three gems, each a different color. Never gold |
| turns | Clockwise |
| two | Two of one color, only if the stack has 4 or more before taking |
| buy | Pay the cost to the supply. Card goes in front of you |
| fill | A new card from the same deck fills the gap |
| bonus | Each bonus takes one gem of that color off every later card, for good |
| pick | Practice: which gems can you take? |
| limit | More than 10 at the end of your turn: put back down to 10. Gold counts |
| discount | Pay only what your bonuses don't cover |
| reserve | Take a card into your hand, and one gold |
| hand | Or the top card of a deck, unseen. Three at most. Buying is the only way to be rid of one |
| gold | Gold pays for any color |
| noble | End of turn: enough bonuses (not gems) brings the noble, 3 points |
| noble2 | Not an action. One a turn |
| end | 15 points: play on until all have had the same number of turns |
| win | Most points. Tie: fewest cards bought. Still tied: share |

## Rules in four piles

- First turn: goal, card, setup, acts, three, two, buy.
- Most games: fill, bonus, discount, limit, reserve, gold, noble, end, win.
- Often played wrong: taking two from a stack of three; taking gold as a gem; using a bonus only once; paying nobles with gems; checking the limit in the middle of a turn; stopping the moment someone has 15; taking three when two are the same color.
- Reference only: fewer than three colors left, no gold left, a deck running out, several nobles at once, reserved cards at the end, discount bigger than the cost.

## The demo game

Fixed, and replayed by `check-game.mjs` for 2, 3 and 4 players. The cards are our own examples, not copies of real ones. You go first.

1. Take white, blue, black. The others take gems.
2. Take two green (the stack still has four or more at every player count). The others take gems.
3. Buy a card for 1 white, 1 blue, 2 green, 1 black. It has a red bonus. You have no gems left.
4. Jump ahead. Bonuses: 2 red, 1 blue, 1 green, 1 white. Gems: 2 white, 3 green, 1 red, 3 black (nine). The supply has three red and four blue at every player count, and at least one green and one gold. Take two blue: eleven, so one white goes back.
5. Next turn, buy a card for 3 blue, 2 red, 3 black. Bonuses cover 1 blue and 2 red, so pay 2 blue and 3 black.
6. Next turn, reserve a four-point card (6 blue, 3 green, 3 red), and take a gold.
7. Jump ahead: 9 points; bonuses 3 red, 4 blue, 2 green, 1 white, 1 black. Buy the reserved card for 1 blue, 1 green and 1 gold (gold stands in for a blue). 13 points. Its red bonus makes four red and four blue, so a noble comes: 16 points.
8. Everyone else has one more turn. Nobody passes 16.

## Scripts

The final words are in `index.html`: `SAY` for the narration, `TEXT` for the reading version. In Play along, these steps ask for a move, and everything else plays as in Auto.

| t | Move | Kind |
|---|---|---|
| three | Tap white, blue and black, in any order | guided |
| two | Tap the green stack | guided |
| buy | Tap the card | guided |
| pick | Two red, two blue, or blue, green and gold? | real choice |
| discount | Which of four cards can you buy? | real choice |
| reserve | Tap the four-point card | guided |
| gold | Tap your gold to pay for the missing blue | guided |

## Wrong answers

- Two red: Only three red are left. You need four in the stack to take two.
- Blue, green and gold: You can't take gold like that. You only get it when you reserve a card.
- Second miss: Leave out the gold. Then look for a stack with four.
- Five-white card: That needs five white. You only have one white gem, and one white bonus.
- Five-green card: Close, but you're one green short. You have three green gems, and one green bonus.
- Six-red card: That needs six red. You only have one red gem, and two red bonuses.
- Second miss: For each color, add your gems and your bonuses together.

## Text

One headline and at most one supporting line a step, with moves in the same places as Play along.

## Guide

Pieces: the five gems, gold, a card, the bonus, a noble. Then the player-count table, the four actions, and:
- Can I take two the same and one different? No.
- What if fewer than three colors are left? Take two, or even one.
- Can I take gold without reserving? No.
- No gold left? You can still reserve, but get no gold.
- When does the ten-gem limit count? At the end of your turn. Gold counts, cards don't.
- Do I use up a bonus? No.
- Can a card be free? Yes. You don't get change if your bonuses are worth more.
- Can I pay with gold when I have the gem? Yes.
- Can others buy my reserved card? No. Do reserved cards score, or cost me points, at the end? No, neither.
- Can I throw a reserved card away? No.
- Do gems count for nobles? No, only bonuses.
- Two nobles at once? Choose one. You may get the other on your next turn.
- Do we replace nobles? No.
- A deck ran out? Leave the gap.
- Must gems stay visible? Yes, and points too.
- Someone reached 15. Do we stop? Finish the round, so everyone has had the same number of turns.
- Our box looks different.

## Choices made without asking

- The example cards, their pictures and the nobles are ours, so players are told to read costs from their own cards.
- "Gems" is used for the rulebook's "Gem pieces", and "supply" for the stacks.
- Each color has its own shape, so gems can be told apart without color.
- Buying is taught before reserving, though the rulebook lists it last: reserving makes no sense until you know what buying is.

## Gemini's review (gemini-helium-xhigh)

It found no wrong rules, and confirmed the arithmetic.

| Suggestion | Taken | Why |
|---|---|---|
| Say "on your next turn" before buying and before the discount | Yes | Without it, take and buy sound like one turn |
| Say each bonus works on its own color | Yes | The first wording could mean any color |
| Say a gap is filled whenever a card leaves the table | Yes | Reserving leaves a gap too |
| Say you can put back any gem, not only the ones just taken | Yes | A common mistake |
| Tap the gold instead of the card in the gold step | Yes | The gold is the new idea there |
| Keep the limit and the noble as things you watch | Yes | One has a single follow-on, and the other happens by itself |
| Say nobles count bonuses, and that you keep your cards | Yes | |
| Keep blue at four for every player count | Yes | One recording instead of two |
| Don't say "only" about the gems with 4 players | Yes | You use them all |
| Name the gem and the bonus in the wrong-answer replies | Yes | Clearer by ear |
| Pin down what the others take, other nobles and final scores | Yes | `check-game.mjs` now checks them |
| Guide: looking at a card reserved from a deck, gold on any card, who goes last, older boxes | Yes | |
| Mention nobles in the first sentence | No | Nobody knows what a noble is yet |
| Say "face down" when reserving | No | The rulebook only says to keep it in your hand. Everyone saw a face-up card being taken |
| Narrate "if any gold is left", older boxes with no marker, one player finishing the round, two-and-one gems | No | Rare, or already clear from the action. They are in the guide |
| Say nobles can't be turned down | No | Only the older rulebook says so, and nobody would want to |
| Skip button for setup | No | The button and chapter bar already do this |
