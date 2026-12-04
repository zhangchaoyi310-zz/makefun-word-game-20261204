// Boot, and the one loop that runs the game.
//
// Input arrives as actions (see input.js); the run itself advances in fixed 1/60-second steps
// — several inside a slow frame, none inside a fast one — while effects (shake, flash, sparks,
// floating scores) age in real time. The shell owns the three screens (title, play, time-up),
// the best score in localStorage, and the sound triggers; the rules live in game.js and the
// painting in render.js.
//
// ?seed=N is accepted for symmetry with other make.fun games; the puzzle order is authored
// easiest-first, so a run always escalates the same way. ?shot=howto|play|solve|end (with
// &seed=N) stages that scene instead of running the loop, paints it twice and raises
// window.__shotReady — that is how the screenshots in screenshots/ were taken.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import {
  EVENT_INVALID, EVENT_OVER, EVENT_SOLVED, EVENT_USED, EVENT_VALID,
  createRun, currentWord, tick, trySwap,
} from './game.js';
import { ACTION_CLICK, ACTION_CONFIRM, ACTION_LETTER, ACTION_MOVE, createInput } from './input.js';
import { ensureAudio, sfx } from './audio.js';
import {
  SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, alphabetLetterAt, createRenderer, tileIndexAt,
} from './render.js';
import { stageShot } from './shots.js';

const STEP = 1 / 60;
/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 7;

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const renderer = createRenderer(canvas);
const random = createRandom(seed);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function burstSparks(view, x, y, count) {
  const colors = ['#57d977', '#f2c94c', '#4fc3f7', '#eef1f5'];
  for (let i = 0; i < count; i += 1) {
    const angle = random() * Math.PI * 2;
    const speed = 90 + random() * 280;
    view.sparks.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 70,
      age: 0, life: 0.7 + random() * 0.4, color: colors[i % colors.length],
    });
  }
}

function runShot(name) {
  const scene = stageShot(name, seed);
  let painted = 0;
  function paint() {
    renderer.draw(scene.state, scene.view);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let run = createRun();
  let best = readBest();
  const view = { screen: SCREEN_TITLE, selected: 0, best, now: 0, shake: 0, flash: 0, pops: [], sparks: [] };
  let lastTickSecond = -1;

  function startRun() {
    run = createRun();
    view.screen = SCREEN_PLAY;
    view.selected = 0;
    view.shake = 0;
    view.flash = 0;
    view.pops = [];
    view.sparks = [];
    lastTickSecond = -1;
    status.textContent = 'Run started. Change one letter to start climbing.';
  }

  function finishRun() {
    view.screen = SCREEN_OVER;
    sfx.over();
    if (run.score > best) {
      best = run.score;
      view.best = best;
      saveBest(best);
    }
    status.textContent = `Time up. ${run.solved} ladders climbed, score ${run.score}.`;
  }

  function applyLetter(letter) {
    const event = trySwap(run, view.selected, letter);
    if (event === EVENT_VALID) {
      sfx.valid();
    } else if (event === EVENT_INVALID || event === EVENT_USED) {
      view.shake = 1;
      if (event === EVENT_INVALID) sfx.invalid();
      else sfx.used();
    } else if (event === EVENT_SOLVED) {
      sfx.solved();
      view.flash = 1;
      view.selected = 0;
      view.pops.push({ text: `+${run.lastGain}`, x: 640, y: 280, age: 0 });
      burstSparks(view, 640, 320, 26);
    }
    if (run.status === 'over') finishRun();
    status.textContent = run.message;
  }

  createInput(canvas, (action) => {
    ensureAudio();
    if (action.type === ACTION_CONFIRM) {
      if (view.screen !== SCREEN_PLAY) startRun();
      return;
    }
    if (action.type === ACTION_CLICK) {
      if (view.screen !== SCREEN_PLAY) {
        startRun();
        return;
      }
      const tile = tileIndexAt(run.ladder, action.x, action.y);
      if (tile >= 0) {
        view.selected = tile;
        return;
      }
      const letter = alphabetLetterAt(action.x, action.y);
      if (letter !== null) applyLetter(letter);
      return;
    }
    if (view.screen !== SCREEN_PLAY) return;
    if (action.type === ACTION_MOVE) {
      const length = currentWord(run).length;
      view.selected = Math.max(0, Math.min(length - 1, view.selected + action.dir));
    } else if (action.type === ACTION_LETTER) {
      applyLetter(action.letter);
    }
  });

  let accumulator = 0;
  let last = performance.now();
  function frame(nowMs) {
    const dt = Math.min(MAX_FRAME, (nowMs - last) / 1000);
    last = nowMs;
    view.now = nowMs / 1000;
    if (view.screen === SCREEN_PLAY) {
      accumulator += dt;
      while (accumulator >= STEP) {
        accumulator -= STEP;
        if (tick(run, STEP) === EVENT_OVER) {
          finishRun();
          break;
        }
      }
      const whole = Math.ceil(run.timeLeft);
      if (whole !== lastTickSecond) {
        lastTickSecond = whole;
        if (whole <= 5 && whole > 0) sfx.tick();
      }
    }
    view.shake = Math.max(0, view.shake - dt * 2.4);
    view.flash = Math.max(0, view.flash - dt * 1.5);
    for (const pop of view.pops) pop.age += dt;
    view.pops = view.pops.filter((pop) => pop.age <= 1.1);
    for (const spark of view.sparks) {
      spark.age += dt;
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
      spark.vy += 520 * dt;
    }
    view.sparks = view.sparks.filter((spark) => spark.age <= spark.life);
    renderer.draw(run, view);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (shot !== null) runShot(shot);
else runGame();
