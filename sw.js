const C='valentime-v3';
const SHELL=['./app/','./app.js','./vt.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/favicon-32.png',
  './fonts/jost-latin-400-normal.woff2','./fonts/jost-latin-500-normal.woff2','./fonts/cormorant-garamond-latin-500-normal.woff2','./fonts/cormorant-garamond-latin-600-normal.woff2'];
const BASE=new URL('./',self.location).pathname;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(BASE)||u.pathname.includes('/__/')||/\.(zip|exe)$/.test(u.pathname))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match(new URL('./app/',self.location)):undefined))));
});
