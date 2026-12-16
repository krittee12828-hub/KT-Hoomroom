/* ใช้งานออฟไลน์บน GitHub Pages: ดึงจากเครือข่ายก่อน ถ้าไม่มีเน็ตใช้ไฟล์ที่เก็บไว้ */
const CACHE = 'hr69-v2';
const FILES = ['./','index.html','manifest.webmanifest','css/fonts.css','css/style.css','assets/images/logo.png','assets/images/illustration.png',
  ...['data','examples','storage','app','teachers','students','activities','pdf','cover','reports','backup'].map(n => 'js/' + n + '.js')];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hr69-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok){ const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch:true})));
});
