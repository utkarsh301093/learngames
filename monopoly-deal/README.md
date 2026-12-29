# Learn Monopoly Deal

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `index.html`: the whole app. Edit this one. `SAY` is the narration. `M()` holds every move of the demo game, shared by all three modes. `AUDIO` times those moves to the narration for Play along and Auto, `TEXT` is the reading version, and `V` holds the basic card moves.
- `lesson.md`: the rules research, the lesson plan, the demo game turn by turn, and what was taken from Gemini's review.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-monopoly-deal.html`: generated. One file with the voice inside, for sharing or offline use.

The learner chooses how to pay a debt. `S.paid` stores the cards they gave, and any of the three pairs that covers it leads back to the same table two steps later.

Rules follow Hasbro's 2008 and 2017 rule sheets; `lesson.md` lists where they differ. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/monopoly-deal/
