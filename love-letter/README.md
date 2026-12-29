# Learn Love Letter

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 6 players. About 4 minutes with the voice.

- `lesson.md`: the checked rules with their sources, the lesson plan, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `M()` holds every move of the example rounds, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, `V` holds the basic card moves, and `ART` draws the characters.
- `check-game.mjs`: checks that the example rounds are legal for every player count. Run it after changing `ROUNDS`, `ENDS` or who plays what.
- `check-flows.mjs`: checks that the three modes cover the same topics and leave the same table after each one. Run it after changing `TEXT`, `AUDIO` or `M()`. Add `times` to compare each clip with its moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-love-letter.html`: generated. One file with the voice inside, for sharing or offline use.

**The example is five short rounds.** With 2 players, any knock-out ends the round, so one round can't show every card. `ROUNDS` holds the dealt hands and draws; your cards and Sam's are the same for every player count. `ENDS` holds the last turn of a full round, and `check-game.mjs` replays that whole round.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line.

Rules follow Z-Man Games' English rulebook (© 2025, 21 cards). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/love-letter/
