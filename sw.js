// Change the version when you add images or fonts. index.html updates by itself when online.
const V='paragrahv-1',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','gabarito-latin-wght-normal.woff2','gabarito-latin-ext-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('paragrahv-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',y)))}return x}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok){const z=y.clone();caches.open(V).then(c=>c.put(r,z))}return y})))});
