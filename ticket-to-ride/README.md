# Learn Ticket to Ride

A beginner tutorial for the North America map, 2 to 5 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Seven chapters, each usable separately.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, `M` holds the moves they share, and `V` the single changes those are made of.
- `lesson.md`: the plan. Sources, every rule taught, the fixed example game, wrong answers, and Gemini's review.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `check-game.mjs`: run `node check-game.mjs` after changing the example game. It checks trains, double routes, tickets, longest paths and scores for every player count. The scores on screen (`RES` in `index.html`) must match what it prints.
- `learn-ticket-to-ride.html`: generated. One file with the voice inside, for sharing or offline use.

How the board works: `CITY` holds the 36 cities and `ROUTES` all 100 routes (`Montréal-New York`; a `*` marks the second side of a double route). `V.look([x, y, width, height])` moves the view. `cue(line, words)` works out when those words are spoken, so moves stay in step if a line changes. Card draws are fixed. A move that breaks the rules logs `ILLEGAL MOVE` in the console.

Rules follow the 2025 rulebook (33 tickets, deal 4). Older boxes (30 tickets) deal 3, which the lesson mentions. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/ticket-to-ride/
