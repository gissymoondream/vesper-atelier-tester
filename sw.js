const prefix='vesper:'+self.registration.scope+':',cache=prefix+'TesterYear-874b6f08325b2045'
const urls=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(s=>new URL(s,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(cache).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:"reload"}))))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cache)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const key=new URL(event.request.url)
 if(event.request.mode==='navigate')key.search=''
 if(event.request.method==='GET'&&urls.includes(key.href))event.respondWith(caches.open(cache).then(async c=>(await c.match(key.href))||fetch(event.request)))
})
