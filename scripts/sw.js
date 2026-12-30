/*CONFIG*/
// Pages: network first, so a change on the site reaches the app at the next opening; the saved copy is used offline.
// Files in assets/ have a hash in their name and never change, so the saved copy is used first.
const PREFIX = `foi:${BASE}:`, CACHE = PREFIX + VERSION, FONTS = PREFIX + 'fonts';
const url = (p) => BASE + p;

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...PAGES, ...CORE].map((p) => new Request(url(p), { cache: p.startsWith('assets/') ? 'default' : 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // keep files that did not change, then drop the older versions
    const cache = await caches.open(CACHE), known = new Set(EXTRA.map((p) => new URL(url(p), location.origin).href));
    for (const name of await caches.keys()) {
      if (!name.startsWith(PREFIX) || name === CACHE || name === FONTS) continue;
      const old = await caches.open(name);
      for (const req of await old.keys()) if (known.has(req.url)) await cache.put(req, await old.match(req));
      await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

const saveAll = async () => {
  const cache = await caches.open(CACHE), queue = [...EXTRA];
  const worker = async () => {
    for (let p; (p = queue.shift());) if (!(await cache.match(url(p)))) await cache.add(url(p)).catch(() => {});
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
};
self.addEventListener('message', (e) => { if (e.data === 'save-all') e.waitUntil(saveAll()); });

const cacheFirst = async (req, name) => {
  const cache = await caches.open(name), hit = await cache.match(req, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.status === 200) await cache.put(req, res.clone());
  return res;
};
const networkFirst = async (req) => {
  const cache = await caches.open(CACHE), page = req.mode === 'navigate';
  const key = page ? req.url.split(/[?#]/)[0].replace(/index\.html$/, '') : req;
  try {
    const res = await fetch(req, { signal: AbortSignal.timeout(6000) });
    if (res.ok && res.status === 200) await cache.put(key, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key) ?? (page ? await cache.match(url('')) : undefined);
    if (hit) return hit;
    throw err;
  }
};

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') return e.respondWith(cacheFirst(e.request, FONTS));
  if (u.origin !== location.origin || !u.pathname.startsWith(BASE)) return;
  e.respondWith(u.pathname.startsWith(url('assets/')) ? cacheFirst(e.request, CACHE) : networkFirst(e.request));
});
