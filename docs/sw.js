// Service Worker: lädt immer zuerst frisch aus dem Netz und legt eine Kopie ab.
// Ohne Netz kommt die abgelegte Kopie. So gibt es nach einem Update keine alten Stände.
const CACHE = 'duobrowso-v2';
const CORE = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest',
  'js/app.js', 'js/characters.js', 'js/exercises.js', 'js/scenes.js', 'js/sound.js', 'js/store.js',
  'lessons/index.json', ...['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12'].map((l) => `lessons/${l}.json`),
  'icons/icon.svg', 'icons/icon-192.png', 'spickzettel.html',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
