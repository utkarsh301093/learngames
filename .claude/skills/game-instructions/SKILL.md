---
name: game-instructions
description: What good instructions for a board or card game look like, and how to design them. Use whenever the user wants to teach, explain, or build a tutorial, how-to-play, rules guide, walkthrough, narration script or interactive lesson for any tabletop game ("let's do Catan next", "add another game", "explain how to play Uno"), and when reviewing or improving an existing one, even if they don't say "instructions".
---

# Game instructions

The reader is sitting at a table with people waiting. They want to start playing, not master the game. Good instructions get a complete beginner into a correct first game as fast as possible.

Judge every sentence, animation and tap by one question: **does a beginner need this to set up, take their turns correctly, or avoid ruining their game early on?** If not, cut it or move it to a reference they can open mid-game. The last part matters in games where an early choice is costly: Catan players need to know what makes a good starting spot before placing, and Ticket to Ride players need to know that unfinished routes lose points.

## Match the request

- **A quick explanation in chat:** use the order and wording below, plus the rulebook check. Keep it short; no app.
- **A narration script:** add the audio guidance.
- **A tutorial to build:** use everything here, and follow the steps in `BUILD.md` beside this file.
- **A review of an existing one:** check it against every section, quote the exact line or screen, and sort findings into wrong, confusing, and polish.

## The core rule: show each rule happening

Physical rules (draw, place, trade, pass, flip) should be *seen as an action, on pieces that look like the real ones, at the moment they are explained*. Say "draw a card" while a card leaves the pile and lands in a hand. Beginners copy what they see; a still picture beside a sentence makes them translate it into an action themselves.

A quick test for these: turn off all words. Could someone still follow roughly what the player did? If not, it is a slideshow.

Some rules have no movement: limits, things you can't do, timing, scoring. Don't invent movement for them. Show the moment they matter: a blocked move beside a legal one, or points adding up on a finished board.

## Before writing

1. **Read the official rulebook**, not memory or a video, and check for an official FAQ or corrections. Editions differ (Exploding Kittens deals 7 cards now, 4 in older boxes). Note the edition used, and tell players to follow their own box where it differs. If you can't get the rulebook, say so and ask; don't fill gaps from memory.
2. **Study a well-liked how-to-play video**, if the user gives one or your tools can open one. Look at the frames as well as the transcript, if you can: order, what is on the table during each sentence, and pace. List what it skips or gets wrong. Match its clarity and fill its gaps; don't copy its words.
3. **Work out what kind of game it is**, because this changes the lesson (see the next section).
4. **Sort the rules into four piles:**
   - *Needed for the first turn*: teach these.
   - *Needed later in most games*: teach briefly.
   - *Often played wrong*: habits from other games or house rules (stacking Draw 2s in Uno, money on Free Parking in Monopoly). Teach the correct rule beside the action it belongs to.
   - *Edge cases and advanced play*: reference only.

## How the kind of game changes the lesson

| If the game has | Then |
|---|---|
| Everyone acting at once (7 Wonders, Sushi Go!) | Teach a round instead of a turn |
| A step where the game acts (Pandemic) | Teach it as part of the loop, not as an extra |
| Different rules per player (Root) | Teach what everyone shares, then each player's own part separately |
| Points deciding the winner (Ticket to Ride, Azul) | Say early what scores, during play and at the end, and work through a full example last |
| Many unique cards (Wingspan) | Teach how to read a card, the symbols and repeated words, with 2 or 3 examples. Don't explain every card |
| Hidden roles (Avalon) | Tell players not to deal or look at real roles until the rules are done |
| Hidden or unusual views (Hanabi, Codenames) | Label whose view the screen is showing |
| Sealed or story content (Pandemic Legacy) | Never reveal it. If the box teaches itself, support that instead of replacing it |
| An official beginner setup or mode | Use it for the first game |
| A big board | Show the whole board once, then zoom in so pieces stay readable on a phone |

## Order

