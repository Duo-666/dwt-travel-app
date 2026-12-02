import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),

    // Makes the app installable and able to work offline.
    // At build time this plugin creates manifest.webmanifest and the service worker (sw.js).
    VitePWA({
      // "prompt": a new version waits until the user presses Update, so the app
      // never reloads by itself while someone is filling in a form
      registerType: 'prompt',

      // The manifest tells the phone how to install and show the app
      manifest: {
        id: '/',
        name: 'Inkpath – Travel Journal',
        short_name: 'Inkpath',
        description: 'An ink-wash travel journal for trips, places, photos and locations.',
        lang: 'en',
        start_url: '/',
        scope: '/',
        display: 'standalone', // opens in its own window, without the browser's address bar
        background_color: '#f3ede1',
        theme_color: '#f3ede1',
        categories: ['travel', 'lifestyle'],
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          // "maskable" has extra space around the seal, so Android can crop it to a circle
          { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },

      workbox: {
        // Files downloaded once at install time, so the whole app opens without internet
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // Any page URL (e.g. /trips/3) is answered with index.html; React Router does the rest
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            // Map images that were already viewed are kept, so known areas work offline too
            urlPattern: ({ url }) => url.hostname === 'tile.openstreetmap.org',
            handler: 'CacheFirst',
            options: {
              cacheName: 'map-tiles',
              expiration: { maxEntries: 300, maxAgeSeconds: 30 * 24 * 60 * 60, purgeOnQuotaError: true },
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
  optimizeDeps: {
    // The map is loaded lazily, so Vite would only discover these when the map is first
    // opened, and reload the page in the middle of using it. Prepare them at startup.
    include: ['leaflet', 'react-leaflet'],
  },
  server: {
    // Expose the dev server on the local network so the app can be opened on a phone
    host: true,
  },
});
