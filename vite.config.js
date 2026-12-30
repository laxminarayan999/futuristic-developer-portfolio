import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site from a repository subpath.
// Set VITE_BASE="/" when deploying to a custom domain or user site.
export default defineConfig({
  base: process.env.VITE_BASE || '/futuristic-developer-portfolio/',
  plugins: [react()],
})
