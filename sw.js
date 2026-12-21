const C = 'magma-pos-5';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'StarWebPrintBuilder.js', 'StarWebPrintTrader.js'])));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// 有網路時抓最新版並更新快取；斷網時用快取
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(C).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
