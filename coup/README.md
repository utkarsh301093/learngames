# Learn Coup

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `index.html`: the whole app. Edit this one. `SAY` is the narration. `M()` holds every move of the demo game, shared by all three modes. `AUDIO` times those moves to the narration for Play along and Auto, `TEXT` is the reading version, and `V` holds the basic moves.
- `lesson.md`: the rules research, the lesson plan, the demo game turn by turn, and what was taken from Gemini's review.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `check-flows.mjs`: run `node check-flows.mjs` after changing a lesson. It replays every step for 2 to 6 players and checks the demo game is legal, matches `lesson.md`, and is the same in all three modes.
- `learn-coup.html`: generated. One file with the voice inside, for sharing or offline use.

The learner chooses whether to challenge Sam. `S.pick` stores the choice (`call` or `let`). The other outcome is then shown as a "What if" scene, so both orders are the same length and end at the same table. `V.save` and `V.load` keep copies of the game (`G`, plain numbers only) for those scenes.

Rules follow the Indie Boards & Cards rulebook; `lesson.md` lists the sources. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/coup/
