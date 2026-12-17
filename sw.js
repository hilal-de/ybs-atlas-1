/* Offline cache: app files are stored on first visit; pages work without internet afterwards. */
const V = 'ybs1-88012ab806';
const FILES = ["./", "index.html", "app.css", "app.js", "diagram.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/favicon-32.png", "d/huk124.js", "d/ikt101.js", "d/ikt102.js", "d/ilt102.js", "d/ing101.js", "d/ing102.js", "d/isl105.js", "d/isl106.js", "d/mat105.js", "d/mat106.js", "d/muh101.js", "d/ybs101.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // network first for the page so updates arrive; cache first for everything else
    if (r.mode === 'navigate') {
      e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put('./', c)); return res; }).catch(() => caches.match('./', {ignoreSearch: true})));
    } else {
      e.respondWith(caches.match(r, {ignoreSearch: true}).then(m => m || fetch(r)));
    }
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(V + '-font').then(c => c.match(r).then(m => m || fetch(r).then(res => { c.put(r, res.clone()); return res; }))));
  }
});
