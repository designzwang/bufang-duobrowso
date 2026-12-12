// Die Figuren des VFO als SVG. Jede Figur hat eine Jubel-Animation (CSS-Klasse .cheer)
// und ein Geräusch (siehe sound.js).

const eye = (x, y, r = 8) => `
  <g class="eye">
    <circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#2d2a32" stroke-width="2"/>
    <circle class="pupil" cx="${x + 1}" cy="${y + 1}" r="${r * 0.5}" fill="#2d2a32"/>
    <circle cx="${x + 2.5}" cy="${y - 2}" r="${r * 0.18}" fill="#fff"/>
  </g>`;

const smile = (x, y, w = 14) =>
  `<path d="M${x - w / 2} ${y} Q${x} ${y + w * 0.6} ${x + w / 2} ${y}" fill="none" stroke="#2d2a32" stroke-width="3" stroke-linecap="round"/>`;

const cheeks = (x1, x2, y) =>
  `<circle cx="${x1}" cy="${y}" r="4.5" fill="#f28b82" opacity=".55"/><circle cx="${x2}" cy="${y}" r="4.5" fill="#f28b82" opacity=".55"/>`;

const heart = (cls, color = '#e85d4a') =>
  `<path class="${cls}" d="M0 -3 C -6 -12 -16 -4 -8 4 L0 11 L8 4 C16 -4 6 -12 0 -3Z" fill="${color}"/>`;

const shadow = `<ellipse cx="60" cy="134" rx="36" ry="5" fill="#2d2a32" opacity=".12"/>`;

