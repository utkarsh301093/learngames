# Carcassonne: the lesson

Edition: the current standard base game (2021 art, Z-Man Games / Hans im Glück, 2 to 5 players, 72 land tiles plus river tiles and abbots).

Sources
- Publisher's English base rules (2021 text, 20th Anniversary booklet, on Asmodee's shop), read in full: https://shop.asmodee.ca/img/product/description/EN-CARCASSONNE-20TH-RULES.pdf
- Cross-check, and the only one of the two that explains farmers: Hans im Glück's Big Box rulebook, pages 3 to 9: https://www.hans-im-glueck.de/wp-content/uploads/2023/06/Carc-Big-Box_Rulebook_EN-komprimiert.pdf-komprimiert_1.pdf
- FAQ answers: Complete Annotated Rules 7.3 (2014), a fan document that quotes the publisher's answers: https://www.dover.nh.gov/Assets/government/city-operations/library/borrow/library-of-things/carcassonne-rules.pdf
- No PDF of the plain 2021 base box was found on a publisher's site. The first two share the same base text word for word on every rule used here. The 72-tile count comes from the annotated rules and shop listings.

Box differences
- Older boxes say thief or highwayman (now traveler), cloister (monastery), pennant (coat of arms), follower (meeple), farm (field).
- Very old printings scored a two-tile city as 2 points, and scored farmers differently. Now a two-tile city is 4, and a field scores 3 for each finished city it touches.
- The 2021 rules move farmers to a supplement and suggest adding them after 2 or 3 games. Older boxes include them from the start. So farmers are the last chapter here, marked optional.
- River and abbots: leave out of a first game.

## Facts by player count
Only the number of colours used changes. Everyone has 7 meeple to play and 1 on the scoreboard. Same 72 tiles.

## Topics (every mode covers each one, in this order)
| c | t | Rule |
|---|---|---|
| Goal | goal | Build one landscape together. Points for roads, cities, monasteries you claim |
| Goal | most | When the tiles run out, most points wins |
| Set up | extras | River tiles and abbots stay in the box |
| Set up | start | Start tile (darker back) face up in the middle |
| Set up | stacks | Shuffle the rest face down in several stacks |
| Set up | meeple | Pick a colour: 7 meeple to play, the 8th on 0 on the scoreboard |
| Turns | turn | Youngest starts. Place a tile, maybe place a meeple, score |
| Turns | draw | Draw 1 tile |
| Turns | fit | Turn it any way. One edge must touch a tile, and every touching edge must match |
| Turns | claim | 1 meeple, only on the tile just placed |
| Turns | taken | Can't claim a road (city, field) that already has a meeple anywhere on it, even your own |
| Turns | spot | Choose where a tile fits |
| Turns | road | Road finished when both ends are closed: 1 point a tile |
| Turns | back | Move the scoring meeple; the scored meeple comes back |
| Turns | few | Only 7, and they stay until they score. Placing is optional |
| Cities | city | Same claim rule for cities |
| Cities | wall | Finished when the wall goes all the way round, no gaps |
| Cities | close | Finish it |
| Cities | shield | 2 a tile, 2 a coat of arms |
| Monastery | monk | Claim a monastery |
| Monastery | nine | Finished with 8 tiles around: 9 points |
| Monastery | anyone | You score even if someone else finishes it |
| Sharing | near | You can't join an occupied city directly; start next to it |
| Sharing | join | Then connect them |
| Sharing | tie | Most meeple takes all; a tie pays everyone in full |
| Win | end | Ends when the last tile is placed |
| Win | uroad | Unfinished road: 1 a tile |
| Win | ucity | Unfinished city: 1 a tile, 1 a coat of arms |
| Win | umonk | Unfinished monastery: 1, plus 1 a tile around it |
| Win | win | Most points wins |
| Farmers | farm | Optional, after 2 or 3 games |
| Farmers | lay | Lay a meeple down in a field |
| Farmers | field | Roads and cities divide fields. Same claim rule. Stays until the end |
| Farmers | three | At the end, 3 points for each finished city the field touches, whoever built it. Most farmers takes it, ties all score |

