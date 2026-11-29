// Needed only so phones offer "Add to home screen" for the recorder. It caches nothing:
// every request goes to the network exactly as before.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
