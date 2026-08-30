import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://sahshivam699-ops.github.io/CLUTCHISM/
export default defineConfig({
  base: '/CLUTCHISM/',
  plugins: [react()],
})
