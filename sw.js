/* Antrenman servis çalışanı: uygulamayı internetsiz açar. Sürüm adı her yayında değişir; yeni sürüm bekler, kullanıcı "Yenile" der ya da uygulamayı kapatıp açınca etkinleşir. */
const SURUM='antrenman-bbdfb915d0';
const DOSYA=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYA)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('antrenman-')&&x!==SURUM).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='atla')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith(caches.open(SURUM).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?c.match('index.html'):undefined)).then(h=>h||fetch(r))))});
