import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Proxy /api/* to the NestJS backend on :3001 so fetch('/api/users') just works.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:3001' } },
});
