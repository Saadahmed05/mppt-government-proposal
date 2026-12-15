import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        deck: resolve(import.meta.dirname, 'index.html'),
        report: resolve(import.meta.dirname, 'government-proposal/index.html'),
      },
    },
  },
})
