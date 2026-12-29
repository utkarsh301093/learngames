# Dixit: lesson plan

## Edition and sources
- **Edition taught:** current base game, Libellud "refresh" rulebook, credits dated 2021. 3 to 8 players, 84 cards, 8 voting dials, 8 rabbits, one board.
- Rulebook: https://cdn.svc.asmodee.net/production-libellud/uploads/2022/03/DIXIT_REFRESH_RULES_US-UK-AU_BD.pdf (read in full)
- Cross-check: Dixit Odyssey rulebook, credits dated 2023: https://cdn.svc.asmodee.net/production-libellud/uploads/2024/04/ODYSSEY_REFRESH_RULES_EN.pdf (same round; two votes each, up to 12 players)
- No separate official FAQ was found.
- **Other boxes:** some older boxes seat 6 and vote with numbered tokens instead of dials. Some rule versions play until the draw pile runs out instead of to 30 (reported by Wikipedia, not checked in an old rulebook). Odyssey has two votes each, with its own scoring. The guide tells people to follow their own booklet.

## Kind of game
Everyone acts in one shared round, so the lesson teaches a round, then a second one with the learner as storyteller. There is hidden information, so the screen says "Your hand" and other hands show card backs.

## Checked rules
| Topic (`t`) | Rule |
|---|---|
| goal | One player is the storyteller. They choose a card secretly and give a clue |
| goal2 | Everyone else adds a card; the cards are mixed; find the storyteller's |
| goal3 | Points for finding it and for votes on your own card. Most points wins |
| rabbit | Each player takes a rabbit and the voting dial in the same colour. Rabbits start on the start space |
| deal | Shuffle all 84. Deal 6 each, face down (7 each with 3 players). The rest is the draw pile |
| ready | The table sets up for real |
| first | The first storyteller is whoever thinks of a clue first |
| clue | Storyteller picks a card, keeps it hidden, says a clue |
| pick | Everyone else picks the card that fits best (2 cards each with 3 players) |
| pass | Given secretly, face down, to the storyteller, who shuffles in their own |
| lay | Laid face up beside the numbered spaces |
| vote | Everyone but the storyteller secretly turns their dial to a card's number. Never for your own card |
| reveal | All dials shown together, then put on the cards |
| who | The storyteller shows which card was theirs |
| some | Some found it, not all: storyteller 3, each finder 3, the others 0 |
| allnone | Everyone or nobody found it: storyteller 0, all others 2 (bonus still applies) |
| bonus | Every player except the storyteller: +1 for each vote on their own card |
| move | Rabbits move one space per point |
| refill | Used cards go to the discard pile. Draw back up to 6 (7 with 3 players). If the draw pile runs out, shuffle the discard pile into it |
| left | The player on the storyteller's left is next |
| any | A clue can be a word, a sentence, a quote, a song, a sound or a mime |
| tell | Not too easy, not too hard: at least one finds it, but not all |
| play2, score2 | A whole second round, scored by the learner |
| end | Someone has 30 or more at the end of a round: game over, most points wins, ties share |

**The four piles.** First turn: rabbit to refill. Later: left, any, end. Often played wrong: the storyteller scoring when everyone finds the card; voting for your own card; the storyteller voting; bonus points being only for people who found the card. Reference only: Odyssey and older boxes.

With 3 players nobody can get more than one bonus point a round: only one other person could vote for their card.

