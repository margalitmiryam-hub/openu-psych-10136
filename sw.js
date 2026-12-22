const CACHE_NAME = "psych-10136-short-v34";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest?v=4", "./icon-192.png?v=4", "./icon-512.png?v=4", "./ch01.html", "./ch02.html", "./ch03.html", "./ch04.html", "./ch05.html", "./ch06.html", "./ch07.html", "./ch08.html", "./ch09.html", "./ch10.html", "./ch11.html", "./ch12.html", "./ch13.html", "./ch14.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
