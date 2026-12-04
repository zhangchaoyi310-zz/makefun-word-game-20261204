// Ladders: the one-letter graph over the dictionary, and the puzzles played on it.
//
// Two words are neighbours when they differ in exactly one letter. parFor() walks that graph
// breadth-first from the start word, so the par it returns is the shortest possible climb —
// the number a player is really racing against, never a hand-picked guess. PUZZLES lists the
// climbs in the order a run meets them: short words and short climbs first, longer and
// twistier ones as the run heats up. Every pair below has a path; the build re-verifies each
// par with parFor() itself before the entry ships.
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

/**
 * The shortest climb from `start` to `target` in one-letter swaps, or -1 when the dictionary
 * graph never joins them. Breadth-first, one ring of neighbours at a time.
 */
export function parFor(start, target) {
  if (start === target) return 0;
  const visited = new Set([start]);
  let ring = [start];
  let depth = 0;
  while (ring.length > 0) {
    depth += 1;
    const nextRing = [];
    for (const word of ring) {
      for (const near of neighbours(word)) {
        if (near === target) return depth;
        if (!visited.has(near)) {
          visited.add(near);
          nextRing.push(near);
        }
      }
    }
    ring = nextRing;
  }
  return -1;
}

/** The climbs of a run, easiest first. Pars (checked by parFor): 3 8 3 5 4 · 4 5 4 6 9 · 7 6 6 6. */
export const PUZZLES = [
  { start: 'cat', target: 'dog' },
  { start: 'bat', target: 'egg' },
  { start: 'boy', target: 'man' },
  { start: 'pig', target: 'sty' },
  { start: 'eye', target: 'lid' },
  { start: 'cold', target: 'warm' },
  { start: 'head', target: 'tail' },
  { start: 'love', target: 'hate' },
  { start: 'slow', target: 'fast' },
  { start: 'work', target: 'play' },
  { start: 'wheat', target: 'bread' },
  { start: 'phone', target: 'smart' },
  { start: 'sleep', target: 'dream' },
  { start: 'heart', target: 'hands' },
];
