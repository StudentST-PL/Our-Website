import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Lokalnie formularz obsługuje serwer PHP (patrz Backend/README.md)
  server: {
    proxy: { '/api': 'http://localhost:8000' },
  },
})
