const C='vestir-v18',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('vestir-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(new Promise(res=>{const t=setTimeout(()=>caches.match(e.request).then(m=>m&&res(m)),4000);
  fetch(e.request).then(r=>{clearTimeout(t);if(r.ok&&r.type==='basic'){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}res(r)}).catch(()=>{clearTimeout(t);caches.match(e.request).then(m=>res(m||Response.error()))})}))});
