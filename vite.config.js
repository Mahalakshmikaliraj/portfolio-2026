import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Pages the site lives at https://<user>.github.io/portfolio-2026/.
// Local dev and preview keep the root path.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/portfolio-2026/' : '/',
  server: { host: '127.0.0.1', port: 5173 },
})
