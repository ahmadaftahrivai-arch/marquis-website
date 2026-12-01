import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' supaya build bisa dibuka di GitHub Pages (sub-folder) maupun Vercel/Netlify
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  // React + Motion + Base UI + anime.js ≈ 220 KB gzip; wajar untuk landing page
  build: { chunkSizeWarningLimit: 800 },
})
