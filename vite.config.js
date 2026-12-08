import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using relative base './' so the static build works on GitHub Pages subpaths,
// Vercel, Netlify, Cloudflare Pages, or an Nginx subfolder without extra config.
export default defineConfig({
  plugins: [react()],
  base: './',
});
