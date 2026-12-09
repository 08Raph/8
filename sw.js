const CACHE='crate-v10';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./icon-180.png','./icon-512.png','./manifest.json'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('crate-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
// Open instantly from the saved copy, then refresh it in the background when online.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const fresh=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(hit){e.waitUntil(fresh.catch(()=>{}));return hit}
    return fresh.catch(()=>c.match('./index.html'));
  }));
});
