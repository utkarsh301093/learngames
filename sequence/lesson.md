# Sequence: the lesson

Edition: classic Sequence (Jax, now Goliath). The user's box is Goliath's blue "Sequence Classic, five-in-a-row fun for everyone". Its own rule sheet was not found online; the classic rules below are the same game.

Sources
- Rulebook: https://cdn.shopify.com/s/files/1/1144/4282/files/Sequence_Game_Instructions_PDF.pdf (read in full)
- Cross-check: https://www.geekyhobbies.com/sequence-board-game-rules-and-instructions-for-how-to-play/ (also a photo of the real board)
- Board layout: https://github.com/boopathi/sequence and https://github.com/mohdmohsinali16/sequence-the-board-game are the same board (one is turned a quarter), and match the visible parts of the photo. A third project uses another edition's board, so layouts do differ; no rule depends on it.

## Facts for each player count (rulebook)

| Players | Sides | Cards each | Sequences to win |
|---|---|---|---|
| 2 | 2 players | 7 | 2 |
| 3 | 3 players | 6 | 1 |
| 4 | 2 teams of 2 | 6 | 2 |
| 6 | 2 teams of 3 (or 3 teams of 2) | 5 | 2 (or 1 with 3 teams) |
| 8 | 2 teams of 4 | 4 | 2 |
| 9 | 3 teams of 3 | 4 | 1 |
| 10 | 2 teams of 5 | 3 | 2 |
| 12 | 2 teams of 6, 3 teams of 4 | 3 | 2, or 1 |

5, 7 and 11 can't play. Two sides use blue and green chips; red is only for a third side.
The tutorial offers 2, 3, 4, 6 and 8. The guide has the full table.

## Topics (every mode covers each one, in this order)

| t | Rule |
|---|---|
| goal | Five of your chips in a row is a sequence: across, down or diagonal |
| need | How many sequences win, for this player count |
| board | Every card is on the board twice. Jacks aren't on it at all |
| corner | Corners are free for everyone: four chips plus a corner make a sequence. Never put a chip on one |
| teams (4+) | Two teams, one color each, teammates never side by side |
| chips | Which colors to use |
| deal | Take out any Jokers, shuffle everything together, deal; keep yours hidden |
| talk (4+) | Own hand each; no advice to teammates |
| pile | Rest face down; player left of the dealer starts |
| play | Play a card face up on your own discard pile |
| place | Chip on either open matching space |
| draw | Draw to end the turn; clockwise |
| forget | Once the next player has moved and drawn, you can't draw that card, and play on with one fewer |
| dead | Both spaces covered: at the start of your turn, you can say so, discard it and draw a new card, then take your turn. One a turn |
| jacks | Two kinds: count the eyes on one face. One eye (Spades, Hearts) removes. Two eyes (Diamonds, Clubs) is wild |
| one | One-eyed removes one opponent's chip. No chip placed that turn. Still draw |
| safe (not 3) | Chips in a finished sequence can't be removed |
| two | Two-eyed is wild: chip on any open space |
| share (not 3) | Second sequence may reuse one space of the first, not more. Six in a row is still one |
| end | First to the number needed wins |

With 3 sides one sequence ends the game, so "safe" and "share" can never come up. They are left out for 3 players and kept in the guide.

## Rules in four piles

- First turn: goal, need, board, chips, deal, pile, play, place, draw, teams, talk.
- Most games: corner, dead, jacks, one, two, share, end.
- Often played wrong: which Jack does what; placing a chip after a one-eyed Jack; breaking a finished sequence; putting a chip on a corner; forgetting to draw; swapping several dead cards; sharing two or more spaces; counting 3 sides as needing two.
- Reference only: draw pile runs out (shuffle all discards), penalty for coaching (each teammate discards a card), nine in a line, jokers, who deals (lowest card, Aces high), 9 to 12 players.

## The demo game

You are blue and go first, so the dealer sits on your right. 24 turns pass before the jump ahead lands, which is a whole number of rounds for 2, 3, 4, 6 and 8 players, so one position is legal for all of them.
At that point:
- Green has four in a row and needs the Ace of Clubs to finish. With two sides, green also has a finished sequence along the bottom edge, made from a corner.
- Blue has 7♣ 6♥ 5♥ 4♥ in a row and needs the Ace of Hearts. That same space also belongs to a column (6♦ 2♣ A♥ K♥ Q♥), so it is shared by the second sequence.
- 8♥ is dead. (Until the draw pile is reshuffled, there are only two of each card, so a dead card can only happen after a two-eyed Jack covered one of its spaces. Green played one.)

