import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// GitHub Pages serves the site from /FurnitureWeb/, so built asset URLs need that prefix.
export default defineConfig({
  plugins: [react()],
  base: '/FurnitureWeb/',
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 5173 },
})
