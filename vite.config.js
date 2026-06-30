// vite.config.js – Vite configuration with React plugin and env support
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Load .env files that start with VITE_ automatically
  envPrefix: 'VITE_'
});
