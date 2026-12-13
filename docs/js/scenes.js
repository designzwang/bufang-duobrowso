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
  share: () => tile(`<path d="M24 26 L18 26 Q14 26 14 30 L14 50 Q14 54 18 54 L46 54 Q50 54 50 50 L50 30 Q50 26 46 26 L40 26" fill="none" stroke="#1e88e5" stroke-width="3.5" stroke-linecap="round"/><path d="M32 40 L32 10 M23 18 L32 9 L41 18" fill="none" stroke="#1e88e5" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`),
  sharedots: () => tile(`<path d="M42 18 L22 32 L42 46" fill="none" stroke="#3aa57a" stroke-width="3.5"/><circle cx="44" cy="17" r="7" fill="#3aa57a"/><circle cx="20" cy="32" r="7" fill="#3aa57a"/><circle cx="44" cy="47" r="7" fill="#3aa57a"/>`),
  cloud: () => tile(`<path d="M18 46 Q8 46 9 37 Q10 29 19 29 Q20 17 32 17 Q43 17 45 27 Q56 27 56 37 Q56 46 46 46Z" fill="#9fd0f5" stroke="#3a7ca5" stroke-width="2.5"/>`),
  cloudok: () => tile(`<path d="M18 46 Q8 46 9 37 Q10 29 19 29 Q20 17 32 17 Q43 17 45 27 Q56 27 56 37 Q56 46 46 46Z" fill="#9fd0f5" stroke="#3a7ca5" stroke-width="2.5"/><path d="M24 33 L30 39 L41 27" fill="none" stroke="#2e8b57" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
  cloudsync: () => tile(`<path d="M18 46 Q8 46 9 37 Q10 29 19 29 Q20 17 32 17 Q43 17 45 27 Q56 27 56 37 Q56 46 46 46Z" fill="#9fd0f5" stroke="#3a7ca5" stroke-width="2.5"/><path d="M24 32 Q26 25 33 26 L37 27 M37 22 L38 27 L33 29 M40 36 Q38 42 31 41 L27 40 M27 45 L26 40 L31 38" fill="none" stroke="#1d4f73" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`),
  clouderr: () => tile(`<path d="M18 46 Q8 46 9 37 Q10 29 19 29 Q20 17 32 17 Q43 17 45 27 Q56 27 56 37 Q56 46 46 46Z" fill="#9fd0f5" stroke="#3a7ca5" stroke-width="2.5"/><circle cx="32" cy="34" r="10" fill="#e74c3c"/><path d="M32 28 L32 35" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="39.5" r="2" fill="#fff"/>`),
  phone: () => tile(`<rect x="20" y="8" width="24" height="48" rx="6" fill="#2d2a32"/><rect x="23" y="13" width="18" height="36" rx="2" fill="#9fd0f5"/><circle cx="32" cy="52" r="2" fill="#888"/>`),
  laptop: () => tile(`<rect x="13" y="14" width="38" height="26" rx="3" fill="#2d2a32"/><rect x="16" y="17" width="32" height="20" fill="#9fd0f5"/><path d="M6 44 L58 44 L54 50 L10 50Z" fill="#a6a6ad"/>`),
  photos: () => tile(`${[0, 60, 120, 180, 240, 300].map((a, i) => `<ellipse cx="32" cy="20" rx="7" ry="12" fill="${['#f6b93b', '#e85d4a', '#c2416b', '#6c4a8c', '#1e88e5', '#3aa57a'][i]}" opacity=".85" transform="rotate(${a} 32 32)"/>`).join('')}`),
  download: () => tile(`<path d="M32 12 L32 38 M22 29 L32 39 L42 29" fill="none" stroke="#1e88e5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 40 L14 50 L50 50 L50 40" fill="none" stroke="#555" stroke-width="4" stroke-linecap="round"/>`),
  key: () => tile(`<circle cx="22" cy="26" r="10" fill="none" stroke="#c99a1c" stroke-width="5"/><path d="M29 33 L50 54 M42 46 L47 41 M46 50 L51 45" stroke="#c99a1c" stroke-width="5" stroke-linecap="round"/>`),
  lock: () => tile(`<path d="M22 30 L22 22 Q22 12 32 12 Q42 12 42 22 L42 30" fill="none" stroke="#555" stroke-width="5"/><rect x="16" y="28" width="32" height="24" rx="4" fill="#f6b93b"/><circle cx="32" cy="38" r="3" fill="#555"/><rect x="31" y="39" width="2" height="7" fill="#555"/>`),
  person: () => tile(`<circle cx="32" cy="24" r="9" fill="#6c4a8c"/><path d="M16 52 Q16 36 32 36 Q48 36 48 52Z" fill="#6c4a8c"/>`),
  people: () => tile(`<circle cx="23" cy="26" r="7" fill="#3a7ca5"/><path d="M11 50 Q11 36 23 36 Q35 36 35 50Z" fill="#3a7ca5"/><circle cx="41" cy="26" r="7" fill="#e67e22"/><path d="M29 50 Q29 36 41 36 Q53 36 53 50Z" fill="#e67e22"/>`),
  team: () => tile(`<circle cx="18" cy="28" r="6" fill="#3a7ca5"/><circle cx="32" cy="23" r="7" fill="#6c4a8c"/><circle cx="46" cy="28" r="6" fill="#e67e22"/><path d="M8 50 Q8 38 18 38 Q26 38 26 46 M22 50 Q22 34 32 34 Q42 34 42 50Z M38 46 Q38 38 46 38 Q56 38 56 50" fill="#6c4a8c" stroke="#6c4a8c" stroke-width="1"/><rect x="8" y="49" width="48" height="4" rx="2" fill="#6c4a8c"/>`),
  building: () => tile(`<rect x="14" y="16" width="36" height="38" fill="#8a8f98"/><path d="M10 18 L32 8 L54 18Z" fill="#6c4a8c"/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${19 + c * 10}" y="${22 + r * 9}" width="6" height="5" fill="#fff"/>`).join('')).join('')}<rect x="28" y="44" width="8" height="10" fill="#5a3d1e"/>`),
  globe: () => tile(`<circle cx="32" cy="32" r="20" fill="#9fd0f5" stroke="#1e88e5" stroke-width="3"/><ellipse cx="32" cy="32" rx="9" ry="20" fill="none" stroke="#1e88e5" stroke-width="2.5"/><path d="M12 32 L52 32 M16 22 L48 22 M16 42 L48 42" stroke="#1e88e5" stroke-width="2.5"/>`),
  forum: () => tile(`<rect x="10" y="12" width="44" height="10" rx="3" fill="#6c4a8c"/><rect x="10" y="26" width="44" height="8" rx="3" fill="#ece3f4" stroke="#6c4a8c" stroke-width="1.5"/><rect x="16" y="37" width="38" height="7" rx="3" fill="#ece3f4" stroke="#6c4a8c" stroke-width="1.5"/><rect x="16" y="47" width="38" height="7" rx="3" fill="#ece3f4" stroke="#6c4a8c" stroke-width="1.5"/>`),
  board: () => tile(`${[0, 1, 2].map((c) => `<rect x="${9 + c * 16}" y="12" width="14" height="42" rx="3" fill="#f6ead2"/>`).join('')}<rect x="11" y="16" width="10" height="8" rx="1.5" fill="#f6b93b"/><rect x="11" y="27" width="10" height="8" rx="1.5" fill="#f6b93b"/><rect x="27" y="16" width="10" height="8" rx="1.5" fill="#1e88e5"/><rect x="43" y="16" width="10" height="8" rx="1.5" fill="#3aa57a"/><rect x="43" y="27" width="10" height="8" rx="1.5" fill="#3aa57a"/><rect x="43" y="38" width="10" height="8" rx="1.5" fill="#3aa57a"/>`),
  calendar: () => tile(`<rect x="10" y="14" width="44" height="40" rx="5" fill="#fff" stroke="#555" stroke-width="2.5"/><rect x="10" y="14" width="44" height="11" rx="5" fill="#e85d4a"/><path d="M20 10 L20 18 M44 10 L44 18" stroke="#555" stroke-width="3.5" stroke-linecap="round"/>${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${15 + c * 9.5}" y="${29 + r * 8}" width="6" height="5" rx="1" fill="${r === 1 && c === 2 ? '#3aa57a' : '#ddd'}"/>`).join('')).join('')}`),
  history: () => tile(`<path d="M16 32 A16 16 0 1 0 21 20" fill="none" stroke="#6c4a8c" stroke-width="4" stroke-linecap="round"/><path d="M14 14 L21 20 L13 24" fill="none" stroke="#6c4a8c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 22 L32 33 L40 38" fill="none" stroke="#2d2a32" stroke-width="3.5" stroke-linecap="round"/>`),
  comment: () => tile(`<path d="M12 16 L52 16 L52 42 L28 42 L18 52 L20 42 L12 42Z" fill="#f9cb55" stroke="#c99a1c" stroke-width="2" stroke-linejoin="round"/><path d="M19 25 L45 25 M19 33 L38 33" stroke="#8a6a12" stroke-width="2.8" stroke-linecap="round"/>`),
  bell: () => tile(`<path d="M18 44 Q22 40 22 30 Q22 16 32 16 Q42 16 42 30 Q42 40 46 44Z" fill="#f6b93b" stroke="#c99a1c" stroke-width="2"/><circle cx="32" cy="49" r="4" fill="#c99a1c"/><circle cx="45" cy="18" r="6" fill="#e74c3c"/>`),
  appstore: () => tile(`<rect x="6" y="6" width="52" height="52" rx="13" fill="#1e88e5"/><path d="M24 44 L36 20 M40 44 L28 20 M18 38 L46 38" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),
  beer: () => tile(`<rect x="16" y="20" width="26" height="34" rx="3" fill="#f6b93b"/><path d="M42 26 Q52 26 52 34 Q52 42 42 42" fill="none" stroke="#c99a1c" stroke-width="4"/><path d="M14 22 Q14 12 22 14 Q26 8 32 12 Q40 9 43 16 Q46 22 42 22Z" fill="#fff" stroke="#ddd" stroke-width="1.5"/>`),
  pencil: () => tile(`<path d="M16 48 L20 36 L42 14 L50 22 L28 44Z" fill="#f6b93b" stroke="#555" stroke-width="2" stroke-linejoin="round"/><path d="M16 48 L20 36 L28 44Z" fill="#f2c9a0"/><path d="M38 18 L46 26" stroke="#555" stroke-width="2"/>`),
  eye: () => tile(`<path d="M8 32 Q32 8 56 32 Q32 56 8 32Z" fill="#fff" stroke="#555" stroke-width="3"/><circle cx="32" cy="32" r="9" fill="#3a7ca5"/><circle cx="32" cy="32" r="4" fill="#2d2a32"/>`),
};

