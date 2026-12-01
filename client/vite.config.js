import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config. In development, any request to /api is forwarded to the
// Express server, so the frontend can just call '/api/...' without
// knowing the backend URL.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
