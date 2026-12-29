# Learn Skull King

A beginner tutorial with three ways to learn: Play along (listen, and make the moves), Auto (watch and listen) and Text.

- `index.html`: the whole app. Edit this one. `SAY` is the narration, `AUDIO` times the card moves to it for both Play along and Auto, `TEXT` is the reading version, and `V` holds the table moves both share.
- `lesson.md`: the researched rules, topic list, scripts, wrong-tap replies, and piece guide.
- `audio/`: narration clips (none recorded yet) and `audio/lines.json` (maps clip IDs to lines).
- `make-narration.mjs`: run `node make-narration.mjs` after changing `index.html`. It never records anything; it lists lines without clips, deletes unused clips, writes `audio/lines.json`, and builds `learn-skull-king.html` (inlining `audio/pace.js` once `../voice/install.py` adds it).
- `learn-skull-king.html`: generated single-file version for sharing or offline use.

Covers the **base game** with **The Skull King's Scoring** (classic scoring) for **2 to 8 players**, including Graybeard's ghost at 2 players and the 8-card cap in Rounds 9 and 10 at 8 players. Optional extras (Kraken, White Whale, Loot, Advanced Pirate Abilities, Rascal's Scoring, Variable Card Counts) are covered in the in-app guide. Follows Grandpa Beck's Games' 2021 rulebook (`©2012, 2021`). Unofficial: uses original artwork and wording.

Voice clips are not recorded yet, so the tutorial currently falls back to the device's speech synthesis or timed captions. To record and install Erinome clips later, see `../voice/README.md` (`prepare.py`, Google AI Studio, `split.py`, `install.py`).

Live page: not published yet.
