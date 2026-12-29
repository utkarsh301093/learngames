# Kingdomino: the lesson

Edition: the current English edition (Blue Orange, ©2024 rules, 2 to 4 players, 48 dominoes).

Sources
- Current rules, read in full: https://blueorangegames.eu/wp-content/uploads/2025/01/Kingdomino-V2-rules-UK.pdf
- French copy of the same rules, to check the tiebreak and the 2-player rules: https://blueorangegames.eu/wp-content/uploads/2025/01/Kingdomino_Nouvelle_Edition-rules-FR.pdf
- First edition (2016 to 2017), for the differences: https://blueorangegames.eu/wp-content/uploads/2017/04/KINGDOMINO_rules_ML.pdf
- No separate official FAQ was found.

Box differences (all in the guide)
- 3 players: older boxes take out 12 dominoes at random and use lines of 3. Now all 48 are used, in lines of 4, and the domino nobody chose is thrown out each round.
- 2 players: older boxes use 24 dominoes and a 5x5 kingdom, with 7x7 as a variant. Now it is all 48 and 7x7.
- First round: older boxes have each player draw any king, even another player's. Now you place your own king when it comes out.
- Older boxes don't say you must place a domino if you can, and list a "Dynasty" option (play 3 games and add the scores).

## Facts by player count
| Players | Kings each | Kingdom | Dominoes | Line |
|---|---|---|---|---|
| 2 | 2 | 7x7 | 48 | 4, two each |
| 3 | 1 | 5x5 | 48 | 4, one thrown out |
| 4 | 1 | 5x5 | 48 | 4 |
12 rounds for everyone. The last round has no new line to choose from.

## Topics (every mode covers each one, in this order)
| c | t | Rule |
|---|---|---|
| Goal | goal | Build a kingdom of dominoes around your castle |
| Goal | crowns | Each territory scores its squares times its crowns |
| Goal | none | No crowns, no points. Highest total wins |
| Set up | castle | Castle, starting square and king(s) in your color |
| Set up | pile | Shuffle all 48, stack in the box, numbers up |
| Set up | line | 4 dominoes in number order, lowest by the box, then flip |
| Set up | kings | Draw kings at random; each goes on a free domino |
| Set up | second | A second line of 4 beside it |
| Turns | order | Turn order goes down the line from the box |
| Turns | two | Place your domino, then choose the next |
| Turns | place | The castle matches any land |
| Turns | choose | Where your king stands is your turn next round. **Choice** |
| Turns | rest | Everyone does the same, then a new line |
| Connect | match | At least one half touches the same land, side to side. **Choice** |
| Connect | better | More crowns usually means later in the line |
| Connect | sides | One match is enough; other sides can touch anything |
| Limits | size | 5x5 (7x7) at most; castle anywhere in it |
| Limits | limit | Where does it still fit? **Choice** |
| Limits | must | You have to place it if you can |
| Limits | end | Last round: place only |
| Limits | discard | A domino that can't go anywhere is out |
| Score | count | What one territory is |
| Score | best | Squares times crowns. **Choice** |
| Score | total | Add them up |
| Score | win | Highest wins; ties |
| Score | bonus | Two optional bonuses |

## Rules in four piles
- First turn: goal, crowns, setup, order, two, place, choose, match.
- Most games: size, must, end, discard, scoring.
- Often played wrong: going clockwise; needing every side to match; matching at a corner; the castle having to be in the middle; more than 5 squares across; keeping a bad domino out of the kingdom on purpose; adding crowns instead of multiplying; joining two separate forests; using 5x5 with 2 players.
- Reference only: ties, bonuses, moving a placed domino, older boxes.

## The demo game
You are blue, Sam pink, Mia yellow, Leo green. `GAME` holds a full, legal 12-round game for each player count. The box's real square counts are used, but the pairs on the dominoes are made up. Every kingdom shown is legal and can be checked with `check-game.mjs`.
- Round 1: you are nearest the box with wheat|wheat, placed beside the castle. You choose the domino nearest the box again.
- Round 2: wheat|forest, turned upright. **Choice** of 3 spaces. Then you take swamp|swamp with 2 crowns, the last in the line.
- Round 3: the swamp goes below the castle, touching wheat on one side.
- Jump to round 11: forest|grass. **Choice**: above the kingdom (too tall), the gap in the bottom corner (right), below the kingdom (too tall).
- Round 12: wheat|grass fits nowhere, because both gaps are single squares.
- Final: wheat 6x0, lake 5x2=10, swamp 3x2=6, forest 3x1=3, mine 1x2=2. Total 21. With 2 players there is a ring of 12 more dominoes around it: total 37.

## Narration (final, printed from `SAY`)
Lines starting with ask, yes and no belong to Play along. Everything not asked plays as in Auto.

