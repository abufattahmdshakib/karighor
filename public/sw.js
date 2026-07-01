self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (e) => {
  // Simple pass-through fetch handler satisfying installation requirements
  e.respondWith(
    fetch(e.request).catch(async () => {
      const cache = await caches.open("karigor-fallback");
      return cache.match(e.request);
    })
  );
});
