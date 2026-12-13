// Die zehn Übungsformate (mc, bild, wf, luecke, order, sort, sim, chat, fall, zuord). Jedes Format zeichnet sich in ein Element und liefert check().
// check() gibt { ok, solution } zurück; solution beschreibt die richtige Lösung in Worten.

import { icon, scene } from './scenes.js';
import { charSVG, charName } from './characters.js';
import { play } from './sound.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function choiceList(el, items, render, onReady, cls = 'choices') {
  // items: [{key, …}] – gibt Getter für die Auswahl zurück
  let selected = null;
  el.insertAdjacentHTML('beforeend', `<div class="${cls}">${items.map((it, i) =>
    `<button type="button" class="choice" data-i="${i}">${render(it)}</button>`).join('')}</div>`);
  const btns = [...el.querySelectorAll(`.${cls.split(' ')[0]} > .choice`)];
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.classList.remove('sel'));
    b.classList.add('sel');
    selected = items[+b.dataset.i];
    play('tap');
    onReady(true);
  }));
  return {
    get: () => selected,
    mark: (isRight) => btns.forEach((b) => {
      const it = items[+b.dataset.i];
      if (isRight(it)) b.classList.add('right');
      else if (it === selected) b.classList.add('wrong');
      b.disabled = true;
    }),
  };
}