- goal: In Kingdomino, you build a kingdom out of dominoes. Each one shows two squares of land, and they all grow out from your castle.
- crowns: At the end, each territory scores points. That’s a group of matching squares, touching side to side. Count its squares, and multiply by its crowns. So this swamp, with three squares and two crowns, scores six.
- none: A territory with no crowns scores nothing, however big it is. The highest total wins.
- castle (2 players): To set up, everyone picks a color. Take the castle, the starting square, and both kings in that color. Put the castle on your starting square, in front of you. In this lesson, you’re blue.
- castle (3, 4 players): To set up, everyone picks a color. Take the castle, the starting square, and one king in that color. Put the castle on your starting square, in front of you. In this lesson, you’re blue.
- pile: Shuffle all forty-eight dominoes, and stack them in the box with the numbers facing up.
- line: Now take the first four. Line them up in number order, with the lowest number next to the box. Then flip each one over, in place.
- kings (2 players): Mix up the kings, and draw one. That player puts their king on any domino. The other player puts both of theirs on two more. Then the first player’s other king goes on the last domino.
- kings (3 players): Mix up the kings in one hand, and draw them one at a time. When your king comes out, stand it on any free domino. With three players, one domino is left over. Take it out of the game.
- kings (4 players): Mix up the kings in one hand, and draw them one at a time. When your king comes out, stand it on any free domino. The last player’s king goes on the domino that’s left.
- second: Then make a second line beside the first, in the same way. Four dominoes, in number order, flipped over.
- ready: Now set up your own table. If your rulebook’s setup is different, follow your rulebook. Tap the button when you’re ready to go on.
- order: Turns don’t go clockwise. The king nearest the box goes first, and then you work down the line. Right now, that’s you.
- two: On your turn, you do two things, in this order. Place the domino your king is on. Then choose your next one.
- place: So first, this domino goes into your kingdom. The castle matches any land, so your domino can go right beside the castle.
- choose: Now move your king to any free domino in the new line. Where it stands is your place in the next round. So if you take the one nearest the box, you go first again.
- rest (2 players): Then the next king down the line does the same. You have two kings each, so you each get two turns a round, even if they’re back to back. When that line is empty, draw four more dominoes to make a new one.
- rest (3 players): Then the next king down the line does the same. When that line is empty, take the domino nobody chose out of the game. Then draw four more to make a new line, and start the next round.
- rest (4 players): Then the next king down the line does the same. When that line is empty, draw four more dominoes to make a new one, and start the next round.
- match: In round two, you’re first again. You can turn a domino any way you like, but at least one half has to touch the same kind of land, side to side. Turned like this, it can’t go here, because the forest only touches wheat. Not here either, because corners don’t count. But here, wheat touches wheat.
- better: Now choose again. Dominoes with crowns usually have higher numbers, so they’re further from the box. That means a better domino often gives you a later turn. This time, you take the one with two crowns.
- sides: So in round three, that king goes last. This swamp can go below your castle, because the castle still matches any land. The swamp also touches wheat, and that’s fine. One match is all you need.
- size (2 players): Your kingdom can be seven squares wide and seven squares tall at most, counting the castle. The castle doesn’t have to end up in the middle. But the further you build one way, the less room you have the other way.
- size (3, 4 players): Your kingdom can be five squares wide and five squares tall at most, counting the castle. The castle doesn’t have to end up in the middle. But the further you build one way, the less room you have the other way.
- limit: Let’s jump ahead to round eleven. This domino matches the land up here, but it would make your kingdom too tall. The same goes for down here. This space still works.
- must: If your domino fits anywhere, you have to place it, even if you’d rather not.
- end (2 players): In round twelve, the box is empty, so there’s nothing new to choose. You just place your last two dominoes.
- end (3, 4 players): In round twelve, the box is empty, so there’s nothing new to choose. You just place your last domino.
- discard: But this one doesn’t fit anywhere, because your last two gaps are single squares. Any time a domino fits nowhere, take it out of the game. It scores nothing, and the gaps stay empty.
- count: Now score your kingdom, one territory at a time. If two groups of the same land don’t touch, or only meet at a corner, they count separately.
- best: This wheat has six squares, but no crowns, so it scores nothing. The swamp is three squares, times two crowns, so that’s six. And the lake is five squares, times two crowns, so that’s ten.
- total (2 players): Score your other territories in the same way, and add them all up. That makes thirty-seven points.
- total (3, 4 players): Score your other territories in the same way, and add them all up. That makes twenty-one points.
- win: The highest score wins. If you tie, whoever has the most squares in one territory wins. Still tied? Then it’s whoever has the most crowns.
- bonus: There are also two bonuses you can agree to use, before a game starts. Ten points if your castle is in the exact middle of your kingdom, and five if you filled every space.
- askPlace: So first, place your domino. The castle matches any land, so your domino can go right beside the castle. Tap the space.
- yesPlace: That’s the start of your kingdom.
- askChoose: Now move your king to any free domino in the new line. Where it stands is your place in the next round. So which one lets you go first again?
- yesChoose: Yes. It’s nearest the box, so you go first next round.
- noFar: That one is further from the box, so someone could go before you. Try another.
- noFarHint: Find the box. The domino next to it goes first.
- askMatch: In round two, you’re first again. You can turn a domino any way you like, but at least one half has to touch the same kind of land, side to side. Turned like this, which space works?
- yesMatch: Yes. Wheat touches wheat, and one match is enough.
- noForest: There, only the forest touches, and it touches wheat. Try another.
- noCorner: That only meets your wheat at a corner, and corners don’t count. Try another.
- noMatchHint: Look for the space where the wheat half sits right against your wheat.
- askLimit: Let’s jump ahead to round eleven. Your domino matches the land in all three of these spaces. But which one can you still use?
- yesLimit (2 players): Yes. Your kingdom stays inside seven by seven.
- yesLimit (3, 4 players): Yes. Your kingdom stays inside five by five.
- noTall (2 players): That would make your kingdom eight squares tall. Try another.
- noTall (3, 4 players): That would make your kingdom six squares tall. Try another.
- noLimitHint: Look for a gap inside your kingdom.
- askBest: Which of these three territories scores the most?
- yesBest: Yes. Five squares, times two crowns, makes ten.
- noWheat: It’s big, but it has no crowns, so it scores nothing. Try another.
- noSwamp: Three squares, times two crowns, is six. Another one beats that.
- noBestHint: Multiply the squares by the crowns.

