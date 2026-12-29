# Learn One Night Ultimate Werewolf

A beginner tutorial for the base game, 3 to 10 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `lesson.md`: the plan. Rule sources, decisions, topic list, example deals, wrong answers, narration, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` acts it out for both Play along and Auto, `TEXT` is the reading version, `PICK` holds the learner's moves, and `V` holds the table changes all modes share.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `check-flows.mjs`: run after changing a lesson, a deal or a vote. For every player count it checks that the example deals use exactly the right cards, that the votes give the result the narrator says, that all three modes cover the same topics and leave the same table, and that every wrong pick has a reply. Add `times` to compare clip lengths with the moves.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `learn-one-night-werewolf.html`: generated. One file with the voice inside, for sharing or offline use.

**Cards live in slots.** `G.at` says which card is in each slot: a seat number, or `c0` to `c2` for the center. A swap exchanges two slots, so the card you see move is the card that moves. `DEALS` holds the four example deals and `VOTES` says who points at whom.

**Night is shown face up, then played face down.** The `demo` deal explains the script with every card shown. The `game` deal is seen only from the learner's seat: they start as the Seer, see Sam's Werewolf, and end up holding it after Mia's swap.

**Choices sit in the panel.** A step with `opts` shows its answers as two buttons there, so the table stays in view.

**Sets for 6 to 10 players are our suggestion** (`extraFor()`). The rulebook only gives sets for 3 to 5.

The guide holds the script to read aloud, which changes with the roles ticked (`scriptFor()`).

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. The pace is in `PACE`; measure it again if you change the voice.

Rules follow the publisher's Getting Started Guide and role booklet (see `lesson.md`). Unofficial: original artwork and wording.

Play it: https://learngames.app/one-night-werewolf/
