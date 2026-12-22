import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base: './' — sayt GitHub Pages'dagi istalgan papkada ishlaydi.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
