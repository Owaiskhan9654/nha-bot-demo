import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// For GitHub Pages, change base to '/your-repo-name/'
// For Vercel/Netlify/Cloudflare, leave as './'
export default defineConfig({
  plugins: [react()],
  base: './',
});