## The example game
Seats go clockwise from You; the last seat, on your right, is always Mia. She is the first storyteller, so You are next. Nothing is random.
- **Round 1.** Mia's clue: "Time flies". Her card (a balloon holding up an hourglass) is always number 3; yours is number 2 (and 5 with 3 players).
- Your hand: tree of clocks*, dandelion of umbrellas*, book turning into birds*, moon in a birdcage, boat in a teacup, sleeping mountain (+ fish in a light bulb with 3 players). * fits the clue.
- With 4 or more, Sam finds the card and Leo votes for yours, so the result is always "some, not all" whatever you vote. With 3, Sam does the opposite of you, which keeps it "some, not all".
- You score 4 if you found it (3 + 1). If not, 1 with 4 or more players, 0 with 3.
- **Round 2.** You are the storyteller with the moon in a birdcage, always number 4. Sam finds it, Leo (or Mia with 3) doesn't, so you score 3.
- **5 to 8 players.** Ana votes for Sam's card, Max finds it, Zoe votes for Leo's, Kai for Sam's. In round 2, the votes are fixed in `VOTES2` in `index.html`.
- **End.** Later on, Sam reaches 30 in a round, but you finish that round on 31 and win.

## Play along (ask / move / reply)
1. **Pick a card for "Time flies".** Ask: pick the card that fits best, so people vote for it. Reply: "That fits well. Somebody might think it's Mia's." With 3 players, a second pick.
   - Cage, teacup, mountain, bulb: "You're allowed to play any card, but few people would believe this one is Time flies. Try another."
   - Hint: "Look for a clock, or for something flying away."
2. **Vote.** Ask: which card is Mia's? Every card but your own is accepted, and the scoring follows from it.
   - Own card: "That's your own card. You can't vote for it. Try another."
3. **Choose a clue for the moon in a birdcage.** Right: "Missing home" or "A big secret".
   - "The moon in a cage": "That describes the picture, so everyone would find it, and you'd get nothing. Try another."
   - "My uncle's garage": "Only you know what that means. If nobody finds your card, you get nothing. Try another."
   - Hint: "Look for a feeling or an idea, that some people will connect to this picture."
4. **Score your round.** 0, 2 or 3 points? Right: 3.
   - 0: "You'd only get nothing if everyone found your card, or nobody did. Try again."
   - 2: "Two points are for the other players, when everyone or nobody finds the card. Try again."
   - Hint: "Some found it, but not all. So you get the same as the players who found it."

## Auto
Same topics and moves, no taps. The narrator plays the tree of clocks, votes for number 3, explains why two clues fail, and says "Missing home". One stop, for the table to set up.

## Text
One short headline and at most one line under it. The same four moves as Play along.

## Guide
Pieces: Dixit card, rabbit, voting dial, board. A scoring table. Questions: voting for your own card; does the storyteller vote; do I get bonus points if I guessed wrong; what clues are allowed; can the clue describe the picture; 3 players; draw pile runs out; two people reach 30; who goes first; older boxes and Odyssey.

## Choices made without asking
- Every picture is an original drawing. None copies a Dixit card.
- The points are called "points"; the box draws them as small clouds, which the guide mentions.
- The code, not this file, holds the final wording: see `SAY` and `TEXT` in `index.html`.

## Gemini's review (gemini-helium-xhigh)
| Suggestion | Taken? | Why |
|---|---|---|
| Teach "all or nobody" before the bonus, act it out, and say the others get 2 | Yes | It is the rule people get wrong most, and it was only being told |
| Drop the "move your rabbit" tap | Yes | The number was already given, so the tap taught nothing |
| Also quiz the round 1 score | No | Round 2 already asks for a score; two quizzes slow a light game |
| Say "either of your two cards" with 3 players, and play two in Auto | Yes | Correct |
| Remove the 3-player bonus question | Yes | Only one other person can vote for your card, so it can't come up |
| Mention shuffling the discard pile back in | Yes | With 7 or 8 players the pile can run out before 30 |
| Introduce the board, and say which numbers are used | Partly | One line each inside existing steps, not a new step |
| Teach turning the dial to the card's number | Yes | Links the tap to the real piece |
| Show whose card is whose, and shuffle well | Yes | Needed to give the bonus points |
| "Keep a straight face", "no extra hints" | No | Good manners, but not in the rulebook |
| Don't stop scoring when someone touches 30 | Yes | The example now shows it |
| "First storyteller" needs a bridge to what a good clue is | No | It would add a line about something taught two minutes later |
| Extra guide questions | Yes | They are the likely arguments |
