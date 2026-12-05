// Сохраняет тестер в браузере шлема, чтобы он открывался без интернета (нужен хостинг по HTTPS).
const CACHE = 'q3s-v1';
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.add(new Request('./', {cache: 'reload'}))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(caches.match('./').then(saved => saved || fetch(e.request)));
});
