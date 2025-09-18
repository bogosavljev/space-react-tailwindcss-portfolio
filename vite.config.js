import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'github' ? '/space-portfolio/' : '/', // 👈 required '/space-portfolio/' for GitHub Pages
  // For GitHub Pages → run npm run deploy (uses base: '/space-portfolio/').
  // For Vercel → it just runs the default npm run build (uses base: '/').
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            const parts = id.toString().split('node_modules/')[1].split('/')
            const pkgName = parts[0].startsWith('@') ? parts[0] + '/' + parts[1] : parts[0]
            return pkgName
          }
        }
      }
    }
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}))