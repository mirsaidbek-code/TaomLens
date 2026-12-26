// TaomLens PWA Service Worker (yengil, network-first)
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // Barcha so'rovlar tarmoq orqali o'tadi (auth va API har doim yangi qoladi)
});
