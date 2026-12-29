# Learn Patchwork

A beginner tutorial for the two-player base game, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. Always two players, so there is no player count to pick.

- `lesson.md`: the plan. Sources, every rule taught, the example game, wrong answers, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the changes they share.
- `check-game.mjs`: run `node check-game.mjs` after changing the example game. It replays all 37 turns, and stops on an illegal move or a number the lesson gets wrong.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-patchwork.html`: generated. One file with the voice inside, for sharing or offline use.

How the table works: `PATCHES` is each patch's shape, price, time and buttons. `RING` is the circle and `LOG` is every turn of one full game. A turn is split into `pay`, `sew` and `step`, so the lesson can stop between them, and `upto(k)` gives the game after k turns, which is how the lesson jumps ahead. `G.st` is the game, and the rest of `G` is what is being shown. `G.view` picks the layout: `ring` (setup), `turn`, `time` (big time board), `quilt` (big quilt) or `both`. An illegal move logs `ILLEGAL MOVE` in the console.

Rules follow the publisher's 2014 and 2024 English rulebooks. Patch prices follow the usual printed ones from memory. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/patchwork/
