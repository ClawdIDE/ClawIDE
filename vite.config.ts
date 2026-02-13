import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { geminiProxyPlugin } from './vite-gemini-plugin';

export default defineConfig({
  server: {
    port: 5000,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  plugins: [react(), geminiProxyPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
});
