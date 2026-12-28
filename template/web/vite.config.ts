import path from 'node:path'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Production uses Caddy for this, see infra/web/Caddyfile.
const proxy = {
  '/api': {
    // Set in docker-compose.dev.yml, where "localhost" is the web container.
    target: process.env.VITE_API_PROXY_TARGET ?? 'http://localhost:8000',
    changeOrigin: true,
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  server: { proxy },
  preview: { proxy },
  test: {
    environment: 'jsdom',
    globals: true,
    env: { TZ: 'UTC' },
    setupFiles: ['./src/test/setup.ts'],
  },
})
