import { precacheAndRoute, cleanupOutdatedCaches, createHandlerBoundToURL } from 'workbox-precaching';
import { registerRoute, NavigationRoute } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';

const sw = self as any;
sw.skipWaiting();
precacheAndRoute([{ url: './', revision: '1' }, { url: './index.html', revision: '1' }, { url: './indexer.js', revision: '1' }, { url: './manifest.webmanifest', revision: '1' }, { url: './icon.svg', revision: '1' }, { url: './icon-192.png', revision: '1' }, { url: './icon-512.png', revision: '1' }]);
cleanupOutdatedCaches();
registerRoute(new NavigationRoute(createHandlerBoundToURL('./index.html')));
registerRoute(({ request }) => request.destination === 'image', new CacheFirst({ cacheName: 'use-player-images', plugins: [new ExpirationPlugin({ maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 }), new CacheableResponsePlugin({ statuses: [0, 200] })] }));
registerRoute(({ url }) => url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com', new CacheFirst({ cacheName: 'use-player-fonts', plugins: [new ExpirationPlugin({ maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 })] }));
registerRoute(({ url }) => url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'tessdata.projectnaptha.com', new CacheFirst({ cacheName: 'use-player-engines', plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })] }));
registerRoute(({ url }) => url.origin === self.location.origin && (url.pathname.endsWith('.js') || url.pathname.endsWith('.css')), new StaleWhileRevalidate({ cacheName: 'use-player-assets' }));
sw.addEventListener('activate', (event: any) => event.waitUntil(sw.clients.claim()));
sw.addEventListener('install', (event: any) => { event.waitUntil((async () => { const cache = await caches.open('use-player-engines'); await Promise.allSettled(['https://cdn.jsdelivr.net/npm/pdfjs-dist@5.5.207/build/pdf.worker.min.mjs', 'https://cdn.jsdelivr.net/npm/tesseract.js@7/dist/worker.min.js', 'https://cdn.jsdelivr.net/npm/tesseract.js-core@7/tesseract-core-simd-lstm.wasm.js', 'https://cdn.jsdelivr.net/npm/tesseract.js-core@7/tesseract-core-simd-lstm.wasm', 'https://tessdata.projectnaptha.com/4.0.0/eng.traineddata.gz', 'https://tessdata.projectnaptha.com/4.0.0/ara.traineddata.gz', 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85', 'https://images.pexels.com/photos/613467/pexels-photo-613467.jpeg?auto=compress&cs=tinysrgb&w=1200', 'https://images.pexels.com/photos/712392/pexels-photo-712392.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=700&q=85', 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=700&q=85'].map(url => cache.add(url))); })()); });

sw.addEventListener('install', (event: any) => { event.waitUntil((async () => { const url = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=Cairo:wght@400;500;600;700&display=swap'; const cache = await caches.open('use-player-fonts'); const response = await fetch(url); if (response.ok) { await cache.put(url, response.clone()); const css = await response.text(); const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]); await Promise.allSettled(urls.map(u => cache.add(u))); } })().catch(() => {})); });
