const CACHE_NAME = 'pwa-simple-v1';
const ASSETS = [
  './',
  './index.html',
  './offline.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.map(k => k !== CACHE_NAME && caches.delete(k))
  )));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith((async () => {
    try {
      const cached = await caches.match(e.request);
      if (cached) return cached;
      const res = await fetch(e.request);
      return res;
    } catch (err) {
      if (e.request.mode === 'navigate') {
        return caches.match('./offline.html');
      }
    }
  })());
});