const TYPES = {
  // Multiple Choice
  mc(ex, el, onReady) {
    const items = (ex.noShuffle ? ex.options : shuffle(ex.options)).map((t) => ({ t, ok: t === ex.options[ex.answer] }));
    const c = choiceList(el, items, (it) => esc(it.t), onReady);
    return {
      check() { const ok = c.get().ok; c.mark((it) => it.ok); return { ok, solution: ex.options[ex.answer] }; },
    };
  },

  // Bild-Auswahl
  bild(ex, el, onReady) {
    const items = shuffle(ex.options.map((o, i) => ({ ...o, ok: i === ex.answer })));
    const c = choiceList(el, items, (it) => `${icon(it.icon)}${it.label ? `<span>${esc(it.label)}</span>` : ''}`, onReady, 'choices grid');
    return {
      check() { const ok = c.get().ok; c.mark((it) => it.ok); return { ok, solution: ex.options[ex.answer].label || '' }; },
    };
  },

  // Wahr oder Falsch
  wf(ex, el, onReady) {
    const items = [{ t: 'Stimmt', v: true }, { t: 'Stimmt nicht', v: false }];
    const c = choiceList(el, items, (it) => `<span class="wf-ico">${it.v ? '👍' : '👎'}</span>${it.t}`, onReady, 'choices row');
    return {
      check() { const ok = c.get().v === ex.answer; c.mark((it) => it.v === ex.answer); return { ok, solution: ex.answer ? 'Stimmt.' : 'Stimmt nicht.' }; },
    };
  },

  // Lückentext
  luecke(ex, el, onReady) {
    const [before, after] = ex.text.split('___');
    el.insertAdjacentHTML('beforeend', `
      <p class="gap-sentence">${esc(before)}<button type="button" class="gap" aria-label="Lücke">&nbsp;</button>${esc(after)}</p>
      <div class="chips">${shuffle(ex.words).map((w) => `<button type="button" class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`);
    const gap = el.querySelector('.gap');
    const chips = [...el.querySelectorAll('.chip')];
    let chosen = null;
    const set = (w) => {
      chosen = w;
      gap.textContent = w || ' ';
      gap.classList.toggle('filled', !!w);
      chips.forEach((c) => c.classList.toggle('used', c.dataset.w === w));
      onReady(!!w);
    };
    chips.forEach((c) => c.addEventListener('click', () => { play('tap'); set(c.dataset.w); }));
    gap.addEventListener('click', () => set(null));
    return {
      check() {
        const ok = chosen === ex.answer;
        gap.classList.add(ok ? 'right' : 'wrong');
        el.querySelectorAll('button').forEach((b) => (b.disabled = true));
        return { ok, solution: `${before}${ex.answer}${after}` };
      },
    };
  },

  // Reihenfolge: antippen in der richtigen Reihenfolge
  order(ex, el, onReady) {
    el.insertAdjacentHTML('beforeend', `
      <ol class="order-slots"></ol>
      <p class="mini-hint">Tippe die Schritte der Reihe nach an. Nochmal tippen nimmt sie zurück.</p>
      <div class="order-pool">${shuffle(ex.items.map((t, i) => ({ t, i }))).map((it) =>
        `<button type="button" class="chip block" data-i="${it.i}">${esc(it.t)}</button>`).join('')}</div>`);
    const slots = el.querySelector('.order-slots');
    const pool = el.querySelector('.order-pool');
    const picked = [];
    const sync = () => {
      slots.innerHTML = picked.map((i, n) => `<li><button type="button" class="chip block placed" data-i="${i}"><b>${n + 1}.</b> ${esc(ex.items[i])}</button></li>`).join('');
      pool.querySelectorAll('.chip').forEach((c) => c.classList.toggle('used', picked.includes(+c.dataset.i)));
      slots.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
        picked.splice(picked.indexOf(+c.dataset.i), 1); sync();
      }));
      onReady(picked.length === ex.items.length);
    };
    pool.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
      if (picked.includes(+c.dataset.i)) return;
      play('tap'); picked.push(+c.dataset.i); sync();
    }));
    return {
      check() {
        const ok = picked.every((v, n) => v === n);
        slots.querySelectorAll('.chip').forEach((c, n) => { c.classList.add(+c.dataset.i === n ? 'right' : 'wrong'); c.disabled = true; });
        pool.querySelectorAll('.chip').forEach((c) => (c.disabled = true));
        return { ok, solution: ex.items.map((t, n) => `${n + 1}. ${t}`).join('\n') };
      },
    };
  },

  // Schubladen-Sortieren
  sort(ex, el, onReady) {
    const cards = shuffle(ex.cards.map((c, i) => ({ ...c, i })));
    const place = {}; // i -> bin id
    el.insertAdjacentHTML('beforeend', `
      <div class="sort-current"></div>
      <div class="bins">${ex.bins.map((b) => `
        <div class="bin" data-bin="${b.id}">
          <button type="button" class="bin-head">${b.icon ? icon(b.icon) : ''}<span>${esc(b.label)}</span></button>
          <div class="bin-cards"></div>
        </div>`).join('')}</div>`);
    const cur = el.querySelector('.sort-current');
    const next = () => cards.find((c) => !(c.i in place));
    const sync = () => {
      const n = next();
      cur.innerHTML = n
        ? `<div class="card-big">${esc(n.text)}</div><p class="mini-hint">In welche Kiste gehört das? Tippe auf die Kiste.</p>`
        : `<p class="mini-hint">Alles einsortiert. Antippen holt ein Kärtchen zurück.</p>`;
      el.querySelectorAll('.bin').forEach((binEl) => {
        const id = binEl.dataset.bin;
        binEl.querySelector('.bin-cards').innerHTML = cards.filter((c) => place[c.i] === id)
          .map((c) => `<button type="button" class="chip small" data-i="${c.i}">${esc(c.text)}</button>`).join('');
      });
      el.querySelectorAll('.bin-cards .chip').forEach((ch) => ch.addEventListener('click', () => { delete place[ch.dataset.i]; sync(); }));
      onReady(!next());
    };
    el.querySelectorAll('.bin-head').forEach((bh) => bh.addEventListener('click', () => {
      const n = next(); if (!n) return;
      play('tap');
      place[n.i] = bh.closest('.bin').dataset.bin;
      sync();
    }));
    sync();
    return {
      check() {
        let ok = true;
        el.querySelectorAll('.bin-cards .chip').forEach((ch) => {
          const good = ex.cards[ch.dataset.i].bin === place[ch.dataset.i];
          ok = ok && good;
          ch.classList.add(good ? 'right' : 'wrong');
          ch.disabled = true;
        });
        el.querySelectorAll('.bin-head').forEach((b) => (b.disabled = true));
        const sol = ex.bins.map((b) => `${b.label}: ${ex.cards.filter((c) => c.bin === b.id).map((c) => c.text).join(', ')}`).join('\n');
        return { ok, solution: sol };
      },
    };
  },

  // Mini-Simulation: auf die richtige Stelle tippen
  sim(ex, el, onReady) {
    el.insertAdjacentHTML('beforeend', `<div class="sim">${scene(ex.scene, ex.sceneOptions)}</div>`);
    const root = el.querySelector('.sim');
    const hots = ex.hots || null;
    let chosen = null;
    root.querySelectorAll('[data-hot]').forEach((h) => {
      if (!hots || hots.includes(h.dataset.hot)) h.classList.add('hot');
    });
    root.addEventListener('click', (e) => {
      let t = e.target.closest('[data-hot]');
      while (t && !t.classList.contains('hot')) t = t.parentElement && t.parentElement.closest('[data-hot]');
      if (!t || root.classList.contains('locked')) return;
      e.stopPropagation();
      root.querySelectorAll('.hot.sel').forEach((x) => x.classList.remove('sel'));
      t.classList.add('sel');
      chosen = t.dataset.hot;
      play('tap');
      onReady(true);
    });
    return {
      check() {
        const ok = chosen === ex.answer;
        root.classList.add('locked');
        root.querySelectorAll('.hot.sel').forEach((x) => x.classList.add(ok ? 'right' : 'wrong'));
        root.querySelectorAll(`.hot[data-hot="${ex.answer}"]`).forEach((x) => x.classList.add('right'));
        return { ok, solution: ex.solution || '' };
      },
    };
  },

  // Chat-Dialog: beste Antwort wählen
  chat(ex, el, onReady) {
    el.insertAdjacentHTML('beforeend', `<div class="chat">${ex.messages.map((m) => `
      <div class="msg ${m.from === 'du' ? 'me' : 'them'}">
        ${m.from === 'du' ? '' : `<span class="msg-av">${charSVG(m.from)}</span>`}
        <div class="msg-bubble">${m.from === 'du' ? '' : `<b>${esc(charName(m.from))}</b>`}${esc(m.text)}</div>
      </div>`).join('')}</div><p class="mini-hint">Deine Antwort:</p>`);
    const items = shuffle(ex.options.map((t, i) => ({ t, ok: i === ex.answer })));
    const c = choiceList(el, items, (it) => esc(it.t), onReady, 'choices replies');
    return {
      check() { const ok = c.get().ok; c.mark((it) => it.ok); return { ok, solution: ex.options[ex.answer] }; },
    };
  },

  // Was ist hier schiefgelaufen? Comic, Fehler antippen
  fall(ex, el, onReady) {
    const items = ex.panels.map((p, i) => ({ ...p, n: i, ok: i === ex.answer }));
    const c = choiceList(el, items, (p) => `
      <span class="panel-no">${p.n + 1}</span>
      <span class="panel-art">${charSVG(p.speaker)}${p.icon ? `<span class="panel-icon">${icon(p.icon)}</span>` : ''}</span>
      <span class="panel-text">${esc(p.text)}</span>`, onReady, 'choices comic');
    return {
      check() { const ok = c.get().ok; c.mark((it) => it.ok); return { ok, solution: `Bild ${ex.answer + 1}` }; },
    };
  },
  // Zuordnen: links antippen, dann rechts den Partner. Paare bekommen dieselbe Farbe und Nummer.
  zuord(ex, el, onReady) {
    const lefts = ex.pairs.map((p, i) => ({ t: p.left, icon: p.leftIcon, i }));
    const rights = shuffle(ex.pairs.map((p, i) => ({ t: p.right, icon: p.rightIcon, i })));
    const link = {}; // linker Index -> rechter Index
    let active = null;
    const cell = (it, side) => `<button type="button" class="chip block zu-item" data-side="${side}" data-i="${it.i}">
      ${it.icon ? `<span class="zu-ico">${icon(it.icon)}</span>` : ''}<span class="zu-t">${esc(it.t)}</span><span class="zu-tag"></span></button>`;
    el.insertAdjacentHTML('beforeend', `
      <p class="mini-hint">Tippe links etwas an, dann rechts das Passende. Nochmal tippen löst das Paar.</p>
      <div class="zuord">
        <div class="zu-col">${lefts.map((it) => cell(it, 'l')).join('')}</div>
        <div class="zu-col">${rights.map((it) => cell(it, 'r')).join('')}</div>
      </div>`);
    const L = (i) => el.querySelector(`.zu-item[data-side="l"][data-i="${i}"]`);
    const R = (i) => el.querySelector(`.zu-item[data-side="r"][data-i="${i}"]`);
    const sync = () => {
      el.querySelectorAll('.zu-item').forEach((b) => { b.className = 'chip block zu-item'; b.querySelector('.zu-tag').textContent = ''; });
      Object.entries(link).forEach(([l, r], n) => {
        const nr = lefts.findIndex((x) => x.i === +l);
        [L(l), R(r)].forEach((b) => { b.classList.add('paired', `pc${nr % 6}`); b.querySelector('.zu-tag').textContent = nr + 1; });
      });
      if (active !== null) L(active).classList.add('active');
      onReady(Object.keys(link).length === ex.pairs.length);
    };
    el.querySelectorAll('.zu-item').forEach((b) => b.addEventListener('click', () => {
      if (el.querySelector('.zuord').classList.contains('locked')) return;
      const i = +b.dataset.i;
      if (b.dataset.side === 'l') {
        if (i in link) { delete link[i]; active = null; } else active = active === i ? null : i;
      } else {
        const owner = Object.keys(link).find((l) => link[l] === i);
        if (owner !== undefined) delete link[owner];
        else if (active !== null) { link[active] = i; active = null; }
        else { b.classList.add('nudge'); setTimeout(() => b.classList.remove('nudge'), 400); return; }
      }
      play('tap');
      sync();
    }));
    return {
      check() {
        let ok = true;
        el.querySelector('.zuord').classList.add('locked');
        Object.entries(link).forEach(([l, r]) => {
          const good = +l === r;
          ok = ok && good;
          [L(l), R(r)].forEach((b) => b.classList.add(good ? 'right' : 'wrong'));
        });
        el.querySelectorAll('.zu-item').forEach((b) => (b.disabled = true));
        return { ok, solution: ex.pairs.map((p) => `${p.left} → ${p.right}`).join('\n') };
      },
    };
  },
};

export function renderExercise(ex, el, onReady) {
  const fn = TYPES[ex.type];
  if (!fn) {
    el.innerHTML = `<p>Unbekanntes Format: ${esc(ex.type)}</p>`;
    onReady(true);
    return { check: () => ({ ok: true, solution: '' }) };
  }
  return fn(ex, el, onReady);
}

export const FORMAT_LABEL = {
  mc: 'Was stimmt?', bild: 'Tippe aufs richtige Bild', wf: 'Stimmt das?', luecke: 'Füll die Lücke',
  order: 'Bring es in die richtige Reihenfolge', sort: 'Sortier die Kärtchen', sim: 'Tippe auf die richtige Stelle',
  chat: 'Was antwortest Du?', fall: 'Was ist hier schiefgelaufen?', zuord: 'Was gehört zusammen?',
};

export { esc };
