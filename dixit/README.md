# Learn Dixit

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 3 to 8 players. It covers the current base game (2021 rulebook), not Dixit Odyssey.

- `lesson.md`: the checked rules with their sources, the example game, wrong answers, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` acts it out for both Play along and Auto, `TEXT` is the reading version, `PICK` holds the choices Text and Play along share, `ART` holds the card pictures, and `V` holds the moves all modes share.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `check-flows.mjs`: checks that the example game is legal and that the three modes agree, for every player count and choice. Run it after changing the lessons or the example game.
- `learn-dixit.html`: generated. One file with the voice inside, for sharing or offline use.

**The example game follows the learner's choices.** `S.play`, `S.vote` and `S.tell` hold the cards added, the vote and the clue. `points()` works out the scores from the votes. `VOTES1` and `VOTES2` fix how everyone else votes, so some players always find the storyteller's card but never all of them. Auto ignores the learner's choices and uses `FRESH`.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line. The pace is in `PACE`; measure it again if you change the voice.

Unofficial: uses original artwork and wording.

Play it: https://learngames.app/dixit/
