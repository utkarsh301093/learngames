# Wingspan lesson plan

**Edition:** Wingspan base game (Stonemaier Games), current English printing with the Swift-Start Pack, 2 to 5 players. Not solo (Automa), Wyrmspan, Finspan, Wingspan Pocket, or the expansions.

**Sources, read on 2026-12-23**
- Publisher's rules and FAQ page: https://stonemaiergames.com/games/wingspan/rules/
- From the publisher's folder linked there: `WS_Rulebook_r24.pdf` (March 2023), `WS_Appendix_r17.pdf`, `WS_SwiftStartPlayerGuides_r9.pdf`
- 2019 rulebook, compared line by line: https://www.buffalolib.org/sites/default/files/gaming-unplugged/inst/Wingspan%20Instructions.pdf

**What changed since 2019:** no rule taught here. The Swift-Start Pack (10 birds, 4 guides) was added, "when played" powers are now called white (older cards have no color), and a few card texts were tidied.

## Rules checked (in our own words)

| Rule | Detail |
|---|---|
| Players | 1 to 5. Setup per player is the same at every count |
| Table | Shuffled bird deck, 3 birds face up in the tray, food and eggs in reach, 5 dice in the birdfeeder, bonus deck |
| Goal board | Green side: places (default). Blue side: 1 point per item, up to 5 (good for new players). 4 random goal tiles |
| Each player | Mat, 8 cubes of one color, 5 birds, 2 bonus cards, 5 food (1 of each) |
| Keeping | Keep up to 5 birds, discard 1 food for each. Keep 1 bonus card. Look at both together |
| First player | Random, chosen after keeping cards |
| Turn | 1 cube, 1 of 4 actions, repeats allowed. Clockwise |
| Play a bird | Cube above the column. Pay eggs shown there (0, 1, 1, 2, 2) from any birds, then food. Leftmost empty space of a matching habitat. "+" is both, "/" is either. Crossed circle is no food. Any 2 food count as any 1, only when playing birds. Only a white power is used now |
| Other three actions | Cube on the leftmost open space, get what it shows, optional swap once if shown, then brown powers right to left, cube ends at the far left |
| Gain food | 1, 1+swap, 2, 2+swap, 3, 3+swap dice. Take the die out, take 1 matching token. The split face is one or the other. Swap: 1 bird card for 1 more die |
| Lay eggs | 2, 2+swap, 3, 3+swap, 4, 4+swap. Any birds with room; extra eggs are lost. Swap: 1 food for 1 egg |
| Draw cards | 1, 1+swap, 2, 2+swap, 3, 3+swap. Tray or deck, one at a time. Refill the tray at the end of the turn. No hand limit. Swap: 1 egg for 1 card |
| Birdfeeder | Empty: roll all 5. All the same face (or 1 die) when about to gain food: may roll all 5 first. The split face is its own face |
| Powers | Always optional. Brown: when that row is used. White: once, when played. Pink: once between your turns, on another player's turn |
| Cached food, tucked cards | 1 point each. Can't be spent |
| Birds | Permanent. 5 at most per habitat |
| Round end | All cubes used. Take cubes back; score the goal with 1 cube, even for 0; replace the tray; pass the first-player token left |
| Rounds | 8, 7, 6, 5 turns |
| Green goals | 4/1/0, 5/2/1, 6/3/2, 7/4/3. Need at least 1 of the item. Ties add the tied places, divide, round down |
| Final score | Bird points, bonus cards, goals, then 1 each for eggs, cached food, tucked cards. Tie: most unused food, then share |

**The four piles**
- *First turn:* goal, reading a card, keeping birds, four actions, playing a bird.
- *Needed later:* gaining food, laying eggs, drawing, egg cost, right to left, power colors, round end, one turn fewer, scoring.
- *Often played wrong:* using a brown power when the bird is played; taking two foods from the split face; using powers left to right; refilling the tray mid-turn; spending cached food; laying eggs above a bird's limit; treating the egg cost as a cost for every action; leaving a gap in a row; not leaving the goal cube on the board.
- *Reference only:* green side ties, nest types, predators, bonus card wording, the wild food icon, running out of tokens.

