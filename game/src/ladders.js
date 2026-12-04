// Ladders: the one-letter graph over the dictionary, and the puzzles played on it.
//
// Two words are neighbours when they differ in exactly one letter. parFor() walks that
// graph breadth-first from the start word, so the par it returns is the shortest possible
// climb — the number a player is really racing against, never a hand-picked guess. PUZZLES
// lists the climbs in the order a run meets them: short words and short climbs first, longer
// and twistier ones as the run heats up. Every pair below has a path; the build re-verifies
// each par with parFor() itself before the entry ships.
import { isWord } from './dictionary.js';

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

/** Every dictionary word exactly one letter away from `word`. */
export function neighbours(word) {
  const found = [];
  for (let index = 0; index < word.length; index += 1) {
    for (const letter of ALPHABET) {
      if (letter === word[index]) continue;
      const candidate = word.slice(0, index) + letter + word.slice(index + 1);
      if (isWord(candidate)) found.push(candidate);
    }
  }
  return found;
}

/** Shortest climb from `start` to `target` in swaps, or -1 when no path exists. */
export function parFor(start, target) {
  if (start === target) return 0;
  const seen = new Set([start]);
  let frontier = [start];
  let depth = 0;
  while (frontier.length > 0) {
    depth += 1;
    const next = [];
    for (const word of frontier) {
      for (const near of neighbours(word)) {
        if (near === target) return depth;
        if (!seen.has(near)) {
          seen.add(near);
          next.push(near);
        }
      }
    }
    frontier = next;
  }
  return -1;
}

/** The climbs a run meets, in order: [start, target, par]. */
export const PUZZLES = [
  ['act', 'end', 3],
  ['act', 'odd', 4],
  ['act', 'old', 5],
  ['beer', 'dyes', 3],
  ['beer', 'eyes', 4],
  ['alone', 'chose', 3],
  ['alone', 'whose', 4],
  ['alone', 'whole', 5],
  ['alone', 'while', 6],
  ['alone', 'white', 7],
  ['alone', 'write', 8],
  ['broke', 'black', 9],
];
