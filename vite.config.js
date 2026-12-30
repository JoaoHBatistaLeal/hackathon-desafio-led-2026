import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync } from 'node:fs'

// Gera dist/404.html (mesma SPA). Na Vercel, rotas sem rewrite caem nesse arquivo
// com status HTTP 404 real; o React Router renderiza a página NotFound.
const notFoundPage = () => ({
  name: 'emit-404-html',
  apply: 'build',
  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html')
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    notFoundPage(),
  ],
})