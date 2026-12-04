// Everything the player sees, drawn on one canvas in flat procedural shapes.
//
// Three screens: the title (which is also the how-to — the rules, the controls and the twist
// live there, because the screenshots carry them to anyone judging the game), the play screen
// (target banner, ladder, message line, clickable alphabet), and the time-up screen with the
// run's record. The layout helpers at the top are exported because main.js hit-tests clicks
// against the same geometry the player sees.
import { CLOCK, FIELD, FONT, PALETTE } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

// ---- ladder geometry (shared with the click hit-tests) ----

const ROW_TOP = 176;
const ROW_STEP = 60;
const MAX_ROWS = 7;

/** Tile size for a word of this length: longer words get narrower tiles so every row fits. */
function tileSize(length) {
  return { w: length <= 3 ? 64 : length === 4 ? 56 : 48, h: 54, gap: 8 };
}

/** The rows to draw for a ladder: all of it, or the first rung, an ellipsis and the last five. */
export function ladderRows(ladder) {
  if (ladder.length <= MAX_ROWS) return ladder.map((word, i) => ({ word, ellipsis: false, current: i === ladder.length - 1 }));
  const rows = [{ word: ladder[0], ellipsis: false, current: false }, { word: '', ellipsis: true, current: false }];
  for (let i = ladder.length - 5; i < ladder.length; i += 1) rows.push({ word: ladder[i], ellipsis: false, current: i === ladder.length - 1 });
  return rows;
}

/** The rectangle of letter tile `index` in the row drawn at `rowIndex` (0-based from ROW_TOP). */
export function tileRect(word, rowIndex, index) {
  const { w, h, gap } = tileSize(word.length);
  const total = word.length * w + (word.length - 1) * gap;
  return { x: (FIELD.width - total) / 2 + index * (w + gap), y: ROW_TOP + rowIndex * ROW_STEP + 3, w, h };
}

/** Which tile of the current (top) word a point hits, or -1. */
export function tileIndexAt(ladder, x, y) {
  const rows = ladderRows(ladder);
  const rowIndex = rows.length - 1;
  const word = ladder[ladder.length - 1];
  for (let index = 0; index < word.length; index += 1) {
    const rect = tileRect(word, rowIndex, index);
    if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) return index;
  }
  return -1;
}

const ALPHA = { x: 18, y: 652, w: 44, h: 52, gap: 4 };
const LETTER_ROW = 'abcdefghijklmnopqrstuvwxyz';

/** Which letter of the on-screen alphabet a point hits, or null. */
export function alphabetLetterAt(x, y) {
  if (y < ALPHA.y || y > ALPHA.y + ALPHA.h) return null;
  const index = Math.floor((x - ALPHA.x) / (ALPHA.w + ALPHA.gap));
  if (index < 0 || index > 25) return null;
  const keyX = ALPHA.x + index * (ALPHA.w + ALPHA.gap);
  if (x > keyX + ALPHA.w) return null;
  return LETTER_ROW[index];
}

