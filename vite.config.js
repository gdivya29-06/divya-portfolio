import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages deploys to https://<username>.github.io/<repo-name>/
// Repo name: divya-portfolio
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/divya-portfolio/',
})
