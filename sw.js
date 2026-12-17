/* Rahma Foundation service worker — offline-first shell, network-first pages */
const VERSION='rahma-v22-noanimv23-theme-2026-12-17';
const SHELL=VERSION+'-shell', RUNTIME=VERSION+'-runtime';
const PAGES=['./','read-quran/','namaz-times/','qibla-direction/','dua/','tasbeeh/','daily-ayat/','hadith/','99-names-of-allah/','islamic-calendar/','articles/','ramadan/','quran-audio/','bookmarks/','search/','tafseer/','translation/','zakat/','reminders/','widget/','privacy-policy/','offline/','terms-of-use/','disclaimer/','articles/how-to-read-quran-daily/','articles/benefits-of-reading-quran/','articles/surah-al-kahf-on-friday/','articles/ayatul-kursi-benefits/','articles/morning-evening-adhkar/','articles/importance-of-zakat/','articles/how-to-pray-tahajjud/','articles/benefits-of-fasting/','articles/dua-for-parents/','articles/importance-of-jummah/','articles/how-to-memorize-quran/','articles/laylatul-qadr-guide/','about-us/','contact-us/'];
const CORE=['manifest.webmanifest','pwa.js','app-tools.js','hani.js','theme.js','assets/icon-192.png','assets/icon-512.png','home.js','quran-layout.css','quran-layout.js','assets/hero-800.webp'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(SHELL);
  await Promise.allSettled([...PAGES,...CORE].map(u=>c.add(new Request(u,{cache:'reload'}))));
  await self.skipWaiting();
})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>!k.startsWith(VERSION)).map(k=>caches.delete(k)));
  await self.clients.claim();
})());});
self.addEventListener('message',e=>{
  if(e.data==='SKIP_WAITING')self.skipWaiting();
  if(e.data&&e.data.type==='CACHE_OFFLINE_PACK'){e.waitUntil((async()=>{
    const c=await caches.open(SHELL);let ok=0;
    for(const u of [...PAGES,...CORE]){try{await c.add(new Request(u,{cache:'reload'}));ok++;}catch(_){}}
    const clients=await self.clients.matchAll();
    clients.forEach(cl=>cl.postMessage({type:'OFFLINE_PACK_DONE',ok,total:PAGES.length+CORE.length}));
  })());}
});
self.addEventListener('notificationclick',e=>{e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const cl of list){if('focus'in cl){cl.navigate(url);return cl.focus();}}
    return clients.openWindow(url);
  }));});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url);
  const isAPI=/aladhan\.com|alquran\.cloud|quran\.com|hadithapi|jsdelivr\.net/.test(url.hostname);
  if(req.mode==='navigate'||(req.headers.get('accept')||'').includes('text/html')){
    e.respondWith((async()=>{
      try{const fresh=await fetch(req);const c=await caches.open(RUNTIME);c.put(req,fresh.clone());return fresh;}
      catch(_){const hit=await caches.match(req,{ignoreSearch:true});if(hit)return hit;
        const home=await caches.match('./');const off=await caches.match('offline/');
        return off||home||new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}});}
    })());return;
  }
  if(isAPI){ // stale-while-revalidate: last prayer/ayat data works offline
    e.respondWith((async()=>{const c=await caches.open(RUNTIME);const hit=await c.match(req);
      const net=fetch(req).then(r=>{if(r.ok)c.put(req,r.clone());return r;}).catch(()=>hit);
      return hit||net;})());return;
  }
  if(url.origin===self.location.origin){ // cache-first static assets
    e.respondWith((async()=>{const hit=await caches.match(req,{ignoreSearch:true});if(hit)return hit;
      try{const fresh=await fetch(req);if(fresh.ok){const c=await caches.open(RUNTIME);c.put(req,fresh.clone());}return fresh;}
      catch(_){return new Response('',{status:504});}})());
  }
});
