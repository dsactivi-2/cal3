
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Ovo omogućava da process.env.API_KEY radi u browseru
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  },
  build: {
    outDir: 'dist',
    target: 'esnext'
  },
  preview: {
    port: Number(process.env.PORT) || 3000,
    host: '0.0.0.0'
  }
});
