import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages deploys to https://<username>.github.io/<repo-name>/
// so base must match your repo name exactly.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/portfolio/',
})
