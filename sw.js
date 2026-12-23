// Lets the page open with no signal, using the last copy the phone saw.
const C = 'ctcal-1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), page = e.request.mode === 'navigate', font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || !(page || font)) return;
  const put = r => { const c = r.clone(); if (r.ok || r.type === 'opaque') e.waitUntil(caches.open(C).then(x => x.put(page ? './' : e.request, c))); return r; };
  e.respondWith(font ? caches.match(e.request).then(r => r || fetch(e.request).then(put)) : fetch(e.request).then(put).catch(() => caches.match('./')));
});
