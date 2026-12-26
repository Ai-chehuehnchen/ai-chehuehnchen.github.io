// Speichert nur die Offline-Seite. Alles andere kommt immer frisch aus dem Netz, damit nie eine alte Fassung der Website erscheint.
const V='app-1',D=['/app/offline.html','/app/icon-192.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(D)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('app-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('/app/offline.html')));
  else if(D.includes(new URL(e.request.url).pathname))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
