# Building a tutorial for a new game

The steps the user asked for, in order. Finish each one before starting the next, and save its result in the game's folder so the work can be picked up again if a session is cut short.

## 1. Research and write the instructions: `<game>/lesson.md`
- Find the official rulebook for the edition the user owns, plus any official FAQ. Read it; don't work from memory. Record the source links and edition. If you can't get it, say so and ask.
- Following `SKILL.md`, write: the topic list (one line per rule), the rules sorted into the four piles, the Play along script (ask / move / reply), the Auto script, the Text steps, the wrong answers with their replies, the piece guide, and the questions people argue about.

## 2. Get Gemini's review
- Load the `gemini` skill. Run it from the project folder and ask it to read `<game>/lesson.md` and `.claude/skills/game-instructions/SKILL.md`. Ask what a complete beginner would still get wrong, what is incorrect, missing or unnecessary, and which moves deserve a tap.
- Give it the material, not your own opinion of it.
- When you aren't piping a file in, end the command with `< /dev/null`. Otherwise the wrapper waits forever for input and Gemini never starts.
- Judge each suggestion yourself. Take the ones that help a beginner; reject the rest. Check any rule it "corrects" against the rulebook, because it can be wrong.
- Update `lesson.md`, and end it with a short table: suggestion, taken or not, why.

## 3. Design
- If this session lists a skill named `design`, load it. Otherwise read the claude-artifacts `guide` tool's `design` topic. Use it while building, not as a final polish.
- Keep to "House style for every game" in `CLAUDE.md`: the same frame and feel as Exploding Kittens, with this game's own colours, pieces and first-screen picture. Where the design guidance and the house style disagree, the house style wins.
- All artwork is original. No copied logos, card art or rulebook text. Label it unofficial.

## 4. Build: `<game>/index.html`
- Read `exploding-kittens/index.html` (skip the generated `learn-*.html`: it is megabytes of audio). Copy what isn't about that game: frame, voice, timers, pause, Play along, switching, chapters, captions, guide. Write the pieces, table, verbs and lessons for this game.
- Three ways to learn from the first screen: **Play along** (main button), **Auto**, **Text**.
- Copy `make-narration.mjs` and change its output name and the player counts it loops over. Run it after every change to `index.html`.
- Add a `README.md` like the existing one.

## 5. Test
- Open `learn-<game>.html` in the built-in browser with a `file://` address at 375x812, and once at desktop width. The pane may be hidden, so repeat a screenshot before treating missing highlights or half-finished movement as a bug.
- Run all three modes to the end at the smallest and largest player counts, with every correct answer and every wrong one, plus back, pause and resume, chapter jumps and switching. To save time, speed up `setTimeout` and `playbackRate` from the test, not in the page.
- Check that the example game on screen is legal at every step. Go through the checklist in `SKILL.md`.

## 6. Publish
- The game goes live at `https://learngames.app/<game>/` when it is pushed to `main`, which is public. Push only when the user asks. Add that link to the game's `README.md`.
- Write `<game>/game.json` like the other games' (fields are explained in `CLAUDE.md`, "The landing page"), so the game can be listed on the landing page. When no other session is building, run `node make-home.mjs` from the project folder; otherwise mention it in your report. It lists a game only once its narration is recorded.
- Don't read `learn-<game>.html`: the audio inside it fills the context.

## Working beside other sessions
Several games may be in progress in this folder at once. Change only files in your own game's folder. Leave `CLAUDE.md`, `.claude/` and other games alone, and put suggested changes to them in your final report.