export function icon(name) {
  return (ICONS[name] || ICONS.folder)();
}

// --- Mini-Bildschirme ---------------------------------------------------------
// Bereiche mit data-hot="…" sind antippbar. Welche davon in einer Aufgabe zählen,
// steht in der Aufgabe unter "hots".

// Kopfzeile des erfundenen, produktneutralen VFO-Portals
const portalBar = (active = '') => `
  <div class="pt-bar"><span class="pt-logo">${ICONS.portal()}</span><b>VFO-Portal</b>
    <span class="pt-nav">${['Start', 'Dateien', 'Chat', 'Aufgaben', 'Einsatzplan'].map((n) => `<span class="${n === active ? 'on' : ''}">${n}</span>`).join('')}</span></div>`;

function portalPage(o) {
  return `${portalBar('Start')}
    <div class="pt-home">
      <p class="pt-hello">Hallo! Schön, dass Du da bist.</p>
      <div class="pt-tiles">
        <span data-hot="files">${ICONS.folder()}<small>Dateien</small></span>
        <span data-hot="chat">${ICONS.chatapp()}<small>Chat</small></span>
        <span data-hot="tasks">${ICONS.board()}<small>Aufgaben</small></span>
        <span data-hot="plan">${ICONS.calendar()}<small>Einsatzplan</small></span>
      </div>
    </div>`;
}

