import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
        headers: {
          "Access-Control-Allow-Origin": "*",
        }
      }
    },
    cors: {
      origin: true, // Allow all origins in development
      credentials: true
    },
    hmr: {
      host: 'localhost', // Force HMR to use localhost
      port: 5173
    }
  },
  build: {
    sourcemap: true // Help with debugging
  }
});