import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

 export default defineConfig({
  
      base: '/Lab-Exp-5/',
      plugins: [react()],
  
  })