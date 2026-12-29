# Learn The Chameleon

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 3 to 8 players.

- `lesson.md`: the lesson plan. Rule sources, topic list, the example game, wrong answers, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` acts it out for both Play along and Auto, `TEXT` is the reading version, `PICK` holds the four real choices Text and Play along share, and `V` holds the moves all modes share.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-the-chameleon.html`: generated. One file with the voice inside, for sharing or offline use.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line. The pace is in `PACE`; measure it again if you change the voice.

Rules follow the official Big Potato rule sheet (see `lesson.md`). Unofficial: uses original artwork, topics, codes and wording.

Play it: https://learngames.app/the-chameleon/
