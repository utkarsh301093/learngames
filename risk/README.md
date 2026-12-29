# Learn Risk

A beginner tutorial for the current classic edition, 2 to 5 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Eight short chapters. It teaches the Secret Mission game for 3 to 5 players, and the rulebook's neutral-army game for 2.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, `M` holds the moves they share, and `V` the single changes those are made of.
- `lesson.md`: the plan. Sources, every rule taught, the fixed example game, wrong answers, and Gemini's review.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `make-map.mjs`: only needed to change the map's shapes. It prints the outlines for `MAP` in `index.html`, and lists any borders that are missing or shouldn't be there.
- `learn-risk.html`: generated. One file with the voice inside, for sharing or offline use.

How the map works: `SPOT` says where each territory's troops stand, `SEAS` lists the sea-lines, and `V.look([x, y, width, height])` moves the view, centred on x and y. `start()` deals the territories and troops for each player count. Dice and cards are fixed. A move that breaks the rules (no border, nobody left behind, too many dice, a wrong set) logs `ILLEGAL MOVE` in the console, so check there after changing the example game.

Rules follow Hasbro's B7404 rulebook. Continent bonuses are printed on the board, not in the rulebook, so they come from a second source. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/risk/
