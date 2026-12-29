# Learn Clue

A beginner tutorial for Clue (Cluedo), 2 to 6 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Six chapters, each usable separately.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, `PICK` holds the learner's moves, `M` the longer moves all modes share, and `V` the single changes those are made of.
- `lesson.md`: the plan. Sources, every rule taught, the fixed example game, wrong answers, and Gemini's review.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `check-game.mjs`: run after changing the example game. It checks the deal, who can show which card, and the walks across the board, for every player count.
- `check-flows.mjs`: run after changing a lesson. It checks that all three modes cover the same topics and leave the same table, and that every wrong pick has a reply. Add `times` to compare clip lengths with the moves.
- `learn-clue.html`: generated. One file with the voice inside, for sharing or offline use.

How the table works: the board is 17 by 17 squares. `ROOM`, `DOORS` and `START` say what is where, `HANDS` holds the cards each player is dealt, and `V.look(x, y, zoom)` moves the view. The 2-player game differs, because four cards lie facedown on the board: look for `two` in `TEXT` and `AUDIO`.

Rules follow the 2023 edition (F6420). The guide lists what differs in older boxes. Unofficial: the mansion, characters, weapons, artwork and wording are all original, so they don't match the names in the box.

Play it: https://learngames.app/clue/
