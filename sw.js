// Offline cache. Bumping CACHE invalidates everything.
const CACHE = 'koine-v1';
const ASSETS = [
  "./css/app.css",
  "./data/alphabet.js",
  "./data/curriculum.js",
  "./data/paradigms.js",
  "./data/reader.js",
  "./data/sec.js",
  "./data/units/u0.js",
  "./data/units/u1.js",
  "./data/units/u2.js",
  "./data/units/u3.js",
  "./data/units/u4.js",
  "./data/units/u5.js",
  "./data/units/u6.js",
  "./data/units/u7.js",
  "./data/vocab.js",
  "./icons/favicon-32.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./index.html",
  "./js/app.js",
  "./js/drills.js",
  "./js/icons.js",
  "./js/pron.js",
  "./js/speech.js",
  "./js/md.js",
  "./js/screens.js",
  "./js/srs.js",
  "./js/store.js",
  "./js/ui.js",
  "./manifest.webmanifest",
  "./",
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.allSettled(ASSETS.map(a => c.add(a)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Stale-while-revalidate: the cached copy is served instantly, so the app is
// fully usable offline, while a fresh copy is fetched in the background and
// used on the next load. That keeps offline-first behaviour without the
// classic cache-first trap of never seeing an update again.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  e.respondWith((async () => {
    const cache  = await caches.open(CACHE);
    const cached = await cache.match(req, {ignoreSearch:true});

    const network = fetch(req).then(res => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);

    if (cached) return cached;

    const res = await network;
    if (res) return res;
    if (req.mode === 'navigate') {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    return new Response('offline', {status: 503, statusText: 'offline'});
  })());
});
