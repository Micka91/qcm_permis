import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base relative pour fonctionner aussi sur GitHub Pages (/qcm_permis/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
