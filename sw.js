// Cache Storage dùng chung cả origin decoolboy-source.github.io: chỉ xóa cache của chính app này.
const CACHE_PREFIX = "VESSELcalc-";
const CACHE_NAME = CACHE_PREFIX + "v6";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png",
  "./assets/nasa-ui/fonts.css", "./assets/nasa-ui/nasa-ui.js", "./assets/nasa-ui/icons.js",
  "./assets/nasa-ui/fonts/bvp-vi-400.woff2", "./assets/nasa-ui/fonts/bvp-vi-600.woff2", "./assets/nasa-ui/fonts/bvp-vi-700.woff2",
  "./assets/nasa-ui/fonts/bvp-latin-400.woff2", "./assets/nasa-ui/fonts/bvp-latin-600.woff2", "./assets/nasa-ui/fonts/bvp-latin-700.woff2"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(ASSETS.map((u) => cache.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Mạng trước, mất mạng thì lấy bản đã cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
