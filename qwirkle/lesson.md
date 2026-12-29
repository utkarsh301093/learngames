# Qwirkle: lesson plan

## Sources and edition
- **Main source:** MindWare's "Color blind friendly rules", © 2023, for the current game with a bag. Copy hosted by Arlington Heights Memorial Library: https://lot.ahml.info/QwirkleCB.pdf
- **Second source:** MindWare's original rulebook, © 2006. Copy hosted by Ann Arbor District Library: https://aadl.org/files/catalog_guides/Qwirkle%20Instructions.pdf
- MindWare's own download page refused automated access, so the libraries' copies of its rulebooks were used. No separate official FAQ was found.
- The lesson follows the 2023 rules. The two agree on lines, starting, scoring, the Qwirkle bonus and the end.

| Rule | 2023 | 2006 |
|---|---|---|
| Where tiles are drawn from | The bag | Tiles face down on the table |
| Can't play anything | Only says you *may* trade | You *must* trade some or all |
| Trading limit | No more tiles than are left in the bag | Not mentioned |
| Tie at the end | Shared win | Not mentioned |

**Not covered by either:** what to do if you can't play once the bag is empty, or if nobody can play. The guide says so, and suggests passing.

## Rules in four piles
**Needed for the first turn:** goal; the tiles; a line shares one color or one shape; no repeats; draw 6; who starts; play one or more tiles in one line; draw back up to 6.

**Needed later in most games:** a tile must fit every line it joins; tiles from one turn needn't touch each other; a tile in two lines scores in both; Qwirkle bonus; trading; the empty bag; the end bonus.

**Often played wrong:**
- Repeating a tile in a line (two green circles in a line of circles).
- Matching one neighbour but not the other.
- Scoring only the new tiles, not the whole line.
- Counting a crossing tile once.
- Playing tiles from one turn in two separate lines.
- Trading and also playing.

**Reference only (guide):** trading limits; can't play with an empty bag; joining two lines; two Qwirkles at once; ties; older boxes; the marks for color-blind players.

## Topics (every mode covers these, in this order)
| Chapter | Topic | Rule |
|---|---|---|
| Goal | goal | Build lines of matching tiles; most points wins |
| Goal | tiles | 6 shapes x 6 colors, 3 of each, 108 tiles |
| Goal | color | A line can be all one color, every shape different |
| Goal | shape | Or all one shape, every color different. No repeats, so never more than 6 |
| Set up | bag | All tiles in the bag, mixed; one player keeps score |
| Set up | hand | 6 tiles each, hidden |
| Set up | ready | Stop to set up the real game |
| Set up | start | Most tiles that could make one line goes first; repeats don't count; a tie goes to the oldest |
| Placing | open | The first player plays that set, 1 point a tile |
| Placing | draw | Draw back up to 6; play goes clockwise |
| Placing | next | Sam adds two circles under your green one: a line of 3 |
| Placing | several | One tile or several. Several share a color or shape and go in one line. They connect to tiles on the table |
| Placing | pick | Which tile fits this line? You score the whole line |
| Placing | apart | Tiles from one turn needn't touch each other, if the line has no gaps |
| Placing | spot | A tile has to fit every line it joins |
| Scoring | cross | A tile in two lines scores in both |
| Scoring | five | A line of 5 invites the next player to finish it |
| Scoring | qwirkle | A line of 6 scores 6, plus 6 |
| Trading | swap | Trade tiles instead of playing: no points. Can't play? You have to trade |
| End | rest | Bag empty: keep playing, no drawing |
| End | last | First to run out ends the game and gets 6 points |
| End | score | Most points wins |

## The example game (fixed, not random)
First letter is the color (R O Y G B P), second the shape (o circle, s square, d diamond, c clover, b starburst, x cross). Places are column,row.

You draw Gs Go Gx Go Bo Yd. Your largest set is 3 (four greens, but two are the same). Everyone else has 2.

| Round | You | Sam | Mia (3+) | Leo (4) |
|---|---|---|---|---|
| 1 | Gs 0,0 Go 1,0 Gx 2,0 = 3 | Ro 1,1 Yo 1,2 = 3 | Px 2,-1 Ox 2,-2 = 3 | Ps 3,-1 Pd 4,-1 = 3 |
| 2 | Bo 1,3 = 4 | Bc 0,3 Bd 2,3 = 3 | Rs 0,-1 Bs 0,-2 = 3 | Rd 4,-2 Gd 4,-3 = 3 |
| 3 | Yd 2,2 = 2 + 2 | Oo 1,4 = 5 | Yx 2,-3 = 4 | Os 0,-3 = 4 |
| 4 | Po 1,5 = 6 + 6 | trades 3 | plays on | plays on |

