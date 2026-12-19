var C="pc-virtual-v3",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(function(c){return c.match(q,{ignoreSearch:true}).then(function(r){
  var n=fetch(q).then(function(x){if(x&&x.ok)c.put(q,x.clone());return x}).catch(function(){return r||c.match("index.html")});
  e.waitUntil(n.catch(function(){}));return r||n})}))});
