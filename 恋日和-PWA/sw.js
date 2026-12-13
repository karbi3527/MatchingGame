
const key='koibiyori-f0b53e324ed9'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","index.html","style.css","game.js","app.webmanifest","spring.webp","date-venues.webp","extra-illustrations-b.webp","extra-illustrations.webp","life-illustrations-b.webp","life-illustrations.webp","men-b.webp","men-mature-b.webp","men-mature.webp","men-young-b.webp","men-young.webp","men.webp","women-b.webp","women-mature-b.webp","women-mature.webp","women-young-b.webp","women-young.webp","women.webp","icon192.png","icon512.png"])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('koibiyori-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>e.respondWith(caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request))))
