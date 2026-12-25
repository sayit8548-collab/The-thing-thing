const C='trainer-v2',L='https://cdnjs.cloudflare.com/ajax/libs/';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',L+'mammoth/1.6.0/mammoth.browser.min.js',L+'pdf.js/3.11.174/pdf.min.js',L+'pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http'))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})));
});
