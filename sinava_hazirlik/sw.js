const CACHE_VERSION = 'turkce-yazili-v1';

const APP_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icons/icon.svg',
  './assets/icons/icon-maskable.svg',
  './css/tokens.css',
  './css/base.css',
  './css/components.css',
  './css/layout.css',
  './css/print.css',
  './js/app.js',
  './js/store.js',
  './js/evaluator.js',
  './js/utils.js',
  './js/svg.js',
  './js/data/outcomes.js',
  './js/data/practices.js',
  './js/data/exams.js',
  './js/data/flashcards.js',
  './js/data/writing.js',
  './js/views/home.js',
  './js/views/topics.js',
  './js/views/practice.js',
  './js/views/exams.js',
  './js/views/writing.js',
  './js/views/review.js',
  './js/views/report.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    // Font gibi üçüncü taraf istekleri ağ öncelikli, hata olursa önbellekten
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        try {
          const response = await fetch(request);
          if (response.ok) cache.put(request, response.clone());
          return response;
        } catch {
          return (await cache.match(request)) || Response.error();
        }
      })
    );
    return;
  }

  // Aynı kaynak: önbellek öncelikli, arka planda tazeleme (stale-while-revalidate)
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error()));

      return cached || fetchPromise;
    })
  );
});
