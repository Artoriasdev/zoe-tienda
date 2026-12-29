import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' hace que el build funcione en GitHub Pages (usuario.github.io/repo/)
// sin tener que escribir el nombre del repositorio.
export default defineConfig({
  base: './',
  plugins: [react()],
})
