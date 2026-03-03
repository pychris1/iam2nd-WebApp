const CACHE_NAME = 'iam2nd-v1';

// We do NOT hardcode files here anymore because Vite hashes them
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Strategy: Try the network, if it fails, try the cache
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});