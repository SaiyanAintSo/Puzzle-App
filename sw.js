const CACHE_NAME = 'puzzle-pop-v5';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './puzzles/christmas-santa-sleigh.jpg',
  './puzzles/christmas-snowman-village.jpg',
  './puzzles/christmas-gingerbread-house.jpg',
  './puzzles/christmas-fireplace-tree.jpg',
  './puzzles/christmas-elf-workshop.jpg',
  './puzzles/halloween-pumpkin-patch.jpg',
  './puzzles/halloween-trick-or-treat.jpg',
  './puzzles/halloween-friendly-castle.jpg',
  './puzzles/halloween-witch-cat.jpg',
  './puzzles/summer-beach-sandcastle.jpg',
  './puzzles/summer-ice-cream-truck.jpg',
  './puzzles/summer-water-park.jpg',
  './puzzles/summer-camping-lake.jpg',
  './puzzles/summer-garden-picnic.jpg',
  './puzzles/valentine-teddy-hearts.jpg',
  './puzzles/valentine-cupcake-bakery.jpg',
  './puzzles/valentine-lovebirds.jpg',
  './puzzles/valentine-puppy-basket.jpg',
  './puzzles/ocean-reef.jpg',
  './puzzles/woodland-picnic.jpg',
  './puzzles/space-adventure.jpg',
  './puzzles/sunny-farm.jpg',
  './puzzles/dino-valley.jpg',
  './puzzles/unicorn-meadow.jpg',
  './puzzles/thumbs/christmas-santa-sleigh.jpg',
  './puzzles/thumbs/christmas-snowman-village.jpg',
  './puzzles/thumbs/christmas-gingerbread-house.jpg',
  './puzzles/thumbs/christmas-fireplace-tree.jpg',
  './puzzles/thumbs/christmas-elf-workshop.jpg',
  './puzzles/thumbs/halloween-pumpkin-patch.jpg',
  './puzzles/thumbs/halloween-trick-or-treat.jpg',
  './puzzles/thumbs/halloween-friendly-castle.jpg',
  './puzzles/thumbs/halloween-witch-cat.jpg',
  './puzzles/thumbs/summer-beach-sandcastle.jpg',
  './puzzles/thumbs/summer-ice-cream-truck.jpg',
  './puzzles/thumbs/summer-water-park.jpg',
  './puzzles/thumbs/summer-camping-lake.jpg',
  './puzzles/thumbs/summer-garden-picnic.jpg',
  './puzzles/thumbs/valentine-teddy-hearts.jpg',
  './puzzles/thumbs/valentine-cupcake-bakery.jpg',
  './puzzles/thumbs/valentine-lovebirds.jpg',
  './puzzles/thumbs/valentine-puppy-basket.jpg',
  './puzzles/thumbs/ocean-reef.jpg',
  './puzzles/thumbs/woodland-picnic.jpg',
  './puzzles/thumbs/space-adventure.jpg',
  './puzzles/thumbs/sunny-farm.jpg',
  './puzzles/thumbs/dino-valley.jpg',
  './puzzles/thumbs/unicorn-meadow.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