## Rules in four piles
- First turn: goal, most, turn, draw, fit, claim, setup.
- Most games: road, back, few, city, wall, shield, monk, nine, near, join, tie, end and unfinished scoring.
- Often played wrong: a meeple on an older tile; claiming a road or city with someone on it further away; adding a second meeple to your own city directly; splitting tied points; scoring before placing the meeple; forgetting corners around a monastery; full points for unfinished cities; taking farmers back during the game.
- Reference only: a tile that fits nowhere, running out of meeple, one tile finishing two things, both parts of a city on one tile, loops, river, abbot, passing 50 points, ties.

## The demo game
You are blue, Sam is red, then Mia, Leo and Zoe. Coordinates are (column, row) from the start tile; row -1 is above it.

| Turn | Tile | Result |
|---|---|---|
| You | (1,0) village with 3 roads | Claim the road that runs left through the start tile |
| Sam | (-1,0) city above, road bending down | Can't claim the road. Knight in the city |
| You | (-1,1) village with 3 roads. **Choice** | Road finished, 4 tiles: 4 points |
| Sam | (1,1) bend | Traveler |
| You | (0,-1) city through the tile, coat of arms | Knight in the start tile's city |
| Sam | (1,2) city edge | |
| You | (0,-2) city edge. **Choice** | City finished: 3 tiles and a coat of arms, 8 points. Total 12 |
| Sam | (-1,2) straight road | |
| You | (0,1) monastery, 7 tiles already around it | Monk |
| Sam | (0,2) monastery with road | Finishes yours: 9 points. Total 21. Sam's monk |
| You | (-1,-2) city edge pointing down. **Choice** | Knight, one space above Sam's city |
| Sam | (-2,0) road bend | Traveler |
| You | (-1,-1) city through the tile | Joins both: 3 tiles, 6 points each. Total 27 |
| A few rounds | your unfinished road (3 tiles), city (2 tiles, 1 coat of arms), monastery (4 tiles around) | |
| End | 3 + 3 + 5 | Total 38 |
| Farmers | back before the end: (0,-3) road bend, with a farmer on the field below it | Touches both finished cities: 6 points |

Mia, Leo and Zoe's extra tiles are fixed for each player count, legal, and never touch what the lesson needs. `check-game.mjs` replays it all.

## Narration (final)
The same for every player count. Shared by Play along and Auto, except where marked.

