const CACHE_NAME = "paros-guide-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (!event.data || event.data.type !== "PRECACHE_URLS") return;
  const urls = Array.isArray(event.data.urls) ? event.data.urls : [];
  if (!urls.length) return;

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        urls.map(async (u) => {
          const req = new Request(u, { credentials: "same-origin" });
          const res = await fetch(req);
          if (res && res.ok) {
            await cache.put(req, res);
          }
        })
      )
    )
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          const navCopy = req.mode === "navigate" ? res.clone() : null;
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req, copy);
            if (navCopy) {
              cache.put(url.origin + url.pathname, navCopy);
            }
          });
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === "navigate") {
          const dirPath = url.pathname.endsWith("/")
            ? url.pathname
            : `${url.pathname}/`;
          const indexMatch = await caches.match(
            `${url.origin}${dirPath}index.html`
          );
          if (indexMatch) return indexMatch;
        }
        return new Response("Offline", { status: 503, statusText: "Offline" });
      })
  );
});
