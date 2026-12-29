/* FV Pathway & Narrative Generator: offline cache for the app files only. No job data is stored. */
const CACHE = 'fv-pathway-v41';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/fv-path-192.png', './icons/fv-path-512.png', './icons/fv-path-maskable-512.png', './icons/fv-path-180.png', './icons/fv-path-32.png', './fonts/atkinson-hyperlegible-next.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k === 'fv-fonts' || (k.startsWith('fv-pathway-') && k !== CACHE)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Pages: network first, skipping the browser's 10-minute HTTP cache, so updates arrive the first time the app opens online; cached copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // App files: cache first.
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
});
