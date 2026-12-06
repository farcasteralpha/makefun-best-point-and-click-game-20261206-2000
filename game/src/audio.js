// audio.js — tiny sounds, made with the Web Audio oscillator, no audio files.
// One job: give the game a click, a chime and a gull-cry without shipping a byte of audio.

export function createAudio() {
  let ctx = null;
  let muted = false;
  function ensure() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
    }
    if (ctx && ctx.state === 'suspended') void ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type = 'sine', gain = 0.05, when = 0) {
    const c = ensure();
    if (!c || muted) return;
    const t = c.currentTime + when;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  return {
    click() { tone(660, 0.07, 'triangle', 0.04); },
    pickup() { tone(523, 0.09, 'sine', 0.05); tone(784, 0.12, 'sine', 0.05, 0.08); },
    talk() { tone(440, 0.06, 'triangle', 0.03); tone(494, 0.06, 'triangle', 0.03, 0.07); },
    denied() { tone(196, 0.14, 'square', 0.03); },
    lit() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'sine', 0.05, i * 0.11)); },
    toggleMute() { muted = !muted; return muted; },
    get muted() { return muted; },
  };
}
