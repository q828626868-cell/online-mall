import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['pharmacopoeic-kati-definably.ngrok-free.dev'],
    // 或者允許所有 host（較不安全，但方便開發）：
    // allowedHosts: 'all',
  },
})
