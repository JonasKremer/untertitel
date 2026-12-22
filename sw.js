// Offline-Cache: Die App startet auch ohne Internet.
// Nach einer Änderung an der App die Versionsnummer erhöhen.
const V = 'untertitel-v25';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'wach.mp4', 'stille.m4a'];

self.addEventListener('install', e => {
  // cache:'reload' umgeht den Browser-Cache, sonst landet beim Update evtl. die alte Version im neuen Cache
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith('http')) return;
  // Audio/Video: Safari fragt in Teilstücken (Range) an, das regelt der Browser selbst besser.
  if (r.headers.has('range')) return;
  // Nur die App selbst und die Schrift cachen – nie Anfragen an OpenSubtitles o. Ä.
  const u = new URL(r.url);
  if (u.origin !== self.location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;

  // Die App-Seite: erst aus dem Netz (damit Updates sofort da sind), offline aus dem Cache.
  if (r.mode === 'navigate') {
    e.respondWith(
      // Über die URL statt das Navigations-Request: manche Safari-Versionen lehnen das Request mit Zusatzoptionen ab
      fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
        // Kopie sofort anlegen: nach dem Zurückgeben ist der Inhalt schon verbraucht
        if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(V).then(c => c.put('./', copy))); }
        return res;
      }).catch(() => caches.match('./', { ignoreSearch: true }))
    );
    return;
  }

  // Alles andere: aus dem Cache, im Hintergrund aktualisieren.
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') c.put(r, res.clone());
      return res;
    }).catch(() => hit);
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
