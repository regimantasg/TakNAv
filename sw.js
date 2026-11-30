// TakNav service worker – programos failai veikia be ryšio (plytelės saugomos atskirai puslapyje)
const V='taknav-app-v19', FILES=['./','./index.html','./geo.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./privacy.html','./tacmed.html','./icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('taknav-app')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(u.origin!==location.origin||e.request.method!=='GET') return;
  if(u.pathname.endsWith('/nuolaidos.json')) return; // bendras nuolaidų sąrašas – visada iš tinklo (programėlė pati saugo atsarginę kopiją)
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{ if(r.ok) c.put(e.request,r.clone()); return r; }).catch(()=>hit);
    return hit||net;
  }));
});
