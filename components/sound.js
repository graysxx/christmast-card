let ctx;

function audio() {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx ??= new AC();
  return ctx;
}

// panggil di dalam klik user supaya browser mengizinkan suara
export function unlock() {
  const c = audio();
  if (c && c.state === "suspended") c.resume();
}

function beep(freq, delay, dur, vol, type) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const tick = () => beep(1300, 0, 0.05, 0.18, "triangle");

export const chime = () =>
  [784, 988, 1175, 1568].forEach((f, i) => beep(f, i * 0.12, 0.6, 0.14, "sine"));