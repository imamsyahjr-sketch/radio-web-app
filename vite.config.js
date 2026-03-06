import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/radio-web-app/' // Ganti sesuai nama repo GitHub
})