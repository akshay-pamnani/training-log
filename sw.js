// Opens the app from the phone itself, so it works with no signal. The version changes with every release.
const NAME = 'training-log-', VERSION = NAME + '12c52f319db0', FILES = ["./", "index.html", "app.js", "store.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "barlow-latin-400-normal.woff2", "barlow-latin-500-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-semi-condensed-latin-600-normal.woff2", "barlow-semi-condensed-latin-700-normal.woff2"];
const fresh = f => new Request(f, { cache: 'reload' });
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(fresh))).then(() => self.skipWaiting())));
// only ever clears this app's own old copies: other apps can share this web address
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(NAME) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }
    catch (err) { return e.request.mode === 'navigate' ? (await c.match('./')) || Response.error() : Response.error(); }
  }));
});