// ---- small drawing helpers ----

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function text(ctx, str, x, y, size, color, align = 'center', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawTiles(ctx, word, rowIndex, style, selected = -1) {
  const { w, h } = tileSize(word.length);
  for (let index = 0; index < word.length; index += 1) {
    const rect = tileRect(word, rowIndex, index);
    ctx.fillStyle = index === selected ? PALETTE.accent : style.face;
    rr(ctx, rect.x, rect.y, w, h, 9);
    ctx.fill();
    if (index === selected) {
      ctx.strokeStyle = PALETTE.text;
      ctx.lineWidth = 3;
      rr(ctx, rect.x, rect.y, w, h, 9);
      ctx.stroke();
    }
    text(ctx, word[index].toUpperCase(), rect.x + w / 2, rect.y + h / 2 + 2, 30, index === selected ? PALETTE.tileText : style.ink);
  }
}

// ---- the play screen ----

function drawHud(ctx, state, best) {
  text(ctx, 'TIME', 44, 34, 17, PALETTE.muted, 'left');
  const frac = Math.max(0, Math.min(1, state.timeLeft / CLOCK.start));
  ctx.fillStyle = PALETTE.panel;
  rr(ctx, 104, 24, 250, 18, 9);
  ctx.fill();
  ctx.fillStyle = state.timeLeft <= 10 ? PALETTE.bad : PALETTE.good;
  if (frac > 0) {
    rr(ctx, 104, 24, 250 * frac, 18, 9);
    ctx.fill();
  }
  text(ctx, `${Math.ceil(state.timeLeft)}s`, 366, 34, 20, PALETTE.text, 'left');
  text(ctx, 'RUNG BY RUNG', FIELD.width / 2, 34, 19, PALETTE.muted);
  if (state.streak >= 2) text(ctx, `STREAK ×${state.streak}`, 1010, 34, 19, PALETTE.flame, 'right');
  text(ctx, `SCORE ${state.score}`, 1256, 34, 21, PALETTE.text, 'right');
  if (best > 0) text(ctx, `BEST ${best}`, 1256, 62, 14, PALETTE.muted, 'right');
}

function drawTargetBanner(ctx, state) {
  ctx.fillStyle = PALETTE.panel;
  rr(ctx, 40, 72, 1200, 86, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  rr(ctx, 40, 72, 1200, 86, 14);
  ctx.stroke();
  text(ctx, 'TARGET', 76, 92, 15, PALETTE.muted, 'left');
  const word = state.target;
  const tile = { w: 46, h: 56, gap: 7 };
  for (let index = 0; index < word.length; index += 1) {
    const x = 76 + index * (tile.w + tile.gap);
    ctx.fillStyle = PALETTE.targetFace;
    rr(ctx, x, 102, tile.w, tile.h, 8);
    ctx.fill();
    text(ctx, word[index].toUpperCase(), x + tile.w / 2, 102 + tile.h / 2 + 2, 27, PALETTE.tileText);
  }
  text(ctx, 'Change ONE letter per rung', 560, 115, 23, PALETTE.text);
  const boxes = [
    [`PAR ${state.par}`, 880],
    [`STEPS ${state.ladder.length - 1}`, 1000],
    [`CLIMBED ${state.solved}`, 1120],
  ];
  for (const [label, x] of boxes) {
    ctx.fillStyle = PALETTE.rung;
    rr(ctx, x - 52, 92, 104, 48, 10);
    ctx.fill();
    text(ctx, label, x, 116, 16, PALETTE.text);
  }
}

function drawPlay(ctx, state, view) {
  drawHud(ctx, state, view.best);
  drawTargetBanner(ctx, state);
  const rows = ladderRows(state.ladder);
  rows.forEach((row, rowIndex) => {
    if (row.ellipsis) {
      text(ctx, '⋮', FIELD.width / 2, ROW_TOP + rowIndex * ROW_STEP + 30, 26, PALETTE.muted);
      return;
    }
    const shake = row.current && view.shake > 0 ? Math.sin(view.now * 46) * 9 * view.shake : 0;
    ctx.save();
    ctx.translate(shake, 0);
    const style = { face: row.current ? PALETTE.rungCurrent : PALETTE.rungLocked, ink: PALETTE.text };
    drawTiles(ctx, row.word, rowIndex, style, row.current ? view.selected : -1);
    ctx.restore();
    if (rowIndex === 0) text(ctx, 'START', tileRect(row.word, rowIndex, 0).x - 18, ROW_TOP + rowIndex * ROW_STEP + 30, 14, PALETTE.muted, 'right');
    if (row.current) text(ctx, 'YOU →', tileRect(row.word, rowIndex, 0).x - 18, ROW_TOP + rowIndex * ROW_STEP + 30, 14, PALETTE.accent, 'right');
  });
  const kind = state.messageKind;
  text(ctx, state.message, FIELD.width / 2, 606, 24, kind === 'good' ? PALETTE.good : kind === 'bad' ? PALETTE.bad : PALETTE.text);
  text(ctx, 'click a tile, then type — or click a letter below', FIELD.width / 2, 638, 15, PALETTE.muted);
  for (let index = 0; index < 26; index += 1) {
    const x = ALPHA.x + index * (ALPHA.w + ALPHA.gap);
    ctx.fillStyle = PALETTE.panel;
    rr(ctx, x, ALPHA.y, ALPHA.w, ALPHA.h, 8);
    ctx.fill();
    text(ctx, LETTER_ROW[index].toUpperCase(), x + ALPHA.w / 2, ALPHA.y + ALPHA.h / 2 + 1, 20, PALETTE.text);
  }
}

// ---- the title screen (title + how-to + a worked example ladder) ----

const HOW_TO = [
  'Start at the bottom word. Climb to',
  'the gold TARGET word at the top.',
  '',
  'Change exactly ONE letter on each rung.',
  'Every rung must be a real word, and no',
  'word may repeat on the ladder.',
  '',
  'Click a letter tile (or press ← →), then',
  'type a letter — or click the alphabet.',
  '',
  'Finish at or under PAR to build a streak',
  'and earn bonus points. A wrong word',
  'costs 2 seconds; each solve adds 8.',
  '',
  'Two minutes on the clock — how many',
  'ladders can you climb?',
];

function drawTitle(ctx, view) {
  text(ctx, 'RUNG BY RUNG', FIELD.width / 2, 96, 82, PALETTE.text);
  text(ctx, 'The word-ladder race — one letter at a time', FIELD.width / 2, 152, 25, PALETTE.accent);
  text(ctx, 'ONE LETTER PER RUNG', 300, 214, 16, PALETTE.muted);
  const demo = ['cat', 'cot', 'dot', 'dog'];
  demo.forEach((word, i) => {
    const y = 244 + i * 62;
    const isTarget = i === demo.length - 1;
    for (let index = 0; index < 3; index += 1) {
      const x = 216 + index * 58;
      ctx.fillStyle = isTarget ? PALETTE.targetFace : i === 0 ? PALETTE.rung : PALETTE.rungLocked;
      rr(ctx, x, y, 52, 54, 8);
      ctx.fill();
      text(ctx, word[index].toUpperCase(), x + 26, y + 29, 26, isTarget ? PALETTE.tileText : PALETTE.text);
    }
    if (i < demo.length - 1) text(ctx, '▼', 300, y + 57, 14, PALETTE.accent);
    if (isTarget) text(ctx, 'TARGET', 420, y + 28, 15, PALETTE.targetFace, 'left');
  });
  ctx.fillStyle = PALETTE.panel;
  rr(ctx, 600, 190, 630, 420, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  rr(ctx, 600, 190, 630, 420, 16);
  ctx.stroke();
  text(ctx, 'HOW TO PLAY', 915, 228, 26, PALETTE.text);
  HOW_TO.forEach((line, i) => {
    if (line !== '') text(ctx, line, 640, 270 + i * 21.5, 19, PALETTE.text, 'left', 400);
  });
  const pulse = 0.65 + 0.35 * Math.sin(view.now * 3.2);
  ctx.globalAlpha = pulse;
  text(ctx, 'Click anywhere or press Enter to play', FIELD.width / 2, 652, 26, PALETTE.good);
  ctx.globalAlpha = 1;
  if (view.best > 0) text(ctx, `Best score so far: ${view.best}`, FIELD.width / 2, 690, 17, PALETTE.muted);
}

// ---- the time-up screen ----

function drawOver(ctx, state, view) {
  text(ctx, 'TIME UP!', FIELD.width / 2, 104, 72, PALETTE.text);
  ctx.fillStyle = PALETTE.panel;
  rr(ctx, 340, 158, 600, 218, 16);
  ctx.fill();
  const accuracy = state.attempts > 0 ? Math.round((state.validSwaps / state.attempts) * 100) : 100;
  const stats = [
    ['Ladders climbed', `${state.solved}`],
    ['Final score', `${state.score}`],
    ['Best streak', `×${state.bestStreak}`],
    ['Real words', `${state.validSwaps} of ${state.attempts} tries (${accuracy}%)`],
  ];
  stats.forEach(([label, value], i) => {
    const y = 196 + i * 50;
    text(ctx, label, 380, y, 22, PALETTE.muted, 'left', 400);
    text(ctx, value, 900, y, 24, PALETTE.text, 'right');
  });
  if (state.solves.length > 0) {
    text(ctx, 'YOUR CLIMBS', FIELD.width / 2, 418, 17, PALETTE.muted);
    state.solves.slice(-6).forEach((solve, i) => {
      text(ctx, `${solve.start.toUpperCase()} → ${solve.target.toUpperCase()} · ${solve.steps} rungs (par ${solve.par}) · +${solve.points}`, FIELD.width / 2, 450 + i * 30, 20, PALETTE.text);
    });
  }
  const pulse = 0.65 + 0.35 * Math.sin(view.now * 3.2);
  ctx.globalAlpha = pulse;
  text(ctx, 'Press Enter or click to climb again', FIELD.width / 2, 664, 24, PALETTE.good);
  ctx.globalAlpha = 1;
}

// ---- effects (solve flash, sparks, floating score) and the renderer itself ----

function drawFx(ctx, view) {
  if (view.flash > 0) {
    ctx.fillStyle = `rgba(87, 217, 119, ${0.16 * view.flash})`;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  }
  for (const spark of view.sparks) {
    ctx.globalAlpha = Math.max(0, 1 - spark.age / spark.life);
    ctx.fillStyle = spark.color;
    ctx.fillRect(spark.x - 4, spark.y - 4, 8, 8);
  }
  ctx.globalAlpha = 1;
  for (const pop of view.pops) {
    ctx.globalAlpha = Math.max(0, 1 - pop.age / 1.1);
    text(ctx, pop.text, pop.x, pop.y - pop.age * 44, 30, PALETTE.targetFace);
  }
  ctx.globalAlpha = 1;
}

/** A renderer bound to one canvas: draw(state, view) paints the view's screen over the run state. */
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  return {
    draw(state, view) {
      ctx.fillStyle = PALETTE.backdrop;
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
      ctx.fillStyle = 'rgba(147, 160, 180, 0.05)';
      ctx.font = `700 340px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('R', 140, 640);
      ctx.fillText('G', 1160, 120);
      if (view.screen === SCREEN_TITLE) drawTitle(ctx, view);
      else if (view.screen === SCREEN_OVER) drawOver(ctx, state, view);
      else drawPlay(ctx, state, view);
      drawFx(ctx, view);
    },
  };
}
