// The rules of the race, kept free of DOM and drawing so they can be tested headlessly.
//
// A run is a countdown clock, a score, and a queue of ladders climbed one after another. On a
// ladder the player edits the top word: pick a letter position, swap in a new letter. The new
// word must be in the dictionary and must not already stand on this ladder. Landing on the
// target scores — the fewer swaps against par the better — keeps or breaks the streak, and
// buys a few seconds; a word the dictionary rejects costs seconds instead. When the clock
// reaches zero the run is over. main.js drives this state and render.js paints it.
import { CLOCK, SCORE } from './config.js';
import { isWord } from './dictionary.js';
import { PUZZLES, parFor } from './ladders.js';

/** What a swap or a tick reports back, so the shell can answer with sound and motion. */
export const EVENT_NONE = 0;
export const EVENT_VALID = 1;
export const EVENT_INVALID = 2;
export const EVENT_USED = 3;
export const EVENT_SOLVED = 4;
export const EVENT_OVER = 5;

/** Par of every puzzle, searched once at load (see ladders.js: par is the true shortest climb). */
const PARS = PUZZLES.map((puzzle) => parFor(puzzle.start, puzzle.target));

/** Set puzzle `index` (wrapping around) in front of the player: a ladder holding only its start. */
export function loadPuzzle(state, index) {
  const wrapped = index % PUZZLES.length;
  const puzzle = PUZZLES[wrapped];
  state.puzzleIndex = wrapped;
  state.startWord = puzzle.start;
  state.target = puzzle.target;
  state.par = PARS[wrapped];
  state.ladder = [puzzle.start];
}

/** A fresh run: full clock, empty score, the easiest ladder first (PUZZLES is difficulty-ordered). */
export function createRun() {
  const state = {
    status: 'playing',
    timeLeft: CLOCK.start,
    score: 0,
    solved: 0,
    attempts: 0,
    validSwaps: 0,
    streak: 0,
    bestStreak: 0,
    lastGain: 0,
    message: 'Change one letter to start climbing.',
    messageKind: 'info',
    solves: [],
    puzzleIndex: 0,
    startWord: '',
    target: '',
    par: 0,
    ladder: [],
  };
  loadPuzzle(state, 0);
  return state;
}

/** The word on the ladder's top rung — the one being edited. */
export function currentWord(state) {
  return state.ladder[state.ladder.length - 1];
}

/** Swaps spent on the current ladder so far. */
export function stepsUsed(state) {
  return state.ladder.length - 1;
}

/** Points for reaching the target in `steps` swaps against `par`, with the streak as it stands. */
function solvePoints(state, steps) {
  let points = SCORE.solveBase;
  if (steps < state.par) points += SCORE.atPar + (state.par - steps) * SCORE.underParPerStep;
  else if (steps === state.par) points += SCORE.atPar;
  else points += SCORE.overPar;
  // The streak bonus is capped at five levels so one long hot run cannot
  // outscore everything else in the game.
  return points + Math.min(state.streak, 5) * SCORE.streakPerLevel;
}

/**
 * Swap the letter at `index` of the current word for `letter` and judge the result.
 * Returns an EVENT_* code; state.message carries the words for the screen either way.
 */
export function trySwap(state, index, letter) {
  if (state.status !== 'playing') return EVENT_NONE;
  const current = currentWord(state);
  const lower = letter.toLowerCase();
  if (lower === current[index]) return EVENT_NONE;
  const next = current.slice(0, index) + lower + current.slice(index + 1);
  state.attempts += 1;
  if (state.ladder.includes(next)) {
    state.message = `${next.toUpperCase()} is already on this ladder.`;
    state.messageKind = 'bad';
    return EVENT_USED;
  }
  if (!isWord(next)) {
    state.timeLeft = Math.max(0, state.timeLeft - CLOCK.wrongWordCost);
    state.message = `${next.toUpperCase()} isn't a word — ${CLOCK.wrongWordCost}s lost.`;
    state.messageKind = 'bad';
    if (state.timeLeft <= 0) state.status = 'over';
    return EVENT_INVALID;
  }
  state.ladder.push(next);
  state.validSwaps += 1;
  if (next !== state.target) {
    state.message = `${next.toUpperCase()} — nice rung!`;
    state.messageKind = 'good';
    return EVENT_VALID;
  }
  const steps = stepsUsed(state);
  const points = solvePoints(state, steps);
  state.score += points;
  state.lastGain = points;
  state.solved += 1;
  state.streak = steps <= state.par ? state.streak + 1 : 0;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.timeLeft += CLOCK.perSolve;
  state.solves.push({ start: state.startWord, target: state.target, steps, par: state.par, points });
  state.message = `Solved in ${steps} (par ${state.par})! +${points}`;
  state.messageKind = 'good';
  loadPuzzle(state, state.puzzleIndex + 1);
  return EVENT_SOLVED;
}

/** Drain the clock by `dt` seconds; returns EVENT_OVER on the step that ends the run. */
export function tick(state, dt) {
  if (state.status !== 'playing') return EVENT_NONE;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.status = 'over';
    return EVENT_OVER;
  }
  return EVENT_NONE;
}
