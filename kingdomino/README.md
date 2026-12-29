# Learn Kingdomino

A beginner tutorial for 2 to 4 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Six chapters, about 4 minutes.

- `lesson.md`: the plan. Sources, every rule taught, the example game, the narration, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the moves they share.
- `check-game.mjs`: run `node check-game.mjs` after changing the example game or a lesson. It plays the full game and all three modes for every player count, and stops on an illegal move, a wrong score or a missing line.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-kingdomino.html`: generated. One file with the voice inside, for sharing or offline use.

How the table works: `GAME` is a complete 12-round game for each player count, one line of dominoes per round: number, squares, owner and place. `G.at` says where each domino is, and `layout()` moves it there. `G.view` shows the lines, your kingdom, or both, and `G.cam` is how much of the kingdom fits. Scores and territories are worked out from the squares. An illegal move logs `ILLEGAL MOVE` in the console.

Rules follow the current English rulebook (2024). Unofficial: uses original artwork, example dominoes and wording.

Play it: https://learngames.app/kingdomino/
