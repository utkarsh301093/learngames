# Learn Pandemic

A beginner tutorial for the base game with 2 to 4 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Nine short chapters.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, `M` holds the moves they share, and `V` the single changes those are made of.
- `lesson.md`: the plan. Sources, every rule taught, the fixed example game, wrong answers, and Gemini's review.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-pandemic.html`: generated. One file with the voice inside, for sharing or offline use.

How the map works: `CITY` holds each city's color and position, `ROAD` the connections (drawn only in the Americas, where the lesson plays), and `V.look([x, y, width, height])` moves the view, centred on x and y. Infection cards and draws are fixed. In `AUDIO`, `at(line, words)` estimates when those words are heard. A move that breaks the rules (cities not connected, a 4th cube, wrong card, no actions left) logs `ILLEGAL MOVE` in the console, so check there after changing the example game.

Rules follow the 2013 edition (2015 printing). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/pandemic/