After that, `make-game.mjs` finishes the game legally for each player count, and those turns are played quickly on screen. In each one the bag runs out, you play your last tile, and you win: 177-149 (2 players), 120-101-101 (3), 103-72-73-68 (4).

Opening draws are fixed too. You draw Rb Oc Ps after round 1 (no more circles, so only one tile fits in **pick**), then Os, Yx or Ox after round 2 (2, 3 or 4 players), then Po after round 3.

## Play along (ask / move / reply)
Everything not listed plays as in Auto.
1. **open**, guided. Ask: "The first player has to play that set. Tap one of your three different greens." Reply: "That's a line of three tiles, so you score three points."
2. **draw**, guided. Ask: "To end your turn, draw back up to six tiles. Tap the bag." Reply: "You played three, so you draw three. Then play goes clockwise."
3. **pick, a real choice.** Ask: "It's your turn. Which of your tiles can go at the bottom of the circles?" Nothing is highlighted but the space.
   - Green circle: "There's already a green circle in this line, and nothing can repeat."
   - Yellow diamond: "It matches the yellow tile above, but this line is all circles."
   - Any other: "This is a line of circles, so it needs another circle."
   - Second miss: "Look for a circle, in a color that isn't in the line yet."
   - Blue circle is right: "Blue isn't in this line yet, so it fits. You score the whole line, not just the tile you added. That's four points."
4. **spot, a real choice.** Ask: "Now use your yellow diamond. Which of these three spots can it go in?" All three touch a matching tile.
   - Left of the yellow circle: "It matches the yellow circle, but it would also touch the blue clover below. Those two don't match."
   - Right of the blue diamond: "It matches the blue diamond, but the rest of that line is blue."
   - Second miss: "It has to fit every line it joins, across and down."
   - Right of the yellow circle is right: "Yes. Across, it makes a line of yellow. Down, it makes a line of diamonds."
5. **cross, a real choice.** Ask: "That one tile is now part of two lines. How many points do you score?" Buttons 2, 3 and 4.
   - 2: "That's just one of the lines. You score both."
   - 3: "The yellow diamond is in both lines, so count it twice."
   - Second miss: "It's two tiles across, and two tiles down."
   - 4 is right: "Yes. Two across, and two down, makes four."
6. **qwirkle**, guided. Ask: "You have a purple circle, the only color missing. Tap it, to finish the line." Reply: "Six tiles in a line is a Qwirkle. That's six points, plus a bonus of six, so you score twelve."

## Auto
- goal: "In Qwirkle, you build lines of matching tiles. Lines score points, and the most points at the end wins."
- tiles: "There are six shapes, in six colors. The bag holds three of every tile."
- color: "A line can be all one color, with every shape different."
- shape: "Or it can be all one shape, with every color different. Nothing repeats in a line, so it can never be longer than six tiles."
- bag: "Put all the tiles in the bag and mix them up. Choose someone to keep score on paper. There’s no board, so leave plenty of space in the middle."
- hand: "Everyone draws six tiles, and keeps them hidden from the others."
- ready: "Get your own game to this point, then carry on." (waits)
- start: "To see who goes first, find the most tiles in your hand that could make one line. You have four greens, but two are the same, so that's three. Everyone else has two, so you start. If it's a tie, the oldest of those players goes first."
- open: "The first player has to play that set. Your three greens make a line, and each tile is worth a point, so you score three."
- draw: "Then draw from the bag until you have six tiles again. That ends your turn, and play goes clockwise."
- next: "Sam adds a red circle and a yellow circle, under your green circle. Now there's a line of three circles, so Sam scores three."
- several: "You can play one tile, or several. If you play several, they must all share one color, or all share one shape. And they all go in one line, not two. That line has to join the tiles on the table."
- pick: "It's your turn. You can't add your green circle to the line of circles, because there's already a green one in it. But the blue circle fits. You score the whole line, not just the tile you added. That's four points."
- apart: "Sam plays a blue clover to the left of your blue circle, and a blue diamond to the right. They don't touch each other, but they're in one line with no gaps, so that's allowed. Sam scores three."
- spot: "A tile has to fit every line it joins. Your yellow diamond can't go here, because it doesn't match the blue clover below. But it can go on the other side. Across, it makes a line of yellow. Down, it makes a line of diamonds."
- cross: "When a tile is part of two lines, you score both. That's two points across, and two points down, so four."
- five: "Sam adds an orange circle, and scores five. But be careful. A line of five is easy for the next player to finish."
- qwirkle: "You have a purple circle, the only color missing. Six tiles in a line is a Qwirkle. That's six points, plus a bonus of six, so you score twelve."
- swap: "On your turn, you can trade tiles instead of playing. Sam puts three aside, draws three new ones from the bag, then mixes the old ones into the bag. That's the whole turn, for no points. If you can't play anything, you have to trade."
- rest: "Keep taking turns. Once the bag is empty, play on without drawing."
- last: "You play your last tile. The first player to run out of tiles ends the game right away, and gets six extra points. Tiles the others still hold don't count."
- score: "Then compare scores. You have [177], the most, so you win. If it's a tie, you share the win."

