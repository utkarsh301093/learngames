# Learn Rummikub

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 4 players, with the classic 106-tile set.

- `lesson.md`: the checked rules with their sources, the lesson plan, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `RACKS` and `ROUNDS` are the example game, `M()` holds every move of the lesson, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the basic moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `check-game.mjs`: replays the example game for every player count and stops on an illegal move. Run it after changing `RACKS` or `ROUNDS`.
- `check-flows.mjs`: checks that the three modes cover the same topics, leave the same table after each one, and answer every tap. Add `times` to compare clip lengths with the movements.
- `learn-rummikub.html`: generated. One file with the voice inside, for sharing or offline use.

**The example game is really played.** Tiles are written as color and number (`B7` is the blue seven, `B7'` its second copy, `J` a joker). `ROUNDS` lists every turn: `+K7` draws that tile, and `a=R5 R6 R7` makes the table set called `a` hold exactly those tiles. Your score at the end is worked out from what the others have left, but it's also spoken in `SAY`, so change both.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line.

Rules follow the publisher's English rulebook for the classic set (2019 printing). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/rummikub/
