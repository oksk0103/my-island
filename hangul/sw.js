// 한글 기차 여행: 인터넷이 없어도 열리게 화면과 그림을 기기에 담아 둔다
// 화면(index.html)은 늘 새것을 먼저 받고, 안 되면 담아 둔 것을 쓴다. 그림과 글꼴은 담아 둔 것을 바로 쓰고 뒤에서 새로 받는다
const C="hangul-train-1";
const LIST=["icon-180.png","sw.js",...Array.from({length:8},(_,i)=>"img/car"+i+".webp"),...["girl","head","loco","cloud","sun","balloon","home","train","map","room","wall","paper"].map(f=>"img/"+f+".webp"),
 ...Array.from({length:104},(_,i)=>`img/w/${(i>>2)+1}_${i%4}.webp`)];
const fill=async()=>{const c=await caches.open(C),r=await fetch("./",{cache:"no-store"});if(r.ok)await c.put("./",r);
 await Promise.all(LIST.map(u=>fetch(u).then(x=>x.ok&&c.put(u,x)).catch(()=>{})))};
self.addEventListener("install",e=>e.waitUntil(fill().then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("hangul-train-")&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(e.request.method!="GET"||(u.origin!=location.origin&&!font))return;
 if(e.request.mode=="navigate"){
  // 같은 주소의 다른 앱이 담아 둔 것을 지웠으면 다시 채운다
  e.waitUntil(caches.match("img/home.webp",{cacheName:C}).then(h=>h||fill()).catch(()=>{}));
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put("./",k))}return r}).catch(()=>caches.match("./",{cacheName:C})));return}
 e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:!font}),n=fetch(e.request).then(r=>{if(r.ok||r.type=="opaque")c.put(e.request,r.clone());return r});if(h){n.catch(()=>{});return h}return n}))});
