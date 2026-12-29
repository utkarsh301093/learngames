# Cascadia: lesson plan

## Sources
- **Official rulebook** (base game, publisher's current file, 16 pages, 2021 copyright): https://www.alderac.com/wp-content/uploads/2025/04/Cascadia_BaseGame_Rulebook_Optimized.pdf
- **Library copy of the same rulebook**, sharper pictures, used to read the numbers on the scoring cards: https://lot.ahml.info/Cascadia-Rules.pdf
- No separate official FAQ was found. The rulebook's own notes (p. 11) answer the scoring questions.
- Edition taught: the standard base game, 2 to 4 players, with the five "A" scoring cards the rulebook recommends for a first game. No rules difference between printings was found. Solo, Family and Intermediate are in the guide only. Landmarks and other expansions are not covered.

## Kind of game
Points decide the winner and nearly all are scored at the end, so say early what scores, and work through one finished example. The scoring cards are the hard part: teach how each "A" card reads on real tokens. One landscape per player, so the screen shows yours; other players are small tags.

## Topics (each one is in Play along, Auto and Text)
| Chapter | Topic | Rule |
|---|---|---|
| Goal | goal | Build your own landscape of tiles, and fill it with wildlife |
| | score | Score at the end: animal patterns, and big connected habitats. Most points wins |
| | kinds | Five habitats (mountains, forests, prairies, wetlands, rivers), five animals (bear, elk, salmon, hawk, fox) |
| Set up | tiles | 43 / 63 / 83 tiles for 2 / 3 / 4 players: 20 each plus 3. Random, unseen, face-down stacks. Rest in the box |
| | bag | All 100 wildlife tokens in the bag, shaken |
| | cards | One scoring card per animal. First game: the five marked A |
| | starter | One random starter tile each, face up. Rest in the box |
| | pairs | 4 tiles face up, 4 tokens drawn and paired in order. Nature tokens in reach |
| Turns | turn | Most recent to see one of the animals starts. Take one pair, add both to your landscape |
| | take | Tile and token come together |
| | read | A tile shows 1 or 2 habitats, and the 1 to 3 animals that can live there |
| | tile | Touches at least one of your tiles, any way round. Habitats needn't match. Never moves |
| | token | Goes on any empty tile of yours showing that animal, old or new. One per tile, and it stays |
| | refill | Refill only the gap, from the stack and the bag. Then clockwise |
| Tokens | three | Three the same: you may swap those three, once a turn, before choosing |
| | four | Four the same: always swapped, again if it happens again |
| | keystone | One habitat, one animal, white mark. Place its animal there and gain a nature token |
| | spend | Before choosing, spend 1 to take any tile and any token |
| | swap | Or spend 1 to swap any number of tokens. No limit on how many you spend |
| | back | Can't or don't want to place the token: back in the bag. The tile is always placed |
| Last turn | last | 20 turns each. Animals score at the end, by the five cards |
| | bear | Pairs: 1, 2, 3, 4 pairs = 4, 11, 19, 27. A pair touching another bear doesn't count |
| | second | Real choice: make a second pair |
| | end | Ends as soon as a gap can't be refilled from the stacks |
| Animals | elk | Straight lines: 1, 2, 3, 4 = 2, 5, 9, 13. Any direction. Each elk in one line only |
| | salmon | Runs: 1 to 7 = 2, 5, 8, 12, 16, 20, 25. No salmon touches more than two others |
| | hawk | Hawks touching no other hawk: 1 to 8 = 2, 5, 8, 11, 14, 18, 22, 26 |
| | fox | 1 point for each different kind of animal around it, other foxes included |
| Habitats | group | Biggest connected group of each habitat, 1 point a tile |
| | edge | Connected means the same habitat meets along an edge. Smaller groups score nothing |
| | bonus | 2 players: biggest gets 2, tie 1 each. 3 or 4: biggest 3, second 1; two tie for biggest 2 each and no second |
| Win | nature | 1 point for each nature token left |
| | total | Add it up. Most points wins; tie: most nature tokens |

## The four piles
- **First turn:** goal, score, setup, take, read, tile, token, refill.
- **Later in most games:** three/four the same, keystone, nature tokens, returning a token, the five animals, habitats, bonus, end.
- **Often played wrong:** thinking habitats must match; putting the token only on the new tile; a third bear beside a pair; counting two elk in two lines; counting tokens instead of kinds around a fox; counting a habitat that touches only at the wrong half; sliding the pairs along when refilling; the bonus for 2 players.
- **Reference only:** cards B, C and D, solo, Family and Intermediate, ties between three players or for second, triangle of salmon.

## Example game (fixed, checked by `check-game.mjs`)
Hexes point up. Rows a to e, left to right; b and d sit between the others. Starter tile: b3 (river keystone, salmon), c3 (wetland and forest; salmon or bear), c4 (mountain and prairie; fox or elk).
- **Turn 1:** you take c5 (mountain and wetland; bear or hawk) with a fox. The fox fits only c4.
- **Turn 2:** three elk on offer. You swap them, and take b4 with a salmon. Salmon on the keystone b3: gain 1 nature token.
- **Turn 3:** you want tile d3 and the bear from another pair. Spend the token. Bear on c5.
- **Turn 4:** you take d4 with an elk. No empty tile shows an elk: it goes back.
- **Turn 20:** you take a5 with a bear. Spots: d4 (right), b1 (joins a pair, making three), c2 (alone).
- **Finished:** bears 2 pairs = 11; elk 3 in a line and 1 = 9 + 2; salmon run of 5 = 16; hawks 3 = 8; foxes 4 + 4 + 4 = 12. Animals 58. Habitats: mountains 5, forests 7, prairies 6, wetlands 4, rivers 4 = 26. Nature tokens 2. Bonus: 7 with 2 players, 8 with 3 or 4. Total 93 or 94.

## Script (as recorded, for 3 players)
The live wording is `SAY` in `index.html`; this is a copy. Text has its own short sentences, in `TEXT`.

### Auto
| Line | Words |
|---|---|
| goal | In Cascadia, you build your own landscape out of tiles, and fill it with wildlife. |
| score | At the end, you score for the patterns your animals make, and for big connected habitats. The most points wins. |
| kinds | There are five habitats: mountains, forests, prairies, wetlands, and rivers. And there are five animals: bears, elk, salmon, hawks, and foxes. |
| tiles | Shuffle the habitat tiles face down. For three players, count out sixty-three. That’s twenty each, plus three. Stack them face down. The rest go back in the box, without looking. |
| bag | Put all the wildlife tokens in the bag, and shake it. |
| cards | Each animal scores by a card, and there are several to choose from. For your first game, use the five marked with an A. Lay them where everyone can see. |
| starter | Everyone gets one starter tile, face up. It’s three hexes joined together. |
| pairs | Turn four tiles face up. Then draw four tokens from the bag, and put one with each tile. Keep the nature tokens nearby, the ones with a pine cone. |
| ready | Now set up your own table. Tap the button when you’re ready to go on. |
| turn | Whoever saw one of these animals most recently goes first. On your turn, take one tile and its token, and add them to your landscape. |
| take | A tile and its token come as a pair. Let’s take this pair. |
| read | A tile shows one or two habitats, and the animals that can live there. This one is mountain and wetland, and it can hold a bear or a hawk. |
| tile | Put the tile anywhere that touches one of yours, turned any way you like. The habitats don’t have to match, but matching them scores better. Once it’s down, it never moves. |
| token | Now the fox. It goes on any empty tile of yours that shows a fox. That can be the new tile, or an older one. Here, only this one does. Each tile holds just one token, and it stays there. |
| refill | Then fill the gap you left, with a tile from the stack, and a token from the bag. The other pairs don’t move. Now the next player goes, clockwise. |
| three | Before you take a pair, check the four tokens. If three are the same, you may swap those three for new ones, once a turn. Set them aside, draw three more, and then put the old ones back in the bag. |
| four | If all four are the same, you don’t choose. They always get swapped, even if it happens again. |
| keystone | You take this pair, and place the tile. The salmon can go here, on your starter tile. A tile with one habitat, one animal, and a white mark is a keystone tile. Put its animal on it, and you get a nature token. |
| spend | Next turn, you want this tile, and this bear. But they aren’t a pair. Before you take anything, you can spend a nature token. Then you can take any tile, with any token. |
| swap | Or, you can spend one to swap any of the four tokens you don’t like. And you can spend as many as you have in one turn. |
| back | This tile comes with an elk, and none of your empty tiles shows one. So the elk goes back in the bag. You can do that with any token you don’t want. But you always place the tile. |
| last | Everyone gets twenty turns, so let’s jump to your last one. Animals score at the end, but the cards tell you now what to aim for. |
| bear | Bears score in pairs. One pair is four points, two pairs are eleven, and three are nineteen. But if a third bear touches a pair, that pair doesn’t count. And a bear on its own scores nothing. |
| second | You have one more bear to place. If it goes here, next to your lone bear, that makes a second pair. So bears score eleven. |
| end | Then everyone else takes their last turn. When a turn leaves a gap, and there’s no tile left to fill it, the game is over. Now you score. |
| elk | Elk score in straight lines, in any direction. One elk is two points, and two are five. Three are nine, and four are thirteen. Each elk counts in only one line. So here, that’s nine, plus two. |
| salmon | Salmon score in runs, like a chain. No salmon can touch more than two others. The longer the run, the more it scores, up to twenty-five points for seven or more. This run of five is sixteen. |
| hawk | Hawks like their space. Count every hawk that isn’t touching another hawk. Other animals are fine. The more hawks you count, the more you score. These three make eight points. |
| fox | For a fox, look at the six spaces around it. It scores one point for each different kind of animal, and other foxes count. This one has salmon, fox, bear, and elk. So that’s four. Your other two foxes score four each as well. |
| group | Now the habitats. For each one, find your biggest connected group, and score one point for each tile. This forest is seven tiles, so that’s seven points. Any smaller forests don’t score. |
| edge | Tiles only connect where the same habitat meets along an edge. These two tiles touch, and both have prairie. But it’s mountain that meets here, so their prairies aren’t joined. |
| bonus | Then compare with everyone else. In each habitat, the biggest group gets three more points, and the second biggest gets one. If two players tie for the biggest, they get two each, and nobody scores for second. **2 players:** Then compare with the other player. In each habitat, the bigger group gets two more points. If you tie, you get one each. |
| nature | Each nature token you have left is worth one point. |
| total | Add it all up. Fifty-eight for animals, twenty-six for habitats, eight for biggest groups, and two for nature tokens. That’s ninety-four. The most points wins. If you tie, whoever has more nature tokens left wins. |

### Play along
Same as Auto, except on these topics. The line waits for the learner's move, then the reply plays over it. The first wrong pick gets its reason, the second gets the hint.

| Topic | Words |
|---|---|
| take | **Ask:** A tile and its token come as a pair. Let’s take this pair. Tap it. **Yes:** So you have a tile and a fox to place. |
| tile | **Ask:** Put the tile anywhere that touches one of yours, turned any way you like. The habitats don’t have to match, but matching them scores better. Tap the space to place it. **Yes:** Once it’s down, it never moves. |
| token | **Ask:** Now the fox. It goes on any empty tile of yours that shows a fox. That can be the new tile, or an older one. So where can it go? **Yes:** Yes, this one shows a fox. Each tile holds just one token, and it stays there. **Wrong:** That tile doesn’t show a fox. Try another. **Hint:** Look for the small orange fox on your tiles. |
| three | **Ask:** Before you take a pair, check the four tokens. If three are the same, you may swap those three for new ones, once a turn. You can’t use an elk right now, so tap one to swap them. **Yes:** Set the three aside, and draw three more. Then the old ones go back in the bag. |
| spend | **Ask:** Next turn, you want this tile, and this bear. But they aren’t a pair. Before you take anything, you can spend a nature token, to take any tile with any token. Tap your nature token. **Yes:** It goes back to the supply. Now you can take that tile, and that bear. |
| second | **Ask:** You have one more bear to place. Where will it make a second pair? **Yes:** Yes. That’s two pairs, so bears score eleven. **Wrong:** That makes three bears together, so your first pair stops counting. Try another. **Wrong:** You could, but a bear on its own scores nothing. Try another. **Hint:** Find the bear that has no partner yet. |
| fox | **Ask:** For a fox, look at the six spaces around it. It scores one point for each different kind of animal, and other foxes count. So how many points is this fox worth? **Yes:** Yes. Salmon, fox, bear, and elk. That’s four. Your other two foxes score four each as well. **Wrong:** That’s every token around it. Count each kind of animal once. **Wrong:** Almost. The other fox counts too. **Hint:** Count the kinds: salmon, fox, bear, and elk. |

## Guide
Your turn in order; tiles, keystone, tokens, nature token; the five A cards with full point rows; cards B, C and D in a line each; habitats and bonus table; Family, Intermediate and solo; questions.

Questions people argue about: must habitats match; token on an older tile; moving a tile or token; can I refuse a token; keystone with no animal yet; swap three then take any; do swapped tokens go back before drawing (no, after); can two pairs of bears touch; can elk lines touch; triangle of salmon; does an empty space count for a fox; ties.

## Gemini's review
Asked once, on the first draft of this plan. Its points were checked against the rulebook.

| Suggestion | Taken? | Why |
|---|---|---|
| Draw replacements before returning swapped tokens, and say that four the same can happen again | Yes | Rulebook order, and easy to get wrong |
| Say the end of the game more clearly | Yes | "When a turn leaves a gap, and there's no tile left to fill it" |
| Say the subtotals before the total | Yes | The learner can check the sum |
| Let the learner place the tile with a tap | Yes | It is half of every turn |
| Give the top salmon score | Yes | "Twenty-five points for seven or more" |
| Say that a lone bear scores nothing | Yes | It matters for the choice that follows |
| Say that hawks may touch other animals | Yes | "Isn't touching another hawk" can be heard too strictly |
| Keystone: say "one animal", and that this one is on the starter tile | Yes | That is how to recognise one |
| Show two tiles that touch but don't connect | Yes | Clearer than two forests far apart |
| Say you can spend several nature tokens in one turn | Yes | A real rule, a few words |
| Write every Play along line out in full | Yes | The draft was short on these |
| Lay the scoring cards where everyone can see | Yes | They are read all game |
| Split the elk numbers over two sentences | Yes | Four pairs of numbers were too many at once |
| Fox line in Auto: say only this tile shows a fox | Yes | Explains why it goes there |
| Elk lines may touch, and tokens swap in the right order | In the guide | Looked up mid-game, not needed to start |
| Say every player count's tile number, and both bonus rules, in one line | No | The voice already uses the group's own player count |
| Make "three the same" watch only | No | It is a real decision, and tapping shows which tokens go |
| More taps for the tile and bear after spending | No | Same moves the learner has already made |
| Another picture of a salmon fork | No | The rule is said, and the guide answers it |
| Say "you don't draw a replacement", and "even during setup" | No | Neither helps a first game |
| A button to skip setup | No | The chapters already do that |
| Split the list of habitats and animals further | No | Already two short groups, with pictures |
