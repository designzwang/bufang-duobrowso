// Fortschritt liegt nur auf diesem Gerät (localStorage). Kein Konto, kein Server.

const KEY = 'duobrowso.v1';

const fresh = () => ({ done: {}, stickers: [], sound: true, days: [] });

let data = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...fresh(), ...JSON.parse(raw) } : fresh();
  } catch (e) {
    return fresh();
  }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* z. B. privater Modus */ }
}

function dayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export const store = {
  get sound() { return data.sound; },
  set sound(v) { data.sound = v; save(); },

  isDone(id) { return !!data.done[id]; },
  doneCount() { return Object.keys(data.done).length; },

  finishLesson(id, sticker) {
    data.done[id] = { at: new Date().toISOString() };
    if (sticker && !data.stickers.includes(id)) data.stickers.push(id);
    const today = dayKey();
    if (!data.days.includes(today)) data.days.push(today);
    data.days = data.days.slice(-400);
    save();
  },

  stickers() { return [...data.stickers]; },

  // Sanfte Serie: Lerntage am Stück bis heute oder gestern. Eine Pause wird nicht bestraft,
  // die Serie beginnt einfach von vorn.
  streak() {
    const set = new Set(data.days);
    const d = new Date();
    if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  },
  learnedToday() { return data.days.includes(dayKey()); },
  totalDays() { return data.days.length; },

  reset() { data = fresh(); save(); },
};