const phoneFrame = (inner, cls = '') => `
  <div class="scene phone"><div class="ph-screen ${cls}">
    <div class="ph-status${cls.includes('dark') ? ' light' : ''}"><span>9:41</span><span>▮▮▮ ◔</span></div>${inner}</div></div>`;

const laptopFrame = (url, inner) => `
  <div class="scene laptop"><div class="screen"><div class="win">
    <div class="chrome"><div class="tabs"><span class="tab">${ICONS.tree()}<span>VFO-Portal</span><b>×</b></span><span class="newtab">+</span><span class="winbtns">–&nbsp;&nbsp;☐&nbsp;&nbsp;×</span></div>
      <div class="addr-row"><span class="nav">←&nbsp; →&nbsp; ⟳</span><div class="addr"><span class="lock">🔒</span> ${url}</div><span class="menu">⋮</span></div></div>
    <div class="page portal-page">${inner}</div></div></div><div class="base"></div></div>`;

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
          ${o.page === 'portal' ? `<div class="page portal-page" data-hot="page">${portalPage(o)}</div>` : `<div class="page" data-hot="page">
            <div class="ddg"><span class="ddg-dot"></span><span class="ddg-word">DuckDuckGo</span></div>
            <div class="page-search" data-hot="pagesearch">Suchen …<span class="mag">⌕</span></div>
            <div class="page-hint">Die Auskunft: hier fragt man nach etwas.</div>
          </div>`}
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
        ${o.page === 'portal' ? `<div class="ph-page portal-page" data-hot="page">${portalPage(o)}</div>` : `<div class="ph-page" data-hot="page">
          <div class="eco">${ICONS.tree()}<span>Ecosia-Suche</span></div>
          <div class="page-search" data-hot="pagesearch">Suchen …<span class="mag">⌕</span></div>
          <div class="page-hint">Die Auskunft: hier fragt man nach etwas.</div>
        </div>`}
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
// iPhone: ein Foto ist offen, unten die Werkzeugleiste
  'iphone-photo': () => phoneFrame(`
    <div class="ph-photo-top"><span>‹ Fotos</span><span data-hot="edit">Bearbeiten</span></div>
    <div class="ph-photo"><svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#9fd0f5"/><circle cx="160" cy="34" r="16" fill="#f6b93b"/>
      <path d="M0 120 Q50 80 100 112 Q150 82 200 110 L200 150 L0 150Z" fill="#3aa57a"/><rect x="60" y="86" width="60" height="28" fill="#fff" stroke="#2d2a32" stroke-width="2"/>
      <path d="M56 88 L90 66 L124 88Z" fill="#e85d4a"/><text x="90" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#6c4a8c" font-family="system-ui">VFO</text></svg>
      <small>Sommerfest-Zelt.jpg</small></div>
    <div class="ph-photo-bar">
      <span data-hot="share">${ICONS.share()}</span><span data-hot="fav">♡</span><span data-hot="info">ⓘ</span><span data-hot="trash">🗑</span>
    </div>`, 'dark'),

  // iPhone: das Teilen-Menü (Brösels Zielauswahl)
  'iphone-sharesheet': () => phoneFrame(`
    <div class="ph-dim"></div>
    <div class="sheet">
      <div class="sheet-head"><span class="sheet-thumb">🖼️</span><div><b>Sommerfest-Zelt.jpg</b><small>Foto · 2,4 MB</small></div><span class="sheet-x">×</span></div>
      <div class="sheet-row people">
        <span data-hot="person"><span class="av" style="background:#e9e3f0">K</span><small>Kevin</small></span>
        <span data-hot="person"><span class="av" style="background:#fde4e0">C</span><small>Chantal</small></span>
      </div>
      <div class="sheet-row apps">
        <span data-hot="mail">${ICONS.mail()}<small>Mail</small></span>
        <span data-hot="chat">${ICONS.chatapp()}<small>Chat</small></span>
        <span data-hot="portal">${ICONS.portal()}<small>VFO</small></span>
        <span data-hot="more"><span class="more">···</span><small>Mehr</small></span>
      </div>
      <div class="sheet-list">
        <span data-hot="copy">Kopieren <i>⧉</i></span>
        <span data-hot="files">In „Dateien“ sichern <i>📁</i></span>
        <span data-hot="print">Drucken <i>🖨</i></span>
      </div>
    </div>`, 'dimmed'),

  // Windows-Laptop: Datei-Fenster mit Speicherorten links und Wolken-Symbolen
  'laptop-files': (o = {}) => {
    const files = o.files || [
      ['Einladung.docx', 'cloudok', 'ok'], ['Getränkeliste.xlsx', 'cloudsync', 'sync'],
      ['Zeltplan.pdf', 'clouderr', 'err'], ['Fotos-2025.zip', 'cloud', 'only'],
    ];
    return `
    <div class="scene laptop"><div class="screen"><div class="win explorer">
      <div class="ex-title">${ICONS.folder()}<span>${o.title || 'Wolke (Cloud) › Sommerfest'}</span><span class="winbtns">–&nbsp;&nbsp;☐&nbsp;&nbsp;×</span></div>
      <div class="exp-body">
        <div class="ex-side">
          <span data-hot="desktop">🖥️ Desktop</span>
          <span data-hot="downloads">⬇️ Downloads</span>
          <span data-hot="documents">📄 Dokumente</span>
          <span data-hot="pictures">🖼️ Bilder</span>
          <span data-hot="cloud" class="${o.title ? '' : 'on'}">☁️ Wolke (Cloud)</span>
          <span data-hot="pc">💻 Dieser PC</span>
        </div>
        <div class="ex-files">
          <div class="ex-head"><span>Name</span><span>Status</span></div>
          ${files.map(([n, ic, h]) => `<div class="ex-file" data-hot="${h}"><span>📄 ${n}</span><span class="st">${ICONS[ic]()}</span></div>`).join('')}
        </div>
      </div></div></div><div class="base"></div></div>`;
  },

  // Gemeinsames Dokument im Portal, mit Cursorn der Kollegen
  'portal-doc': () => laptopFrame('portal.vfo-ev.example/dateien/sommerfest', `
    ${portalBar('Dateien')}
    <div class="doc-tools">
      <b>📄 Ablaufplan Sommerfest</b>
      <span class="doc-btns">
        <span data-hot="comment">${ICONS.comment()}<small>Kommentar</small></span>
        <span data-hot="history">${ICONS.history()}<small>Verlauf</small></span>
        <span data-hot="share">${ICONS.people()}<small>Teilen</small></span>
        <span data-hot="download">${ICONS.download()}<small>Herunterladen</small></span>
      </span>
    </div>
    <div class="doc-paper">
      <p><b>14:00</b> Aufbau Zelt<span class="cur" data-hot="cursor" style="--c:#e67e22"><i>Günther</i></span></p>
      <p><b>15:00</b> Begrüßung durch den Vorstand</p>
      <p><b>15:30</b> Kuchenbuffet<span class="cur" style="--c:#3a7ca5"><i>Hedwig</i></span></p>
      <p><b>18:00</b> Grillen<span class="cur" style="--c:#c2416b"><i>Kevin</i></span></p>
      <p class="you"><b>20:00</b> Tanz<span class="cur" style="--c:#6c4a8c"><i>Du</i></span></p>
    </div>`),

  // Aufgaben-Board im Portal mit Formular für eine neue Aufgabe
  'portal-board': () => laptopFrame('portal.vfo-ev.example/aufgaben', `
    ${portalBar('Aufgaben')}
    <div class="board-wrap">
      <div class="board">
        <div class="col"><h5>Offen</h5><span class="card">Bierwagen bestellen</span><span class="card">Plakate drucken</span></div>
        <div class="col"><h5>In Arbeit</h5><span class="card">Kuchenliste <i>Hedwig</i></span></div>
        <div class="col"><h5>Erledigt</h5><span class="card done">Zelt reservieren <i>Rita</i></span></div>
      </div>
      <div class="task-form">
        <h5>Neue Aufgabe</h5>
        <label>Titel<span class="field" data-hot="title">Grillkohle besorgen</span></label>
        <label>Zuständig<span class="field" data-hot="assignee">Person wählen ▾</span></label>
        <label>Fällig am<span class="field" data-hot="due">📅 Datum wählen</span></label>
        <span class="save" data-hot="save">Speichern</span>
      </div>
    </div>`),

  // Einsatzplan im Portal (wer hat wann Dienst?)
  'portal-plan': () => {
    const rows = [['Aufbau', 'Günther', 'Rita'], ['Kuchen', 'Hedwig', '–'], ['Grill', '–', 'Kevin, Du'], ['Getränke', 'Chantal', 'Bernd'], ['Abbau', 'Alle', 'Alle']];
    return laptopFrame('portal.vfo-ev.example/einsatzplan', `
    ${portalBar('Einsatzplan')}
    <div class="plan">
      <h5>Einsatzplan Sommerfest · Samstag</h5>
      <div class="plan-grid"><b>Dienst</b><b>14–18 Uhr</b><b>18–22 Uhr</b>
        ${rows.map(([d, a, b]) => `<span class="pd">${d}</span><span data-hot="${d.toLowerCase()}-1">${a}</span><span data-hot="${d.toLowerCase()}-2">${b}</span>`).join('')}
      </div>
    </div>`);
  },

  // Teilen-Dialog im Portal: Wer darf rein, und was darf er?
  'portal-sharedialog': () => laptopFrame('portal.vfo-ev.example/dateien', `
    ${portalBar('Dateien')}
    <div class="share-dlg">
      <h5>${ICONS.key()} Ordner „Einladungsliste“ teilen</h5>
      <div class="sd-add" data-hot="invite">Person oder Gruppe hinzufügen …</div>
      <div class="sd-row"><span>👥 Orga-Team</span><span class="perm" data-hot="perm-team">Darf bearbeiten ▾</span></div>
      <div class="sd-row"><span>🙂 Bernd</span><span class="perm" data-hot="perm-bernd">Darf lesen ▾</span></div>
      <div class="sd-link" data-hot="link">🔗 Link: <b>Nur eingeladene Personen</b> ▾</div>
      <div class="sd-btns"><span data-hot="cancel">Abbrechen</span><span class="save" data-hot="done">Fertig</span></div>
    </div>`),
};

export function scene(name, opts) {
  const fn = SCENES[name];
  return fn ? fn(opts) : `<p>Unbekannter Bildschirm: ${name}</p>`;
}
