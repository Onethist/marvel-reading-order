/* Service worker: keeps the two pages available offline.
   Pages go network-first with a cache fallback; other same-origin files use stale-while-revalidate.
   Everything cross-origin (the Marvel Metadata API, fonts, covers) is left to the network. */
const CACHE = 'mro-v1';
const SHELL = ['./', 'index.html', 'explorer.html', 'favicon.svg', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('mro-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Pages: network first so a new deploy shows up on the next visit, with the cache as the offline fallback.
  // explorer.html?creator=123 and index.html#share=... share one cached copy.
  if (req.mode === 'navigate') {
    const key = new Request(url.origin + url.pathname);
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      // 'no-cache' revalidates with the server (cheap 304) instead of trusting the browser's 10 minute HTTP cache, so a new deploy shows up on the next load.
      const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res && res.ok) cache.put(key, res.clone()); return res; }).catch(() => null);
      e.waitUntil(net);
      const res = await Promise.race([net, new Promise(r => setTimeout(() => r(null), 4000))]);
      if (res) return res;
      return (await cache.match(key)) || (await net) || (await cache.match('index.html')) || Response.error();
    })());
    return;
  }

  // Icons, manifest and other same-origin files: serve from cache, refresh in the background.
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    const refresh = fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    e.waitUntil(refresh);
    return hit || (await refresh) || Response.error();
  })());
});
