// Caché para que la app funcione sin conexión (o con poca cobertura, como en una bodega)
const CACHE='bodega-v3';
const SHELL=['./','./index.html','./catalogo.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=(req,res)=>{const c=res.clone();return caches.open(CACHE).then(x=>x.put(req,c))};
const late=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('lento')),ms))]);
// primero red, pero si tarda más de unos segundos se usa la copia guardada
const netFirst=(req,key,ms)=>{const net=fetch(req).then(r=>{if(r.ok)keep(key,r);return r});return late(net,ms).catch(()=>caches.match(key,{ignoreSearch:true}).then(m=>m||net))};
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const same=url.origin===location.origin;
  // la página: primero red (para recibir actualizaciones)
  if(e.request.mode==='navigate'){e.respondWith(netFirst(e.request,new Request('./index.html'),3500));return}
  // bases de datos grandes (marcas, zonas del mundo): la copia guardada al momento y se actualiza por detrás
  if(same&&url.pathname.includes('/datos/')){e.respondWith(caches.match(e.request).then(m=>{const net=fetch(e.request).then(r=>{if(r.ok)return keep(e.request,r).then(()=>r);return r});if(m){e.waitUntil(net.catch(()=>{}));return m}return net}));return}
  // guía, noticias y eventos: primero red, para que estén al día
  if(same&&/\.(js|json)$/.test(url.pathname)){e.respondWith(netFirst(e.request,e.request,3500));return}
  // resto (iconos, fuentes, librerías del escáner): caché primero
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok&&(same||url.host.includes('fonts.g')||url.host.includes('jsdelivr')))keep(e.request,r);return r})));
});
