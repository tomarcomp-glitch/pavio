// Pavio: abre sempre a versão mais nova quando há internet e a última guardada quando não há
const C='pavio-app',CORE=['./','manifest.webmanifest','icones/icone-192.png','icones/icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function page(e){const c=await caches.open(C),old=await c.match('./');
  const net=fetch('./',{cache:'no-cache'}).then(async r=>{if(r.ok){await c.put('./',r.clone());return r;}throw 0;});
  e.waitUntil(net.catch(()=>{}));if(!old)return net;
  return Promise.race([net.catch(()=>old.clone()),new Promise(ok=>setTimeout(()=>ok(old.clone()),6000))]);}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json')||u.pathname.includes('/convite'))return;
  if(e.request.mode==='navigate'){e.respondWith(page(e));return;}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
