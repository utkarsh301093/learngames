# Learn Codenames

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 4 to 8 or more players.

- `lesson.md`: the lesson plan. Rule sources, topic list, the example game, wrong answers, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` acts it out for both Play along and Auto, `TEXT` is the reading version, `PICK` holds the moves Text and Play along share, and `V` holds the table changes all modes share.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-codenames.html`: generated. One file with the voice inside, for sharing or offline use.

`WORDS` and `KEY` are the example game: 25 words, and a letter for each (r, b, n for bystander, k for the assassin). The 25 tiles are permanent pieces that travel from a stack to a word. The learner is the red spymaster first, then a red operative: `V.swap` changes seats and turns the key away.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line. The pace is in `PACE`; measure it again if you change the voice.

Rules follow the official 2025 English rulebook (see `lesson.md`). Unofficial: uses original artwork, words, key and wording.

Play it: https://learngames.app/codenames/