## Decisions
- The lesson uses the blue side of the goal board, which the rulebook suggests for new players, and mentions the green side.
- The birds are real cards whose costs, points, nests, egg limits and powers were read from pictures in the official PDFs. Drawings and wording are ours.
- Bonus card values couldn't be checked in an official source, so the bonus card shown is our own, marked as an example.
- The Swift-Start guides are mentioned at setup, before anyone picks birds, because they replace that choice.
- The player count changes who is at the table and the score sheet. Every setup number stays the same, so one narration fits all.

## The example game (fixed, checked by `check-game.mjs`)

| Card | Lives | Costs | Points | Nest | Eggs | Power |
|---|---|---|---|---|---|---|
| Blue-Gray Gnatcatcher | forest | invertebrate | 1 | bowl | 3 | brown: gain 1 invertebrate |
| Red-Breasted Nuthatch | forest | invertebrate / seed | 2 | cavity | 3 | brown: cache 1 seed |
| Common Yellowthroat | wetland | invertebrate | 1 | bowl | 4 | brown: draw 2, discard 1 at end of turn |
| American Kestrel | grassland | invertebrate + rodent | 5 | cavity | 3 | brown, predator: roll the dice outside; rodent, cache 1 |
| Eastern Kingbird | any | invertebrate / fruit | 2 | bowl | 2 | pink |
| Mountain Bluebird | grassland | invertebrate + fruit | 4 | cavity | 5 | white |
| Also shown | | | | | | Pelican, Meadowlark, Broad-Winged Hawk, Redstart, White-Throated Swift, Brant |

Dealt: Gnatcatcher, Yellowthroat, Kestrel, Pelican, Meadowlark. Keep the first three, and an invertebrate and a rodent.

| Turn | Action | After |
|---|---|---|
| 1 | Play the Gnatcatcher, forest 1. Pay invertebrate | rodent |
| 2 | Gain food, forest space 2. Dice: fish, seed, seed, fruit, split. Take the split as invertebrate. Gnatcatcher: +1 invertebrate | rodent, 2 invertebrates |
| 3 | Draw cards, wetland space 1. Take the Nuthatch. The Hawk refills the tray | |
| 4 | Lay eggs, grassland space 1. 2 eggs on the Gnatcatcher | |
| 5 | Play the Nuthatch, forest 2. Pay 1 egg and an invertebrate | rodent, invertebrate; 1 egg |
| 6 | Gain food, forest space 3. The dice left are both seeds, so roll all 5: fruit, fish, seed, invertebrate, rodent. Take fruit and fish. Nuthatch caches a seed, Gnatcatcher +1 invertebrate | rodent, 2 invertebrates, fruit, fish |
| 7 | Play the Yellowthroat, wetland 1 | |
| 8 | Play the Kestrel, grassland 1 | fruit, fish |

Goal 1, birds in the forest: 2 points. Then a jump to the end: 7 birds (18), example bonus (6), goals (2+2+3+5 = 12), eggs (14), cached food (5), tucked cards (4). Total 59.

## Topics (one list for all three modes) and the Auto script

**Goal**
- goal: In Wingspan, you fill a nature preserve with birds. You play four rounds, and then the most points wins.
- points: Birds are worth points. So are eggs, and any food or cards stored on your birds. You also score for goals, and for a bonus card of your own.
- live: This is a bird card. The top corner shows where the bird can live. This one lives in the forest. Below that is the food it costs. The worm means one invertebrate.
- worth: The feather shows its points. Below that is its nest type, which matters for some goals and bonus cards. Then its egg limit. This bird can hold three.
- power: The box at the bottom is the bird’s power. We’ll use one soon.

**Set up**
- table: Shuffle the bird cards, and put three face up in the tray. Put the food and eggs where everyone can reach them. Then drop the five dice into the birdfeeder.
- goals: Put out the goal board, with the blue side up. It’s simpler for a first game. Then add four goal tiles at random, one for each round.
- mat: Give each player a mat and eight cubes. Then five bird cards, two bonus cards, and one of each food.
- swift: If your box has Swift-Start guides, hand them out now. They tell you which birds and food to start with. Otherwise, choose your own.
- keep: Look at your birds and bonus cards together. For each bird you keep, discard one food. So if you keep three birds, you’ll have two foods left. Try to keep the foods your birds cost.
- bonus: Keep one bonus card too, and discard the other. It scores at the end of the game.
- ready: Then choose a first player at random, and give them the first player token. Now set up your own game, and tap the button when you’re ready.