export const CHARACTERS = {
  ordi: {
    name: 'Ordi',
    role: 'Dein Begleiter',
    sound: 'flapp',
    svg: () => `
      ${shadow}
      <g class="ordi-arms" stroke="#c9845a" stroke-width="4" fill="none" stroke-linecap="round">
        <path class="arm-l" d="M24 80 Q8 84 10 100"/><path class="arm-r" d="M94 80 Q112 76 110 60"/>
      </g>
      <circle cx="10" cy="102" r="5" fill="#c9845a"/><circle cx="110" cy="58" r="5" fill="#c9845a"/>
      <rect x="20" y="16" width="80" height="112" rx="9" fill="#2f5aa8"/>
      <rect x="26" y="20" width="70" height="104" rx="4" fill="#fffaf0"/>
      <g class="conf">
        <rect class="c1" x="55" y="50" width="9" height="11" fill="#f6b93b"/>
        <rect class="c2" x="58" y="56" width="9" height="11" fill="#e85d4a"/>
        <rect class="c3" x="52" y="60" width="9" height="11" fill="#3aa57a"/>
        <rect class="c4" x="60" y="48" width="9" height="11" fill="#fffaf0" stroke="#bbb"/>
      </g>
      <g class="ordi-cover">
        <rect x="20" y="16" width="74" height="112" rx="9" fill="#4a86e8" stroke="#2f5aa8" stroke-width="2"/>
        <rect x="38" y="28" width="38" height="20" rx="3" fill="#fffaf0"/>
        <text x="57" y="43" text-anchor="middle" font-size="12" font-weight="800" fill="#2f5aa8" font-family="system-ui">VFO</text>
        ${eye(45, 70, 9)}${eye(70, 70, 9)}
        ${cheeks(38, 77, 84)}
        ${smile(57, 86, 16)}
        <circle cx="57" cy="110" r="7" fill="#2f5aa8"/><circle cx="57" cy="110" r="3.5" fill="#fffaf0"/>
      </g>`,
  },

  paul: {
    name: 'Pförtner Paul',
    role: 'Empfang am Eingang',
    sound: 'dingdong',
    svg: () => `
      ${shadow}
      <path d="M22 132 Q20 76 60 74 Q100 76 98 132Z" fill="#2f3e6e"/>
      <circle cx="60" cy="96" r="3" fill="#f6b93b"/><circle cx="60" cy="110" r="3" fill="#f6b93b"/><circle cx="60" cy="124" r="3" fill="#f6b93b"/>
      <circle cx="60" cy="54" r="28" fill="#f2c9a0"/>
      ${eye(49, 52, 7)}${eye(71, 52, 7)}
      ${cheeks(43, 77, 63)}
      <path d="M44 68 Q52 62 60 67 Q68 62 76 68 Q68 72 60 69 Q52 72 44 68Z" fill="#7a4b2a"/>
      ${smile(60, 74, 10)}
      <g class="paul-hat">
        <path d="M30 34 Q60 6 90 34Z" fill="#2f3e6e"/>
        <rect x="32" y="30" width="56" height="8" rx="2" fill="#f6b93b"/>
        <path d="M30 37 Q60 46 92 37 L94 41 Q60 52 28 41Z" fill="#1d2747"/>
        <circle cx="60" cy="22" r="3.5" fill="#f6b93b"/>
      </g>`,
  },

  bernd: {
    name: 'Dr. Bernd Anhängsel',
    role: 'Vorstand',
    sound: 'pling',
    svg: () => `
      ${shadow}
      <path d="M22 132 Q20 78 60 76 Q100 78 98 132Z" fill="#8a8f98"/>
      <path d="M52 78 L60 92 L68 78Z" fill="#fff"/>
      <path d="M57 86 L63 86 L66 116 L60 122 L54 116Z" fill="#c0392b"/>
      <circle cx="60" cy="54" r="28" fill="#f5d0b0"/>
      <path d="M34 46 Q36 22 60 24 Q84 22 86 46 Q80 34 60 34 Q40 34 34 46Z" fill="#b9b9b9"/>
      ${eye(49, 54, 7)}${eye(71, 54, 7)}
      <g fill="none" stroke="#2d2a32" stroke-width="2.5"><circle cx="49" cy="54" r="10"/><circle cx="71" cy="54" r="10"/><path d="M59 54 L61 54"/></g>
      ${cheeks(42, 78, 66)}
      ${smile(60, 70, 10)}
      <g class="bernd-cup">
        <path d="M80 104 L98 104 L96 124 L82 124Z" fill="#fffaf0" stroke="#2d2a32" stroke-width="2"/>
        <path d="M97 108 Q106 110 97 118" fill="none" stroke="#2d2a32" stroke-width="2.5"/>
        <text x="89" y="118" text-anchor="middle" font-size="8" font-weight="800" fill="#c0392b" font-family="system-ui">§</text>
        <path class="steam" d="M86 100 Q83 94 87 89 M92 100 Q89 94 93 89" fill="none" stroke="#bbb" stroke-width="2" stroke-linecap="round"/>
      </g>`,
  },

  kevin: {
    name: 'Kevin-Leander Wolke',
    role: 'Praktikant',
    sound: 'pffft',
    svg: () => `
      ${shadow}
      <path class="kevin-bag" d="M10 130 Q6 104 30 100 Q60 92 90 100 Q116 104 110 130Z" fill="#e8a33d"/>
      <g class="kevin-body">
        <path d="M30 120 Q28 78 60 76 Q92 78 90 120Z" fill="#7cb342"/>
        <path d="M44 100 Q44 92 52 92 Q54 86 61 87 Q68 86 70 93 Q78 93 77 100Z" fill="#fff"/>
        <circle cx="60" cy="54" r="26" fill="#f0c29b"/>
        <path d="M34 50 Q30 26 52 26 Q50 20 62 22 Q66 16 74 24 Q90 24 86 48 Q80 36 72 40 Q66 32 58 38 Q48 32 42 42Z" fill="#6b4226"/>
        ${eye(50, 56, 7)}${eye(70, 56, 7)}
        ${cheeks(43, 77, 66)}
        <path d="M52 70 Q60 78 68 70" fill="#2d2a32"/>
      </g>`,
  },

  chantal: {
    name: 'Chantal Plauderkanal',
    role: 'Mitglieder-Betreuung',
    sound: 'bloop',
    svg: () => `
      ${shadow}
      <path d="M24 132 Q22 80 60 78 Q98 80 96 132Z" fill="#d65db1"/>
      <circle cx="60" cy="20" r="14" fill="#f6b93b"/>
      <path d="M32 54 Q30 26 60 26 Q90 26 88 54 L88 70 Q84 58 80 52 L40 52 Q36 58 32 70Z" fill="#f6b93b"/>
      <circle cx="60" cy="56" r="25" fill="#f5d0b0"/>
      <path d="M36 48 Q48 30 84 46 Q66 40 36 48Z" fill="#f6b93b"/>
      ${eye(50, 58, 7)}${eye(70, 58, 7)}
      <path d="M43 49 L46 51 M77 49 L74 51" stroke="#2d2a32" stroke-width="2"/>
      ${cheeks(43, 77, 68)}
      ${smile(60, 71, 10)}
      <g class="chantal-phone"><rect x="82" y="96" width="16" height="26" rx="3" fill="#2d2a32"/><rect x="84" y="99" width="12" height="18" rx="1" fill="#8fd3ff"/></g>
      <g class="hearts">
        <g transform="translate(92 86)">${heart('h1')}</g>
        <g transform="translate(80 80)">${heart('h2', '#d65db1')}</g>
        <g transform="translate(100 78)">${heart('h3', '#f28b82')}</g>
      </g>`,
  },

  hedwig: {
    name: 'Hedwig Krawuttke',
    role: 'Archivarin seit 1987',
    sound: 'bonk',
    svg: () => `
      ${shadow}
      <path d="M24 132 Q22 80 60 78 Q98 80 96 132Z" fill="#6c4a8c"/>
      <path d="M50 80 L60 92 L70 80" fill="none" stroke="#fffaf0" stroke-width="4"/>
      <circle cx="60" cy="18" r="12" fill="#cfcfcf"/>
      <circle cx="60" cy="54" r="27" fill="#f2c9a0"/>
      <path d="M33 52 Q32 26 60 26 Q88 26 87 52 Q80 34 60 36 Q40 34 33 52Z" fill="#cfcfcf"/>
      ${eye(49, 56, 7)}${eye(71, 56, 7)}
      <g fill="none" stroke="#a0522d" stroke-width="2.5"><rect x="40" y="48" width="18" height="14" rx="5"/><rect x="62" y="48" width="18" height="14" rx="5"/><path d="M58 54 L62 54"/></g>
      <path d="M40 60 Q32 80 44 86 M80 60 Q88 80 76 86" fill="none" stroke="#a0522d" stroke-width="1.2"/>
      ${cheeks(42, 78, 68)}
      ${smile(60, 72, 10)}
      <g class="hedwig-stamp">
        <rect x="88" y="88" width="8" height="18" rx="3" fill="#a0522d"/>
        <rect x="82" y="104" width="20" height="8" rx="2" fill="#2d2a32"/>
      </g>
      <g class="stamp-mark"><rect x="64" y="112" width="44" height="14" rx="2" fill="none" stroke="#c0392b" stroke-width="2.5" transform="rotate(-8 86 119)"/>
        <text x="86" y="123" text-anchor="middle" font-size="9" font-weight="900" fill="#c0392b" font-family="system-ui" transform="rotate(-8 86 119)">ERLEDIGT</text></g>`,
  },

  broesel: {
    name: 'Brösel',
    role: 'Vereins-Briefträger',
    sound: 'fump',
    svg: () => `
      ${shadow}
      <path d="M30 108 Q4 112 2 92 Q14 104 34 96Z" fill="#5aa85e"/>
      <g fill="#f6b93b"><path d="M40 70 L44 58 L50 70Z"/><path d="M34 84 L34 72 L42 82Z"/><path d="M56 40 L62 28 L66 40Z"/><path d="M68 34 L76 24 L78 38Z"/></g>
      <path d="M28 128 Q22 80 50 70 Q56 50 64 40 Q72 28 88 32 Q110 38 104 60 Q100 74 84 74 Q90 100 84 128Z" fill="#6cc070"/>
      <path d="M44 124 Q42 92 62 84 Q80 92 78 124Z" fill="#c8e6a0"/>
      <rect x="34" y="122" width="14" height="10" rx="5" fill="#5aa85e"/><rect x="66" y="122" width="14" height="10" rx="5" fill="#5aa85e"/>
      ${eye(80, 48, 8)}
      <circle cx="96" cy="58" r="2" fill="#2d2a32"/>
      <path d="M84 64 Q92 70 100 62" fill="none" stroke="#2d2a32" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="74" cy="62" r="4.5" fill="#f28b82" opacity=".6"/>
      <path d="M70 86 Q78 84 80 92" fill="none" stroke="#5aa85e" stroke-width="5" stroke-linecap="round"/>
      <path d="M66 76 L50 100" stroke="#8b5a2b" stroke-width="5" stroke-linecap="round"/>
      <g class="broesel-bag">
        <rect x="34" y="96" width="30" height="22" rx="4" fill="#b5651d"/>
        <path d="M34 100 L49 108 L64 100" fill="none" stroke="#8b5a2b" stroke-width="2"/>
        <rect x="40" y="90" width="18" height="10" fill="#fffaf0" stroke="#bbb" transform="rotate(-6 49 95)"/>
        <circle cx="49" cy="112" r="2.5" fill="#f6b93b"/>
      </g>
      <g class="flames">
        <g class="fl fl1"><g transform="translate(110 54)">${heart('', 'url(#flameGrad)')}</g></g>
        <g class="fl fl2"><g transform="translate(110 54)">${heart('', 'url(#flameGrad)')}</g></g>
        <g class="fl fl3"><g transform="translate(110 54)">${heart('', 'url(#flameGrad)')}</g></g>
      </g>`,
    defs: `<linearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e85d4a"/><stop offset=".55" stop-color="#f39c12"/><stop offset="1" stop-color="#f9e04b"/></linearGradient>`,
  },

  rita: {
    name: 'Rita Schlüsselbund',
    role: 'Hausmeisterin',
    sound: 'klingeling',
    svg: () => `
      ${shadow}
      <path d="M24 132 Q22 80 60 78 Q98 80 96 132Z" fill="#3a7ca5"/>
      <rect x="40" y="96" width="40" height="36" fill="#2c5f80"/>
      <circle cx="60" cy="54" r="26" fill="#d9a57a"/>
      <path d="M34 54 Q30 24 60 26 Q92 24 86 54 Q84 40 76 36 Q60 44 42 38 Q36 44 34 54Z" fill="#c0392b"/>
      <path d="M34 40 Q60 30 86 40 L86 44 Q60 36 34 44Z" fill="#f6b93b"/>
      ${eye(50, 56, 7)}
      <g class="rita-wink">${eye(70, 56, 7)}</g>
      <path class="rita-wink-line" d="M63 57 Q70 52 77 57" stroke="#2d2a32" stroke-width="3" fill="none" opacity="0"/>
      ${cheeks(43, 77, 66)}
      ${smile(60, 70, 12)}
      <g class="rita-keys">
        <circle cx="96" cy="104" r="7" fill="none" stroke="#f6b93b" stroke-width="3"/>
        <path d="M96 111 L92 126 M96 111 L100 125 M96 111 L96 128" stroke="#bfa046" stroke-width="3" stroke-linecap="round"/>
      </g>`,
  },

  guenther: {
    name: 'Günther Zuständig',
    role: 'Einsatzleiter',
    sound: 'klickzack',
    svg: () => `
      ${shadow}
      <path d="M22 132 Q20 78 60 76 Q100 78 98 132Z" fill="#e67e22"/>
      <path d="M40 80 L46 132 M80 80 L74 132" stroke="#f1c40f" stroke-width="5"/>
      <circle cx="60" cy="54" r="27" fill="#f0c29b"/>
      <path d="M33 50 Q34 26 60 26 Q86 26 87 50Z" fill="#f1c40f"/>
      <rect x="30" y="46" width="60" height="6" rx="3" fill="#f39c12"/>
      ${eye(50, 60, 7)}${eye(70, 60, 7)}
      ${cheeks(43, 77, 70)}
      <path d="M52 72 Q60 80 68 72" fill="#2d2a32"/>
      <rect x="8" y="88" width="26" height="34" rx="3" fill="#fffaf0" stroke="#2d2a32" stroke-width="2"/>
      <rect x="14" y="96" width="8" height="8" fill="none" stroke="#2d2a32" stroke-width="1.5"/>
      <rect x="14" y="108" width="8" height="8" fill="none" stroke="#2d2a32" stroke-width="1.5"/>
      <path class="guenther-tick" d="M14 100 L18 104 L26 92" fill="none" stroke="#3aa57a" stroke-width="3" stroke-linecap="round"/>
      <g class="guenther-pen"><rect x="34" y="78" width="6" height="34" rx="2" fill="#3a7ca5" transform="rotate(30 37 95)"/></g>`,
  },
};

export function charSVG(id, extraClass = '') {
  const c = CHARACTERS[id] || CHARACTERS.ordi;
  return `<svg class="char char-${id} ${extraClass}" viewBox="0 0 120 140" role="img" aria-label="${c.name}">
    ${c.defs ? `<defs>${c.defs}</defs>` : ''}${c.svg()}</svg>`;
}

export function charName(id) {
  return (CHARACTERS[id] || CHARACTERS.ordi).name;
}

export function charSound(id) {
  return (CHARACTERS[id] || CHARACTERS.ordi).sound;
}

// Lässt eine bereits gezeigte Figur jubeln (Animation neu starten).
export function cheer(svgEl) {
  if (!svgEl) return;
  svgEl.classList.remove('cheer');
  void svgEl.getBoundingClientRect();
  svgEl.classList.add('cheer');
}
