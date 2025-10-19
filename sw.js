const CACHE = 'burrow-notes-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    ))
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Network-less: always prefer cache, fall back to network
  e.respondWith(
    caches.match(req).then(res => res || fetch(req))
  );
});
