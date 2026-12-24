/* Chronos: läuft auch ohne Netz. Lädt mit Netz immer die neueste Fassung. */
const N="chronos-1.4",D=["./","index.html","stil.css?v=1.4","daten.js?v=1.4","teile.js?v=1.4","leben.js?v=1.4","spiel.js?v=1.4","zeichnen.js?v=1.4","umgebung.js?v=1.4","welt.js?v=1.4","film.js?v=1.4","menue.js?v=1.4","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(N).then(c=>c.addAll(D.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("chronos-")&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(N).then(c=>c.put(e.request,k));}return r;}).catch(()=>caches.open(N).then(c=>c.match(e.request)).then(r=>r||Response.error())));});
