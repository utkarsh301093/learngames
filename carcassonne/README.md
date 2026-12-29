# Learn Carcassonne

A beginner tutorial for the base game, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 5 players. Eight chapters; the last one, farmers, is optional.

- `lesson.md`: the plan. Sources, every rule taught, the example game, wrong answers, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the changes they share.
- `check-game.mjs`: run `node check-game.mjs` after changing the example game. It replays it for every player count, and stops on an illegal move or a score the lesson doesn't say.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-carcassonne.html`: generated. One file with the voice inside, for sharing or offline use.

How the table works: `T` describes the 24 kinds of tile (cities, roads and fields by edge). `trace()` follows a road, city, field or monastery across the tiles, and everything else uses it: scoring, highlights and legality. `YOURS`, `SAMS`, `OTHERS` and `FARM` are the example game, as [tile, quarter turns, column, row, claimed kind, claimed part]. `G.cam` is the view: centre column, centre row, columns and rows. An illegal move logs `ILLEGAL MOVE` in the console.

Rules follow the 2021 edition's rulebook. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/carcassonne/
