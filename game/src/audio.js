// audio.js — procedural WebAudio sounds. No audio files, nothing to download.
// The context is created on the first user gesture; every call is safe before that.

let ctx = null;

function ac(game) {
  if (game.state.muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(game, freq, dur, type, vol, when = 0, slideTo = null) {
  const c = ac(game);
  if (!c) return;
  const t = c.currentTime + when;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

/** Short UI blip for clicks. */
export function click(game) {
  tone(game, 660, 0.07, 'triangle', 0.08);
}

/** Two-note pickup jingle. */
export function pickup(game) {
  tone(game, 523, 0.1, 'triangle', 0.12);
  tone(game, 784, 0.14, 'triangle', 0.12, 0.09);
}

/** Clockwork tick while winding. */
export function tick(game) {
  for (let i = 0; i < 6; i++) tone(game, 1200, 0.03, 'square', 0.05, i * 0.12);
}

/** The twelve chimes: a slow bell arpeggio. */
export function chime(game) {
  const notes = [523, 659, 784, 1047];
  notes.forEach((n, i) => tone(game, n, 0.9, 'sine', 0.16, i * 0.22));
  tone(game, 262, 1.6, 'sine', 0.1, 0.9);
}

/** Marmalade's meow: a rising-then-falling slide. */
export function meow(game) {
  tone(game, 520, 0.45, 'sawtooth', 0.05, 0, 880);
  tone(game, 880, 0.3, 'sawtooth', 0.04, 0.4, 620);
}

/** The mail boat's horn across the water. */
export function horn(game) {
  tone(game, 196, 1.4, 'sine', 0.14, 0.4);
  tone(game, 147, 1.4, 'sine', 0.1, 0.5);
}

/** Teapot pour: soft noise-ish low blips. */
export function pour(game) {
  tone(game, 300, 0.15, 'sine', 0.05, 0, 180);
  tone(game, 260, 0.2, 'sine', 0.05, 0.12, 160);
}
