const CACHE_NAME = "ostem-oeb-english-v7";
const APP_SHELL = [
  "./", "./index.html", "./manifest.webmanifest", "./css/style.css",
  "./js/app.js", "./js/euee-practice.js",
  "./js/labs/shared.js", "./js/labs/physics.js",
  "./js/labs/physics-extensions.js", "./js/labs/physics-interactions.js",
  "./icons/icon-192.png", "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith("ostem-") && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const url = new URL(request.url);
  const isAppAsset = url.pathname.endsWith(".js") || url.pathname.endsWith(".css") || url.pathname.endsWith(".html") || request.mode === "navigate";
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const key = request.mode === "navigate" ? "./index.html" : request;
    const cached = await cache.match(key);
    if (cached) {
      event.waitUntil(fetch(request).then(response => {
        if (response && response.ok) return cache.put(key, response.clone());
      }).catch(() => {}));
      return cached;
    }
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok) await cache.put(key, fresh.clone());
      return fresh;
    } catch (_) {
      return (await cache.match("./index.html")) || (await cache.match("./")) || new Response("This page is not available offline yet.", {status:503});
    }
  })());
});
