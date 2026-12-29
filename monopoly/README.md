# Learn Monopoly

A beginner tutorial for the classic board game, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 6 players, in nine chapters.

- `lesson.md`: the plan. Sources, every rule taught, the example game, wrong answers, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, `M` holds the moves they share, and `V` the single changes those are made of.
- `check-flows.mjs`: run `node check-flows.mjs` after any change. It replays all three modes for every player count, and stops on an illegal move or if the modes teach different topics or leave different tables. `node check-flows.mjs times` also compares each clip's length with its moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-monopoly.html`: generated. One file with the voice inside, for sharing or offline use.

How the board works: `SP` lists the 40 spaces clockwise from GO. Each side is drawn as if it were the bottom one, then turned. `G.cam` is the view: the whole board, or a side (0 to 3), a centre and a width, and the board turns so that side faces the learner. In `AUDIO`, `T(line, words)` works out when those words are heard. An illegal move logs `ILLEGAL MOVE` in the console.

Buying or auctioning the first street are both accepted. `S.esc` stores the choice, and both end with the same table.

Rules follow Hasbro's 2025 rule sheet; `lesson.md` lists where other boxes differ. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/monopoly/
