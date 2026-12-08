import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    proxy: {
      '/api/auth': {
        target: 'http://localhost:8081',
        changeOrigin: true
      },
      '/api/users': {
        target: 'http://localhost:8081',
        changeOrigin: true
      },
      '/api/swaps': {
        target: 'http://localhost:8082',
        changeOrigin: true
      },
      '/api/sessions': {
        target: 'http://localhost:8082',
        changeOrigin: true
      },
      '/api/credits': {
        target: 'http://localhost:8082',
        changeOrigin: true
      },
      '/api/messages': {
        target: 'http://localhost:8082',
        changeOrigin: true
      },
      '/api/notifications': {
        target: 'http://localhost:8082',
        changeOrigin: true
      },
      '/api/overview': {
        target: 'http://localhost:8082',
        changeOrigin: true
      }
    }
  }
});
