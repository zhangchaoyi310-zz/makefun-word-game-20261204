// A seeded random source (mulberry32). Nothing in the game needs true randomness — the
// spark effects just need to look lively — but a seed makes every run of the same scene
// identical, which is what lets the screenshot scenes be staged and re-rendered exactly.

export function createRandom(seed) {
  let state = seed | 0;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
