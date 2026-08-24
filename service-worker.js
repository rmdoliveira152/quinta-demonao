const CACHE_NAME = "quinta-demonao-v5";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/oleiros-paisagem.jpg",
  "./assets/passadicos-orvalho.webp",
  "./assets/praia-acude-pinto.webp",
  "./assets/praia-alvaro.webp",
  "./assets/praia-cambas.webp",
  "./assets/aldeia-alvaro.webp",
  "./assets/oleiros-vila.webp",
  "./assets/galeria-orvalho-serra.webp",
  "./assets/galeria-orvalho-aldeia.webp",
  "./assets/galeria-alvaro-rio.webp",
  "./assets/galeria-igreja-matriz.webp",
  "./assets/galeria-serra-miradouro.webp",
  "./assets/galeria-serra-miradouro-400.webp",
  "./assets/galeria-serra-passadicos-vista.webp",
  "./assets/galeria-serra-passadicos-vista-400.webp",
  "./assets/galeria-serra-passadicos-bosque.webp",
  "./assets/galeria-serra-passadicos-bosque-400.webp",
  "./assets/galeria-praia-acude-ponte.webp",
  "./assets/galeria-praia-acude-ponte-400.webp",
  "./assets/galeria-praia-cambas-parque.webp",
  "./assets/galeria-praia-cambas-parque-400.webp",
  "./assets/galeria-praia-cambas-rio.webp",
  "./assets/galeria-praia-cambas-rio-400.webp",
  "./assets/galeria-aldeia-alvaro-misericordia.webp",
  "./assets/galeria-aldeia-alvaro-misericordia-400.webp",
  "./assets/galeria-aldeia-alvaro-casario.webp",
  "./assets/galeria-aldeia-alvaro-casario-400.webp",
  "./assets/galeria-aldeia-orvalho-vista.webp",
  "./assets/galeria-aldeia-orvalho-vista-400.webp",
  "./assets/galeria-vila-santa-margarida.webp",
  "./assets/galeria-vila-santa-margarida-400.webp",
  "./assets/galeria-vila-antonio-andrade.webp",
  "./assets/galeria-vila-antonio-andrade-400.webp",
  "./assets/galeria-vila-jardim.webp",
  "./assets/galeria-vila-jardim-400.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      return response;
    }))
  );
});