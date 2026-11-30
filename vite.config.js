import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative so the build works on GitHub Pages
// under any repository name, and at the root of any domain.
export default defineConfig({
  plugins: [react()],
  base: './',
})
