/* Daily Color — service worker.
 * Purpose: make the app installable (Chrome/Android's "Add to Home Screen" requires a
 * registered service worker) and let it load instantly / still work with a flaky connection,
 * since every recommendation is computed client-side from data already on the device.
 * This does NOT add push notifications — see the app's own notes for why that needs a
 * separate, deliberate decision (a third-party push service or your own scheduled backend).
 */
const CACHE_VERSION = 'daily-color-v17';
const CORE_ASSETS = [
  './',
  './index.html',
  './data/looks.js',
  './images/look01.jpg', './images/look02.jpg', './images/look03.jpg', './images/look04.jpg',
  './images/look05.jpg', './images/look06.jpg', './images/look07.jpg', './images/look08.jpg',
  './images/look09.jpg', './images/look10.jpg', './images/look11.jpg', './images/look12.jpg',
  './images/look13.jpg', './images/look14.jpg', './images/look15.jpg', './images/look16.jpg',
  './images/look17.jpg', './images/look18.jpg', './images/look19.jpg', './images/look20.jpg',
  './images/look21.jpg', './images/look22.jpg', './images/look23.jpg', './images/look24.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // App shell (index.html / this scope's root) and the outfit data: try the network first so a
  // change Ivy publishes (including newly added looks) shows up on the next visit, but fall back
  // to the cached copy when offline.
  const url = new URL(req.url);
  const isAppShell = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/data/looks.js');
  if (isAppShell) {
    event.respondWith(
      // cache:'no-cache' makes the browser revalidate with the server instead of answering
      // from its own HTTP cache, so a newly published looks.js is never served stale.
      fetch(req, { cache: 'no-cache' }).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then((res) => res || caches.match('./index.html')))
    );
    return;
  }

  // Everything else (images, data/looks.js, CDN libs): cache-first, refresh the cache in the
  // background when the network does answer, so images that never change load instantly.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
