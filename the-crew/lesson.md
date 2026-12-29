# The Crew: Mission Deep Sea, lesson plan

## Sources and edition
- Thames & Kosmos English rulebook, 691869-02-200121 (2021): the product page's "Download Manual" link, https://cdn.shopify.com/s/files/1/0104/6331/3977/files/691869_Crew_Deep_20Sea_Manual.pdf . Read in full, with the pictures on pages 2, 3, 6, 8, 10, 15 and 16.
- Publisher's one-page demo sheet: agrees, except that it says play goes counter-clockwise in one example. The rulebook says clockwise, so the lesson does too.
- No official FAQ was found.
- This is not The Crew: The Quest for Planet Nine (the space game). The tricks are the same, but its tasks and distress signal differ.

## Kind of game
Cooperative, trick-taking, played in missions. Many players have never played a trick-taking game, so tricks are taught from nothing. The lesson plays one mission: mission 1, a single task of difficulty 1. Later missions are not described (only "the logbook tells you").

## Topics (one line per rule)
1. goal: win or lose together, by completing every task in the mission
2. trick: one card from each player; win the trick, win its cards
3. cards: 4 colors 1-9, 4 submarines 1-4, which count as a suit of their own. Each color has a symbol: pink square, blue circle, green triangle, yellow cross
4. deal: all 40. 3 players: 13 each and one gets a 14th. 4: 10 each. 5: 8 each
5. tokens: sonar token green side up, a reminder card each, distress signal face down
6. draw: draw tasks until their difficulty is exactly the mission's; use the number for your player count; skip cards that go over
7. start: table sets up its own game
8. captain: whoever has the submarine 4 says so and is captain. Look at your own cards, but never show or describe them, from the deal until the mission ends
9. choose: captain picks first, then clockwise. Passing only if there are fewer tasks than players
10. take: it lies face up in front of you. With fewer tasks than players, all must be taken before the choice gets back to the captain; with as many or more, nobody passes and you keep going round
11. lead: captain starts the first trick with any card
12. offsuit: no card of that suit means play anything, but another color can't win
13. follow: play the suit that was led if you can; you never have to try to win
14. win: highest card of the suit led wins; trick goes face down, and only the latest can be looked at; winner starts the next
15. trump: a submarine beats every color; highest submarine wins; only if you can't follow (or if you lead it)
16. sonar: no talking about cards; one use each per mission attempt; only before a trick
17. show / token: put a color card face up; top highest, middle only, bottom lowest
18. limits: must be one of those three; never a submarine
19. reminder: take a reminder card; the card is still yours to play; the token doesn't move
20. lead2 / winit: use the shown card to win the task's card
21. used: discard the reminder, turn the token to red
22. complete: turn the task face down; all tasks done means mission complete, at once
23. fail: one task that can't be done loses the mission at once, for everyone
24. retry: shuffle and deal again; same tasks or new ones
25. distress: after tasks are taken, before any sonar; everyone passes one card the same way; no submarines; adds 1 to the attempts once
26. end: write down attempts, go to the next mission

**Often played wrong:** talking about cards; sonar during a trick; thinking you must win if you can; playing a submarine while still holding the suit; thinking a high card of another color wins.
**Reference only:** two-player game, last leftover card with 3, impossible tasks, current / rapture and the other logbook symbols, looking at the last trick, kinds of task.

## The example mission (You, Sam, Mia, Leo, Ana; clockwise)
Task: "I will win: green 6" (this card is pictured in the rulebook; its difficulty numbers are not, so 1/1/1 is an example). The skipped card shows 2/3/3, also an example.

Sam has submarine 4. Hands with 5 players: You p2 p5 g3 g7 g9 b8 y3 s2. Sam s4 p7 p8 p9 g8 b2 b5 y6. Mia s1 y9 y7 y1 g6 g2 b7 b3. Leo p3 p6 g5 b1 b9 y2 y5 s3. Ana p1 p4 g1 g4 b4 b6 y4 y8. With fewer players those hands are shared out among the rest, so the same cards are played.
- Tasks: Sam passes, everyone else passes, you are last and take it.
- Trick 1: Sam p7, Mia y9 (no pink), Leo p3, Ana p1, you p2 or p5 (**real choice, both right**). Sam wins.
- Trick 2: Sam p9, Mia s1 (still no pink), Leo p6, Ana p4, you your other pink. Mia wins.
- Sonar: you show g9 as your highest green (**two real choices: the card, then the token's place**).
- Trick 3: Mia leads g6, Leo g5, Ana g1, you choose (**real choice, only g9 is sure**), Sam g8, their only green. You win the g6. Mission complete.
- What if: you play g7, Sam has to play g8 and wins the g6. Mission failed.
- Second attempt: everything is dealt again and everyone passes one card to the left.

## Play along: ask / move / reply
| Topic | Ask | Right | Wrong replies |
|---|---|---|---|
| take | Somebody has to take it before it gets back to Sam, and you're last. Tap the task | the task | none (guided) |
| follow | Your turn. Which card can you play? | pink 2 or pink 5 | other color: you still have pink, so you have to play it. Submarine: it's its own suit, only when you have no pink. Hint: you have two pink cards |
| show | Show your crew you can win green. Which card says that best? | green 9 | Green 7: not highest, lowest or only. Green 3: your lowest, so it doesn't show you can win. Submarine: never. Other color: tells them nothing about green |
| token | Top is highest, middle is only, bottom is lowest. Where does it go? | top | Middle: you have other greens. Bottom: you have lower greens. Hint: nothing is higher than a nine |
| winit | Which card gives you the best chance of winning it? Sam plays after you | green 9 | 3: can't beat a six. 7: Sam might have the eight. Other suit: you have green, so play it. Hint: the card your crew already knows about |

Everything else plays as in Auto. The full spoken lines for both modes are `SAY` in `index.html`.

## Text
One headline and at most one supporting line per topic, same order, same choices and same wrong replies, in the learner's own time.

## Guide
How to read each kind of card and token, sonar places, kinds of task by example, a trick in four lines, and questions: must I win; can I talk; when can I use sonar; submarines and following suit; look at old tricks; what if we have 3 players and a card is left; more tasks than players; a task nobody can do; distress cost; logbook symbols; 2 players; The Quest for Planet Nine.

## Gemini's review (gemini-helium-xhigh, Dec 23, 2026)
| Suggestion | Taken? | Why |
|---|---|---|
| Say the no-talking rule early, not only at the sonar step | Yes | Moved to the captain step, and repeated at sonar |
| Explain "suit", and that submarines are one | Yes | Said when the cards are introduced |
| Tasks lie face up in front of whoever takes them | Yes | Added to the take step |
| Only the latest trick can be looked at again | Yes | Added to the win step |
| "Every task taken within the round" is wrong with more tasks than players | Yes | Clarified here and in the guide |
| Green 9 isn't "sure" to win, because Sam has the submarine 4 | Yes | Now "best chance", and "nothing green can beat it" |
| Make choosing the card to show a real choice | Yes | A wrong pick teaches which cards can't be shown |
| Say captain and logbook in the setup checklist | Yes | |
| The same mission can't work with 3 or 4 players | No | It does. `check-game.mjs` checks all 40 cards, hand sizes and every play for 3, 4 and 5 |
| "Discard" the reminder card is wrong | No | It's the rulebook's own word (page 7) |
| Cut the tap for taking the task | No | Taking a task is one of the main actions, and it's asked once |
| Leave the distress signal to the guide | No | It's part of the brief, and a new crew is likely to need it |
| Use the real difficulty numbers of the example cards | Not possible | The rulebook doesn't show them; no reliable list was found |
