import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site from /LNS-Developer-Portfolio/.
// Change BASE_PATH if you deploy to a different repository or custom domain.
export default defineConfig({
  base: '/LNS-Developer-Portfolio/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    // Rollup automatically splits lazy routes and the lazy-loaded Three.js scene,
    // so heavy 3D code is never preloaded on initial page load.
    chunkSizeWarningLimit: 900,
  },
});
