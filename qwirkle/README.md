# Learn Qwirkle

A beginner tutorial for 2 to 4 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Six chapters, about 3 minutes.

- `lesson.md`: the plan. Sources, every rule taught, the example game, wrong answers, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `GAMES` is the example game, `M()` holds every move of the lesson, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the basic moves.
- `check.mjs`: run `node check.mjs` after any change to `index.html`. It replays the example game for every player count and stops on an illegal move or a wrong score. It also checks that the three modes cover the same topics, leave the same table after each one, and answer every tap. Add `times` to compare clip lengths with the movements.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `make-game.mjs`: only needed to change the example game. The opening turns are scripted in it; a simple computer player finishes the game. It prints a new `GAMES`. For example, `node make-game.mjs 13 150 4` fits the 4-player game in a 13x13 grid and picks the best of 150 tries.
- `learn-qwirkle.html`: generated. One file with the voice inside, for sharing or offline use.

**How the table works.** A tile is its color then its shape (`Go` is a green circle; `Go'` and `Go''` are its copies). `G` says where each of the 108 tiles is, and `layout()` moves it there and zooms so every tile on the table fits. Scores are worked out from the lines. Your final total is also spoken in `SAY`, so change both; `check.mjs` compares them. In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken. It throws an error if the phrase is no longer in the line.

Rules follow MindWare's 2023 rules, checked against its 2006 rulebook. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/qwirkle/
