# Patchwork: the lesson

Edition: the base game (Lookout Games, two players), current printing.

Sources (all read in full, on the publisher's own site)
- 2014 English rulebook, Lookout / Mayfair: https://www.lookout-spiele.de/upload/en_patchwork.html_Rules_Patchwork_EN.pdf
- 2024 10-year anniversary English rulebook, used as the cross-check: https://www.lookout-spiele.de/upload/en_patchworkanniversary.html_PW10_Rules_EN_web.pdf
- Game page with an official FAQ and a correction sheet: https://www.lookout-spiele.de/en/games/patchwork.html

The two rulebooks agree on every rule below. Box differences, from the FAQ:
- Older time boards have a leather patch at about space 20. Newer ones moved that one later (about space 38), because it used to arrive before there were gaps to fill. Both are fine to play.
- One patch in the original shows no button cost. That is not a misprint: it costs 0 buttons and 3 time.
- Labels on a few patches may differ between editions.

Always two players, so there is no player count to pick.

## Topics (every mode covers each one, in this order)

| t | Rule |
|---|---|
| goal | Sew a quilt. Buttons are money and points. Most points wins |
| empty | Every empty space loses 2 points at the end |
| race | Both move round the time board to the center. The game ends when both are there |
| give | A quilt board, a time token and 5 buttons each |
| time | Time board in the middle, both tokens on the start, 5 leather patches on their marked spaces |
| ring | All 33 patches in a circle around it, any order |
| neutral | Neutral token just after the smallest patch (1x2), clockwise |
| first | 7x7 special tile to one side. Last to use a needle goes first, token on top |
| three | Buy one of the next three patches, clockwise from the neutral token |
| label | Label: buttons to pay, and spaces of time |
| pay | Neutral token moves to where the patch was; pay the buttons |
| place | Put it on your quilt, turned any way, no overlapping |
| move | Move your time token that many spaces |
| behind | Whoever is furthest behind goes next, so one player can go twice or more in a row |
| now | Same space: the token on top goes first |
| pass | Or don't buy: move to the space just past the other token, 1 button for each space moved |
| income | Moving onto or past a blue button: 1 button for each button on your quilt, new patch included |
| leather | First to reach a leather patch takes it and places it at once. The only single squares |
| seven | First to fill a 7x7 square takes the special tile, 7 points |
| stop | Nobody moves past the center. The other player carries on until they are there too |
| score | Buttons + 7 for the special tile - 2 for each empty space |
| win | Most points; tie goes to whoever reached the center first |

## Rules in four piles

- First turn: goal, setup, three, label, pay, place, move, behind, pass.
- Most games: income, leather, seven, stop, score, win.
- Often played wrong: taking turns alternately; choosing any patch in the circle; forgetting income for the patch just placed; passing onto the other player's space instead of just past it; saving a leather patch for later; both players taking the 7x7 tile.
- Reference only: landing on the same space, fewer than three patches left, passing at the end, the free patch, flipping, choosing a patch that doesn't fit.

## The demo game

One full, legal game of 37 turns against Sam, found by a script and replayed by `check-game.mjs`. You go first. Labels and shapes follow the usual printed ones from memory and were not checked patch by patch, so nothing in the lesson depends on them.

1. You have 5 buttons. The next three patches cost 7, 3 and 10, so only the middle one is affordable. The fourth costs 2, to tempt people. You buy the 3-button patch: 2 buttons left, time space 2.
2. Sam is on 0, buys a patch, moves to 1. Still behind, so Sam goes again and moves to 3.
3. You have 2 buttons, and the next three cost 7, 10 and 5. You pass from 2 to 4 (just past Sam on 3): 2 buttons.
4. Three quick turns. Then you have 7 buttons and spend them all on a 7-button patch with 3 buttons on it. Space 6 to 12 passes a blue button: 1 + 3 = 4 buttons.
5. Jump: you move from 35 to 38 and take a leather patch, into a gap in your quilt.
6. Jump: your last patch completes a 7x7 square and takes you to the center (space 53). Sam's last patch says 3 time, but there is only one space left, so Sam stops in the center.
7. You: 32 buttons + 7 - 12 (6 empty spaces) = 27. Sam: 35 - 30 (15 empty spaces) = 5.

## Narration

Shared by Play along and Auto, except where marked.

Goal
- goal: In Patchwork, two players each sew a quilt. Buttons are your money, and they're also your points. The most points wins.
- empty: Cover as much of your quilt board as you can. Every empty space loses you two points at the end.
- race: This is the time board. You both move around it, from the start to the center. When you've both reached the center, the game ends.

Set up
- give: To set up, you each take a quilt board, a time token, and five buttons. Keep the rest of the buttons in a pile beside you.
- time: Put the time board in the middle, with both time tokens on the start. Then put the five leather patches on their marked spaces.
- ring: Lay all the other patches in a circle around it, in any order.
- neutral: Find the smallest patch, with just two squares. Put the neutral token right after it, going clockwise.
- first: Put the seven by seven tile to one side. Whoever last used a needle goes first. Put their time token on top, because when both are on one space, the top one goes first.
- ready: Now set up your own game. Tap the button when you're ready to go on.

Buy
- three: On your turn, you either buy a patch, or pass. To buy, choose from the next three, going clockwise from the neutral token.
- label: The label shows the price: buttons to pay, and an hourglass for time. You have five buttons, so you can buy this one. It costs three buttons, and two spaces of time. (Auto only)
- pay: Move the neutral token to where the patch was, and pay the buttons.
- place: Then put the patch on your quilt board. You can turn it any way you like, but it has to stay on the board, and patches can't overlap. (Auto only)
- move: Last, move your time token. The label says two, so you move two spaces.

Turns
- behind: You don't simply take turns. Whoever is furthest behind on the time board goes next. Right now, that's Sam.
- again: Sam buys a patch, and moves one space. Sam is still behind you, so Sam goes again. (Auto only)
- now: Now you're behind, so it's your turn.
- pass: If you can't afford a patch, or don't want one, move to the space just past the other player. You get one button for each space you move. That's two buttons. (Auto only)

Bonuses
- later: A few turns later, you have seven buttons, and spend them all on this patch.
- income: Each time you reach or pass a blue button on the time board, you get paid. Collect one button for every button printed on your quilt, even on the patch you just placed. That's four. (Auto only)
- more: You get paid like this every time, so patches with buttons on them pay you again and again. (Auto only)
- leather: Later on, you're the first to reach a leather patch. Take it, and put it in any empty space on your quilt, right away. It's the only kind of patch that fills a single space.
- seven: Near the end, this patch completes a full square, seven spaces wide and seven tall. Only the first player to do that gets the special tile, worth seven points.

End
- stop: That takes you to the center, so you get paid one last time, and you're finished.
- sam: Sam keeps going until Sam gets there too. This patch says three spaces, but nobody moves past the center.
- score: Now count the buttons you collected, not the ones printed on your quilt. You have thirty-two.
- minus: Add seven for the special tile. Then lose two points for every empty space. You have six, so that's minus twelve.
- win: That's twenty-seven points, and Sam has five. The most points wins. If it's a tie, whoever reached the center first wins.

## Play along (ask / move / reply)

Everything not listed plays as in Auto.

| t | Ask | Move | Reply |
|---|---|---|---|
| label | The label shows the price: buttons to pay, and an hourglass for time. You have five buttons. Tap a patch you can buy. | real choice: the 3-button patch | It costs three buttons, and two spaces of time. |
| place | Now put the patch on your quilt board. Tap the board. | tap | You can turn it any way you like, but it has to stay on the board, and patches can't overlap. |
| behind (again) | Sam buys a patch, and moves one space. So who goes next? Tap their time token. | real choice: Sam | Sam is still behind you, so Sam goes again. |
| pass | You can't afford any of these patches. So move to the space just past Sam, and get one button for each space you move. Tap the space you move to. | real choice: space 4 | That's two spaces, so you get two buttons. You can do this even when you could afford a patch. |
| income | You passed a blue button on the time board, so you get paid. Collect one button for every button printed on your quilt, even on the patch you just placed. How many do you collect? | real choice: 1, 3 or 4 | One, and three more. You get paid like this every time, so patches with buttons on them pay you again and again. |

## Wrong answers

- 7-button or 10-button patch: You only have five buttons. That one costs seven / ten.
- The fourth patch: That one is too far along. You can only choose from the next three.
- Second miss: Look for a price of five buttons or less, in the next three patches.
- Your own token (who goes next): You're on space two, and Sam is only on space one. Whoever is behind goes next.
- Sam's space (pass): That's Sam's space. Go one further.
- Two past Sam: That's too far. Stop just past Sam.
- Second miss: It's the very next space after Sam's token.
- 1 button: That's just the first patch. The one you just placed counts too.
- 3 buttons: That's just the new patch. Count the other one as well.
- Second miss: Count the buttons printed on both patches.

## Text

One headline and at most one supporting line a step, with taps in the same places as Play along.

## Guide

Pieces: patch, its label, printed buttons, button tiles (1, 5, 10 and 20), quilt board, time board, time token, neutral token, leather patch ("special patch" in the rulebook), special tile. Then a turn summary, a scoring summary, and:
- Do we take turns? No. Whoever is furthest behind on the time board goes, even several times in a row.
- We're on the same space. Whoever landed there last is on top, and goes first.
- Can I pick any patch? Only the next three clockwise from the neutral token.
- Can I flip a patch over? The rulebook only says you can turn it any way you like. Agree before you start.
- Can I buy a patch that doesn't fit, or keep it for later? No. You have to place it straight away.
- Can I move a patch later? No (our reading: the rulebook never lets you).
- Can I pass if I could afford a patch? Yes.
- Does the patch I just bought pay out? Yes. You place it before you move.
- What if I pass two blue buttons in one move? You get paid for each.
- Do I have to land exactly on a blue button or leather patch? No, passing it counts.
- What if the leather patch is already gone? You get nothing.
- Can we both get the special tile? No, only the first.
- Fewer than three patches left? Choose from what's there.
- Passing near the end: buttons only for the spaces you really move.
- A patch with no price: it's free, but costs 3 time.
- Our leather patches are in different places: older boards have one of them earlier.
- Which side of the time board? Either. They only look different.
- Do I count the buttons printed on my quilt at the end? No, only the ones you've collected.
- Ran out of button tiles? Nothing in the rulebook; use anything as a stand-in.

## Choices made without asking

- The time board is drawn as a square spiral of patches, like one side of the real board, because it is far easier to read on a phone than the round side.
- "Leather patch" is used instead of the rulebook's "special patch", because it is easy to mix up with "special tile". The guide gives both names.
- The leather patches sit where newer boards have them.

## Gemini's review (gemini-helium-xhigh)

| Suggestion | Taken | Why |
|---|---|---|
| Name the hourglass, and separate the price from the buttons printed on the patch | Yes | The easiest thing to mix up. The second part is said at income, where it matters |
| Say patches must stay on the board | Yes | |
| Say "a blue button on the time board" and "printed on your quilt" | Yes | Buttons mean three things here |
| At the end, count the buttons you collected, not the printed ones | Yes | |
| Move "the token on top goes first" to setup, where the tokens really are stacked | Yes | |
| Say you get paid one last time in the center | Yes | True, and easy to miss |
| Say you either buy or pass from the start | Yes | |
| Any empty space for a leather patch | Yes | |
| The 7x7 must be full, and only the first player gets the tile | Yes | |
| Mention that patches with buttons keep paying | Yes | An early choice that matters |
| Correct our note on the moved leather patch; name "special patch" in the guide; extra guide questions | Yes | The guide now covers passing past a button, price labels, the 7x7 and minus scores |
| Drop the tap for the leather patch | Yes | It repeats placing |
| Drop the tap for placing the first patch | No | Placing is half the game, so the learner does it once |
| "Five buttons' worth of button tiles" | Guide only | Clumsy aloud. The guide lists the 1, 5, 10 and 20 tiles |
| Say the 7x7 doesn't end the game | No | The next line shows play going on |
| "The token underneath" wins a tie | No | "Reached the center first" is clearer |
| A second setup button to skip ahead | No | The chapter bar and the next button already do it |