- goal: In Carcassonne, everyone builds one landscape together, tile by tile. You score points by claiming its roads, cities, and monasteries.
- most: When the tiles run out, whoever has the most points wins.
- extras: Before you set up, check your box for river tiles, and for figures called abbots. Leave those in the box for your first game.
- start: Now find the start tile. It has a darker back than the rest. Put it face up in the middle of the table.
- stacks: Shuffle all the other tiles. Put them face down in a few stacks, so everyone can reach one.
- meeple: Everyone picks a color, and takes eight wooden people, called meeple. Seven are yours to play. The eighth goes on zero on the scoreboard, to keep your score. In this lesson, you’re blue.
- ready: Now set up your own table. Tap the button when you’re ready to go on.
- turn: The youngest player goes first. Every turn has three steps, in this order. Place a tile. Place a meeple, if you want to. Then score anything that’s finished.
- draw (Auto only): So first, draw one tile from any stack.
- fit: Turn it any way you like. One edge has to touch a tile on the table, and every edge that touches has to match. Road to road, city to city, and field to field.
- claim (Auto only): Next, you can place one meeple, but only on the tile you just put down. The village splits these three roads. Stand it on this one, and you’ve claimed that whole road.
- taken: Then the next player goes, clockwise. Sam’s tile carries on the same road. But your meeple is already on it, so nobody can put another one there, not even you. It doesn’t matter how far away it is. So Sam claims the city instead.
- spot (Auto only): On your next turn, you draw this. Turned like this, it can’t go here, because the road would run into a field. But here, every edge matches.
- road: That finishes your road, because both ends are closed. A village, a city, or a monastery closes a road. You score one point for each tile it’s on, counting both ends. So that’s four.
- back: Move your meeple on the scoreboard four spaces. Then take the one on the road back, ready to use again.
- few: You only have seven, and each one stays put until it scores. So you don’t have to place one every turn. If you run out, you just place tiles until one comes back.
- city: Cities work the same way. This tile adds to a city, and nobody is in it yet, so you can claim it.
- wall: A city is finished when its wall goes all the way around, with no gaps. This one is still open at the top.
- close (Auto only): On your next turn, this tile closes the gap.
- shield: A finished city scores two points for each tile, and two more for each coat of arms. That’s the blue shield. So three tiles and one shield make eight. And your meeple comes back.
- monk: Next, you draw a monastery. It fits here, and you put a meeple on it.
- nine: A monastery is finished when all eight spaces around it have tiles, even the corners. Then it scores nine points. That’s one for each tile around it, and one for the monastery itself.
- anyone: Sam fills the last space. It doesn’t matter who finishes it. Your meeple is there, so you get the nine points, and your meeple comes back.
- near (Auto only): Now you’d like a share of Sam’s city. You can’t add a meeple to it, because Sam’s is already there. But you can start a separate city, one space away.
- join (Auto only): Then, on a later turn, this tile joins the two into one.
- tie: That finishes it. Whoever has the most meeple in a city gets all its points. Here it’s one each, and players who tie each get the full points. So that’s six for Sam, and six for you.
- end: The game ends as soon as the last tile has been placed and scored. Let’s jump ahead a few rounds, and say that’s now.
- uroad: Unfinished roads, cities, and monasteries still score. A road gets one point for each tile, as usual. So that’s three.
- ucity: An unfinished city gets only one point for each tile, and one for each shield. Two tiles and one shield make three.
- umonk: An unfinished monastery gets one point, plus one for each tile around it. Here, that’s five.
- win: That brings you to thirty-eight. The most points wins.
- farm: There’s one more way to score, called farmers. The rulebook suggests adding them after two or three games, so you can stop here for now.
- lay (Auto only): Let’s go back to before the game ended. You place this tile. Instead of standing a meeple on the road, lay one down in the field below it. That’s a farmer.
- field: Roads and cities split one field from the next, but tile edges don’t. As usual, you can’t claim a field that already has a farmer in it. And farmers stay there until the game ends.
- three: At the end, a field scores three points for every finished city it touches, no matter who built it. This one touches two, so that’s six. The most farmers in a field takes the points, and ties each get them all.

## Play along (ask / move / reply)
Everything not listed plays as in Auto.

| t | Ask | Move | Reply |
|---|---|---|---|
| draw | So first, draw one tile. Tap the stack. | Tap the stack | Everyone can see it, so you can talk about where it goes. |
| claim | Next, you can place one meeple, but only on the tile you just put down. The village splits these three roads. Tap the one on the left. | Tap the road | Now that whole road is yours, on every tile it reaches. |
| spot | On your next turn, you draw this. Turned like this, which space does it fit? | **Choice** of 3 spaces | Yes. Road meets road. |
| close | On your next turn, you draw this. Where will it finish your city? | **Choice** of 3 spaces | Yes. That closes the gap. |
| near | Now you’d like a share of Sam’s city. You can’t add a meeple to it, because Sam’s is already there. But you can start a separate city, and join them up later. So where should this tile go? | **Choice** of 3 spaces | Yes. They don’t touch yet, so you can put a meeple in yours. |
| join | On a later turn, you draw this. It fits between them, but not like this. Tap it to turn it. | Tap the tile to turn it | Now it fits, and joins the two into one city. |
| lay | Let’s go back to before the game ended. You place this tile. This time, claim the field that touches your two finished cities. Tap it to lay a meeple down. | **Choice** of the road and 2 fields | Meeple in fields lie down. This one is now a farmer. |

