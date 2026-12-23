/* khung app để mở được khi mạng yếu; không bao giờ giữ dữ liệu công trình */
const KHO='pnh-514fe0b136',FILE=['./','app.js?v=514fe0b136','manifest.webmanifest','icon-xanh-192.png','icon-xanh-512.png','icon-xanh-tron-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(FILE.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==KHO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){ // mở app: lấy bản mới, quá 4 giây hay mất mạng thì dùng bản đã giữ
const cu=()=>caches.match('./').then(x=>x||fetch(r));
e.respondWith(Promise.race([fetch(r,{cache:'no-cache'}).then(x=>x.ok?x:cu()),new Promise(ok=>setTimeout(ok,4000)).then(cu)]).catch(cu));return}
e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
