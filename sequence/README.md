# Learn Sequence

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2, 3, 4, 6 or 8 players.

- `lesson.md`: the rules, their sources, the topic list, the scripts, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, `V` holds the moves they share, and `GAME` is the demo game, turn by turn.
- `check-game.mjs`: run `node check-game.mjs` after changing `GAME`. It replays the demo game for every player count and choice, and stops on an illegal move.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-sequence.html`: generated. One file with the voice inside, for sharing or offline use.

In `AUDIO`, `at(line, words)` works out when those words are heard, so moves keep up if a line changes. `G.cam` is the camera: first row, first column, and how many spaces across.

Rules follow the classic edition's rulebook. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/sequence/
