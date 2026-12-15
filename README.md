# Kembar Pasar — The Twin Markets

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mrzaepudin40/kembar-pasar/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mrzaepudin40/kembar-pasar/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game for the make.fun
"Make the best spot the difference game" bounty
([bounty page](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)).

Two pictures, almost the same. One of them is lying. Hunt through six
hand-painted-in-code twin scenes — **Morning Market**, **Harbor at Dawn**,
**Rice Terraces**, **Old Book Street**, **The Glasshouse** and
**Night Fair** — each hiding 8 to 12 designed differences buried in the crowd: a coffee
price that crept up, one awning stripe re-dyed, a swapped hat band, a
cat that slipped away, a fountain statue that is suddenly a frog. The
panels are painted dense — cobbled squares, crowded stalls, hanging
chillies, laundry lines, seedling shelves, ferris lights — so every
corner rewards a long look. Every name, scene and sound
is invented for this game; all art is drawn in code and all sound is
synthesised with WebAudio. No network requests, no build step.

## Play

Serve it locally, then open http://127.0.0.1:8098:

```sh
node serve.ts
```

Or just open `game/index.html` in desktop Chrome.

- **Mark a difference:** click it in either picture
- **Twin cursor:** Arrow keys / WASD move a cursor in both pictures at
  once; **Enter** or **Space** marks where it sits
- **Lens:** hold **Shift** over a picture for a magnifier
- **Hint:** **H** — a ring pulses around a difference near your cursor
- **Pause:** **P** · **Help:** **?** · **Restart:** **R** ·
  **Next scene:** **N** · **Mute:** **M** · **Scenes:** **1–6**

## Systems

- **A counter you cannot miss:** the big red pill counts the differences
  still hiding, with a pip for every one; found differences get a gold
  ring and a green tick on both twins.
- **Designed, not generated:** every difference is placed by hand and
  hidden small — one stripe, one price tag, one hat band, a vanished
  cat, a clock telling another time — fair to find, easy to walk past.
  A pixel check verifies each one changes the picture inside its click
  radius and that the twins differ nowhere else.
- **Rising difficulty:** later scenes hide more differences, hide them
  better, and give fewer hints and less time per find.
- **Pressure and streaks:** a wrong click costs 5 seconds; consecutive
  finds build a streak bonus; finishing banks a time bonus and stars.
- **Six scenes, one journey:** finish a scene to unlock the next, from
  the morning market to the night fair, with a scene selector and a
  running total score.

## Layout

- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output and writes `dossier.json` with the vendored make.fun library.
- `game/index.html` + `game/src/` — the game: `config` (scene catalogue
  and every designed difference), `scenes` (the six twin paintings),
  `paint` (primitives and props), `world` (rules: guessing, streaks,
  hints, clock), `render` (HUD, markers, twin cursor, lens), `input`,
  `audio`, `shots` (staged screenshot moments), `random`, `main` (loop).
- `screenshots/` — four real renders of the game: the morning market
  hunt, the harbor at dawn, a glasshouse hint, and the night fair.
