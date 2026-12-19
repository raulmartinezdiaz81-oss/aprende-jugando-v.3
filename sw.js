/* Service worker del Aprende Jugando nuevo.
   Sustituye al del juego viejo: limpia sus cachés y sirve siempre la
   versión nueva cuando hay conexión; sin conexión, la última guardada.
   El progreso vive en localStorage y no depende de esta caché.
   La red tiene límite de tiempo: si se cuelga, se sirve la copia
   guardada en vez de dejar la pantalla de carga puesta. */
const CACHE_NAME = "aprende-jugando-nuevo-v3";
const CORE = ["./", "./index.html", "./app.js?v=3", "./styles.css?v=3", "./manifest.json", "./icon.svg", "./contenido.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE)).catch(() => {}),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
    ).then(() => self.clients.claim()),
  );
});

function fetchWithTimeout(request, ms) {
  /* no-cache revalida con el servidor: el móvil no se queda con un
     index/app.js viejo de la caché HTTP tras publicar una versión. */
  const network = fetch(request.url, { cache: "no-cache" });
  const timeout = new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("red lenta")), ms);
  });
  return Promise.race([network, timeout]);
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const isContent = url.pathname.endsWith("/contenido.json");
  event.respondWith(
    fetchWithTimeout(event.request, isContent ? 6000 : 5000)
      .then((networkResponse) => {
        if (networkResponse.ok) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return networkResponse;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then(
          (cached) => cached || caches.match("./index.html"),
        ),
      ),
  );
});
