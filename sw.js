// Offline-Speicher: hält die Seite nach dem ersten Laden auf dem Gerät.
// Bei jeder neuen Version ändert build.js die Versionsnummer, dann wird neu geladen.
const VERSION = "v638c78b6e5";
const DATEIEN = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Erst Netz (neue Version), bei Fehler aus dem Speicher
  e.respondWith(fetch(e.request).then(r => {
    const kopie = r.clone(); caches.open(VERSION).then(c => c.put(e.request, kopie)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
