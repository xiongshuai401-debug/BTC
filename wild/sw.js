/* 静态资源缓存。页面本身始终优先取网络，资源按构建版本缓存，发布新版本时整体替换。 */
const CACHE = 'wild-horizon-d4c05664c431';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('wild-horizon-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
const put = async (req, res) => {
  if (res.ok && res.type === 'basic') { try { await (await caches.open(CACHE)).put(req, res.clone()); } catch { /* 空间不足时照常使用网络 */ } }
  return res;
};
self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || request.headers.has('range')) return;
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).then((r) => put(request, r)).catch(async () => (await caches.match(request, { ignoreSearch: true })) || Response.error()));
  } else {
    e.respondWith(caches.open(CACHE).then((c) => c.match(request)).then((hit) => hit || fetch(request).then((r) => put(request, r))));
  }
});
