// Service worker: keeps the app and its data on the device after the first visit, so it opens offline.
const CACHE = "sanad-v3";
const CORE = ["./", "./index.html", "./app.css", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/pau_logo.png", "./icons/favicon-48.png",
  "./fonts/plexar-arabic-400.woff2", "./fonts/plexar-arabic-600.woff2", "./fonts/plexar-arabic-700.woff2",
  "./fonts/plexar-latin-400.woff2", "./fonts/plexar-latin-600.woff2", "./fonts/plexar-latin-700.woff2",
  "./dir/meta.json", "./data/journals.json", "./data/factors.json", "./data/model.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // pages and the stylesheet: network first so updates arrive; everything else: cache first
  if (e.request.mode === "navigate" || url.pathname.endsWith("/app.css")) {
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return r;
  })));
});
