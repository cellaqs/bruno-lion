import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Caminhos relativos: funciona no GitHub Pages (/bruno-lion/) e localmente.
  base: './',
  plugins: [react()],
});
