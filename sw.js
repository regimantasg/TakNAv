// TakNav service worker – programos failai veikia be ryšio (plytelės saugomos atskirai puslapyje)
const V='taknav-app-v28', FILES=['./','./index.html','./geo.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./privacy.html','./tacmed.html','./icon-180.png','./zenklai.html','./isgyvenimas.html','./nz-05-1.jpg','./nz-05-2.jpg','./nz-05-3.jpg','./nz-05-4.jpg','./nz-06-1.jpg','./nz-06-2.jpg','./nz-06-3.jpg','./nz-07-1.jpg','./nz-07-2.jpg','./nz-07-3.jpg','./nz-07-4.jpg','./nz-08-1.jpg','./nz-08-2.jpg','./nz-08-3.jpg','./nz-08-4.jpg','./nz-09-1.jpg','./nz-09-2.jpg','./nz-09-3.jpg','./nz-09-4.jpg','./nz-10-1.jpg','./nz-10-2.jpg','./nz-10-3.jpg','./nz-11-1.jpg','./nz-11-2.jpg','./nz-11-3.jpg','./nz-12-1.jpg','./nz-12-2.jpg','./nz-12-3.jpg','./nz-12-4.jpg','./nz-13-1.jpg','./nz-13-2.jpg','./nz-13-3.jpg','./nz-13-4.jpg','./nz-14-1.jpg','./nz-14-2.jpg','./nz-14-3.jpg','./nz-15-1.jpg','./nz-15-2.jpg','./nz-15-3.jpg','./nz-15-4.jpg','./nz-16-1.jpg','./nz-16-2.jpg','./nz-16-3.jpg','./nz-16-4.jpg','./nz-17-1.jpg','./nz-17-2.jpg','./nz-17-3.jpg','./nz-17-4.jpg','./nz-18-1.jpg','./nz-18-2.jpg','./nz-18-3.jpg','./nz-18-4.jpg','./nz-19-1.jpg','./nz-19-2.jpg','./nz-19-3.jpg','./nz-19-4.jpg','./nz-20-1.jpg','./nz-20-2.jpg','./nz-21-1.jpg','./nz-21-2.jpg','./nz-21-3.jpg','./nz-21-4.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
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
