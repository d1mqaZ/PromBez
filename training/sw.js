const CACHE='prombez-training-v1';
const urls=['./','./index.html','./manifest.json','../questions.js','../icon-192.png','../icon-512.png'].map(x=>new URL(x,self.location.href).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('prombez-training-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!urls.includes(e.request.url))return;e.respondWith(fetch(e.request).then(async r=>{if(!r.ok)throw Error('Network response');const c=await caches.open(CACHE);await c.put(e.request,r.clone());return r}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||(e.request.mode==='navigate'?await c.match(urls[1]):undefined)||Response.error()}))});
