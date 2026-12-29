# Phase 10: lesson plan

## Sources and edition
- **Main source:** Mattel's English sheet W4729 (2018, part W4729-0970), the current standard card game: https://service.mattel.com//instruction_sheets/W4729-Eng.pdf (GKD74 and the FFY05 sheet carry the same text).
- **Compared with:** Mattel W5800 (2012): https://service.mattel.com//instruction_sheets/W5800-Eng.pdf and the 40th Anniversary sheet HHR41 (2021): https://service.mattel.com//instruction_sheets/HHR41-Eng.pdf
- No separate official FAQ was found.
- 2 to 6 players. 108 playing cards (1 to 12 twice in blue, green, red and yellow, 8 Wilds, 4 Skips) plus 2 Phase Reference cards.

| Rule | Standard (2018), used here | 2012 box | 40th Anniversary (2021) |
|---|---|---|---|
| Skip limit | Can't be played on the same player two turns in a row; they must have a normal turn first | Only one against each player per time around the table | Can't be played on someone who still has a Skip in front of them |
| Playing a Skip | Goes on the discard pile; choose who loses a turn | Same | Goes in front of the player, who moves it to the discard pile instead of taking a turn |
| Keeping track | 2 shared reference cards | Reference cards | A board and pointer each |
| Colors | Blue, green, red, yellow | Same | Orange instead of blue |
| Name for a round | Round | Hand | Round |

## Rules in four piles
**Needed for the first turn:** goal; set; run; Phases in order, all start on 1; deal 10; piles; left of dealer starts; draw 1 from either pile; discard 1; need the whole Phase in hand.

**Needed later in most games:** Wild; laying down; one Phase a round; credit straight away; hitting; Skip; going out; scoring; repeating a missed Phase; winning and the points tiebreak.

**Often played wrong:**
- Laying down half a Phase and finishing it later. You need all of it in your hand.
- Thinking you have to win the round to move on. Laying the Phase down is enough.
- Hitting before your own Phase is down, or on somebody else's turn.
- Everyone moving on together. If you missed your Phase, you repeat it.
- Taking a Skip from the discard pile, or using one in a Phase.
- Taking a Wild back by swapping in the real card.
- Working on two Phases in one round.

**Reference only (guide):** Wild or Skip turned up at the start; all but one card can be Wild; both sets the same number; laying down more than you need; last-card hit; ties for Phase 10; the two official shorter games; box differences.

## Topics (every mode covers these, in this order)
| Chapter | Topic | Rule |
|---|---|---|
| Goal | goal | First to complete all 10 Phases wins |
| Goal | set | Set: same number, any colors |
| Goal | run | Run: 4 or more in number order, any colors |
| Goal | phases | The ten Phases, in order; all start on Phase 1; Phase 8 is 7 of one color |
| Set up | deal | Shuffle, deal 10 each, keep them hidden |
| Set up | pile | Draw pile, first discard, Phase cards in view |
| Set up | first ready | Left of the dealer starts; clockwise |
| Turns | turn | Draw 1; Phase if you can; hit if you can; discard 1 |
| Turns | draw | From either pile |
| Turns | discard | Needs the whole Phase first; end by discarding 1 |
| Turns | next | Next player, clockwise |
| Phases | wild | Any number or any color |
| Phases | lay | Lay the whole Phase down, face up |
| Phases | credit | Done, even if someone else wins the round; one Phase a round; a Wild stays where it was played |
| Phases | hit | Once yours is down, add cards that fit to any Phase, on your turn |
| Phases | runs | Runs grow at either end; Wilds hit too |
| Phases | skip | Discard it, choose who loses a turn; even before your Phase is down; never in a Phase, never picked up, not the same player twice in a row |
| Scoring | out | Get rid of every card: the round ends for everyone |
| Scoring | score | Going out scores 0. Cards left in hand: 1 to 9: 5. 10 to 12: 10. Skip: 15. Wild: 25. Points are bad |
| Scoring | again | Phase down: next Phase. If not: same Phase. Deal passes left |
| Scoring | win | First to complete Phase 10; same round: fewest points |

## The example game (fixed, not random; `check-game.mjs` proves it legal for 2 to 6 players)
Everyone is on Phase 1 (2 sets of 3). The last player deals, so you start. First discard: green 7.

You are dealt 7 7, 4 4, 10, 3, 6, 11, 12 and a Skip.

| Turn | You | Sam | Mia (3+) | Leo (4+) | Ana (5+) | Ben (6) |
|---|---|---|---|---|---|---|
| 1 | take the 7, discard 12 | draw, discard 9 | draw, discard 8 | draw, discard 12 | draw, discard 12 | draw, discard 2 |
| 2 | draw a Wild; lay 7 7 7 and 4 4 Wild; discard 11 | lay 10 10 10 and 3 3 3; discard 2 | draw, discard 6 | draw, discard 11 | draw, discard 11 | take the 11; lay 9 9 Wild and 11 11 11; discard 5 |
| 3 | draw a 10; hit Sam's sets with 10 10 3; Skip Sam | skipped | discard 2 | lay 2 2 2 and 5 5 5; discard 12 | discard 12 | discard 6 |
| 4 | draw a 7; hit your own 7s with it; discard the 6 and go out | | | | | |

Left in hands: Sam 20, Mia 90, Leo 20, Ana 55, Ben 20. Mia and Ana didn't finish Phase 1, so they repeat it.

