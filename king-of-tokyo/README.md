# Learn King of Tokyo

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 6 players.

- `lesson.md`: the checked rules with their source, the lesson plan, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `Rules` applies the real rules to the dice, `V` holds the basic moves, `M()` is every move of the example game, `AUDIO` times those moves to the narration for Play along and Auto, and `TEXT` is the reading version.
- `check.mjs`: run `node check.mjs` after changing the example game or a lesson. It checks that the game is legal for every player count, that the three modes cover the same topics and leave the same table, and that every tap has an answer. Add `times` to compare each clip with its moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-king-of-tokyo.html`: generated. One file with the voice inside, for sharing or offline use.

**The dice are fixed, the results are not typed in.** `R1`, `R2`, `HIT` and `M()` hold the rolls (C smash, H heart, E energy); points, damage, energy and who enters Tokyo come from `Rules`. With 5 or 6 players, Sam goes into Tokyo Bay.

**Yield or stay is a free choice.** `S.esc` stores it, and the next turn follows from it. Auto always yields. Keep both branches the same length.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line.

Rules follow IELLO's rulebook (November 2023), without expansions. Unofficial: the monsters, example Power cards, artwork and wording are original.

Play it: https://learngames.app/king-of-tokyo/
