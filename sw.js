const CACHE = 'jd-phoenix-pwa-v44';

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(['./manifest.json', './icon-phoenix.svg'])).catch(() => {})
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const isNav = req.mode === 'navigate' || (req.url && (req.url.endsWith('/') || req.url.includes('index.html')));
  if (isNav) {
    // Zawsze pobieraj najnowszą wersję index.html prosto z sieci (zero starego cache!)
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => caches.match(req)));
    return;
  }
  e.respondWith(fetch(req).catch(() => caches.match(req)));
});