## Play along (ask / move / reply)
Everything not listed plays as in Auto.
1. **draw**. "You can draw from either pile. You have two sevens, and there's a seven on the discard pile. Tap the seven, to take it."
2. **discard**. "You need the whole Phase in your hand before you can lay it down. So for now, end your turn by discarding a card you don't need. Tap the twelve." Reply: "High cards cost more points if you're stuck with them, so they're good ones to lose."
3. **wild**. "It's back to you. The discard pile doesn't help this time, so tap the draw pile." Reply: "It's a Wild. A Wild can be any number, or any color."
4. **lay, a real choice.** "You need two sets of three. You have three sevens, and two fours. Which card finishes the second set?" Not highlighted.
   - Skip: "A Skip can never be part of a Phase."
   - A 7: "That one's already in your first set. Find a third card to go with your fours."
   - A 4: "You already have that four. Find one more card to go with the pair."
   - Any other number: "Every card in a set has the same number. That one isn't a four."
   - Second miss: "Look for the card that can be any number."
   - Wild: "Yes. The Wild is your third four. Now you have the whole Phase, so both sets go down, face up."
5. **hit, a real choice with three right cards, in any order.** "Sam has laid down tens and threes, and you've drawn another ten. Tap each card you can add to Sam's sets." Each right card moves as it is tapped.
   - Skip: "A Skip can't be added to a Phase. You'll use it in a moment."
   - 6: "Nobody has a set of sixes on the table."
   - Second miss: "Sam's sets are tens and threes. Look for those numbers."
   - Reply after the third: "That's called hitting. Hit as many times as you like, on your own turn, once your Phase is down."
6. **skip**. "This is a Skip. Discard it, to make someone lose their next turn. Sam only has four cards left, so skip Sam. Tap your Skip." Reply: Sam misses a turn, nobody can pick the Skip up, and you can't skip the same player twice in a row.
7. **out**. "You can hit your own Phase too. You've drawn a seven, so tap it, to add it to your sevens." Reply: "That leaves one card. Discard it, and you've gone out. That ends the round for everyone."

## Auto
Same topics told straight through, each move landing on its words. The only stop is for the table to set up its own game.

## Text
One screen per topic: a short headline and at most one supporting line. Same moves, same wrong answers.

## Guide
The turn in four steps; the ten Phases drawn out; every card with its count and points; and:
- Can I lay down part of a Phase? No, you need all of it in your hand.
- Do I have to win the round to move on? No. Your Phase counts as soon as it's down.
- I could do Phase 1 and 2. Can I? No, one Phase a round. A longer run still only counts as the Phase you're on.
- Can I hit on the turn I lay down? Yes.
- Can I hit before my Phase is down, or on someone else's turn? No.
- Can both sets be the same number? Yes, such as six 10s for Phase 1.
- Do colors matter? Only for Phase 8.
- How many Wilds can I use? As many as you like, with at least one numbered card.
- Can I take a Wild back out? No, it stays until the round ends.
- Can I pick up a Wild? Yes, if it's the first card turned up. The sheet doesn't rule on other times.
- Can I pick up a Skip? Never. If one starts the discard pile, the first player loses their first turn.
- Can we keep skipping the same person? No, they get a normal turn in between.
- Do I need a card left to discard to go out? No, hitting with your last card counts.
- Does a run go 11, 12, 1? No, it has to be in number order.
- Two people finish Phase 10 together and tie on points? They replay Phase 10; first out wins.
- The draw pile ran out. The sheet doesn't say. Agree first; most people shuffle the discards.
- Something shorter? Officially: agree on fewer Phases, or play ten rounds where everyone moves on each time and the lowest score wins.
- Different box? See the table above.

## Choices made
- Small shapes beside each number tell the colors apart without relying on color. Real cards don't have them, and the guide says so.
- Opponents' hands stay face down until scoring, because the screen shows the learner's own view.
- The points for later rounds in "win" are made up.

## Gemini's review (gemini-helium-xhigh, 2026-12-23)
Gemini found the example game legal. It didn't read Mattel's sheet, so I checked its rule points against it.

| Suggestion | Taken? | Why |
|---|---|---|
| Teach "not the same player twice in a row" with the Skip, not only in the guide | Yes | A common mistake, and with 2 players it comes up at once |
| "Nothing useful on the discard pile" isn't true with 3 or 4 players | Yes | Right: a 6 and an 11 matched cards in your hand. Changed what Mia and Leo discard, and the line |
| Teach that a Wild stays put, beside laying it down | Yes, in "credit" | Often played wrong |
| Say hitting needs your own Phase down, in the reply too | Yes | The rule beginners break most |
| Going out scores zero | Yes, in "score" | Makes the reason to hurry clear |
| Last tap: hit your own set with the 7, instead of discarding | Yes | The hit on your own Phase is new; a third discard isn't |
| "That one's already in a set" is wrong for a 4 | Yes, separate replies | |
| "Both sets go down", "it's back to you", tap wording | Yes | Clearer aloud |
| American spelling | Yes | Matches the box |
| Guide: leave the top discard when reshuffling; adding extras to your own Phase | Yes | Quick to look up |
| Skip as two taps, the Skip and then Sam | No | Only Sam would be right, so the second tap decides nothing |
| Drop or harden the Wild choice, as the Wild was just explained | No | The trap is the Skip in the same hand, and it's the first time they build a Phase |
| Say a Skip can't be drawn in "draw", sets run from 2 to 5, no 11-12-1, and Phase 8 hits | Guide only | Not needed yet at those moments |
| Picking the first dealer, keeping score on paper, taking the Phase cards out | First and last are in the set-up checklist; paper is in "score" | |
| Say what the chance of starting on a Wild or Skip is | No, just what to do (guide) | The odds don't help anyone play |
