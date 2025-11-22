import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss' // <--- 1. Impórtalo

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: { // <--- 2. Añade este bloque
    postcss: {
      plugins: [tailwindcss()],
    },
  },
})