`check-game.mjs` replays the game for every player count and checks turn order, matching spaces, copies of each card and unplanned sequences.

## Play along (ask / move / reply)

Everything not listed plays as in Auto.

| t | Ask | Move | Reply |
|---|---|---|---|
| play | On your turn, play a card face up, onto your own discard pile. Try it. Tap the 5 of Clubs. | tap card | none |
| place | Now put a chip on a matching space. There are two. Tap the one you want. | either space | You can use any matching space that's still open. |
| draw | To end your turn, draw a card. Tap the draw pile. | tap pile | Then the next player goes, clockwise. |
| one | Sam needs one more chip here to finish a sequence. A one-eyed Jack takes an opponent's chip off the board. Tap your one-eyed Jack. | tap J♠ | none |
| safe / one | (Two sides: Chips in a finished sequence are safe.) Which chip will you take, to break up the line of four? | real choice: any of the four | That's your whole turn. You don't place a chip, but you still draw a card. |
| two | Now you need just one chip here, on the Ace of Hearts. But you don't have that card. Which card can you play instead? | real choice: J♦ | Yes. A two-eyed Jack is wild. Put a chip on any open space. (The chip goes in by itself.) |
| share | Your second sequence can share one space with your first. You've played the Queen of Hearts. Which space finishes the line? | real choice of two | That's your second sequence. |

## Wrong answers

- Locked green chip: "That chip is in a finished sequence, so it's safe. Try another."
- Your own chip: "That one's yours. Take one of Sam's."
- Another opponent's chip: "You could take that one, but the line of four would still be there. Try another."
- Second miss: "Look for the four green chips in a row."
- One-eyed Jack for the gap: "A one-eyed Jack takes a chip away. It can't add one. Try another."
- Ordinary card for the gap: "That card only goes on its own two spaces. Try another."
- Second miss: "Look for the Jack with two eyes on each face."
- Other Queen of Hearts space: "You could go there, but it wouldn't finish your line. Try the other one."

## Auto

Same topics. Its lines are in `SAY` in index.html. The only stop is for the table to set up its own board.

## Text

One headline and one supporting line a step, tapping at the same places as Play along.

## Guide

Pieces: ordinary card, dead card, one-eyed Jack, two-eyed Jack, corner, finished sequence. Then the player table, then:
- Can I put a chip on a corner? No. It already counts for everyone.
- Can two sides use the same corner? Yes.
- After a one-eyed Jack, can I use the empty space? Not this turn. It's open to anyone from the next turn.
- Can I take a chip from a finished sequence? No.
- Can my two sequences share spaces? One space only. Six to eight in a line is still one sequence. Nine is two.
- I forgot to draw. Too late once the next player has moved and drawn.
- Do I have to swap a dead card? No, you may keep it.
- The draw pile is empty. Shuffle all discard piles into a new one.
- What if a teammate gives advice? Each player on that team discards a card of their choice, and doesn't replace it.
- Can five or seven play? No. It has to divide into two or three equal sides.

## Gemini's review (gemini-helium-xhigh)

| Suggestion | Taken | Why |
|---|---|---|
| Real Jacks have a face at each end, so say "eyes on one face" | Yes | A beginner counting the whole card would misread every Jack |
| Pair each kind of Jack with its job when first named | Yes | |
| Say never put a chip on a corner, beside the corner rule | Yes | It is in the "often played wrong" pile |
| Six in a row is still one sequence | Yes, one line | The likeliest wrong claim once sharing is explained |
| Say the cost of not drawing: one fewer card | Yes | Matches the rulebook |
| Take out Jokers and shuffle everything together, in setup | Yes | The rulebook says Jokers aren't used |
| The coaching penalty card isn't replaced | Yes | The rulebook says forfeit |
| Dead cards without a Jack are possible after a reshuffle | Yes | Correct; note only |
| Swapping a dead card is optional | Yes | The rulebook says "may" |
| Don't make the dead card a tap | Yes | It only repeated tapping a card |
| Don't ask for the wild Jack's chip as a second tap | Yes | The choice of card is the lesson |
| Offer 3 teams of 2 for 6 players as a choice | No | One more question before starting. The setup list and guide mention it |
| Play the one-eyed Jack automatically | No | It is a key move, and the user asked to use each kind of Jack |
| Drop the tap on the last space | No | Picking the useful one of two spaces is the decision made every turn |
