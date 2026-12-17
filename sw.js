// Sube el número de VERSION cada vez que publiques cambios
var VERSION='cuaderno-expresiones-v1.2';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
// La versión nueva se descarga en su propia caché, pero no se usa hasta que el usuario acepte actualizar
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){return Promise.all(FILES.map(function(f){return fetch(f,{cache:'reload'}).then(function(r){if(!r.ok)throw new Error(f);return c.put(f,r)})}))}));
});
self.addEventListener('message',function(e){if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('cuaderno-expresiones-')===0&&k!==VERSION}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){return hit||fetch(r)})}));
});
