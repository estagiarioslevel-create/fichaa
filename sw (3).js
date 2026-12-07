const C='fichas-v6',AR=['./','index.html','config.js','ficha.pdf','manifest.json','icon-192.png','logo-app.png','logo-ficha.png','https://cdn.tailwindcss.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(AR.map(u=>c.add(u).catch(()=>0)))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
// abre rápido do aparelho e, por trás, busca a versão nova para a próxima abertura
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||/script\.google/.test(r.url))return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>{if(c&&/\.(pdf|png)$/.test(r.url))return c;
  const net=fetch(r).then(n=>{const k=n.clone();caches.open(C).then(x=>x.put(r,k));return n}).catch(()=>c||(r.mode==='navigate'?caches.match('index.html'):Response.error()));
  if(c)e.waitUntil(net.catch(()=>0));return c||net}))});
