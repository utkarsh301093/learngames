# Learn Dobble

A beginner tutorial with three ways to learn: Play along (listen, and find the matches), Auto (watch and listen) and Text. It teaches the match first, then The Towering Inferno, then the other four games, each as its own chapter. For 2 to 8 players.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the card moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the card moves both share. `SYM` is the artwork, `LINES` the 55 cards, and `PAIR` the pairs of cards each lesson compares.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after changing `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-dobble.html`: generated. One file with the voice inside, for sharing or offline use.
- `lesson.md`: the rules research, lesson plan and Gemini's review.

Each chapter starts with `V.start(game)`, which gathers every card and stacks the deck, so a chapter never depends on the one before. `V.look(a, b)` brings two cards closer to compare, and `V.hit` calls out their match. `find: 1` makes the learner tap it.

Rules follow the official Asmodee rulebook for the classic round tin (55 cards, 8 symbols each). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/dobble/
