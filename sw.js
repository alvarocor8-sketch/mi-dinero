// Guarda la app en el móvil para que abra sin internet. Los datos no pasan por aquí.
const C = 'mi-dinero-eefc29ea', F = 'mi-dinero-letras';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mi-dinero-') && x !== C && x !== F).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), letras = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!letras && u.origin !== location.origin) return;
  e.respondWith((async () => {
    const k = e.request.mode === 'navigate' ? './' : e.request, c = await caches.open(letras ? F : C), g = await c.match(k);
    if (g) return g;
    const r = await fetch(e.request); if (r.ok || r.type === 'opaque') c.put(k, r.clone()); return r;
  })());
});
