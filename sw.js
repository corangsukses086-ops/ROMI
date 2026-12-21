// Service worker: membuat aplikasi bisa dibuka offline.
// Naikkan angka VERSI setiap kali isi situs diubah agar HP pengguna memuat versi baru.
const VERSI = "v10";
const CACHE = "osnek-" + VERSI;
const FILES = ["./", "index.html", "styles.css", "app.js", "config.js", "data/konten.js", "data/drive.js", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // Sheets & statistik langsung ke jaringan
  // Jaringan dulu (supaya materi selalu terbaru), cadangan dari cache saat offline
  e.respondWith(
    fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
