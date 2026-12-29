# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Interactive tutorials that get people at a table playing a new board game quickly. Each game has its own folder. The first is `exploding-kittens/`.

Before designing, writing or reviewing any lesson, load the `game-instructions` skill (`.claude/skills/game-instructions/SKILL.md`). It holds the teaching and design decisions made with the user, including:
- Every physical rule is acted out on the table as it is explained.
- Audio and Text are designed separately, but cover the same rules. Audio has two modes: Play along (the learner makes the key moves) and Auto.
- Taps are used only where doing something teaches it.

## Commands

There is no package manager, bundler, linter or test suite. The one build command, run from inside the game's folder because its paths are relative:

```bash
cd exploding-kittens && node make-narration.mjs
```

Run it after every change to `index.html`, not only narration changes: it also regenerates the shareable file. It lists lines that have no recording yet, deletes clips that are no longer used, and rebuilds `learn-exploding-kittens.html`.

**The voice is Gemini 3.8 Flash TTS, Erinome**, chosen by the user. `voice/README.md` has the steps and which games are done. Every game is recorded except Skull King, which falls back to the device's own voice and isn't listed on the landing page yet.

To try it, open `learn-exploding-kittens.html` directly with a `file://` address. In earlier attempts a local server started by the app couldn't read this folder, because macOS restricts access to Documents.

## Exploding Kittens: how it works

`index.html` is the whole app and the only file to edit by hand. `learn-exploding-kittens.html` and `audio/lines.json` are generated.

**The table is driven by state.** `G` holds the game (deck, hands, discard, set-aside piles). The verbs in `V` change `G`, and `layout()` moves all 120 permanent card elements (the Original uses the first 56) to wherever `G` says they are. Lessons never position cards themselves.

**Lessons are lists of steps.** `TEXT()` and `AUDIO()` return them for the current player count. A timeline is `[[ms, change], ...]`.
- Both: `c` is the chapter and `t` the topic or topics.
- Text: `on` runs when the step opens, `tl` after the correct tap, and `out` on leaving. `tap` is the card to tap. `ok` lists several correct cards, and `also` holds the replies to wrong ones.
- Audio: `s` is a key in `SAY`, and `a` is a timeline in ms from the start of that line. `wait` stops for the table to set up.
- Play along (`S.hands`): `AUDIO()` picks its steps with `or([play along],[auto])`. After the line, a step with `tap` or `slide` waits for the learner, then runs `tl` while speaking the reply `r`. `also` and `hint` are `SAY` keys here. `offer()` lights up the choices and `moved()` runs the move.

**Any step can be rebuilt.** `build(i)` replays all earlier steps silently, which is how Back, chapter jumps and switching work. Verbs must therefore give the same result every time (no randomness). `rig()` swaps the identities of cards nobody can see, so the demo always shows the card it needs.

**Topics link the three modes.** Switching between Play along, Auto and Text looks up the current step's first `t` in the other list. A new rule needs a step in all three, with the same topic name, or switching breaks.

**The puzzle branches.** `S.esc` stores whether the learner chose Skip or Attack, and `TEXT()` and Play along build the steps after it from that. Keep both branches the same length.

**Narration is matched by its exact text.** Clip filenames are a hash of the line, computed the same way in `clipUrl()` and in `make-narration.mjs`. Playback falls back from the recorded clip to the device's voice, then to timed captions. The build script finds its place by looking for `const SAY=`, `/* end of narration */` and `<script>` followed by `/* What`, so keep those intact. `audio/pace.js` shifts the timings in `AUDIO`, which were written to the old voice, to the current one (`newTime()`). A changed or new line has no entry there, so time it to its own clip.

**Pausing** holds the timers and the clip together. Schedule lesson events with `later()` or `act()`, not `setTimeout`, or they will ignore pause.

## The landing page

