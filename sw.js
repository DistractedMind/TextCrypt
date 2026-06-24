const CACHE_NAME = 'crypto-cache-v1';
const ASSETS = [
  'index.html',
  'manifest.json'
  // If you embedded Argon2 directly into index.html, this is all you need!
];

// Install Event: Cache assets locally
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Intercept requests and serve from cache if offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});