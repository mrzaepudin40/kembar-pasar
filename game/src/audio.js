// Synthesised sound: no audio files, everything is WebAudio oscillators.
// A find should feel like a small bell; a miss like a soft wooden knock.

let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type, gainValue, slideTo = null) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + length);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainValue, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function soundFind(streak) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.22, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.28, 'sine', 0.14);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
}

export function soundMiss() {
  tone(150, 0, 0.16, 'triangle', 0.14, 95);
}

export function soundHint() {
  tone(1180, 0, 0.3, 'sine', 0.07, 1560);
  tone(1560, 0.12, 0.34, 'sine', 0.06, 1180);
}

export function soundClick() {
  tone(520, 0, 0.07, 'triangle', 0.06);
}

export function soundWin() {
  [523, 659, 784, 1047, 1319].forEach((freq, i) => {
    tone(freq, i * 0.11, 0.42, 'triangle', 0.13);
    tone(freq * 2, i * 0.11, 0.3, 'sine', 0.05);
  });
}

export function soundLose() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.16, 0.4, 'triangle', 0.11));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
