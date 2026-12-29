# Learn Cascadia

A beginner tutorial for the base game, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 4 players, with the five scoring cards marked A. Eight chapters, about five minutes.

- `lesson.md`: the plan. Sources, every rule taught, the example game, the script, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the changes they share.
- `check-game.mjs`: run `node check-game.mjs` after changing the example game. It replays it for every player count in all three modes, and stops on an illegal move, a missing line or a score the lesson doesn't say.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-cascadia.html`: generated. One file with the voice inside, for sharing or offline use.

How the table works: spaces are named by row (`a` to `e`) and place in the row. `TILES` gives each one's habitats, turn and animals. `YOURS` is your twenty turns, and `ROUND` and `LAST` are what the other players take. `near()`, `edge()` and `groups()` work out neighbours, which habitat faces each side, and connected habitats. An illegal move logs `ILLEGAL MOVE` in the console.

Rules follow the publisher's current base-game rulebook. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/cascadia/
