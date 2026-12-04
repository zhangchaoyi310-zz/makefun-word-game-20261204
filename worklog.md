# Rung by Rung — build worklog

Formal recorded build for make.fun's "Build a Word Game People Want to Play"
(slug `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`, deadline 2026-12-07 04:00 CST),
built 2026-12-04 in this session from the verified level-103 kit. Stops before bundle/submit;
the GitHub repo, About/badges and the signed submission are the parent session's next steps.

## The game

A word-ladder race against a 120-second clock. Climb from a start word to a gold TARGET word
changing exactly one letter per rung; every rung must be a dictionary word, no repeats. Par is
the true shortest climb, breadth-searched over the dictionary graph at load — never hand-set.
At/under par builds a streak (bonus per level); a wrong word costs 2 s; each solve adds 8 s.
Fourteen authored puzzles escalate 3 → 4 → 5 letters. Synthesized WebAudio effects (no audio
files), zero network, zero external libraries, best score in localStorage.

## Repo layout (one job per file)

- `main.ts` — hand-in courier (starter body; header rewritten for this game)
- `serve.ts` — local dev server for game/
- `vendor/makefun-game.ts` — dossier library, byte-identical to the kit (sha256 dc671875…)
- `shots.json` — the four screenshot scenes (seed 7)
- `game/index.html` — canvas page + screen-reader status line
- `game/src/config.js` — field, clock, scoring, palette
- `game/src/random.js` — mulberry32 seeded rng (repeatable scenes)
- `game/src/dictionary.js` — the word lists (399×3, 992×4, 657×5 after exact-length set build)
- `game/src/ladders.js` — neighbours, BFS parFor, the 14 puzzles
- `game/src/game.js` — run rules, DOM-free: swaps, validation, scoring, streaks, clock
- `game/src/audio.js` — WebAudio synth sfx
- `game/src/input.js` — keyboard + pointer → actions
- `game/src/render.js` — all drawing + shared layout/hit-test geometry
- `game/src/shots.js` — staged ?shot=howto|play|solve|end scenes
- `game/src/main.js` — boot, fixed-step loop, screen flow, __shotReady

## Deviations from the prep blueprint (all deliberate)

1. **words.js split in two** — dictionary data/lookup (`dictionary.js`) separated from the
   ladder graph and puzzles (`ladders.js`): one clear job per file, which the judging
   criteria reward.
2. **Exact-length set build** — the packed lists carry stray wrong-length strings (prep noted
   them as harmless); the sets now admit only strings of their own length. Lookup behaviour is
   provably unchanged: every lookup is a word of exactly that length. Verified by the par test.
3. **LETTER_ROW rename in render.js** — the screenshot harness inlines modules into one
   scope, where render.js's `ALPHABET` collided with ladders.js's. Renamed in the shipped
   code so the game is robust either way.

## Verification (all run in this session)

- **Pars**: parFor reproduces the verified par for all 14 puzzles: 3 8 3 5 4 · 4 5 4 6 9 · 7 6 6 6.
- **Logic test (Node, DOM-free)**: BFS-guided play solved 6 ladders at par with scores
  160/335/525/730/950/1185 exactly per the scoring formula; streak and +8 s solve bonuses
  advance; an invalid word returns the invalid event and costs 2 s; a word already on the
  ladder returns the used event with no penalty; a same-letter swap is a no-op; tick drains
  the clock to game over.
- **Screenshots**: 4 real renders of the modular build in headless Chromium (1280×720 JPEG):
  1-howto.jpg 95,211 B (cover: title + full how-to) · 2-play.jpg 56,267 B · 3-solve.jpg
  65,122 B · 4-end.jpg 53,071 B — all ≤ 262,144 B, all visually inspected; staged figures obey
  the scoring rules (end screen climbs sum to its 1025).
- **Modular smoke**: the shipped files were also loaded as real separate ES modules (blob:
  module graph) in the browser — import graph resolves, play scene stages, zero errors.
- **Hand-in**: `node main.ts` exits 0; two runs produce byte-identical dossier.json
  (sha256 4060744b70e03550cf3d2f031860bbe1d1308e48b7cb4fa1513a30856fb5218b, 426,804 B ≤ 1.5 MiB;
  game/ 64,555 B and 13 files, far under the 993-file / 48 MiB caps).

## Commits on top of the kit anchor (599203d) + LICENSE (90d89fd)

1. Hand-in program (main.ts, serve.ts, shots.json, vendor/)
2. The game (game/)
3. The four screenshots (screenshots/)
4. This worklog