## Wrong answers
In Play along and Text, a tile picked for the wrong space moves there with a cross on it.

| Choice | Pick | Reply |
|---|---|---|
| spot | below the start tile | There, the road would run into a field. Try another. |
| spot | above the start tile | There, the road would run into a city. Try another. |
| spot | second miss | Look for the open end of your road. |
| close | on Sam’s city | That would finish Sam’s city, and give Sam the points. Try another. |
| close | left of Sam’s city | That’s allowed, but it starts a new city. Try another. |
| close | second miss | Find your blue meeple, and the gap at the top of its city. |
| near | on Sam’s city | That finishes Sam’s city right away. You couldn’t put a meeple in it, and Sam gets the points. Try another. |
| near | left of Sam’s city | That’s allowed, but Sam’s city has a wall on that side. You couldn’t join them there. Try another. |
| near | second miss | Sam’s city is open at the top. Leave one empty space above it. |
| lay | the road | That’s the road. Look for the green field. |
| lay | the cut-off corner | The road cuts that corner off from both cities. Try another. |
| lay | second miss | The field you want is below the road. |

## Text
Same topics, one short headline and at most one line each, with the same taps and choices as Play along.

## Guide
Your turn; a scoring table (finished / at the end); how to read a tile; what may be claimed; farmers; the names of meeple; river and abbot; questions:
tile fits nowhere; no meeple left; claim and score in one turn; two of my meeple in one city; tile finishes two things; can I take a meeple back; one tile, two parts of a city; do corners count for a monastery; road loop; passing 50; two farmers join; does a field need closing; ties.

## Gemini's review (gemini-helium-xhigh, 2026-12-23)
It found the rules and arithmetic correct. Every claim was checked against the rulebooks.

| Suggestion | Taken | Why |
|---|---|---|
| Say you can't claim your own road again either | Yes | Often played wrong |
| Farmers: tile edges don't split fields, whoever built the city, most farmers, ties | Yes | Needed to score a field |
| Give the farmer's 6 as a new total of 44 | No | The lesson steps back to before the end, so 38 plus 6 isn't a real total |
| Put river and abbots before the start tile | Yes | They need sorting out first |
| Pin every tile's direction, and name Sam's spare tile | Yes | In the code, checked by `check-game.mjs` |
| The village splits three roads; count both end tiles | Yes | Easy to misread |
| Say meeple come back after the monastery; steps go "in this order" | Yes | |
| Say you can claim and score in the same turn, in the narration | Guide only | True, but not needed for a first turn |
| Make the farmer a choice between the road and two fields | Yes | Reading fields is the hard part |
| Make draw and monk automatic | Monk only | Drawing starts every turn, so it gets one tap. A second meeple tap teaches nothing new |
| Let the learner turn a tile | Yes, in `join` | A real action that had no tap |
| Add a choice on Sam's turn about the taken road | No | `near` already tests that rule |
| Clearer wrong answers for `near` | Yes | They now say what would happen |
| Change the far-left answer in `close` | No | It shows a legal move that misses the point |
| "Turned like this" in Auto | Yes | The tile would fit there if turned |
| One edge must touch; what to do with no meeple left | Yes | |
| "If there's a tie, you share the win" | Guide only | The rulebook doesn't say, so the guide says that |
| Same topic names in every mode; clearer lines for meeple, near, tie, nine, back, shield, unfinished scoring | Yes | |

## Choices made without asking
- Farmers are a last, optional chapter, as the 2021 rulebook suggests.
- The three real choices use a tile already turned the right way, so the question is only where it goes.
- The game "ends" after ten rounds. The lesson says it is jumping ahead.
