// Hanya menyimpan kerangka aplikasi. Data Apps Script selalu diambil langsung dari server.
const CACHE = 'nazhifa-v5';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'logo.png', 'logo-gelap.png', 'judul.woff2', 'teks.woff2', 'teks-tebal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('nazhifa-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(async () =>
    (await caches.match(e.request, { ignoreSearch: true })) ||
    (e.request.mode === 'navigate' ? await caches.match('./') : null) || Response.error()));
});
