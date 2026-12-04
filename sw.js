const CACHE = 'fc-v4';
const SHELL = [
  './',
  './index.html',
  './hsi.html',
  './gps.html',
  './baro.html',
  './pfd.html',
  './nav.html',
  './e6b.html',
  './log.html',
  './tests.html',
  './manifest.json',
  './src/probe.js',
  './src/app.js',
  './src/hsi.js',
  './src/gps.js',
  './src/baro.js',
  './src/pfd.js',
  './src/nav.js',
  './src/e6b.js',
  './src/log.js',
  './src/sw-register.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Önce önbellek; yoksa ağ ve sonucu önbelleğe yaz. Ağ de yoksa ana sayfaya düş.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Seyrüsefer sayfası her zaman ağdan gelsin; önbellekte eski kopya kalmasın.
  if (url.pathname.includes('/seyrusefer/')) return;
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
