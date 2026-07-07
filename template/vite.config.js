import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // three.js pesa; el presupuesto real es el gzip (< 800 KB, ver skill performance-3d)
    chunkSizeWarningLimit: 1400,
  },
})
