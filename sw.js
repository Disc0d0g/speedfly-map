/* Speedfly map : cache de l'appli et des fonds de carte déjà vus */
const APP = 'sfx-app-v57';
const TILES = 'sfx-tiles-v1';
const OFF = 'sfx-off-v1'; // zones gardées hors ligne depuis l'appli : jamais purgées ici
const MAX_TILES = 3000;
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
const TILE_HOSTS = ['tile.opentopomap.org', 'data.geopf.fr', 'wmts.geo.admin.ch', 'wms.geo.admin.ch', 'server.arcgisonline.com', 's3.amazonaws.com', 'tiles.opensnowmap.org'];
const isTileHost = h => TILE_HOSTS.some(t => h === t || h.endsWith('.' + t));
const HOME = new URL('./', self.location).pathname;
const SHELL_URLS = new Set(SHELL.map(s => new URL(s, self.location).href));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL).then(() => Promise.allSettled(['./notice/', './notice/en/'].map(p => c.add(p))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== APP && k !== TILES && k !== OFF).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

let puts = 0;
async function trimTiles() {
  const c = await caches.open(TILES), keys = await c.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await c.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);

  // Page de l'appli : réseau d'abord (pour recevoir les mises à jour), cache si hors ligne
  if (req.mode === 'navigate') {
    // chaque page garde sa propre copie : la notice ne doit jamais prendre la place de la carte
    // /en/ est la même appli : hors ligne, la page principale la remplace et reste en anglais grâce à l'adresse
    const at = p => u.pathname === HOME + p || u.pathname === HOME + p + 'index.html', en = at('en/'), key = at('') || en ? './index.html' : u.origin + u.pathname;
    e.respondWith(fetch(req).then(r => {
      if (!en && r.ok && !r.redirected && (r.headers.get('content-type') || '').includes('text/html')) { const cp = r.clone(); caches.open(APP).then(c => c.put(key, cp)); }
      return r;
    }).catch(async () => (await caches.match(key)) || caches.match('./index.html')));
    return;
  }

  // Fonds de carte et couches : cache d'abord, puis réseau (on ne garde que les réponses lisibles)
  if (isTileHost(u.hostname) && !/GetCapabilities/i.test(u.search)) {
    // téléchargement d'une zone hors ligne par l'appli : elle range elle-même les tuiles
    if (req.cache === 'no-store' || req.destination === '') return;
    e.respondWith((async () => {
      const c = await caches.open(TILES);
      const hit = await c.match(req.url) || await (await caches.open(OFF)).match(req.url);
      if (hit) return hit;
      try {
        const r = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
        if (r.ok) { c.put(req.url, r.clone()); if (++puts % 100 === 0) trimTiles(); }
        return r;
      } catch (err) {
        try { return await fetch(req); } catch (e2) { return new Response('', { status: 504 }); }
      }
    })());
    return;
  }

  // Bibliothèque, polices, icônes : cache puis mise à jour en arrière-plan
  if (SHELL_URLS.has(req.url) || u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(APP).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
  // Le reste (spots, météo, zones) passe par le réseau : l'appli garde déjà ses données en mémoire.
});
