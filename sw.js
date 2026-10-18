// sw.js — offline cache for the Offline QR Transfer app (encoder + decoder).
// Works only over HTTPS or http://localhost (secure context), e.g. GitHub Pages.
// All paths are RELATIVE so it works under a Pages subpath (/<repo>/).
var CACHE = "qr-offline-v2"; // bump to v2, v3... whenever ANY cached file changes
var ASSETS = [
  "./",
  "./index.html",
  "./decoder.html",
  "./lib/pako.min.js",
  "./lib/jsQR.js",
  "./lib/qrcode-generator.js",
  "./lib/fflate.min.js",
  "./manifest.json"
];

// Pre-cache the app shell on install.
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }));
  self.skipWaiting();
});

// Drop old caches when a new version activates.
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE; })
            .map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

// Cache-first: serve from cache, fall back to network, then refresh the cache.
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () { return hit; });
    })
  );
});
