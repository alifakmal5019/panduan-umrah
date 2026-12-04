const cacheName = "panduan-umrah-offline-4";
const shell = [
  "./", "./index.html", "./style.css?v=4", "./readings.js?v=4", "./app.js?v=4",
  "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"
];
const shellURLs = new Set(shell.map(path => new URL(path, self.location.href).href));
self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith("panduan-umrah-offline-") && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !shellURLs.has(request.url)) return;
  event.respondWith(fetch(request).catch(async () => {
    return await caches.match(request) ?? Response.error();
  }));
});
