/*
 * Kill switch for a service worker that an earlier version of venturelabs.team
 * registered in visitors' browsers. This site has no service worker of its own.
 * Browsers re-check this exact URL, so the old worker is replaced by this one,
 * which deletes every cache, unregisters itself and reloads the open tabs.
 * Keep the file for as long as old visitors may still come back.
 */
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach((client) => client.navigate(client.url));
    })()
  );
});

// Never answer from a cache: every request goes to the network.
self.addEventListener("fetch", () => {});
