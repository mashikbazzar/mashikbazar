var CACHE="masik-bazar-v83"; var FILES=["./","./index.html","./products.json","./manifest.webmanifest","./icon.svg"];
self.addEventListener("install",function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET") return;
  var u=new URL(e.request.url);
  if(u.origin!==self.location.origin) return;
  if(u.pathname.indexOf("sw.js")>=0) return;
  var key=(e.request.mode==="navigate")?"./":e.request;
  e.respondWith(caches.match(key).then(function(cached){
    var net=fetch(e.request).then(function(r){ if(r && r.ok){ var c=r.clone(); caches.open(CACHE).then(function(cache){ cache.put(e.request,c); }); } return r; }).catch(function(){ return cached||null; });
    return cached||net;
  }));
});
