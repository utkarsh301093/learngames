# Learn Taco Cat Goat Cheese Pizza

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 8 players.

- `lesson.md`: the checked rules with their sources, the lesson plan, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the moves both share.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-taco-cat-goat-cheese-pizza.html`: generated. One file with the voice inside, for sharing or offline use.

How it differs from Exploding Kittens:
- **The chant plays on the cards.** `V.flip()` turns a card and speaks its word at the same moment, through the narrator's own player, so pausing holds both. Words never play under the narrator: a step runs `pre` (cards), then its line with `a`, then `end` (cards). After a move come `go` (cards), then the reply with `tl`. `BEAT` sets the pace.
- **Choices are buttons** (`pick`), so nothing depends on speed. Tapping the pile also counts as Slap.
- **Every step must stay legal** for 2 to 8 players: a match or special card must be slapped before anyone plays on.

Rules follow the original Dolphin Hat Games edition (© 2017). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/taco-cat-goat-cheese-pizza/
