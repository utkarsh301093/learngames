# Learn Azul

A beginner tutorial for 2 to 4 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `lesson.md`: the plan. Sources, every rule taught, the demo game, wrong answers, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the moves they share.
- `check-game.mjs`: run `node check-game.mjs` after changing `GAMES`, `YOU` or `RIVALS`. It replays the demo game for every player count and stops on an illegal move.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-azul.html`: generated. One file with the voice inside, for sharing or offline use.

How the table works: each of the 100 tiles knows where it is (`t.at`: bag, factory, center, a line, the wall, the floor line or the lid), and `layout()` moves it there. Boards are drawn in units of one space and scaled. `G.focus` zooms in on your board. Scores are worked out from the tiles on the wall, never typed in. `V.jump` sets the table after a number of rounds.

Rules follow the 2018 English rulebook, colored side of the board. Unofficial: uses original artwork, tile patterns and wording.

Play it: https://learngames.app/azul/
