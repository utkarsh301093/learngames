# Learn Wingspan

A beginner tutorial for the base game, 2 to 5 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Seven chapters, about 6 minutes in Auto.

- `lesson.md`: the plan. Sources, every rule taught, the example game, wrong answers, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `M()` holds every move of the example game, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the single changes that moves are made of.
- `check-game.mjs`: run `node check-game.mjs` after changing a lesson or the example game. It plays all three modes for every player count without a browser, and stops on an illegal move, a missing line, or modes that leave different tables.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `learn-wingspan.html`: generated. One file with the voice inside, for sharing or offline use.

**How the table works.** The player mat is 1340 by 990 units. `CAM` names the views of it, and `V.set({cam:'F'})` moves to one. `colX(column)` and `rowY(row)` find a space. `G.mode` picks the scene: the mat, the setup table, choosing cards, or the goal board. A cube is `P:0` (above a column), `F:1` (a space in a row), `L:F` (the left end of a row), `goal:0:2` or `pool`.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. The pace is in `PACE`; measure it again if you change the voice.

The birds are real cards. Their numbers were read from pictures in the publisher's PDFs, so check a new bird the same way. The bonus cards are made-up examples.

Rules follow the current English edition (rulebook revision 24). Unofficial: original artwork and wording.

Play it: https://learngames.app/wingspan/