`index.html` in this folder lists every finished tutorial: one blue first screen with a title, a search box and one sentence of choices, and the list on a white table that peeks in at the bottom. It is built to hold 1,000+ games.

```bash
node make-home.mjs
```

Run it from this folder after adding a game or changing a game's `game.json`, colours or first screen. It writes `games.js` and `covers/*.jpg` (never edit either) and prints what is missing. Covers are photographed from each game's own first screen with Chrome and `ffmpeg`; `--covers` retakes them all.

- **A game is listed** once its folder has `game.json` and recorded narration. The colour behind its cover comes from `--table` in its `index.html`.
- **`game.json`**: `name`, `aka` (other names people search for), `hook` (one line), `players` (every count the tutorial covers), `minutes` (typical full game), `level` (1 easy, 2 medium, 3 deep), `kinds`, `added`. Use only the kinds listed in `make-home.mjs`; keep that list short, because they fill one menu.
- **Search** reads player counts and times out of the query ("co-op for 5", "4 players under 20 min"), then matches names, other names, kinds and hooks. It tries spelling mistakes only when nothing matches exactly.
- **Links** go to each game's own folder, so its clips load one at a time as they are needed.
- **Keep the first screen clean.** The user asked for more space and for the list to peek in at the bottom of the first screen. `--hero` sets that height from the window, so new controls belong in the row above the list, not on the blue.
- **Two ways in.** Search is for people who know the game. The sentence ("There are 4 of us with 45 minutes for a co-op game") is the recommendation route: it is the only place to set players, time and kind, and "Pick one for us" chooses from what it matches.
- **Every row needs its Learn button** (a round play button on phones). Without it the user couldn't tell that a game opens its tutorial. The whole row is the link.
- Only 40 games are drawn at a time. The A to Z rail appears above 60 results.


## House style for every game

Each game is its own folder with the same files as `exploding-kittens/` (`index.html`, `make-narration.mjs`, `README.md`, `audio/`, `learn-<game>.html`) and no shared code, so games can be edited independently. They should feel like one series:
- **Keep the frame:** exit, Play along / Auto / Text switch and guide button on top; named chapters with progress bars; the table filling the middle; a white panel at the bottom with one large sentence and the controls; the first screen with one big picture, the title, the player count and the three ways to learn.
- **Keep the feel:** flat, bold, comic-like drawing with thick dark outlines, solid colour, a heavy display face for titles with Figtree for text, thick-bordered rounded buttons, the same icons and the same smooth card movement.
- **Change with the game:** the colours, the first-screen picture, the display face if another suits better, the edge between table and panel, and the pieces, all taken from that game's own world.

## Rules and artwork

Two editions, stored in `S.ed` (`orig` or `party`) and picked on the first screen. `PP()` is true for the Party Pack. The party lines in `SAY(n,true)` override the shared ones, and `...(P?[party steps]:[original steps])` does the same in `TEXT()` and `AUDIO()`. Party Pack facts are in `exploding-kittens/lesson-party-pack.md`: 120 cards sorted by paw print, 2 to 10 players, all spare Defuses go back in the deck.

The Original follows its official rulebook (2025 printing): deal 7, plus 1 Defuse each. Some older boxes deal 4, which the card guide mentions. Setup numbers depend on the edition and player count and appear in `SAY`, `TEXT`, `AUDIO` and `checklist()`, so check all four when changing one.

All artwork and wording is original, and the page is labelled unofficial. Keep it that way.

## The website

https://learngames.app is served by Cloudflare from the `main` branch of the public GitHub repository, so **every push to `main` goes public**. Push only when the user asks.
- `wrangler.jsonc` holds the settings and `.assetsignore` lists what is in the repository but not on the site. `_headers` sets caching.
- `learn-*.html`, raw recordings and private notes are kept out of git by `.gitignore`. Links to the older private claude.ai copies are in `private-pages.md`, which only exists on the user's computer.
- Google Fonts may not load in the app's preview, so check lettering on the site.
