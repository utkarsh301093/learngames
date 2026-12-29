# Learn Splendor

A beginner tutorial for 2 to 4 players, with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `lesson.md`: the plan. Sources, every rule taught, the demo game, wrong answers, and Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the moves they share.
- `check-game.mjs`: run `node check-game.mjs` after changing the demo game or a lesson. It plays all three modes for every player count without a browser, and stops on an illegal move or if the modes end up in different states.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after any change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-splendor.html`: generated. One file with the voice inside, for sharing or offline use.

How the table works: every gem, card and noble knows where it is (`at.z`: supply, a player, a market row, your hand and so on), and `layout()` moves it there. Prices are worked out from the cards you own, so `V.pay` fails if a lesson pays the wrong amount. `V.mid` and `V.late` set the table for the two jumps ahead. In Play along, a step with `pick` waits for several taps, in any order.

Rules follow the publisher's current English rulebook (2024). Unofficial: uses original artwork, example cards and wording.

Play it: https://learngames.app/splendor/
