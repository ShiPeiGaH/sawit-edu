import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ base: './', server: { proxy: { '/api': `http://127.0.0.1:${process.env.SAWIT_API_PORT||4174}` } }, plugins: [react(), tailwindcss()], build: { rollupOptions: { output: { manualChunks(id) { const opening=id.match(/\/src\/openings\/([a-e])\.json$/);if(opening)return `openings-${opening[1]}`;if(id.includes('/node_modules/')) return 'vendor' } } } } })
