import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import react from '@vitejs/plugin-react'

// Configuração do Vite com os DOIS frameworks:
// - @vitejs/plugin-vue   → compila os arquivos .vue (parte Vue.js)
// - @vitejs/plugin-react → compila os arquivos .jsx (parte React)
export default defineConfig({
  plugins: [vue(), react()],
  // Caminhos relativos: o build funciona em qualquer pasta (ex.: GitHub Pages)
  base: './',
})
