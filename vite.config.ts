// import react from '@vitejs/plugin-react'
// import { fileURLToPath, URL } from 'node:url'
// import { defineConfig } from 'vite'

// // Desktop-first breakpoints used across CSS modules: 1200, 992, 768, 480 px.
// // Test settings live in vitest.config.ts so this file stays on the app's Vite types.
// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
//   },
//   server: { port: 5173 },
// })

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/FurnitureWeb/',
})