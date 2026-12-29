# Learn Skyjo

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 8 players.

- `lesson.md`: the checked rules with their sources, the lesson plan, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `M()` holds every move of the example game, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the basic card moves.
- `check-game.mjs`: checks that the example game is legal for every player count. Run it after changing `GAMES` or `LATER`.
- `check-flows.mjs`: checks that the three modes cover the same topics and leave the same table after each one. Run it after changing `TEXT`, `AUDIO` or `M()`. Add `times` to compare each clip with its moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-skyjo.html`: generated. One file with the voice inside, for sharing or offline use.

**The example round is really played.** `GAMES` holds a shuffled deck and every turn for each player count. The learner's own turns that are taught are the same at every count, and the round always ends with 12 points for the learner and 9 for Sam.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line. The pace is in `PACE`; measure it again if you change the voice.

Rules follow Magilano's English rule sheet (2021 printing). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/skyjo/