Follow the order a beginner's questions arrive in. Adapt it to the game; skip a step that doesn't apply rather than inventing something to fill it.

1. **Goal**: how you win, and what knocks you out or ends the game. One or two sentences. Everything after makes sense only against this.
2. **What's on the table**: the main areas, and how to read a typical card, tile or board. For a simple card game this can be a few seconds inside another step.
3. **Setup**: exact steps for *their* player count ("add 3 kittens"), with the general rule beside it ("one fewer than the number of players"), and who goes first. Let people skip it if the game is already laid out. Split a long setup into stages (board, supplies, each player's area), each with its own checklist. Mention an optional step at the moment it can still be done, not after.
4. **A normal turn or round**: the repeating loop, start to finish, then how play moves on.
5. **The key moment**, if there is one: the event the game revolves around, and what to do.
6. **Everything else**: add one system at a time, each building on the last (in Catan: resources, building, trading, the robber). Give each its effect and, if it isn't obvious, when you would want it.
7. **How it ends**: what triggers the end, who wins, and tiebreakers. If points decide it, score one finished example, including lost points.

A brief glimpse of play alongside the goal is fine. Don't start by asking the learner to act in the middle of a turn: it feels interactive, but they have no goal or context to hang it on.

For heavier games, say what can safely be ignored until it comes up. Don't front-load every exception.

## Wording

- Plain, direct and short. One idea per sentence, and roughly 15 to 20 words on a screen. Go over rather than split one rule across two screens.
- Say what to do, then why only if it helps them remember: "Skip ends your turn without drawing. Perfect if you know a kitten is next."
- Use the exact names printed on the components, always the same ones, so players can match them to what they are holding. Show or explain a game word when it first appears.
- Use real numbers, not "the appropriate number".
- State the exception beginners will hit straight away next to its rule ("Nope works on everything except Exploding Kittens and Defuses").
- Leave out jokes, chants, hype and pep talk. They slow the explanation.
- Write your own explanations and draw your own art. Don't copy rulebook text, card art or logos, and label the guide unofficial.

## Audio and text are two different designs

When building a tutorial, offer both. Design each from its own situation; don't read the text aloud or print the narration as the text version.

Audio comes in two modes, so the learner picks from three on the first screen: **Play along** (the main choice: listen, and make the key moves yourself), **Auto** (it plays by itself, start to finish) and **Text**. The user asked for this after finding that an audio lesson nobody could touch taught less.

| | Audio | Text |
|---|---|---|
| Usual situation | A group watching or listening, hands on the real game | One person, own screen, own pace |
| Feels like | A tight how-to-play video | Playing a guided practice game |
| Learner does | Play along: makes the key moves when the narrator asks. Auto: watches; stops only to set up the real game | Makes the moves |
| Words | Flowing speech, timed to the action | A short headline and at most one supporting line |
| Controls | Play/pause, back, next, speed, captions, chapters | Next, back, chapters, and tapping the pieces |

**Keep one list of topics for both.** Two separately written versions drift, and one quietly loses a rule. Write the list first, one entry per rule or card, and check that both versions cover every entry. The piece guide needs every piece and the rules people look up mid-game, not setup. Use it for switching too: someone who switches while learning about Nope should land on Nope, not at the start of the chapter.

For audio, write for the ear: no "see below", and break long lists into groups of two or three. Start each movement on the word that names it, using the measured length of the recording rather than a guess. Resume from where it was paused. A light game takes roughly 2 to 3 minutes; a heavier one needs longer, or separate parts. Don't drop a needed rule to hit a time.

**Play along is its own script, not Auto with pauses.** Each interactive step has three parts:
1. *Ask*: the rule, then exactly what to do ("To end your turn, draw a card. Tap the draw pile."). Nothing is tappable until the line ends; then the piece lights up and the instruction stays on screen.
2. *Move*: the piece moves the moment it is tapped.
3. *Reply*: a short line spoken over the result, saying what it did or what happens next ("Then the next player goes, clockwise").

Wrong picks get a spoken reason too, and a clearer hint after the second. Waiting never times out, and a skip button lets a group move on. Don't make every line a tap: use the same test as below, and let the rest play as in Auto. Both modes must leave the table in the same state after each topic, so switching works.

## Interact only where doing teaches

Use a tap when the learner has to **do or decide something they will do in the real game**. There are two kinds:

- **Guided moves**, for the few actions that make up the game: draw a card, place a piece, use the card that saves them. Point clearly to the one thing to tap. Once per action is enough.
- **Real choices**, where they must apply a rule: which card gets them out of trouble, or which spot is legal. Don't highlight the answer. Put these where beginners most often go wrong. One or two is plenty for a light game; a heavier game can use more.

Explain wrong picks by consequence ("you'd still have to draw the kitten") and let them try again, with a clearer hint after a second miss. Accept every answer that is actually correct. If the lesson needs one particular answer, set up the situation so that only that one works.

Use a plain "Next" for facts, setup and anything they would only be tapping to get past.

## Look and feel

- Take the look from the game's own world: its colors, materials and mood. The first Exploding Kittens design was near-black with one bright accent, which could have been any app; a yellow comic table with bomb red could only be this game.
- Make the table the picture. Pieces should be recognizable from the real game: same shapes, similar colors, and the printed names.
- Show one idea at a time. Things that happen together, like both sides of a trade, should move together. Dim what isn't relevant, except when the learner is choosing and needs to see it.
- Pieces travel between places (pile to hand to discard). They don't appear and vanish, because the path is part of the rule.
- Keep the main sentence in one steady place, large enough for a group to read around a phone. Put short labels on the pieces themselves.
- Don't rely on color alone to tell pieces apart, make tap targets comfortably large, and respect the device's reduced-motion setting.
- Show progress as named chapters people can jump to. Someone will always join late or want one part again.
- Keep a card or piece guide one tap away throughout, and open it at the end. Include the questions people argue about mid-game. Opening it pauses the audio.

## Before calling it done

- [ ] Every number, effect and exception is checked against the rulebook, for every player count.
- [ ] Physical rules are visibly acted out, and the words and movement land together.
- [ ] Every type of piece, symbol and repeated word is explained somewhere (without spoilers). "Just do what the card says" is where beginners get stuck.
- [ ] Audio and text both cover the full topic list, and the guide covers every piece.
- [ ] The demo game itself is legal: right hand sizes, turn order and pile contents.
- [ ] All three modes (Play along, Auto, Text) were run from start to finish at phone size, including wrong taps, every correct answer to each choice, back, pause and resume, switching and chapter jumps.
- [ ] What wasn't checked is stated plainly, such as listening to the voice or trying a real phone.

Then suggest the best test of all to the user: give it to people who have never played and watch their first few turns. Fix wherever they hesitate or reach for the rulebook.

## Worked example

`exploding-kittens/` in the Learning Games project, if it is available, is a version the user called broadly good (not yet tried with real beginners). Read its `README.md` first, then in `index.html`:
- `SAY` is the narration, and `AUDIO` times card moves to it.
- `AUDIO` also holds Play along: `or([play along steps],[auto steps])`, with `ask…`, `yes…` and `no…` lines in `SAY`.
- `TEXT` is the reading flow.
- `V` and `layout()` are the table: lessons change the game state, and every piece moves to where the state says it is. This lets both formats share one table, and lets any chapter be rebuilt by replaying the earlier steps. Keep randomness out of those steps, or replaying gives a different table.

Reuse that approach, but design the lesson, pieces and look from the new game rather than reskinning this one. The layout only fits a small card game, not a board. Narration ships as recorded clips because some browsers report speech as finished without speaking.

Three details worth copying:
- Every step in both flows names its topic (`t`), and switching uses it to land on the same rule.
- Its one real choice accepts either correct card, and the next two steps follow from the one picked.
- Pausing holds the recording and the card movements together, then carries on from the same point.
