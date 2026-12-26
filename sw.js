// چایخانه‌ی بندر — offline cache
// Same origin as other sites of this account: only ever delete caches that start with 'chaikhane-'.
const CACHE='chaikhane-cb965ce01f';
const ASSETS=["./", "index.html", "manifest.webmanifest", "fonts/Vazirmatn.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('chaikhane-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;
    try{const r=await fetch(e.request);if(r.ok&&new URL(e.request.url).origin===location.origin)c.put(e.request,r.clone());return r}
    catch(_){return (e.request.mode==='navigate'&&await c.match('./'))||Response.error()}
  }));
});
