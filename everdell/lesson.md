# Everdell lesson plan

**Edition:** Everdell base game (Starling Games), current English printing, 1 to 4 players. The lesson covers 2 to 4. Not solo, Everdell Duo, Farshore, Welcome to Everdell, or the expansions.

**Sources, read on 2026-12-23**
- Publisher's 24-page rulebook. The publisher's own sites did not answer, so this is the library-hosted copy: https://lot.ahml.info/Everdell_Rules.pdf (board, cards and scoring page also checked as pictures)
- Second source, compared: https://ultraboardgames.com/everdell/game-rules.php and https://officialgamerules.org/?p=8015
- Community FAQ 1.8, quoting the makers' forum answers: https://kubix.com.ua/upload/iblock/76d/wcvczatg6ppjwf81q0rku59dcwq38vc0.pdf

**Older boxes:** no rule taught here differs. The first printing misprints one special event (An Evening of Fireworks needs Lookout and Miner Mole).

## Rules checked (in our own words)

| Topic | Rule |
|---|---|
| goal | Build a city of Critters and Constructions. Most points wins |
| year | Everyone starts in late winter with 2 workers, then spring, summer, autumn. Autumn is the last |
| board | Board, Ever Tree, 4 resources by the river (twigs, resin, pebbles, berries), point tokens, occupied tokens |
| events setup | 4 basic events on the river, 4 random special events on the tree |
| forest setup | 3 forest cards for 2 players, 4 for 3 or 4 players. The rest go back in the box |
| meadow setup | Shuffle the deck, 8 cards face up. Deck in the tree |
| workers | 6 each: 2 now, then 1 on spring, 1 on summer, 2 on autumn |
| hands | 5, 6, 7, 8 cards in turn order. The most humble player goes first. Clockwise |
| build | Constructions cost twigs, resin, pebbles |
| critter | Critters cost berries, or are free if you have the Construction named on them |
| kinds | Tan Traveler: once, when played. Green Production: when played, and in spring and autumn. Red Destination: when a worker visits. Blue Governance: ongoing help after or while playing cards. Purple Prosperity: extra points at the end |
| limit | 15 spaces in a city. Any number of a Common card, one of each Unique |
| turn | One action: place a worker, play a card, or prepare for season |
| place | Put a worker on a free space, take what it shows at once |
| shared | Closed ring: one worker. Open ring: any number, even your own |
| farm | Pay into the supply, put the card in your city, use a green card now |
| free | Free Critter puts an occupied token on the Construction. Once per Construction, for good |
| hand | 8 cards at most. Stop drawing at 8 |
| prepare | Only when all your workers are placed. Take them back, gain the new one, do the season's bonus. Each player in their own time |
| spring | 1 worker, green cards work |
| meadow | Play from hand or Meadow. Refill the Meadow at once |
| summer | 1 worker, take up to 2 Meadow cards, no production |
| autumn | 2 workers, green cards work |
| forest | One worker per card. The second space is only for 4 players, and not for the same player twice |
| haven | Shared. Discard any cards, 1 of any resource for every 2 |
| events | Must already have what it needs. One player each. A worker goes on it |
| special | Named cards, and sometimes something to pay |
| destination | Your own red cards, or another player's with an Open sign. That owner gets 1 point from the supply |
| journey | Autumn only. Discard cards equal to the points (2 shared; 3, 4, 5 for one worker) |
| pass | When you can't or don't want to do more, you're finished. Others go on. No cards or resources can be given to you |
| score | Card points, point tokens, purple bonuses, Journey, events |
| win | Most points. Tie: most events, then most leftover resources |

**The four piles**
- *First turn:* goal, reading a card, one action a turn, placing a worker, playing a card.
- *Needed later:* seasons, Meadow, types, events, Haven, Destinations, Journey, passing, scoring.
- *Often played wrong:* preparing for season with workers still unplaced; everyone changing season together; production in summer; using one Construction for two free Critters; second worker on a closed ring; more than 8 cards; claiming an event without its cards; the owner's Open point coming from the visitor.
- *Reference only:* workers that stay for good, combining discounts, order of effects, Husband and Wife, Wanderer, Fool, Ruins, full city, solo.

## Decisions
- The cards are real ones whose costs, points and types were read from pictures in the rulebook. Drawings and most wording are ours. Cards whose cost couldn't be read (the Mine) are left out.
- The learner is the first player, with 5 cards, so the same demo works at every count. The count changes the forest cards, the number of hands and workers, and the score sheet.
- After spring, the lesson jumps to autumn with a ready-made city, so forest, Haven, events, Destinations and the Journey can be shown on real pieces.
- The two forest cards used are the "3 berries" and "3 cards and 1 pebble" cards seen in the rulebook.

