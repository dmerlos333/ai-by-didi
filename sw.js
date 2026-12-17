// Offline support. Same-origin files: network first (so updates arrive), cache as fallback.
// Third-party files (Pyodide CDN): cache first.
const CACHE = "ai-course-v8";
const SHELL = ["./", "index.html", "style.css", "app.js", "i18n.js", "i18n-extra.js", "content-core.js",
  "content-f.js", "content-b0.js", "content-b1.js", "content-b2.js", "content-b3.js", "content-b4.js", "content-b5.js", "content-d0.js", "content-d1.js", "content-d2.js", "content-d3.js", "content-d4.js", "content-d5.js",
  "tr-core.js", "tr-F-fr.js", "tr-F-en.js", "tr-0-fr.js", "tr-0-en.js", "tr-1-fr.js", "tr-1-en.js", "tr-2-fr.js", "tr-2-en.js", "tr-3-fr.js", "tr-3-en.js", "tr-4-fr.js", "tr-4-en.js", "tr-5-fr.js", "tr-5-en.js", "manifest.webmanifest", "icon.svg", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

const store = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin === location.origin) {
    e.respondWith(fetch(req).then((r) => store(req, r)).catch(() => caches.match(req)));
  } else {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => store(req, r))));
  }
});
