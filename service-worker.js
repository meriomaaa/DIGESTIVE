/* =====================================================================
   service-worker.js  -  PHASE 8  (offline support)
   - Local app shell + data are pre-cached on install.
   - CDN assets (Google Fonts, Font Awesome + its webfonts, jsPDF,
     html2canvas) are cached too, so every feature works offline.
   - Bump VERSION whenever any local file changes.
   ===================================================================== */
'use strict';

const VERSION = 'v8.0.0';
const CORE_CACHE = 'dqb-core-' + VERSION;   // replaced on every VERSION bump
const CDN_CACHE  = 'dqb-cdn-v1';            // kept across versions (CDN URLs are versioned)

const LOCAL_ASSETS = [
  './',
  'index.html',
  'styles.css',
  'app.js',
  'translations.js',
  'data-anatomy.js',
  'data-histology.js',
  'data-physiology.js',
  'data-biochemistry.js',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

/* Stylesheets: cached AND parsed, so the font files they reference are cached too */
const CDN_CSS = [
  'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Poppins:wght@400;500;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css'
];
/* Scripts */
const CDN_SCRIPTS = [
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
];
const CDN_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];

const scoped = (p) => new URL(p, self.registration.scope).href;
const cacheable = (res) => res && (res.status === 200 || res.type === 'opaque');

/* ---------- helpers ---------- */
async function cacheLocal(cache, failed) {
  await Promise.all(LOCAL_ASSETS.map(async (p) => {
    try {
      const res = await fetch(new Request(scoped(p), { cache: 'reload' }));
      if (!res.ok) throw new Error(res.status);
      await cache.put(scoped(p), res);
    } catch (e) { failed.push(p); }
  }));
}

async function cacheCss(cache, url, failed) {
  try {
    let res;
    try { res = await fetch(url, { mode: 'cors' }); } catch (e) { res = null; }
    if (!res || !res.ok) throw new Error('css');
    const text = await res.clone().text();
    await cache.put(url, res);
    const found = new Set();
    text.replace(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g, (m, u) => { if (!/^data:/.test(u)) found.add(new URL(u, url).href); return m; });
    await Promise.all([...found].map(async (u) => {
      if (await cache.match(u)) return;
      try {
        const r = await fetch(u, { mode: 'cors' });
        if (cacheable(r)) await cache.put(u, r);
      } catch (e) { failed.push(u); }
    }));
  } catch (e) { failed.push(url); }
}

async function cacheScript(cache, url, failed) {
  try {
    if (await cache.match(url)) return;
    const res = await fetch(new Request(url, { mode: 'no-cors' }));
    if (!cacheable(res)) throw new Error('script');
    await cache.put(url, res);
  } catch (e) { failed.push(url); }
}

async function cacheCdn(failed) {
  const cache = await caches.open(CDN_CACHE);
  await Promise.all([
    ...CDN_CSS.map((u) => cacheCss(cache, u, failed)),
    ...CDN_SCRIPTS.map((u) => cacheScript(cache, u, failed))
  ]);
}

async function cacheEverything() {
  const failed = [];
  const core = await caches.open(CORE_CACHE);
  await Promise.all([cacheLocal(core, failed), cacheCdn(failed)]);
  return failed;
}

/* ---------- lifecycle ---------- */
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const failed = [];
    const core = await caches.open(CORE_CACHE);
    await cacheLocal(core, failed);
    // the app shell itself must be complete, otherwise do not install this version
    const critical = failed.filter((p) => LOCAL_ASSETS.includes(p));
    if (critical.length) throw new Error('Precache failed: ' + critical.join(', '));
    await cacheCdn([]);                       // CDN is best-effort here
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k.startsWith('dqb-core-') && k !== CORE_CACHE)
      .map((k) => caches.delete(k)));
    if (self.registration.navigationPreload) { try { await self.registration.navigationPreload.disable(); } catch (e) {} }
    await self.clients.claim();
  })());
});

/* ---------- fetch ---------- */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* CDN: cache-first, fill on miss */
  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CDN_CACHE);
      const hit = await cache.match(req.url);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (cacheable(res)) cache.put(req.url, res.clone());
        return res;
      } catch (e) {
        return new Response('', { status: 504, statusText: 'Offline' });
      }
    })());
    return;
  }

  /* Same-origin only below */
  if (url.origin !== self.location.origin) return;

  /* Page navigations: serve the cached shell instantly (works offline), refresh in background */
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CORE_CACHE);
      const shell = (await cache.match(req, { ignoreSearch: true })) || (await cache.match(scoped('index.html')));
      const refresh = fetch(req).then((res) => { if (res && res.ok) cache.put(scoped('index.html'), res.clone()); return res; }).catch(() => null);
      if (shell) { event.waitUntil(refresh); return shell; }
      return (await refresh) || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
    })());
    return;
  }

  /* Other local files: stale-while-revalidate */
  event.respondWith((async () => {
    const cache = await caches.open(CORE_CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const refresh = fetch(req).then((res) => { if (cacheable(res)) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { event.waitUntil(refresh); return hit; }
    return (await refresh) || new Response('', { status: 504, statusText: 'Offline' });
  })());
});

/* ---------- messages from the page ("Download for Offline Use") ---------- */
self.addEventListener('message', (event) => {
  const msg = event.data || {};
  if (msg.type === 'SKIP_WAITING') { self.skipWaiting(); return; }
  if (msg.type === 'CACHE_ALL') {
    const port = event.ports && event.ports[0];
    event.waitUntil(cacheEverything().then(
      (failed) => port && port.postMessage({ ok: failed.length === 0, failed, version: VERSION }),
      (err) => port && port.postMessage({ ok: false, failed: [String(err)], version: VERSION })
    ));
  }
  if (msg.type === 'GET_VERSION' && event.ports && event.ports[0]) event.ports[0].postMessage({ version: VERSION });
});
