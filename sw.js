const VERSION='1.1';
const PREFIX='mp-lab-update-202612:'+self.registration.scope+':';
const CACHE=PREFIX+VERSION;
const PAGE=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const response=await fetch(PAGE,{cache:'no-store'});if(!response.ok)throw Error('Página no disponible');const text=await response.clone().text();if(!text.includes('<meta name="lab-version" content="'+VERSION+'">'))throw Error('Publicación incompleta');const cache=await caches.open(CACHE);await cache.put(PAGE,response);})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_LAB_UPDATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.mode==='navigate'&&(url.pathname===new URL(PAGE).pathname||url.pathname===new URL(self.registration.scope).pathname))event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(PAGE))||fetch(event.request);})());});
