import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Порт 5212 — по номеру лабы; /api уходит в Express ЛР12 (server/, 5228)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5212,
    strictPort: true,
    proxy: { '/api': 'http://localhost:5228' },
  },
})
