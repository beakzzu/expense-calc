const CACHE_NAME = 'expense-calc-exact-icon6-v4-fullbleed-v6';
const FILES = [
  './', './index.html', './manifest.json?v=4',
  './app-icon-192.png', './app-icon-512.png', './apple-touch-icon.png',
  './favicon.ico', './favicon-16.png', './favicon-32.png', './favicon-48.png',
  './app-icon-refresh-180.png', './app-icon-refresh-192.png', './app-icon-refresh-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    }
    return response;
  })));
});