## Text
One screen per topic: a short headline and at most one supporting line. The learner makes the same moves, with the same wrong answers.

## Guide
A turn in four lines; all 36 tiles with names; right and wrong lines; scoring; and:
- Can I play tiles in two different places? Only if they're all in one line.
- Do I score tiles that were already there? Yes, every tile in each line you make or add to.
- Does a tile by itself in one direction score? No. A line is two or more tiles.
- Can I join two lines? Yes, if the joined line is still all one color or shape, with no repeats and no more than six.
- Two Qwirkles in one turn? Each gets the bonus.
- Can I trade when I could play? Yes. You can't trade more tiles than are left in the bag.
- Can I trade and play? No.
- The bag is empty and I can't play. The rulebook doesn't say. Pass, and if nobody can play, stop there with no bonus.
- Can I move tiles already on the table? No, you only add.
- Tie? You share the win.
- No bag in our box. Older boxes: tiles face down on the table.
- What are the small marks? One for each color, for players who find colors hard to tell apart. Some newer boxes print them.

## Choices made
- The rulebook's word is "trade", so the lesson says trade throughout.
- Shapes are named circle, square, diamond, clover, starburst and cross. The rulebooks say "criss-cross" (2006) or "X" (2023) for the last.
- "If you can't play, you have to trade" comes from 2006. 2023 leaves no other option while the bag has tiles.
- Each color has its own small mark in the middle of the shape, the same marks the 2023 rules use.

## Gemini's review (gemini-helium-xhigh, 2026-12-23)
| Suggestion | Taken? | Why |
|---|---|---|
| Mia's second play touched nothing with 3 players | Yes | A real mistake. Mia's and Leo's second plays are swapped, and the scripts now stop on an unconnected play |
| Fix the opening draws and list them | Yes | They were already fixed in the script, but the plan didn't say so |
| Say "every line it joins", not "every tile it touches" | Yes | The third spot does match the one tile it touches |
| Reword lines that only make sense on screen | Mostly | "left of your blue circle", "under your green circle", "from the bag". The screen shows the rest |
| Say that play stops at once and leftover tiles don't count | Yes, in "last" | Other tile games take points off |
| Say ties are shared, and use each player count's own total | Yes, in "score" | The totals already changed with the player count |
| Show one line beside two separate lines | Yes, in "several" | A common mistake |
| Say there's no board and leave space | Yes, in "bag" | Useful before the first tile goes down |
| Explain the small marks in "tiles" | Yes, as a label | They are on every tile the learner sees |
| Give trading its own chapter | Yes | It isn't scoring |
| Drop the tap for the last tile | Yes | No decision in it |
| Drop the tap for the Qwirkle | No | It's the best moment of the game, and costs one tap |
| Add a choice: how many tiles in your largest set? | No | The narrator shows it, and "pick" already tests repeats |
| Say how the game ends in "goal" | No | It means little before the bag has been introduced |
| Put the trading limit in the narration | No, guide only | It matters for a turn or two at the end |
| "Have to trade" belongs to 2006, not 2023 | Kept | 2023 leaves no other option while the bag has tiles. The table above records the difference |
