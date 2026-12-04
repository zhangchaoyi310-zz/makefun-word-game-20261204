// All of Rung by Rung's numbers and colours in one file, so tuning never means hunting
// through the renderer. The playfield is a fixed 1280x720 logical space that the renderer
// scales to the window; no rule below depends on the player's actual screen size.

export const FIELD = { width: 1280, height: 720 };

/** The run clock: seconds at the start, seconds a solve buys back, seconds a wrong word costs. */
export const CLOCK = { start: 120, perSolve: 8, wrongWordCost: 2 };

/**
 * Scoring a solve: the base, plus a par bonus — the full bonus for finishing under par (with
 * extra per rung saved), the plain bonus at par, a token amount over par — plus the streak
 * bonus, which grows with each back-to-back at-or-under-par solve.
 */
export const SCORE = { solveBase: 100, underParPerStep: 40, atPar: 60, overPar: 20, streakPerLevel: 15 };

export const PALETTE = {
  backdrop: '#141a26',
  panel: '#1f2735',
  panelEdge: '#39445c',
  rung: '#2a3448',
  rungLocked: '#2e5d43',
  rungCurrent: '#31435f',
  target: '#8a6d1f',
  targetFace: '#f2c94c',
  tile: '#eef1f5',
  tileText: '#141a26',
  text: '#eef1f5',
  muted: '#93a0b4',
  good: '#57d977',
  bad: '#e5534b',
  accent: '#4fc3f7',
  flame: '#ff9f43',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** localStorage key for the best score between visits (this browser only). */
export const BEST_KEY = 'rung-by-rung.best';
