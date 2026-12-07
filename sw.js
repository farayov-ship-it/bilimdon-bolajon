/* Bilimdon Bolajon — oflayn ishlash uchun service worker.
   Birinchi ochilishda barcha fayllar (o'yinlar, rasmlar, 4 tildagi ovozlar) qurilmaga yuklanadi —
   keyin ilova internetsiz to'liq ishlaydi. Yangi versiya chiqsa, CACHE nomi o'zgaradi va fayllar yangilanadi. */
const CACHE="bilimdon-v21";
const ASSETS=["./","./index.html","./css/app.css","./manifest.webmanifest",
 "./js/voice-data.js","./js/i18n.js","./js/i18n-content.js","./js/data.js","./js/core.js","./js/emoji.js","./js/coach.js","./js/fun.js","./js/fun2.js","./js/tasks.js","./js/tasks2.js","./js/tasks3.js","./js/tasks4.js","./js/tasks5.js","./js/ui.js","./js/adult.js",
 "./emoji/emoji.json","./audio/uz.json","./audio/ru.json","./audio/en.json","./audio/kaa.json",
 "./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put("./index.html",cp));return res}).catch(()=>caches.match("./index.html",{ignoreSearch:true})));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")&&(r.url.startsWith(self.location.origin)||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match("./index.html"))))});