**Birds**
- turn: On your turn, use one cube to do one of four actions. Play a bird, gain food, lay eggs, or draw bird cards. You can do the same action again on your next turn.
- play: Let’s play a bird. The Gnatcatcher lives in the forest, so it goes in the first empty space there, from the left. Put a cube above that column. Pay one invertebrate, and place the bird.
- brown: Its power is brown, so you don’t use it yet. Slide the cube to the left end of the top row, and your turn is over. Play goes clockwise.
- habitats: Some birds can live in more than one habitat. Then you choose which row to put them in.
- swap: If you’re missing a food, you can pay any two foods instead. But only when you’re playing a bird.

**Rows**
- food: Next, gain food. Put a cube on the first open space in the forest row. It shows one die. Take a die out of the birdfeeder, and leave it out. Then take one matching food. The split side means an invertebrate or a seed. You get one of them, not both.
- extra: Some spaces also show an optional trade. Here, you could discard one bird card to take one more die. In the other rows, you can trade a food for an egg, or an egg for a card. You can only do it once each turn.
- activate: Now slide the cube left, across your birds. When it reaches a brown power, you can use it. The Gnatcatcher gives you an invertebrate from the supply. At the left end, your turn is over.
- draw: To draw bird cards, use the wetland row. This space shows one card. Take one from the tray, or the top of the deck. Don’t refill the tray until your turn ends. There’s no hand limit.
- eggs: To lay eggs, use the grassland row. This space shows two eggs. Put them on any of your birds, in any row. The Gnatcatcher can hold three, so both fit. Eggs that don’t fit are lost.
- eggcost: Now play the Nuthatch, in the second forest space. There’s an egg above that column, so pay one egg from any of your birds. Then pay the food. The slash means one or the other, so one invertebrate is enough.
- columns: You only pay eggs when you play a bird. Columns two and three cost one egg. Four and five cost two.

**Powers**
- further: Each bird covers a space. So the next time you use this row, your cube goes further right, and you get more.
- reroll: Before you take food, check the dice. Other players have been taking them too. If every die left shows the same thing, you can roll all five again first. And whenever the birdfeeder is empty, roll all five.
- row: This space gives you two dice. Then use your birds’ powers, from right to left. The Nuthatch takes a seed from the supply, and keeps it on its card. Then the Gnatcatcher gives you an invertebrate.
- cache: Keeping food on a bird is called caching. It’s worth one point at the end, but you can’t spend it. Some birds tuck cards underneath them instead. Each tucked card is worth a point too.
- kinds: Brown powers work each time you use that row. White powers work once, when you play the bird. Pink powers work on other players’ turns, but only once before your next turn. And every power is optional.

**Rounds**
- round: Keep taking turns until everyone has used all their cubes. In round one, that’s eight turns each.
- goalscore: Then take the cubes off your mat, and score this round’s goal. This one counts birds in the forest. You have two, so put a cube on the two. The most you can score is five. Even if you score zero, put a cube on the zero.
- fewer: That cube stays on the goal board. So you get one fewer turn each round. Eight, then seven, six, and five.
- refresh: Replace the three birds in the tray, and pass the first player token to the left. You keep your birds, eggs, food and cards.
- green: When you know the game, try the green side of the goal board. There, you compete for first, second and third place.

**Score**
- score: After round four, add up your points. First the points on your birds. Then your bonus card, and your goals. Then one point for each egg, each cached food, and each tucked card.
- win: The highest total wins. If it’s a tie, the most unused food wins. If that’s a tie too, share the win.

## Play along (ask, move, reply). Everything else is as in Auto
Real choices don't light up the answer. After a second miss, the hint is spoken.
1. **play (real choice)**: tap a space on the mat
   - Ask: Let’s play a bird. The Gnatcatcher costs one invertebrate, and you have one. Tap the space on your mat where it can go.
   - yesPlay: Right. It lives in the forest, and you fill each row from the left. Put a cube above that column. Pay the food, and place the bird.
   - noHabitat: It can’t live there. Check the symbol in the corner of the card.
   - noGap: That’s the right row, but you can’t leave a gap. Fill it from the left.
   - hintPlay: It lives in the forest. So tap the first space in the top row.
