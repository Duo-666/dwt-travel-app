import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Expose the dev server on the local network so the app can be opened on a phone
    host: true,
  },
});
