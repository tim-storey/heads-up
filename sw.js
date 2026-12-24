// Fresh files when online, saved copy when offline or on very slow wifi.
const CACHE = 'on-your-head-v1';
const FILES = ['./', 'index.html', 'styles.css', 'app.js', 'tilt.js', 'words.js',
  'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('on-your-head-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const fresh = fetch(e.request, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(e.request, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const slow = new Promise(r => setTimeout(r, 2500));
    const quick = await Promise.race([fresh.catch(() => null), slow]);
    return quick || (await caches.match(e.request, { ignoreSearch: true })) || fresh;
  })());
});
