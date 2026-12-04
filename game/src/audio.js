// Sound without sound files: every effect is a short WebAudio tone shaped in code — a bright
// pair of blips for a good rung, a low sawtooth growl for a word that is not, a little rising
// arpeggio when a ladder falls. The context is created lazily on the first user gesture (a
// browser rule), and every call is guarded: no audio hardware, no problem, the game plays on
// in silence.

let context = null;

/** Create the audio context if needed and wake it if the browser parked it. Safe to call often. */
export function ensureAudio() {
  try {
    if (context === null) {
      const AudioCtor = window.AudioContext ?? window.webkitAudioContext;
      if (AudioCtor === undefined) return;
      context = new AudioCtor();
    }
    if (context.state === 'suspended') void context.resume();
  } catch {
    context = null;
  }
}

function tone(freq, seconds, type, volume, delay = 0) {
  if (context === null) return;
  try {
    const at = context.currentTime + delay;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    osc.connect(gain).connect(context.destination);
    osc.start(at);
    osc.stop(at + seconds);
  } catch {
    // Sound is garnish: a failed tone never breaks the game.
  }
}

export const sfx = {
  valid() { tone(660, 0.07, 'sine', 0.07); tone(880, 0.09, 'sine', 0.05, 0.05); },
  invalid() { tone(150, 0.16, 'sawtooth', 0.045); },
  used() { tone(300, 0.08, 'square', 0.03); },
  solved() { [523, 659, 784, 1046].forEach((freq, i) => tone(freq, 0.13, 'triangle', 0.07, i * 0.07)); },
  tick() { tone(1250, 0.03, 'square', 0.018); },
  over() { [440, 349, 262].forEach((freq, i) => tone(freq, 0.18, 'triangle', 0.06, i * 0.14)); },
};
