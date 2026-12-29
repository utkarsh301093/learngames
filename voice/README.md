# The narrator's voice

Google Gemini 3.8 Flash TTS, voice **Erinome** (chosen by the user on 25 December 2026). It replaces the Mac's Samantha voice, whose licence doesn't allow public sharing.

**Done: 38 games** (finished 28 December 2026), every game in this project except Skull King.

**Not recorded: Skull King.** It was added on 26 December and never had recordings, so it has no old clips to take timings from. It uses the device's own voice for now.

`repairs/` holds 24 lines recorded a second time because a word sounded wrong ("sex" for "six"). `split.py` uses them instead of the game's own. To redo another line: `python3 add-repair.py <game>/<line>`, record `repairs/part-1.txt` like a game (it records the whole list again), `./save.sh repairs 1`, then run `split.py` and `install.py` for the games concerned.

The website plays the clips in each game's `audio/` folder, so new clips go live with the next push.

## For each game

1. `python3 prepare.py <game>` backs up the current clips to `<game>/old/` and writes `part-1.txt`, `part-2.txt`... Already run for every game. If a game's lines change before it is recorded, delete its folder here and run this again.
2. Record each part with Erinome and save it as `<game>/raw/1.wav`, `2.wav`... In [AI Studio](https://aistudio.google.com/generate-speech?model=gemini-3.8-flash-tts):
   - **Reload the page for every part.** Download works only once per page load, and a recording that wasn't saved is lost.
   - Check that the file arrived before starting the next part.
   - Google lists 10 free recordings a day (reset at midnight Pacific). On 26 December 2026 it allowed far more, then refused at 7:34 PM Central with "Quota limit reached". On 28 December it allowed 16 or more in one afternoon. The user chose to stay on the free limit: close that box and wait for the reset.
   - One recording per browser batch: two take longer than the browser tool waits.
   - `./save.sh <game> <part>` files the newest download and checks it.
3. `python3 split.py <game>` cuts the parts into one clip per line and compares each with its script by speech recognition (macOS, offline). It prints only doubtful lines. "gap 0.0" on the last line of a part is normal. The voice sometimes says a sentence twice or makes up more at the end; `split.py` cuts that and says so. Record wrong lines again, or repair them with `FIXES` and `SKIP` in `split.py`. The checker mishears some words in every voice ("meatball" for "meeple"): run it on the old clip to compare. `./recheck.sh <game>/<line>` listens again at three speeds: a word that is wrong every time probably sounds wrong. "Drop pile" for "draw pile" is a mishearing, not a fault.
4. `python3 install.py <game>` copies the clips into the game, writes `audio/pace.js`, and rebuilds `learn-<game>.html`.
5. `./play-test.sh <game> [<game>]` plays Auto and Play along to the end in a hidden Chrome.

## Timing

Lessons were timed to the old voice. `audio/pace.js` pairs the moment each word is said in the old and new recordings, and the page moves every card movement to match. So don't change the times in `AUDIO` for these lines. A line written later has no entry: time it to its own new clip.

`<game>/old/` must stay until the game is finished, because the timing is worked out from it. `.gitignore` keeps the game folders here, with their recordings, out of the public repository. They exist only on the computer that made them.
