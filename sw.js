const C = 'magma-pos-14';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'StarWebPrintBuilder.js', 'StarWebPrintTrader.js', 'firebase-app.js', 'firebase-auth.js', 'firebase-firestore-lite.js', 'kitchen.html'])));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// 只處理本站檔案：有網路時抓最新版並更新快取；斷網時用快取。雲端資料請求不經過這裡。
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(C).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
