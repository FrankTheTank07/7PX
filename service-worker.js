// Cleanup worker for the previous 7PX hub.
// The current page is a self-contained index.html and does not register a
// service worker. Existing clients that update to this file clear old caches,
// unregister, and reload once so they receive the new design.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      await Promise.all(
        clients.map((client) => client.navigate(client.url).catch(() => undefined))
      );
    })()
  );
});
