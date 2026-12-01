import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' permite publicar em qualquer subpasta (GitHub Pages)
export default defineConfig({ base: './', plugins: [react()] })
