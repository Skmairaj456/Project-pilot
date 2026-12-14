import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'fs'

// The host serves 404.html with a real 404 status; the app then renders its own not-found page
function notFoundPage() {
  let outDir
  return {
    name: 'not-found-page',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() { copyFileSync(`${outDir}/index.html`, `${outDir}/404.html`) },
  }
}

export default defineConfig({
  plugins: [react(), notFoundPage()],
  server: {
    middlewareMode: false,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion', 'gsap'],
        },
      },
    },
  },
  configureServer(server) {
    return () => {
      server.middlewares.use((req, res, next) => {
        if (!req.url.includes('.') && !req.url.startsWith('/api') && !req.url.startsWith('/@')) {
          req.url = '/index.html'
        }
        next()
      })
    }
  },
})
