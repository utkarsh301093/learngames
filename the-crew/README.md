# Learn The Crew: Mission Deep Sea

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen, about 4 minutes) and Text. For 3 to 5 players; the two-player game is explained in the guide. It covers Mission Deep Sea, not The Quest for Planet Nine.

- `lesson.md`: the checked rules with their sources, the example mission, the wrong answers, and what was taken from Gemini's review.
- `index.html`: the whole app. Edit this one. `SAY` is the narration, `HANDS` is the example deal, `M()` holds every move of the example mission, `AUDIO` times those moves to the narration for both Play along and Auto, `TEXT` is the reading version, `ASK` holds the choices and the replies to wrong ones, and `V` holds the basic moves.
- `check-game.mjs`: run `node check-game.mjs` after changing a lesson or the deal. It plays all three modes for 3, 4 and 5 players without a browser, and stops on an illegal play, a wrong winner, a missing line, or modes that leave different tables. Add `times` to compare clip lengths with the movements.
- `make-narration.mjs`: run `node make-narration.mjs` from this folder after every change to `index.html`. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `learn-the-crew.html`: generated. One file with the voice inside, for sharing or offline use.

**The example mission is really played.** Cards are written as suit and number: `p7` is the pink 7, `s4` the submarine 4. In the first trick the learner can play either pink card (`S.pick`), and plays the other in the second, so both choices end at the same table. `V.save` and `V.load` keep copies of the game for the "What if" scene.

In `AUDIO`, `at('line', 'phrase')` works out when that phrase is spoken, so movements stay with the words after an edit. It throws an error if the phrase is no longer in the line. The pace is in `PACE`; measure it again if you change the voice.

The difficulty numbers on the two example task cards are made up, because the rulebook doesn't show them.

Rules follow the Thames & Kosmos English rulebook (2021). Unofficial: uses original artwork and wording.

Play it: https://learngames.app/the-crew/
