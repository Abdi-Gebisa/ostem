/* OSTEM offline support. A browser must visit the site online once before this cache exists. */
const CACHE_NAME = "ostem-school-competition-v10";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./js/app.js",
  "./js/euee-practice.js",
  "./js/labs/shared.js",
  "./js/labs/physics.js",
  "./js/labs/physics-extensions.js",
  "./js/labs/physics-interactions.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // These are core app files. If one is missing, installation should fail
    // rather than silently claiming that offline mode is ready.
    await cache.addAll(APP_FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith("ostem-") && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestURL = new URL(request.url);
  if (requestURL.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // The app is a single-page experience. Use the cached shell for navigation
    // so a deep link or a repeat visit still opens when the network is absent.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const shellURL = new URL("./index.html", self.registration.scope).href;
      const cachedShell = await cache.match(shellURL);
      if (cachedShell) return cachedShell;
      try {
        return await fetch(request);
      } catch (_) {
        return new Response(
          "OSTEM is not cached on this device yet. Connect to the internet and open the OSTEM link once, then wait for it to finish loading.",
          { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      }
    })());
    return;
  }

  // Cache-first makes repeat visits quick. Bump CACHE_NAME when publishing
  // a new edition so returning devices install the updated app shell.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return new Response("This OSTEM resource has not been saved for offline use yet.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
