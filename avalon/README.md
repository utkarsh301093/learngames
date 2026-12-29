# Learn Avalon

A beginner tutorial for The Resistance: Avalon, 5 to 10 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `lesson.md`: the plan. Rule sources, topic list, the example game, wrong answers, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` acts it out for both Play along and Auto, `TEXT` is the reading version, `PICK` holds the learner's moves, and `V` holds the table changes all modes share.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `check-game.mjs`: run after changing the example game. It checks sides, team sizes, votes, leaders and quest cards against the rulebook for every player count.
- `check-flows.mjs`: run after changing a lesson. It checks that all three modes cover the same topics and leave the same table, and that every wrong pick has a reply. Add `times` to compare clip lengths with the moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `learn-avalon.html`: generated. One file with the voice inside, for sharing or offline use.

**There are two deals.** `DEALS.demo` is shown with every card face up to explain the opening script. Then the cards are dealt again as `DEALS.game`, so the example game keeps its secrets. `TEAM1` to `TEAM3` and `VOTE1` to `VOTE3` are its teams and votes.

**One choice changes the story.** `S.leo` stores whether the learner, as the Assassin, played Success or Fail on quest 2. `R()` gives the results that follow. Good reaches three quests either way.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. The pace is in `PACE`; measure it again if you change the voice.

The guide holds the script to read aloud, which changes with the special characters ticked (`scriptFor()`).

Rules follow the standard English rulebook (see `lesson.md`). Unofficial: original artwork and wording.

Play it: https://learngames.app/avalon/
