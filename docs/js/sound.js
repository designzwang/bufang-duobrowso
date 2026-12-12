// Geräusche werden live per Web Audio erzeugt, es gibt keine Sound-Dateien.
// Browser erlauben Ton erst nach der ersten Berührung/dem ersten Klick, darum unlock().
// Am iPhone schaltet der Lautlos-Schalter diese Töne stumm.

let ctx = null;
let enabled = true;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function unlock() {
  const c = ac();
  if (!c) return;
  // Ein stiller Mini-Ton weckt den Audio-Kontext auf iOS auf.
  const o = c.createOscillator();
  const g = c.createGain();
  g.gain.value = 0;
  o.connect(g).connect(c.destination);
  o.start();
  o.stop(c.currentTime + 0.01);
}

export function setEnabled(v) { enabled = v; }
export function isEnabled() { return enabled; }

function tone({ freq = 440, to = null, type = 'sine', start = 0, dur = 0.2, vol = 0.25, attack = 0.005 }) {
  const c = ac(); if (!c) return;
  const t = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise({ start = 0, dur = 0.3, vol = 0.3, filter = 'lowpass', from = 2000, to = 300, q = 1 }) {
  const c = ac(); if (!c) return;
  const t = c.currentTime + start;
  const len = Math.ceil(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

const SOUNDS = {
  // Ordi: "Flapp!"
  flapp() {
    noise({ dur: 0.12, vol: 0.5, filter: 'bandpass', from: 1800, to: 600, q: 0.8 });
    noise({ start: 0.12, dur: 0.1, vol: 0.35, filter: 'bandpass', from: 1500, to: 500, q: 0.8 });
    tone({ freq: 880, to: 1320, start: 0.2, dur: 0.18, vol: 0.12 });
  },
  // Paul: "Ding-dong!"
  dingdong() {
    tone({ freq: 659, dur: 0.6, vol: 0.25 });
    tone({ freq: 1318, dur: 0.3, vol: 0.05 });
    tone({ freq: 523, start: 0.32, dur: 0.8, vol: 0.25 });
    tone({ freq: 1046, start: 0.32, dur: 0.4, vol: 0.05 });
  },
  // Bernd: "Pling!"
  pling() {
    tone({ freq: 1568, dur: 0.5, vol: 0.2, type: 'triangle' });
    tone({ freq: 3136, dur: 0.25, vol: 0.06 });
  },
  // Kevin: Sitzsack "Pfffft"
  pffft() {
    noise({ dur: 0.6, vol: 0.35, filter: 'lowpass', from: 3000, to: 200 });
    tone({ freq: 300, to: 120, dur: 0.5, vol: 0.08, type: 'triangle' });
  },
  // Chantal: "Bloop-bloop"
  bloop() {
    tone({ freq: 300, to: 800, dur: 0.14, vol: 0.25 });
    tone({ freq: 400, to: 1000, start: 0.18, dur: 0.14, vol: 0.25 });
  },
  // Hedwig: Stempel "Bonk!"
  bonk() {
    tone({ freq: 180, to: 60, dur: 0.25, vol: 0.5, type: 'triangle' });
    noise({ dur: 0.08, vol: 0.4, filter: 'lowpass', from: 1200, to: 200 });
  },
  // Brösel: drei Herz-Flammen "Fffump-fump-fump!"
  fump() {
    [0, 0.2, 0.4].forEach((s, i) => {
      noise({ start: s, dur: 0.22, vol: 0.35, filter: 'lowpass', from: 1400 + i * 300, to: 250 });
      tone({ freq: 160 + i * 40, to: 90, start: s, dur: 0.2, vol: 0.15, type: 'triangle' });
    });
    tone({ freq: 784, start: 0.62, dur: 0.25, vol: 0.12 });
    tone({ freq: 1046, start: 0.72, dur: 0.35, vol: 0.12 });
  },
  // Rita: Schlüssel "Klingeling"
  klingeling() {
    for (let i = 0; i < 7; i++) {
      tone({ freq: 2200 + Math.random() * 1400, start: i * 0.06, dur: 0.12, vol: 0.08, type: 'triangle' });
    }
  },
  // Günther: "Klick-Zack!"
  klickzack() {
    noise({ dur: 0.03, vol: 0.5, filter: 'highpass', from: 3000, to: 3000 });
    noise({ start: 0.12, dur: 0.18, vol: 0.3, filter: 'bandpass', from: 800, to: 4000, q: 2 });
  },
  // Sanftes "Hoppla" statt Buzzer
  oops() {
    tone({ freq: 440, to: 392, dur: 0.18, vol: 0.12, type: 'triangle' });
    tone({ freq: 349, to: 330, start: 0.2, dur: 0.3, vol: 0.12, type: 'triangle' });
  },
  tap() {
    tone({ freq: 900, dur: 0.05, vol: 0.06 });
  },
  // Lektionsende
  fanfare() {
    [523, 659, 784, 1046].forEach((f, i) => tone({ freq: f, start: i * 0.12, dur: 0.35, vol: 0.18, type: 'triangle' }));
    tone({ freq: 1318, start: 0.5, dur: 0.7, vol: 0.12 });
  },
  // 3 richtig in Folge
  ensemble() {
    [659, 784, 988, 784, 1318].forEach((f, i) => tone({ freq: f, start: i * 0.09, dur: 0.2, vol: 0.14, type: 'square' }));
  },
};

export function play(name) {
  if (!enabled || !SOUNDS[name]) return;
  try { SOUNDS[name](); } catch (e) { /* Ton ist Bonus, nie ein Fehlergrund */ }
}
