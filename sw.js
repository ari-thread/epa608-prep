/* Network-first caching keeps deployed content fresh and allows offline study. */
const CACHE = "epa608-v7";
/* verified-license: bump cache at activation */
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./config.js",
  "./questions.js",
  "./reference.js",
  "./core.js",
  "./license.js",
  "./unlock.html",
  "./unlock.js",
  "./app.js",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./core-practice.html",
  "./type-1-practice.html",
  "./type-2-practice.html",
  "./type-3-practice.html",
  "./a2l-refrigerants.html",
  "./epa-608-practice-test.html",
  "./epa-608-universal-study-guide.html",
  "./epa-608-evacuation-requirements.html",
  "./refrigerant-pressure-temperature.html",
  "./epa-608-exam-2027.html",
  "./epa-608-leak-repair.html"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(req).then(res => {
      if (res.ok && !url.searchParams.has("session_id")) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(hit => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
