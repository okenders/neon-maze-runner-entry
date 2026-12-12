# Neon Maze Runner

An original neon maze chase game, built for the make.fun
[Make the best maze game](https://make.fun/bounty/best-maze-game-20261212-1200) bounty.

![make.fun badge](https://make.fun/badge/best-maze-game-20261212-1200.svg)
![rank badge](https://make.fun/badge/best-maze-game-20261212-1200/okenders/neon-maze-runner-entry/rank.svg)
![reward badge](https://make.fun/badge/best-maze-game-20261212-1200/okenders/neon-maze-runner-entry/reward.svg)

Bounty page: [Make the best maze game](https://make.fun/bounty/best-maze-game-20261212-1200)

## How to play

You are the cyan runner in a glowing procedural maze. **Find the golden key,
then escape through the EXIT portal** in the far corner — it stays locked
until you hold the key. Red sentries hunt you through the corridors by the
shortest path; touching one costs a life (you have three). Gold coins hide in
dead ends and far corners, so detours pay — but every second and every step
of the run is counted, and the sentries do not wait.

Your **explorer map fills in as you go**: only corridors you have actually
visited are drawn, so the minimap is a record of your run, not a cheat sheet.

- **Move:** arrow keys or `W`/`A`/`S`/`D` (hold to keep running)
- **Mouse:** click any corridor and the runner walks the shortest route there
- **Touch:** swipe on the maze, or use the on-screen D-pad
- **Dash:** hold `Shift` · **Hint path:** `H` (−50 points) · **Pause:** `P`
- **Restart:** `R` · **Mute:** `M`

Each level is a bigger maze with more, faster sentries. Scoring: coin +100,
key +250, escape +500 plus a speed bonus and a coin bonus. A wrong turn costs
time, steps, and maybe a life — plan the route, then run it.

## Features

- Procedural maze every level (seeded, looped corridors so chases can be dodged)
- A map that fills as you go, with explored percentage in the HUD
- Timed and counted runs: time, steps, score, lives, level — all on screen
- Key-before-exit objective, coins in dead ends, BFS-hunting sentries
- Start, pause, level-complete and game-over screens, instant restart
- Keyboard, mouse click-to-walk, swipe and D-pad controls
- WebAudio sound effects with a mute toggle; no assets, no network, one file

## Run it

Static files, no build step. Either open `game/index.html` in a desktop
browser, or serve it the kit's way:

    node serve.ts          # then open http://localhost:8080

Hand the entry in (copies `game/` and `screenshots/` out and writes
`dossier.json` with the kit's `buildDossier`):

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

Screenshots in `screenshots/` are real renders of the game
(`?shot=start|play|end&seed=1` poses the same game state deterministically).
