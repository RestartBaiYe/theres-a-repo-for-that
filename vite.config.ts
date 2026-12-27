import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // The site lives in a folder on GitHub Pages: <name>.github.io/theres-a-repo-for-that/
  base: '/theres-a-repo-for-that/',
  plugins: [react()],
});
