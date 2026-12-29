# Learn UNO No Mercy

A beginner tutorial for UNO Show 'Em No Mercy, for 2 to 6 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the card moves to it for both Play along and Auto, `TEXT` is the reading version, `M` holds the moves all three share, and `V` the single card actions they are made of.
- `lesson.md`: the rules checked against Mattel's sheet, the lesson plan, and what was taken from Gemini's review.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-uno-no-mercy.html`: generated. One file with the voice inside, for sharing or offline use.

Rules follow Mattel's instruction sheet HWV18 (2023). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/uno-no-mercy/
