const scope = self.registration.scope;
const cachePrefix = 'quorum-shell:' + new URL(scope).pathname + ':';
const cacheName = cachePrefix + '2026-12-01-1';
const indexUrl = new URL('index.html', scope).href;
const shell = [
  'index.html', 'style.css', 'story.js', 'audio.js', 'game.js', 'pwa.js',
  'assets/boardroom.webp', 'manifest.webmanifest', 'icons/apple-touch-icon.png',
  'icons/favicon-32.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'
].map(path => new URL(path, scope).href);
const shellUrls = new Set(shell);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
    shell.map(url => new Request(url, { cache: 'reload' }))
  )));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const assetUrl = url.origin + url.pathname;
  const entry = request.mode === 'navigate' && (assetUrl === scope || assetUrl === indexUrl);
  if (!entry && !shellUrls.has(assetUrl)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(entry ? indexUrl : assetUrl)) || fetch(request);
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'quorum:offline-check' && event.source) {
    event.source.postMessage('quorum:offline-ready');
  }
});
