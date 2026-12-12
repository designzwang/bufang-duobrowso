// Symbole (für Bild-Aufgaben) und nachgebaute Mini-Bildschirme (für SIM-Aufgaben).
// Alle Symbole sind selbst gezeichnet und bewusst nur angelehnt an echte Programm-Symbole.

const tile = (inner, bg = '#fff') =>
  `<svg viewBox="0 0 64 64" class="icon"><rect x="2" y="2" width="60" height="60" rx="14" fill="${bg}" stroke="#2d2a32" stroke-opacity=".15" stroke-width="2"/>${inner}</svg>`;

export const ICONS = {
  tree: () => tile(`<rect x="29" y="36" width="6" height="16" rx="2" fill="#8b5a2b"/>
      <circle cx="32" cy="26" r="15" fill="#3aa57a"/><circle cx="24" cy="32" r="9" fill="#2e8b57"/><circle cx="40" cy="32" r="9" fill="#2e8b57"/>`),
  waves: () => tile(`<defs><linearGradient id="wv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e88e5"/><stop offset="1" stop-color="#2ecc71"/></linearGradient></defs>
      <path d="M12 38 Q16 16 34 14 Q52 14 52 30 Q52 40 40 40 L24 40 Q26 50 40 50 Q46 50 50 47 Q44 56 32 56 Q14 56 12 38Z" fill="url(#wv)"/>
      <path d="M24 36 Q26 26 36 26 Q44 27 44 33" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),
  compass: () => tile(`<circle cx="32" cy="32" r="22" fill="#1e88e5"/><circle cx="32" cy="32" r="18" fill="#fff"/>
      <g stroke="#1e88e5" stroke-width="2">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M32 15 L32 19" transform="rotate(${a} 32 32)"/>`).join('')}</g>
      <path d="M32 32 L44 20 L36 36Z" fill="#e74c3c"/><path d="M32 32 L20 44 L28 28Z" fill="#bbb"/>`),
  calculator: () => tile(`<rect x="16" y="10" width="32" height="44" rx="5" fill="#555"/><rect x="20" y="14" width="24" height="10" rx="2" fill="#b8e0b8"/>
      ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${20 + c * 9}" y="${28 + r * 8}" width="6" height="5" rx="1" fill="${c === 2 ? '#f39c12' : '#ddd'}"/>`).join('')).join('')}`),
  folder: () => tile(`<path d="M10 20 L26 20 L30 25 L54 25 L54 50 L10 50Z" fill="#f6b93b"/><path d="M10 28 L54 28 L54 50 L10 50Z" fill="#f9cb55"/>`),
  camera: () => tile(`<rect x="10" y="20" width="44" height="30" rx="6" fill="#555"/><rect x="24" y="15" width="16" height="7" rx="2" fill="#555"/><circle cx="32" cy="35" r="10" fill="#ddd"/><circle cx="32" cy="35" r="6" fill="#1e88e5"/>`),
  mail: () => tile(`<rect x="10" y="18" width="44" height="30" rx="4" fill="#fff" stroke="#3a7ca5" stroke-width="3"/><path d="M10 20 L32 36 L54 20" fill="none" stroke="#3a7ca5" stroke-width="3"/>`),
  attachment: () => tile(`<path d="M38 18 L22 34 Q16 40 22 46 Q28 52 34 46 L48 32 Q52 26 48 22 Q44 18 38 22 L26 34 Q24 38 26 40 Q29 42 32 39 L42 29" fill="none" stroke="#555" stroke-width="3.5" stroke-linecap="round"/>`),
  chatapp: () => tile(`<path d="M14 30 Q14 14 32 14 Q50 14 50 30 Q50 46 32 46 L28 46 L18 54 L20 44 Q14 40 14 30Z" fill="#3aa57a"/><circle cx="24" cy="30" r="3" fill="#fff"/><circle cx="32" cy="30" r="3" fill="#fff"/><circle cx="40" cy="30" r="3" fill="#fff"/>`),
  usb: () => tile(`<rect x="24" y="10" width="16" height="12" fill="#bbb"/><rect x="27" y="13" width="3" height="3" fill="#555"/><rect x="34" y="13" width="3" height="3" fill="#555"/><rect x="20" y="22" width="24" height="32" rx="5" fill="#e74c3c"/>`),
  link: () => tile(`<g fill="none" stroke="#3a7ca5" stroke-width="5" stroke-linecap="round"><path d="M28 36 L36 28"/><path d="M30 22 L34 18 Q40 12 46 18 Q52 24 46 30 L42 34"/><path d="M34 42 L30 46 Q24 52 18 46 Q12 40 18 34 L22 30"/></g>`),
  portal: () => tile(`<path d="M12 30 L32 12 L52 30" fill="none" stroke="#6c4a8c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="18" y="28" width="28" height="24" fill="#6c4a8c"/><text x="32" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="#fff" font-family="system-ui">VFO</text>`),
  copy: () => tile(`<rect x="14" y="12" width="24" height="30" rx="3" fill="#fff" stroke="#555" stroke-width="3"/><rect x="26" y="22" width="24" height="30" rx="3" fill="#fff" stroke="#555" stroke-width="3"/><path d="M31 32 L45 32 M31 38 L45 38 M31 44 L40 44" stroke="#bbb" stroke-width="2.5"/>`),
  printer: () => tile(`<rect x="18" y="10" width="28" height="16" fill="#fff" stroke="#555" stroke-width="2"/><rect x="10" y="24" width="44" height="20" rx="4" fill="#777"/><rect x="18" y="38" width="28" height="16" fill="#fff" stroke="#555" stroke-width="2"/>`),
  door: () => tile(`<rect x="18" y="10" width="28" height="46" rx="3" fill="#b5651d"/><circle cx="40" cy="34" r="2.5" fill="#f6b93b"/>`),
  search: () => tile(`<circle cx="28" cy="28" r="12" fill="none" stroke="#de5833" stroke-width="5"/><path d="M37 37 L50 50" stroke="#de5833" stroke-width="6" stroke-linecap="round"/>`),
};

export function icon(name) {
  return (ICONS[name] || ICONS.folder)();
}

// --- Mini-Bildschirme ---------------------------------------------------------
// Bereiche mit data-hot="…" sind antippbar. Welche davon in einer Aufgabe zählen,
// steht in der Aufgabe unter "hots".

const SCENES = {
  // Windows-Laptop, Ecosia-Browser mit DuckDuckGo als Startseite
  'laptop-browser': (o = {}) => `
    <div class="scene laptop">
      <div class="screen">
        <div class="win">
          <div class="chrome" data-hot="frame">
            <div class="tabs"><span class="tab">${ICONS.tree()}<span>${o.tabTitle || 'DuckDuckGo'}</span><b>×</b></span><span class="newtab">+</span><span class="winbtns">–&nbsp;&nbsp;☐&nbsp;&nbsp;×</span></div>
            <div class="addr-row"><span class="nav">←&nbsp; →&nbsp; ⟳</span>
              <div class="addr" data-hot="address"><span class="lock">🔒</span> ${o.url || 'duckduckgo.com'}</div>
              <span class="menu">⋮</span></div>
          </div>
          <div class="page" data-hot="page">
            <div class="ddg"><span class="ddg-dot"></span><span class="ddg-word">DuckDuckGo</span></div>
            <div class="page-search" data-hot="pagesearch">Suchen …<span class="mag">⌕</span></div>
            <div class="page-hint">Die Auskunft: hier fragt man nach etwas.</div>
          </div>
        </div>
      </div>
      <div class="base"></div>
    </div>`,

  // iPhone mit Ecosia-App
  'iphone-browser': (o = {}) => {
    const bar = `<div class="ph-addr" data-hot="address"><span class="lock">🔒</span> ${o.url || 'ecosia.org'}</div>`;
    const bottom = o.addressbar === 'bottom';
    return `
    <div class="scene phone">
      <div class="ph-screen">
        <div class="ph-status"><span>9:41</span><span>▮▮▮ ◔</span></div>
        <div class="ph-chrome" data-hot="frame">${bottom ? '' : bar}</div>
        <div class="ph-page" data-hot="page">
          <div class="eco">${ICONS.tree()}<span>Ecosia-Suche</span></div>
          <div class="page-search" data-hot="pagesearch">Suchen …<span class="mag">⌕</span></div>
          <div class="page-hint">Die Auskunft: hier fragt man nach etwas.</div>
        </div>
        <div class="ph-toolbar" data-hot="frame">${bottom ? bar : ''}<div class="ph-tools"><span>‹</span><span>›</span><span>＋</span><span>▢</span><span>≡</span></div></div>
      </div>
    </div>`;
  },

  // Windows-Laptop: Taskleiste unten
  'laptop-taskbar': () => `
    <div class="scene laptop">
      <div class="screen desktop">
        <div class="wallpaper"></div>
        <div class="taskbar">
          <span class="start">⊞</span>
          <span class="tb" data-hot="folder">${ICONS.folder()}</span>
          <span class="tb" data-hot="tree">${ICONS.tree()}</span>
          <span class="tb" data-hot="waves">${ICONS.waves()}</span>
          <span class="tb" data-hot="mail">${ICONS.mail()}</span>
          <span class="tb" data-hot="calculator">${ICONS.calculator()}</span>
          <span class="clock">10:24</span>
        </div>
      </div>
      <div class="base"></div>
    </div>`,

  // iPhone-Home-Bildschirm
  'iphone-home': () => {
    const apps = [
      ['camera', 'Kamera'], ['calculator', 'Rechner'], ['mail', 'Mail'], ['chatapp', 'Chat'],
      ['folder', 'Dateien'], ['portal', 'VFO'], ['printer', 'Drucken'], ['usb', 'Stick'],
    ];
    return `
    <div class="scene phone">
      <div class="ph-screen home">
        <div class="ph-status light"><span>9:41</span><span>▮▮▮ ◔</span></div>
        <div class="home-grid">${apps.map(([i, l]) => `<span class="app" data-hot="${i}">${ICONS[i]()}<small>${l}</small></span>`).join('')}</div>
        <div class="dock">
          <span class="app" data-hot="tree">${ICONS.tree()}</span>
          <span class="app" data-hot="compass">${ICONS.compass()}</span>
          <span class="app" data-hot="chatapp2">${ICONS.chatapp()}</span>
          <span class="app" data-hot="camera2">${ICONS.camera()}</span>
        </div>
      </div>
    </div>`;
  },
};

export function scene(name, opts) {
  const fn = SCENES[name];
  return fn ? fn(opts) : `<p>Unbekannter Bildschirm: ${name}</p>`;
}
