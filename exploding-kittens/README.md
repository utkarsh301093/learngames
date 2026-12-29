# Learn Exploding Kittens

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the card moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the card moves both share.
- `audio/`: narration clips. `audio/lines.json` says which file is which line.
- `make-narration.mjs`: run `node make-narration.mjs` after changing narration. It records new lines, removes unused ones and rebuilds the single-file version (macOS, needs ffmpeg).
- `learn-exploding-kittens.html`: generated. One file with the voice inside, for sharing or offline use.

Two editions, picked on the first screen: the Original Edition (56 cards, 2 to 5 players) and the Party Pack (120 cards, 2 to 10 players). Rules follow the official rulebooks (Original 2025 printing, Party Pack ©2025). `lesson-party-pack.md` has the Party Pack's rules, script and review. Unofficial: uses original artwork and wording.

Play it: https://learngames.app/exploding-kittens/
