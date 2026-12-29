# Learn Hanabi

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 5 players. About 3 to 4 minutes with the voice.

- `lesson.md`: the checked rules with their sources, the lesson plan, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `M()` holds every move of the example game, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the basic moves.
- `check-flows.mjs`: run `node check-flows.mjs` after changing a lesson or the example game. For every player count it checks that the game is legal at every move, that the three modes cover the same topics and leave the same table, and that every wrong pick has a reply. Add `times` to compare each clip with its moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-hanabi.html`: generated. One file with the voice inside, for sharing or offline use.

**The table is always the learner's view.** Their own cards stay face down until played or discarded; everyone else's are face up. `G.know` holds what each player has been told, shown as a small chip on the card.

**The example game jumps forward twice.** `START`, `DRAWS`, `DROP` and `TELL` are the opening, which is really played. `LATER` and `NEAR` describe two later points; `place()` moves all 50 cards there.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line. The pace is in `PACE`; measure it again if you change the voice.

Rules follow R&R Games' English rulebook (2013). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/hanabi/
