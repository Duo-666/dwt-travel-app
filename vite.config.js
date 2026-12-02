import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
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