## The example game (fixed, checked by `check-game.mjs`)
Hand: Farm (2 twigs, 1 resin), Wife (2 berries, or Farm), Post Office (1 twig, 2 resin), Judge (3 berries, or Courthouse), Architect (4 berries, or Crane).
Meadow: Shopkeeper, Resin Refinery, Husband, Chapel, Inn, King, University, Chip Sweep. Refill: Wanderer.
1. You: worker on 3 twigs. Next player: worker on 2 resin (closed ring).
2. You: worker on 1 resin and 1 card. Draw the Courthouse. Now 3 twigs, 1 resin.
3. You: play the Farm. It gives 1 berry. Left: 1 twig, 1 berry.
4. You: play the Wife free through the Farm. Occupied token.
5. You: prepare for spring. 3 workers, Farm gives 1 berry. Left: 1 twig, 2 berries.
6. You: play the Shopkeeper from the Meadow for 2 berries. Refill with the Wanderer.
7. A few turns later: workers on 3 twigs, 1 berry, 2 twigs and a card. Prepare for summer, take 2 Meadow cards.

Jump to autumn, all 4 workers placed. City (10 cards, 9 spaces): Farm, Wife with Husband, Shopkeeper, Resin Refinery, Chip Sweep, Post Office, Judge, University. 8 cards in hand, 1 twig, 4 point tokens.
8. Prepare for autumn: 6 workers. Farm 1 berry, Refinery 1 resin, Chip Sweep uses the Farm for 1 berry, Husband 1 pebble.
9. Forest: 3 berries. 10. Haven: discard 4, gain 2 pebbles. 11. Harvest Festival: 4 green cards (2 blue, 2 red and 0 tan, so no other event works).
12. Sam's Inn: Sam gets 1 point. The King from the Meadow for 3 fewer, so 3 berries. The Shopkeeper gives 1 berry.
13. Journey: discard 4, 4 points. 14. Last worker on 2 cards and 1 point. Finished.
End: cards 20, tokens 5, purple bonuses 4 (Wife 3, King 1), Journey 4, events 3 = 36.

## Play along moves
| Topic | Kind | Right answer | Wrong replies |
|---|---|---|---|
| place | guided | 3 twigs | |
| shared | choice, among the river spaces | 1 resin and 1 card (open ring) | 2 resin: closed ring, taken. Others: no resin there |
| farm | guided | Farm | |
| free | choice | Wife: her corner says Farm | Judge: the Courthouse is in your hand, not your city. Others: can't pay yet |
| prepare | guided | spring on the tree | |
| meadow | choice | Shopkeeper: 2 berries | Husband: this Farm has already brought in a free Critter. Others: can't pay yet |
| events | choice | Harvest Festival | Others: not enough cards with that symbol |

Everything else plays as in Auto. The exact lines are in `SAY` in `index.html`.

## Text
One screen per topic: a headline and at most one supporting line, with the same seven moves.

## Guide
The three actions; reading a card; the five types; symbols; the eight river spaces; seasons; events; Journey; final scoring. Questions: resources limit; empty deck; changing season alone; workers left over; free Critter twice; Critter removed; discarding from a full city; Husband and Wife; Wanderer; workers that stay; Open cards; combining discounts; drawing with 8 cards; drawing from Meadow or deck; giving cards when hands are full; point tokens on cards; events and the 15 limit; two workers on the Journey; is a card effect optional; solo; expansions.

## Gemini's review (2026-12-23)

| Suggestion | Taken? | Why |
|---|---|---|
| The King was in the hand but played from the Meadow; workers and end cards didn't add up | Yes | Example game rebuilt so every card, worker and point is accounted for |
| Show the Inn's owner getting a point from the supply | Yes | Often played wrong |
| City Monument was also legal in the event choice | Yes | The city now has only 2 blue cards |
| The Haven could also give resin in the "shared" choice | Yes, by zooming | Only the river spaces are on screen and tappable |
| Summer: take both cards, then refill | Yes | In the guide and shown in that order |
| Once per Farm, not once ever | Yes | "Each Farm can only bring in one free Critter" |
| Setup details (worker placement on the tree, unused cards back in the box, empty clearing at 2) | Yes | They were in the rules table; now in the script and checklist |
| Say what ends the game in the goal | Yes | |
| Teach the five card types before the first turn | Yes | They come before the first turn, and "turn" says cards come from your hand or the Meadow later |
| Second forest spot is off limits below 4 players | Yes | Players can see it on the card |
| Save city space; leftover resources don't score | Yes | One short line each |
| Replace the guided Meadow tap with a real choice about the occupied Farm | Yes | Tests a rule beginners get wrong |
| Tap to prepare with a worker still unplaced | No | Said aloud instead. A trick question about a move you can't make isn't something you do in the game |
| "Free" and "open" each used for two things | Yes | Empty spaces are never called free; the card has an "Open sign" |
| Name symbols as well as colors | Yes | Cards show a symbol, and the reply says "symbol" |
| Fool exception, own Open card, searching the discard pile | In the guide | Too rare for the lesson |
| Reserving a Meadow card | No | No rule suggests you can, so it isn't worth a line |
| Move the misprint out of the lesson | Yes | It was never in the script; only in the guide |
| Events and workers coming back, one worker on an Open card | In the guide | Little effect on a first turn |