## Play along: who does what
| t | Tap | Right | Wrong |
|---|---|---|---|
| place | Guided: the space beside the castle | | |
| choose | **Choice** of the 4 new dominoes | Nearest the box | Any other: noFar |
| match | **Choice** of 3 spaces | Below the wheat | Above: noForest. Diagonal: noCorner |
| limit | **Choice** of 3 spaces | The gap at the bottom | Above or below the kingdom: noTall |
| best | **Choice** of 3 territories | Lake, 10 | Wheat, 0: noWheat. Swamp, 6: noSwamp |

A second miss gets the matching "Hint" line. In Play along and Text, a domino picked for the wrong space moves there with a cross on it.

## Text
Same topics, one short headline and at most one line each, with the same taps and choices as Play along.

## Guide
Your turn; setup by player count; the six lands; scoring with an example; bonuses; questions:
do all sides have to match; corners; must I place; can I move a domino later; can the castle be at the edge; can I turn a domino; two of the same land that don't touch; holes; can a domino go on top of another; who goes first in later rounds; can I choose a domino that won't fit; ties; older boxes.

## Gemini's review (gemini-helium-xhigh, 2026-12-23)
It worked from this file, not the rulebook. Every rule was checked against the rulebook here.

| Suggestion | Taken | Why |
|---|---|---|
| Mention different setups while setting up | Yes | Many boxes are older. One line in `ready` |
| `end`: two dominoes left with 2 players; the box is empty in round 12, not after it | Yes | It was wrong |
| Account for every square; the 2-player ring mustn't change the three example territories | Yes | Checked by `check-game.mjs` |
| Say dominoes can be turned, and that the example is "turned like this" | Yes | Turned round, the wrong space would be legal |
| Move the bonuses before setup, or to the guide only | No | They mean nothing before scoring is explained. The line now says to agree on them before a game starts |
| Say that building one way costs room the other way | Yes | Common early mistake |
| Say a placed domino stays put | Guide only | The rulebook doesn't spell it out |
| No tap in `better` | Yes | Same action as `choose` |
| Make `choose` a guided tap | No | Turn order by position is the unusual rule here, and picking is what players really do |
| "Side to side" in `crowns` and `match`; corners in `count` | Yes | |
| Say why the swamp is legal | Yes | |
| Clearer `rest`, `kings`, `place`, `line`, `castle`, `discard`, `total`, and "times" in `best` | Yes | |
| Finish the tiebreak, and say what biggest means | Yes | The shared win is in the guide |
| Don't give away the lake's score in `crowns` | Yes | It now uses the swamp |
| More guide questions | Yes | |

## Choices made without asking
- The dominoes in the example are made up, but use exactly the squares and crowns the rulebook lists for the box.
- The rulebook doesn't name every land clearly, so the lesson says wheat, forest, lake, grass, swamp and mine, and the guide says to match by color.
- "Higher numbers usually have more crowns" comes from the dominoes pictured in the rulebook, not from a rule.
- The learner always wins the example game.
