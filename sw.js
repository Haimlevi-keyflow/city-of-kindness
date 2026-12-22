// אור הלב™ service worker (v10.0 static entrance, game after Enter).
// Character models/clips are immutable: cache-first, so the second
// open is near-instant. The page itself is network-first so a new
// version is never stuck behind an old cache. Three.js (unpkg) is
// left to the browser HTTP cache: caching cross-origin module
// responses here can break module loading on the next open.
const CACHE = 'or-halev-v10.0';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys
      .filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const immutable = url.pathname.includes('/assets/') ||
    url.pathname.endsWith('.glb') ||
    url.pathname.endsWith('/game.js') ||
    url.pathname.endsWith('/family.js') ||
    url.pathname.endsWith('icon-192.png') ||
    url.pathname.endsWith('icon-512.png');
  if (immutable) {
    e.respondWith(caches.open(CACHE).then(async cache => {
      const hit = await cache.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res && (res.ok || res.type === 'opaque'))
        cache.put(e.request, res.clone());
      return res;
    }));
    return;
  }
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request)));
  }
});
