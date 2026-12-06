[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![make.fun rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/farcasteralpha/makefun-best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![make.fun reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/farcasteralpha/makefun-best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# Mira & the Tide-Lantern

A complete, original point-and-click adventure that plays offline in a desktop
browser from static files — no network, no build step. Open `game/index.html`
with any static server and play.

**The story:** Fog is rolling into Gullrest Harbour, and the fog-ship *Wren*
sails tonight — but the tide-lantern is cold. Mira, the lighthouse keeper's
apprentice, has one evening to light it. Old Bram the fisherman will trade his
oil flask for his lost lucky hook; the lighthouse stores hold a dry wick; and a
tinderbox is only a spark until the lantern has both wick and oil.

## How to play

- **Click a hotspot** — Mira walks over and does the thing. Hotspots glow and
  name themselves: the Tide-Lantern, Old Bram, the Tide Pool, the Lighthouse Door.
- **Click an item, then a hotspot** to use it (or press `1–5` to pick an item).
- **Tab** cycles hotspots, **Enter** uses the focused one, **Esc** puts an item
  away, **M** mutes the sounds. Click the dialogue bar (or press Enter) to
  continue a conversation.
- **Solve it from the story, not by trying everything on everything:** the hook
  belongs back with Bram, the oil and the wick belong to the lantern, and Bram
  remembers what you did for him. Wrong combinations get a story answer, not a
  shrug.

The win: lantern lit, the *Wren* slides safe into harbour, and the game tells
you your steps and time.

## The puzzle chain

1. Talk to Bram — he lost his lucky hook in the tide pool.
2. Search the tide pool — find the hook.
3. Give the hook to Bram — he hands over his oil flask.
4. Open the lighthouse door with the brass key — take a dry wick.
5. Pour oil, then seat the wick, in the tide-lantern.
6. Strike the tinderbox — the lantern burns gold and the *Wren* comes home.

## Files

- `game/index.html` — the page: header, painted scene, dialogue bar, inventory strip.
- `game/src/config.js` — constants and every line of dialogue.
- `game/src/state.js` — the game state, inventory, and screenshot presets.
- `game/src/world.js` — hotspots and the puzzle rules.
- `game/src/scene.js` — the painted harbour (all art drawn in code as SVG).
- `game/src/dialog.js` — the typewriter dialogue bar.
- `game/src/input.js` — mouse, keyboard, cursor, and Mira's walking.
- `game/src/audio.js` — Web Audio chimes, no audio files.
- `game/src/main.js` — bootstrap, HUD, frame loop.
- `screenshots/` — four real renders of the game: the opening, the hook found,
  the oil traded, the lantern lit.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with `buildDossier`, then rebuilds
  the dossier from the output and refuses to finish on any mismatch.

## Play it locally

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080/ in desktop Chrome
```

## Hand it in

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs from different working directories write byte-identical output.
