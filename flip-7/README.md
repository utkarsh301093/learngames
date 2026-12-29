# Learn Flip 7

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 3 to 8 players on screen; the game itself has no upper limit.

- `lesson.md`: the checked rules with their sources, the lesson plan, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `M()` holds every move of the example game, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the basic card moves.
- `check.mjs`: run `node check.mjs` after changing the example game or a lesson. It checks that the game is legal for every player count, that the three modes cover the same topics and leave the same table, and that every tap has an answer. Add `times` to compare each clip with its moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-flip-7.html`: generated. One file with the voice inside, for sharing or offline use.

**The example game is two real rounds.** `R1` and `R2` list what each player gets, and `SOLO` and `THREE` are your last cards of round 2. Nobody can see the cards in the deck, so `pull()` swaps the card the lesson needs to the top.

**Hit or stay is a free choice.** `S.esc` stores it, and the next step follows from it (26 or 30 points). Auto always stays. Keep both branches the same length.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line. The pace is in `PACE`; measure it again if you change the voice.

Rules follow The Op's rulebook (edition 3.1, 2025) and FAQ. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/flip-7/
