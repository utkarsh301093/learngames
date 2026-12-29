# Learn Catan

A beginner tutorial for the 3 to 4 player base game, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Eight chapters, each usable separately.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, `M` holds the moves they share, and `V` the single changes those are made of.
- `lesson.md`: the plan. Sources, every rule taught, the fixed example game, wrong answers, and Gemini's review.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-catan.html`: generated. One file with the voice inside, for sharing or offline use.

How the board works: hexes are numbered 0 to 18 row by row, `v(hex, corner)` names a corner, `ed(a, b)` an edge, and `V.look([x, y, width, height])` moves the view. Dice are fixed in the lesson, and `V.out` works out who collects from the pieces on the board. A move that breaks the rules (unpaid cost, distance rule, unconnected road, robber staying put) logs `ILLEGAL MOVE` in the console, so check there after changing the example game.

Rules follow the 5th edition (2015). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/catan/
