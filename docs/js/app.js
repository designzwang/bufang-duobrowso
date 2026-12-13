import { store } from './store.js';
import * as sound from './sound.js';
import { charSVG, charName, charSound, cheer, CHARACTERS } from './characters.js';
import { renderExercise, FORMAT_LABEL, esc } from './exercises.js';

const app = document.getElementById('app');
let course = null;

sound.setEnabled(store.sound);
// Ton erst nach der ersten Berührung erlaubt (Browser-Regel, besonders am iPhone)
window.addEventListener('pointerdown', () => sound.unlock(), { once: true });

async function getJSON(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.json();
}

const DEFAULT_PROMPT = { luecke: 'Welches Wort fehlt?', order: 'In welcher Reihenfolge?', sort: 'Wohin gehört was?' };
const PRAISE = ['Richtig!', 'Genau so!', 'Prima!', 'Sitzt!', 'Klasse!', 'Volltreffer!', 'Na bitte!'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

// ---------------------------------------------------------------- Startseite
function renderHome() {
  const streak = store.streak();
  const streakText = streak > 0
    ? `${streak} ${streak === 1 ? 'Lerntag' : 'Lerntage'} am Stück`
    : (store.totalDays() > 0 ? 'Schön, dass Du wieder da bist!' : 'Fang ganz entspannt an.');
  const nextId = course.lessons.find((l) => l.available && !store.isDone(l.id))?.id;

  app.innerHTML = `
    <header class="home-top">
      <div class="brand">${charSVG('ordi', 'brand-ordi')}<div><h1>${esc(course.title)}</h1><p>${esc(course.subtitle)}</p></div></div>
      <div class="home-actions">
        <button type="button" class="pill" id="album">📒 Album <b>${store.stickers().length}</b></button>
        <button type="button" class="pill icon-only" id="settings" aria-label="Einstellungen">⚙️</button>
      </div>
    </header>
    <div class="streak ${store.learnedToday() ? 'today' : ''}">🌱 ${streakText}</div>
    <main class="path">
      ${course.lessons.map((l, i) => {
        const done = store.isDone(l.id);
        const cls = [l.available ? 'open' : 'soon', done ? 'done' : '', l.id === nextId ? 'next' : ''].join(' ');
        return `
        <div class="station ${cls}" style="--x:${[0, 1, 0, -1][i % 4]}">
          <button type="button" class="station-btn" data-id="${l.id}" ${l.available ? '' : 'disabled'} aria-label="${esc(l.title)}">
            ${charSVG(l.character)}
            ${done ? '<span class="badge">✓</span>' : ''}
          </button>
          <div class="station-label"><small>${esc(l.id)}</small> ${esc(l.title)}${l.available ? '' : '<em>kommt bald</em>'}</div>
          ${l.id === nextId ? '<div class="start-flag">Los!</div>' : ''}
        </div>`;
      }).join('')}
    </main>
    <footer class="home-foot">Dein Fortschritt bleibt nur auf diesem Gerät.</footer>`;

  app.querySelectorAll('.station-btn').forEach((b) => b.addEventListener('click', () => { location.hash = `#/lektion/${b.dataset.id}`; }));
  app.querySelector('#album').addEventListener('click', showAlbum);
  app.querySelector('#settings').addEventListener('click', showSettings);
  app.querySelector('.next')?.scrollIntoView({ block: 'center' });
}

function modal(html) {
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div class="modal-box">${html}<button type="button" class="btn primary close-modal">Schließen</button></div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.addEventListener('click', (e) => { if (e.target === m) close(); });
  m.querySelector('.close-modal').addEventListener('click', close);
  return m;
}

function showAlbum() {
  const have = store.stickers();
  modal(`
    <h2>Sommerfest-Album</h2>
    <p>Für jede geschaffte Lektion klebt Ordi einen Sticker ein.</p>
    <div class="album">${course.lessons.map((l) => `
      <div class="sticker ${have.includes(l.id) ? 'got' : ''}">
        <span class="sticker-emoji">${have.includes(l.id) ? l.sticker.emoji : '?'}</span>
        <small>${have.includes(l.id) ? esc(l.sticker.name) : esc(l.id)}</small>
      </div>`).join('')}</div>`);
}

function showSettings() {
  const m = modal(`
    <h2>Einstellungen</h2>
    <label class="toggle"><input type="checkbox" id="snd" ${store.sound ? 'checked' : ''}> Geräusche an</label>
    <p class="mini-hint">Kein Ton am iPhone? Dann steht vermutlich der Lautlos-Schalter an der Seite auf lautlos.</p>
    <h3>Die Truppe vom VFO</h3>
    <div class="cast">${Object.entries(CHARACTERS).map(([id, c]) =>
      `<button type="button" class="cast-member" data-id="${id}">${charSVG(id)}<small><b>${esc(c.name)}</b><br>${esc(c.role)}</small></button>`).join('')}</div>
    <p class="mini-hint">Tipp: Tippe eine Figur an, dann freut sie sich.</p>
    <p><a href="spickzettel.html" target="_blank" rel="noopener">🖨️ Spickzettel „Hintereingang“ zum Ausdrucken</a></p>
    <button type="button" class="btn ghost" id="reset">Fortschritt auf diesem Gerät löschen</button>`);
  m.querySelector('#snd').addEventListener('change', (e) => { store.sound = e.target.checked; sound.setEnabled(e.target.checked); });
  m.querySelectorAll('.cast-member').forEach((b) => b.addEventListener('click', () => {
    cheer(b.querySelector('svg')); sound.play(charSound(b.dataset.id));
  }));
  m.querySelector('#reset').addEventListener('click', (e) => {
    if (e.target.dataset.sure) { store.reset(); m.remove(); renderHome(); return; }
    e.target.dataset.sure = '1';
    e.target.textContent = 'Wirklich? Nochmal tippen zum Löschen';
  });
}

// ---------------------------------------------------------------- Lektion
async function runLesson(id) {
  const meta = course.lessons.find((l) => l.id === id);
  if (!meta || !meta.available) { location.hash = '#/'; return; }
  let lesson;
  try { lesson = await getJSON(`lessons/${id}.json`); } catch (e) {
    app.innerHTML = `<div class="error"><p>Die Lektion ließ sich nicht laden.</p><a href="#/">Zurück</a></div>`;
    return;
  }

  const total = lesson.exercises.length;
  const queue = lesson.exercises.map((ex, i) => ({ ...ex, _i: i }));
  const solved = new Set();
  let inARow = 0;

  app.innerHTML = `
    <div class="lesson">
      <header class="lesson-top">
        <button type="button" class="x" aria-label="Lektion verlassen">✕</button>
        <div class="bar"><div class="fill"></div></div>
        <button type="button" class="x snd" aria-label="Ton an oder aus">${store.sound ? '🔊' : '🔈'}</button>
      </header>
      <main class="stage"></main>
      <footer class="action"><button type="button" class="btn primary go" disabled>Prüfen</button></footer>
    </div>`;
  const stage = app.querySelector('.stage');
  let go = app.querySelector('.go');
  const fill = app.querySelector('.fill');
  const action = app.querySelector('.action');
  app.querySelector('.x').addEventListener('click', () => { location.hash = '#/'; });
  app.querySelector('.snd').addEventListener('click', (e) => {
    store.sound = !store.sound; sound.setEnabled(store.sound); e.currentTarget.textContent = store.sound ? '🔊' : '🔈';
  });

  const setProgress = () => { fill.style.width = `${(solved.size / total) * 100}%`; };
  let onGo = null;
  go.addEventListener('click', () => onGo && onGo());

  // Einleitung: die Figur erzählt, Antippen geht weiter
  function intro() {
    const lines = lesson.intro.lines;
    let n = 0;
    stage.innerHTML = `
      <div class="intro">
        <p class="kicker">${esc(lesson.id)} · ${esc(lesson.title)}</p>
        <div class="speaker-big">${charSVG(lesson.intro.speaker)}</div>
        <div class="bubble big"><b>${esc(charName(lesson.intro.speaker))}</b><span class="line"></span></div>
      </div>`;
    const line = stage.querySelector('.line');
    const show = () => {
      line.textContent = lines[n];
      go.textContent = n < lines.length - 1 ? 'Weiter' : 'Los geht’s!';
    };
    show();
    go.disabled = false;
    onGo = () => {
      sound.play('tap');
      if (n < lines.length - 1) { n++; show(); } else next();
    };
  }

  function next() {
    setProgress();
    if (!queue.length) return finish();
    const ex = queue.shift();
    window.__currentEx = ex; // für automatische Tests
    const speaker = ex.speaker || lesson.character;
    const isRetry = ex._retry;
    stage.innerHTML = `
      <div class="exercise ex-${ex.type}">
        <p class="kicker">${isRetry ? '🔁 Nochmal, ganz in Ruhe · ' : ''}${esc(FORMAT_LABEL[ex.type] || '')}</p>
        ${ex.type === 'chat' ? `<p class="prompt-plain">${esc(ex.prompt || '')}</p>` : `
        <div class="speaker-row">
          <span class="speaker-mini">${charSVG(speaker)}</span>
          <div class="bubble"><b>${esc(charName(speaker))}</b>${esc(ex.type === 'wf' ? `„${ex.statement}“` : (ex.prompt || DEFAULT_PROMPT[ex.type] || ''))}</div>
        </div>`}
        <div class="ex-body"></div>
      </div>`;
    go.textContent = 'Prüfen';
    go.disabled = true;
    action.className = 'action';
    const body = stage.querySelector('.ex-body');
    const handle = renderExercise(ex, body, (ready) => { go.disabled = !ready; });
    onGo = () => {
      const res = handle.check();
      feedback(ex, res, speaker);
    };
    stage.scrollTop = 0;
  }

  function feedback(ex, res, speaker) {
    const cheerer = ex.cheer || speaker;
    if (res.ok) {
      solved.add(ex._i);
      inARow++;
      setProgress();
      action.className = 'action good';
      action.innerHTML = `
        <div class="fb">
          <span class="fb-char">${charSVG(cheerer)}</span>
          <div class="fb-text"><strong>${esc(ex.praise || pick(PRAISE))}</strong>${ex.explainRight ? `<p>${esc(ex.explainRight)}</p>` : ''}</div>
        </div>
        <button type="button" class="btn good go">Weiter</button>`;
      const svg = action.querySelector('.fb-char svg');
      requestAnimationFrame(() => cheer(svg));
      sound.play(charSound(cheerer));
      if (inARow > 0 && inARow % 3 === 0) setTimeout(ensemble, 900);
    } else {
      inARow = 0;
      queue.push({ ...ex, _retry: true });
      action.className = 'action bad';
      action.innerHTML = `
        <div class="fb">
          <span class="fb-char">${charSVG(speaker)}</span>
          <div class="fb-text"><strong>Hoppla!</strong><p>${esc(ex.explain || '')}</p>
          ${res.solution && ex.type !== 'sim' && ex.type !== 'fall' ? `<p class="sol">Richtig wäre: <span>${esc(res.solution)}</span></p>` : ''}
          <p class="later">Die Aufgabe kommt am Ende nochmal.</p></div>
        </div>
        <button type="button" class="btn warm go">Weiter</button>`;
      sound.play('oops');
    }
    action.querySelector('.go').addEventListener('click', () => {
      action.innerHTML = '<button type="button" class="btn primary go" disabled>Prüfen</button>';
      go = action.querySelector('.go');
      go.addEventListener('click', () => onGo && onGo());
      next();
    });
  }

  function ensemble() {
    const crew = ['ordi', 'paul', 'broesel', 'chantal', 'kevin', 'bernd', 'hedwig', 'rita', 'guenther'];
    const el = document.createElement('div');
    el.className = 'ensemble';
    el.innerHTML = `<p>3 richtig in Folge!</p><div class="crew">${crew.map((c, i) => `<span style="--d:${i * 70}ms">${charSVG(c, 'cheer')}</span>`).join('')}</div>`;
    document.body.appendChild(el);
    sound.play('ensemble');
    setTimeout(() => el.remove(), 2200);
  }

  function finish() {
    store.finishLesson(lesson.id, true);
    const meta2 = course.lessons.find((l) => l.id === lesson.id);
    action.className = 'action';
    action.innerHTML = '<button type="button" class="btn primary go">Zurück zum Lernpfad</button>';
    action.querySelector('.go').addEventListener('click', () => { location.hash = '#/'; });
    stage.innerHTML = `
      <div class="finish">
        <div class="certificate">
          <span class="cert-ordi">${charSVG('ordi')}</span>
          <div class="cert-paper">
            <small>Urkunde · VFO e.V.</small>
            <h2>${esc(lesson.title)}</h2>
            <p>${esc(lesson.outro || 'Geschafft!')}</p>
            <div class="cert-stamp">abgeheftet ✓</div>
          </div>
        </div>
        <div class="new-sticker"><span>${meta2.sticker.emoji}</span><p>Neuer Sticker fürs Sommerfest-Album:<br><b>${esc(meta2.sticker.name)}</b></p></div>
      </div>`;
    setTimeout(() => cheer(stage.querySelector('.cert-ordi svg')), 300);
    sound.play('fanfare');
    setTimeout(() => sound.play('flapp'), 700);
    if (lesson.finale) setTimeout(finale, 1200);
  }

  // Abschluss-Feuerwerk: die ganze Truppe hüpft, Brösel spuckt Herzflammen
  function finale() {
    const crew = Object.keys(CHARACTERS);
    const colors = ['#e85d4a', '#f6b93b', '#3aa57a', '#6c4a8c', '#3a7ca5', '#c2416b'];
    const sparks = [];
    for (let b = 0; b < 5; b++) {
      const x = 15 + Math.random() * 70, y = 12 + Math.random() * 35;
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2, r = 60 + Math.random() * 40;
        sparks.push(`<i class="spark" style="--x:${x}%;--y:${y}%;--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px;--c:${colors[(b + k) % colors.length]};--d:${b * 380}ms"></i>`);
      }
    }
    const el = document.createElement('div');
    document.querySelectorAll('.ensemble').forEach((x) => x.remove());
    el.className = 'finale';
    el.innerHTML = `${sparks.join('')}<div class="finale-title">Das Sommerfest steigt! 🎉</div>
      <div class="crew-big">${crew.map((c, i) => `<span style="--d:${i * 60}ms">${charSVG(c, 'cheer')}</span>`).join('')}</div>`;
    document.body.appendChild(el);
    sound.play('ensemble');
    setTimeout(() => sound.play('fump'), 900);
    setTimeout(() => sound.play('fanfare'), 1800);
    setTimeout(() => el.remove(), 4800);
  }

  intro();
}

// ---------------------------------------------------------------- Router
async function route() {
  if (!course) {
    try { course = await getJSON('lessons/index.json'); } catch (e) {
      app.innerHTML = `<div class="error"><p>Hoppla, die Lektionen ließen sich nicht laden.</p>
        <p class="mini-hint">Die App muss über einen Webserver laufen (z. B. localhost), nicht per Doppelklick auf die Datei.</p></div>`;
      return;
    }
  }
  document.querySelectorAll('.modal').forEach((m) => m.remove());
  const m = location.hash.match(/^#\/lektion\/(\w+)/);
  if (m) runLesson(m[1]); else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