2. **food (real choice)**: tap a die
   - Ask: Next, gain food. Put a cube on the first open space in the forest row. It shows one die. Your other birds cost invertebrates. That’s the worm. Which die should you take?
   - yesFood: Yes. The split side means an invertebrate or a seed. You get one of them, not both. Leave that die out of the birdfeeder.
   - noDie: That one isn’t an invertebrate. Try another.
   - hintDie: Look for the die that shows two foods.
3. **activate (guided)**: tap the Gnatcatcher
   - Ask: Now slide the cube left, across your birds. When it reaches a brown power, you can use it. Tap the Gnatcatcher.
   - yesActivate: You get an invertebrate from the supply. At the left end, your turn is over.
4. **draw (guided)**: tap the Nuthatch
   - Ask: To draw bird cards, use the wetland row. This space shows one card. Take one from the tray, or the top of the deck. We want the Nuthatch, so tap that.
   - yesDraw: Don’t refill the tray until your turn ends. And there’s no hand limit.
5. **eggs (guided)**: tap the Gnatcatcher
   - Ask: To lay eggs, use the grassland row. This space shows two eggs. Put them on any of your birds, in any row. You only have one so far, so tap the Gnatcatcher.
   - yesEggs: It can hold three, so both fit. Eggs that don’t fit are lost.
6. **eggcost (guided)**: tap an egg
   - Ask: Now play the Nuthatch, in the second forest space. There’s an egg above that column, so you also pay one egg, from any of your birds. Tap an egg to pay it.
   - yesCost: Then pay the food. The slash means one or the other, so one invertebrate is enough.
7. **row (real choice)**: tap a bird
   - Ask: This space gives you two dice. Then you use your birds’ powers. Which bird goes first? Tap it.
   - yesRow: Right. The cube moves from right to left. The Nuthatch takes a seed from the supply, and keeps it on its card. Then the Gnatcatcher gives you an invertebrate.
   - noFirst: That one goes last. The cube starts on the right.

## Text
One screen per topic: a headline and at most one supporting line, with the same seven moves.

## Guide
How to read a card; the four actions with what each space gives; food, habitats and nests; "+", "/", crossed circle and the wild icon; brown, white, pink; predator, flock and wingspan symbols; birdfeeder rolls; turns per round; both goal board sides; final scoring. Questions: brown power on the turn it's played; gaps; moving or discarding birds; spending cached food; two foods for one at other times; one food or two from the split face; drawing one card at a time; refilling the tray; eggs beyond the limit; paying eggs from any bird; the swap twice; skipping a power; a pink power after your last turn; ties on green goals; star nests; what "all players" powers do; Swift-Start; solo; other Wingspan games.

## Gemini's review (2026-12-23)

| Suggestion | Taken? | Why |
|---|---|---|
| Mention Swift-Start before players choose birds | Yes | Now its own step, before "keep" |
| Swift-Start replaces the bonus card choice, doesn't work with 5 players, and decides who goes first | No | Wrong. The rulebook changes only the birds and food, and says a fifth player sets up as normal. It doesn't say who goes first |
| Say that eggs are only paid when playing a bird, and give the cost of each column | Yes | New "columns" step |
| Say powers take food "from the supply", and use the word "cache" | Yes | Matches the cards |
| Put a cube on the goal board even for zero | Yes | Skipping it would give an extra turn |
| "Take the cubes off your mat", so the goal cube stays | Yes | Clearer |
| Leave the die out of the birdfeeder, then take a food | Yes | Matters for rolling again |
| Don't refill the tray until the turn ends | Yes | Often played wrong |
| Explain the trades in all three rows | Yes | One line in "extra" |
| Rolling again: one die left, and the split side being its own face | In the guide | Too much to hear at once |
| Two foods for one only when playing a bird; separate it from habitats | Yes | Two steps now |
| Cut the taps for the first power, drawing and laying eggs | No | Each is the first time the learner does one of the main actions. The skill asks for one guided move per action |
| Look at birds and bonus cards together | Yes | A rulebook detail |
| Say "left end of the top row" when a bird is played | Yes | It sounded like the forest row |
| Eggs can go on birds in any row | Yes | Common mistake |
| Break up the list of what each player gets; add the first player token | Yes | Easier to hear |
| Pink powers: once before your next turn; "one fewer turn"; share the win | Yes | Clearer |
| Move the green side to the guide | No | Kept as one short line, because it's the rulebook's default side. Details are in the guide |
