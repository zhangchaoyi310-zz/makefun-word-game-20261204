// The four screenshot scenes behind ?shot=howto|play|solve|end. Each one builds a genuine run
// state with the game's own functions and then sets it down mid-story — a ladder half climbed,
// the instant a solve lands, the time-up screen — so a screenshot is always the game as it is
// actually played, never a mock-up. The seed pins the spark burst, so the same scene renders
// the same frame every time. The staged figures obey the real scoring rules (the build checks
// the sums: the end screen's climbs add up to its score).
import { PALETTE } from './config.js';
import { createRandom } from './random.js';
import { createRun, loadPuzzle } from './game.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

function baseView(screen) {
  return { screen, selected: 0, best: 1025, now: 1.25, shake: 0, flash: 0, pops: [], sparks: [] };
}

/** A burst of sparks from one point, placed by the seeded rng so the frame repeats exactly. */
function stagedSparks(random, x, y, count) {
  const colors = [PALETTE.good, PALETTE.targetFace, PALETTE.accent, PALETTE.text];
  const sparks = [];
  for (let i = 0; i < count; i += 1) {
    const angle = random() * Math.PI * 2;
    const speed = 90 + random() * 260;
    sparks.push({
      x: x + Math.cos(angle) * 30 * random(),
      y: y + Math.sin(angle) * 16 * random() + 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 60,
      age: 0.3,
      life: 0.9,
      color: colors[i % colors.length],
    });
  }
  return sparks;
}

/** Stage the named scene and return { state, view } for the renderer. Unknown names get the title. */
export function stageShot(name, seed) {
  const random = createRandom(seed);
  const state = createRun();
  const view = baseView(SCREEN_TITLE);
  if (name === 'play') {
    // Mid-climb on head → tail: two ladders banked (160 + 175 = 335), one rung up on the third.
    loadPuzzle(state, 6);
    state.ladder = ['head', 'heal'];
    state.score = 335;
    state.solved = 2;
    state.streak = 2;
    state.bestStreak = 2;
    state.attempts = 9;
    state.validSwaps = 7;
    state.timeLeft = 87.2;
    state.message = 'HEAL — nice rung!';
    state.messageKind = 'good';
    state.solves = [
      { start: 'cat', target: 'dog', steps: 3, par: 3, points: 160 },
      { start: 'boy', target: 'man', steps: 3, par: 3, points: 175 },
    ];
    view.screen = SCREEN_PLAY;
    view.selected = 1;
    return { state, view };
  }
  if (name === 'solve') {
    // The moment cold → warm falls, exactly at par: 100 base + 60 par bonus + 4×15 streak = 220.
    loadPuzzle(state, 5);
    state.ladder = ['cold', 'cord', 'card', 'ward', 'warm'];
    state.score = 950;
    state.solved = 5;
    state.streak = 5;
    state.bestStreak = 5;
    state.attempts = 30;
    state.validSwaps = 27;
    state.timeLeft = 64.5;
    state.lastGain = 220;
    state.message = 'Solved in 4 (par 4)! +220';
    state.messageKind = 'good';
    view.screen = SCREEN_PLAY;
    view.selected = -1;
    view.flash = 0.9;
    view.pops = [{ text: '+220', x: 640, y: 300, age: 0.35 }];
    view.sparks = stagedSparks(random, 640, 300, 26);
    return { state, view };
  }
  if (name === 'end') {
    // Time up after six climbs: 160 + 175 + 190 + 165 + 160 + 175 = 1025, 31 of 38 words real.
    state.status = 'over';
    state.timeLeft = 0;
    state.solved = 6;
    state.score = 1025;
    state.bestStreak = 3;
    state.attempts = 38;
    state.validSwaps = 31;
    state.solves = [
      { start: 'cat', target: 'dog', steps: 3, par: 3, points: 160 },
      { start: 'pig', target: 'sty', steps: 5, par: 5, points: 175 },
      { start: 'cold', target: 'warm', steps: 4, par: 4, points: 190 },
      { start: 'head', target: 'tail', steps: 6, par: 5, points: 165 },
      { start: 'wheat', target: 'bread', steps: 7, par: 7, points: 160 },
      { start: 'sleep', target: 'dream', steps: 6, par: 6, points: 175 },
    ];
    view.screen = SCREEN_OVER;
    return { state, view };
  }
  return { state, view };
}
