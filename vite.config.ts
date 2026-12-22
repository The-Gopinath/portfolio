import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Kept at root path "/" so the build works locally and on Vercel/Netlify out of the box.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
