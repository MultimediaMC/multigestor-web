const root=self.registration.scope,cacheName='mg-iphone-6011';
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll([root,root+'icon.png',root+'app.webmanifest']))));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(root))return;
 const url=r.mode==='navigate'?root:r.url;
 if(![root,root+'icon.png',root+'app.webmanifest'].includes(url))return;
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 try{const res=await fetch(r);if(res.ok&&!res.redirected){await cache.put(url,res.clone()).catch(()=>{});return res}return await cache.match(url)||res}
 catch{ return await cache.match(url)||Response.error() }
 })())
})
