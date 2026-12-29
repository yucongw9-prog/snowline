// 以前的网页版在手机里装过离线缓存。这份顶替它：清掉缓存，再把自己注销。不强制刷新，正滑着的那趟不会被打断
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (/^snowline/.test(k)) await caches.delete(k); await self.registration.unregister(); })()));
