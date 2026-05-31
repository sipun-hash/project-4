importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.4.1/workbox-sw.js');

if (workbox) {
    console.log(`Workbox is loaded 🎉`);

    // Precache static assets with updated revisions to force refresh
    workbox.precaching.precacheAndRoute([
        { url: 'index.html', revision: '5' },
        { url: 'builder.html', revision: '5' },
        { url: 'privacy.html', revision: '5' },
        { url: 'styles.css', revision: '5' },
        { url: 'script.js', revision: '5' },
        { url: 'undraw_global-team_8jok.svg', revision: '5' },
        { url: 'icon.svg', revision: '5' },
        { url: 'manifest.json', revision: '5' }
    ]);

    // Cache Font Awesome
    workbox.routing.registerRoute(
        ({ url }) => url.origin === 'https://cdnjs.cloudflare.com' &&
            url.pathname.includes('font-awesome'),
        new workbox.strategies.CacheFirst({
            cacheName: 'font-awesome-cache',
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 20,
                }),
            ],
        })
    );

    // Cache Google Fonts
    workbox.routing.registerRoute(
        ({ url }) => url.origin === 'https://fonts.googleapis.com' ||
            url.origin === 'https://fonts.gstatic.com',
        new workbox.strategies.CacheFirst({
            cacheName: 'google-fonts',
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 20,
                }),
            ],
        })
    );

    // Cache other external libraries (lz-string, jspdf, etc.)
    workbox.routing.registerRoute(
        ({ url }) => url.origin === 'https://cdnjs.cloudflare.com',
        new workbox.strategies.StaleWhileRevalidate({
            cacheName: 'external-libs',
        })
    );

    // Default strategy for everything else
    workbox.routing.setDefaultHandler(
        new workbox.strategies.NetworkFirst()
    );

} else {
    console.log(`Workbox didn't load 😬`);
}
