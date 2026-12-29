# Clue (Cluedo): lesson plan

**Edition:** Clue, 2023 edition (Hasbro F6420), 2 to 6 players, the current standard box.
**Sources read in full:**
- [2023 rulebook, F6420](https://consumercare.hasbro.com/api/download/F6420_en-us), from the publisher
- [Classic rulebook, 00045](https://consumercare.hasbro.com/api/download/00045_en-us) (1986 to 2002), from the publisher, for comparison
- [2011 rulebook, 38712](https://www.buffalolib.org/sites/default/files/gaming-unplugged/inst/Clue%20Instructions.pdf), a library's copy, for comparison
- No official FAQ was found.

**Where older boxes differ** (guide only):
| | 2023 (taught) | Classic, to 2002 | 2011 |
|---|---|---|---|
| Players | 2 to 6 | 3 to 6 | 2 to 6 |
| Extra cards | 29 Clue cards, drawn on a magnifying glass | None | 13 red Bonus cards, optional |
| Who starts | Roll a die | The red character | Highest roll |
| Staying in a room | Allowed, if you make a suggestion | Must move, by dice or passage | Only if somebody moved you there |
| Where you can accuse | In any room | (not compared) | Center of the board |
| Leftover cards | Deal them all; uneven is fine | Same | Faceup beside the board |
| 2 players | 4 cards facedown in 4 rooms | No 2-player game | 4 cards facedown beside the board |

**Kind of game:** deduction with hidden cards and a board. So: say whose view it is (always yours), show the whole board and then zoom in for moves, and make the learner do the reasoning.

**Original example:** the mansion, floor plan, six characters, weapons, rooms and every drawing are made up for this lesson. No names, art or text from the box, except the words players need for the rules (Clue card, suggestion, accusation, secret passage). The lesson says so early, so nobody hunts for "Finch" in their box.

## Topics (every mode covers each one, in this order)
| t | Rule |
|---|---|
| goal | Be first to work out who, where, and with what |
| answer | One character, one weapon and one room are in the envelope. A card you see elsewhere can't be the answer |
| names | Our names are made up. Yours differ |
| tokens | All 6 tokens on their starting spaces, whatever the player count. Choose one each |
| weapons | Each weapon in a different room |
| deck | Shuffle the Clue cards (magnifying glass) and leave them facedown by the board |
| envelope | Shuffle characters, weapons, rooms separately. Top card of each into the envelope, unseen. Center of the board |
| deal | Shuffle the rest together, deal all. Uneven is fine. 2 players: 4 facedown in 4 rooms first |
| mark | Sheet and pen. Secretly cross off your own cards |
| ready | Set up your own table |
| first | Roll a die to see who starts. Turns go left |
| roll | Roll both dice, move up to the total |
| limits | No diagonals, no square twice in a turn, not through another token, doorways included |
| enter | Exact number not needed. Stop when you enter |
| peek | 2 players only: look at a facedown card in the room, cross it off, leave it there |
| suggest | A character, a weapon, and the room you're in |
| bring | Move that character and weapon into the room. They stay |
| ask | The player on your left must show one if they can. If not, the next player |
| show | One card, in secret, their choice if they have more. Then nobody else is asked |
| cross | Cross it off. Turn over |
| glass | Magnifying glass: counts as 1, draw one Clue card, read it out, do it, return it to the bottom |
| moved | A suggestion can move your token |
| reveal | You must show one, and choose which. Cards go back to your hand |
| turns | You don't see cards shown to others |
| stay | Already in a room: you can stay and suggest instead of moving |
| own | You can name cards you hold, to learn about the others |
| proof | Nobody shows: what that proves |
| narrow | Keep the known two, change the room |
| passage | Use a secret passage instead of rolling |
| last | The last suggestion |
| decide | Elimination gives the third card |
| accuse | Suggestion = question. Accusation = final answer, 1 per game, on your turn, from inside any room, naming any room |
| say | You can name any room, not just the one you're in |
| check | Look in the envelope secretly. All 3 right: you win |
| wrong | Put them back unseen. No more turns, but keep showing cards |
| nobody | Game goes on until somebody is right. If nobody is, the murderer gets away |

## Four piles
- **First turn:** goal, setup, move, suggest, ask, show, cross off.
- **Later in most games:** Clue cards, being moved, staying, secret passages, accusing.
- **Often played wrong:** suggesting a room you aren't in; everyone showing a card instead of only the first who can; showing more than one; needing an exact roll; removing unused characters; treating a suggestion as an accusation; leaving the game completely after a wrong accusation; saying what was in the envelope.
- **Reference only:** older boxes, teams, being blocked in, note-taking tricks.

## The example game (fixed; checked by `check-game.mjs`)
Characters: Finch, Vale, Moss, Lake, Thorne, Snow. Weapons: Oar, Trophy, Hammer, Umbrella, Shears, Poker. Rooms: Greenhouse, Gallery, Den, Cellar, Pantry, Laundry, Music Room, Theater, Workshop. Passages: Greenhouse–Workshop, Cellar–Music Room.
**Envelope: Thorne, Oar, Laundry.** Seats, clockwise: You (Finch), Sam (Lake), Mia (Vale), Leo (Moss), Zoe (Thorne), Kai (Snow).

| Players | You | Sam | Mia | Leo | Zoe | Kai |
|---|---|---|---|---|---|---|
| 2 | Finch, Theater, Trophy, Snow, Den, Poker, Vale | Shears, Greenhouse, Hammer, Moss, Gallery, Pantry, Music Room | | | | |
| 3 | Finch, Theater, Trophy, Snow, Den, Poker | Shears, Greenhouse, Vale, Pantry, Music Room, Umbrella | Hammer, Moss, Gallery, Cellar, Workshop, Lake | | | |
| 4 | Finch, Theater, Trophy, Snow, Den | Shears, Greenhouse, Vale, Pantry, Music Room | Hammer, Cellar, Lake, Poker | Moss, Gallery, Workshop, Umbrella | | |
| 5 | Finch, Theater, Trophy, Snow | Shears, Greenhouse, Vale, Pantry | Hammer, Cellar, Lake, Poker | Moss, Gallery, Workshop | Umbrella, Den, Music Room | |
| 6 | Finch, Theater, Trophy | Shears, Greenhouse, Vale | Hammer, Cellar, Lake | Moss, Gallery, Workshop | Umbrella, Den, Music Room | Snow, Pantry, Poker |

With 2, facedown on the board: Umbrella (Gallery), Cellar (Den), Workshop (Pantry), Lake (Cellar).

1. You roll 5 and 3, and walk 6 squares into the Gallery. Suggest Moss, Gallery, Hammer. Sam has none, Mia shows the Hammer (2 players: Sam shows it).
2. Sam rolls 4 and a magnifying glass, draws a Clue card, enters the Theater. Suggests Finch, Theater, Shears (Sam holds the Shears). Nobody else has one. You hold Finch and the Theater, and show one.
3. You stay in the Theater. Suggest Thorne, Theater, Oar. Nobody shows a card. With 3 or more, Thorne and the Oar are in the envelope. With 2, each could also be facedown on the board.
4. Several turns later: only the Greenhouse and Laundry are left. You start in the Workshop and take the passage to the Greenhouse. Suggest Thorne, Greenhouse, Oar. Sam shows the Greenhouse. Accuse Thorne, Laundry, Oar.

## Narration script
`SAY` in `index.html` is the script: the Auto lines first, then the `ask`, `yes`, `no` and `hint` lines of Play along. `TEXT` is the reading version. The first draft went to Gemini and was then changed as the table at the end says.

## Play along (ask / move / reply). Everything else plays as in Auto
| Topic | Kind | Ask | Reply |
|---|---|---|---|
| enter | guided | You don't need the exact number. The Gallery is six squares away. Tap the Gallery, to go in | You stop as soon as you're in. If you can't reach a room, just get closer, and your turn ends |
| suggest | real choice of 3 | Name any character, any weapon, and the room you're in. Tap a suggestion you can make | You say, I suggest Moss, in the Gallery, with the Hammer |
| cross | guided | So the Hammer isn't in the envelope. Tap it on your sheet, to cross it off | One less to worry about. Your turn is over |
| reveal | real choice, whole hand, 2 right | None of the others can show Sam a card, so it's up to you. If you have one, you must show it. Tap a card to show Sam | Only Sam sees it, and then you take it back. You had two of the cards, so you could pick |
| proof | real choice of 3 | Nobody can show you a card. And remember, you have the Theater. What does that prove? | Right. If somebody had one, they'd have to show it |
| decide | real choice, all 9 rooms | So which room is in the envelope? Tap it on your sheet | Yes, it's the only one left. Now you know all three |
| check | guided | Tap the envelope, to look inside | All three match. So turn them over, and you win |

## Wrong answers
| Choice | Pick | Reply |
|---|---|---|
| suggest | Moss, Den, Hammer | You're in the Gallery, so that's the room you have to name |
| suggest | Moss, Hammer (no room) | A suggestion always has a character, a weapon, and a room |
| suggest | second miss | Look for a character, a weapon, and the Gallery |
| reveal | another card | Sam didn't name that card |
| reveal | second miss | Sam named Finch, the Theater, and the Shears. Tap one of those |
| proof | The Theater is in the envelope | You're holding the Theater, so it can't be in the envelope |
| proof (2 players) | Sam might have one | If Sam had one of those cards, Sam would have to show it |
| proof | It doesn't prove anything | It does. If anybody had Thorne or the Oar, they'd have to show you |
| proof (2 players) | They must be in the envelope | Not yet. They could be facedown on the board, where Sam can't show them |
| proof | second miss | Think about Thorne and the Oar. Who has them? |
| decide | a crossed-off room | That one's crossed off, so you've seen that card |
| decide | second miss | Look for the only room that isn't crossed off |

## Text
Same topics, a headline and at most one line each, with the same moves.

## Guide
Pieces: character, weapon and room cards; Clue card; tokens; envelope; sheet; dice. A turn in short. Suggestion versus accusation, side by side. Older boxes table.

## Questions people argue about
Does everyone show a card? Which card do I show if I have two? What if I have one and forget? Do I need the exact roll? Can I suggest in a corridor? Can I suggest the room I'm not in? Can I name my own cards, or myself? Can I stay in the same room? Does a moved token go back? Can a room hold several tokens? What if every door is blocked? Can the murderer be a player? Can I suggest and accuse in the same turn? What happens after a wrong accusation? Teams?

## Choices made without asking
- **Made-up names.** The skill says to use the names printed on the pieces. Here the example has its own mansion, characters, weapons and drawings instead, so nothing from the box is copied. The lesson and guide both say so.
- **Highest roll starts.** The 2023 rulebook only says to roll a die. "Highest" comes from the 2011 one.
- **Doorways.** The 2023 rulebook doesn't say whether a doorway counts as a square, so the lesson uses a roll with room to spare, and the guide gives the classic rule.
- **2 players.** Four cards are facedown on the board, so "nobody can show a card" doesn't yet prove they're in the envelope. The 2-player lesson has its own question and answer for this.
- **Clue card effects.** The lesson says a card might make somebody show a card. It doesn't reproduce any card.

## Gemini's review (gemini-helium-xhigh)
| Suggestion | Taken? | Why |
|---|---|---|
| 2 players: own wording for ask, show, reveal, turns, proof and narrow | Yes | The draft had only written the 2-player lines for some of them |
| 2 players: say you've seen all four facedown cards before being sure | Yes | Without it the deduction is wrong |
| Matching starting spaces, and why unused tokens stay | Yes | Asked at every first game |
| Keep your sheet hidden, and don't say what you were shown | Yes | Gives the game away otherwise |
| The token and weapon come from anywhere on the board | Yes | People think they have to fetch them |
| You can accuse right after a suggestion | Yes | The example does it |
| Say what a Clue card might do | Yes | "Do what it says" alone isn't enough |
| Keep Sam's turn in Sam's voice; clearer wording and fewer commas | Yes | Easier to hear |
| "The rules are the same" is too strong for older boxes | Yes | Now "works the same way", and the guide lists the differences |
| Drop the secret passage tap | Yes | It repeats moving into a room |
| Two magnifying glasses, corridors, sharing a room, tokens not going back | In the guide | Looked up mid-game |
| Two magnifying glasses mean two Clue cards | No | The rulebook says one |
| Drop the envelope tap | No | It is the one moment a player can ruin by showing the cards |
| Ask whether you must reach the Laundry to accuse it | No | The example shows it: you accuse the Laundry from the Greenhouse |
| Explain ties, and dealing one at a time | No | Players settle these without help |
| Break the setup into more checklists | No | One short checklist, and the chapter can be skipped |
