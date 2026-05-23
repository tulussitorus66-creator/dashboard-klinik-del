import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // ✅ WAJIB: Sesuaikan dengan nama repository GitHub Anda
  base: '/dashboard-klinik-del/', 
  server: {
    proxy: {
      '/api': {
        // ✅ Ganti dengan URL backend Render Anda nanti
        target: 'https://api-klinik-del.onrender.com', 
        changeOrigin: true,
        secure: false,
      }
    }
  }
})