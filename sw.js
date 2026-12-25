/* ==========================================================================
   ByteBuddy - Service Worker for PWA Offline Caching
   ========================================================================== */

const CACHE_NAME = 'bytebuddy-v17';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './styles.css',
    './manifest.json',
    './assets/icons/bytebuddy_app_icon.png',
    './src/main.js',
    './src/core/CloudAdapter.js',
    './src/core/api.js',
    './src/core/Achievements.js',
    './src/sections/onboarding/Onboarding.js',
    './src/sections/dashboard/Dashboard.js',
    './src/sections/companion/PetSVG.js',
    './src/sections/companion/EmotionEngine.js',
    './src/sections/companion/PetAbilities.js',
    './src/sections/companion/PetRoom.js',
    './src/sections/companion/SanctuaryGames.js',
    './src/sections/companion/MythicCodex.js',
    './src/sections/academy/AcademyCurriculum.js',
    './src/sections/academy/Academy.js',
    './src/sections/academy/FlashcardDrills.js',
    './src/sections/workspace/ByteGPT.js',
    './src/sections/workspace/ChallengeWorkspace.js',
    './src/sections/arena/ArenaBank.js',
    './src/sections/arena/Arena.js',
    './src/sections/clan/ClanNetwork.js',
    './src/sections/clan/SocialFeed.js',
    './src/sections/studio/ProjectCatalog.js',
    './src/sections/studio/ProjectBuilder.js',
    './src/sections/system/AdminCenter.js',
    './src/sections/system/UpdatesCenter.js'
];

// Install Event
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log('ByteBuddy Service Worker: Caching App Shell');
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
    self.skipWaiting();
});

// Activate Event
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.map(key => {
                    if (key !== CACHE_NAME) {
                        console.log('ByteBuddy Service Worker: Clearing Old Caches', key);
                        return caches.delete(key);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Fetch Interceptor
self.addEventListener('fetch', event => {
    // Only cache local HTTP/HTTPS requests
    if (!event.request.url.startsWith(self.location.origin)) {
        return;
    }

    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            if (cachedResponse) {
                return cachedResponse;
            }
            return fetch(event.request).then(networkResponse => {
                // If valid, clone and save in cache
                if (networkResponse && networkResponse.status === 200) {
                    const cacheCopy = networkResponse.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, cacheCopy);
                    });
                }
                return networkResponse;
            });
        }).catch(() => {
            // Offline fallback
            if (event.request.mode === 'navigate') {
                return caches.match('./index.html');
            }
        })
    );
});
