# Learn Phase 10

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text. For 2 to 6 players.

- `lesson.md`: the checked rules with their sources, the lesson plan, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `DEALT` and `ROUNDS` are the example game, `M()` holds every move of the lesson, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, and `V` holds the basic card moves.
- `check-game.mjs`: replays the example game for every player count and stops on an illegal move. Run it after changing `DEALT` or `ROUNDS`.
- `check-flows.mjs`: checks that the three modes cover the same topics, leave the same table after each one, and answer every tap. Add `times` to compare clip lengths with the movements.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-phase-10.html`: generated. One file with the voice inside, for sharing or offline use.

**The example game is really played.** Cards are written as color and number (`b7` is a blue 7), `W` is a Wild and `S` a Skip. In `ROUNDS`, `+g8` draws that card, `<` takes the top discard, `a,b,c|d,e,f` lays a Phase down, `r10>1.0` hits player 1's first set, and `-b12` discards. The deck is built from this, so draws always match. Points are worked out from the cards left, but player names and card numbers are also spoken in `SAY`, so change both.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line.

A step with `each` has several right cards. They can be tapped in any order, and each one moves straight away.

Rules follow Mattel's English sheet W4729 (2018). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/phase-10/
