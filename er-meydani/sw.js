// Er Meydanı: internetsiz açılış. Yalnız bu klasörün dosyalarına ve kendi önbelleğine dokunur.
const AD='er-meydani-8bce9782a2',L=['./','manifest.webmanifest','simge-180.png','simge-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('er-meydani-')&&x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
  const sayfa=e.request.mode==='navigate',onb=()=>caches.open(AD).then(c=>c.match(sayfa?'./':e.request));
  if(!sayfa){e.respondWith(onb().then(r=>r||fetch(e.request)));return}
  // sayfa: önce internetteki yeni sürüm, 2,5 saniyede gelmezse telefondaki
  e.respondWith(new Promise(son=>{let t=setTimeout(()=>onb().then(r=>r&&son(r)),2500);fetch(e.request,{cache:'no-cache'}).then(r=>{clearTimeout(t);if(r.ok){const k=r.clone();caches.open(AD).then(c=>c.put('./',k))}son(r)}).catch(()=>{clearTimeout(t);onb().then(r=>son(r||Response.error()))})}))});
