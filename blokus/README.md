# Learn Blokus

A beginner tutorial for 2 to 4 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Six chapters, about 3 minutes.

- `lesson.md`: the plan. Sources, every rule taught, the example game, the narration, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the moves they share.
- `check-game.mjs`: run `node check-game.mjs` after changing the example game or a lesson. It plays the full game and all three modes for every player count, and stops on an illegal move, a wrong score or a missing line.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-blokus.html`: generated. One file with the voice inside, for sharing or offline use.

How the table works: `LOG` is one complete, legal game used for every player count; only who owns which color changes. `V.to(i)` plays it up to move i, and `layout()` moves all 84 pieces to where `G` says they are. `G.cam` is how many squares show, counted from your corner (20 is the whole board). `meets()` finds where a piece touches others, and draws the rings and red bars. An illegal move logs `ILLEGAL MOVE` in the console.

Rules follow the current Mattel sheet (BJV44). Unofficial: uses original artwork, example game and wording. The marks on the colors are ours, for color-blind players.

Play it: https://learngames.app/blokus/
