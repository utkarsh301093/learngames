# Ticket to Ride: lesson plan

**Edition:** Ticket to Ride (North America map), 2025 edition, 2 to 5 players: 33 tickets, deal 4.
**Sources read:** [2025 rulebook](https://cdn.svc.asmodee.net/production-daysofwonder/uploads/2025/07/7201N_TICKET2RIDEV2_RULES_EN_20250425_WEB.pdf) and [2024 rulebook](https://cdn.svc.asmodee.net/production-daysofwonder/uploads/2024/07/7201-T2R-Rules-EN-20240423_LOWRES.pdf), both from the publisher. A search found no official FAQ.
**Older boxes (2004 to 2024):** 30 "Destination Tickets", deal **3** and keep at least 2. The "most experienced traveler" starts. Everything else we teach is the same.
**Map:** all 100 routes were checked by eye against the board pictured in the 2025 rulebook. Ticket values were checked against the rulebooks and [a second list](https://martian-a.github.io/greenwood/game/GUSA.html) of the 30 older tickets. Atlanta–Washington (4) is only in the 2025 box.

**Kind of game:** big board, points decide the winner, an early choice (tickets) can cost you. So: whole map first, then zoom into the northeast; say early what scores and what loses points; full scoring example last.

## Topics (one line per rule)
| Topic | Rule |
|---|---|
| goal | Highest score at the end wins |
| points | Score for claimed routes, finished tickets, longest path. Unfinished tickets lose points |
| trains | 45 trains each (spares in the box), matching scoring marker on 0 |
| cards | Deal 4 train cards each. Deck by the board, 5 face up |
| three | 3 or more locomotives face up: discard all 5, turn up 5 new. Any time |
| bonus | Longest path card beside the board |
| ticket | A ticket names 2 cities. Join them any way round with your own trains: + its number, otherwise − |
| keep | Deal 4 tickets (older box: 3), keep at least 2, secretly. Returned ones go under the deck |
| ready | Set up your own table |
| turn | Any method to choose who starts; clockwise; exactly 1 of 3 actions |
| need | How to read a route: colour and number of spaces |
| draw | Take 2 cards, each from the face-up 5 or the deck. Refill a face-up card at once |
| second | Second card can come from either place. Then the turn is over |
| loco | Locomotive is any colour. Taking one face up is the whole draw |
| blind | Can't take a face-up one second. From the deck it is a normal card. No hand limit |
| claim | 1 card per space, matching the route's colour, locomotives fill in |
| place | 1 train per space, cards to the discard pile. Train colour is unrelated to card colour |
| score | 1, 2, 4, 7, 10, 15 for 1 to 6 spaces. Move the marker at once |
| one | 1 route a turn, the whole route at once |
| gray | Gray: any colour, but all the same colour |
| gap | A route needn't touch your others |
| double | Nobody may own both sides. With 2 or 3 players, once one side is taken the other is closed |
| more | Third action: draw 3 tickets, keep at least 1 |
| stuck | A kept ticket can't go back. Secret until the end |
| trigger | Someone ends a turn with 2 or fewer trains |
| last | Everyone gets 1 more turn, including that player |
| routes | Route points were scored already |
| tickets | Add finished, subtract unfinished |
| longest | 10 points. No train counted twice, so side branches don't add. Everyone tied gets 10 |
| win | Most points; then most finished tickets; then longest path card |

## Four piles
- **First turn:** goal, points, setup, keeping tickets, the 3 actions, draw, claim.
- **Later in most games:** gray and double routes, more tickets, end, scoring.
- **Often played wrong:** a face-up locomotive as the second card; mixing colours on gray routes; claiming part of a route; 2 routes in a turn; both sides of a double route, or using both with 2 or 3 players; giving back a kept ticket; stopping without the last round; matching cards to your trains' colour.
- **Reference only:** empty deck, loops in the longest path, ties, fewer than 3 tickets left.

## The demo game (fixed; you are Red)
Order: You, Sam (blue), Mia (green, 3+), Leo (yellow, 4+), Zoe (black, 5). Checked by `check-game.mjs`.
Face up: blue, white, locomotive, black, orange.
Tickets dealt: Montréal–Atlanta 9, New York–Atlanta 6, Duluth–Houston 8, Chicago–New Orleans 7. Keep the first two: they share the way.
1. Hand: blue, yellow, red, green. Take face-up blue (purple replaces it), then yellow from the deck. Others: Mia claims New York–Pittsburgh.
2. Take the face-up locomotive (red replaces it). Turn over. Sam claims Toronto–Pittsburgh.
3. Claim Montréal–New York (3 blue spaces) with blue, blue, locomotive. 4 points.
4. Draw red (face up) and purple (deck). Hand: 2 yellow, 2 red, green, purple.
5. Claim Raleigh–Washington (2 gray) with 2 yellow **or** 2 red. 6 points. With 4 or 5 players Leo takes the other side; with 2 or 3 it is closed.
6. Draw 3 tickets: Atlanta–Washington 4, Vancouver–Montréal 20, Chicago–Santa Fe 9. Keep the first.
7. "Near the end": you have 7 trains and 72 points. Claim Portland–San Francisco (5 green): 82, and 2 trains left. Others take a last turn. You claim Los Angeles–Las Vegas: 84.
8. Scoring. You 84 + 19 + 10 = 113. Sam 74 + 11 − 8 = 77. (Mia 65, Leo 59, Zoe 83.)

## Play along (ask / move / reply). Everything else plays as in Auto
| Topic | Ask | Move | Reply |
|---|---|---|---|
| keep | These two share most of the way. Tap both | Tickets come to you, others go under the deck | Put the ones you don't want under the deck |
| draw | You want blue. Tap the face-up blue card | Card to hand, new one turns up | A new card replaces it straight away |
| second | Tap the deck | Yellow to hand | That's two, so your turn is over |
| loco | You need one more blue. Tap the locomotive | To hand, replaced | That one card is your whole turn |
| claim (choice) | Blue, three spaces. Tap the cards you'd pay with | Cards slide up one by one, then trains land | Leads to "place" |
| gray (choice) | Two gray spaces. Tap two cards that work. Both pairs are right | Same | Two of one color. That works |
| more (choice) | Keep at least one. Which one have you already started? | Ticket to you | It's on the way you're building already |

## Wrong answers
| Choice | Pick | Reply |
|---|---|---|
| keep | another ticket | You're allowed to, but these two share a way. (names them) |
| claim | yellow, red or green | This route is blue. Only blue cards and locomotives work |
| gray | green or purple | You only have one of that color, and both cards must match |
| gray | second card of a different colour | Both cards have to be the same color |
| more | Vancouver–Montréal | You're allowed to, but it's right across the map, and loses 20 if you don't finish |
| more | Chicago–Santa Fe | You're allowed to, but you have nothing near there yet |
| any | second miss | names the exact card or city to look for |

## Auto
Same lesson, but the narrator states the rule and the move happens on its own. One stop, to set up the real board.
## Text
Same topics, a headline and at most one line each, with the same moves tapped.

## Guide
A turn; route points; reading the map; every train card with its symbol; locomotives; double routes by player count; end and scoring; older boxes; questions people argue about.

## Questions people argue about
Can I look at new tickets before deciding? Do my routes have to join? Can I claim with only locomotives? Can I use a locomotive on a gray route? Can I take a face-up locomotive as my second card? What if a locomotive replaces my first card? Is there a hand limit? Can I save trains by building part of a route? Can I give a ticket back? Can another player's track help me finish a ticket? Who gets the last turn? Do loops count for the longest path? What if the deck runs out?

## Narration script
`SAY` in `index.html` is the script (Auto lines first, then the `ask…`, `yes…` and `no…` lines of Play along). `TEXT` is the reading version.

## Design choices
Station brick and cream map, with a railway line as the edge between table and panel. Cards and route spaces carry a symbol as well as a color, because the real ones do too and color alone isn't enough. Whole map first, then a camera that zooms to the northeast.

## Gemini's review
| Suggestion | Taken? | Why |
|---|---|---|
| "It's just a normal card" sounds as if a locomotive from the deck stops being wild | Yes | Now "it's still wild, and you still get two cards" |
| "You need three blue cards" leaves out locomotives; so did the wrong-answer reply | Yes | Both now name them |
| Say the same trains count for more than one ticket | Yes | It is the reason for keeping those two |
| Say where unkept tickets go in mid-game | Yes | Under the ticket deck, like at the start |
| Refill before taking the second card | Yes | The rulebook says immediately |
| Introduce the board and the score track | Yes | In "goal" and "trains" |
| Show the whole points table, not only 3 spaces | Yes | On screen while the marker moves |
| Clearer spoken wording (three, gray, claim, score, tickets, lose, win) | Yes | Reworded, last tiebreaker added |
| Passing 99 on the score track | In the guide | Comes up near the end |
| Empty deck and reshuffling | In the guide | Comes up mid-game |
| Mia can't claim in a 2-player game | Already handled | Only players in the game take turns |
| Say train cards are secret | No | The rulebook only says it about tickets |
| Drop the taps for keeping tickets | No | The user asked for this move, and an unfinished ticket is the costliest beginner mistake |
| Drop the locomotive tap | No | Same tap, different result: the turn ends after one card |
| Make the second ticket draw Auto | No | Every pick is legal, so the replies say so, but it teaches what an unfinished ticket costs |
| Merge the longest path card into "cards" | No | It is one short line |
