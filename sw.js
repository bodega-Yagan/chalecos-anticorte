// Service worker mínimo: permite instalar la app en el celular. Los datos siempre se leen en línea.
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { self.clients.claim(); });
self.addEventListener('fetch', function () {});
