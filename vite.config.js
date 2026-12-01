import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({ 
    base: '/Espacio_Reservas/',
    plugins: [vue()] 
})