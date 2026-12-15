// Tiny WebAudio synth: find chime, miss thud, hint sparkle, win arpeggio. No audio files.
let ctx = null, muted = false;
function ensure() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (muted) return;
  const ac = ensure(), osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + at); osc.stop(ac.currentTime + at + dur + 0.02);
}
export const sfx = {
  get muted() { return muted; },
  toggle() { muted = !muted; return muted; },
  found(streak) { const base = 620 + Math.min(streak, 8) * 55; tone(base, 0, 0.16, 'triangle'); tone(base * 1.5, 0.07, 0.22, 'triangle'); },
  miss() { tone(150, 0, 0.2, 'square', 0.07); tone(110, 0.05, 0.24, 'square', 0.06); },
  hint() { tone(1180, 0, 0.14, 'sine', 0.1); tone(1560, 0.09, 0.18, 'sine', 0.1); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.15)); },
  tick() { tone(980, 0, 0.06, 'sine', 0.05); },
};
