import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Professional-Portfolio/',
  build: {
    rollupOptions: {
      input: ['index.html', 'resume.html'],
    },
  },
})
