/*
 * Rollback kill switch. Phones that installed v2 still run its service worker,
 * which serves the cached v2 app. When they check for updates they get this
 * file, which deletes the v2 cache, unregisters itself and reloads open tabs
 * so the v1 page is fetched fresh.
 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('jayram-2o-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: 'window' });
    windows.forEach((client) => client.navigate(client.url));
  })());
});
