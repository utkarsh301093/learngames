# Learn Everdell

A beginner tutorial for the base game, 2 to 4 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Seven chapters, about 5 minutes in Auto.

- `lesson.md`: the plan. Sources, every rule taught, the example game, wrong answers, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `M()` holds every move of the example game, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the single changes that moves are made of.
- `check-game.mjs`: run `node check-game.mjs` after changing a lesson or the example game. It plays all three modes for every player count without a browser, and stops on an illegal move, a missing line, or modes that leave different tables. It doesn't draw the table, so look at changed steps in a browser too.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `learn-everdell.html`: generated. One file with the voice inside, for sharing or offline use.

**How the table works.** The board is 1000 units wide. `CAM` names the views of it (`all`, `tree`, `river`, `meadow`, `forest`, `haven`, `journey` and more), and `V.set({cam:'river'})` moves to one. A worker's place is `home`, `T:spring` (on the tree), `R0` to `R7` (river spaces), or a letter for the forest, an event, the Haven, the Journey or Sam's Inn. Your city, hand and resources sit below the board and share the space with it, in `layout()`.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. The pace is in `PACE`; measure it again if you change the voice.

The Traveler's Expedition event shows 3 cards needed. That number was hidden in the rulebook's picture, so check it against a real copy. Two of the forest cards are made-up examples.

Rules follow the English rulebook of the base game. Everdell Duo, Farshore and the expansions aren't covered. Unofficial: original artwork and wording.

Play it: https://learngames.app/everdell/
