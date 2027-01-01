// Le jeu a déménagé : cette version se retire d'elle-même.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
