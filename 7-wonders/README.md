# Learn 7 Wonders

A beginner tutorial for the base game, 3 to 7 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Not for 7 Wonders Duel or Architects.

- `lesson.md`: the checked rules with their sources, the lesson plan, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `M()` holds every move of the example game, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the basic moves.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `check-game.mjs`: checks that the example game is legal for every player count: the right cards, costs, coins, shields and scores. Run it after changing `PLAN`, `CARD` or `END`.
- `check-flows.mjs`: checks that the three modes cover the same topics and leave the same table after each one. Run it after changing `TEXT`, `AUDIO` or `M()`.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `learn-7-wonders.html`: generated. One file with the voice inside, for sharing or offline use.

**The example Age I is really played.** `PLAN` lists what each player does each turn, and the dealt hands are worked out from it, so a card seen in one hand turns up in the next. After one turn of Age II it jumps to the end, with made-up scores.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. The pace is in `PACE`; measure it again if you change the voice.

Rules follow the 2020 edition. Unofficial: original artwork and wording, and the Wonder board is an example of our own.

Play it: https://learngames.app/7-wonders/
