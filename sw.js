/* Son Hat: çevrimdışı çalışma. */
const V='sh-20261224133816';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);
  try{const net=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,rej)=>setTimeout(rej,4000))]);if(net&&net.ok)c.put(r,net.clone());return net}
  catch(err){const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);return hit||Response.error()}})())});
