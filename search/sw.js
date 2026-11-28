const CACHE='prombez-search-v1';
const ASSETS=['./','./index.html','./manifest.json','../questions.js','../icon-192.png','../icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(p=>new Request(new URL(p,self.location.href),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('prombez-search-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 const allowed=ASSETS.some(p=>new URL(p,self.location.href).pathname===u.pathname);
 if(!allowed&&e.request.mode!=='navigate')return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r;}catch(err){const r=await c.match(e.request,{ignoreSearch:true});if(r)return r;if(e.request.mode==='navigate'){const page=await c.match(new URL('./index.html',self.location.href));if(page)return page;}return Response.error();}})());
});