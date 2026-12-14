// Primero la red (para ver siempre la última versión); sin señal, la copia guardada
const CACHE = 'agenda-v2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const copia = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copia))); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }))
  );
});
